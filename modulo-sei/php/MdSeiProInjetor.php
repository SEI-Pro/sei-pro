<?php
/**
 * Injetor do modulo SEI Pro: insere, na saida HTML do SEI, as marcas e os
 * arquivos da extensao (JS/CSS). Classe pura, sem dependencias do SEI.
 *
 * Contrato de bytes: so o que o injetor insere e ASCII; o restante da pagina
 * (ISO-8859-1 ou o que for) sai byte a byte. Por isso so ha funcoes seguras
 * para bytes (strpos/stripos/substr/preg_* sem /u), nada de mb_* ou iconv.
 */
class MdSeiProInjetor
{
    const LIMITE_RETIDO = 524288;
    const RE_ABRE_HEAD = '/<head(\s[^>]*)?>/i';
    const JSON_SEGURO = JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES;

    private $arrTabela;
    private $arrContexto;
    private $arrConfig;
    private $strRetido = '';
    private $bolResolvido = false;
    private $bolConcluido = false;
    private $strErro = null;
    private $bolDesistiuPorLimite = false;

    public function __construct(array $arrTabela, array $arrContexto, array $arrConfig)
    {
        $this->arrTabela = $arrTabela;
        $this->arrContexto = $arrContexto;
        $this->arrConfig = $arrConfig;
    }

    /**
     * Callback de ob_start. Retem a saida ate ver </head>, injeta uma unica
     * vez e deixa o resto passar intacto. Nunca lanca excecao.
     */
    public function processarPedaco($strPedaco, $numFase)
    {
        $strPedaco = (string) $strPedaco;
        // ob_clean()/ob_end_clean(): o PHP descarta o que o callback devolve.
        // So o pedaco atual e descartado: o que ja esta retido veio de um
        // flush anterior e a pagina o considera enviado. Nao decide nada
        // sobre os cabecalhos (quem limpou pode ainda ajustar Content-Type).
        if (((int) $numFase & PHP_OUTPUT_HANDLER_CLEAN) === PHP_OUTPUT_HANDLER_CLEAN) {
            return '';
        }
        if ($this->bolConcluido) {
            return $strPedaco;
        }
        $strRetidoAntes = $this->strRetido;
        try {
            if (!$this->bolResolvido) {
                $this->bolResolvido = true;
                $arrCtx = $this->arrContexto;
                if (isset($arrCtx['cabecalhos']) && is_callable($arrCtx['cabecalhos'])) {
                    $arrCtx['cabecalhos'] = call_user_func($arrCtx['cabecalhos']);
                }
                if (!self::deveInjetar($arrCtx)) {
                    $this->bolConcluido = true;
                    return $strPedaco;
                }
            }

            $strBuffer = $this->strRetido . $strPedaco;
            $bolFinal = ((int) $numFase & PHP_OUTPUT_HANDLER_FINAL) === PHP_OUTPUT_HANDLER_FINAL;

            $numFecha = stripos($strBuffer, '</head>');
            if ($numFecha !== false
                && preg_match(self::RE_ABRE_HEAD, $strBuffer, $arrM, PREG_OFFSET_CAPTURE)
                && $arrM[0][1] + strlen($arrM[0][0]) <= $numFecha
            ) {
                // Cabecalhos de novo: enquanto a saida esta retida a pagina ainda pode trocar o Content-Type
                // (ou mandar um download) depois do primeiro echo.
                if (!$this->cabecalhosAindaPermitem()) {
                    $this->bolConcluido = true;
                    $this->strRetido = '';
                    return $strBuffer;
                }
                $numFimAbre = $arrM[0][1] + strlen($arrM[0][0]);
                $arrHtml = $this->montar();
                $this->bolConcluido = true;
                $this->strRetido = '';
                $this->removerContentLength();
                return substr($strBuffer, 0, $numFimAbre)
                    . $arrHtml['topo']
                    . substr($strBuffer, $numFimAbre, $numFecha - $numFimAbre)
                    . $arrHtml['fim']
                    . substr($strBuffer, $numFecha);
            }

            if ($bolFinal || strlen($strBuffer) >= self::LIMITE_RETIDO) {
                // Desistir por tamanho (sem achar </head>) difere de a pagina simplesmente acabar.
                $this->bolDesistiuPorLimite = !$bolFinal;
                $this->bolConcluido = true;
                $this->strRetido = '';
                return $strBuffer;
            }

            $this->strRetido = $strBuffer;
            return '';
        } catch (Throwable $e) {
            return $this->falhar($e->getMessage(), $strRetidoAntes, $strPedaco);
        } catch (Exception $e) { // PHP 5/7 sem Throwable
            return $this->falhar($e->getMessage(), $strRetidoAntes, $strPedaco);
        }
    }

