# Fim do legado, plano 1: mortos e segurança

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** apagar o que está morto no legado escrito à mão e fechar as duas falhas de segurança (opção por URL e chaves de API no `localStorage` do SEI), sem portar nada.

**Architecture:** só remoções em `dist/js`, `dist/manifest.json` e nos testes do módulo. Cada remoção é conferida pelo grafo de chamadas antes e depois.

**Tech Stack:** JavaScript legado (jQuery), TypeScript nos testes (`tsx`), Manifest V3.

**Spec:** `docs/superpowers/specs/2026-12-22-fim-do-legado-design.md` (anexo `…-inventario.md`).

## Global Constraints

- Nenhuma requisição nova ao SEI; nunca montar link do SEI à mão.
- `dist/js` escrito à mão: acento só como `\uXXXX`. Conferir que as linhas `+` do diff não têm byte > 127.
- Não apagar dado guardado pela extensão (`chrome.storage`): perfis OpenAI/Gemini das Opções ficam (D5).
- `css/sei-slim.css` continua sendo injetado nos mesmos quadros de hoje.
- O Módulo SEI Pro continua passando: `cd modulo-sei && npm run verificar`.
- Worktree própria; commit por tarefa, só dos arquivos da tarefa; sem push.
- Antes de apagar uma declaração, confirmar o chamador com grep em `dist/js` e `*/src`; se houver chamador vivo não previsto, **não apagar** e relatar.

## Review Focus

- Quadro aberto em aba nova sem `sessionStorage.new_extension` (era o `init_db.js` que também gravava): `URL_SPRO` definido e sem erro no console.
- Chave já gravada em `configBasePro_openai`/`gemini`: some no primeiro carregamento, mesmo sem perfil cadastrado nas Opções.
- Cores de marcador e formulários `.seiProForm` dentro dos iframes continuam estilizados.
- SEI 3 (jQuery injetado): menu, Assinar e modais continuam funcionando.
- `seiSlim_editor` (editor) continua estilizando a barra; só o `seiSlim` morre.

## Preparação

```bash
cd "/Users/phs/Develop/Git/Lab2Code/SEI Pro/sei-pro"
git worktree add ../sei-pro-legado-1 -b feat/fim-legado-1
cp -R tools ../sei-pro-legado-1/          # tools/ é ignorado pelo git
for p in modulo-sei processo editor; do ln -s "$PWD/$p/node_modules" ../sei-pro-legado-1/$p/node_modules; done
```

Linha de base: rodar `cd modulo-sei && npm run verificar`, `cd processo && npm run verificar`, `cd editor && npm run verificar` e anotar o que já falha.

---

### Task 1: apagar `init_db.js` (opção por URL, D1)

**Files:**
- Delete: `dist/js/init_db.js`
- Modify: `dist/manifest.json` (o bloco que o carrega fica **só com** `"css": ["css/sei-slim.css"]`, mesmos `matches`/`exclude_matches`/`all_frames`; sai também qualquer menção em `web_accessible_resources`)
- Modify: `modulo-sei/tests/verificar-legados.ts` (e `modulo-sei/build.mjs`/`src` se não aceitarem bloco só de CSS)
- Modify: `tools/gerar-pacote-firefox.mjs`, `tools/fora-do-escopo.json`, `tools/check-dom-injection.mjs` se citarem o arquivo (na worktree e, ao integrar, no clone principal)

- [ ] **Step 1: teste que falha.** Em `verificar-legados.ts`: tirar `init_db.js` de `ARQUIVOS`, `CENARIOS`, `PEDIDOS_EXTENSAO` e do cenário 7; acrescentar:
  - `assert.ok(!existsSync(dist/js/init_db.js))`;
  - nenhum `.js` de `dist/js` (fora `lib/`) contém `'set_option'` nem `'set_database'`;
  - o manifest tem um bloco com `css` contendo `css/sei-slim.css` e sem `js`.
- [ ] **Step 2:** `cd modulo-sei && npm run verificar` → FALHA na primeira asserção nova.
- [ ] **Step 3:** apagar o arquivo, editar o manifest e o que mais citar `init_db` (`grep -rn init_db --exclude-dir=node_modules --exclude-dir=release --exclude-dir=docs .`).
- [ ] **Step 4:** `npm run verificar` → passa (salvo o que já falhava na linha de base).
- [ ] **Step 5:** commit `fix(seguranca): extensao deixa de aceitar opcao e base pela URL (apaga init_db.js)`.

