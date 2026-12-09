# Plano 9 do item 4: apagar o elemento e os arquivos (H2)

Spec: `docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md` (frente H2, seções 7, 10 e 11). Base: a branch
`feat/barra-visualizacao` (planos 6 a 8). Último plano do item 4.

## Objetivo

Apagar o iframe oculto `#frmCheckerProcessoPro` (`getCheckerProcessoPro`) e tudo que ainda o cria ou o lê, os arquivos legados
que ficaram inteiros sem uso, as cargas no `init.js`, o manifest/WAR e as bibliotecas sem consumidor. Sem recurso novo, sem
requisição nova.

## O que o grafo mostrou (acorn, `dist/js` à mão, 340 funções de nível superior)

- `getCheckerProcessoPro` só tem dois chamadores: `openDialogDoc` e `getBatchActionsPro`, ambos parte das Ações em lote **legadas**
  da árvore (`getDocumentosActions`), que já cedem ao pacote `acoes-lote/` pelo atributo `data-seipro-acoes-lote`
  (inventário G7: COBERTA).
- A única ponte viva para esse bloco é o ouvinte `seipro-processo-menu` de `sei-pro-arvore.js`, que chama
  `parent.getDocumentosActions()`, o qual só dispara `spro-acoes-lote-abrir`. A ponte passa a disparar o evento direto.
- Sem `getDocumentosActions`, fecham-se por órfãs ~70 funções: a cadeia do histórico legado (`mergeAllAndamentosProcesso`,
  `getDadosHistorico*`, cache), `setSessionProcessosPro`/`pullDadosProcessoSession`, `getListDocumentosArvore`, `openWindowEditor`,
  Duplicar documento legado (`saveDuplicateArvore`...), tabelas (`downloadTablePro`, `copyTablePro`, `filterTablePro`),
  `setSelectAllTr`/`updateTipSelectAll` e as hipóteses legais legadas.
- Mais ~90 funções já eram órfãs de planos anteriores (Gantt do histórico, feriados, cookies, `getStyleTable`, `openDialogDoc`...).
- `sei-pro-icons.js` (ícone de entidade PRF, o único chamador está comentado) e `sei-pro-db-transition.js` (nenhum carregador) são
  arquivos inteiros sem uso.

## Tarefas (um commit cada)

1. **Plano** (este arquivo).
2. **Apagar o legado do iframe e as órfãs** em `sei-functions-pro.js`, `sei-pro-arvore.js`, `sei-pro.js`, `init.js`, `init_db.js`:
   ferramenta de remoção por acorn (fecho de órfãs, repetido até estabilizar); a ponte da árvore dispara o evento; `0 declaradas, 0
   chamadores` por `tools/referencias-legado.mjs`, incluindo `data-spro-click`.
3. **Arquivos inteiros sem uso**: `sei-pro-icons.js`, `sei-pro-db-transition.js`, carga em `init_db.js`, manifest/WAR.
4. **Cargas e bibliotecas**: no `init.js` e no manifest, o que perdeu consumidor (Favico, jkanban, tablesorter, toolbar, visible,
   frappe-gantt, ...), conferido por busca de uso em todo `dist/js` fora da própria biblioteca; arquivos e CSS afins.
5. **Guardas do iframe nos pacotes TS** (`pesquisa-rapida`, `agente-ia`, `processo`): o elemento não existe mais; saem as guardas e
   os comentários; rebuild dos bundles.
6. **Teste de grafo**: o pacote `editor/` (que já guarda `verificar-sem-cadeia.ts`) passa a conferir que nenhum arquivo de `dist/js`
   cita `frmCheckerProcessoPro`/`getCheckerProcessoPro` e que as funções apagadas não voltam.
7. **Prova completa e ao vivo** (sei5-local e sei3-local), relatório.
8. **Documentação**: `docs/mapa-do-legado.md` (item 4 concluído, contagem final), READMEs, spec §10, `pages/`.

## Rulings

- Ruling: cortar a ponte da árvore em vez de portar "Ações em lote" -- ela já é do `acoes-lote/` (`data-seipro-acoes-lote`), e o
  legado só rodava sem o pacote, que a extensão e o módulo sempre trazem -- custo se errado: quem tiver só o módulo antigo no
  servidor perde o botão "Ações em lote" do menu da árvore até atualizar o pacote.
- Ruling: o fecho de órfãs vale também para as órfãs de planos anteriores -- a prova é a mesma (0 chamadores) e o mapa pede a
  contagem final -- custo se errado: um nome montado dinamicamente (`window[x]`) ficaria sem alvo; a busca por texto e a validação ao
  vivo cobrem.
- Ruling: `getContentsVisualizacaoPro` fica (ainda tem chamadores vivos: `checkPageVisualizacao`, `setNewDocDefault`, paginação do
  histórico) -- custo: nenhum.
- Ruling: "Personalizar menu" legado (`configFlashMenuPro` e vizinhas) fica -- não lê o iframe e tem a guarda de cessão; é
  resíduo do item 4 mas de outra frente -- custo: ~280 linhas a mais no legado.
- Ruling: `tools/` fica fora do git; os ajustes (`fora-do-escopo.json`, `check-dom-injection.mjs`) saem numa cópia no
  scratchpad e vão listados no relatório.
