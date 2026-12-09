# Árvore/Controle — Plano 7: todas as telas (frente E) — Plano de implementação

> **Para agentes:** executar tarefa por tarefa, um commit por tarefa. Os títulos `### Task N` ficam em inglês de propósito:
> as ferramentas de execução do plano os exigem.

**Objetivo:** portar para TypeScript tudo o que o `sei-pro-all.js` (900 linhas, carregado em todas as telas do SEI pelo
`init_all.js`) ainda faz, e apagá-lo. O que a decisão 9.6 manda descontinuar sai sem porte. Pacote novo `telas-sei/`
(decisão 9.7), content script único `js/init_telas_sei.js` (mundo isolado, `document_idle`, todos os quadros, mesmos
`matches` do `init_envio_documentos.js`), que cede ao Módulo SEI Pro (`extensaoDeveCeder`). O interruptor do Estilo
Avançado vai para o `estilo-avancado/`.

**Spec:** `docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md`: frente E (seção 6), 6.1 (linhas "remover
paginação", "rolagem infinita" e "visualização rápida da Pesquisa"), decisões 9.2, 9.6 e 9.7, seções 10 e 11. Inventário:
`...-inventario.md`. Plano anterior (formato): `2026-12-09-arvore-controle-p5-envio-documentos.md`.

## Restrições globais

- **"Use o DOM do SEI, sem requisições extras."** Nada automático novo. As únicas requisições do pacote são equivalentes ao
  que o usuário faria e saem por clique ou por rolagem (a rolagem infinita equivale a "Próxima"): "carregar todas as
  páginas" (uma por página, só por clique), rolagem infinita (uma por página, respeita `disablequery`), visualização rápida
  (1 GET do link da linha, por clique), baixar documentos (1 GET por documento, por clique com confirmação), lista de
  unidades (1 GET na primeira vez que o usuário abre a caixa de troca; cache na sessão). Todas pelo `Http` do `sei-nucleo`
  (ISO-8859-1 certo, sem tirar acento do que o usuário digitou).
- **"Montar link do SEI à mão é proibido."** Todo link vem do DOM (linha da Pesquisa, formulário, `#lnkInfraUnidade`).
- **Nada de `innerHTML` com dado do SEI.** Tudo por `h()`/`textContent`.
- **Um commit por tarefa; sem push; nada de `git add -A`.** Rodapé `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
  (regra do dono, em `regras.md`).
- **Worktree** `.claude/worktrees/feat+telas-sei`, branch `feat/telas-sei`; `tests/` e `tools/` são links para o clone
  principal (ferramenta da raiz roda com `node --preserve-symlinks --preserve-symlinks-main`).
- Sem subagentes. Font Awesome Pro fica como está.

## Do legado ao novo

| Legado (`sei-pro-all.js` e funções que só ele usava) | Destino |
|---|---|
| `initTableSorter`, `setTableSorter`, `filterIfraTable`, `filterTextExtractDate`, `corrigeTableSEI`, `initRangerSelectShift`, `checkboxRangerSelectShift`, `downloadTablePro`, `copyTablePro` (botões Baixar/Copiar/Pesquisar), `initSetMomentPtBr` | `telas-sei/` (`tabelas`): ordenar e filtrar sem o tablesorter do jQuery; opção `ordernartabela` |
| `getTablePesquisaDownload`, `setTablePesquisaDownload`, `initTablePesquisaDownload`, `startQuickViewSearch`, `abrirVisualizacaoRapidaPro`, `abrirAnexoRapidoPro`, `downloadAllDocsSearch`, `openSEINrPro`, `openDialogDoc`, `openDialogAnexo`, `initScrollToElement` | `telas-sei/` (`pesquisa`) |
| `getTableInfiniteSearch`, `getInfiniteSearch`, `startPagesInfiniteSearch`, `initPagesInfiniteSearch` | `telas-sei/` (`rolagem`); respeita `disablequery` |
| `initRemovePaginacaoAll`, `getTablePaginacao` | `telas-sei/` (`paginacao`): botão "Carregar todas as páginas" (decisão 9.2) |
| `initInsertNewLinksMenu`, `insertNewLinksMenu`, `iconeMenuPro`, `abrirProcessosLotePro`, `initMenuSEISortable` e a ordem (`orderMenuSEI`), `appendVersionSEIPro` | `telas-sei/` (`menu`) |
| `initMarcadorUserColor`, `setMarcadorUserColor`, `changeMarcadorUserColor`, `replaceColorsIcons`, `extractHexColor` | `telas-sei/` (`marcadores`) |
| `initReplaceSelectAll`, `chosenReparePosition`, `initCaixaSelecaoUnidadesSEI`, `getUnidadesPermissaoSEI`, `setSelectUnidadePro`, `sei-pro-visualizacao-chosen.js` | `telas-sei/` (`selecao`, `unidade`): caixa com busca própria, sem o chosen |
| `initNewProcDefault`, `setNewProcDefault` (só rodava no SEI 3) | `telas-sei/` (`novoProcesso`), ligado no 3, 4 e 5 |
| `initSlimPro`, `initStyleBoxSlimPro`, `changeSlimPro`, `openStyleBoxSlimPro`, `setColorSlimPro`, `initToolbarOnTop`, `setDarkModePro`, `initInfraImg`, `setInfraImg` | interruptor e paleta: `estilo-avancado/` (`interruptor.ts`); o estilo antigo (`seiSlim`) sai |
| `repairLnkControleProcesso`, `initConfigSEIPro` (opções dentro da tela Configurações do SEI), `setOnClickExcluirProcBloco`, `initQRCodeLib`, `initCheckLoadJqueryUI`, `checkPageParent` | descontinuados (decisão 9.6 e cadeia morta depois do plano 4) |

## Estrutura de arquivos

```
telas-sei/
  package.json, tsconfig.json, build.mjs, README.md
  src/css.d.ts
  src/modelo/        opcoes.ts, tabela.ts (texto, tipo e comparação das colunas), pesquisa.ts (linhas da Pesquisa),
                     cor.ts (marcadores), ordemMenu.ts, novoProcesso.ts
  src/pagina/        main.ts, iniciar.ts, menu.ts, marcadores.ts, tabelas.ts, pesquisa.ts, visualizacao.ts,
                     rolagem.ts, paginacao.ts, selecao.ts, unidade.ts, novoProcesso.ts, estilo.css
  tests/             verificar-*.ts com fixtures reais (sei-nucleo/tests/fixtures e capturas dos SEIs locais)
```

### Task 1: pacote, opções e carregador

Pacote, `modelo/opcoes.ts` (`ordernartabela`, `rolageminfinita`, `removepaginacao`, `substituiselecao`, `trocaunidade`,
`coresmarcadores`, `ordenarmenu`, `newdocdefault` e `newdoc*`, `disablequery` com a regra de hosts de `consultasBloqueadas`),
`iniciar.ts` que decide por tela (Pesquisa, lista com tabela, formulário de marcador, Iniciar Processo), bloco no
`dist/manifest.json`.

### Task 2: menu

Itens "Pesquisar Link Permanente", "Histórico de Processos Visitados", "Ferramentas de PDF" e "Processos em Lote" com os
mesmos ids e classes (os pacotes TS interceptam o clique pelo id), ícones no padrão do SEI 4/5, ordem arrastável
(`orderMenuSEI` do `optionsPro`) e versão no título da logo.

### Task 3: cor de marcador

Seletor de cor na tela de cadastro de marcador (`#frmMarcadorCadastro`), cor aplicada nos ícones das listas e do Controle.

### Task 4: ordenar e filtrar tabelas

Ordenação por clique no cabeçalho (texto, número, data `dd/mm/aaaa [hh:mm]`), linha de filtro por coluna, ordem e filtros
lembrados por tabela, Baixar (CSV), Copiar e Pesquisar; Shift seleciona intervalo de caixas.

### Task 5: ferramentas da Pesquisa

Baixar lista, copiar lista, visualização rápida pelo link da linha (1 GET, no clique) e baixar documentos.

### Task 6: rolagem infinita

Próxima página ao chegar ao fim da rolagem; desligada com `disablequery`.

### Task 7: carregar todas as páginas

Botão no lugar da remoção automática de paginação, para as 15 listas do legado.

### Task 8: caixas com busca e troca de unidade

Caixa de seleção com busca própria (acento e caixa ignorados) para os `<select>` simples; troca de unidade pela barra.

### Task 9: valores padrão de novo processo

Portar `setNewProcDefault` e ligar no SEI 4 e 5.

### Task 10: interruptor do Estilo Avançado

Interruptor e paleta na barra do SEI, no `estilo-avancado/`.

### Task 11: corte do legado

Apagar `sei-pro-all.js`, o `sei-pro-visualizacao-chosen.js` e as funções que ficarem sem chamador (grafo por
`tools/referencias-legado.mjs`), cargas no `init_all.js`/`init_visualizacao*.js`, manifest e WAR; recompilar os bundles.

### Task 12: validação ao vivo e documentação

SEI 5 e SEI 3 locais (e o SP se der): Controle, Pesquisa, lista de blocos e acompanhamento especial, Iniciar Processo;
`docs/mapa-do-legado.md`, README do pacote, spec §10 e `pages/`.

## Rulings (decididos na escrita do plano)

- Ruling: menu (itens e ordem) no `telas-sei/`, não no `menu-suspenso/` — o suspenso é um layout, desligado por padrão, e os
  itens precisam existir sem ele — custo se errado: mover um arquivo.
- Ruling: ordenar/filtrar com código próprio, sem o `jquery.tablesorter` — o content script isolado não alcança o jQuery da
  página e o plugin era a única razão do jQuery aqui — custo: diferenças finas de ordenação (testadas com colunas reais).
- Ruling: caixa com busca própria, sem o chosen — o chosen em mundo isolado não dispara o `onchange` inline do SEI — custo:
  visual um pouco diferente.
- Ruling: lista de unidades lida no primeiro uso da caixa, não ao carregar a tela — decisão 9.2 (automático vira clique) —
  custo: um instante na primeira abertura.
- Ruling: ícone de modo noturno da barra (`setDarkModePro`) não é portado — o Estilo Avançado já tem esquema claro, escuro
  ou do sistema na paleta — custo: SEI 3 perde o atalho rápido.
- Ruling: `sei-slim.css` fica — traz regras sem `.seiSlim` ainda usadas (cores de marcadores, ícones); as regras `.seiSlim`
  ficam mortas e a limpeza do CSS é pendência — custo: peso de arquivo.
