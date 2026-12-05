<?php
/**
 * Repasse de IA do modulo SEI Pro: o Agente de IA fala com o servico de IA do orgao pelo servidor do SEI, com a chave
 * do orgao, que nunca sai daqui. Servido em <SEI>/sei/modulos/seipro/ia.php:
 *   POST ia.php/chat/completions  (ou ia.php?op=chat)    -> repassa em streaming SSE para IA.Url + /chat/completions
 *   GET  ia.php/models            (ou ia.php?op=models)  -> modelos permitidos pelo orgao (sem Url nem Chave)
 * Nada mais: o navegador nao escolhe destino, caminho nem cabecalhos do pedido ao provedor.
 *
 * Ordem (cada etapa so roda se a anterior passou; recusa = JSON curto, sem chamar o provedor nem ocupar vaga):
 * versao do SEI (>= 5.0) -> sessao do SEI (usuario logado) -> origem (X-SEIPro-Agente, Sec-Fetch-Site, Origin) ->
 * configuracao -> metodo e caminho -> tamanho -> corpo (lista branca, modelo) -> vaga (simultaneas) -> sessao fechada
 * -> repasse.
 *
 * Segredos: nenhuma mensagem de excecao, pilha ou caminho vai ao navegador; nenhum cabecalho do provedor e repassado
 * (so o Retry-After de um 429, validado: segundos ou data HTTP);
 * o corpo do provedor (de erro e tambem o fluxo SSE de sucesso) vai com a chave e os demais segredos da configuracao
 * redigidos (MdSeiProIA::redigir / redigirFluxo).
 *
 * Contrato de bytes: ASCII puro (o SEI roda em ISO-8859-1); as mensagens saem em UTF-8 (escapes "\xC3\xA3").
 * Carrega no PHP 5.6 (SEI 3) e responde 404 "config" fora do SEI 5; o repasse em si roda no PHP 7+ do SEI 5.
 * Nada so do PHP 8; cada catch (Throwable) tem um catch (Exception) para o PHP 5.
 */

// Antes de qualquer coisa: erro de PHP nunca vai ao navegador (traria caminhos do servidor) e nada de compressao
// de saida (seguraria o streaming).
@ini_set('display_errors', '0');
@ini_set('html_errors', '0');
@ini_set('zlib.output_compression', '0');

require_once __DIR__ . '/MdSeiProIA.php';

class MdSeiProIARepasse
{
    /** Sem nada do provedor por este tempo (s) durante o streaming, manda um comentario SSE (": ...") para notar a desconexao. */
    const INTERVALO_SINAL = 10;
    /** Quanto do corpo de erro do provedor guardar antes de redigir (redigir corta em 16 KB depois da troca). */
    const LIMITE_ERRO_BRUTO = 65536;
    /** Quanto de uma linha SSE incompleta guardar para achar o "usage" (alem disso, descarta). */
    const LIMITE_RESTO_SSE = 1048576;

    /** LogUso que nao pode ser gravado: no maximo um registro no LogSEI por este intervalo (s) em todo o servidor. */
    const INTERVALO_LOG_USO = 3600;

    private $arrCfg = array();
    private $arrUsuario = null;
    private $strFaltaNaSessao = '';
    private $fnLiberar = null;
    private $bolRespondeu = false;
    private $numStatusResposta = 0;

    // estado do repasse
    private $numStatusProvedor = 0;
    private $strTipoProvedor = '';
    private $strRetryAfterProvedor = '';
    private $bolTransmitindo = false;
    private $bolDesconectou = false;
    private $strErro = '';
    private $bolErroCortado = false;
    private $numUltimaEscrita = 0.0;
    private $strResto = '';
    private $arrUso = null;
    private $arrFormas = array(); // formas dos segredos redigidas no fluxo de sucesso (formasDosSegredos(cfg, true))
    private $strGuardado = ''; // fim segurado pela redacao em fluxo
    private $bolFimDeLinha = false; // o ultimo byte enviado foi "\n"

    public function __construct()
    {
        register_shutdown_function(array($this, 'aoEncerrar'));
    }