    /**
     * A injecao muda o tamanho do corpo: um Content-Length ja definido pela pagina ficaria errado.
     * Seam de teste: $arrContexto['removerCabecalho'] (callable); o padrao so age se nada foi enviado.
     */
    private function removerContentLength()
    {
        if (isset($this->arrContexto['removerCabecalho']) && is_callable($this->arrContexto['removerCabecalho'])) {
            call_user_func($this->arrContexto['removerCabecalho'], 'Content-Length');
            return;
        }
        if (!headers_sent()) {
            header_remove('Content-Length');
        }
    }

    /** Reavalia o filtro de resposta quando os cabecalhos vem de uma fonte viva (headers_list). */
    private function cabecalhosAindaPermitem()
    {
        $arrCtx = $this->arrContexto;
        if (!isset($arrCtx['cabecalhos']) || !is_callable($arrCtx['cabecalhos'])) {
            return true;
        }
        $arrCtx['cabecalhos'] = call_user_func($arrCtx['cabecalhos']);
        return self::deveInjetar($arrCtx);
    }

    /**
     * Linha do LogSEI para a desistencia por limite: o numero sai de LIMITE_RETIDO e o texto cobre tambem a pagina
     * sem <head> (o que o injetor procura e o </head>).
     */
    public static function mensagemDesistencia($strUri)
    {
        return 'SEIPRO{injetor}: sem </head> nos primeiros ' . (int) (self::LIMITE_RETIDO / 1024) . ' KB; pagina sem SEI Pro ('
            . $strUri . ')';
    }

    /** True so quando liberou a saida por atingir LIMITE_RETIDO sem achar </head>. */
    public function desistiuPorLimite()
    {
        return $this->bolDesistiuPorLimite;
    }

    public function ultimoErro()
    {
        return $this->strErro;
    }

    /**
     * Filtro de resposta: so controlador.php, navegacao (nao XHR/fetch), HTML e sem download.
     * $arrContexto['cabecalhos'] ja deve ser um array (formato de headers_list()).
     * 'modo'/'destino' sao Sec-Fetch-Mode/Sec-Fetch-Dest; ausentes (origem HTTP sem TLS) nao filtram.
     */
    public static function deveInjetar(array $arrContexto)
    {
        $strScript = isset($arrContexto['script']) ? (string) $arrContexto['script'] : '';
        if (basename(str_replace('\\', '/', $strScript)) !== 'controlador.php') {
            return false;
        }
        $strModo = isset($arrContexto['modo']) ? strtolower((string) $arrContexto['modo']) : '';
        if ($strModo !== '' && $strModo !== 'navigate' && $strModo !== 'nested-navigate') {
            return false;
        }
        $strDestino = isset($arrContexto['destino']) ? strtolower((string) $arrContexto['destino']) : '';
        if ($strDestino === 'empty') {
            return false;
        }
        $arrCab = isset($arrContexto['cabecalhos']) && is_array($arrContexto['cabecalhos'])
            ? $arrContexto['cabecalhos'] : array();
        foreach ($arrCab as $strCab) {
            $strCab = (string) $strCab;
            if (preg_match('/^\s*content-type\s*:\s*(.*)$/i', $strCab, $arrM)) {
                if (stripos(trim($arrM[1]), 'text/html') !== 0) {
                    return false;
                }
            } elseif (preg_match('/^\s*content-disposition\s*:.*attachment/i', $strCab)) {
                return false;
            }
        }
        return true;
    }

