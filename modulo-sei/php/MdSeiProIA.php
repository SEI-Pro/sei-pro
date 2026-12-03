<?php
/**
 * Regras puras do repasse de IA do modulo SEI Pro (usadas por ia.php e pela
 * integracao). Sem dependencias do SEI.
 *
 * Contrato de bytes: este arquivo e ASCII puro (seguro em ISO-8859-1). As
 * mensagens ao usuario sao devolvidas em UTF-8 (escapes "\xC3\xA3" etc.),
 * porque o ia.php responde JSON UTF-8. Nada aqui usa recursos so do PHP 8.
 *
 * Segredo: a Chave (e os valores de Cabecalhos) do orgao nunca sai daqui:
 * redigir() a tira de qualquer texto vindo do provedor, modelosParaNavegador()
 * nao a conhece e linhaDeUso() so aceita colunas fixas, nunca conteudo.
 */
class MdSeiProIA
{
    const TEMPO_MAXIMO = 300;
    const TAMANHO_MAXIMO = 20;
    const MAX_SIMULTANEAS = 10;
    const MAX_SIMULTANEAS_POR_USUARIO = 2;
    const LIMITE_ERRO = 16384;
    /** Maior mensagem de erro do provedor que vai ao navegador (bytes). */
    const LIMITE_MENSAGEM_ERRO = 2000;
    const MAX_ID_MODELO_NA_MENSAGEM = 100;
    /**
     * A IA so liga a partir desta versao do SEI: a leitura da sessao sem validar (ia.php, usuarioLogado) foi
     * conferida so nas fontes do SEI 5. No SEI 4.x o Agente fica escondido e o ia.php responde 404 "config".
     */
    const VERSAO_MINIMA_SEI = '5.0.0';

    /**
     * A versao do SEI (SEI_VERSAO, definida em sei/web/SEI.php e passada a inicializar() dos modulos) permite a IA?
     * Versao vazia, ausente ou que nao seja numero de versao: nao.
     */
    public static function versaoComIA($mixVersao)
    {
        if (!is_string($mixVersao) || !preg_match('/^\d+(\.\d+)*/', trim($mixVersao), $arrM)) {
            return false;
        }
        return version_compare($arrM[0], self::VERSAO_MINIMA_SEI, '>=');
    }

    /**
     * Lista branca dos campos do corpo chat/completions. Conferida contra
     * agente-ia/src/motor/provedor.ts (criarProvedor, parametrosDoModelo,
     * montar), servicos que nao sao o OpenRouter:
     *  - model, messages, tools, stream: sempre enviados -> DENTRO.
     *    (cache_control, quando houver, vai DENTRO de messages, nao e campo do corpo.)
     *  - stream_options ({include_usage:true}): enviado fora do OpenRouter -> DENTRO.
     *  - temperature, top_p, max_tokens, frequency_penalty, presence_penalty:
     *    ajustes do usuario (parametrosDoModelo) -> DENTRO.
     *  - max_completion_tokens: o provedor renomeia max_tokens para ele no 400 da
     *    OpenAI -> DENTRO.
     *  - reasoning_effort: o provedor o acrescenta ("none") para modelos de
     *    raciocinio que recusam ferramentas -> DENTRO.
     *  - tool_choice: o Agente nao envia hoje, mas e do contrato OpenAI -> DENTRO
     *    (pedido do desenho).
     *  - parallel_tool_calls, usage ({include:true}), provider ({data_collection}):
     *    so enviados quando o servico e OpenRouter -> FORA (um servidor
     *    compativel pode recusa-los; e o orgao decide o provedor, nao o navegador).
     *  - HTTP-Referer / X-Title: cabecalhos so do OpenRouter, nao sao do corpo -> FORA.
     * Qualquer outro campo (plugins, user, metadata, n, logit_bias...) -> FORA.
     */
    private static $arrListaBranca = array(
        'model', 'messages', 'tools', 'tool_choice', 'stream', 'stream_options',
        'temperature', 'top_p', 'max_tokens', 'max_completion_tokens',
        'reasoning_effort', 'frequency_penalty', 'presence_penalty',
    );

