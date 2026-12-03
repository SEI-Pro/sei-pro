<?php
// Testes do injetor PHP (sem dependencias do SEI). Uso: php tests/php/testar-injetor.php

require __DIR__ . '/../../php/MdSeiProInjetor.php';

function afirmar($cond, $msg)
{
    if (!$cond) {
        fwrite(STDERR, "FALHA: " . $msg . "\n");
        exit(1);
    }
}

function tabela()
{
    return array(
        'versao' => '9.9.9',
        'blocos' => array(
            array(
                'incluir' => array('^/sei/controlador\\.php\\?acao=procedimento_trabalhar.*$'),
                'excluir' => array('^.*acao_origem=excluida.*$'),
                'js' => array('js/a.js', 'js/b.js'),
                'css' => array('css/a.css'),
                'run_at' => 'document_idle',
                'all_frames' => false,
            ),
            array(
                'incluir' => array('^/sei/.*$'),
                'excluir' => array(),
                'js' => array('js/b.js', 'js/c.js'),
                'css' => array('css/a.css', 'css/c.css'),
                'run_at' => 'document_start',
                'all_frames' => true,
            ),
            array(
                'incluir' => array('^/sei/controlador\\.php\\?acao=outra$'),
                'excluir' => array(),
                'js' => array('js/d.js'),
                'css' => array(),
                'run_at' => 'document_end',
                'all_frames' => true,
            ),
        ),
    );
}

function contexto($mod = array())
{
    return array_merge(array(
        'script' => '/sei/controlador.php',
        'uri' => '/sei/controlador.php?acao=procedimento_trabalhar&id=1',
        'cabecalhos' => array('Content-Type: text/html; charset=ISO-8859-1'),
        'destino' => 'document', // navegador moderno em origem segura (HTTPS/localhost)
    ), $mod);
}

function config()
{
    return array('versao' => '9.9.9', 'base' => '/sei/modulos/seipro/');
}

function injetar($html, $ctx = null, $tab = null)
{
    $o = new MdSeiProInjetor($tab === null ? tabela() : $tab, $ctx === null ? contexto() : $ctx, config());
    return $o->processarPedaco($html, PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_FINAL);
}

function nomes($blocos)
{
    $r = array();
    foreach ($blocos as $b) {
        $r[] = implode(',', $b['js']);
    }
    return implode('|', $r);
}

$html = "<html><head lang=\"x\"><title>t</title></head><body>oi</body></html>";
$shim = '<script src="/sei/modulos/seipro/compat/chrome-shim.js?v9.9.9"></script>';

// --- filtro de resposta
afirmar(MdSeiProInjetor::deveInjetar(contexto()), 'controlador.php html deve injetar');
afirmar(!MdSeiProInjetor::deveInjetar(contexto(array('script' => '/sei/controlador_ajax.php'))), 'ajax nao injeta');
afirmar(!MdSeiProInjetor::deveInjetar(contexto(array('cabecalhos' => array('Content-Type: application/json')))), 'json nao injeta');
afirmar(!MdSeiProInjetor::deveInjetar(contexto(array('cabecalhos' => array('content-type: text/xml')))), 'xml nao injeta');
afirmar(!MdSeiProInjetor::deveInjetar(contexto(array('cabecalhos' => array('Content-Type: text/html', 'Content-Disposition: attachment; filename=a.html')))), 'attachment nao injeta');
afirmar(MdSeiProInjetor::deveInjetar(contexto(array('cabecalhos' => array()))), 'sem content-type injeta');
foreach (array(
    array('script' => '/sei/controlador_ajax.php'),
    array('cabecalhos' => array('Content-Type: application/json')),
    array('cabecalhos' => array('Content-Type: text/xml')),
    array('cabecalhos' => array('Content-Type: text/html', 'Content-Disposition: attachment')),
) as $mod) {
    afirmar(injetar($html, contexto($mod)) === $html, 'resposta filtrada volta identica');
}

// --- sem head
afirmar(injetar("<html><body>oi</body></html>") === "<html><body>oi</body></html>", 'sem head identico');
$semHead = "<html><body><header>x</header></body></html>";
afirmar(injetar($semHead) === $semHead, '<header> nao e <head>');
$headerEFecha = "<html><header>x</header></head><body></body></html>";
afirmar(injetar($headerEFecha) === $headerEFecha, '<header> com </head> solto fica intacto');

