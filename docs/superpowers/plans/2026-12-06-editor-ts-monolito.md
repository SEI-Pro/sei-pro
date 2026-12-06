# Editor de documentos em TS: Plano 3 (núcleo — o monólito e o adapter legado)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Portar para o pacote `editor/` o que ainda roda em `dist/js/sei-pro-editor.js` (monólito, 2.467 linhas) e `dist/js/sei-pro-editor-adapter.js` (1.110 linhas), funcionando em CKEditor 4 e 5, e apagar os dois arquivos.

**Architecture:** O monólito sai **inteiro, de uma vez**, por um interruptor (`nucleo` na lista de cedência `data-seipro-editor-ts`): com ele ligado, o `init.js` deixa de injetar adapter e monólito, e o bundle TS monta a barra, prepara as instâncias e roda o boot. Durante o plano o interruptor só liga num build de desenvolvimento (`SPRO_NUCLEO=1`), o que permite validar ao vivo cada tarefa sem quebrar o padrão; a Task 10 o torna padrão e a Task 11 apaga o legado. Os recursos TS deixam de procurar globais do monólito em `window` e passam a importar o que precisam do núcleo.

**Tech Stack:** TypeScript 5.9, esbuild, linkedom, tsx, biome, `@comum/*`, `acorn` (testes de paridade com o legado), puppeteer-core (harness ao vivo `editor/vivo/`).

**Spec:** `docs/superpowers/specs/2026-11-20-editor-ts-design.md` (seções 2, 3, 6, 9, 10 e 12; a seção 5 lista o monólito como "planos seguintes"). As decisões que o desenho deixou para este plano estão na seção "Decisões" abaixo. **Planos anteriores:** `docs/superpowers/plans/2026-11-20-editor-ts.md` e `2026-11-22-editor-ts-plano-2.md` (procedimento por recurso, armadilhas de validação). Leia também `editor/README.md` e `editor/vivo/README.md`.

## Global Constraints

- Branch nova `feat/editor-ts-monolito` a partir da `master`. **Sem push, sem merge, sem release, sem mudar a versão do manifest, sem tocar em `pages/HISTORICO.md`.** Um commit por tarefa concluída e verde (nada de "WIP"). Rodapé dos commits: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Português do Brasil em mensagens, comentários e textos de tela. Textos de tela e de botão são copiados **literalmente** do monólito.
- Em `dist/js/*.js` os acentos ficam como `\uXXXX` (a ferramenta Edit converte acento cru: editar o legado por script Python ou só em linhas ASCII; conferir com `node tools/escape-nonascii.mjs --check`). Os bundles TS saem ASCII pelo build.
- Sem `innerHTML` cru, sem `onclick` inline, sem `htmlPro`/jQuery no código novo; modais sem botão "Cancelar" (X e Esc fecham). `esbuild` com `target: ["chrome116","firefox115"]`; `world: "MAIN"` proibido.
- Premissa do projeto: **nenhuma requisição nova ao SEI.** O núcleo só lê o DOM do editor e o que o legado já carrega (`window.dadosProcessoPro`, do iframe oculto). Trocar o iframe oculto por outra fonte está fora deste plano.
- `tools/` e `dist/manifest_*.json` estão no `.gitignore`; só `dist/manifest.json` é versionado.
- **Validação ao vivo:** CK4 no SEI SP treinamento (processo de teste `99906.713-630.000032/2025-82`); CK5 na ANTAQ (processo de testes `50300.018905/2018-67`, Despacho-MINUTA `id_documento=3385255`; o login Microsoft é do autor, pedir quando precisar). Alternativas locais sem login do autor: `sei5-local` (`:8800`, `teste/teste`, CK5) e `sei3-local` (`:8310`, `teste/teste`, CK4 do SEI 3); ambas exigem a cópia da extensão com `localhost` nos `matches`. **Depois de `installExtension` o primeiro carregamento usa o content script antigo e roda o legado: conferir `data-seipro-editor-ts` contendo `nucleo` e recarregar pelo menos 2 vezes.** Validar UI com **clique real**, não chamando a função (lição do menu de contexto). Nunca escrever em processo real; nunca dois SEI Pro no mesmo navegador; nunca usar o Chrome de outra sessão.
- Comandos verdes ao fim de cada tarefa: `cd editor && npm run tipos && npm run verificar && npm run checar && npm run build`.

## Decisões (o que o desenho deixou para este plano)

- **D1. Virada inteira, por interruptor.** O monólito tem uma cadeia só (`addButton` → `setClickButtons` → `initFunctions`); ceder pedaço a pedaço exigiria guardas espalhadas no legado e criaria donos duplos de globais (o monólito carrega **depois** do bundle e as declarações `function X` dele sobrescreveriam as do TS). Por isso: id `nucleo` em `data-seipro-editor-ts`; com ele, o `init.js` não injeta adapter nem monólito. Sem o atributo (bundle não carregou), o legado roda como hoje: falha segura e reversível até a Task 11.
- **D2. Interruptor de build.** `editor/build.mjs` define `__SPRO_NUCLEO__` (`true` com `SPRO_NUCLEO=1`, senão `false`) até a Task 10, que o fixa em `true` e remove a variável.
- **D3. Fachada mínima `window.SeiProEditorAdapter`** para quem fica: `tabela-colunas` (usa `getInstance`, `openDialog`, `addContextMenu`, `registerFeature`) e `instalar.ts` (`registerFeature`). O bundle carrega `js/modules/editor/tabela-colunas.js` (antes era o `loadModules` do adapter). O pacote `tabela-colunas/` não muda.
- **D4. Estado legado mantido só para o `sei-functions-pro.js`.** `window.oEditor`, `window.idEditor` e o `<input id="idEditor">` continuam atualizados no foco de cada instância CK4, porque `enableButtonSavePro` e `loadGoogleDocs` (em `sei-functions-pro.js`, item 2.3 do mapa) os leem. Os recursos TS não os leem mais.
- **D5. Recursos TS importam do núcleo, não de `window`.** `arrayDadosEditor`, `replaceDadosEditor`, `htmlLinksProtocoloEditorPro`, `qualidadeImagens`, `qualityImages`, `hasSelection`, `editImgPro`, `menuPlataformAI`, `setParamEditor`, `iframeEditor` deixam de ser lidos por `w.<nome>` nos recursos. Nenhum desses vira global novo.
- **D6. Ajudantes de `sei-functions-pro.js` usados SÓ pelo editor e chamados pelo monólito são portados** (`updateDialogDefinitionPro`, `montarAtalhoLoteNoDialogoPro`, `initResizeImg`, `loadCSSResize`, `getStylesOnEditor`, `camposDinamicosProcesso`, `sumTagValue`, `getQRProcesso`) e apagados na Task 11 com prova de que nada mais os chama. Os genéricos (`enableButtonSavePro`, `insertFontIcon`, `reloadModalLink`, `checkLoadJqueryUI`, `getDadosIframeProcessoPro`, `checkHostLimit`, `alertaBoxPro`, `getHashTagsPro`, `loadGoogleDocs`) ficam lá e são chamados por `window.<nome>` com guarda.
- **D7. Código morto não é portado:** salvamento automático (`checkAutoSave`, `getAutoSave`, botão `getAutoSaveButtom`: tudo comentado no legado), `getAllTextEditor`, `getSelectedHtmlFromCKEditor`, `extrairTextoComNumeracao`, `setNextElemEditor`, `getElementStyleSelected`, `detectSyleSelectedTable`, `getDialogNaoDisponivel`, `setChosenInCke` (só servia a selects de `CKEDITOR.dialog`; o diálogo TS do `legis` não os tem). A opção `salvamentoautomatico` da página de opções fica como está (decisão de produto do autor).
- **D8. Paridade sem mudança visível**, exceto: o nome do documento na certidão passa a ser escapado (hoje entra cru no HTML), e os botões CK4 trocam o `onmouseover="infraTooltipMostrar(...)"` inline por `data-spro-tip` (o despachante de dicas do `sei-functions-pro.js` atende). Atalhos de estilo continuam só no CK4, como hoje.

## Review Focus