    public function executar()
    {
        // O SEI.php (e modulos) podem ter aberto buffers ou escrito algo: nada disso entra na resposta. (O injetor
        // do proprio SEI Pro so liga o buffer em controlador.php - MdSeiProIntegracao::inicializar -, nunca aqui.)
        $this->desligarBuffers();

        // 0. Versao do SEI: a leitura da sessao abaixo so foi conferida nas fontes do SEI 5. Antes dele nada da
        // sessao e tocado (nem SessaoSEI::getInstance): IA indisponivel, como sem configuracao.
        if (!MdSeiProIA::versaoComIA(defined('SEI_VERSAO') ? constant('SEI_VERSAO') : '')) {
            $this->erro(404, 'config', "Agente de IA indispon\xC3\xADvel: exige o SEI 5.0 ou superior.");
            return;
        }

        // 1. Usuario logado no SEI
        $this->arrUsuario = $this->usuarioLogado();
        if ($this->arrUsuario === false) {
            // API de sessao diferente da conferida (SEI de versao nova que mudou a SessaoSEI): erro do servidor, nao
            // "sessao expirada" (que pediria ao usuario recarregar a pagina para sempre).
            $this->gravarLog('SEIPRO{ia}: a SessaoSEI deste SEI (' . (defined('SEI_VERSAO') ? (string) constant('SEI_VERSAO') : '?')
                . ') nao tem ' . $this->strFaltaNaSessao . '; o repasse de IA nao consegue ler o usuario logado.');
            $this->erro(500, 'interno', "Erro interno no repasse de IA do SEI Pro.");
            return;
        }
        if ($this->arrUsuario === null) {
            $this->erro(401, 'sessao', "Sua sess\xC3\xA3o do SEI expirou; recarregue a p\xC3\xA1gina.");
            return;
        }

        // 2. Mesma origem
        if (!self::origemPermitida()) {
            $this->erro(403, 'origem', "Pedido recusado: origem n\xC3\xA3o permitida.");
            return;
        }

        // 3. Configuracao do orgao
        $objConfiguracao = ConfiguracaoSEI::getInstance();
        if ($objConfiguracao->getValor('MdSeiPro', 'Ativo', false, true) === false) {
            $this->arrCfg = array();
        } else {
            $this->arrCfg = MdSeiProIA::configuracao($objConfiguracao->getValor('MdSeiPro', 'IA', false));
        }
        if (!$this->arrCfg) {
            $this->erro(404, 'config', "Agente de IA n\xC3\xA3o configurado pelo \xC3\xB3rg\xC3\xA3o.");
            return;
        }

        // 4. Metodo e caminho
        $strOp = self::operacao();
        $strMetodo = isset($_SERVER['REQUEST_METHOD']) ? strtoupper((string) $_SERVER['REQUEST_METHOD']) : '';
        if ($strOp === null) {
            $this->erro(404, 'caminho', "Caminho n\xC3\xA3o encontrado.");
            return;
        }
        $strEsperado = $strOp === 'models' ? 'GET' : 'POST';
        if ($strMetodo !== $strEsperado) {
            header('Allow: ' . $strEsperado);
            $this->erro(405, 'metodo', "M\xC3\xA9todo n\xC3\xA3o permitido.");
            return;
        }
        if ($strOp === 'models') {
            $this->responderModelos();
            return;
        }
        $this->repassarChat();
    }

    /**
     * Le a sessao do SEI sem nunca validar, redirecionar nem deslogar (fontes do SEI 5):
     *  - session_start(read_and_close): le a sessao e a solta na hora (o arquivo de sessao nao fica preso durante o
     *    streaming e nada que se faca em $_SESSION aqui e gravado). Sem o cookie de sessao, nem abre: 401.
     *  - SessaoSEI::getInstance(false): com bolHabilitada=false o construtor de InfraSessao (InfraSessao.php:73-88)
     *    chama validarSessao(), que retorna na hora (InfraSessao.php:246-248), e trocarUnidadeAtual(), que nao faz
     *    nada (SessaoSEI.php:73-74 e InfraSessao.php:149). E o mesmo uso do controlador_ws.php:9. NAO chamamos
     *    validarLink() (sem infra_hash chama sair(), que destroi a sessao - InfraSessao.php:744-796, 923-951) nem
     *    validarSessao()/getInstance() habilitada (sem login redirecionam ao login - InfraSessao.php:244-302).
     *    verificarInicializacao() so chamaria inicializarSessao() (e, com emulador, sair()) se o atributo
     *    infra_inicializou estivesse vazio, o que nao ocorre numa sessao logada: o login (carregarSessao) e seguido,
     *    no mesmo pedido do controlador, de verificarInicializacao() que o grava (InfraSessao.php:95-101) - e, como a
     *    sessao ja foi fechada, nada disso seria gravado.
     *  - getObjInfraSessaoDTO() (InfraSessao.php:566-575): so le $_SESSION. Os getters de SessaoSEI com
     *    bolHabilitada=false devolvem os valores "simulados" (null; SessaoSEI.php:180-245), por isso lemos o DTO.
     *  - isBolUsuarioLogado() (InfraSessao.php:113-116): getBolLoginSip()/getBolLoginSso(), leitura do DTO.
     * Sem timeout de inatividade proprio da aplicacao: validarSessao() so confere se o DTO existe
     * (InfraSessao.php:244-302; a checagem que forcaria a saida esta comentada em 287-290) e o NumTimestampLogin
     * gravado no login (InfraSessao.php:484) nao e lido em lugar nenhum. A sessao expira so pelo PHP
     * (session.gc_maxlifetime = 28800, SEI.php:12): sem o arquivo de sessao, o DTO falta e aqui da 401.
     * Devolve ['id', 'sigla', 'unidade'], null (sem usuario logado) ou false (a SessaoSEI nao tem a API conferida;
     * o que falta fica em strFaltaNaSessao).
     */
    private function usuarioLogado()
    {
        if (session_status() !== PHP_SESSION_ACTIVE) {
            $strNome = session_name();
            if (!isset($_COOKIE[$strNome]) || !is_string($_COOKIE[$strNome]) || $_COOKIE[$strNome] === '') {
                return null;
            }
            if (!@session_start(array('read_and_close' => true))) {
                return null;
            }
        }
        if (!class_exists('SessaoSEI') || !method_exists('SessaoSEI', 'getInstance')) {
            $this->strFaltaNaSessao = 'SessaoSEI::getInstance';
            return false;
        }
        $objSessao = SessaoSEI::getInstance(false);
        // Sessao aberta antes de nos (session.auto_start): solta ja, antes de qualquer coisa demorada.
        if (session_status() === PHP_SESSION_ACTIVE) {
            session_write_close();
        }
        foreach (array('getObjInfraSessaoDTO', 'isBolUsuarioLogado') as $strMetodo) {
            if (!is_object($objSessao) || !method_exists($objSessao, $strMetodo)) {
                $this->strFaltaNaSessao = $strMetodo . '()';
                return false;
            }
        }
        $objDTO = $objSessao->getObjInfraSessaoDTO();
        if (!is_object($objDTO) || !method_exists($objDTO, 'getNumIdUsuario')) {
            return null;
        }
        $mixId = $objDTO->getNumIdUsuario();
        if (!is_scalar($mixId) || (string) $mixId === '' || (string) $mixId === '0') {
            return null;
        }
        if (!$objSessao->isBolUsuarioLogado()) {
            return null;
        }
        $strSigla = method_exists($objDTO, 'getStrSiglaUsuario') ? (string) $objDTO->getStrSiglaUsuario() : '';
        $strUnidade = '';
        if (method_exists($objDTO, 'getNumIdUnidadeAtual')) {
            $mixUnidade = $objDTO->getNumIdUnidadeAtual();
            $strUnidade = is_scalar($mixUnidade) ? (string) $mixUnidade : '';
            if ($strUnidade !== '' && method_exists($objDTO, 'getArrUnidades') && class_exists('InfraSip')
                && isset(InfraSip::$WS_LOGIN_PERMISSAO_UNIDADES_SIGLA)) {
                $arrUnidades = $objDTO->getArrUnidades();
                $mixIdx = InfraSip::$WS_LOGIN_PERMISSAO_UNIDADES_SIGLA;
                if (is_array($arrUnidades) && isset($arrUnidades[$strUnidade][$mixIdx]) && is_scalar($arrUnidades[$strUnidade][$mixIdx])) {
                    $strUnidade = (string) $arrUnidades[$strUnidade][$mixIdx];
                }
            }
        }
        return array('id' => (string) $mixId, 'sigla' => $strSigla !== '' ? $strSigla : (string) $mixId, 'unidade' => $strUnidade);
    }