// --- <HEAD lang="pt"> reconhecido
$r = injetar("<HTML><HEAD lang=\"pt\"><TITLE>t</TITLE></HEAD><BODY></BODY></HTML>");
afirmar(strpos($r, "<HEAD lang=\"pt\"><meta name=\"seipro-modulo\"") !== false, 'HEAD maiusculo reconhecido');
afirmar(strpos($r, '<script defer') < strpos($r, '</HEAD>'), 'defer antes de </HEAD>');

// --- ordem 1..5 e defer antes de </head> (dedupe: primeira aparicao no manifesto vale)
$r = injetar($html);
$p1 = strpos($r, '<meta name="seipro-modulo" content="9.9.9">');
$p2 = strpos($r, '<script>window.SEIPRO_MODULO=');
$p3 = strpos($r, $shim);
$p4 = strpos($r, '<link rel="stylesheet" href="/sei/modulos/seipro/ext/css/a.css?v9.9.9">');
$p4b = strpos($r, '<link rel="stylesheet" href="/sei/modulos/seipro/ext/css/c.css?v9.9.9">');
$p5 = strpos($r, '<script src="/sei/modulos/seipro/ext/js/c.js?v9.9.9"></script>');
$pda = strpos($r, '<script defer src="/sei/modulos/seipro/ext/js/a.js?v9.9.9"></script>');
$pdb = strpos($r, '<script defer src="/sei/modulos/seipro/ext/js/b.js?v9.9.9"></script>');
$pf = strpos($r, '</head>');
$pt = strpos($r, '<title>t</title>');
afirmar($p1 === strlen('<html><head lang="x">'), 'inserido logo apos <head ...>');
afirmar($p1 !== false && $p2 > $p1 && $p3 > $p2 && $p4 > $p3 && $p4b > $p4 && $p5 > $p4b, 'ordem 1..5');
afirmar($pt > $p5 && $pt < $pda, 'conteudo original entre os grupos');
afirmar($pda !== false && $pdb > $pda && $pdb < $pf, 'defer antes de </head>, ordem do manifesto');
afirmar($p3 < strpos($r, 'ext/js/'), 'chrome-shim antes de qualquer ext/js');
afirmar(substr($r, $pf) === '</head><body>oi</body></html>', 'resto intacto apos </head>');

// --- dedupe
afirmar(substr_count($r, 'ext/js/b.js') === 1, 'js em dois blocos uma vez');
afirmar(substr_count($r, 'ext/css/a.css') === 1, 'css em dois blocos uma vez');
afirmar(strpos($r, 'ext/js/d.js') === false, 'bloco que nao casa fica fora');
afirmar(strpos($r, '"carregados":["js\/a.js"') === false, 'barras nao escapadas');
afirmar(strpos($r, '"carregados":["js/a.js","js/b.js","js/c.js"]') !== false, 'carregados na ordem do manifesto');
afirmar(strpos($r, '"versao":"9.9.9"') !== false && strpos($r, '"base":"/sei/modulos/seipro/"') !== false, 'versao e base no objeto');

// --- incluir/excluir/all_frames/destino
$o = new MdSeiProInjetor(tabela(), contexto(array('uri' => '/sei/controlador.php?acao=procedimento_trabalhar&acao_origem=excluida')), config());
afirmar(nomes($o->blocosDaPagina()) === 'js/b.js,js/c.js', 'excluir casando tira o bloco');
$o = new MdSeiProInjetor(tabela(), contexto(array('destino' => 'iframe')), config());
afirmar(nomes($o->blocosDaPagina()) === 'js/b.js,js/c.js', 'all_frames=false fora em iframe');
$o = new MdSeiProInjetor(tabela(), contexto(array('destino' => '')), config());
afirmar(nomes($o->blocosDaPagina()) === 'js/a.js,js/b.js|js/b.js,js/c.js', 'sem Sec-Fetch-Dest e topo');
$o = new MdSeiProInjetor(tabela(), contexto(array('destino' => 'document')), config());
afirmar(nomes($o->blocosDaPagina()) === 'js/a.js,js/b.js|js/b.js,js/c.js', 'destino document e topo');
$o = new MdSeiProInjetor(tabela(), contexto(array('uri' => '/sei/controlador.php?acao=outra')), config());
afirmar(nomes($o->blocosDaPagina()) === 'js/b.js,js/c.js|js/d.js', 'bloco por uri exata');
// sem bloco casando: itens 1-3 entram assim mesmo
$r = injetar($html, contexto(array('uri' => '/outro/x.php')));
afirmar(strpos($r, '<meta name="seipro-modulo"') !== false && strpos($r, 'chrome-shim.js') !== false && strpos($r, '"carregados":[]') !== false, 'sem bloco: marca, objeto e shim');
afirmar(strpos($r, 'ext/') === false, 'sem bloco: nada de ext/');

