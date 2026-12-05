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

// Modelos como lista so de ids (erro facil de configuracao): id = valor, nome = id, sem imagem
$a = minima(); $a['Modelos'] = array('gpt-4.1', 'gpt-4.1-mini'); $a['ModeloPadrao'] = 'gpt-4.1-mini';
$c4 = MdSeiProIA::configuracao($a);
afirmar($c4 !== array(), 'Modelos em lista vale');
iguais(array('gpt-4.1', 'gpt-4.1-mini'), array_keys($c4['Modelos']), 'Modelos em lista: ids sao os valores (nada de "0", "1")');
iguais(array('nome' => 'gpt-4.1', 'imagem' => false), $c4['Modelos']['gpt-4.1'], 'Modelos em lista: nome = id, sem imagem');
iguais('gpt-4.1-mini', $c4['ModeloPadrao'], 'Modelos em lista: ModeloPadrao pelo id');
$a = minima(); $a['Modelos'] = array('gpt-4.1'); unset($a['ModeloPadrao']);
$c5 = MdSeiProIA::configuracao($a);
iguais('gpt-4.1', $c5['ModeloPadrao'], 'Modelos em lista: padrao = primeiro id');
$a = minima(); $a['Modelos'] = array('gpt-a' => array('nome' => 'GPT A', 'imagem' => true), 'gpt-z');
$c6 = MdSeiProIA::configuracao($a);
iguais(array('gpt-a', 'gpt-z'), array_keys($c6['Modelos']), 'Modelos misturados (chave => opcoes e so id)');
$a = minima(); $a['Modelos'] = array('', '  '); unset($a['ModeloPadrao']);
iguais(array(), MdSeiProIA::configuracao($a), 'Modelos em lista so com ids vazios: invalida');

// --- versao do SEI: IA so a partir do 5.0
foreach (array('5.0.0' => true, '5.0.4' => true, '5.1.0' => true, '6.0' => true, '5.0.0-rc1' => true,
    '4.1.5' => false, '4.0.0' => false, '3.1.7' => false, '' => false, 'x' => false) as $strV => $bolEsperado) {
    iguais($bolEsperado, MdSeiProIA::versaoComIA((string) $strV), 'versaoComIA(' . $strV . ')');
}
iguais(false, MdSeiProIA::versaoComIA(null), 'versaoComIA(null)');
iguais(false, MdSeiProIA::versaoComIA(5), 'versaoComIA(numero)');

// --- metade solta de par UTF-16 no JSON vira U+FFFD; pares e o resto ficam ("~" = barra invertida)
function comBarras($str)
{
    return strtr($str, array('~' => "\x5C"));
}
$j = comBarras('{"a":"x~ud83d","b":"~ud83d~ude00","c":"~ude00y","d":"~~ud83d","e":"~~~ud83d","f":"~u00e9~n~"~ud83d~u0041"}');
// Premissa do conserto, so no PHP 7+ (o Agente so roda no SEI 5, que exige PHP 7): o PHP 5.6 do SEI 3 aceita o
// JSON e nao tem JSON_ERROR_UTF16. O conserto em si vale nas duas versoes.
if (PHP_VERSION_ID >= 70000) {
    $mixRecusado = json_decode($j);
    $numErroJson = json_last_error();
    iguais(null, $mixRecusado, 'o JSON com metade solta e recusado pelo PHP');
    iguais(constant('JSON_ERROR_UTF16'), $numErroJson, 'erro JSON_ERROR_UTF16');
}
$o = json_decode(MdSeiProIA::consertarSubstitutos($j), true);
afirmar(is_array($o), 'consertado decodifica');
iguais("x\xEF\xBF\xBD", $o['a'], 'alta solta no fim vira U+FFFD');
iguais("\xF0\x9F\x98\x80", $o['b'], 'par valido fica');
iguais("\xEF\xBF\xBDy", $o['c'], 'baixa solta vira U+FFFD');
iguais(comBarras('~ud83d'), $o['d'], 'barra escapada seguida de texto nao e escape');
iguais(comBarras('~') . "\xEF\xBF\xBD", $o['e'], 'barra escapada e depois escape solto');
iguais("\xC3\xA9\n\"\xEF\xBF\xBDA", $o['f'], 'outros escapes intactos');
$sem = comBarras('{"a":"~ud83d~ude00 ok"}');
iguais($sem, MdSeiProIA::consertarSubstitutos($sem), 'JSON sem metade solta nao muda');

