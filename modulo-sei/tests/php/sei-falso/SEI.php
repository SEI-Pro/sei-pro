<?php
/**
 * SEI FALSO para tests/verificar-ia.ts. Reproduz so a superficie que o ia.php usa (SessaoSEI, InfraSessaoDTO,
 * InfraSip, ConfiguracaoSEI, LogSEI, InfraLog, DIR_SEI_TEMP) e registra em arquivos o que o teste precisa ver.
 *
 * Fica em <tmp>/web/SEI.php; o estado controlado pelo teste fica em <tmp>/estado:
 *  - config.json      : o que ConfiguracaoSEI devolve ({"MdSeiPro":{"IA":{...}}}; "lancar": true faz getValor lancar
 *                       uma excecao com a chave e um caminho na mensagem).
 *  - sessoes/<id>.json: sessao do usuario logado (cookie PHPSESSID=<id>): {"id":..,"sigla":..,"unidade":..,"siglaUnidade":..}
 *  - sessao.log       : "close <ms>" / "write <ms>" a cada fechamento/gravacao da sessao (o ia.php nao deve gravar).
 *  - proibido.log     : qualquer chamada que, no SEI de verdade, valida/desloga/redireciona (nunca deve aparecer).
 *  - logsei.log       : o que foi ao LogSEI.
 *  - getinstance.log  : cada SessaoSEI::getInstance (num SEI anterior ao 5 o ia.php nao pode chegar a chamar).
 * Variantes pelo config.json (alem do MdSeiPro): "versaoSei" (SEI_VERSAO; padrao "5.0.0", "" = nao definida) e
 * "sessaoSemMetodo": true (SessaoSEI sem isBolUsuarioLogado, API diferente da conferida).
 * Como o Infra.php do SEI (infraGerarExcecao, set_error_handler E_ALL), todo warning vira excecao, mesmo com "@".
 * Como no SEI real, a pagina passa por um ob_start de terceiros (o injetor de outro modulo, por exemplo) e algum
 * lixo de saida: o ia.php precisa descartar e desligar esses buffers.
 */

define('SEIPRO_FALSO_ESTADO', __DIR__ . '/../estado');
define('DIR_SEI_TEMP', SEIPRO_FALSO_ESTADO . '/temp');

$arrSeiProFalso = json_decode((string) @file_get_contents(SEIPRO_FALSO_ESTADO . '/config.json'), true);
$arrSeiProFalso = is_array($arrSeiProFalso) ? $arrSeiProFalso : array();
$strSeiProFalsoVersao = array_key_exists('versaoSei', $arrSeiProFalso) ? (string) $arrSeiProFalso['versaoSei'] : '5.0.0';
if ($strSeiProFalsoVersao !== '') {
    define('SEI_VERSAO', $strSeiProFalsoVersao);
}

// Infra.php do SEI: warnings (e piores) viram excecao, ate com "@"; notice e deprecated passam.
set_error_handler(function ($numErro, $strMsg, $strArq, $numLinha) {
    if ($numErro === E_NOTICE || $numErro === E_DEPRECATED || $numErro === E_USER_DEPRECATED) {
        return true;
    }
    throw new Exception("'Warning: " . $strArq . ' linha:' . $numLinha . ". " . $strMsg . "'");
}, E_ALL);

function seiProFalsoRegistrar($strArquivo, $strLinha)
{
    file_put_contents(SEIPRO_FALSO_ESTADO . '/' . $strArquivo, $strLinha . "\n", FILE_APPEND | LOCK_EX);
}

function seiProFalsoAgora()
{
    return (string) (int) round(microtime(true) * 1000);
}

class SeiProFalsoSessaoHandler implements SessionHandlerInterface
{
    public function open(string $path, string $name): bool
    {
        return true;
    }

    public function close(): bool
    {
        seiProFalsoRegistrar('sessao.log', 'close ' . seiProFalsoAgora());
        return true;
    }

    public function read(string $id): string|false
    {
        $strArq = SEIPRO_FALSO_ESTADO . '/sessoes/' . basename($id) . '.json';
        if (!is_file($strArq)) {
            return '';
        }
        return serialize(array('SEI_SESSAO_INTERNO' => json_decode(file_get_contents($strArq), true)));
    }

    public function write(string $id, string $data): bool
    {
        seiProFalsoRegistrar('sessao.log', 'write ' . seiProFalsoAgora());
        return true;
    }

    public function destroy(string $id): bool
    {
        seiProFalsoRegistrar('proibido.log', 'session destroy');
        @unlink(SEIPRO_FALSO_ESTADO . '/sessoes/' . basename($id) . '.json');
        return true;
    }

    public function gc(int $max_lifetime): int|false
    {
        return 0;
    }
}

ini_set('session.serialize_handler', 'php_serialize');
session_set_save_handler(new SeiProFalsoSessaoHandler(), true);

class InfraSip
{
    public static $WS_LOGIN_PERMISSAO_UNIDADES_SIGLA = 1;
}

class InfraLog
{
    public static $ERRO = 'E';
}

class InfraSessaoDTO
{
    private $arr;

    public function __construct($arr)
    {
        $this->arr = $arr;
    }