// --- bytes ISO-8859-1 preservados
$corpo = "<html><head><title>\xE7\xE3o a\xE7\xE3o</title></head><body>\xE7\xE3o \xFF\x80</body></html>";
$r = injetar($corpo);
afirmar($r !== $corpo, 'houve injecao no corpo latin1');
$ini = strlen('<html><head>');
$p = strpos($r, '<title>');
afirmar(substr($r, $p) === substr($corpo, strlen('<html><head>')) || strpos($r, "<title>\xE7\xE3o a\xE7\xE3o</title>") !== false, 'titulo preservado');
afirmar(substr($r, strpos($r, '</head>')) === substr($corpo, strpos($corpo, '</head>')), 'cauda com bytes preservada');
afirmar(substr($r, 0, $ini) === substr($corpo, 0, $ini), 'cabeca preservada');
$ins = substr($r, $ini, $p - $ini);
afirmar(!preg_match('/[^\x00-\x7F]/', $ins), 'grupo 1 ASCII');
$todo = preg_replace('/<title>.*<\/title>/s', '', $r);
$todo = substr($todo, 0, strpos($todo, '<body>'));
afirmar(!preg_match('/[^\x00-\x7F]/', $todo), 'tudo inserido e ASCII');
// pedaco so de bytes altos sem tags
$bin = "\xE7\xE3\xFF";
afirmar(injetar($bin) === $bin, 'bytes altos sem head intactos');