// --- Retry-After do provedor: so segundos ou data HTTP
iguais('30', MdSeiProIA::retryAfterValido(' 30 '), 'Retry-After em segundos');
iguais('Wed, 21 Oct 2015 07:28:00 GMT', MdSeiProIA::retryAfterValido('Wed, 21 Oct 2015 07:28:00 GMT'), 'Retry-After data HTTP');
foreach (array('', '-1', '1.5', 'abc', "30\r\nX-Injetado: 1", 'Wed, 21 Oct 2015 07:28:00', str_repeat('9', 12)) as $strR) {
    iguais('', MdSeiProIA::retryAfterValido($strR), 'Retry-After recusado: ' . json_encode($strR));
}
iguais('', MdSeiProIA::retryAfterValido(null), 'Retry-After null');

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

// stream_options.include_usage sempre ligado (o registro de uso precisa dos tokens); outros campos dele saem
$r = MdSeiProIA::sanearCorpo(array('messages' => array()), $cfg);
iguais(array('include_usage' => true), $r['corpo']['stream_options'], 'include_usage forcado sem stream_options');
$r = MdSeiProIA::sanearCorpo(array('messages' => array(), 'stream_options' => array('include_usage' => false, 'outro' => 1)), $cfg);
iguais(array('include_usage' => true), $r['corpo']['stream_options'], 'include_usage forcado mesmo com false');
$r = MdSeiProIA::sanearCorpo(array('messages' => array(), 'stream_options' => 'lixo'), $cfg);
iguais(array('include_usage' => true), $r['corpo']['stream_options'], 'include_usage forcado com stream_options invalido');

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
$cfgH['Cabecalhos']['X-Orgao'] = 'antaq';
iguais('a antaq respondeu', MdSeiProIA::redigir('a antaq respondeu', $cfgH), 'cabecalho curto (< 8) nao apaga o texto');
// valores de ParametrosUrl (gateway com segredo na query: ?key=...) tambem saem, em todas as formas
$cfgP = $cfg;
$cfgP['ParametrosUrl'] = array('key' => 'gw-segredo/+123', 'api-version' => '2024-10-21', 'n' => '1', 'aninhado' => array('k' => 'outro-segredo-456'));
$out = MdSeiProIA::redigir('url https://gw/x?key=' . rawurlencode('gw-segredo/+123') . '&key2=' . urlencode('gw-segredo/+123')
    . ' cru gw-segredo/+123 json ' . json_encode('gw-segredo/+123') . ' outro-segredo-456 versao 2024-10-21 n=1', $cfgP);
afirmar(strpos($out, 'gw-segredo') === false, 'redigir: valor de ParametrosUrl (cru, URL, JSON)');
afirmar(strpos($out, 'outro-segredo-456') === false, 'redigir: valor aninhado de ParametrosUrl');
afirmar(strpos($out, 'n=1') !== false, 'redigir: valor curto de ParametrosUrl (< 8) nao apaga o texto todo');
iguais(16384, strlen(MdSeiProIA::redigir(str_repeat('a', 20000), $cfg)), 'corta em 16384 bytes');
// a chave perto do corte nao pode sobrar pela metade
$out = MdSeiProIA::redigir(str_repeat('a', 16380) . CHAVE, $cfg);
afirmar(strpos($out, 'sk-') === false, 'chave na borda do corte nao vaza pedaco');
afirmar(strlen($out) <= 16384, 'borda: dentro do limite');

