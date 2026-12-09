# Árvore/Controle — Plano 4: corte da carga (H1) — Plano de implementação

> **Para agentes:** executar tarefa por tarefa, um commit por tarefa. Os títulos `### Task N` ficam em inglês de propósito:
> as ferramentas de execução do plano os exigem.

**Objetivo:** ao abrir o processo (e as telas), o SEI Pro deixa de montar o iframe oculto `#frmCheckerProcessoPro` e de
disparar a cadeia automática de carga: `procedimento_trabalhar`, `procedimento_gerar_pdf`, `procedimento_alterar` /
`procedimento_consultar`, `protocolo_pesquisar`, o histórico (`getDadosAndamentoPro`) e a lista de atribuição. O que ainda
lia `dadosProcessoPro` passa a ler do cache do `processo/` ou do DOM, ou degrada com aviso. Nada de requisição nova no lugar.

**Fora deste plano (continua como está):**
- apagar o elemento (`getCheckerProcessoPro`) e os arquivos inteiros: plano 9 (H2);
- as funções que abrem o iframe **por clique** (`updateDadosArvore*`, `updateDadosProcesso`, `getAjaxListaAtribuicao`,
  `openDialogDoc`, `batchActionsPro`, `getBatchActionsPro`): são dos planos 5 a 8;
- o iframe do Controle (`getDadosProcedimentosControlar`, `initCheckDadosProcedimentos`, `newTabDadosProcedimentosControlar`,
  `breakDadosProcedimentosControlar`): plano 6;
- o Dropzone (`setUploadFilesInProcess`, `loadIframeProcessUpload`): plano 5.

**Arquitetura:** só `dist/js` escrito à mão e um teste do pacote `editor/` (que já guarda o grafo do legado).
Nenhum pacote TS muda de comportamento, então nenhum bundle é regerado; a prova confere isso (`git diff` limpo nos
`dist/js/init_*.js` e `dist/js/editor/*.js` depois de `npm run build`).

**Spec:** `docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md`, frente H1 (seção 6), seção 7, decisão 9.8
(a remoção do Atividades veio antes: corte sem ponte), seção 10 (linha 4) e seção 11. Inventário:
`...-inventario.md`.

## Restrições globais

- **"Use o DOM do SEI, sem requisições extras."** Este plano só **tira** requisições. Nada de GET escondido no lugar.
- **"Montar link do SEI à mão é proibido."** Nenhum link novo.
- **Nada de `innerHTML` com dado do SEI.** O aviso novo usa `alert`/`infraExibirMensagem`/`textContent`, nunca HTML do SEI.
- **`dist/js` à mão: acento só como `\uXXXX`.** Conferir com `node --preserve-symlinks --preserve-symlinks-main
  tools/escape-nonascii.mjs --check <arquivo>` e por bytes > 127 nas linhas `+` do diff.
- **Calço do editor intocado:** `var dadosProcessoPro = window.dadosProcessoPro || {};` (sei-functions-pro.js) fica. O editor
  recebe `window.dadosProcessoPro` por `postMessage` (plano 3) e os recursos TS dele leem esse objeto.
- **Um commit por tarefa; sem push; nada de `git add -A`.** Rodapé `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Worktree** `.claude/worktrees/feat+corte-carga-h1`, branch `feat/corte-carga-h1`; `tests/` e `tools/` são links para o
  clone principal (ignorados pelo git): ferramenta da raiz roda com `node --preserve-symlinks --preserve-symlinks-main`.
  `tools/fora-do-escopo.json` e `tools/gerar-pacote-firefox.mjs` são ignorados: a mudança é à mão no clone principal e
  fica anotada aqui (Task 3).

## A cadeia que sai

Entrada única: `initDadosProcesso` (sei-pro.js), chamada por `initSeiPro` na tela do processo (`#ifrArvore`). O boot do
editor já não chama `getDadosIframeProcessoPro` (plano 3). Quem chama o resto é só a cadeia, então saem juntas (calculado
pelo fecho de órfãs sobre `dist/js/*.js`, sem chamador fora do conjunto):

