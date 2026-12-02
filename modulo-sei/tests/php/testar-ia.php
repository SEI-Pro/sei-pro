<?php
// Testes das regras do repasse de IA (sem dependencias do SEI). Uso: php tests/php/testar-ia.php

require __DIR__ . '/../../php/MdSeiProIA.php';

function afirmar($cond, $msg)
{
    if (!$cond) {
        fwrite(STDERR, "FALHA: " . $msg . "\n");
        exit(1);
    }
}

function iguais($esperado, $obtido, $msg)
{
    afirmar($esperado === $obtido, $msg . ' (esperado ' . json_encode($esperado) . ', obtido ' . json_encode($obtido) . ')');
}

const CHAVE = 'sk-SEGREDO/abc+123';
const URL_IA = 'https://ia.orgao.gov.br/v1';
const MARCA = "[chave do \xC3\xB3rg\xC3\xA3o]";

function minima()
{
    return array(
        'Url' => URL_IA,
        'Chave' => CHAVE,
        'Modelos' => array('gpt-a' => array('nome' => 'GPT A', 'imagem' => true), 'gpt-b' => array('nome' => 'GPT B')),
        'ModeloPadrao' => 'gpt-a',
    );
}

// --- configuracao
$cfg = MdSeiProIA::configuracao(minima());
afirmar($cfg !== array(), 'configuracao minima valida');
iguais(300, $cfg['TempoMaximo'], 'TempoMaximo padrao');
iguais(20, $cfg['TamanhoMaximo'], 'TamanhoMaximo padrao');
iguais(10, $cfg['MaxSimultaneas'], 'MaxSimultaneas padrao');
iguais(2, $cfg['MaxSimultaneasPorUsuario'], 'MaxSimultaneasPorUsuario padrao');
iguais('bearer', $cfg['Autenticacao'], 'Autenticacao padrao');
iguais('gpt-a', $cfg['ModeloPadrao'], 'ModeloPadrao');

$a = minima();
$a['Url'] = URL_IA . '///';
$a['TempoMaximo'] = 60;
$a['MaxSimultaneas'] = 3;
$a['Autenticacao'] = 'api-key';
$c2 = MdSeiProIA::configuracao($a);
iguais(URL_IA, $c2['Url'], 'Url sem barras finais');
iguais(60, $c2['TempoMaximo'], 'TempoMaximo informado');
iguais(3, $c2['MaxSimultaneas'], 'MaxSimultaneas informado');
iguais('api-key', $c2['Autenticacao'], 'Autenticacao api-key');

$a = minima(); unset($a['Chave']);
iguais(array(), MdSeiProIA::configuracao($a), 'sem Chave');
$a = minima(); $a['Chave'] = '';
iguais(array(), MdSeiProIA::configuracao($a), 'Chave vazia');
$a = minima(); unset($a['Url']);
iguais(array(), MdSeiProIA::configuracao($a), 'sem Url');
$a = minima(); $a['Url'] = 'ftp://x';
iguais(array(), MdSeiProIA::configuracao($a), 'Url nao http');
$a = minima(); $a['Modelos'] = array();
iguais(array(), MdSeiProIA::configuracao($a), 'Modelos vazio');
$a = minima(); unset($a['Modelos']);
iguais(array(), MdSeiProIA::configuracao($a), 'sem Modelos');
$a = minima(); $a['ModeloPadrao'] = 'nao-existe';
iguais(array(), MdSeiProIA::configuracao($a), 'ModeloPadrao fora da lista');
$a = minima(); unset($a['ModeloPadrao']);
$c3 = MdSeiProIA::configuracao($a);
iguais('gpt-a', $c3['ModeloPadrao'], 'ModeloPadrao ausente = primeiro');