### Task 2: parar de copiar chaves de API para o `localStorage` do SEI

**Files:**
- Modify: `dist/js/init.js` (`loadScriptDataBasePro`, `removeLocalStoragePlataformAI`, `loadDataBaseApiPlataformAIPro`)
- Test: `modulo-sei/tests/verificar-legados.ts`

**Interfaces:** Produces: nada novo. `loadScriptDataBasePro(dataValues)` sempre chama `localStorageRemovePro('configBasePro_openai')` e `('configBasePro_gemini')`; `loadDataBaseApiPlataformAIPro` e `removeLocalStoragePlataformAI` deixam de existir. O ramo das Atividades não muda.

- [ ] **Step 1:** `grep -rn "configBasePro_openai\|configBasePro_gemini\|configBasePro_'+\|configBaseSelectedPro_openai\|configBaseSelectedPro_gemini" dist/js */src` e confirmar que só o `init.js` usa. Se houver leitor, parar e relatar.
- [ ] **Step 2: teste que falha:** extrair `loadScriptDataBasePro` (há `extrairFuncao`) e executá-la num contexto `vm` com `localStorageRemovePro` espionado, `checkConfigValue: () => true`, um `jmespath` real (`dist/js/lib/jmespath.min.js`) e um perfil `{baseTipo:'openai', conexaoTipo:'api', KEY_USER:'sk-x', URL_API:'u'}`; asserir que `localStorage.setItem` nunca recebe chave com `openai`/`gemini` e que as duas remoções ocorrem, inclusive com `dataValues = []`.
- [ ] **Step 3:** rodar → FALHA. **Step 4:** implementar. **Step 5:** rodar → passa. Commit `fix(seguranca): chaves OpenAI/Gemini nao vao mais para o localStorage do SEI`.

### Task 3: menu "Personalizar" antigo e a coleta de links da árvore que só o alimentava

**Files:**
- Modify: `dist/js/sei-functions-pro.js`: apagar `iconsFlashMenu`, `iconsFlashDocMenu`, `iconsFlashDocArvore`, `iconsFlashPanelArvore`, `configFlashMenuTrPro`, `abrirPersonalizarMenuNovoPro`, `configFlashMenuPro`, `changeFlashMenuGeneralPro`, `changeFlashMenuPro`, `centralizeDialogBox`, `randomString`, `argsPro`, `linksArvore`, `getLinksInText`
- Modify: `dist/js/sei-pro-arvore.js`: ramo `personalizar` da ponte; `getLinksArvore`, `getLinksPage`, `getLinksInText`, `guardarLinksPastaArvorePro`, `loadSelectedItensPanelArvorePro` e os globais `arrayLinksArvore*`, `arrayLinksPastasArvore`, `arrayIconsView`, `arrayLinksPage`, `selectedItensPanelArvore`, **mantendo** em `initSeiProArvore`/`initLoadPastaArvorePro` a marca de sigiloso, o "(URGENTE)", a largura, o redimensionar e a reexecução ao abrir pasta
- Modify: `processo/src/pagina/menuDoc/ligar.ts` e `acoes.ts`: `personalizar` passa a ser dependência obrigatória e `"personalizar"` sai do tipo de `legado(...)`
- Modify: `processo/README.md`

- [ ] **Step 1:** para cada nome das listas, `node tools/referencias-legado.mjs sei-functions-pro.js:NOME …` e anotar os chamadores; todo chamador deve estar nas listas acima. `loadResizeIframeArvoreNewSEI` **não** entra.
- [ ] **Step 2: teste que falha:** em `processo/tests/verificar-personalizar.ts`, asserir que o código de `ligar.ts` não contém `legado("personalizar")`.
- [ ] **Step 3:** apagar e ajustar; `cd processo && npm run build`.
- [ ] **Step 4:** `npm run verificar` em `processo` e `modulo-sei`; `referencias-legado` sem declarados nem chamadores; `node -e` com `new Function` (ou acorn) confirma que os dois arquivos parseiam.
- [ ] **Step 5:** commit `refactor(legado): apaga o menu Personalizar antigo e a coleta de links que so ele usava`.

### Task 4: ramos do estilo antigo (`seiSlim`)

