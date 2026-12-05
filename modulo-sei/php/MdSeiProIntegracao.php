<?php
/**
 * Classe de integracao do modulo SEI Pro. O SEI a carrega de
 * modulos/seipro/MdSeiProIntegracao.php (chave 'MdSeiProIntegracao' => 'seipro'
 * em SEI > Modulos) e chama inicializar() em todo pedido.
 */
// Acesso HTTP direto a este arquivo (fora do SEI): nao ha SeiIntegracao; sai quieto, sem fatal.
if (!class_exists('SeiIntegracao')) {
    return;
}

class MdSeiProIntegracao extends SeiIntegracao
{
    private static $objInjetor = null;
    private static $arrTabela = false; // false = ainda nao carregada; null = indisponivel
    private static $strFalha = null; // por que o modulo esta inerte (vai ao LogSEI so em pagina do controlador)
    private static $bolFalhaRegistrada = false;
    /** Com o modulo quebrado, no maximo um registro por intervalo (s) em todo o servidor, nao um por pagina. */
    const INTERVALO_LOG_FALHA = 3600;

    public function getNome()
    {
        return 'SEI Pro';
    }

    public function getVersao()
    {
        $arrTabela = self::tabela();
        return ($arrTabela !== null && isset($arrTabela['versao'])) ? (string) $arrTabela['versao'] : '0';
    }

    public function getInstituicao()
    {
        return 'SEI Pro';
    }

    /**
     * Carrega injecao.php uma unica vez. Arquivo ausente ou quebrado nunca e fatal:
     * devolve null (modulo inerte) e guarda o motivo para registrarFalha().
     */
    private static function tabela()
    {
        if (self::$arrTabela !== false) {
            return self::$arrTabela;
        }
        self::$arrTabela = null;
        try {
            $strArq = dirname(__FILE__) . '/injecao.php';
            if (!is_file($strArq)) {
                throw new Exception('injecao.php ausente');
            }
            $arrTabela = include $strArq;
            if (!is_array($arrTabela) || !isset($arrTabela['blocos'])) {
                throw new Exception('injecao.php invalido');
            }
            self::$arrTabela = $arrTabela;
        } catch (Throwable $e) {
            self::$strFalha = 'SEIPRO{tabela}: ' . $e->getMessage();
        } catch (Exception $e) { // PHP 5 (SEI 3): sem Throwable
            self::$strFalha = 'SEIPRO{tabela}: ' . $e->getMessage();
        }
        return self::$arrTabela;
    }

    /** Carrega a classe do injetor. Arquivo ausente ou quebrado nunca e fatal: false (modulo inerte). */
    private static function carregarInjetor()
    {
        if (class_exists('MdSeiProInjetor', false)) {
            return true;
        }
        try {
            $strArq = dirname(__FILE__) . '/MdSeiProInjetor.php';
            if (!is_file($strArq)) {
                throw new Exception('MdSeiProInjetor.php ausente');
            }
            include_once $strArq;
            if (!class_exists('MdSeiProInjetor', false)) {
                throw new Exception('MdSeiProInjetor.php sem a classe MdSeiProInjetor');
            }
            return true;
        } catch (Throwable $e) {
            self::$strFalha = 'SEIPRO{injetor}: ' . $e->getMessage();
            return false;
        } catch (Exception $e) { // PHP 5 (SEI 3): sem Throwable
            self::$strFalha = 'SEIPRO{injetor}: ' . $e->getMessage();
            return false;
        }
    }

    /**
     * O orgao configurou IA (MdSeiPro/IA valida) e o SEI e 5.0 ou superior (MdSeiProIA::versaoComIA: a leitura da
     * sessao do ia.php so foi conferida no SEI 5)? Qualquer falha ao carregar MdSeiProIA.php ou ler a configuracao
     * vale false: nunca derruba a pagina do SEI.
     */
    private static function temIA($strVersaoSEI)
    {
        try {
            if (!class_exists('MdSeiProIA', false)) {
                $strArq = dirname(__FILE__) . '/MdSeiProIA.php';
                if (!is_file($strArq)) {
                    return false;
                }
                include_once $strArq;
                if (!class_exists('MdSeiProIA', false)) {
                    return false;
                }
            }
            if (!MdSeiProIA::versaoComIA($strVersaoSEI)) {
                return false;
            }
            $arrIA = ConfiguracaoSEI::getInstance()->getValor('MdSeiPro', 'IA', false);
            return is_array($arrIA) && MdSeiProIA::configuracao($arrIA) !== array();
        } catch (Throwable $e) {
            return false;
        } catch (Exception $e) { // PHP 5 (SEI 3): sem Throwable
            return false;
        }
    }