// --- sanearCorpo
$corpo = array(
    'model' => 'gpt-b', 'messages' => array(array('role' => 'user', 'content' => 'oi')),
    'tools' => array(), 'tool_choice' => 'auto', 'stream' => false, 'stream_options' => array('include_usage' => true),
    'temperature' => 0.2, 'top_p' => 1, 'max_tokens' => 100, 'max_completion_tokens' => 100,
    'reasoning_effort' => 'low', 'frequency_penalty' => 0, 'presence_penalty' => 0,
    'provider' => array('data_collection' => 'deny'), 'usage' => array('include' => true),
    'parallel_tool_calls' => true, 'plugins' => array(), 'inventado' => 1,
);
$r = MdSeiProIA::sanearCorpo($corpo, $cfg);
afirmar(isset($r['corpo']), 'sanearCorpo devolve corpo');
iguais(13, count($r['corpo']), 'mantem os 13 da lista branca');
foreach (array('provider', 'usage', 'parallel_tool_calls', 'plugins', 'inventado') as $k) {
    afirmar(!array_key_exists($k, $r['corpo']), 'remove ' . $k);
}
iguais(true, $r['corpo']['stream'], 'stream forcado true');
iguais('gpt-b', $r['corpo']['model'], 'modelo mantido');

$r = MdSeiProIA::sanearCorpo(array('messages' => array()), $cfg);
iguais('gpt-a', $r['corpo']['model'], 'modelo ausente = padrao');
iguais(true, $r['corpo']['stream'], 'stream true mesmo ausente');
$r = MdSeiProIA::sanearCorpo(array('model' => '', 'messages' => array()), $cfg);
iguais('gpt-a', $r['corpo']['model'], 'modelo vazio = padrao');

$r = MdSeiProIA::sanearCorpo(array('model' => 'outro', 'messages' => array()), $cfg);
iguais(400, $r['erro']['status'], 'modelo fora: 400');
iguais("Modelo n\xC3\xA3o permitido pelo \xC3\xB3rg\xC3\xA3o: outro", $r['erro']['mensagem'], 'modelo fora: texto exato (UTF-8)');
afirmar(!isset($r['corpo']), 'modelo fora: sem corpo');
$r = MdSeiProIA::sanearCorpo(array('model' => array('x'), 'messages' => array()), $cfg);
iguais(400, $r['erro']['status'], 'modelo nao-string: 400');
$r = MdSeiProIA::sanearCorpo(array('model' => "ruim\n\xE9" . str_repeat('x', 300), 'messages' => array()), $cfg);
iguais(400, $r['erro']['status'], 'modelo estranho: 400');
afirmar(strlen($r['erro']['mensagem']) < 250, 'id do modelo limitado na mensagem');
afirmar(json_encode($r['erro']['mensagem']) !== false, 'mensagem sempre serializavel em JSON');

// --- redigir
$erro = '{"error":{"message":"Incorrect API key provided: ' . CHAVE . '. Also ' . CHAVE . '","json":"'
    . str_replace('/', '\\/', CHAVE) . '","url":"' . rawurlencode(CHAVE) . '"}}';
$out = MdSeiProIA::redigir($erro, $cfg);
afirmar(strpos($out, CHAVE) === false, 'redigir: sem a chave');
afirmar(strpos($out, 'SEGREDO') === false, 'redigir: sem pedaco reconhecivel (forma crua, JSON e URL)');
afirmar(substr_count($out, MARCA) >= 4, 'redigir: marca no lugar de cada ocorrencia');
$cfgH = $cfg;
$cfgH['Cabecalhos'] = array('X-Token' => 'tok-ultra-secreto', 'X-Vazio' => '');
$out = MdSeiProIA::redigir('falhou com tok-ultra-secreto e ' . CHAVE, $cfgH);
afirmar(strpos($out, 'tok-ultra-secreto') === false && strpos($out, CHAVE) === false, 'redigir: cabecalhos do orgao');
iguais('abc', MdSeiProIA::redigir('abc', $cfgH), 'cabecalho vazio nao quebra a redacao');
iguais(16384, strlen(MdSeiProIA::redigir(str_repeat('a', 20000), $cfg)), 'corta em 16384 bytes');
// a chave perto do corte nao pode sobrar pela metade
$out = MdSeiProIA::redigir(str_repeat('a', 16380) . CHAVE, $cfg);
afirmar(strpos($out, 'sk-') === false, 'chave na borda do corte nao vaza pedaco');
afirmar(strlen($out) <= 16384, 'borda: dentro do limite');