    /**
     * Valida a configuracao IA do orgao e aplica os padroes. Devolve [] se
     * Url, Chave ou Modelos faltarem ou forem invalidos.
     * Modelos: ['id' => ['nome' => '...', 'imagem' => true], ...]. Uma lista so de ids (['gpt-4.1', 'gpt-4.1-mini'])
     * tambem vale: cada id vira um modelo com nome = id e sem imagem (sem isso, o modelo viraria "0", "1"...).
     */
    public static function configuracao($arrIA)
    {
        if (!is_array($arrIA)) {
            return array();
        }
        $strUrl = isset($arrIA['Url']) && is_string($arrIA['Url']) ? rtrim(trim($arrIA['Url']), '/') : '';
        if (!preg_match('#^https?://[^\s/]#i', $strUrl)) {
            return array();
        }
        $strChave = isset($arrIA['Chave']) && is_string($arrIA['Chave']) ? trim($arrIA['Chave']) : '';
        if ($strChave === '') {
            return array();
        }
        $arrModelos = array();
        if (isset($arrIA['Modelos']) && is_array($arrIA['Modelos'])) {
            foreach ($arrIA['Modelos'] as $mixChave => $arrM) {
                if (is_int($mixChave) && is_string($arrM)) {
                    // Lista so de ids: array('gpt-4.1', 'gpt-4.1-mini').
                    $strId = trim($arrM);
                    $arrM = array();
                } else {
                    $strId = (string) $mixChave;
                }
                if ($strId === '') {
                    continue;
                }
                $arrM = is_array($arrM) ? $arrM : array();
                $arrModelos[$strId] = array(
                    'nome' => isset($arrM['nome']) && is_string($arrM['nome']) && $arrM['nome'] !== '' ? $arrM['nome'] : $strId,
                    'imagem' => !empty($arrM['imagem']),
                );
            }
        }
        if (!$arrModelos) {
            return array();
        }
        $arrIds = array_map('strval', array_keys($arrModelos));
        if (isset($arrIA['ModeloPadrao']) && $arrIA['ModeloPadrao'] !== '') {
            $strPadrao = (string) $arrIA['ModeloPadrao'];
            if (!isset($arrModelos[$strPadrao])) {
                return array();
            }
        } else {
            $strPadrao = $arrIds[0];
        }
        $strAux = '';
        if (isset($arrIA['ModeloAuxiliar']) && is_scalar($arrIA['ModeloAuxiliar']) && isset($arrModelos[(string) $arrIA['ModeloAuxiliar']])) {
            $strAux = (string) $arrIA['ModeloAuxiliar'];
        }
        $arrCab = array();
        if (isset($arrIA['Cabecalhos']) && is_array($arrIA['Cabecalhos'])) {
            foreach ($arrIA['Cabecalhos'] as $strN => $strV) {
                if (is_string($strN) && $strN !== '' && is_scalar($strV)) {
                    $arrCab[$strN] = (string) $strV;
                }
            }
        }
        return array(
            'Url' => $strUrl,
            'Chave' => $strChave,
            'Modelos' => $arrModelos,
            'ModeloPadrao' => $strPadrao,
            'ModeloAuxiliar' => $strAux,
            'Cabecalhos' => $arrCab,
            'Autenticacao' => isset($arrIA['Autenticacao']) && $arrIA['Autenticacao'] === 'api-key' ? 'api-key' : 'bearer',
            'ParametrosUrl' => isset($arrIA['ParametrosUrl']) && is_array($arrIA['ParametrosUrl']) ? $arrIA['ParametrosUrl'] : array(),
            'Proxy' => isset($arrIA['Proxy']) && is_string($arrIA['Proxy']) ? trim($arrIA['Proxy']) : '',
            'TempoMaximo' => self::inteiroPositivo($arrIA, 'TempoMaximo', self::TEMPO_MAXIMO),
            'TamanhoMaximo' => self::inteiroPositivo($arrIA, 'TamanhoMaximo', self::TAMANHO_MAXIMO),
            'MaxSimultaneas' => self::inteiroPositivo($arrIA, 'MaxSimultaneas', self::MAX_SIMULTANEAS),
            'MaxSimultaneasPorUsuario' => self::inteiroPositivo($arrIA, 'MaxSimultaneasPorUsuario', self::MAX_SIMULTANEAS_POR_USUARIO),
            'LogUso' => isset($arrIA['LogUso']) && is_string($arrIA['LogUso']) ? trim($arrIA['LogUso']) : '',
        );
    }