// --- erroParaNavegador: do erro do provedor so vai a mensagem (e type/code/param escalares)
function erroNav($corpo, $json, $status, $cfg)
{
    $r = MdSeiProIA::erroParaNavegador($corpo, $json, $status, $cfg);
    return array($r['json'], $r['json'] ? json_decode($r['corpo'], true) : $r['corpo'], $r['corpo']);
}
// OpenRouter: user_id (id da organizacao) e outros campos ficam no servidor
list($j, $d, $cru) = erroNav('{"error":{"message":"x/y is not a valid model ID","code":400},"user_id":"org_37RFK"}', true, 400, $cfg);
afirmar($j, 'erro JSON continua JSON');
iguais(array('error' => array('message' => 'x/y is not a valid model ID', 'code' => 400)), $d, 'so message e code');
afirmar(strpos($cru, 'org_37RFK') === false && strpos($cru, 'user_id') === false, 'sem user_id');
afirmar(strpos($cru, 'codigo') === false, 'erro do provedor nao leva "codigo" (o do repasse leva)');
// OpenAI: type/code/param escalares ficam (o Agente reconhece insufficient_quota e parametros recusados por eles); null sai
list($j, $d) = erroNav('{"error":{"message":"You exceeded your current quota","type":"insufficient_quota","param":null,"code":"insufficient_quota"},"org":"o"}', true, 429, $cfg);
iguais(array('error' => array('message' => 'You exceeded your current quota', 'type' => 'insufficient_quota', 'code' => 'insufficient_quota')), $d, 'type e code ficam; param null sai');
list($j, $d) = erroNav('{"error":{"message":"bad","param":"temperature","code":{"x":1},"type":["l"]}}', true, 400, $cfg);
iguais(array('error' => array('message' => 'bad', 'param' => 'temperature')), $d, 'param escalar fica; code/type nao escalares saem');
// a chave na mensagem sai, inclusive escapada em JSON (que so aparece crua depois de decodificar)
list($j, $d, $cru) = erroNav(json_encode(array('error' => array('message' => 'Incorrect API key provided: ' . CHAVE, 'code' => 'k' . CHAVE))), true, 401, $cfg);
afirmar(strpos($cru, 'SEGREDO') === false, 'erroParaNavegador: sem a chave (mensagem e code)');
iguais('Incorrect API key provided: ' . MARCA, $d['error']['message'], 'marca no lugar da chave, legivel (UTF-8 sem escape)');
afirmar(strpos($cru, MARCA) !== false, 'marca crua no corpo');
// OpenRouter: mensagem generica + a do provedor de baixo (metadata.raw, JSON ou texto); o resto do metadata sai
list($j, $d, $cru) = erroNav(json_encode(array('error' => array('message' => 'Provider returned error', 'code' => 400,
    'metadata' => array('raw' => '{"error":{"message":"reasoning is not supported with tools","type":"invalid_request_error"}}', 'provider_name' => 'Azure')),
    'user_id' => 'org_9')), true, 400, $cfg);
