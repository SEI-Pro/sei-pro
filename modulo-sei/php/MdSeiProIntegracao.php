<?php
/**
 * Classe de integracao do modulo SEI Pro. O SEI a carrega de
 * modulos/seipro/MdSeiProIntegracao.php (chave 'MdSeiProIntegracao' => 'seipro'
 * em SEI > Modulos) e chama inicializar() em todo pedido.
 */
require_once dirname(__FILE__) . '/MdSeiProInjetor.php';

class MdSeiProIntegracao extends SeiIntegracao
{
    private static $objInjetor = null;

    public function getNome()
    {
        return 'SEI Pro';
    }

    public function getVersao()
    {
        $arrTabela = require dirname(__FILE__) . '/injecao.php';
        return isset($arrTabela['versao']) ? (string) $arrTabela['versao'] : '0';
    }

    public function getInstituicao()
    {
        return 'SEI Pro';
    }

    public function inicializar($strVersaoSEI)
    {
        try {
            if (version_compare($strVersaoSEI, '4.0.0', '<')) {
                return;
            }
            if (ConfiguracaoSEI::getInstance()->getValor('MdSeiPro', 'Ativo', false, true) === false) {
                return;
            }

            $arrTabela = require dirname(__FILE__) . '/injecao.php';
            $strScript = isset($_SERVER['SCRIPT_NAME']) ? $_SERVER['SCRIPT_NAME'] : '';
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
            ob_start(array(self::$objInjetor, 'processarPedaco'));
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