    private static function inteiroPositivo($arrIA, $strChave, $numPadrao)
    {
        if (isset($arrIA[$strChave]) && is_numeric($arrIA[$strChave]) && (int) $arrIA[$strChave] > 0) {
            return (int) $arrIA[$strChave];
        }
        return $numPadrao;
    }

    /**
     * Confere o modelo e deixa so os campos da lista branca. Devolve
     * ['corpo' => array] ou ['erro' => ['status' => int, 'mensagem' => string]].
     */
    public static function sanearCorpo($arrCorpo, $arrCfg)
    {
        $arrSaida = array();
        foreach (self::$arrListaBranca as $strCampo) {
            if (is_array($arrCorpo) && array_key_exists($strCampo, $arrCorpo)) {
                $arrSaida[$strCampo] = $arrCorpo[$strCampo];
            }
        }
        $mixModelo = isset($arrSaida['model']) ? $arrSaida['model'] : '';
        if ($mixModelo === '' || $mixModelo === null) {
            $arrSaida['model'] = $arrCfg['ModeloPadrao'];
        } elseif (!is_string($mixModelo) || !isset($arrCfg['Modelos'][$mixModelo])) {
            // O id vem do navegador: so ASCII visivel e curto, para a mensagem
            // ser sempre JSON valido e nao carregar lixo.
            $strId = is_string($mixModelo) ? $mixModelo : '';
            $strId = substr(preg_replace('/[^\x20-\x7E]/', '?', $strId), 0, self::MAX_ID_MODELO_NA_MENSAGEM);
            return array('erro' => array(
                'status' => 400,
                'mensagem' => "Modelo n\xC3\xA3o permitido pelo \xC3\xB3rg\xC3\xA3o: " . $strId,
            ));
        }
        $arrSaida['stream'] = true;
        // Sempre pedir o consumo no ultimo pedaco (o registro de uso precisa dos tokens). So include_usage:
        // qualquer outra opcao de stream que o navegador mande fica de fora.
        $arrSaida['stream_options'] = array('include_usage' => true);
        return array('corpo' => $arrSaida);
    }

    /**
     * Valores de Cabecalhos e ParametrosUrl com menos que isto nao sao redigidos: um "1" ou um "antaq" apagaria
     * toda ocorrencia no texto (inclusive na resposta do modelo, que tambem passa pela redacao). A Chave e sempre.
     */
    const MIN_VALOR_REDIGIDO = 8;

    /** Nome de cabecalho/parametro que indica segredo (redacao do fluxo de sucesso; ver formasDosSegredos). */
    const NOME_SIGILOSO = '/key|token|secret|sig|pass|auth|senha|chave|credential|cookie/i';

    public static function nomeSigiloso($mixNome)
    {
        return is_string($mixNome) && preg_match(self::NOME_SIGILOSO, $mixNome) === 1;
    }