iguais(array('error' => array('message' => 'Provider returned error: reasoning is not supported with tools', 'code' => 400)), $d, 'metadata.raw JSON');
afirmar(strpos($cru, 'Azure') === false && strpos($cru, 'org_9') === false, 'sem provider_name nem user_id');
list($j, $d) = erroNav('{"error":{"message":"Provider returned error","metadata":{"raw":"upstream timeout"}}}', true, 502, $cfg);
iguais('Provider returned error: upstream timeout', $d['error']['message'], 'metadata.raw texto');
list($j, $d) = erroNav('{"error":{"message":"m","metadata":{"raw":{"message":"de baixo"}}}}', true, 400, $cfg);
iguais('m: de baixo', $d['error']['message'], 'metadata.raw objeto');
list($j, $d) = erroNav('{"error":{"message":"falhou: de baixo","metadata":{"raw":"de baixo"}}}', true, 400, $cfg);
iguais('falhou: de baixo', $d['error']['message'], 'metadata.raw ja contido na mensagem nao repete');
// outras formas
list($j, $d) = erroNav('{"error":"Unauthorized","request_id":"r1"}', true, 401, $cfg);
iguais(array('error' => array('message' => 'Unauthorized')), $d, 'error string');
list($j, $d) = erroNav('{"message":"Forbidden","account":"a1"}', false, 403, $cfg);
iguais(array('error' => array('message' => 'Forbidden')), $d, 'message no topo (mesmo com Content-Type texto)');
list($j, $d, $cru) = erroNav('{"detalhe":"x","user_id":"org_2"}', true, 400, $cfg);
iguais(array('error' => array('message' => "O servi\xC3\xA7o de IA do \xC3\xB3rg\xC3\xA3o respondeu HTTP 400.")), $d, 'JSON sem mensagem: generica');
afirmar(strpos($cru, 'org_2') === false, 'JSON sem mensagem: nada do corpo');
list($j, $d, $cru) = erroNav('{"error":{"message":"cortado no meio", "user_id":"org_3"', true, 500, $cfg);
afirmar($j && strpos($cru, 'org_3') === false, 'Content-Type JSON com corpo ilegivel (cortado): generica, nada do corpo');
iguais("O servi\xC3\xA7o de IA do \xC3\xB3rg\xC3\xA3o respondeu HTTP 500.", $d['error']['message'], 'JSON ilegivel: generica');
// UTF-8 invalido dentro do JSON: consertado, a mensagem passa
list($j, $d) = erroNav("{\"error\":{\"message\":\"a\xFFb fim\"}}", true, 400, $cfg);
afirmar($j && strpos($d['error']['message'], 'fim') !== false, 'JSON com UTF-8 invalido: mensagem passa');
$strConsertado = MdSeiProIA::utf8Consertado("a\xFFb \xC3\xA9 \xC3");
afirmar(preg_match('//u', $strConsertado) === 1 && strpos($strConsertado, "b \xC3\xA9") !== false, 'utf8Consertado: UTF-8 valido, o que era valido fica');
iguais('', MdSeiProIA::utf8Consertado(''), 'utf8Consertado: vazio continua vazio');
// mensagem enorme: cortada sem partir caractere
list($j, $d, $cru) = erroNav(json_encode(array('error' => array('message' => str_repeat("\xC3\xA9", 5000)))), true, 400, $cfg);
afirmar(strlen($d['error']['message']) <= 2000 && preg_match('//u', $d['error']['message']) === 1, 'mensagem cortada em 2000 bytes, UTF-8 valido');
// texto (nao JSON): como antes, so redigido
list($j, $d) = erroNav('Bad gateway ' . CHAVE, false, 502, $cfg);
afirmar(!$j, 'texto continua texto');
iguais('Bad gateway ' . MARCA, $d, 'texto redigido');

