<?php
// MdSeiProIntegracao::temIA com um SEI minimo (SeiIntegracao, ConfiguracaoSEI, LogSEI, InfraLog falsos): a IA so
// liga no SEI 5.0 ou superior, mesmo com a configuracao valida. Uso: php tests/php/testar-integracao.php

function afirmar($cond, $msg)
{
    if (!$cond) {
        fwrite(STDERR, "FALHA: " . $msg . "\n");
        exit(1);
    }
}

class SeiIntegracao
{
}

class InfraLog
{
    public static $ERRO = 'E';
}

class LogSEI
{
    public static $arrLinhas = array();

    public static function getInstance()
    {
        return new LogSEI();
    }

    public function gravar($strTexto, $strTipo = 'E')
    {
        self::$arrLinhas[] = $strTexto;
    }
}

class ConfiguracaoSEI
{
    public static $arrValores = array();

    public static function getInstance()
    {
        return new ConfiguracaoSEI();
    }

    public function getValor($strGrupo, $strChave = null, $bolObrigatorio = true, $mixPadrao = null)
    {
        return isset(self::$arrValores[$strGrupo][$strChave]) ? self::$arrValores[$strGrupo][$strChave] : $mixPadrao;
    }
}

require __DIR__ . '/../../php/MdSeiProIntegracao.php';

$objTemIA = new ReflectionMethod('MdSeiProIntegracao', 'temIA');
if (PHP_VERSION_ID < 80100) {
    $objTemIA->setAccessible(true);
}
$fnTemIA = function ($strVersao) use ($objTemIA) {
    return $objTemIA->invoke(null, $strVersao);
};

ConfiguracaoSEI::$arrValores = array('MdSeiPro' => array('IA' => array(
    'Url' => 'https://ia.orgao.gov.br/v1',
    'Chave' => 'sk-teste',
    'Modelos' => array('gpt-a' => array('nome' => 'GPT A')),
)));
foreach (array('5.0.0' => true, '5.0.4' => true, '5.1.0' => true, '4.1.5' => false, '4.0.0' => false, '' => false) as $strV => $bolEsperado) {
    afirmar($fnTemIA((string) $strV) === $bolEsperado, 'temIA com IA valida no SEI ' . $strV . ': ' . ($bolEsperado ? 'true' : 'false'));
}
ConfiguracaoSEI::$arrValores = array();
afirmar($fnTemIA('5.0.0') === false, 'temIA sem IA configurada no SEI 5: false');
afirmar(LogSEI::$arrLinhas === array(), 'temIA nao grava no LogSEI');

echo "OK: testes de MdSeiProIntegracao (temIA) passaram\n";