    /**
     * Blocos da tabela que valem para esta pagina (uri, excluir, all_frames x destino).
     */
    public function blocosDaPagina()
    {
        if (!isset($this->arrTabela['blocos']) || !is_array($this->arrTabela['blocos'])) {
            throw new Exception('tabela de injecao sem blocos');
        }
        $strUri = isset($this->arrContexto['uri']) ? (string) $this->arrContexto['uri'] : '';
        // Sem Sec-Fetch-Dest (SEI em HTTP sem TLS: o navegador so manda Sec-Fetch-* a origens seguras) o servidor
        // nao sabe se e quadro: todos os blocos entram e montar() poe os de all_frames=false atras de uma guarda
        // no navegador (so na janela de topo).
        $bolQuadro = in_array($this->destino(), array('iframe', 'frame', 'embed', 'object'), true);

        $arrSaida = array();
        foreach ($this->arrTabela['blocos'] as $arrBloco) {
            if (!is_array($arrBloco)) {
                throw new Exception('bloco da tabela malformado');
            }
            if ($bolQuadro && empty($arrBloco['all_frames'])) {
                continue;
            }
            // Bloco do Agente de IA: so quando o orgao configurou IA (true estrito).
            if (!empty($arrBloco['so_com_ia']) && !$this->temIA()) {
                continue;
            }
            if (!$this->casaAlgum(isset($arrBloco['incluir']) ? $arrBloco['incluir'] : array(), $strUri)) {
                continue;
            }
            if ($this->casaAlgum(isset($arrBloco['excluir']) ? $arrBloco['excluir'] : array(), $strUri)) {
                continue;
            }
            $arrSaida[] = $arrBloco;
        }
        return $arrSaida;
    }

    private function temIA()
    {
        return isset($this->arrConfig['ia']) && $this->arrConfig['ia'] === true;
    }

    private function destino()
    {
        return isset($this->arrContexto['destino']) ? strtolower((string) $this->arrContexto['destino']) : '';
    }

    private function casaAlgum($arrRegex, $strUri)
    {
        if (!is_array($arrRegex)) {
            throw new Exception('lista de expressoes malformada');
        }
        foreach ($arrRegex as $strRe) {
            $numR = @preg_match('#' . $strRe . '#', $strUri);
            if ($numR === false) {
                $numErro = preg_last_error();
                if ($numErro === PREG_BACKTRACK_LIMIT_ERROR || $numErro === PREG_RECURSION_LIMIT_ERROR
                    || $numErro === PREG_JIT_STACKLIMIT_ERROR
                ) {
                    throw new Exception('limite do PCRE (erro ' . $numErro . ') com uri de ' . strlen($strUri)
                        . ' bytes na expressao: ' . $strRe);
                }
                throw new Exception('expressao invalida na tabela: ' . $strRe);
            }
            if ($numR === 1) {
                return true;
            }
        }
        return false;
    }

    private function falhar($strMsg, $strRetidoAntes, $strPedaco)
    {
        $this->strErro = (string) $strMsg !== '' ? (string) $strMsg : 'erro desconhecido';
        $this->bolConcluido = true;
        $this->strRetido = '';
        return $strRetidoAntes . $strPedaco;
    }