    /**
     * Tira de um texto do provedor toda ocorrencia da Chave (crua, escapada em
     * JSON, em URL), dos valores de Cabecalhos e dos valores de ParametrosUrl
     * (um gateway pode levar segredo na query, ex.: ?key=..., e o provedor ecoa
     * a URL no erro; valores curtos, abaixo de MIN_VALOR_REDIGIDO, ficam);
     * corta em 16384 bytes. A troca vem ANTES do corte, para o corte nao deixar
     * meia chave.
     */
    public static function redigir($strTexto, $arrCfg)
    {
        $strTexto = (string) $strTexto;
        $bolUtf8 = preg_match('//u', $strTexto) === 1;
        foreach (self::formasDosSegredos($arrCfg) as $strS) {
            $strTexto = str_replace($strS, self::marca(), $strTexto);
        }
        if (strlen($strTexto) > self::LIMITE_ERRO) {
            $strTexto = substr($strTexto, 0, self::LIMITE_ERRO);
            // Nao deixar meio caractere UTF-8 no fim (quebraria o json_encode).
            for ($i = 0; $bolUtf8 && $i < 3 && preg_match('//u', $strTexto) !== 1; $i++) {
                $strTexto = substr($strTexto, 0, -1);
            }
        }
        return $strTexto;
    }

    /**
     * UTF-8 invalido -> UTF-8 valido (sequencias quebradas trocadas ou descartadas), para o json_decode. Sem mbstring,
     * iconv com //IGNORE; sem nenhum dos dois (ou se o iconv recusar), '' - o JSON fica ilegivel e o erro vira a
     * mensagem generica com o status, como um corpo cortado.
     */
    public static function utf8Consertado($str)
    {
        if (function_exists('mb_convert_encoding')) {
            return (string) mb_convert_encoding($str, 'UTF-8', 'UTF-8');
        }
        if (function_exists('iconv')) {
            $strSaida = @iconv('UTF-8', 'UTF-8//IGNORE', $str);
            return is_string($strSaida) ? $strSaida : '';
        }
        return '';
    }