    /**
     * Contra pedido forjado por outro site: exige X-SEIPro-Agente: 1 (cabecalho proprio: entre origens forca um
     * preflight, que este arquivo nao atende), recusa Sec-Fetch-Site diferente de same-origin e Origin de outro host.
     * Origin e comparado por host[:porta] com o Host do pedido (ou X-Forwarded-Host, atras de proxy reverso), sem o
     * esquema: o SEI atras de um proxy que termina o TLS ve http; o Sec-Fetch-Site ja separa http de https. Se nao
     * bater, vale a origem (esquema, host e porta) da URL configurada do SEI (proxy que reescreve o Host).
     */
    private static function origemPermitida()
    {
        if (!isset($_SERVER['HTTP_X_SEIPRO_AGENTE']) || $_SERVER['HTTP_X_SEIPRO_AGENTE'] !== '1') {
            return false;
        }
        if (isset($_SERVER['HTTP_SEC_FETCH_SITE']) && $_SERVER['HTTP_SEC_FETCH_SITE'] !== 'same-origin') {
            return false;
        }
        if (!isset($_SERVER['HTTP_ORIGIN'])) {
            return true;
        }
        $arrOrigem = parse_url((string) $_SERVER['HTTP_ORIGIN']);
        if (!is_array($arrOrigem) || !isset($arrOrigem['scheme'], $arrOrigem['host'])
            || !in_array(strtolower($arrOrigem['scheme']), array('http', 'https'), true)) {
            return false;
        }
        $numPadrao = strtolower($arrOrigem['scheme']) === 'https' ? 443 : 80;
        $strOrigem = self::hostPorta($arrOrigem['host'] . (isset($arrOrigem['port']) ? ':' . $arrOrigem['port'] : ''), $numPadrao);
        $arrHosts = array();
        if (isset($_SERVER['HTTP_HOST'])) {
            $arrHosts[] = self::hostPorta((string) $_SERVER['HTTP_HOST'], $numPadrao);
        }
        if (isset($_SERVER['HTTP_X_FORWARDED_HOST'])) {
            $arrPartes = explode(',', (string) $_SERVER['HTTP_X_FORWARDED_HOST']);
            $arrHosts[] = self::hostPorta(trim($arrPartes[0]), $numPadrao);
        }
        if ($strOrigem !== '' && in_array($strOrigem, $arrHosts, true)) {
            return true;
        }
        // Atras de proxy reverso que reescreve o Host e nao manda X-Forwarded-Host (nginx proxy_pass padrao), o SEI
        // segue funcionando porque monta os links pela URL da propria configuracao (ConfiguracaoSEI > SEI > URL):
        // vale entao a origem dessa URL, comparada por inteiro (esquema, host e porta).
        $strUrlSei = ConfiguracaoSEI::getInstance()->getValor('SEI', 'URL', false, '');
        $strOrigemSei = is_string($strUrlSei) ? self::origemDaUrl($strUrlSei) : '';
        return $strOrigemSei !== '' && self::origemDaUrl((string) $_SERVER['HTTP_ORIGIN']) === $strOrigemSei;
    }

    /** "esquema://host[:porta]" (minusculas, sem a porta padrao) de uma URL http(s); '' se nao for uma. */
    private static function origemDaUrl($strUrl)
    {
        $arr = parse_url(trim($strUrl));
        if (!is_array($arr) || !isset($arr['scheme'], $arr['host'])) {
            return '';
        }
        $strEsquema = strtolower($arr['scheme']);
        if ($strEsquema !== 'http' && $strEsquema !== 'https') {
            return '';
        }
        $strHost = self::hostPorta($arr['host'] . (isset($arr['port']) ? ':' . $arr['port'] : ''), $strEsquema === 'https' ? 443 : 80);
        return $strHost === '' ? '' : $strEsquema . '://' . $strHost;
    }

    /** "Host:porta" em minusculas, sem a porta padrao do esquema. */
    private static function hostPorta($strHost, $numPadrao)
    {
        if (!preg_match('/^(\[[0-9a-fA-F:.]+\]|[^:\[\]\/]+)(?::(\d+))?$/', $strHost, $arrM)) {
            return '';
        }
        $strH = strtolower($arrM[1]);
        if (isset($arrM[2]) && $arrM[2] !== '' && (int) $arrM[2] !== $numPadrao) {
            $strH .= ':' . (int) $arrM[2];
        }
        return $strH;
    }