// --- modelosParaNavegador
$cfgM = $cfg;
$cfgM['ModeloAuxiliar'] = 'gpt-b';
$m = MdSeiProIA::modelosParaNavegador($cfgM);
iguais(2, count($m['data']), 'dois modelos');
iguais(array('id' => 'gpt-a', 'name' => 'GPT A', 'imagem' => true, 'padrao' => true, 'auxiliar' => false), $m['data'][0], 'modelo a');
iguais(array('id' => 'gpt-b', 'name' => 'GPT B', 'imagem' => false, 'padrao' => false, 'auxiliar' => true), $m['data'][1], 'modelo b');
$js = json_encode($m);
afirmar(strpos($js, CHAVE) === false && strpos($js, 'SEGREDO') === false && strpos($js, 'ia.orgao') === false, 'modelosParaNavegador sem Url/Chave');
afirmar(strpos($js, 'Url') === false && strpos($js, 'Chave') === false, 'modelosParaNavegador sem nomes de campo sigilosos');

// --- linhaDeUso
$l = MdSeiProIA::linhaDeUso(array(
    'data' => '2026-12-02 10:00:00', 'usuario' => "fulano\tx", 'unidade' => "UNID\nA", 'modelo' => 'gpt-a',
    'entrada' => 12, 'saida' => 34, 'duracao' => 1.5, 'status' => 200,
    'messages' => array(array('content' => 'TEXTO-SIGILOSO')), 'Chave' => CHAVE, 'conteudo' => 'TEXTO-SIGILOSO',
));
afirmar(strpos($l, 'TEXTO-SIGILOSO') === false && strpos($l, 'SEGREDO') === false, 'linhaDeUso sem conteudo nem chave');
afirmar(substr($l, -1) === "\n" && substr_count($l, "\n") === 1, 'linhaDeUso: uma linha com quebra final');
$campos = explode("\t", rtrim($l, "\n"));
iguais(array('2026-12-02 10:00:00', 'fulano x', 'UNID A', 'gpt-a', '12', '34', '1.5', '200'), $campos, 'linhaDeUso: 8 colunas e valores');
$campos = explode("\t", rtrim(MdSeiProIA::linhaDeUso(array('usuario' => 'u', 'modelo' => 'm', 'status' => 500)), "\n"));
iguais(8, count($campos), 'linhaDeUso sem tokens: 8 colunas');
iguais(array('', ''), array($campos[4], $campos[5]), 'sem tokens: colunas vazias');
afirmar(preg_match('/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/', $campos[0]) === 1, 'data padrao');

// --- usoDoPedaco
$u = MdSeiProIA::usoDoPedaco('data: {"id":"x","choices":[],"usage":{"prompt_tokens":11,"completion_tokens":22,"total_tokens":33}}');
iguais(array('prompt_tokens' => 11, 'completion_tokens' => 22), $u, 'usoDoPedaco le usage');
iguais(null, MdSeiProIA::usoDoPedaco('data: [DONE]'), 'DONE sem usage');
iguais(null, MdSeiProIA::usoDoPedaco('data: {"choices":[{"delta":{"content":"usage"}}]}'), 'sem usage');
iguais(null, MdSeiProIA::usoDoPedaco('data: {"usage":null}'), 'usage null');
iguais(null, MdSeiProIA::usoDoPedaco(': keep-alive'), 'comentario SSE');
iguais(null, MdSeiProIA::usoDoPedaco('data: {quebrado "usage"'), 'JSON quebrado');
iguais(array('prompt_tokens' => 5, 'completion_tokens' => 0), MdSeiProIA::usoDoPedaco('data:{"usage":{"prompt_tokens":5}}'), 'usage parcial, sem espaco apos data:');