// --- pedacos
$o = new MdSeiProInjetor(tabela(), contexto(), config());
$a = $o->processarPedaco("<html><he", PHP_OUTPUT_HANDLER_START);
afirmar($a === '', 'pedaco incompleto retido');
$b = $o->processarPedaco("ad><title>x</title></head><body>", PHP_OUTPUT_HANDLER_FINAL);
$saida = $a . $b;
afirmar(substr_count($saida, '<meta name="seipro-modulo"') === 1, 'injecao uma vez (pedacos)');
afirmar(strpos($saida, '<html><head><meta name="seipro-modulo"') === 0, 'pedacos: abertura preservada');
afirmar(substr($saida, -strlen('</head><body>')) === '</head><body>', 'pedacos: cauda preservada');
// head num pedaco, </head> so em outro; depois pedaco intocado
$o = new MdSeiProInjetor(tabela(), contexto(), config());
$s = $o->processarPedaco("<html><head><title>", PHP_OUTPUT_HANDLER_START);
afirmar($s === '', 'retem ate </head>');
$s .= $o->processarPedaco("x</title></he", PHP_OUTPUT_HANDLER_WRITE);
afirmar($s === '', 'retem </he incompleto');
$s .= $o->processarPedaco("ad><body>\xE7", PHP_OUTPUT_HANDLER_WRITE);
afirmar(substr_count($s, '<script defer') === 2 && substr($s, -strlen("</head><body>\xE7")) === "</head><body>\xE7", 'injeta quando fecha o head');
$tardio = "<p>depois </head> <head></p>\xE7";
afirmar($o->processarPedaco($tardio, PHP_OUTPUT_HANDLER_FINAL) === $tardio, 'pedacos seguintes passam intactos');
// final sem </head>: libera intacto
$o = new MdSeiProInjetor(tabela(), contexto(), config());
$s = $o->processarPedaco("<html><head><title>", PHP_OUTPUT_HANDLER_START);
$s .= $o->processarPedaco("x</title>", PHP_OUTPUT_HANDLER_FINAL);
afirmar($s === "<html><head><title>x</title>", 'final sem </head> libera intacto');
// abaixo do limite (2 x 40000) ainda retem; sem </head> no final libera sem marcar desistencia
$o = new MdSeiProInjetor(tabela(), contexto(), config());
$gran = str_repeat('a', 40000);
$s = $o->processarPedaco($gran, PHP_OUTPUT_HANDLER_START);
afirmar($s === '', 'abaixo do limite retem');
$s2 = $o->processarPedaco($gran, PHP_OUTPUT_HANDLER_WRITE);
afirmar($s2 === '', '80 KB sem head ainda retem (limite de 512 KB)');
$s3 = $o->processarPedaco('</p>', PHP_OUTPUT_HANDLER_FINAL);
afirmar($s . $s2 . $s3 === $gran . $gran . '</p>', 'final sem </head> libera tudo intacto');
afirmar($o->desistiuPorLimite() === false, 'final sem </head> abaixo do limite nao e desistencia');
// head grande (120 KB de <style> em pedacos de 40 KB): injeta e nao desiste
$o = new MdSeiProInjetor(tabela(), contexto(), config());
$estilo = '<style>' . str_repeat('b', 40000) . '</style>';
$s = $o->processarPedaco('<html><head>', PHP_OUTPUT_HANDLER_START);
$s .= $o->processarPedaco($estilo, PHP_OUTPUT_HANDLER_WRITE);
$s .= $o->processarPedaco($estilo, PHP_OUTPUT_HANDLER_WRITE);
$s .= $o->processarPedaco($estilo, PHP_OUTPUT_HANDLER_WRITE);
$s .= $o->processarPedaco('</head><body>', PHP_OUTPUT_HANDLER_FINAL);
afirmar(strpos($s, 'seipro-modulo') !== false, 'head de 120 KB injeta');
afirmar($o->desistiuPorLimite() === false, 'head de 120 KB nao desiste');
// 600 KB sem </head>: desiste no limite e libera tudo intacto
$o = new MdSeiProInjetor(tabela(), contexto(), config());
$s = '';
$esperado = '';
for ($i = 0; $i < 15; $i++) {
    $esperado .= $gran;
    $s .= $o->processarPedaco($gran, $i === 0 ? PHP_OUTPUT_HANDLER_START : PHP_OUTPUT_HANDLER_WRITE);
}
afirmar($s === $esperado, '600 KB sem </head> libera tudo intacto');
afirmar($o->desistiuPorLimite() === true, '600 KB sem </head> marca desistencia por limite');
afirmar($o->processarPedaco("<head></head>", PHP_OUTPUT_HANDLER_FINAL) === "<head></head>", 'depois de desistir nao injeta mais');
afirmar($o->desistiuPorLimite() === true, 'desistencia permanece marcada');
// mensagem do LogSEI: o numero sai de LIMITE_RETIDO e cobre pagina sem <head> (o que falta e o </head>)
$strMsg = MdSeiProInjetor::mensagemDesistencia('/sei/controlador.php?acao=x');
afirmar($strMsg === 'SEIPRO{injetor}: sem </head> nos primeiros ' . (MdSeiProInjetor::LIMITE_RETIDO / 1024) . ' KB; pagina sem SEI Pro (/sei/controlador.php?acao=x)', 'mensagem de desistencia: ' . $strMsg);
afirmar(strpos($strMsg, '512 KB') !== false, 'mensagem de desistencia com 512 KB');
// resposta filtrada: passa direto, sem reter
$o = new MdSeiProInjetor(tabela(), contexto(array('script' => '/sei/controlador_ajax.php')), config());
afirmar($o->processarPedaco("<html><he", PHP_OUTPUT_HANDLER_START) === "<html><he", 'filtrada nao retem');

// --- cabecalhos como callable (resolvidos no primeiro pedaco)
$chamadas = 0;
$cab = function () use (&$chamadas) {
    $chamadas++;
    return array('Content-Type: application/json');
};
$o = new MdSeiProInjetor(tabela(), contexto(array('cabecalhos' => $cab)), config());
afirmar($chamadas === 0, 'callable nao chamada no construtor');
afirmar($o->processarPedaco($html, PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_FINAL) === $html, 'callable com json nao injeta');
afirmar($chamadas === 1, 'callable chamada uma vez');
$o->processarPedaco('x', PHP_OUTPUT_HANDLER_FINAL);
afirmar($chamadas === 1, 'callable nao rechamada');
$cab2 = function () {
    return array('Content-Type: text/html');
};
$o = new MdSeiProInjetor(tabela(), contexto(array('cabecalhos' => $cab2)), config());
afirmar(strpos($o->processarPedaco($html, PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_FINAL), 'seipro-modulo') !== false, 'callable com html injeta');