1. **Seção somente leitura e barra compartilhada do SEI 4.1** (Cabeçalho e Título com `readOnly`; dois elementos `#cke_<nome>` por instância, a barra em `#divComandos`): os botões dessas barras nascem desativados, clique em botão desativado não faz nada, e a barra da seção editável fica ativa. Teste na Task 3.
2. **Nada em dobro** (boot repetido, `setData`/modo Código-Fonte recriando o documento do iframe, foco indo e voltando entre seções): a barra entra uma vez, o `<style data-style="seipro">` uma vez por documento, cada listener uma vez por instância. Testes nas Tasks 2, 3 e 4.
3. **Editor sem `frmEditor`** (texto padrão interno, seção de modelo: `#cke_txaConteudo`, SEI 3): sem os botões "Inserir referência de documento do processo" e "Inserir dados do processo", sem erro no boot e sem `getDadosIframeProcessoPro` quando a URL não tem `id_procedimento`. Testes nas Tasks 3 e 4.
4. **Colagem e arrasto de imagem**: trecho do Excel/Word (imagem + HTML) não ganha cópia da imagem; "Copiar imagem" de site, WhatsApp Web ou Teams (uma `<img>` http/blob + arquivo) vira uma imagem base64 e a externa sai; mover imagem dentro do documento não duplica. Testes na Task 5.
5. **Fluxo automático com dados hostis ou faltando** (certidão/documento automático): nome do documento com `<`, `&` ou aspas aparece como texto; sem editor encontrado nada é submetido; `sessionStorage` só é limpo depois de aplicar; não submete duas vezes. Testes na Task 8.
6. **Tema escuro sem "documento alterado"**: aplicar as classes `dark-mode-color-*` nas células coloridas não deixa a instância CK4 suja (`checkDirty` igual antes e depois). Teste na Task 2.

## Estrutura de arquivos

```
editor/src/nucleo/
  interruptor.ts        NUCLEO_ATIVO, ID_NUCLEO
  compat.ts             stubs infra*, fachada SeiProEditorAdapter, classe seiEditor, carga do tabela-colunas
  estado.ts             oEditor/idEditor/#idEditor (D4)
  css-conteudo.ts       CSS do conteudo, tema escuro, cores de tabela, reparo Chrome 116
  barra/catalogo.ts     os 40 botoes como dados (classe, titulo, icones, grupo, acao, condicao)
  barra/montar.ts       montagem CK4/CK5, cliques, estados, tarja de sigilo
  ck4/instancias.ts     preparo por instancia CK4, foco, eventos do corpo do iframe
  imagens/colar.ts      regra da colagem (pura) + ligacao CK4/CK5
  imagens/soltar.ts     arrasto de imagem CK4
  imagens/redimensionar.ts
  teclas.ts             atalhos de estilo CK4, dicas no painel, teclas da escrita interativa CK4
  campos-dinamicos.ts   lista de dados do processo, substituicao de #campos, links de protocolo
  automaticos.ts        certidao e documento automatico, submissao
  dialogos-ck4.ts       dialogos nativos de link do CK4
  boot.ts               iniciarNucleo: a ordem do antigo addButton + initFunctions
editor/src/util/imagem.ts  (+ comprimirImagem, antigo qualityImages)
editor/tests/nucleo/*.ts   um arquivo por modulo acima
editor/tests/legado-barra.json  botoes e cliques extraidos do monolito (congelado)
```

---

### Task 1: Interruptor do núcleo e compatibilidade com o legado

**Files:**
- Create: `editor/src/nucleo/interruptor.ts`, `editor/src/nucleo/compat.ts`, `editor/src/nucleo/estado.ts`, `editor/src/nucleo/boot.ts` (só o esqueleto), `editor/tests/nucleo/compat.ts`
- Modify: `editor/build.mjs` (define), `editor/src/recursos/ids.ts` (id `nucleo` condicional), `editor/src/pagina/main.ts`, `editor/src/adaptador/tipos.ts` + `ck4.ts` + `ck5.ts` (`temSelecao`), `editor/tests/verificar.ts`, `editor/tests/verificar-cedencia.ts`, `dist/js/init.js` (guarda da carga)

**Interfaces:**
- Produces: `interruptor.ts`: `export const ID_NUCLEO = "nucleo"`, `export const NUCLEO_ATIVO: boolean` (= `__SPRO_NUCLEO__`; em teste, `globalThis.__SPRO_NUCLEO__ ?? false`). `ids.ts`: `IDS_RECURSOS` termina com `"nucleo"` quando `NUCLEO_ATIVO`. `compat.ts`: `instalarCompat(c: Contexto): void` (idempotente) e `fachadaAdapter(c: Contexto): FachadaAdapter` com `{ readonly version: 0|4|5; waitReady(ms?): Promise<unknown>; getInstance(ref?): Editor|null; getAllInstances(): Editor[]; openDialog(def: DefLegado): unknown; addContextMenu(e, construtor): void; registerFeature(def: {id: string}): {id: string}|null; getFeatures(): {id: string}[] }`. `estado.ts`: `marcarInstanciaAtual(c: Contexto, editor: Editor): void`. `boot.ts`: `iniciarNucleo(c: Contexto): void` (vazio nesta tarefa além de `instalarCompat`). Adaptador: `temSelecao(e: Editor): boolean` (CK4: algum range não colapsado; CK5: `!model.document.selection.isCollapsed`).

- [ ] **Step 1: Teste que falha** em `editor/tests/nucleo/compat.ts` (registrar em `tests/verificar.ts` como `verificarNucleoCompat`), com `nosDoisEditores` onde couber:
  - `instalarCompat` define `infraTooltipMostrar`, `infraTooltipOcultar`, `infraAbrirJanela`, `infraArvoreAcao`, `infraArvoreNo`, `infraClientHeight`, `infraClientWidth`, `infraFormatarTamanhoBytes`, `infraMenuSistemaEsquema` como funções **só onde não existiam** (pré-defina `infraTooltipMostrar` e confira que continua a mesma função).
  - põe a classe `seiEditor` no `<body>`; chamado duas vezes, injeta **um** `<script data-seipro-editor="tabela-colunas" src="<base>js/modules/editor/tabela-colunas.js">`.
  - `window.SeiProEditorAdapter.version` é `4` no falso CK4 e `5` no falso CK5; `getInstance()` devolve a mesma instância que `c.adaptador.getInstance()`; `registerFeature({id:"x"})` duas vezes deixa `getFeatures()` com um item.
  - CK4: `marcarInstanciaAtual(c, ed)` faz `win.oEditor === ed`, `win.idEditor === "txaEditor_1"` e cria/atualiza `<input type="hidden" id="idEditor" value="txaEditor_1">` (um só, mesmo chamado duas vezes). CK5: não faz nada.
  - `adaptador.temSelecao`: falso com cursor colapsado e verdadeiro com texto selecionado (`selecionarTexto` dos falsos), nos dois editores.
- [ ] **Step 2:** `cd editor && npm run verificar` → FALHA (módulos inexistentes).
- [ ] **Step 3: Implementar.** `build.mjs`: `define: { __SPRO_NUCLEO__: process.env.SPRO_NUCLEO === "1" ? "true" : "false" }` no `comum`; `declare const __SPRO_NUCLEO__: boolean` num `.d.ts`. `pagina/main.ts`: depois de `iniciarRecursos`, `if (NUCLEO_ATIVO) iniciarNucleo(c)` dentro do mesmo `then`; `instalarCompat(c)` roda **antes** de `instalarRecursos` (o `registerFeature` dos recursos já encontra a fachada). A fachada só é posta se `window.SeiProEditorAdapter` não existir. `openDialog` delega a `abrirHtml` de `ui/legado.ts`; `addContextMenu` ao adaptador.
- [ ] **Step 4: `dist/js/init.js`** (edição ASCII): no `loadScriptPro`, trocar a carga `sproGetScript("js/sei-pro-editor-adapter.js", ... sei-pro-editor.js ...)` por uma condicional: se `(document.documentElement.getAttribute('data-seipro-editor-ts') || '').split(',').indexOf('nucleo') !== -1`, não carrega nenhum dos dois; senão, igual a hoje. `moment`, `jquery-qrcode`, `sei-legis.js` e `loadFilesUI()` continuam nos dois casos. Teste em `tests/verificar-cedencia.ts`: com `acorn`, a função `loadScriptPro` de `dist/js/init.js` contém a leitura de `data-seipro-editor-ts` e o literal `'nucleo'` antes das duas cargas.
- [ ] **Step 5:** verde nos quatro comandos; `SPRO_NUCLEO=1 npm run build:rapido` gera `init_editor.js` com `nucleo` na lista e `npm run build` (sem a variável) sem ele (conferir com `grep -c nucleo ../dist/js/init_editor.js`).
- [ ] **Step 6: Ao vivo (build com `SPRO_NUCLEO=1`, SP e ANTAQ):** atributo contém `nucleo`; nenhum `<script>` de `sei-pro-editor.js`/`sei-pro-editor-adapter.js` na página; `SeiProEditorAdapter.version` correto; o botão "Tabela com colunas em %" não existe ainda (barra vem na Task 3), mas `typeof getTabelaColunasButtom === "function"` no CK5. Voltar ao build padrão e conferir que o legado roda (barra do monólito presente).
- [ ] **Step 7: Commit** `feat(editor): interruptor do nucleo e compatibilidade com o legado`.