    /** 'chat' | 'models' | null. PATH_INFO (ia.php/chat/completions); sem PATH_INFO, ?op=chat|models. */
    private static function operacao()
    {
        $strCaminho = isset($_SERVER['PATH_INFO']) ? (string) $_SERVER['PATH_INFO'] : '';
        if ($strCaminho !== '') {
            $strCaminho = rtrim($strCaminho, '/');
            if ($strCaminho === '/chat/completions') {
                return 'chat';
            }
            if ($strCaminho === '/models') {
                return 'models';
            }
            return null;
        }
        $strOp = isset($_GET['op']) && is_string($_GET['op']) ? $_GET['op'] : '';
        return ($strOp === 'chat' || $strOp === 'models') ? $strOp : null;
    }

    private function responderModelos()
    {
        $arrModelos = MdSeiProIA::modelosParaNavegador($this->arrCfg);
        // O ConfiguracaoSEI.php costuma estar em ISO-8859-1: nomes com acento viram UTF-8 para o JSON.
        foreach ($arrModelos['data'] as $i => $arrM) {
            $arrModelos['data'][$i]['name'] = self::paraUtf8($arrM['name']);
        }
        $strJson = json_encode($arrModelos, defined('JSON_INVALID_UTF8_SUBSTITUTE') ? JSON_INVALID_UTF8_SUBSTITUTE : 0);
        if ($strJson === false) {
            $this->erro(500, 'interno', "Erro interno no repasse de IA do SEI Pro.");
            return;
        }
        $this->bolRespondeu = true;
        $this->numStatusResposta = 200;
        http_response_code(200);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        header('X-Content-Type-Options: nosniff');
        echo $strJson;
    }

    private static function paraUtf8($str)
    {
        $str = (string) $str;
        if (preg_match('//u', $str) === 1) {
            return $str;
        }
        if (function_exists('mb_convert_encoding')) {
            return mb_convert_encoding($str, 'UTF-8', 'ISO-8859-1');
        }
        if (function_exists('iconv')) {
            $strConv = @iconv('ISO-8859-1', 'UTF-8', $str);
            if ($strConv !== false) {
                return $strConv;
            }
        }
        return preg_replace('/[^\x20-\x7E]/', '?', $str);
    }

    private function repassarChat()
    {
        $numInicio = microtime(true);
        $strModelo = '';
        try {
            $strModelo = $this->repassarChatValidado();
        } catch (Throwable $e) {
            $this->numStatusResposta = 500;
            throw $e;
        } catch (Exception $e) { // PHP 5 (SEI 3): sem Throwable
            $this->numStatusResposta = 500;
            throw $e;
        } finally {
            $this->liberarVaga();
            $this->registrarUso($strModelo, $numInicio);
        }
    }