// --- tabela malformada: devolve intacto e registra o erro
$o = new MdSeiProInjetor(array('versao' => '1'), contexto(), config());
afirmar($o->ultimoErro() === null, 'sem erro no inicio');
afirmar($o->processarPedaco($html, PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_FINAL) === $html, 'tabela sem blocos: intacto');
afirmar(is_string($o->ultimoErro()) && $o->ultimoErro() !== '', 'erro registrado');
// erro no segundo pedaco devolve o retido junto
$o = new MdSeiProInjetor(array('versao' => '1'), contexto(), config());
$s = $o->processarPedaco("<html><head><t", PHP_OUTPUT_HANDLER_START);
$s .= $o->processarPedaco("itle></title></head>\xE7", PHP_OUTPUT_HANDLER_FINAL);
afirmar($s === "<html><head><title></title></head>\xE7", 'erro devolve retido + atual');
// regex invalida
$tab = tabela();
$tab['blocos'][0]['incluir'] = array('^(abc$');
$o = new MdSeiProInjetor($tab, contexto(), config());
afirmar($o->processarPedaco($html, PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_FINAL) === $html && $o->ultimoErro() !== null, 'regex invalida: intacto + erro');

// --- ob_clean(): bytes descartados nao reaparecem
$o = new MdSeiProInjetor(tabela(), contexto(), config());
afirmar($o->processarPedaco("<html><head><title>LIXO", PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_CLEAN) === '', 'CLEAN devolve vazio');
$s = $o->processarPedaco($html, PHP_OUTPUT_HANDLER_FINAL);
afirmar(strpos($s, 'LIXO') === false && strpos($s, 'seipro-modulo') !== false, 'START|CLEAN seguido de FINAL: sem lixo, com injecao');
// retido antes do clean, depois download: cabecalhos decididos so depois do clean
$modo = 'html';
$cabDin = function () use (&$modo) {
    return $modo === 'html' ? array('Content-Type: text/html') : array('Content-Type: application/pdf', 'Content-Disposition: attachment');
};
$o = new MdSeiProInjetor(tabela(), contexto(array('cabecalhos' => $cabDin)), config());
afirmar($o->processarPedaco("<html><head><title>LIXO", PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_CLEAN) === '', 'clean inicial');
$modo = 'pdf';
afirmar($o->processarPedaco("%PDF-1.4 binario</head><head>", PHP_OUTPUT_HANDLER_FINAL) === "%PDF-1.4 binario</head><head>", 'ob_clean + download: sai so o binario, sem injecao');
// retido (segundo pedaco) e depois ob_end_clean (CLEAN|FINAL): nada sai
$o = new MdSeiProInjetor(tabela(), contexto(), config());
$o->processarPedaco("<html><head>", PHP_OUTPUT_HANDLER_START);
afirmar($o->processarPedaco('', PHP_OUTPUT_HANDLER_CLEAN | PHP_OUTPUT_HANDLER_FINAL) === '', 'ob_end_clean nao emite nada');

// integracao com o buffer real do PHP
$modo = 'html';
ob_start();
$o = new MdSeiProInjetor(tabela(), contexto(array('cabecalhos' => $cabDin)), config());
ob_start(array($o, 'processarPedaco'));
echo "<html><head><title>LIXO";
ob_clean();
$modo = 'pdf';
echo "%PDF-1.4 \xE7\xE3 binario";
ob_end_flush();
$real = ob_get_clean();
afirmar($real === "%PDF-1.4 \xE7\xE3 binario", 'integracao: ob_clean + download, saida exata: ' . bin2hex($real));
$modo = 'html';
ob_start();
$o = new MdSeiProInjetor(tabela(), contexto(array('cabecalhos' => $cabDin)), config());
ob_start(array($o, 'processarPedaco'));
echo "<html><head><title>LIXO";
ob_clean();
echo $html;
ob_end_flush();
$real = ob_get_clean();
afirmar(strpos($real, 'LIXO') === false && substr_count($real, 'seipro-modulo') === 1 && strpos($real, '<html><head lang="x"><meta') === 0, 'integracao: ob_clean + html injeta uma vez sem lixo');

// flush antes do clean: o que ja foi liberado pela pagina nao se perde
ob_start();
$o = new MdSeiProInjetor(tabela(), contexto(), config());
ob_start(array($o, 'processarPedaco'));
echo "<html><head>";
ob_flush();
echo "LIXO";
ob_clean();
echo "</head><body>x</body></html>";
ob_end_flush();
$real = ob_get_clean();
afirmar(strpos($real, 'LIXO') === false, 'flush+clean: sem lixo');
afirmar(strpos($real, '<html><head><meta name="seipro-modulo"') === 0, 'flush+clean: <html><head> preservado e injecao');
afirmar(substr($real, -strlen('</head><body>x</body></html>')) === '</head><body>x</body></html>' && substr_count($real, 'seipro-modulo"') === 1, 'flush+clean: cauda e uma injecao');