### Task 2: CSS do conteúdo e tema escuro

**Files:**
- Create: `editor/src/nucleo/css-conteudo.ts`, `editor/tests/nucleo/css-conteudo.ts`
- Modify: `editor/src/nucleo/boot.ts`, `editor/tests/verificar.ts`

**Interfaces:**
- Consumes: `Contexto`, `adaptador.getAllInstances`, `adaptador.somenteLeitura`.
- Produces: `cssConteudo(o: { escuro: boolean; fonteIcones: "Pro" | "Free" }): string` (o texto de `cssConteudoSEIPro` do monólito, linhas 651-707, com `isSeiSlim` virando `fonteIcones`); `corDeTextoPara(fundo: string): "black" | "white" | null` (`getBrightnessColor(rgbToHexString(cor)) > 125` ⇒ `black`; cor vazia/transparente ⇒ `null`); `aplicarCssCk5(doc: Document): void`; `aplicarCssCk4(c: Contexto, docIframe: Document, editor: Editor | null): void` (CSS + `html.dark-mode` + `dark-mode-color-*` nas `span/tr/td[style*=background-color]` preservando o estado sujo + reparo do Chrome 116: reatribuir `class` de cada `<p>` quando `window.chrome` existe); `religarCssNoContentDom(c, editor)`; `temaEscuroNoPainel(doc: Document): void` (o `setDarkModeCkePanel`, CSS literal das linhas 889-895). Marca `data-style="seipro"`, como o `estiloPro`.

- [ ] **Step 1: Teste que falha:**
  - `cssConteudo({escuro:false, fonteIcones:"Free"})` é **idêntico** ao `cssConteudoSEIPro(false)` do legado com `isSeiSlim=false`, e com `escuro:true, "Pro"` idem. Obter as duas strings rodando a função do monólito em Node (extrair o corpo de `cssConteudoSEIPro` com `acorn` e avaliar com `isSeiSlim` injetado) e congelar em `tests/legado-css-conteudo.json`.
  - `corDeTextoPara("rgb(255, 255, 255)") === "black"`, `("rgb(0, 0, 0)") === "white"`, `("rgba(0, 0, 0, 0)") === null`.
  - CK5: `aplicarCssCk5` duas vezes ⇒ um `<style data-style="seipro">` no `head`.
  - CK4 com `localStorage.darkModePro = "1"` e corpo `<table><tr><td style="background-color: rgb(255,255,255)">x</td></tr></table>`: depois de `aplicarCssCk4`, `<html>` do iframe tem `dark-mode`, a célula tem `dark-mode-color-black`, e o falso registra `checkDirty()` igual ao de antes (instância limpa continua limpa: `resetDirty` chamado). Chamado de novo, não duplica o `<style>`.
  - `religarCssNoContentDom`: disparar `contentDom` no falso CK4 com um documento novo reinjeta o CSS nele; registrar duas vezes na mesma instância liga um listener só.
- [ ] **Step 2:** `npm run verificar` → FALHA.
- [ ] **Step 3: Implementar** com `createElement("style")` + `textContent`. As funções de cor portam `getBrightnessColor`/`rgbToHexString` de `sei-functions-pro.js` (linhas 2016 e 1967) para `src/util/cores.ts` (puras, com teste). `boot.ts` chama `aplicarCssCk5` (CK5) ou `aplicarCssCk4` por iframe editável + `religarCssNoContentDom` por instância (CK4).
- [ ] **Step 4:** verde.
- [ ] **Step 5: Commit** `feat(editor): CSS do conteudo e tema escuro no nucleo TS`.

### Task 3: Barra de botões

**Files:**
- Create: `editor/src/nucleo/barra/catalogo.ts`, `editor/src/nucleo/barra/montar.ts`, `editor/tests/nucleo/barra.ts`, `editor/tests/legado-barra.json`, `editor/tests/gerar-legado-barra.ts` (script de extração, roda uma vez)
- Modify: `editor/src/nucleo/boot.ts`, `editor/tests/verificar.ts`

**Interfaces:**
- Consumes: `Contexto`, `checkOpcao`, `adaptador.somenteLeitura`, `adaptador.temSelecao`, `adaptador.getSelectionElement`.
- Produces:
  - `type GrupoBarra = "padrao" | "tabelas" | "antesDoRecortar" | "depoisDasLetras" | "antesDaLista" | "depoisDaImagem" | "linkSeiLote" | "novoBloco"`.
  - `interface BotaoPro { classe: string; cke: string; titulo: string; iconeCk5: string; iconeCk4: string; grupo: GrupoBarra; acao: string | { abrir: "agente" | "ajudaLegis" }; argumento?: string; quando?: (a: AmbienteBarra) => boolean; estiloExtra?: string; important?: boolean; inicial?: "cke_button_on" | "cke_button_off" }` (`acao` string = nome do global chamado com o botão, como `setClickButtons`; `argumento` para `changeFontSize(this,'up')` e `setAlignText(this,'left')`).
  - `interface AmbienteBarra { versao: 4 | 5; temFrmEditor: boolean; ferramentasIA: boolean; revisao: boolean; ditado: boolean; seiNovo: boolean; estiloAvancadoEditor: boolean; seiSlim: boolean }`.
  - `CATALOGO: readonly BotaoPro[]`, na ordem do `htmlButton` do monólito; `botoesDoGrupo(g: GrupoBarra, a: AmbienteBarra): BotaoPro[]`.
  - `ambienteBarra(c: Contexto): AmbienteBarra` (`versao` do adaptador; `temFrmEditor` = existe `.infra-editor__editor-completo` ou `#frmEditor`; `ferramentasIA` pela mesma regra que `recursos/context-menu.ts` já usa; `revisao` = `checkOpcao("revisaotexto")`; `ditado` = `checkOpcao("ditado")`; `seiNovo` = `window.isNewSEI`; `estiloAvancadoEditor` = `localStorage.seiSlim_editor`; `seiSlim` = `localStorage.seiSlim`).
  - `montarBarra(c: Contexto, a: AmbienteBarra): void` (idempotente: não faz nada se já existe `.cke_buttonPro`); `atualizarEstados(c: Contexto, editor: Editor): void` (o `activeIconsSelectedText` + `checkHostLimitIcons`); `ativarBarraDa(c, editor)` (o trecho de `setCKEDITOR_SEIPRO` que tira `cke_button_disabled` do `#cke_<nome>`); `adicionarBotaoTarja(c: Contexto): void` (o `initAddButtonTarjaSigilo`/`addButtonTarjaSigilo`, só CK4).

