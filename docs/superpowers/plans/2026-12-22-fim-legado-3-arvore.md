# Fim do legado, plano 3: a árvore vai para `processo/`

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** apagar `sei-pro-arvore.js`, `init_arvore.js` e o grupo da árvore em `sei-functions-pro.js`, com os comportamentos vivos portados para `processo/`, sem jQuery nem jQuery UI.

**Architecture:** `processo/` já tem content script no quadro da árvore (`init_processo_arvore.js`). Os quatro comportamentos entram nos pacotes de `processo/`; o redimensionamento age no documento do topo (mesma origem). O bloco do manifest do `init_arvore.js` fica só com o CSS.

**Tech Stack:** TypeScript, esbuild, tsx, linkedom.

**Spec:** `docs/superpowers/specs/2026-12-22-fim-do-legado-design.md`

## Global Constraints

- Comportamento atual preservado; a fonte é o legado. Mesmas chaves (`sessionStorage.processo_sigiloso_<id_procedimento>`, `localStorage.optionsPro.iframeSizeSlimPro`, com o mesmo formato de `sessionStorageStorePro`/`setOptionsPro`), mesmas classes (`urgentePro`), mesmo texto ("Duplo clique para redimensionar pela largura total da árvore"), mesma opção `resizearvore`.
- Nenhuma requisição nova ao SEI; nunca montar link do SEI; sem `innerHTML` com dado do SEI.
- `processo/build.mjs` reprova bundles com os endereços que gravam "Processo recebido" e bytes não ASCII: continua valendo.
- Cessão ao módulo como as demais entradas de `processo/`.
- `cd processo && npm run build`, `cd modulo-sei && npm run verificar && npm run build`, `cd editor && npm run verificar` passam.
- Worktree própria; um commit por tarefa; sem push.

## Review Focus

- A fonte Font Awesome 5 Pro no quadro da árvore (era o `init_arvore.js` que injetava): os ícones do SEI Pro na árvore continuam aparecendo.
- Recarregar o quadro da árvore (atualizar árvore, trocar de processo) não duplica a alça de redimensionar nem a deixa morta.
- "Ver árvore" estreita com `resizearvore` ligada: não entra em laço.
- Pasta aberta depois: o documento "(URGENTE)" dentro dela recebe o destaque (hoje não recebe no SEI 4+).
- SEI 3/4.0 (dois iframes com largura em px) e SEI 4.1+ (`#divIframeArvore`).

## Preparação

```bash
cd "/Users/phs/Develop/Git/Lab2Code/SEI Pro/sei-pro"
git worktree add ../sei-pro-legado-3 -b feat/fim-legado-3
cp -R tools ../sei-pro-legado-3/
for d in */node_modules; do ln -s "$PWD/$d" "../sei-pro-legado-3/$d"; done
```

---

### Task 1: marca de sigiloso, "(URGENTE)", ponte das ações em lote e fonte dos ícones

**Files:**
- Create: `processo/src/pagina/decoracao/sigiloso.ts`, `urgente.ts` (ou juntar ao módulo de decoração existente, seguindo o padrão do diretório)
- Modify: `processo/src/pagina/main.ts`, `processo/src/pagina/menuDoc/{servicos,acoes,ligar}.ts`
- Test: `processo/tests/verificar-arvore-legado.ts` (registrado em `tests/verificar.ts`)

**Interfaces:** Produces: `marcarSigiloso(doc: Document, url: string, sessao: Storage): void`; `destacarUrgentes(doc: Document): void` (idempotente); o item "Ações em lote" do menu dispara `spro-acoes-lote-abrir` no documento do topo, sem `legado(...)`.

- `marcarSigiloso`: só se houver `a[id*="anchorNA"] img[src*="_sigiloso"]`; id de `id_procedimento` da URL do quadro.
- `destacarUrgentes`: links `a[id^="anchor"]` com `target` `ifrVisualizacao` **ou** `ifrConteudoVisualizacao` cujo texto contém `(URGENTE)`; classe `urgentePro` e um `div.urgentePro` como primeiro filho (nunca dois). Reaplica quando entram nós (pastas), pelo mesmo observador que a decoração da árvore já usa.
- A fonte: o `@font-face` e o `<link>` que `loadFontIcons` do `init_arvore.js` injeta.