// --- Content-Length: removido so quando injeta
$arrRem = array();
$ctx = contexto();
$ctx['removerCabecalho'] = function ($strNome) use (&$arrRem) { $arrRem[] = $strNome; };
$o = new MdSeiProInjetor(tabela(), $ctx, config());
$o->processarPedaco('<html><head><title>t</title></head><body>x</body></html>', PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_FINAL);
afirmar($arrRem === array('Content-Length'), 'injecao remove Content-Length uma vez');
$o->processarPedaco('mais', PHP_OUTPUT_HANDLER_WRITE);
afirmar(count($arrRem) === 1, 'depois de injetar nao remove de novo');
$arrRem = array();
$ctx2 = $ctx;
$ctx2['script'] = '/sei/outro.php';
$o = new MdSeiProInjetor(tabela(), $ctx2, config());
$o->processarPedaco('<html><head></head></html>', PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_FINAL);
afirmar($arrRem === array(), 'passagem direta (script que nao e controlador.php) nao mexe nos cabecalhos');

// --- ob_start com chunk_size 1: pedacos apos </head> saem na hora
$arrSaiu = array();
ob_start(function ($b) use (&$arrSaiu) { if ($b !== "") { $arrSaiu[] = $b; } return ''; }, 1);
$o = new MdSeiProInjetor(tabela(), contexto(), config());
ob_start(array($o, 'processarPedaco'), 1);
echo '<html><head><title>t</title></head><body>';
$numAntes = count($arrSaiu);
echo 'progresso 1';
$numDepois = count($arrSaiu);
afirmar($numDepois > $numAntes, 'chunk 1: escrita apos </head> sai sem esperar o fim');
ob_end_flush();
ob_end_flush();

// --- sem Sec-Fetch-Dest (SEI em HTTP sem TLS): blocos all_frames=false so na janela de topo, por guarda no navegador
$tabTopo = array(
    'versao' => '9.9.9',
    'blocos' => array(
        array('incluir' => array('^/sei/.*$'), 'excluir' => array(), 'js' => array('js/topo-ini.js'),
            'css' => array('css/topo.css'), 'run_at' => 'document_start', 'all_frames' => false),
        array('incluir' => array('^/sei/.*$'), 'excluir' => array(), 'js' => array('js/todos.js'),
            'css' => array('css/todos.css'), 'run_at' => 'document_start', 'all_frames' => true),
        array('incluir' => array('^/sei/.*$'), 'excluir' => array(), 'js' => array('js/topo-fim.js', 'js/todos.js'),
            'css' => array(), 'run_at' => 'document_idle', 'all_frames' => false),
    ),
);
function guarda($strTag, $strArq)
{
    $strJs = $strArq === null ? '' : 'window.SEIPRO_MODULO.carregados.push("' . $strArq . '");';
    // < > " viram \uXXXX (escape JSON), como no injetor
    $strEsc = preg_replace_callback('/[<>"]/', function ($m) {
        return sprintf('\\u%04X', ord($m[0]));
    }, $strTag);
    return '<script>if(window===window.top){' . $strJs . 'document.write("' . $strEsc . '");}</script>';
}
$B = '/sei/modulos/seipro/ext/';
$tagIni = '<script src="' . $B . 'js/topo-ini.js?v9.9.9"></script>';
$tagFim = '<script defer src="' . $B . 'js/topo-fim.js?v9.9.9"></script>';
$tagCss = '<link rel="stylesheet" href="' . $B . 'css/topo.css?v9.9.9">';
$tagTodos = '<script src="' . $B . 'js/todos.js?v9.9.9"></script>';
$tagTodosCss = '<link rel="stylesheet" href="' . $B . 'css/todos.css?v9.9.9">';