// --- vagas (flock em handles distintos do mesmo processo conflita: vale em macOS e Linux)
$dir = sys_get_temp_dir() . '/seipro-vagas-' . getmypid() . '-' . mt_rand();
$v = new MdSeiProIAVagas($dir, 10, 2);
$l1 = $v->ocupar('ana');
$l2 = $v->ocupar('ana');
afirmar(is_callable($l1) && is_callable($l2), 'duas vagas por usuario');
iguais(null, $v->ocupar('ana'), '3a vaga do mesmo usuario: null');
$bruno = $v->ocupar('bruno');
afirmar(is_callable($bruno), 'outro usuario nao e afetado');
call_user_func($l1);
$l3 = $v->ocupar('ana');
afirmar(is_callable($l3), 'liberar devolve a vaga');
call_user_func($l1); // liberar duas vezes e inofensivo
iguais(null, $v->ocupar('ana'), 'liberar 2x nao cria vaga a mais');
call_user_func($l2);
call_user_func($l3);
call_user_func($bruno);
// outra instancia sobre o mesmo diretorio enxerga os mesmos bloqueios (como outro processo)
$a1 = $v->ocupar('ana');
$v2 = new MdSeiProIAVagas($dir, 10, 2);
$a2 = $v2->ocupar('ana');
iguais(null, $v2->ocupar('ana'), 'segunda instancia ve o bloqueio da primeira');
call_user_func($a1);
call_user_func($a2);

$g = new MdSeiProIAVagas($dir, 10, 2);
$todas = array();
for ($i = 0; $i < 10; $i++) {
    $x = $g->ocupar('usuario' . $i);
    afirmar(is_callable($x), 'vaga global ' . $i);
    $todas[] = $x;
}
iguais(null, $g->ocupar('usuario-novo'), '11a vaga global: null');
call_user_func(array_shift($todas));
$x = $g->ocupar('usuario-novo');
afirmar(is_callable($x), 'liberar uma global abre vaga');
$todas[] = $x;
foreach ($todas as $t) {
    call_user_func($t);
}

// vaga por usuario negada nao consome a global; global lotada nao retem a do usuario
$p = new MdSeiProIAVagas($dir, 3, 1);
$u1 = $p->ocupar('zeca');
iguais(null, $p->ocupar('zeca'), 'limite 1 por usuario');
$o1 = $p->ocupar('o1');
$o2 = $p->ocupar('o2');
afirmar(is_callable($o1) && is_callable($o2), 'global ainda tem 2 (a negada do zeca nao consumiu)');
iguais(null, $p->ocupar('o3'), 'global 3 esgotada');
call_user_func($u1);
call_user_func($o1);
$o3 = $p->ocupar('o3');
afirmar(is_callable($o3), 'depois de liberar, o3 entra');
iguais(null, $p->ocupar('o3'), 'o3 volta a bater no limite por usuario (1)');
call_user_func($o3);
call_user_func($o2);

// nomes de arquivo nao vazam o usuario nem saem do diretorio
foreach (scandir($dir) as $f) {
    afirmar(strpos($f, 'ana') === false && strpos($f, 'zeca') === false && strpos($f, 'bruno') === false, 'arquivo de vaga nao contem o usuario: ' . $f);
}
$v3 = new MdSeiProIAVagas($dir, 10, 2);
$estranho = $v3->ocupar("../../etc/passwd\0x");
afirmar(is_callable($estranho), 'usuario estranho funciona');
call_user_func($estranho);
afirmar(!file_exists($dir . '/../../etc/passwd.lock'), 'sem escapar do diretorio');

array_map('unlink', glob($dir . '/*'));
@rmdir($dir);

echo "OK: testes de MdSeiProIA passaram\n";