- [ ] **Step 1: Congelar o legado.** `tests/gerar-legado-barra.ts` lê `dist/js/sei-pro-editor.js` com `acorn` e grava em `tests/legado-barra.json`: (a) cada chamada `htmlButtonPro(classClick, cke_class, title, ...)` em ordem, com os três literais (acorn decodifica `\uXXXX`) e o ramo `isNewEditor ? <ck5> : <ck4>` do 4º argumento quando literal (nomes `icon16base*` resolvidos pelo `var` correspondente, sem o `URL_SPRO`); (b) de `setClickButtons`, o par `classe → nome da função` chamada no handler e o argumento extra literal. Rodar `npx tsx tests/gerar-legado-barra.ts` e versionar o JSON.
- [ ] **Step 2: Teste que falha** em `tests/nucleo/barra.ts`:
  - **Paridade:** para cada botão do JSON, existe um `BotaoPro` com a mesma `classe`, `cke`, `titulo`, ícones e `acao`/`argumento`; o `CATALOGO` não tem botão a mais além de `getTarjaSigiloButton` (que vem de `addButtonTarjaSigilo`). `getAutoSaveButtom` **não** está no catálogo (D7) e o teste o lista como exceção explícita.
  - **CK5** (página falsa com `.ck.ck-toolbar__items` contendo `button[data-cke-tooltip-text="Lista numerada"]`, `div.ck-dropdown > button[data-cke-tooltip-text="Inserir tabela"]`, `span.ck-file-dialog-button`, `button[data-cke-tooltip-text^="Transformar o texto"]` dentro de um dropdown e `button[data-cke-tooltip-text^="Inserir link ou converter"]`): depois de `montarBarra`, os grupos estão logo após as âncoras (o de letras depois do **item** da barra que contém o dropdown, não dentro dele); o grupo de tabela é `span.spro-grupo-tabela[role=group]` logo depois do `.ck-dropdown`; `padrao` e `novoBloco` no fim; cada botão é `button.ck.ck-button.cke_iconPro.cke_buttonPro.<classe>` com `<i class="<iconeCk5>">` e `span.ck-button__label`. Sem as âncoras, os grupos vão para o fim (fallback). Chamada duas vezes, nenhum botão duplicado.
  - **CK4** (falso com duas seções, `txaEditor_1` editável e `txaEditor_2` somente leitura, cada `div#cke_<nome>` com `span.cke_toolbox` e `span.cke_toolgroup` com `.cke_button__table`, `.cke_button__minuscula`, `.cke_button__cut`, `.cke_button__numberedlist`, `.cke_button__base64image`): a seção editável recebe botões `a.cke_button.cke_buttonPro` sem `cke_button_disabled` no grupo; a somente leitura recebe o grupo com `cke_button_disabled`; com `localStorage.seiSlim_editor` um único `span.cke_toolgroupPro`. Um `#cke_txaEditor_1` extra em `#divComandos` (barra compartilhada) não recebe botões duplicados.
  - **Condições:** sem `frmEditor` (`#cke_txaConteudo`) não há `getCitacaoDocumentoButtom` nem `getDadosProcessoButtom`; `ferramentasIA=false` tira `getPlataformAIButtom`; `revisao=false` tira os dois de revisão; `ditado=false` os dois de ditado; `seiNovo=false` tira `getNewStyleButton`; `getTabelaColunasButtom` e `getLinkSeiLoteButtom` só no CK5.
  - **Cliques:** clique num botão chama `window[acao](botao, argumento?)`; num botão dentro de `cke_button_disabled` (no próprio botão ou no grupo `.cke_iconPro`) não chama; global ausente não lança. `getPlataformAIButtom` posta `{__seiProAgente:"abrir"}` em `window.top`; `helpLegisButtom` abre `<URLPAGES_SPRO ou https://seipro.app>/pages/LEGISTICA.html` em nova aba e cancela a navegação.
  - **Estados:** `atualizarEstados` com cursor numa tabela tira `cke_button_disabled` de `.getTablestylesButtom`, e fora dela põe; com seleção, `.getFontSizeUpButtom`, `.getFontSizeDownButtom` e `.getCapLetterButtom` ficam ativos, sem seleção desativados. Com `window.checkHostLimit = () => true`, citação e dados do processo ficam desativados.
  - **Dicas CK4:** botões CK4 têm `data-spro-tip="<titulo sem aspas>"` e nenhum atributo `on*` nem `title`.
- [ ] **Step 3:** `npm run verificar` → FALHA.
- [ ] **Step 4: Implementar.** Ícones CK4 = `<base>icons/menu/<arquivo>.png` (base = `c.base`); `helpLegisButtom` CK4 usa `<origin>/sei/editor/ck/skins/moonocolor/icons.png` com `;background-position: 0 -168px;`, como o legado. Construção só por DOM API (`h()` de `@comum/ui/dom`). Uma delegação de clique só, no `document` do topo (as barras CK4 e CK5 ficam nele). O CSS de `.divAlignText`/`.divQuickTable` do `addStyleIframes` (linhas 634-640) e o do grupo de tabela (linhas 716-723) vão para um `<style data-style="seipro-barra">` posto uma vez. `.cke_combo_button` clicado chama `temaEscuroNoPainel`. `boot.ts`: `montarBarra` depois de esperar a barra existir (CK5: `.ck.ck-toolbar__items`; CK4: `span.cke_toolbox`), com novas tentativas a cada 500 ms por até 9 s, como o `addButton`.
- [ ] **Step 5:** verde.
- [ ] **Step 6: Commit** `feat(editor): barra de botoes do SEI Pro no nucleo TS`.

### Task 4: Instâncias CK4, eventos do corpo e boot

**Files:**
- Create: `editor/src/nucleo/ck4/instancias.ts`, `editor/tests/nucleo/boot.ts`
- Modify: `editor/src/nucleo/boot.ts`, `editor/src/recursos/checkbox.ts` (+ `alternarCaixaCk4`), `editor/tests/recursos/checkbox-cap-letter.ts`, `editor/tests/verificar.ts`

**Interfaces:**
- Consumes: Tasks 1-3 (`instalarCompat`, `marcarInstanciaAtual`, `aplicarCssCk4`, `religarCssNoContentDom`, `montarBarra`, `ativarBarraDa`, `atualizarEstados`).
- Produces:
  - `recursos/checkbox.ts`: `export function alternarCaixaCk4(el: Element, editor: Editor | null): void` (o `toggleCheckboxSEI`: troca só o caractere `☐`/`☑`, insere o caractere se não houver, alterna a classe `checked`, `saveSnapshot` antes e depois, nada em instância `readOnly`).
  - `ck4/instancias.ts`: `prepararInstanciaCk4(c: Contexto, editor: Editor): void` (idempotente por `WeakSet`): desliga `ALT+48` (`setKeystroke(CKEDITOR.ALT + 48, false)`), `registrarLimpezaAutomaticaPro(editor)`, clique delegado `.checkboxSEI` → `alternarCaixaCk4` no corpo (religado no `contentDom`), `religarCssNoContentDom`, `registrarSaidaSigiloCK4Pro(editor)` se existir, e `on("focus")` → `aoFocarCk4`. `aoFocarCk4(c, editor)`: `marcarInstanciaAtual`, `ativarBarraDa` (se o corpo é editável ou não há `frmEditor`), os ganchos das Tasks 5 e 6 (`menuImagemCk4`, `ligarRedimensionar`, `ligarAtalhosCk4`, `ligarTeclasEscritaCk4`; até lá, nada), `insertFontIcon("head", docIframe)` e `instanceDitadoPro(editor)`, `atualizarEstados`. `ligarCorpoCk4(c, docIframe: Document, editor: Editor): void` (namespace próprio, sem duplicar): `mousedown` → `showLinkTips(alvo, doc)` se `alvo.href` contém `http` e `checkOpcao("editarlinks")`, `showReviewTips` se o alvo está num `span.reviewSeiPro` e `checkOpcao("revisaotexto")`, senão `hideLinkTips`+`hideReviewTips`; tira `data-cke-saved-src` das `<img>` dos corpos editáveis; `hideQuickTable`; `mouseup` → `applyCopyStyle`, `atualizarEstados`, `closeAlignText`; `blur` → esconder dicas, `hideQuickTable`, `removeCopyStyle`, `closeAlignText` (todos por `window[nome]` com guarda: são globais dos recursos TS).
  - `boot.ts`: `iniciarNucleo(c)` na ordem: `instalarCompat` → CSS → `montarBarra` → (CK4) `prepararInstanciaCk4` em cada instância + `ligarCorpoCk4` em cada iframe editável → `INICIALIZADORES_LEGADOS` → `insertFontIcon("head")` → (CK4) `repararBotaoSalvar` → dados do processo. `INICIALIZADORES_LEGADOS: readonly string[] = ["initContextMenuPro", "initFolhaEditorPro", "getDialogPageImageBackground", "initDialogUploadImgBase64", "getDialogSigilo", "getDialogReview", "getDialogDitado", "getDialogBatchImgQuality", "initDialogImageEditorPro", "reloadModalLink", "getStylesOnEditor", "checkLoadJqueryUI"]` (cada um por `window[nome]` com `try`, avisando no console com `[SEIPro] <nome> falhou:` como o `tryRun`; `getStylesOnEditor` sai desta lista na Task 6). `updateDialogDefinitionPro` **não** entra: ele chama `insertProtocoloOnBox`/`insertTextTotLink`, que só existem no monólito; os diálogos nativos de link do CK4 ficam sem o preenchimento automático no build `SPRO_NUCLEO=1` até a Task 9. `repararBotaoSalvar(c)`: o `repairSaveButtonBug` (CK4: se `.cke_button__save` está `cke_button_off`, liga `habilitaSalvar` em `saveSnapshot`/`key`/`afterCommandExec`/`tableResize` nas instâncias editáveis e pinta `readOnlyColor` nas somente leitura, depois `redimensionar()`; repete uma vez em 3 s). Dados do processo: se `!checkHostLimit()` e a URL tem `id_procedimento`, `getDadosIframeProcessoPro(id, "editor")`.