$r = injetar($html, contexto(array('destino' => '')), $tabTopo);
afirmar(strpos($r, $tagIni) === false && strpos($r, $tagFim) === false && strpos($r, $tagCss) === false, 'sem destino: so-topo nunca como tag direto');
$gIni = strpos($r, guarda($tagIni, 'js/topo-ini.js'));
$gFim = strpos($r, guarda($tagFim, 'js/topo-fim.js'));
$gCss = strpos($r, guarda($tagCss, null));
afirmar($gIni !== false && $gFim !== false && $gCss !== false, 'sem destino: so-topo dentro da guarda com document.write: ' . $r);
afirmar(substr_count($r, 'topo-ini.js') === 2 && substr_count($r, 'topo-fim.js') === 2 && substr_count($r, 'css/topo.css') === 1, 'sem destino: cada so-topo uma vez (push + write)');
afirmar(strpos($r, $tagTodos) !== false && strpos($r, $tagTodosCss) !== false, 'sem destino: arquivos de todos os quadros como tag direto');
afirmar($gCss < strpos($r, $tagTodosCss) && $gIni > strpos($r, $tagTodosCss) && $gIni < strpos($r, $tagTodos), 'sem destino: ordem do manifesto (css, depois js sincrono)');
afirmar($gFim > strpos($r, '<title>t</title>') && $gFim < strpos($r, '</head>'), 'sem destino: grupo defer guardado antes de </head>');
afirmar(strpos($r, '"carregados":["js/todos.js"]') !== false, 'sem destino: carregados so com o que carrega em qualquer quadro');
afirmar(!preg_match('/[^\x00-\x7F]/', $r), 'sem destino: ASCII');
afirmar(preg_match_all('#<script>if\(window===window\.top\)\{[^<]*\}</script>#', $r) === 3, 'sem destino: guarda sem < cru (nao fecha o script antes da hora)');
$r = injetar($html, contexto(array('destino' => 'document')), $tabTopo);
afirmar(strpos($r, $tagIni) !== false && strpos($r, $tagFim) !== false && strpos($r, $tagCss) !== false, 'destino document: so-topo como tag direto');
afirmar(strpos($r, 'document.write') === false && strpos($r, 'window.top') === false, 'destino document: sem guarda');
afirmar(strpos($r, '"carregados":["js/topo-ini.js","js/todos.js","js/topo-fim.js"]') !== false, 'destino document: carregados completos');
$r = injetar($html, contexto(array('destino' => 'iframe')), $tabTopo);
afirmar(strpos($r, 'topo-ini.js') === false && strpos($r, 'topo-fim.js') === false && strpos($r, 'css/topo.css') === false, 'destino iframe: so-topo ausente');
afirmar(strpos($r, $tagTodos) !== false && strpos($r, 'document.write') === false, 'destino iframe: so o de todos os quadros, sem guarda');

// --- Content-Type trocado depois do 1o echo (saida ainda retida): reavaliado antes de injetar
$tipo = 'text/html';
$cabVivo = function () use (&$tipo) {
    return array('Content-Type: ' . $tipo);
};
$o = new MdSeiProInjetor(tabela(), contexto(array('cabecalhos' => $cabVivo)), config());
$s = $o->processarPedaco("<html><head><title>", PHP_OUTPUT_HANDLER_START);
afirmar($s === '', 'html no 1o pedaco: retem');
$tipo = 'application/json';
$s .= $o->processarPedaco("x</title></head><body>", PHP_OUTPUT_HANDLER_FINAL);
afirmar($s === "<html><head><title>x</title></head><body>", 'Content-Type trocado depois do 1o echo: libera intacto');
$tipo = 'text/html';
$o = new MdSeiProInjetor(tabela(), contexto(array('cabecalhos' => $cabVivo)), config());
$s = $o->processarPedaco("<html><head><title>", PHP_OUTPUT_HANDLER_START);
$s .= $o->processarPedaco("x</title></head><body>", PHP_OUTPUT_HANDLER_FINAL);
afirmar(substr_count($s, 'seipro-modulo"') === 1, 'Content-Type mantido: injeta');

// --- XHR/fetch ao controlador.php (Sec-Fetch-Mode/Dest): nao injeta
afirmar(!MdSeiProInjetor::deveInjetar(contexto(array('modo' => 'cors', 'destino' => 'empty'))), 'fetch cors nao injeta');
afirmar(!MdSeiProInjetor::deveInjetar(contexto(array('modo' => 'same-origin'))), 'XHR same-origin nao injeta');
afirmar(!MdSeiProInjetor::deveInjetar(contexto(array('modo' => 'no-cors'))), 'no-cors nao injeta');
afirmar(!MdSeiProInjetor::deveInjetar(contexto(array('modo' => '', 'destino' => 'empty'))), 'destino empty nao injeta');
afirmar(MdSeiProInjetor::deveInjetar(contexto(array('modo' => 'navigate', 'destino' => 'document'))), 'navegacao injeta');
afirmar(MdSeiProInjetor::deveInjetar(contexto(array('modo' => 'navigate', 'destino' => 'iframe'))), 'navegacao em iframe injeta');
afirmar(MdSeiProInjetor::deveInjetar(contexto(array('modo' => 'nested-navigate', 'destino' => 'iframe'))), 'nested-navigate (Chrome antigo) injeta');
afirmar(MdSeiProInjetor::deveInjetar(contexto(array('modo' => '', 'destino' => ''))), 'sem Sec-Fetch-* (HTTP) injeta');
afirmar(injetar($html, contexto(array('modo' => 'cors', 'destino' => 'empty'))) === $html, 'resposta a fetch volta identica');