    /** Devolve o modelo usado (para o registro de uso). */
    private function repassarChatValidado()
    {
        $arrCfg = $this->arrCfg;

        // 5. Tamanho: Content-Length declarado E leitura limitada (Content-Length ausente ou mentiroso nao passa).
        $numLimite = (int) $arrCfg['TamanhoMaximo'] * 1048576;
        $numDeclarado = isset($_SERVER['CONTENT_LENGTH']) && is_numeric($_SERVER['CONTENT_LENGTH']) ? (float) $_SERVER['CONTENT_LENGTH'] : -1;
        $numPostMax = self::bytesDoIni(ini_get('post_max_size'));
        if ($numDeclarado > $numLimite) {
            $this->erroTamanho("O pedido passa do limite de " . (int) $arrCfg['TamanhoMaximo'] . " MB definido pelo \xC3\xB3rg\xC3\xA3o.");
            return '';
        }
        if ($numPostMax > 0 && $numDeclarado > $numPostMax) {
            // O PHP descartaria o corpo: avisa em vez de responder "corpo invalido".
            $this->erroTamanho("O pedido passa do limite do servidor do SEI (post_max_size).");
            return '';
        }
        $resEntrada = fopen('php://input', 'rb');
        $strEntrada = $resEntrada ? stream_get_contents($resEntrada, $numLimite + 1) : false;
        if ($resEntrada) {
            fclose($resEntrada);
        }
        if (is_string($strEntrada) && strlen($strEntrada) > $numLimite) {
            $this->erroTamanho("O pedido passa do limite de " . (int) $arrCfg['TamanhoMaximo'] . " MB definido pelo \xC3\xB3rg\xC3\xA3o.");
            return '';
        }

        // 6. Corpo: objetos JSON continuam objetos ({} nao vira [] ao reenviar, o que quebraria esquemas de ferramentas).
        $objCorpo = is_string($strEntrada) ? json_decode($strEntrada) : null;
        if ($objCorpo === null && is_string($strEntrada) && json_last_error() === JSON_ERROR_UTF16) {
            // Metade solta de um par UTF-16 (um emoji cortado ao meio no historico): vira U+FFFD em vez de travar
            // a conversa inteira, que reenvia o historico a cada pedido.
            $objCorpo = json_decode(MdSeiProIA::consertarSubstitutos($strEntrada));
        }
        unset($strEntrada);
        if (!is_object($objCorpo)) {
            $this->erro(400, 'corpo', "Corpo do pedido inv\xC3\xA1lido (JSON esperado).");
            return '';
        }
        $arrSaneado = MdSeiProIA::sanearCorpo(get_object_vars($objCorpo), $arrCfg);
        unset($objCorpo);
        if (isset($arrSaneado['erro'])) {
            $this->erro((int) $arrSaneado['erro']['status'], 'modelo', $arrSaneado['erro']['mensagem']);
            return '';
        }
        $strModelo = (string) $arrSaneado['corpo']['model'];
        $strCorpo = json_encode($arrSaneado['corpo'], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        unset($arrSaneado);
        if ($strCorpo === false) {
            $this->erro(400, 'corpo', "Corpo do pedido inv\xC3\xA1lido (JSON esperado).");
            return $strModelo;
        }

        // 7. Vaga (global e por usuario). Liberada no finally de repassarChat e, se o processo morrer, no shutdown
        // (e, em ultimo caso, pelo proprio SO ao fechar o arquivo do flock).
        $strDirTemp = defined('DIR_SEI_TEMP') ? DIR_SEI_TEMP : sys_get_temp_dir();
        $objVagas = new MdSeiProIAVagas(rtrim($strDirTemp, '/\\') . '/seipro-ia-vagas', $arrCfg['MaxSimultaneas'], $arrCfg['MaxSimultaneasPorUsuario']);
        $this->fnLiberar = $objVagas->ocupar($this->arrUsuario['id']);
        if ($this->fnLiberar === null) {
            header('Retry-After: 5');
            $this->erro(429, 'lotado', "Muitas consultas ao mesmo tempo; tente de novo em instantes.");
            return $strModelo;
        }

        // 8. Sessao: ja foi lida com read_and_close (usuarioLogado); garantia para o caso de algo te-la reaberto.
        if (session_status() === PHP_SESSION_ACTIVE) {
            session_write_close();
        }

        // 9. Repasse
        $this->transmitir($strCorpo);
        return $strModelo;
    }

    private function erroTamanho($strMsg)
    {
        $this->erro(413, 'tamanho', $strMsg);
    }

    private static function bytesDoIni($str)
    {
        $str = trim((string) $str);
        if ($str === '' || !preg_match('/^(\d+)\s*([kmgKMG]?)/', $str, $arrM)) {
            return 0;
        }
        $num = (float) $arrM[1];
        switch (strtolower($arrM[2])) {
            case 'g':
                $num *= 1024;
                // no break
            case 'm':
                $num *= 1024;
                // no break
            case 'k':
                $num *= 1024;
        }
        return $num;
    }

    private function transmitir($strCorpo)
    {
        $arrCfg = $this->arrCfg;
        $numTempo = (int) $arrCfg['TempoMaximo'];
        @set_time_limit($numTempo + 30);
        // Com o navegador fora, o PHP segue ate aqui dentro para abortar o cURL, liberar a vaga e registrar o uso.
        ignore_user_abort(true);
        $this->desligarBuffers();
        if (function_exists('apache_setenv')) {
            @apache_setenv('no-gzip', '1');
        }

        $strUrl = $arrCfg['Url'] . '/chat/completions';
        if ($arrCfg['ParametrosUrl']) {
            $strUrl .= '?' . http_build_query($arrCfg['ParametrosUrl'], '', '&', PHP_QUERY_RFC3986);
        }
        // Accept-Encoding: identity - a redacao precisa ver o texto, nao bytes comprimidos. Se um gateway comprimir
        // assim mesmo, CURLOPT_ENCODING (abaixo) faz o cURL descomprimir ANTES do WRITEFUNCTION; o Content-Encoding
        // do provedor nunca e repassado (nenhum cabecalho do provedor e).
        $arrCab = array('Content-Type: application/json', 'Accept: text/event-stream', 'Accept-Encoding: identity', 'Expect:');
        $arrCab[] = $arrCfg['Autenticacao'] === 'api-key' ? 'api-key: ' . $arrCfg['Chave'] : 'Authorization: Bearer ' . $arrCfg['Chave'];
        foreach ($arrCfg['Cabecalhos'] as $strNome => $strValor) {
            if (strcasecmp($strNome, 'Accept-Encoding') === 0) {
                continue;
            }
            if (preg_match('/^[A-Za-z0-9!#$%&\'*+.^_`|~-]+$/', $strNome) && strpbrk($strValor, "\r\n\0") === false) {
                $arrCab[] = $strNome . ': ' . $strValor;
            }
        }

        $arrOpc = array(
            CURLOPT_URL => $strUrl,
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $strCorpo,
            CURLOPT_HTTPHEADER => $arrCab,
            CURLOPT_FOLLOWLOCATION => false,
            CURLOPT_CONNECTTIMEOUT => min(30, $numTempo),
            CURLOPT_TIMEOUT => $numTempo,
            CURLOPT_USERAGENT => 'SEIPro-Modulo-IA',
            CURLOPT_HEADERFUNCTION => array($this, 'aoCabecalho'),
            CURLOPT_WRITEFUNCTION => array($this, 'aoPedaco'),
            CURLOPT_NOPROGRESS => false,
            // '' = descomprimir qualquer codificacao suportada (o Accept-Encoding enviado continua o "identity" acima).
            CURLOPT_ENCODING => '',
        );
        $arrOpc[defined('CURLOPT_XFERINFOFUNCTION') ? CURLOPT_XFERINFOFUNCTION : CURLOPT_PROGRESSFUNCTION] = array($this, 'aoProgresso');
        if (defined('CURLOPT_PROTOCOLS_STR')) {
            $arrOpc[CURLOPT_PROTOCOLS_STR] = 'http,https';
        } elseif (defined('CURLOPT_PROTOCOLS')) {
            $arrOpc[CURLOPT_PROTOCOLS] = CURLPROTO_HTTP | CURLPROTO_HTTPS;
        }
        if ($arrCfg['Proxy'] !== '') {
            $arrOpc[CURLOPT_PROXY] = $arrCfg['Proxy'];
        }

        // Fluxo de sucesso: so a Chave e valores de nome sigiloso (um api-version "2024-10-21" aparece de verdade na
        // resposta do modelo). O corpo de erro usa a redacao completa (redigir).
        $this->arrFormas = MdSeiProIA::formasDosSegredos($arrCfg, true);
        $this->numUltimaEscrita = microtime(true);
        $resCurl = curl_init();
        curl_setopt_array($resCurl, $arrOpc);
        curl_exec($resCurl);
        $numErro = curl_errno($resCurl);
        if (PHP_VERSION_ID < 80000) {
            curl_close($resCurl);
        }
        unset($resCurl, $strCorpo);

        if ($this->bolTransmitindo) {
            if ($this->bolDesconectou) {
                $this->numStatusResposta = 499; // navegador saiu no meio (so para o registro de uso)
                return;
            }
            // O que a redacao segurou (comeco possivel de um segredo) sai agora, redigido se for o caso.
            $arrFim = MdSeiProIA::redigirFluxo($this->strGuardado, '', $this->arrFormas, true);
            $this->strGuardado = '';
            $this->escrever($arrFim[0]);
            if ($numErro !== 0) {
                // Caiu no meio da resposta: o status 200 ja foi; avisa no proprio fluxo SSE (em linha propria).
                $this->escrever(($this->bolFimDeLinha ? "\n" : "\n\n") . 'data: ' . json_encode(array('error' => array(
                    'message' => "A resposta do servi\xC3\xA7o de IA do \xC3\xB3rg\xC3\xA3o foi interrompida.",
                    'codigo' => 'provedor',
                ))) . "\n\n");
                $this->numStatusResposta = $numErro === 28 ? 504 : 502;
            }
            return;
        }
        if ($this->numStatusProvedor >= 400) {
            $this->repassarErroDoProvedor();
            return;
        }
        if ($numErro !== 0) {
            if ($numErro === 28) {
                $this->erro(504, 'provedor', "O servi\xC3\xA7o de IA do \xC3\xB3rg\xC3\xA3o n\xC3\xA3o respondeu a tempo.");
            } else {
                $this->erro(502, 'provedor', "N\xC3\xA3o foi poss\xC3\xADvel falar com o servi\xC3\xA7o de IA do \xC3\xB3rg\xC3\xA3o.");
            }
            return;
        }
        if ($this->numStatusProvedor >= 200 && $this->numStatusProvedor < 300) {
            $this->cabecalhosSse(); // 2xx sem corpo
            return;
        }
        // 1xx/3xx (redirecionamento nao e seguido) ou nada
        $this->erro(502, 'provedor', "O servi\xC3\xA7o de IA do \xC3\xB3rg\xC3\xA3o deu uma resposta inesperada (HTTP " . (int) $this->numStatusProvedor . ").");
    }

    /**
     * cURL: cada linha de cabecalho do provedor. So o status, o tipo e o Retry-After sao lidos; so o Retry-After
     * (validado: segundos ou data HTTP) e repassado, e so num 429.
     */
    public function aoCabecalho($resCurl, $strLinha)
    {
        if (preg_match('#^HTTP/\S+\s+(\d{3})#', $strLinha, $arrM)) {
            // Um novo status (100 Continue, CONNECT de proxy) recomeca a leitura.
            $this->numStatusProvedor = (int) $arrM[1];
            $this->strTipoProvedor = '';
            $this->strRetryAfterProvedor = '';
        } elseif (stripos($strLinha, 'content-type:') === 0) {
            $this->strTipoProvedor = strtolower(trim(substr($strLinha, 13)));
        } elseif (stripos($strLinha, 'retry-after:') === 0) {
            $this->strRetryAfterProvedor = MdSeiProIA::retryAfterValido(substr($strLinha, 12));
        }
        return strlen($strLinha);
    }

    /** cURL: cada pedaco do corpo do provedor. Devolver outro tamanho aborta a transferencia. */
    public function aoPedaco($resCurl, $strDados)
    {
        $numTam = strlen($strDados);
        if ($this->numStatusProvedor >= 200 && $this->numStatusProvedor < 300) {
            if (!$this->bolTransmitindo) {
                $this->cabecalhosSse();
                $this->bolTransmitindo = true;
            }
            // A resposta de sucesso tambem passa pela redacao (um gateway pode ecoar a chave), sem quebrar o
            // streaming: so fica para depois o fim que ainda pode ser o comeco de um segredo (em SSE comum, nada).
            $arrRedigido = MdSeiProIA::redigirFluxo($this->strGuardado, $strDados, $this->arrFormas, false);
            $this->strGuardado = $arrRedigido[1];
            $this->escrever($arrRedigido[0]);
            $this->numUltimaEscrita = microtime(true);
            $this->lerUso($strDados);
            if (connection_aborted()) {
                $this->bolDesconectou = true;
                return 0;
            }
            return $numTam;
        }
        // Erro (ou status inesperado): guarda ate o limite, sem repassar nada ainda (precisa redigir antes).
        $numFalta = self::LIMITE_ERRO_BRUTO - strlen($this->strErro);
        if ($numFalta > 0) {
            $this->strErro .= substr($strDados, 0, $numFalta);
        }
        if (strlen($this->strErro) >= self::LIMITE_ERRO_BRUTO) {
            $this->bolErroCortado = true;
            return 0; // ja basta: o resto nao seria repassado
        }
        return $numTam;
    }

    /** cURL: chamado periodicamente, inclusive em silencio do provedor. Devolver diferente de 0 aborta. */
    public function aoProgresso($resCurl, $numBaixarTotal = 0, $numBaixado = 0, $numEnviarTotal = 0, $numEnviado = 0)
    {
        if (!$this->bolTransmitindo) {
            return 0;
        }
        if (microtime(true) - $this->numUltimaEscrita >= self::INTERVALO_SINAL) {
            // Linha de comentario SSE (o Agente ignora linhas ":"): so escrevendo o PHP percebe que o navegador saiu.
            // So entre linhas (nunca no meio de uma linha "data:" partida) e sem linha em branco (nao encerra evento).
            if ($this->strGuardado === '' && $this->bolFimDeLinha) {
                $this->escrever(": seipro\n");
            }
            $this->numUltimaEscrita = microtime(true);
        }
        if (connection_aborted()) {
            $this->bolDesconectou = true;
            return 1;
        }
        return 0;
    }

    private function escrever($str)
    {
        if ($str === '') {
            return;
        }
        echo $str;
        @flush();
        $this->bolFimDeLinha = substr($str, -1) === "\n";
    }

    private function lerUso($strDados)
    {
        $this->strResto .= $strDados;
        if (strpos($strDados, "\n") === false) {
            if (strlen($this->strResto) > self::LIMITE_RESTO_SSE) {
                $this->strResto = '';
            }
            return;
        }
        $arrLinhas = explode("\n", $this->strResto);
        $this->strResto = (string) array_pop($arrLinhas);
        foreach ($arrLinhas as $strLinha) {
            if (strpos($strLinha, '"usage"') !== false) {
                $arrUso = MdSeiProIA::usoDoPedaco($strLinha);
                if ($arrUso !== null) {
                    $this->arrUso = $arrUso;
                }
            }
        }
        if (strlen($this->strResto) > self::LIMITE_RESTO_SSE) {
            $this->strResto = '';
        }
    }

    /**
     * Erro do provedor: mesmo status, nenhum cabecalho do provedor alem do Retry-After de um 429. O 407 (proxy de
     * saida pedindo autenticacao) vira 502 "provedor". Corpo: MdSeiProIA::erroParaNavegador(): de um JSON so vai a
     * mensagem (e type/code/param), sem user_id/id da organizacao no provedor nem metadata; texto vai redigido (troca
     * toda forma da chave, dos Cabecalhos e dos ParametrosUrl do orgao; corta em 16 KB). UTF-8 invalido nunca impede
     * a resposta.
     */
    private function repassarErroDoProvedor()
    {
        $strCorpo = $this->strErro;
        if ($this->bolErroCortado) {
            // O corte bruto pode ter partido um segredo ao meio no fim do texto: descarta o rabo do tamanho da maior
            // forma de um segredo, para nao sobrar pedaco que redigir() nao reconheca.
            $arrTodas = MdSeiProIA::formasDosSegredos($this->arrCfg);
            $numMargem = $arrTodas ? strlen($arrTodas[0]) : 0;
            $strCorpo = substr($strCorpo, 0, max(0, strlen($strCorpo) - $numMargem));
        }
        $numStatus = (int) $this->numStatusProvedor;
        if ($numStatus > 599) {
            $numStatus = 502;
        }
        if ($numStatus === 407) {
            // 407 vindo da origem o Chrome trata como falha de rede ("Failed to fetch"): e o proxy de saida do SEI
            // (Proxy da configuracao) pedindo autenticacao, nao o provedor.
            $this->erro(502, 'provedor', "O proxy de sa\xC3\xADda do SEI recusou a conex\xC3\xA3o (autentica\xC3\xA7\xC3\xA3o exigida).");
            return;
        }
        if ($numStatus === 429 && $this->strRetryAfterProvedor !== '') {
            // O unico cabecalho do provedor que passa: o Agente espera esse tempo antes de repetir.
            header('Retry-After: ' . $this->strRetryAfterProvedor);
        }
        if (trim($strCorpo) === '') {
            $this->erro($numStatus, 'provedor', "O servi\xC3\xA7o de IA do \xC3\xB3rg\xC3\xA3o recusou o pedido (HTTP " . $numStatus . ").");
            return;
        }
        $arrSaida = MdSeiProIA::erroParaNavegador($strCorpo, strpos($this->strTipoProvedor, 'json') !== false, $numStatus, $this->arrCfg);
        $strCorpo = $arrSaida['corpo'];
        $this->bolRespondeu = true;
        $this->numStatusResposta = $numStatus;
        http_response_code($numStatus);
        header('Content-Type: ' . ($arrSaida['json'] ? 'application/json' : 'text/plain') . '; charset=utf-8');
        header('Cache-Control: no-store');
        header('X-Content-Type-Options: nosniff');
        echo $strCorpo;
    }

    private function cabecalhosSse()
    {
        $this->bolRespondeu = true;
        $this->numStatusResposta = 200;
        if (headers_sent()) {
            return;
        }
        http_response_code(200);
        header('Content-Type: text/event-stream; charset=utf-8');
        header('Cache-Control: no-cache');
        header('X-Accel-Buffering: no');
        header('X-Content-Type-Options: nosniff');
    }

    /** Resposta de erro do proprio modulo: {"error":{"message":"<pt-BR>","codigo":"<...>"}}. */
    private function erro($numStatus, $strCodigo, $strMensagem)
    {
        $this->bolRespondeu = true;
        $this->numStatusResposta = $numStatus;
        if (headers_sent()) {
            return;
        }
        $strJson = json_encode(array('error' => array('message' => (string) $strMensagem, 'codigo' => $strCodigo)));
        if ($strJson === false) {
            $strJson = json_encode(array('error' => array('message' => 'Erro.', 'codigo' => $strCodigo)));
        }
        http_response_code($numStatus);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        header('X-Content-Type-Options: nosniff');
        echo $strJson;
    }

    private function desligarBuffers()
    {
        while (ob_get_level() > 0) {
            if (!@ob_end_clean()) {
                break; // buffer que nao pode ser removido: segue com ele (o streaming pode atrasar)
            }
        }
    }

    private function liberarVaga()
    {
        if ($this->fnLiberar !== null) {
            $fn = $this->fnLiberar;
            $this->fnLiberar = null;
            call_user_func($fn);
        }
    }

    /** Uma linha por chamada de chat (LogUso): so as colunas fixas de linhaDeUso(), nunca conteudo nem chave. */
    private function registrarUso($strModelo, $numInicio)
    {
        if (!$this->arrCfg || $this->arrCfg['LogUso'] === '') {
            return;
        }
        $arrLinha = array(
            'usuario' => $this->arrUsuario['sigla'],
            'unidade' => $this->arrUsuario['unidade'],
            'modelo' => $strModelo,
            'entrada' => $this->arrUso !== null ? $this->arrUso['prompt_tokens'] : '',
            'saida' => $this->arrUso !== null ? $this->arrUso['completion_tokens'] : '',
            'duracao' => round(microtime(true) - $numInicio, 3),
            'status' => $this->numStatusResposta,
        );
        // O tratador de erros do SEI (infraGerarExcecao, Infra.php:206-271) lanca excecao ate com "@": um LogUso que
        // nao pode ser gravado nunca derruba a resposta, e vai ao LogSEI no maximo uma vez por INTERVALO_LOG_USO.
        try {
            $bolGravou = @file_put_contents($this->arrCfg['LogUso'], MdSeiProIA::linhaDeUso($arrLinha), FILE_APPEND | LOCK_EX) !== false;
        } catch (Throwable $e) {
            $bolGravou = false;
        } catch (Exception $e) { // PHP 5 (SEI 3): sem Throwable
            $bolGravou = false;
        }
        if (!$bolGravou) {
            $this->registrarFalhaDoLogUso();
        }
    }

    /** LogUso sem gravar: uma linha no LogSEI por INTERVALO_LOG_USO em todo o servidor (marca no diretorio temporario). */
    private function registrarFalhaDoLogUso()
    {
        try {
            $strDir = defined('DIR_SEI_TEMP') ? DIR_SEI_TEMP : sys_get_temp_dir();
            $strMarca = rtrim($strDir, '/\\') . '/seipro-ia-loguso.marca';
            $numAgora = time();
            $numUltimo = is_file($strMarca) ? (int) @filemtime($strMarca) : 0;
            if ($numUltimo > 0 && $numAgora - $numUltimo >= 0 && $numAgora - $numUltimo < self::INTERVALO_LOG_USO) {
                return;
            }
            @touch($strMarca, $numAgora);
        } catch (Throwable $e) {
            // sem a marca: registra assim mesmo (uma vez neste pedido)
        } catch (Exception $e) { // PHP 5 (SEI 3): sem Throwable
            // sem a marca: registra assim mesmo (uma vez neste pedido)
        }
        $this->gravarLog('SEIPRO{ia}: nao foi possivel gravar o registro de uso (MdSeiPro > IA > LogUso); confira o caminho e a permissao de escrita.');
    }

    /** Uma linha no LogSEI; sem log disponivel, segue sem. */
    private function gravarLog($strMsg)
    {
        try {
            if (class_exists('LogSEI') && class_exists('InfraLog')) {
                LogSEI::getInstance()->gravar($strMsg, InfraLog::$ERRO);
            }
        } catch (Throwable $e) {
            // sem log: segue
        } catch (Exception $e) { // PHP 5 (SEI 3): sem Throwable
            // sem log: segue
        }
    }

    /**
     * Excecao em qualquer ponto: 500 curto. Ao LogSEI vai a classe, arquivo:linha e - so se a configuracao ja foi
     * lida, para poder redigir - a mensagem com os segredos trocados. Nunca a pilha.
     */
    public function falhaInterna($e)
    {
        $strMsg = 'SEIPRO{ia}: ' . get_class($e) . ' em ' . basename((string) $e->getFile()) . ':' . (int) $e->getLine();
        if ($this->arrCfg) {
            $strMsg .= ' - ' . MdSeiProIA::redigir((string) $e->getMessage(), $this->arrCfg);
        }
        $this->gravarLog($strMsg);
        $this->liberarVaga();
        if (!$this->bolTransmitindo) {
            $this->desligarBuffers();
            $this->erro(500, 'interno', "Erro interno no repasse de IA do SEI Pro.");
        }
    }

    /** Fim do pedido (inclusive erro fatal ou tempo esgotado): solta a vaga e, se nada foi respondido, 500 curto. */
    public function aoEncerrar()
    {
        $this->liberarVaga();
        $arrErro = error_get_last();
        $arrFatais = array(E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR, E_USER_ERROR);
        if (!$this->bolRespondeu && !headers_sent() && is_array($arrErro) && in_array($arrErro['type'], $arrFatais, true)) {
            $this->desligarBuffers();
            $this->erro(500, 'interno', "Erro interno no repasse de IA do SEI Pro.");
        }
    }
}

$objSeiProRepasseIA = new MdSeiProIARepasse();
try {
    // No escopo global, como em qualquer pagina do SEI (o SEI.php cria globais, ex. $SEI_MODULOS).
    require_once __DIR__ . '/../../SEI.php';
    $objSeiProRepasseIA->executar();
} catch (Throwable $e) {
    $objSeiProRepasseIA->falhaInterna($e);
} catch (Exception $e) { // PHP 5 (SEI 3): sem Throwable
    $objSeiProRepasseIA->falhaInterna($e);
}