- [ ] **Step 1: Teste que falha** em `tests/nucleo/boot.ts` e em `checkbox-cap-letter.ts`:
  - `alternarCaixaCk4`: `<span class="checkboxSEI">☐ item</span>` vira `☑ item` com `checked` e o texto preservado; de volta; span sem caractere ganha `☑` no início; instância `readOnly` não muda; `saveSnapshot` disparado 2 vezes.
  - CK4: `prepararInstanciaCk4` duas vezes ⇒ um listener de `focus` (o falso conta), `setKeystroke` chamado com `ALT+48` e `false`; disparar `focus` faz `win.oEditor` apontar para a instância e tira `cke_button_disabled` da barra dela.
  - `ligarCorpoCk4` duas vezes e um `mousedown` num link `http` com `editarlinks` ligado ⇒ `showLinkTips` chamado **uma** vez; num texto comum ⇒ `hideLinkTips`; `mouseup` ⇒ `applyCopyStyle` chamado.
  - `iniciarNucleo` chama os nomes de `INICIALIZADORES_LEGADOS` na ordem (globais falsos registram a ordem); um que lança não impede os seguintes e gera um `console.warn` com `[SEIPro]`.
  - `getDadosIframeProcessoPro` chamado com `("123","editor")` quando a URL tem `id_procedimento=123`; não chamado sem o parâmetro nem com `checkHostLimit()` verdadeiro.
  - CK5: `iniciarNucleo` não chama nada de CK4 (`prepararInstanciaCk4` não roda: nenhum `setKeystroke`).
- [ ] **Step 2:** `npm run verificar` → FALHA.
- [ ] **Step 3: Implementar** como nas interfaces; tudo de CK4 cru fica em `ck4/instancias.ts` (o adaptador continua sendo a porta para os recursos).
- [ ] **Step 4:** verde.
- [ ] **Step 5: Ao vivo (build `SPRO_NUCLEO=1`), primeira passada completa da barra:** nos dois editores, a barra aparece uma vez; clicar (clique real) em **cada** botão abre o diálogo ou faz a ação do recurso; no SP o Cabeçalho tem a barra desativada e o Corpo ativa; caixa de seleção alterna no CK4; tema escuro (ligar `darkModePro`) sem "documento alterado"; console sem erro novo do SEI Pro. Registrar no ledger o que ainda falta (colar imagem, atalhos, campos, certidão: Tasks 5-9).
- [ ] **Step 6: Commit** `feat(editor): boot do nucleo TS, instancias CK4 e eventos do corpo`.

### Task 5: Imagens — colar, soltar, qualidade, redimensionar e menu

**Files:**
- Create: `editor/src/nucleo/imagens/colar.ts`, `editor/src/nucleo/imagens/soltar.ts`, `editor/src/nucleo/imagens/redimensionar.ts`, `editor/tests/nucleo/imagens.ts`
- Modify: `editor/src/util/imagem.ts` (+ `comprimirImagem`, `qualidadeConfigurada`), `editor/src/recursos/image-base64.ts`, `image-quality.ts`, `image-background.ts` (importar em vez de `w.qualityImages`/`w.qualidadeImagens`), `editor/src/recursos/image-editor.ts` (+ `menuImagemCk4`), `editor/src/recursos/context-menu.ts` (importar `menuImagemCk4`/`menuImagemCK5Pro` em vez de `w.editImgPro`), `editor/src/nucleo/ck4/instancias.ts`, `editor/src/nucleo/boot.ts`, testes dos quatro recursos

**Interfaces:**
- Produces:
  - `util/imagem.ts`: `qualidadeConfigurada(win: Window): number` (`configBasePro.qualidadeimagens` pela regra `checkConfigValue`; padrão 60; limitado a 0-100); `comprimirImagem(origem: HTMLImageElement, destino: HTMLImageElement, qualidade?: number, tipo = "image/jpeg"): void` (o `qualityImages` das linhas 2216-2254: uma codificação só, até o dobro da largura exibida sem passar da natural, fundo branco se não for PNG, mantém a original se a saída for maior, atualiza `data-cke-saved-src` se existir).
  - `imagens/colar.ts`: `type Colada = { substituir: string | false } | false`; `imagemColada(dt: { types: readonly string[]; getData(t: string): string }, temPastetools: boolean): Colada` (pura: a regra de `getImagemColadaPro`); `ligarColagemCk4(c: Contexto, editor: Editor): void` (uma vez por instância; `paste` no editável religado no `contentDom`; cancela a inserção nativa de arquivo de imagem com prioridade 0; lê o arquivo, comprime se `qualidade > 0`, insere `img.img-base64` em `setTimeout(10)` e remove a `<img>` externa com o mesmo `src`, agora ou no `afterPaste`); `ligarColagemCk5(c, editor)` (`clipboardInput` prioridade `high`: só quando `imagemColada` devolve `substituir` não vazio e há arquivo de imagem ⇒ `execute("uploadImage", {file: [primeiro]})`).
  - `imagens/soltar.ts`: `ligarSoltarCk4(c: Contexto, docIframe: Document, editor: Editor): void` (só com `checkOpcao("editarimagens")`; ignora arrasto interno do CK (`clipboard.dragData` com o mesmo id); `preventDefault` e insere no ponto solto via `getRangeAtDropPosition`).
  - `imagens/redimensionar.ts`: `ligarRedimensionar(c: Contexto, editor: Editor, docIframe: Document): void` (port de `initResizeImg` e `loadCSSResize`, `sei-functions-pro.js:11140-11231`, idempotente por instância).
  - `recursos/image-editor.ts`: `export function menuImagemCk4(editor: Editor): void` (o ramo CK4 de `editImgPro`, linhas 1314-1366: itens "Formatar Imagem" e "Editar Imagem", ícones `<base>icons/editor/formatarimagem.png` e `editarimagem.png`, duplo clique abre `base64imageDialog`; uma vez por instância).

- [ ] **Step 1: Teste que falha** em `tests/nucleo/imagens.ts`:
  - `imagemColada` (casos do comentário das linhas 2029-2035, um `checar` cada): só `Files` ⇒ `{substituir:false}`; `["Files","application/x-moz-file"]` ⇒ `{substituir:false}`; HTML com `<img src="https://x/a.png">` sozinha ⇒ `{substituir:"https://x/a.png"}`; `src="blob:..."` ⇒ substituir o blob; `<img>` + texto ⇒ `false`; `<table>` com `<img>` (Excel) ⇒ `false`; duas `<img>` ⇒ `false`; `src="file:..."` com `temPastetools=false` ⇒ `{substituir:false}` e com `true` ⇒ `false`.
  - `comprimirImagem` com `Image`/`canvas` falsos (linkedom não desenha: injetar `criarCanvas` e `criarImagem` como parâmetros opcionais): largura exibida 660 e natural 2400 ⇒ canvas 1320 de largura; natural menor que o dobro ⇒ fica a natural; saída maior que a original ⇒ `destino.src` não muda; com `data-cke-saved-src`, ele acompanha.
  - `qualidadeConfigurada`: sem opção ⇒ 60; `150` ⇒ 100; `-5` ⇒ 0.
  - CK4: `ligarColagemCk4` duas vezes ⇒ um listener de `paste`; evento nativo do CK com arquivo de imagem é cancelado; disparar `contentDom` religa no editável novo.
  - CK5: `clipboardInput` com HTML de uma `<img http>` + arquivo ⇒ `execute("uploadImage")` com um arquivo e `evt.stop()`; com HTML de tabela ⇒ nada.
  - Soltar CK4: arrasto interno (dragData com o mesmo id) ⇒ nada; arquivo de imagem de fora ⇒ `preventDefault` e uma inserção por imagem; `editarimagens` desligado ⇒ nenhum listener.
  - `menuImagemCk4` duas vezes ⇒ itens registrados uma vez (falso conta `addMenuItem`).
  - Os testes existentes de `image-base64`, `image-quality` e `image-background` continuam verdes depois de trocar `w.qualityImages`/`w.qualidadeImagens` pelas importações (ajustar só a injeção dos falsos).