// --- redigirFluxo: a resposta de sucesso tambem nao leva segredo, nem partido entre pedacos
$formas = MdSeiProIA::formasDosSegredos($cfgP);
afirmar(in_array(CHAVE, $formas, true) && in_array(rawurlencode(CHAVE), $formas, true), 'formasDosSegredos: crua e URL');
afirmar(in_array('gw-segredo/+123', $formas, true) && !in_array('1', $formas, true), 'formasDosSegredos: ParametrosUrl longos, nao curtos');
for ($i = 1; $i < count($formas); $i++) {
    afirmar(strlen($formas[$i - 1]) >= strlen($formas[$i]), 'formasDosSegredos: mais longas primeiro');
}
$fluxo = "data: {\"a\":\"x " . CHAVE . " y\"}\n\n";
foreach (array(1, 3, 7, 20) as $tam) {
    $guardado = '';
    $saida = '';
    foreach (str_split($fluxo, $tam) as $pedaco) {
        $r = MdSeiProIA::redigirFluxo($guardado, $pedaco, $formas, false);
        $saida .= $r[0];
        $guardado = $r[1];
    }
    $r = MdSeiProIA::redigirFluxo($guardado, '', $formas, true);
    $saida .= $r[0];
    iguais('', $r[1], 'redigirFluxo: nada guardado no fim');
    iguais("data: {\"a\":\"x " . MARCA . " y\"}\n\n", $saida, 'redigirFluxo em pedacos de ' . $tam);
}
$r = MdSeiProIA::redigirFluxo('', "data: {\"ok\":1}\n\n", $formas, false);
iguais(array("data: {\"ok\":1}\n\n", ''), $r, 'redigirFluxo: SSE comum passa inteiro, sem segurar nada');
$r = MdSeiProIA::redigirFluxo('', 'texto sk-SEGR', $formas, false);
iguais(array('texto ', 'sk-SEGR'), $r, 'redigirFluxo: segura o comeco possivel de um segredo');
$r = MdSeiProIA::redigirFluxo('', 'texto sk-SEGREDO/a', $formas, true);
iguais('texto ' . MARCA, $r[0], 'redigirFluxo: comeco longo de segredo no fim vira marca');
$r = MdSeiProIA::redigirFluxo('', 'texto sk', $formas, true);
iguais('texto sk', $r[0], 'redigirFluxo: comeco curto no fim vai como esta');

// --- no fluxo de sucesso, so segredos de verdade: a Chave e valores cujo NOME parece sigiloso (Azure: api-version
// "2024-10-21" aparece em texto e em argumentos de ferramenta e nao pode virar a marca); no erro, tudo continua
$cfgAz = $cfg;
$cfgAz['ParametrosUrl'] = array('api-version' => '2024-10-21', 'subscription-key' => 'gw-segredo/+123', 'g' => array('sig' => 'assinatura-xyz-1'));
$cfgAz['Cabecalhos'] = array('OpenAI-Organization' => 'org-abcdefgh123', 'X-Api-Token' => 'tok-ultra-secreto', 'Authorization2' => 'Basic dXNlcjpzZW5oYQ==');
$fs = MdSeiProIA::formasDosSegredos($cfgAz, true);
afirmar(in_array(CHAVE, $fs, true), 'fluxo: Chave sempre');
afirmar(in_array('gw-segredo/+123', $fs, true) && in_array('assinatura-xyz-1', $fs, true), 'fluxo: ParametrosUrl de nome sigiloso (key, sig)');
afirmar(in_array('tok-ultra-secreto', $fs, true) && in_array('Basic dXNlcjpzZW5oYQ==', $fs, true), 'fluxo: Cabecalhos de nome sigiloso (token, auth)');
afirmar(!in_array('2024-10-21', $fs, true), 'fluxo: api-version nao e segredo');
afirmar(!in_array('org-abcdefgh123', $fs, true), 'fluxo: OpenAI-Organization nao e segredo');
$r = MdSeiProIA::redigirFluxo('', "data: {\"tool_calls\":[{\"function\":{\"arguments\":\"{\\\"data\\\":\\\"2024-10-21\\\"}\"}}]}\n\n", $fs, true);
afirmar(strpos($r[0], '2024-10-21') !== false && strpos($r[0], MARCA) === false, 'fluxo: data igual ao api-version passa intacta');
$ff = MdSeiProIA::formasDosSegredos($cfgAz);
afirmar(in_array('2024-10-21', $ff, true) && in_array('org-abcdefgh123', $ff, true), 'erro: redacao completa continua');
afirmar(strpos(MdSeiProIA::redigir('versao 2024-10-21 org org-abcdefgh123', $cfgAz), '2024-10-21') === false, 'erro: redigir continua completo');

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