    /**
     * Erro do provedor como vai ao navegador: so a mensagem. Corpo JSON em qualquer das formas conhecidas
     * ({"error":{"message",...}}, {"error":"..."}, {"message":"..."}) vira {"error":{"message","type","code","param"}}
     * (type, code e param so quando escalares: o Agente reconhece por eles falta de credito e parametro recusado). O
     * resto fica no servidor: user_id e id da organizacao no provedor, metadata, provider_name... Na OpenRouter, a
     * mensagem generica ganha a do provedor de baixo (error.metadata.raw). JSON sem mensagem, ou Content-Type JSON com
     * corpo ilegivel (cortado): mensagem generica com o status, nada do corpo. Outro corpo (texto): redigir(), como
     * sempre. Nunca leva "codigo": e assim que o Agente separa o erro do provedor do erro do proprio repasse.
     * Os segredos saem antes e depois de decodificar (escapados em JSON, so aparecem crus depois).
     * Devolve array('json' => bool, 'corpo' => string).
     */
    public static function erroParaNavegador($strCorpo, $bolTipoJson, $numStatus, $arrCfg)
    {
        $strCorpo = self::redigir($strCorpo, $arrCfg);
        $strUtf8 = preg_match('//u', $strCorpo) === 1 ? $strCorpo : self::utf8Consertado($strCorpo);
        $mixJson = json_decode($strUtf8, true);
        if (!is_array($mixJson)) {
            if (!$bolTipoJson) {
                return array('json' => false, 'corpo' => $strCorpo);
            }
            $mixJson = array();
        }
        $strMsg = '';
        $arrExtras = array();
        $mixErro = isset($mixJson['error']) ? $mixJson['error'] : null;
        if (is_string($mixErro)) {
            $strMsg = $mixErro;
        } elseif (is_array($mixErro)) {
            if (isset($mixErro['message']) && is_scalar($mixErro['message'])) {
                $strMsg = (string) $mixErro['message'];
            }
            foreach (array('type', 'code', 'param') as $strCampo) {
                if (isset($mixErro[$strCampo]) && is_scalar($mixErro[$strCampo])) {
                    $arrExtras[$strCampo] = is_string($mixErro[$strCampo])
                        ? self::cortarUtf8(self::redigir($mixErro[$strCampo], $arrCfg), 200)
                        : $mixErro[$strCampo];
                }
            }
            $strDeBaixo = self::mensagemDeBaixo($mixErro);
            if ($strDeBaixo !== '' && strpos($strMsg, $strDeBaixo) === false) {
                $strMsg = $strMsg === '' ? $strDeBaixo : $strMsg . ': ' . $strDeBaixo;
            }
        }
        if ($strMsg === '' && isset($mixJson['message']) && is_scalar($mixJson['message'])) {
            $strMsg = (string) $mixJson['message'];
        }
        $strMsg = self::cortarUtf8(self::redigir(trim($strMsg), $arrCfg), self::LIMITE_MENSAGEM_ERRO);
        if ($strMsg === '') {
            $strMsg = "O servi\xC3\xA7o de IA do \xC3\xB3rg\xC3\xA3o respondeu HTTP " . (int) $numStatus . '.';
        }
        $strSaida = json_encode(array('error' => array('message' => $strMsg) + $arrExtras), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        if ($strSaida === false) {
            $strSaida = json_encode(array('error' => array('message' => 'HTTP ' . (int) $numStatus)));
        }
        return array('json' => true, 'corpo' => $strSaida);
    }

    /** OpenRouter: a mensagem do provedor de baixo, em error.metadata.raw (texto JSON, objeto ou texto puro). */
    private static function mensagemDeBaixo($arrErro)
    {
        if (!isset($arrErro['metadata']) || !is_array($arrErro['metadata']) || !isset($arrErro['metadata']['raw'])) {
            return '';
        }
        $mixRaw = $arrErro['metadata']['raw'];
        if (is_string($mixRaw)) {
            $mixDecod = json_decode($mixRaw, true);
            if (!is_array($mixDecod)) {
                return trim($mixRaw);
            }
            $mixRaw = $mixDecod;
        }
        if (!is_array($mixRaw)) {
            return '';
        }
        if (isset($mixRaw['error']) && is_array($mixRaw['error']) && isset($mixRaw['error']['message']) && is_string($mixRaw['error']['message'])) {
            return trim($mixRaw['error']['message']);
        }
        if (isset($mixRaw['error']) && is_string($mixRaw['error'])) {
            return trim($mixRaw['error']);
        }
        if (isset($mixRaw['message']) && is_string($mixRaw['message'])) {
            return trim($mixRaw['message']);
        }
        return '';
    }

    /** Corta em $numMax bytes sem deixar meio caractere UTF-8 no fim. */
    private static function cortarUtf8($str, $numMax)
    {
        if (strlen($str) <= $numMax) {
            return $str;
        }
        $str = substr($str, 0, $numMax);
        for ($i = 0; $i < 3 && preg_match('//u', $str) !== 1; $i++) {
            $str = substr($str, 0, -1);
        }
        return $str;
    }

    /** O que entra no lugar de um segredo. */
    public static function marca()
    {
        return "[chave do \xC3\xB3rg\xC3\xA3o]";
    }

    /**
     * Todas as formas em que um segredo da configuracao (Chave; valores de Cabecalhos e de ParametrosUrl com
     * MIN_VALOR_REDIGIDO ou mais) pode aparecer num texto: crua, em URL (rawurlencode/urlencode) e escapada em
     * JSON (com e sem "\/"). Sem repeticoes, mais longas primeiro (uma forma curta nao pode quebrar uma longa).
     *
     * $bolSoNomesSigilosos (redacao do fluxo de SUCESSO): so a Chave e os valores cujo NOME (do cabecalho ou do
     * parametro) parece sigiloso (NOME_SIGILOSO: key, token, secret, sig, pass, auth...). Um api-version
     * "2024-10-21" do Azure ou um OpenAI-Organization nao sao segredo e aparecem de verdade no texto do modelo e em
     * argumentos de ferramenta: troca-los corromperia a resposta. No corpo de erro (redigir) continua tudo.
     */
    public static function formasDosSegredos($arrCfg, $bolSoNomesSigilosos = false)
    {
        $arrOrigens = array();
        if (isset($arrCfg['Chave'])) {
            $arrOrigens[] = (string) $arrCfg['Chave'];
        }
        if (isset($arrCfg['Cabecalhos']) && is_array($arrCfg['Cabecalhos'])) {
            foreach ($arrCfg['Cabecalhos'] as $strN => $strV) {
                if (is_scalar($strV) && strlen((string) $strV) >= self::MIN_VALOR_REDIGIDO
                    && (!$bolSoNomesSigilosos || self::nomeSigiloso($strN))) {
                    $arrOrigens[] = (string) $strV;
                }
            }
        }
        if (isset($arrCfg['ParametrosUrl']) && is_array($arrCfg['ParametrosUrl'])) {
            // Aninhado: vale o nome da folha ou de qualquer nivel acima (ex.: auth[id]).
            $fnColetar = function ($arr, $bolPaiSigiloso) use (&$fnColetar, &$arrOrigens, $bolSoNomesSigilosos) {
                foreach ($arr as $mixN => $mixV) {
                    $bolSigiloso = $bolPaiSigiloso || MdSeiProIA::nomeSigiloso($mixN);
                    if (is_array($mixV)) {
                        $fnColetar($mixV, $bolSigiloso);
                    } elseif (is_scalar($mixV) && strlen((string) $mixV) >= MdSeiProIA::MIN_VALOR_REDIGIDO
                        && (!$bolSoNomesSigilosos || $bolSigiloso)) {
                        $arrOrigens[] = (string) $mixV;
                    }
                }
            };
            $fnColetar($arrCfg['ParametrosUrl'], false);
        }
        $arrFormas = array();
        foreach ($arrOrigens as $strS) {
            if ($strS === '') {
                continue;
            }
            $arrFormas[] = $strS;
            $arrFormas[] = rawurlencode($strS);
            $arrFormas[] = urlencode($strS);
            $strJson = json_encode($strS);
            if (is_string($strJson)) {
                $arrFormas[] = substr($strJson, 1, -1);
            }
            $strJson = json_encode($strS, JSON_UNESCAPED_SLASHES);
            if (is_string($strJson)) {
                $arrFormas[] = substr($strJson, 1, -1);
            }
        }
        $arrFormas = array_values(array_unique($arrFormas));
        usort($arrFormas, array('MdSeiProIA', 'maisLongoPrimeiro'));
        return $arrFormas;
    }

    /**
     * Redacao de um fluxo: a resposta SSE de sucesso tambem nao pode levar um segredo que o provedor ecoe, nem
     * partido entre dois pedacos. $strGuardado e o que a chamada anterior segurou; $arrFormas vem de
     * formasDosSegredos(). Troca os segredos inteiros e segura so o fim do texto que ainda pode ser o comeco de um
     * segredo (num fluxo SSE comum, cujos pedacos terminam em "\n", nada e segurado). Em $bolFim, o que sobrou e no
     * maximo um comeco de segredo: vai como esta se for curto (< MIN_VALOR_REDIGIDO), senao vira a marca.
     * Devolve array(texto pronto para enviar, novo guardado).
     */
    public static function redigirFluxo($strGuardado, $strDados, $arrFormas, $bolFim)
    {
        $str = (string) $strGuardado . (string) $strDados;
        foreach ($arrFormas as $strS) {
            $str = str_replace($strS, self::marca(), $str);
        }
        $numSegurar = self::comecoDeSegredoNoFim($str, $arrFormas);
        if ($numSegurar === 0) {
            return array($str, '');
        }
        // (string): no PHP 7, substr() que nao sobra nada pode devolver false.
        $strPronto = (string) substr($str, 0, strlen($str) - $numSegurar);
        $strResto = (string) substr($str, -$numSegurar);
        if ($bolFim) {
            return array($strPronto . ($numSegurar < self::MIN_VALOR_REDIGIDO ? $strResto : self::marca()), '');
        }
        return array($strPronto, $strResto);
    }

    /** Tamanho do maior fim de $str que e comeco (proprio) de alguma forma de segredo; 0 se nenhum. */
    private static function comecoDeSegredoNoFim($str, $arrFormas)
    {
        $numTam = strlen($str);
        $numMaior = 0;
        foreach ($arrFormas as $strS) {
            for ($k = min(strlen($strS) - 1, $numTam); $k > $numMaior; $k--) {
                if (substr_compare($str, $strS, $numTam - $k, $k) === 0) {
                    $numMaior = $k;
                    break;
                }
            }
        }
        return $numMaior;
    }

    public static function maisLongoPrimeiro($strA, $strB)
    {
        return strlen($strB) - strlen($strA);
    }

    /**
     * Resposta de GET /models: so o que o navegador precisa. Nunca Url/Chave.
     */
    public static function modelosParaNavegador($arrCfg)
    {
        $arrData = array();
        $strAux = isset($arrCfg['ModeloAuxiliar']) ? (string) $arrCfg['ModeloAuxiliar'] : '';
        foreach ($arrCfg['Modelos'] as $strId => $arrM) {
            $strId = (string) $strId;
            $arrData[] = array(
                'id' => $strId,
                'name' => (string) $arrM['nome'],
                'imagem' => !empty($arrM['imagem']),
                'padrao' => $strId === (string) $arrCfg['ModeloPadrao'],
                'auxiliar' => $strAux !== '' && $strId === $strAux,
            );
        }
        return array('data' => $arrData);
    }

    /**
     * Uma linha TSV (com "\n" no fim) por chamada: data, usuario, unidade,
     * modelo, tokens de entrada, tokens de saida, duracao (s), status. So estas
     * colunas, lidas por nome: qualquer outra coisa em $arrDados (mensagens,
     * chave...) e ignorada. Tabs e quebras nos valores viram espaco.
     */
    public static function linhaDeUso($arrDados)
    {
        $arrCampos = array('data', 'usuario', 'unidade', 'modelo', 'entrada', 'saida', 'duracao', 'status');
        $arrCol = array();
        foreach ($arrCampos as $strC) {
            $mix = isset($arrDados[$strC]) ? $arrDados[$strC] : '';
            if ($strC === 'data' && $mix === '') {
                $mix = date('Y-m-d H:i:s');
            }
            $str = is_scalar($mix) ? (string) $mix : '';
            $arrCol[] = trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $str));
        }
        return implode("\t", $arrCol) . "\n";
    }

    /**
     * Le o consumo de tokens de um pedaco SSE ("data: {...}"). Devolve
     * ['prompt_tokens' => int, 'completion_tokens' => int] ou null.
     */
    public static function usoDoPedaco($strLinhaSse)
    {
        $str = trim((string) $strLinhaSse);
        if (strpos($str, 'data:') !== 0 || strpos($str, '"usage"') === false) {
            return null;
        }
        $arr = json_decode(trim(substr($str, 5)), true);
        if (!is_array($arr) || !isset($arr['usage']) || !is_array($arr['usage'])) {
            return null;
        }
        $arrU = $arr['usage'];
        return array(
            'prompt_tokens' => isset($arrU['prompt_tokens']) ? (int) $arrU['prompt_tokens'] : 0,
            'completion_tokens' => isset($arrU['completion_tokens']) ? (int) $arrU['completion_tokens'] : 0,
        );
    }

    /**
     * JSON com escape de metade de par UTF-16 ("\ud83d" sem o "\udexx" que o completa, ou o contrario): o
     * json_decode do PHP recusa (JSON_ERROR_UTF16) e, como o Agente reenvia o historico inteiro a cada pedido, a
     * conversa inteira travaria. Troca cada metade solta por "\ufffd" (U+FFFD, caractere de substituicao) e deixa
     * todo o resto como esta. Percorre os escapes da esquerda para a direita, cada barra invertida com o caractere
     * que ela escapa: "\\ud83d" (barra escapada seguida de texto) nao e escape de unicode e nao e mexido.
     */
    public static function consertarSubstitutos($strJson)
    {
        $strRet = preg_replace_callback(
            '/\\\\(?:(u[dD][89abAB][0-9a-fA-F]{2}\\\\u[dD][c-fC-F][0-9a-fA-F]{2})|(u[dD][89a-fA-F][0-9a-fA-F]{2})|(.))/s',
            array('MdSeiProIA', 'substitutoSolto'),
            (string) $strJson
        );
        return is_string($strRet) ? $strRet : (string) $strJson;
    }

    /** preg_replace_callback de consertarSubstitutos: so a metade solta (grupo 2) muda. */
    public static function substitutoSolto($arrM)
    {
        if (isset($arrM[2]) && $arrM[2] !== '' && (!isset($arrM[3]) || $arrM[3] === '')) {
            return '\\ufffd';
        }
        return $arrM[0];
    }

    /**
     * Valor do Retry-After do provedor que pode ir ao navegador: so segundos (digitos) ou data HTTP
     * ("Wed, 21 Oct 2015 07:28:00 GMT"). Qualquer outra coisa: '' (nao repassa).
     */
    public static function retryAfterValido($mixValor)
    {
        $str = is_string($mixValor) ? trim($mixValor) : '';
        if (preg_match('/^\d{1,9}$/', $str)) {
            return $str;
        }
        if (preg_match('/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/', $str) && strtotime($str) !== false) {
            return $str;
        }
        return '';
    }
}