- [ ] **Step 2:** `npm run verificar` → FALHA.
- [ ] **Step 3: Implementar.** Ligações: `aoFocarCk4` chama `menuImagemCk4` (com `editarimagens`) e `ligarRedimensionar` em cada instância editável (o legado fazia `loadResizeImg` em todas a cada foco); `boot.ts` liga colagem (CK4 por instância editável; CK5 na instância) e soltar (CK4, 1 s depois do boot, como o legado). `context-menu.ts` passa a importar `menuImagemCk4` e `menuImagemCK5Pro`.
- [ ] **Step 4:** verde.
- [ ] **Step 5: Ao vivo (`SPRO_NUCLEO=1`):** colar print (só arquivo), colar "Copiar imagem" de uma página web, colar trecho do Excel com imagem, arrastar arquivo de imagem de fora e mover imagem dentro do documento, nos dois editores; conferir em `getData` que há uma imagem `data:` e nenhuma `http`/`blob`, sem duplicata. Menu "Formatar/Editar Imagem" no botão direito sobre imagem (CK4) e redimensionar arrastando a alça.
- [ ] **Step 6: Commit** `feat(editor): colar, soltar, comprimir e redimensionar imagens no nucleo TS`.

### Task 6: Teclas — atalhos de estilo e escrita interativa no CK4

**Files:**
- Create: `editor/src/nucleo/teclas.ts`, `editor/tests/nucleo/teclas.ts`
- Modify: `editor/src/nucleo/ck4/instancias.ts`, `editor/src/nucleo/boot.ts` (tirar `getStylesOnEditor` de `INICIALIZADORES_LEGADOS`), `editor/src/recursos/escrita-interativa.ts` (exportar o objeto `SeiProEscritaInterativa` para importação)

**Interfaces:**
- Produces:
  - `estilosDoEditor(doc: Document): string[]` (port de `getStylesOnEditor`, `sei-functions-pro.js:1373`: lê o `<script>` inline com `stylesheetParser_validSelectors`, extrai os nomes entre parênteses, sem `before`, sem repetição; `[]` se não houver). Antes de implementar, `grep -rn stylesEditor dist/js editor/src`: se só o monólito e o `getStylesOnEditor` usam a chave, o núcleo guarda a lista em memória e **não** grava mais `setOptionsPro("stylesEditor")`; se outro lugar ler, manter a gravação.
  - `teclaDoAtalho(i: number): number | null` (`i <= 9` ⇒ `48+i`; `i < 36` ⇒ `55+i`; senão `null`).
  - `modificadores(combinacao: string, ck: {CTRL: number; ALT: number; SHIFT: number}): number` (`combinacaoteclas_1` ou vazio ⇒ CTRL+ALT+SHIFT; `_2` ⇒ CTRL+SHIFT; `_3` ⇒ CTRL+ALT; `_4` ⇒ ALT+SHIFT).
  - `rotuloCombinacao(combinacao: string, mac: boolean): string` (os textos das linhas 1290-1299, ex. `"CMD + OPTION + SHIFT"`).
  - `ligarAtalhosCk4(c: Contexto, editor: Editor, estilos: string[]): void` (com `checkOpcao("teclasatalho")`: `addCommand(estilo)` que põe a classe no `<p>` do início da seleção, `setKeystroke(modificadores + tecla, estilo)` para os 36 primeiros; uma vez por instância) e `dicasNoPainel(docPainel: Document, estilos: string[], combinacao: string, mac: boolean): void` (no clique em `a.cke_combo_button[href*="Estilos de Format"]`: CSS `seipro-styleeditor` uma vez e `<sup>` com a combinação antes de cada `li.cke_panel_listItem a[title="<estilo>"]`, por DOM API).
  - `ligarTeclasEscritaCk4(c: Contexto, editor: Editor): void` (o `setOnKeyEditor`/`onKeyEditorPro`: `on("key")` com função nomeada, uma vez por instância; `SeiProEscritaInterativa.ck4Tecla(editor, keyCode)` verdadeiro ⇒ `cancel()`+`stop()`; senão, 10 ms depois, `ck4AoDigitar(editor)`).

- [ ] **Step 1: Teste que falha:** `teclaDoAtalho(0)=48`, `(9)=57`, `(10)=65`, `(35)=90`, `(36)=null`; `modificadores` para as 4 combinações e vazio; `rotuloCombinacao("combinacaoteclas_2", true) === "CMD + SHIFT"` e `(…, false) === "CTRL + SHIFT"`; `estilosDoEditor` num documento com o `<script>` real do SEI SP (copiar um trecho para `tests/fixtures/stylesheet-parser.html`) devolve a lista esperada; CK4: `ligarAtalhosCk4` com 2 estilos registra 2 comandos e 2 `setKeystroke`, duas chamadas não duplicam, e `teclasatalho` desligado não registra nada; `ligarTeclasEscritaCk4` duas vezes ⇒ um listener; tecla consumida chama `cancel` e não chama `ck4AoDigitar`.
- [ ] **Step 2:** `npm run verificar` → FALHA.
- [ ] **Step 3: Implementar;** `aoFocarCk4` chama `ligarAtalhosCk4` e `ligarTeclasEscritaCk4`; `boot.ts` calcula `estilosDoEditor(document)` uma vez e liga `dicasNoPainel` (delegação no `document`).
- [ ] **Step 4:** verde.
- [ ] **Step 5: Ao vivo (SP, CK4):** atalho do 1º estilo aplica a classe no parágrafo; o painel "Estilos de Formatação" mostra as combinações; `#` e `@` abrem a escrita interativa e as setas/Enter navegam sem mexer no texto.
- [ ] **Step 6: Commit** `feat(editor): atalhos de estilo e teclas da escrita interativa no nucleo TS`.

### Task 7: Campos dinâmicos e dados do processo

**Files:**
- Create: `editor/src/nucleo/campos-dinamicos.ts`, `editor/tests/nucleo/campos-dinamicos.ts`, `editor/tests/fixtures/dados-processo.json` (um `dadosProcessoPro` real anonimizado)
- Modify: `editor/src/recursos/dados-processo.ts`, `escrita-interativa.ts`, `citacao.ts`, `importar-doc.ts` (importar do núcleo em vez de `w.arrayDadosEditor`/`w.replaceDadosEditor`/`w.htmlLinksProtocoloEditorPro`/`w.setParamEditor`/`w.iframeEditor`) e os testes deles

**Interfaces:**
- Consumes: `window.dadosProcessoPro`, tipado como `export interface DadosProcesso { propProcesso: PropProcesso; listDocumentos?: unknown[]; listDocumentosAssinados?: unknown[]; listAtribuicaoProcesso?: Array<{ name: string }> }` em `campos-dinamicos.ts`, com `PropProcesso` listando só os campos que o legado lê (`txtProtocoloExibir`, `hdnProtocoloFormatado`, `txtDtaGeracaoExibir`, `hdnDtaGeracao`, `hdnIdProcedimento`, `hdnNomeTipoProcedimento`, `txtDescricao`, `rdoNivelAcesso`, `selInteressadosProcedimento`, `selAssuntos_select`, `txaObservacoes`, `txaTagsObservacoes`), `window.siglaUnidadeAtual`, `window.getHashTagsPro` (genérico, D6), `util/data-por-extenso.ts`, `util/html.ts` (escape), `util/qr.ts`.
- Produces:
  - `textoDosCampos(paragrafos: Element[]): string` (o `textoCamposDinamicosPro`: ignora `p.sigiloSEI_sigilo_mark`, `<style>` e `<script>`; ` ` vira espaço).
  - `substituirPrimeira(html: string, regex: RegExp, substituto: () => string): string` (fora de `<style>`/`<script>`; regex não global).
  - `converterLinksProtocoloCk5(raiz: ParentNode): void` e `htmlLinksProtocolo(html: string, versao: 4 | 5): string` (no CK5 `a.ancoraSei[id^=lnkSei]` vira `a.ancora_sei` e sai do `span[data-cke-linksei]`; no CK4 devolve igual).
  - `listaDadosEditor(d: DadosProcesso, hoje: Date): Array<[string, string]>` (o `arrayDadosEditor`, mesma ordem e rótulos, primeiro item `["",""]`; textos do SEI escapados; datas por extenso em pt-BR como o `moment().format("LL")`).
  - `camposDoProcesso(tags: string[], d: DadosProcesso, unidade: string, hoje: Date): Record<string, string>`, `somaDeTag(tag: string, d: DadosProcesso, hoje: Date): string`, `qrDoProcesso(d: DadosProcesso, win: Window): string` (ports de `camposDinamicosProcesso`, `sumTagValue`, `getQRProcesso`, `sei-functions-pro.js:14249-14388`; `jmespath.search` vira `find` em TS).
  - `substituirCampos(c: Contexto, editor: Editor): { substituidos: number; naoSubstituidos: number }` (o `replaceDadosEditor` sem o HTML do resultado: CK5 por `transformBodyHtml` + volta da seleção ao caminho anterior; CK4 por parágrafo; campos personalizados de outra unidade primeiro, da unidade atual por cima; `#campo` sem valor vira `span.hashField` e conta em `naoSubstituidos`). A mensagem de resultado (textos literais das linhas 1793-1796) passa a ser montada por DOM em `recursos/dados-processo.ts`, no `#tabReplaceTag_result`.