| Grupo | Funções (todas em `sei-functions-pro.js`, exceto `initDadosProcesso`, em `sei-pro.js`) |
|---|---|
| Entrada | `initDadosProcesso`, `getDadosIframeProcessoPro`, `checkDadosIframeProcessoPro` |
| Leituras do iframe | `getDadosProcessoPro`, `getLinksProcessoPro`, `getLinksArvorePro`, `getDadosPesquisaPro` (`protocolo_pesquisar`), `getListaAtribuicaoProcesso`, `marcarProcessoSigilosoPro` |
| Requisições da cadeia | `ajaxDadosProcessoPro` (`procedimento_alterar`/`consultar`), `ajaxDadosDocumentosPro` (`procedimento_gerar_pdf`), `checkDadosIframeDocumentosPro`, `arrayDadosIframeDocumentosPro`, `getDadosAndamentoPro` (histórico) |
| Cópia e título | `setHistoryProcessosPro` (cópia em `localStorage`), `updateTitlePage`, `getPartesTituloEditorPro`, `reverseArray` |

`getCheckerProcessoPro` fica (usado por clique em `updateDadosArvore*` e companhia; sai no plano 9).

## Consumidores de `dadosProcessoPro` que restam

Depois do corte, `dadosProcessoPro` só existe preenchido na janela do editor (calço). Nas demais janelas ele é `{}` e a cópia
em `sessionStorage` (`dadosSessionProcessoPro`) só ganha entradas dos escritores que sobram (histórico completo, lista de
documentos lida da árvore), todos por clique.

| Consumidor | Quando roda | Destino |
|---|---|---|
| `setCapaProcesso` e `initBlocoProcessoHistorico`/`initGanttHistoryProc` | capa legada: **cede** (`data-seipro-processo-capa`, `data-seipro-processo-gantt`) | nada a fazer; `prop` já é tratado como indefinido; morre no plano 8/9 |
| `getDocumentosActions`, `refreshDocumentosActionsPro`, `fillDocumentosActionsPro`, `setAppendIconsDocumentosActions`, `batchActionsPro`, `getBatchActionsPro`, `getListDocumentosArvore` | Ações em lote legada: **cede** (`data-seipro-acoes-lote`) | nada a fazer (plano 8); a lista de documentos sai da árvore (DOM), sem cadeia |
| `mergeAllAndamentosProcesso`, `getDataRecebimentoPro`, `getGanttHistoryProc`, `lerCacheHistoricoPro` | histórico completo por clique (gantt, bloco): **cede** | nada a fazer; `getDataRecebimentoPro` já guarda com `typeof`; a data de recebimento é do `processo/` (plano 3) |
| `getLinksArvore` (sei-pro-arvore.js) lia `parent.dadosProcessoPro.listLinks` | **automático** na árvore | Task 2: bloco apagado (a lista `listLinks` vinha da cadeia; os links da árvore continuam) |
| `openCamposDinamicosForm` e `updateDadosProcesso` (campos dinâmicos de formulário, botão da barra da visualização) | por clique | Task 2: sem dados do processo, o botão "Adicionar" avisa e não grava (a função está descontinuada, decisão 9.6; some no plano 8) |
| `getSelectHipoteseLegal`, `getHipoteseLegal`, `changeSelectHipoteseLegal` | só pelo `batchActionsPro` legado (cede) | nada a fazer |
| `getHistoryProcessosPro`, `cleanHistoryPro` (lista de processos recentes) | por clique | passam a ler só o que o `localStorage` já tem; a captura nova é do `init_historico.js` (`data-seipro-historico`), como já era |
| `setOnClickExcluirProcBloco` (sei-pro-all.js) | tela de bloco | só apaga um sinal na cópia da sessão, se existir; inofensivo |
| `getNumProcesso` | sem `#ifrArvore` (editor) | calço do editor |
| Recursos TS do editor | editor | `window.dadosProcessoPro` do calço (plano 3), sem mudança |

## Testes

- `editor/tests/verificar-sem-cadeia.ts` (novo, chamado de `editor/tests/verificar.ts`), em cima do texto de `dist/js`:
  1. `sei-pro.js` não declara nem chama `initDadosProcesso`;
  2. `sei-functions-pro.js` não declara nenhuma função da tabela "A cadeia que sai";
  3. nenhum `dist/js/*.js` chama `getDadosIframeProcessoPro`/`checkDadosIframeProcessoPro`;
  4. o calço do editor continua (`var dadosProcessoPro = window.dadosProcessoPro || {}`);
  5. `sei-pro-arvore.js` não lê `dadosProcessoPro.listLinks`;
  6. `openCamposDinamicosForm` avisa quando falta `dadosProcessoPro.propProcesso` (testa o texto da guarda).
- `modulo-sei/tests/verificar-legados.ts`: a lista de pedidos dos pontos de entrada não muda.
- Grafo: `tools/referencias-legado.mjs` com todas as funções apagadas: zero declaradas, zero chamadores (inclui
  `data-spro-click`).