    public function getNumIdUsuario()
    {
        return $this->arr['id'];
    }

    public function getStrSiglaUsuario()
    {
        return $this->arr['sigla'];
    }

    public function getNumIdUnidadeAtual()
    {
        return $this->arr['unidade'];
    }

    public function getArrUnidades()
    {
        return array($this->arr['unidade'] => array(0 => $this->arr['unidade'], 1 => $this->arr['siglaUnidade']));
    }

    public function getBolLoginSip()
    {
        return true;
    }

    public function getBolLoginSso()
    {
        return false;
    }
}

class SessaoSEIFalsaBase
{
    private static $instance = null;
    protected $bolHabilitada;

    public static function getInstance($bolHabilitada = true, $bolValidarLinks = true, $bolLoginSso = false)
    {
        seiProFalsoRegistrar('getinstance.log', 'getInstance ' . var_export($bolHabilitada, true));
        if (self::$instance === null) {
            self::$instance = new SessaoSEI($bolHabilitada);
        }
        return self::$instance;
    }

    protected function __construct($bolHabilitada)
    {
        $this->bolHabilitada = $bolHabilitada;
        // No SEI real, a sessao habilitada valida e, sem login, redireciona ao login (InfraSessao::validarSessao).
        if ($bolHabilitada) {
            seiProFalsoRegistrar('proibido.log', 'SessaoSEI habilitada (valida e redireciona)');
            if ($this->lerDTO() === null) {
                header('Location: /sip/login.php');
                exit;
            }
        }
    }

    protected function lerDTO()
    {
        if (isset($_SESSION['SEI_SESSAO_INTERNO']) && is_array($_SESSION['SEI_SESSAO_INTERNO'])) {
            return new InfraSessaoDTO($_SESSION['SEI_SESSAO_INTERNO']);
        }
        return null;
    }

    public function getObjInfraSessaoDTO()
    {
        return $this->lerDTO();
    }

    // Como no SEI real com bolHabilitada=false: os getters "simulados" devolvem null.
    public function getNumIdUsuario()
    {
        return $this->bolHabilitada ? $this->lerDTO()->getNumIdUsuario() : null;
    }

    public function getStrSiglaUsuario()
    {
        return $this->bolHabilitada ? $this->lerDTO()->getStrSiglaUsuario() : null;
    }

    public function getNumIdUnidadeAtual()
    {
        return $this->bolHabilitada ? $this->lerDTO()->getNumIdUnidadeAtual() : null;
    }

    public function validarLink($strLink = null)
    {
        $this->sair(null, 'validarLink');
    }

    public function validarSessao()
    {
        $this->sair(null, 'validarSessao');
    }

    public function sair($strLink = null, $strMsg = null)
    {
        seiProFalsoRegistrar('proibido.log', 'sair ' . $strMsg);
        if (session_status() === PHP_SESSION_ACTIVE) {
            session_destroy();
        }
        header('Location: /sip/login.php');
        exit;
    }
}

if (!empty($arrSeiProFalso['sessaoSemMetodo'])) {
    // API de sessao diferente da conferida: sem isBolUsuarioLogado.
    class SessaoSEI extends SessaoSEIFalsaBase
    {
    }
} else {
    class SessaoSEI extends SessaoSEIFalsaBase
    {
        public function isBolUsuarioLogado()
        {
            $obj = $this->lerDTO();
            return $obj !== null && ($obj->getBolLoginSip() || $obj->getBolLoginSso());
        }
    }
}

class ConfiguracaoSEI
{
    private static $instance = null;

    public static function getInstance()
    {
        if (self::$instance === null) {
            self::$instance = new ConfiguracaoSEI();
        }
        return self::$instance;
    }

    public function getValor($strGrupo, $strChave = null, $bolObrigatorio = true, $mixPadrao = null)
    {
        $arr = json_decode((string) @file_get_contents(SEIPRO_FALSO_ESTADO . '/config.json'), true);
        if (!is_array($arr)) {
            $arr = array();
        }
        if (!empty($arr['lancar'])) {
            $strChaveIA = isset($arr['MdSeiPro']['IA']['Chave']) ? $arr['MdSeiPro']['IA']['Chave'] : '';
            throw new Exception('falha lendo ' . __FILE__ . ' com a chave ' . $strChaveIA);
        }
        if ($strChave === null) {
            return isset($arr[$strGrupo]) ? $arr[$strGrupo] : $mixPadrao;
        }
        return isset($arr[$strGrupo][$strChave]) ? $arr[$strGrupo][$strChave] : $mixPadrao;
    }
}

class LogSEI
{
    private static $instance = null;

    public static function getInstance()
    {
        if (self::$instance === null) {
            self::$instance = new LogSEI();
        }
        return self::$instance;
    }

    public function gravar($strTexto, $strTipo = 'E')
    {
        seiProFalsoRegistrar('logsei.log', $strTipo . ' ' . str_replace("\n", ' ', $strTexto));
    }
}

// Buffer de terceiros + lixo de saida (o ia.php precisa descartar e desligar).
ob_start(function ($str) {
    return $str;
});
echo 'LIXO-DO-SEI-FALSO';