- [ ] **Step 1: Congelar o legado.** Rodar em Node (acorn + avaliação, com `moment` de `dist/js/lib/moment.min.js`, data fixa `2026-12-06`, `siglaUnidadeAtual="SEPRO"`) as funções puras do legado (`textoCamposDinamicosPro` com DOM do linkedom, `substituirCampoDinamicoPro`, `arrayDadosEditor`, `camposDinamicosProcesso`, `sumTagValue` sem o QR) com `tests/fixtures/dados-processo.json` e gravar as saídas em `tests/legado-campos.json`.
- [ ] **Step 2: Teste que falha:** cada função nova reproduz `tests/legado-campos.json`; `textoDosCampos` não conta `#e4e4e4` dentro de `<style>` de um `<p>` nem o rodapé `#_contem_2_marcas_sigilo`; `substituirPrimeira` troca só a 1ª ocorrência fora de `<style>`; nos dois editores, `substituirCampos` num corpo com `#processo`, `#hoje` e `#inexistente` devolve `{substituidos:2, naoSubstituidos:1}`, o HTML final tem o número do processo no formato da versão (CK5 `a.ancora_sei`, CK4 `span[data-cke-linksei] > a.ancoraSei`) e um passo de desfazer; texto do SEI com `<b>` aparece escapado; seção somente leitura recusa e avisa.
- [ ] **Step 3:** `npm run verificar` → FALHA.
- [ ] **Step 4: Implementar** e trocar os quatro recursos para importar; remover deles os campos `w.arrayDadosEditor`, `w.replaceDadosEditor`, `w.htmlLinksProtocoloEditorPro`, `w.setParamEditor` e `w.iframeEditor` (no `importar-doc`, a chamada `loadGoogleDocs(url, iframeEditor, modo)` do CK4 passa o documento do corpo vindo de `c.adaptador.getBodyContainer(ed)?.ownerDocument`).
- [ ] **Step 5:** verde; `grep -nE "w\.(arrayDadosEditor|replaceDadosEditor|htmlLinksProtocoloEditorPro|setParamEditor|iframeEditor)" src` vazio.
- [ ] **Step 6: Ao vivo:** diálogo "Dados do processo" nos dois editores: lista completa, inserir um dado, aba Substituir com `#processo #hoje #interessados #semvalor` (contagem certa, link do processo clicável no CK5), escrita interativa `#` lista os dados.
- [ ] **Step 7: Commit** `feat(editor): campos dinamicos e dados do processo no nucleo TS`.

### Task 8: Certidão e documento automático

**Files:**
- Create: `editor/src/nucleo/automaticos.ts`, `editor/tests/nucleo/automaticos.ts`
- Modify: `editor/src/nucleo/boot.ts`, `editor/src/nucleo/barra/montar.ts` (usa `adicionarBotaoTarja`)

**Interfaces:**
- Consumes: `actionsMarkSigilo` (global do recurso `sigilo`), `window.enableButtonSavePro` (D6), `adicionarBotaoTarja`, `prepararInstanciaCk4`.
- Produces:
  - `modeloCertidao(nomeDocumento: string, conteudoHtml: string): string` (o HTML literal das linhas 1487-1517, com `nomeDocumento` **escapado** e `conteudoHtml` como HTML).
  - `alvoAutomaticoCk4(c: Contexto): { editor: Editor; doc: Document } | null` (o `getEditorAutomaticoPro`: SEI 3 pelo `title` "…, txaEditor_N"; SEI 4.1 a seção editável cujo título contém "corpo", senão a primeira editável).
  - `submeter(c: Contexto, editor: Editor): void` (o `submitEditorPro`: CK5 clica no 1º de `.cke_button__save, button[data-cke-tooltip-text*="Salvar"], button[aria-label*="Salvar"], #divInfraBarraComandosSuperior button`; CK4 `editor.element.$.form.submit()`).
  - `executarAutomaticos(c: Contexto, url: string, sessao: Pick<Storage, "getItem" | "removeItem">): "certidao" | "automatico" | null` (lê `acao_pro` do hash da URL e as chaves `dadosDocCertidao`/`nomeDocCertidao` ou `dadosDocAutomatico`/`nomeDocAutomatico` pelo formato do `sessionStorageRestorePro`; CK4: prepara instâncias, põe a tarja, reescreve o corpo do alvo num passo de desfazer, aplica `actionsMarkSigilo(undefined,'apply',false,false,editor)`, habilita o salvar e submete (automático: 1,5 s depois); CK5: `transformBodyHtml` fora de `withEdit`, depois tarja, salvar e submissão (certidão: no próximo tique; automático: 1,5 s); limpa as chaves só depois de aplicar).
  Antes de implementar, ler `sessionStorageRestorePro`/`sessionStorageRemovePro` (`sei-functions-pro.js:8179-8195`) para usar o mesmo formato de chave.

- [ ] **Step 1: Teste que falha:** `modeloCertidao('<b>Ofício & "x"</b>', '<p>c</p>')` contém `Início do(a) &lt;b&gt;Ofício &amp; &quot;x&quot;&lt;/b&gt;` e `<p>c</p>` sem escape, e o resto é idêntico ao legado (congelar a string do legado com nome `NOME` e conteúdo `CONTEUDO` em `tests/legado-certidao.json`); `alvoAutomaticoCk4` com seções Cabeçalho (RO), Processo e Interessado, Corpo do Texto ⇒ Corpo; sem "corpo" ⇒ primeira editável; nenhuma editável ⇒ `null`. Nos dois editores: URL `…#&acao_pro=set_certidao` com as duas chaves ⇒ corpo trocado pelo modelo, `actionsMarkSigilo` e `submeter` chamados uma vez, chaves removidas; sem as chaves ⇒ `null`, nada chamado; CK4 sem alvo ⇒ nada submetido e chaves mantidas; URL sem `acao_pro` ⇒ `null`; chamar duas vezes seguidas ⇒ a segunda devolve `null` (chaves já removidas), sem segunda submissão.
- [ ] **Step 2:** `npm run verificar` → FALHA.
- [ ] **Step 3: Implementar;** `boot.ts` chama `executarAutomaticos(c, location.href, sessionStorage)` na posição do antigo `setDocCertidao`/`setDocAutomatico` (depois dos inicializadores legados).
- [ ] **Step 4:** verde.
- [ ] **Step 5: Ao vivo (SP, documento de teste novo):** "Gerar certidão" a partir de um documento com marca de sigilo e "Criar documento comparado" (comparador) abrem o editor, aplicam o conteúdo com a tarja e salvam; no CK5 o mesmo (se o autor liberar a ANTAQ, ou no `sei5-local`).
- [ ] **Step 6: Commit** `feat(editor): certidao e documento automatico no nucleo TS`.

### Task 9: Diálogos nativos de link do CK4 e fim das dependências do monólito

**Files:**
- Create: `editor/src/nucleo/dialogos-ck4.ts`, `editor/tests/nucleo/dialogos-ck4.ts`, `editor/tests/verificar-sem-monolito.ts`
- Modify: `editor/src/recursos/sigilo.ts`, `context-menu.ts` (+ `menuPlataformAI` próprio), `legis.ts` (tirar `setChosenInCke`), `ditado.ts`, `processo-publico.ts`, `image-background.ts` (tirar `w.setParamEditor`), `editor/src/adaptador/ck4.ts` (manter a preferência por `win.oEditor` só se o teste da Task 1 de estado exigir; documentar), `editor/src/nucleo/boot.ts`, `editor/tests/verificar.ts`