// --- falha de regex: limite do PCRE (uri enorme) distinto de expressao invalida
$tab = tabela();
$tab['blocos'][1]['incluir'] = array('^(a+)+$');
$numLimite = ini_get('pcre.backtrack_limit');
$strJit = ini_get('pcre.jit');
ini_set('pcre.backtrack_limit', '100');
ini_set('pcre.jit', '0');
$o = new MdSeiProInjetor($tab, contexto(array('uri' => str_repeat('a', 40) . 'b')), config());
$r = $o->processarPedaco($html, PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_FINAL);
ini_set('pcre.backtrack_limit', $numLimite);
ini_set('pcre.jit', $strJit);
afirmar($r === $html, 'limite do PCRE: intacto');
afirmar(strpos((string) $o->ultimoErro(), 'limite do PCRE') === 0 && strpos((string) $o->ultimoErro(), 'uri de 41 bytes') !== false, 'limite do PCRE no log: ' . $o->ultimoErro());
$tab['blocos'][1]['incluir'] = array('^(abc$');
$o = new MdSeiProInjetor($tab, contexto(), config());
$o->processarPedaco($html, PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_FINAL);
afirmar(strpos((string) $o->ultimoErro(), 'expressao invalida na tabela') === 0, 'regex invalida no log: ' . $o->ultimoErro());

// --- Agente de IA: bloco so_com_ia so entra com 'ia' => true; SEIPRO_MODULO.ia e booleano
$tabIa = tabela();
$tabIa['blocos'][] = array(
    'incluir' => array('^/sei/.*$'),
    'excluir' => array(),
    'js' => array('js/agente.js'),
    'css' => array('css/agente.css'),
    'run_at' => 'document_idle',
    'all_frames' => true,
    'so_com_ia' => true,
);
foreach (array(array(array(), false), array(array('ia' => false), false), array(array('ia' => true), true)) as $arrCaso) {
    $arrCfg = array_merge(config(), $arrCaso[0]);
    $o = new MdSeiProInjetor($tabIa, contexto(), $arrCfg);
    $r = $o->processarPedaco($html, PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_FINAL);
    $strRot = json_encode($arrCaso[0]);
    afirmar($o->ultimoErro() === null, 'ia ' . $strRot . ' sem erro: ' . $o->ultimoErro());
    afirmar(strpos($r, '"ia":' . ($arrCaso[1] ? 'true' : 'false')) !== false, 'SEIPRO_MODULO.ia booleano ' . $strRot);
    afirmar((strpos($r, 'js/agente.js') !== false) === $arrCaso[1], 'js do Agente so com ia ' . $strRot);
    afirmar((strpos($r, 'css/agente.css') !== false) === $arrCaso[1], 'css do Agente so com ia ' . $strRot);
    afirmar((strpos($r, 'js\\/agente.js') !== false) === false, 'barras nao escapadas ' . $strRot);
    afirmar(strpos($r, 'js/a.js') !== false, 'os demais blocos seguem ' . $strRot);
}
// ia truthy mas nao booleano: so true estrito conta
$o = new MdSeiProInjetor($tabIa, contexto(), array_merge(config(), array('ia' => 'sim')));
$r = $o->processarPedaco($html, PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_FINAL);
afirmar(strpos($r, '"ia":false') !== false && strpos($r, 'js/agente.js') === false, 'ia nao booleano vale false');

// --- o fonte do injetor: ASCII e sem mb_/iconv
$fonte = file_get_contents(__DIR__ . '/../../php/MdSeiProInjetor.php');
afirmar(!preg_match('/[^\x00-\x7F]/', $fonte), 'fonte ASCII');
afirmar(!preg_match('/\b(mb_[a-z_]+|iconv[a-z_]*)\s*\(/', $fonte), 'sem mb_/iconv');

echo "injetor: ok\n";