    /**
     * Leva ao LogSEI o motivo de o modulo estar inerte: uma vez por pedido e, entre pedidos, no maximo uma vez por
     * INTERVALO_LOG_FALHA (marca com a data no diretorio temporario). Sem conseguir gravar a marca, registra assim mesmo.
     */
    private static function registrarFalha()
    {
        if (self::$strFalha === null || self::$bolFalhaRegistrada) {
            return;
        }
        self::$bolFalhaRegistrada = true;
        self::registrarComIntervalo(self::$strFalha, 'seipro-modulo-falha.marca');
    }

    /**
     * Grava no LogSEI no maximo uma vez por INTERVALO_LOG_FALHA para cada marca (arquivo no diretorio temporario).
     * Sem conseguir gravar a marca, registra assim mesmo.
     */
    private static function registrarComIntervalo($strMsg, $strNomeMarca)
    {
        $strMarca = rtrim(sys_get_temp_dir(), '/\\') . DIRECTORY_SEPARATOR . $strNomeMarca;
        $numAgora = time();
        $numUltimo = @filemtime($strMarca);
        if ($numUltimo !== false && $numAgora - $numUltimo >= 0 && $numAgora - $numUltimo < self::INTERVALO_LOG_FALHA) {
            return;
        }
        @touch($strMarca, $numAgora);
        self::gravarLog($strMsg);
    }

    public function inicializar($strVersaoSEI)
    {
        try {
            // So paginas web do controlador: o SEI chama inicializar tambem em CLI/agendador e em outros scripts.
            if (PHP_SAPI === 'cli') {
                return;
            }
            $strScript = isset($_SERVER['SCRIPT_NAME']) ? $_SERVER['SCRIPT_NAME'] : '';
            if (basename($strScript) !== 'controlador.php') {
                return;
            }
            if (version_compare($strVersaoSEI, '3.0.0', '<')) {
                return;
            }
            if (ConfiguracaoSEI::getInstance()->getValor('MdSeiPro', 'Ativo', false, true) === false) {
                return;
            }
            $arrTabela = self::tabela();
            if ($arrTabela === null || !self::carregarInjetor()) {
                self::registrarFalha();
                return;
            }

            $arrContexto = array(
                'script' => $strScript,
                'uri' => isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '',
                'cabecalhos' => 'headers_list',
                'destino' => isset($_SERVER['HTTP_SEC_FETCH_DEST']) ? $_SERVER['HTTP_SEC_FETCH_DEST'] : '',
                'modo' => isset($_SERVER['HTTP_SEC_FETCH_MODE']) ? $_SERVER['HTTP_SEC_FETCH_MODE'] : '',
            );
            $arrConfig = array(
                'versao' => isset($arrTabela['versao']) ? $arrTabela['versao'] : '',
                'base' => rtrim(dirname($strScript), '/') . '/modulos/seipro/',
                'ia' => self::temIA($strVersaoSEI),
            );

            self::$objInjetor = new MdSeiProInjetor($arrTabela, $arrContexto, $arrConfig);
            // chunk_size 1: o callback roda a cada escrita; passado </head>, paginas que transmitem
            // progresso (barra de progresso do Infra) continuam saindo na hora.
            ob_start(array(self::$objInjetor, 'processarPedaco'), 1);
            register_shutdown_function(array('MdSeiProIntegracao', 'registrarErroDoInjetor'));
        } catch (Throwable $e) {
            self::$objInjetor = null;
            self::gravarLog('SEIPRO{inicializar}: ' . $e->getMessage());
        } catch (Exception $e) { // PHP 5 (SEI 3): sem Throwable
            self::$objInjetor = null;
            self::gravarLog('SEIPRO{inicializar}: ' . $e->getMessage());
        }
    }
    /** Ao fim do pedido, leva ao LogSEI o erro (se houver) que o injetor engoliu. */
    public static function registrarErroDoInjetor()
    {
        try {
            if (self::$objInjetor === null) {
                return;
            }
            if (self::$objInjetor->ultimoErro() !== null) {
                self::gravarLog('SEIPRO{injetor}: ' . self::$objInjetor->ultimoErro());
            }
            if (self::$objInjetor->desistiuPorLimite()) {
                $strUri = isset($_SERVER['REQUEST_URI']) ? substr((string) $_SERVER['REQUEST_URI'], 0, 200) : '';
                self::registrarComIntervalo(MdSeiProInjetor::mensagemDesistencia($strUri), 'seipro-modulo-limite.marca');
            }
        } catch (Throwable $e) {
            // nunca lanca
        } catch (Exception $e) { // PHP 5 (SEI 3): sem Throwable
            // nunca lanca
        }
    }

    private static function gravarLog($strMsg)
    {
        try {
            LogSEI::getInstance()->gravar($strMsg, InfraLog::$ERRO);
        } catch (Throwable $e) {
            // log indisponivel: segue sem
        } catch (Exception $e) { // PHP 5 (SEI 3): sem Throwable
            // log indisponivel: segue sem
        }
    }
}