**Interfaces:**
- Produces:
  - `ligarDialogosNativosCk4(c: Contexto): void` (uma vez: `CKEDITOR.on("dialogDefinition")`): `linkseiDialog.onShow` ⇒ `#idEditor` = nome do editor do diálogo, `protocoloDaSelecao` e atalho "converter todos" no rodapé (port de `montarAtalhoLoteNoDialogoPro`, chamando `converterNumerosSeiEmLotePro` do recurso `link-sei-lote`); `simpleLinkDialog.onShow` ⇒ `textoParaLink`; `simpleLinkDialog.onOk` ⇒ o `onOk` das linhas 12491-12508 de `sei-functions-pro.js` (cria `<a href>` com `target` e estilo b/u/i, insere, e 1 s depois religa o soltar de imagens).
  - `interface DialogoCk4 { getContentElement(aba: string, id: string): { setValue(v: string): void } | null; getButton(id: string): { domId: string } | null; hide(): void; getParentEditor(): Editor }` (só o que o código usa do `CKEDITOR.dialog`).
  - `protocoloDaSelecao(c: Contexto, editor: Editor, dialogo: DialogoCk4): void` (o `insertProtocoloOnBox`: texto selecionado vai para `general/protocolo` e clica OK, 100 ms depois) e `textoParaLink(c, editor, dialogo): void` (o `insertTextTotLink`: seleção que é URL http(s) válida ⇒ fecha o diálogo e insere `<a href target=_blank>` com o texto **escapado**; senão preenche `general/contents`).
  - `recursos/context-menu.ts`: `menuPlataformAI` vira função interna (item "Inteligência artificial", ícone `<base>icons/editor/ferramentasia.png`, só com seleção via `adaptador.temSelecao`, posta `{__seiProAgente:"abrir"}`); `hasSelection` ⇒ `adaptador.temSelecao`.
  - `tests/verificar-sem-monolito.ts`: lista (`NOMES_DO_MONOLITO`, extraída por `acorn` das declarações de topo de `dist/js/sei-pro-editor.js` enquanto ele existir, e congelada em `tests/legado-nomes-monolito.json`) e falha se algum arquivo de `editor/src` ler `w.<nome>`, `win.<nome>` ou `window.<nome>` de um desses nomes, exceto os que o próprio núcleo define como compat (D4: `oEditor`, `idEditor`).

- [ ] **Step 1: Teste que falha:** `textoParaLink` com seleção `https://a.b/c?x=1&y=<2>` ⇒ insere `<a href="https://a.b/c?x=1&amp;y=%3C2%3E" target="_blank">` com o texto escapado (ou recusa a URL inválida e preenche o campo, conforme `util/url.ts`); com seleção comum ⇒ `setValue` no campo `contents`; `protocoloDaSelecao` com seleção ⇒ `setValue` em `protocolo` e clique no OK; seleção vazia ⇒ nada; `ligarDialogosNativosCk4` duas vezes ⇒ um listener; `verificar-sem-monolito` falha hoje (há `w.hasSelection`, `w.menuPlataformAI`, `w.setParamEditor`...).
- [ ] **Step 2:** `npm run verificar` → FALHA.
- [ ] **Step 3: Implementar** e limpar os recursos até `verificar-sem-monolito` passar. `setParamEditor` some dos recursos (o adaptador já resolve a instância pelo botão: `getInstance(this_)`).
- [ ] **Step 4:** verde.
- [ ] **Step 5: Ao vivo (SP):** selecionar um número SEI e abrir o diálogo nativo "Inserir link para processo ou documento" (preenche e confirma sozinho); selecionar uma URL e abrir o diálogo de link simples (vira link); atalho "converter todos" no rodapé; botão direito com seleção mostra "Inteligência artificial" (com `ferramentasia`).
- [ ] **Step 6: Commit** `feat(editor): dialogos nativos de link do CK4 e recursos sem globais do monolito`.

### Task 10: Virada — o núcleo TS passa a ser o padrão

**Files:**
- Modify: `editor/build.mjs` (fixar `__SPRO_NUCLEO__` em `true`, remover `SPRO_NUCLEO`), `editor/src/nucleo/interruptor.ts`, `editor/README.md`, `editor/vivo/suite.cjs` (cenários do núcleo)

- [ ] **Step 1: Suíte ao vivo do núcleo** em `vivo/suite.cjs` (por ambiente e tema, como a suíte dos recursos): barra presente uma vez; clique real em cada botão do `CATALOGO` abre diálogo ou age (lista de esperados por classe); colar imagem; atalho de estilo (CK4); campos dinâmicos; caixa de seleção (CK4); tema escuro sem documento alterado; console sem `[SEIPro] … falhou` nem `ReferenceError`.
- [ ] **Step 2:** `npm run build` (agora com `nucleo` sempre) e rodar a suíte no SP (CK4), na ANTAQ (CK5, com o autor) e no `sei3-local` (CK4 do SEI 3, `#cke_txaConteudo` num texto padrão). Esperado: tudo verde; qualquer falha volta para a tarefa dona.
- [ ] **Step 3:** Teste em `verificar-cedencia.ts`: `IDS_RECURSOS` contém `nucleo` no build padrão.
- [ ] **Step 4: Commit** `feat(editor): nucleo TS assume o editor (monolito deixa de carregar)`.

### Task 11: Aposentar o monólito e o adapter legado

**Files:**
- Delete: `dist/js/sei-pro-editor.js`, `dist/js/sei-pro-editor-adapter.js`
- Modify: `dist/js/init.js` (tirar o ramo legado da carga), `dist/manifest.json` (tirar `js/sei-pro-editor-adapter.js` e `js/sei-pro-editor.js` de `web_accessible_resources`; `js/modules/editor/*.js` fica por causa do `tabela-colunas`), `dist/js/sei-functions-pro.js` (apagar as funções de D6 portadas), `tabela-colunas/src/main.ts` (só o comentário que cita o adapter legado e o `MODULES`), `editor/tests/verificar-contrato.ts` e `verificar-legado.ts` (deixam de ler o monólito: usam os JSON congelados), `editor/README.md`, `dist/js/modules/editor/README.md`, `docs/mapa-do-legado.md` (2.1 e seção 4), `processo/README.md` ("O que sobra no legado": o editor lê `dadosProcessoPro` pelo núcleo TS), `docs/superpowers/specs/2026-11-20-editor-ts-design.md` (status)

- [ ] **Step 1: Prova antes de apagar** (seção 9 do desenho), para os dois arquivos e para cada função de D6: busca dos nomes de topo em `dist/js`, `dist/html` e `*/src` (código vivo, separado de comentário pelo `acorn` de `tests/contrato.ts`), incluindo strings `data-spro-click`/`parent.xxx`. Esperado: nenhum chamador fora dos próprios arquivos e do núcleo TS. Se aparecer um, ele vai para o núcleo antes de apagar.
- [ ] **Step 2: Apagar e ajustar** os arquivos listados (edições em `dist/js` ASCII ou por script Python).
- [ ] **Step 3: Verificações:** `node tools/check-dom-injection.mjs` (tirar os dois arquivos da lista local dele, que é ignorada pelo git), `node tools/escape-nonascii.mjs --check`, `node tools/conferir-modos.mjs dist/js/init.js HEAD`, `cd editor && npm run tipos && npm run verificar && npm run checar && npm run build`, `cd tabela-colunas && npm run build` (o bundle não muda além do comentário), e `python3 -c "import json;json.load(open('dist/manifest.json'))"`.
- [ ] **Step 4: Ao vivo, de novo a suíte da Task 10** nos três ambientes, com a extensão reinstalada a partir de `dist/`. Conferir também uma página fora do editor (Controle de Processos e árvore) sem erro novo no console.
- [ ] **Step 5: Commit** `chore(editor): aposenta o monolito e o adapter legado do editor`.

---

## Depois deste plano (fora do escopo)

- Itens pequenos do mapa (Prescrições, Legística, ZIP): decisão do autor de fazê-los depois de fechar o editor.
- Cadeia do iframe oculto (`dadosProcessoPro`): o editor continua lendo os dados que ele carrega.
- Atalhos de estilo no CK5 e salvamento automático: decisões de produto.
- Manifests de marca e receitas de empacotamento (`tools/gerar-pacote-firefox.mjs`, receita do Chrome oficial): conferir no próximo release que levam `js/init_editor.js` e `js/editor/pagina.js` e não esperam mais os dois arquivos apagados.