## Critério ao vivo (spec §11)

Pelo CDP `Network`, em sei5-local (5.0.0), sei3-local (3.1) e, se der, SEI SP de treinamento (4.1.5), na master e na branch:
1. abrir um processo e o editor de um documento **não** carrega `procedimento_trabalhar` (do SEI Pro), `procedimento_gerar_pdf`,
   `protocolo_pesquisar` nem histórico;
2. nenhum `#frmCheckerProcessoPro` no DOM da tela do processo, do editor e da árvore;
3. campos dinâmicos, citação, marca de minuta e processo público do editor seguem preenchidos;
4. console sem `[SEIPro] ... falhou` nem `ReferenceError`;
5. a lista de requisições é comparada com a da master (o que sobra é só o que o próprio SEI faz).

## Tarefas

### Task 1: a cadeia sai

**Files:**
- Test: `editor/tests/verificar-sem-cadeia.ts` (novo), `editor/tests/verificar.ts`
- Modify: `dist/js/sei-pro.js` (apaga `initDadosProcesso` e a chamada em `initSeiPro`), `dist/js/sei-functions-pro.js`
  (apaga as funções da tabela)

- [ ] **Step 1:** escrever o teste (itens 1 a 4); rodar `cd editor && npx tsx tests/verificar.ts`: esperado FALHA.
- [ ] **Step 2:** apagar as funções por script (declarações de nível superior mais os comentários colados acima), a
  chamada de `initDadosProcesso` e o comentário que a explica.
- [ ] **Step 3:** rodar o teste: esperado verde. Conferir `node --check` nos dois arquivos.
- [ ] **Step 4:** commit `feat(legado): corta a cadeia automatica do iframe oculto (H1)`.

### Task 2: consumidores que sobram degradam

**Files:** `dist/js/sei-pro-arvore.js`, `dist/js/sei-functions-pro.js`, `editor/tests/verificar-sem-cadeia.ts`

- [ ] **Step 1:** itens 5 e 6 do teste; falham.
- [ ] **Step 2:** apagar o bloco `listLinks` de `getLinksArvore`; em `openCamposDinamicosForm`, o botão "Adicionar" avisa
  "Os dados do processo nao estao disponiveis nesta tela" (com `\uXXXX`) e fecha sem gravar quando
  `dadosProcessoPro.propProcesso` não existe.
- [ ] **Step 3:** teste verde; commit `fix(legado): consumidores de dadosProcessoPro degradam sem a cadeia (H1)`.

### Task 3: prova, `fora-do-escopo`, Firefox

- [ ] Rodar a prova do arquivo de regras (tipos, verificar, build dos pacotes tocados; `check-dom-injection`;
  `patch-manifests --check`; `verificar-legados`; grafo).
- [ ] `tools/fora-do-escopo.json` (ignorado pelo git, clone principal): tirar `setHistoryProcessosPro` de
  `dist/js/sei-functions-pro.js`. `tools/gerar-pacote-firefox.mjs`: conferir se cita alguma função apagada.
- [ ] Commit só se algo versionado mudar (testes/ajustes).

### Task 4: validação ao vivo e relatório

- [ ] Harness do plano 3 (`.../p3/vivo/scripts`), perfil e porta próprios (9700-9799). Medir antes (master) e depois
  (branch) pelo CDP `Network`; restaurar o que mudar; encerrar só o Chrome lançado (PID).
- [ ] Relatório em `.superpowers/item4/p4/relatorio.md`.

### Task 5: documentação

- [ ] `docs/mapa-do-legado.md` (2.3, 2.4, 2.5 e item 4), `processo/README.md` e `editor/README.md` (onde citam a cadeia),
  spec §10 (plano 4 "Feito em 09/12/2026"), páginas de ajuda em `pages/` que citem o iframe oculto ou a cadeia.
- [ ] Commit `docs(legado): plano 4 (corte da carga, H1) feito em 09/12/2026`.

## Decisões deste plano (Rulings)

- Ruling: os consumidores cedidos (capa, Ações em lote, gantt) não são tocados — o plano 4 só corta a carga; eles já
  não rodam com a extensão ativa e morrem nos planos 8/9 — custo se errado: um consumidor não cedido quebrar; a validação
  ao vivo e o grafo cobrem.
- Ruling: `getCheckerProcessoPro` e as funções por clique ficam — apagar o elemento é do plano 9 — custo se errado: nenhum
  (só atraso).
- Ruling: sem ponte para o Atividades/Projetos/Prescrições — já removidos (decisão 9.8) — custo: nenhum.