    private function montar()
    {
        $strVersao = $this->ascii(isset($this->arrConfig['versao']) ? $this->arrConfig['versao'] : '');
        $strBase = $this->ascii(isset($this->arrConfig['base']) ? $this->arrConfig['base'] : '');
        $strV = '?v' . rawurlencode($strVersao);

        // Sem Sec-Fetch-Dest, arquivo que so vem de blocos all_frames=false so carrega na janela de topo
        // (guarda no navegador); com Sec-Fetch-Dest, blocosDaPagina() ja decidiu e nada e guardado.
        $bolGuardar = $this->destino() === '';
        $arrBlocos = $this->blocosDaPagina();
        $arrEmQuadros = array();
        foreach ($arrBlocos as $arrBloco) {
            if (!empty($arrBloco['all_frames'])) {
                foreach (array('js', 'css') as $strTipo) {
                    if (isset($arrBloco[$strTipo]) && is_array($arrBloco[$strTipo])) {
                        foreach ($arrBloco[$strTipo] as $strArq) {
                            $arrEmQuadros[$strTipo . ':' . $this->ascii($strArq)] = true;
                        }
                    }
                }
            }
        }

        $arrCarregados = array();
        $arrCss = array();
        $arrSincronos = array();
        $arrAdiados = array();
        $arrSoTopo = array();
        foreach ($arrBlocos as $arrBloco) {
            $bolInicio = isset($arrBloco['run_at']) && $arrBloco['run_at'] === 'document_start';
            $arrJs = isset($arrBloco['js']) && is_array($arrBloco['js']) ? $arrBloco['js'] : array();
            $arrCs = isset($arrBloco['css']) && is_array($arrBloco['css']) ? $arrBloco['css'] : array();
            foreach ($arrCs as $strArq) {
                $strArq = $this->ascii($strArq);
                if (!in_array($strArq, $arrCss, true)) {
                    $arrCss[] = $strArq;
                }
            }
            foreach ($arrJs as $strArq) {
                $strArq = $this->ascii($strArq);
                if (in_array($strArq, $arrCarregados, true) || isset($arrSoTopo['js:' . $strArq])) {
                    continue;
                }
                if ($bolGuardar && !isset($arrEmQuadros['js:' . $strArq])) {
                    $arrSoTopo['js:' . $strArq] = true;
                } else {
                    $arrCarregados[] = $strArq;
                }
                if ($bolInicio) {
                    $arrSincronos[] = $strArq;
                } else {
                    $arrAdiados[] = $strArq;
                }
            }
        }
        foreach ($arrCss as $strArq) {
            if ($bolGuardar && !isset($arrEmQuadros['css:' . $strArq])) {
                $arrSoTopo['css:' . $strArq] = true;
            }
        }

        $strObj = json_encode(
            array('versao' => $strVersao, 'base' => $strBase, 'carregados' => $arrCarregados, 'ia' => $this->temIA()),
            self::JSON_SEGURO
        );
        if ($strObj === false) {
            throw new Exception('json_encode falhou');
        }

        $strTopo = '<meta name="seipro-modulo" content="' . $this->attr($strVersao) . '">'
            . '<script>window.SEIPRO_MODULO=' . $strObj . ';</script>'
            . '<script src="' . $this->attr($strBase . 'compat/chrome-shim.js' . $strV) . '"></script>';
        foreach ($arrCss as $strArq) {
            $strTag = '<link rel="stylesheet" href="' . $this->attr($strBase . 'ext/' . $strArq . $strV) . '">';
            $strTopo .= isset($arrSoTopo['css:' . $strArq]) ? $this->soNoTopo($strTag, null) : $strTag;
        }
        foreach ($arrSincronos as $strArq) {
            $strTag = '<script src="' . $this->attr($strBase . 'ext/' . $strArq . $strV) . '"></script>';
            $strTopo .= isset($arrSoTopo['js:' . $strArq]) ? $this->soNoTopo($strTag, $strArq) : $strTag;
        }
        $strFim = '';
        foreach ($arrAdiados as $strArq) {
            $strTag = '<script defer src="' . $this->attr($strBase . 'ext/' . $strArq . $strV) . '"></script>';
            $strFim .= isset($arrSoTopo['js:' . $strArq]) ? $this->soNoTopo($strTag, $strArq) : $strTag;
        }
        return array('topo' => $strTopo, 'fim' => $strFim);
    }

    /**
     * O tag so entra na janela de topo (all_frames=false sem Sec-Fetch-Dest). document.write durante a analise
     * insere o tag logo apos este script: a ordem e o defer/sincrono sao os do tag direto. O JS registra o arquivo
     * em SEIPRO_MODULO.carregados so quando de fato o carrega. Saida ASCII (JSON com < > & ' " escapados).
     */
    private function soNoTopo($strTag, $strArqJs)
    {
        $strJs = '';
        if ($strArqJs !== null) {
            $strJs .= 'window.SEIPRO_MODULO.carregados.push(' . json_encode($strArqJs, self::JSON_SEGURO) . ');';
        }
        $strJs .= 'document.write(' . json_encode($strTag, self::JSON_SEGURO) . ');';
        return '<script>if(window===window.top){' . $strJs . '}</script>';
    }

    private function ascii($strValor)
    {
        $strValor = (string) $strValor;
        if (preg_match('/[^\x20-\x7E]/', $strValor)) {
            throw new Exception('valor nao ASCII na configuracao do injetor');
        }
        return $strValor;
    }

    private function attr($strValor)
    {
        return htmlspecialchars($strValor, ENT_QUOTES, 'ISO-8859-1');
    }
}