/**
 * Vagas de chamadas simultaneas: um arquivo por vaga, com flock. Se o
 * processo morrer, o SO solta o bloqueio (nada de contador preso). O nome do
 * arquivo por usuario usa hash, nunca o login.
 */
class MdSeiProIAVagas
{
    private $strDir;
    private $numGlobal;
    private $numPorUsuario;

    public function __construct($strDir, $numGlobal, $numPorUsuario)
    {
        $this->strDir = rtrim((string) $strDir, '/\\');
        $this->numGlobal = max(1, (int) $numGlobal);
        $this->numPorUsuario = max(1, (int) $numPorUsuario);
    }

    /**
     * Ocupa uma vaga do usuario e uma global. Devolve o liberador (callable,
     * pode ser chamado mais de uma vez) ou null se lotado (ou se o diretorio
     * nao puder ser usado: na duvida, nao deixa passar).
     */
    public function ocupar($strUsuario)
    {
        if (!is_dir($this->strDir) && !@mkdir($this->strDir, 0700, true) && !is_dir($this->strDir)) {
            return null;
        }
        $strHash = substr(hash('sha256', (string) $strUsuario), 0, 16);
        $resUsuario = $this->tentar('u-' . $strHash . '-', $this->numPorUsuario);
        if ($resUsuario === null) {
            return null;
        }
        $resGlobal = $this->tentar('g-', $this->numGlobal);
        if ($resGlobal === null) {
            self::soltar($resUsuario);
            return null;
        }
        $arrRes = array($resUsuario, $resGlobal);
        $bolFeito = false;
        return function () use (&$arrRes, &$bolFeito) {
            if ($bolFeito) {
                return;
            }
            $bolFeito = true;
            foreach ($arrRes as $res) {
                MdSeiProIAVagas::soltar($res);
            }
        };
    }

    private function tentar($strPrefixo, $numVagas)
    {
        for ($i = 0; $i < $numVagas; $i++) {
            $res = @fopen($this->strDir . '/' . $strPrefixo . $i . '.lock', 'c');
            if (!$res) {
                continue;
            }
            if (flock($res, LOCK_EX | LOCK_NB)) {
                return $res;
            }
            fclose($res);
        }
        return null;
    }

    public static function soltar($res)
    {
        if (is_resource($res)) {
            flock($res, LOCK_UN);
            fclose($res);
        }
    }
}