**Files:**
- Modify: `dist/js/sei-functions-pro.js`: apagar `loadStyleDesign` (e a chamada guardada em `scriptVisualizacaoPro`), o bloco de topo `movemouse`/`else if … loadResizeIframeArvoreNewSEI()`, `setInfraImg` (e o `waitLoadPro` que o chama), o CSS `.seiSlim` injetado em `setSizeIframePro` (a chamada a `setSizeIframeClassicoPro` passa a depender só do que sobrar)
- Modify: `dist/js/init.js`, `init_all.js`, `init_arvore.js`: apagar `loadStyleDesign`, suas chamadas e o `seiSlim ||`/`@font-face` que só o estilo antigo usava. **Manter** tudo que testa `seiSlim_editor` e a função `loadResizeIframeArvoreNewSEI`.
- Modify: `modulo-sei/tests/verificar-legados.ts` (cenários `{ seiSlim: "1" }` e os pedidos esperados)

- [ ] **Step 1: teste que falha** em `verificar-legados.ts`: nenhum dos quatro arquivos contém `getItem('seiSlim')` (a forma exata, sem `_editor`).
- [ ] **Step 2:** rodar → FALHA. **Step 3:** apagar. **Step 4:** `npm run verificar` passa; `referencias-legado` limpo para `loadStyleDesign` e `setInfraImg`. **Step 5:** commit `refactor(legado): apaga os ramos do estilo antigo (seiSlim nunca e gravado)`.

### Task 5: globais sem leitor e restos

**Files:**
- Modify: `dist/js/sei-functions-pro.js`: apagar `infra_unidade_atual`, `idUnidade`, `divInformacao`, `ancoraArvoreDownload`, `infraBarraComandos`, `divComandos`, `html_initContentPro` (e o `append`), `getLoginSEIPro`, `userSEI`, `configBoxPro`, `iframeBoxPro`, `editorBoxPro` (com os ramos de `resetDialogBoxPro`), os plugins `wrapInTag`, `insertAtCaret`, `moveTo`, `replaceTag` de `fnJqueryPro` (ficam as classes `newSEI`/`isSEI_5` e `initModalNewSEISigiloso`), `String.prototype.repeat` do topo, `loadStylePro`, `getDocumentosActions`, o bloco comentado `getLinksArvorePasta`
- Modify: `dist/css/sei-pro.css` (regras `#sheetsCompleteEtapaForm`)

Ficam, de propósito: `lnkInfraUnidade` (usado por `siglaUnidadeAtual`), `_P`, `dadosProcessoPro`, `_infraTooltipMostrar`.

- [ ] **Step 1:** `referencias-legado` para cada nome **antes**; conferir também `*/src` (`grep -rn "window\.NOME\|w\.NOME"`). Chamador vivo → não apagar e relatar.
- [ ] **Step 2:** apagar; acorn parseia; `referencias-legado` limpo.
- [ ] **Step 3:** `npm run verificar` em `modulo-sei`, `editor` e `processo`.
- [ ] **Step 4:** commit `refactor(legado): apaga globais, plugins jQuery e restos sem leitor`.

### Task 6: tirar o `ckeditor.js` do pacote

**Files:** Delete `dist/js/lib/ckeditor/`; modify `dist/manifest.json` (WAR), `docs/bibliotecas-terceiros.md`, `tools/gerar-pacote-firefox.mjs` e `tools/conferir-bibliotecas/*` se citarem.

- [ ] **Step 1:** `grep -rn "lib/ckeditor" --exclude-dir=node_modules --exclude-dir=release .` → só manifest, documentação e ferramentas.
- [ ] **Step 2:** apagar e ajustar; `node tools/patch-manifests.mjs --check`; `cd modulo-sei && npm run verificar && npm run build`.
- [ ] **Step 3:** commit `chore: remove o ckeditor.js sem consumidor`.

### Task 7: validação ao vivo e integração (feita pelo agente principal)

- [ ] SEI 5 (`:8800`) e SEI 3 (`:8310`) locais, SEI 6 (`:8850`) e SP treinamento: Controle, processo com pasta, documento, editor, login com "autopreencher senha" ligado. Conferir console sem erro novo, `sessionStorage.new_extension`, chaves `configBasePro_openai/gemini` ausentes, "(URGENTE)" e largura da árvore, contagem de requisições igual à master.
- [ ] Firefox: gerar o pacote e carregar pelo `geckodriver`; o que não automatizar fica registrado como não testado.
- [ ] Acrescentar ao `docs/mapa-do-legado.md` a linha do plano 1 (linhas antes/depois por `wc -l`).
- [ ] `git log --oneline origin/master..master` e `git status` no clone principal; integrar por merge; levar as mudanças de `tools/` para o clone principal; sem push.
