<?php
/**
 * Classe de integracao do modulo SEI Pro. O SEI a carrega de
 * modulos/seipro/MdSeiProIntegracao.php (chave 'MdSeiProIntegracao' => 'seipro'
 * em SEI > Modulos) e chama inicializar() em todo pedido.
 */
require_once dirname(__FILE__) . '/MdSeiProInjetor.php';

// Acesso HTTP direto a este arquivo (fora do SEI): nao ha SeiIntegracao; sai quieto, sem fatal.
if (!class_exists('SeiIntegracao')) {
    return;
}

class MdSeiProIntegracao extends SeiIntegracao
{
    private static $objInjetor = null;
    private static $arrTabela = false; // false = ainda nao carregada; null = indisponivel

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
     * devolve null (modulo inerte) e registra no LogSEI uma vez.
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
            self::gravarLog('SEIPRO{tabela}: ' . $e->getMessage());
        }
        return self::$arrTabela;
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
            if (version_compare($strVersaoSEI, '4.0.0', '<')) {
                return;
            }
            if (ConfiguracaoSEI::getInstance()->getValor('MdSeiPro', 'Ativo', false, true) === false) {
                return;
            }
            $arrTabela = self::tabela();
            if ($arrTabela === null) {
                return;
            }

            $arrContexto = array(
                'script' => $strScript,
                'uri' => isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '',
                'cabecalhos' => 'headers_list',
                'destino' => isset($_SERVER['HTTP_SEC_FETCH_DEST']) ? $_SERVER['HTTP_SEC_FETCH_DEST'] : '',
            );
            $arrConfig = array(
                'versao' => isset($arrTabela['versao']) ? $arrTabela['versao'] : '',
                'base' => rtrim(dirname($strScript), '/') . '/modulos/seipro/',
            );

            self::$objInjetor = new MdSeiProInjetor($arrTabela, $arrContexto, $arrConfig);
            // chunk_size 1: o callback roda a cada escrita; passado </head>, paginas que transmitem
            // progresso (barra de progresso do Infra) continuam saindo na hora.
            ob_start(array(self::$objInjetor, 'processarPedaco'), 1);
            register_shutdown_function(array('MdSeiProIntegracao', 'registrarErroDoInjetor'));
        } catch (Throwable $e) {
            self::$objInjetor = null;
            self::gravarLog('SEIPRO{inicializar}: ' . $e->getMessage());
        }
    }
    /** Ao fim do pedido, leva ao LogSEI o erro (se houver) que o injetor engoliu. */
    public static function registrarErroDoInjetor()
    {
        try {
            if (self::$objInjetor !== null && self::$objInjetor->ultimoErro() !== null) {
                self::gravarLog('SEIPRO{injetor}: ' . self::$objInjetor->ultimoErro());
            }
        } catch (Throwable $e) {
            // nunca lanca
        }
    }

    private static function gravarLog($strMsg)
    {
        try {
            LogSEI::getInstance()->gravar($strMsg, InfraLog::$ERRO);
        } catch (Throwable $e) {
            // log indisponivel: segue sem
        }
    }
}