- [ ] **Step 1:** testes que falham para os três comportamentos (inclusive idempotência, pasta aberta depois e documento sem a marca) e para a ação em lote.
- [ ] **Step 2:** FALHA. **Step 3:** implementar. **Step 4:** passam.
- [ ] **Step 5:** commit `feat(processo): sigiloso, urgente, fonte e acoes em lote da arvore em TS`.

### Task 2: largura da árvore e redimensionar

**Files:**
- Create: `processo/src/pagina/largura.ts`
- Modify: entrada de `processo/` que melhor sobrevive ao recarregar da árvore (a do topo, se houver; senão a da árvore, com guarda por atributo no documento do topo)
- Test: `processo/tests/verificar-largura.ts`

**Interfaces:** Produces: `ligarLargura(topo: Document, obterArvore: () => Document | null, opcoes: { auto: boolean; armazem: Storage }): void`.

Regras (de `setSizeIframePro`, `setSizeIframeClassicoPro`, `setResizeArvoreMaxWidth`, `loadResizeIframeArvoreNewSEI`, `loadDBClickResizeIframeArvore`):
- Ao abrir: aplica `iframeSizeSlimPro` salvo. Com `resizearvore` ligada, se `#divArvore.scrollWidth` > largura de `#ifrArvore`: apaga a largura salva e aplica `scrollWidth + 60` sem salvar; senão encolhe para 200 uma única vez e remede.
- SEI 4.1+: largura em `#divIframeArvore`. SEI 3/4.0: `#ifrArvore` e `#ifrVisualizacao` em px mantendo a soma, visualização ≥ 300 px.
- Manual, só com `#divIframeArvore`: alças nas bordas esquerda e direita (pointer events, `cursor: ew-resize`), mínimo 200, máximo `largura do documento - 600`, salva ao soltar; durante o arrasto, uma camada transparente impede o iframe de engolir os eventos. Duplo clique: ajusta pela largura total e **salva**; tooltip pelo `infraTooltipMostrar` nativo via atributos já usados.

- [ ] **Step 1:** testes que falham (larguras simuladas por propriedades no linkedom): cada regra acima, sem laço quando a árvore é estreita, e ligar duas vezes não duplica alça.
- [ ] **Step 2:** FALHA. **Step 3:** implementar. **Step 4:** passam.
- [ ] **Step 5:** commit `feat(processo): largura e redimensionamento da arvore em TS, sem jQuery UI`.

### Task 3: apagar o legado da árvore

**Files:**
- Delete: `dist/js/sei-pro-arvore.js`, `dist/js/init_arvore.js`
- Modify: `dist/manifest.json` (bloco do `init_arvore.js` só com `css`; sai `sei-pro-arvore.js` do WAR)
- Modify: `dist/js/sei-functions-pro.js`: apagar `resizeArvoreMaxWidth`, `setResizeArvoreMaxWidth`, `setSizeIframePro`, `setSizeIframeClassicoPro`, `loadResizeIframeArvoreNewSEI`, `loadDBClickResizeIframeArvore`, `execArvorePro`, `loadScriptArvorePro`, `initLoadSeiProArvore`, `uniqPro`, `targetIframeVisualizacao_` e a chamada em `loadScriptPro` — cada um só se `tools/referencias-legado.mjs` e o grep em `*/src` não acharem outro chamador. `checkProcessoSigiloso` **fica** (o editor usa).
- Modify: `modulo-sei/tests/verificar-legados.ts` (e `modulo-sei/build.mjs`/`src` se citarem), `processo/README.md`, `docs/mapa-do-legado.md`; `tools/*` que citem os arquivos (repetir no clone principal)

- [ ] **Step 1:** teste que falha: os dois arquivos não existem e o bloco do manifest mantém o CSS.
- [ ] **Step 2:** FALHA. **Step 3:** apagar e ajustar; `grep -rn "sei-pro-arvore\|init_arvore\|initSeiProArvore\|loadSEIProArvore"` sem uso vivo. **Step 4:** testes e build passam.
- [ ] **Step 5:** commit `refactor(legado): apaga sei-pro-arvore.js, init_arvore.js e o grupo da arvore do sei-functions-pro.js`.

### Task 4: validação ao vivo (subagente próprio)

- [ ] SEI 3, 5, 6 locais e SP, master x branch: ícones da árvore, "(URGENTE)" na raiz e em pasta, processo sigiloso (criar no local; conferir `sessionStorage`), largura salva, duplo clique, arrasto, `resizearvore` ligada, ações em lote pelo menu da árvore, console e requisições. Firefox no SEI 6. Integrar só com autorização do Pedro.
