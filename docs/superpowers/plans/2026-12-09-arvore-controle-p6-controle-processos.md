# Árvore/Controle — Plano 6: Controle de Processos (frente D) — Plano de implementação

> **Para agentes:** executar tarefa por tarefa, um commit por tarefa. Os títulos `### Task N` ficam em inglês de propósito:
> as ferramentas de execução do plano os exigem.

**Objetivo:** o `sei-pro.js` deixa de ser usado no Controle de Processos. O que ele ainda faz ali (barra de ações, marcas
na lista, ícone e lista de acompanhamento especial, contador da aba, reabertura programada, esqueleto da coluna Prazos,
contêiner `#processosSEIPro`, nome do grupo de acompanhamento na grade e gravação de `configDataRecebimentoPro`) vai para
TypeScript, no pacote novo `controle-processos/` (decisão 9.7) e nos pacotes `prazos/`, `ordem-paineis/` e `grade-controle/`.
O que a decisão 9.1 manda sair (agrupar, filtro, quadro, CSV, remover paginação e ordenar do legado) é apagado: a grade TS é
o caminho e a lista nativa volta a ser a do SEI, com só os realces leves da frente D. Depois dos planos 4 e 5, o iframe
oculto só resta aqui; este plano apaga o que o chamava no Controle.

**Spec:** `docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md`: frente D (seção 6), 6.1, 8.1, decisões 9.1,
9.2 e 9.7, seções 10 e 11. Inventário: `...-inventario.md` (G1 a G10). Plano anterior (formato): `...-p7-telas-sei.md`.

## Restrições globais

- **"Use o DOM do SEI, sem requisições extras."** Nada automático novo. Saem as requisições do Controle que o legado fazia a
  cada carga: `acompanhamento_listar` (cache com releitura por clique) e as da cadeia. Ficam, por clique: reabrir processo,
  marcar como não visualizado e alterar tipo (equivalem ao que o usuário faria). A checagem periódica da reabertura
  programada continua (é a própria função, decisão 9.2), só com a opção ligada e a cada N horas.
- **Montar link do SEI à mão é proibido:** "Abrir em nova aba" usa o `href` da linha; o resto passa pelo `sei-nucleo`.
- **Nada de `innerHTML` com dado do SEI.** Tudo por `h()`/`textContent`.
- **Um commit por tarefa; sem push; nada de `git add -A`.** Rodapé `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Worktree** `.claude/worktrees/feat+controle-processos`, branch `feat/controle-processos`; `tests/` e `tools/` são links.
- Sem subagentes. Font Awesome Pro fica como está.

## Do legado ao novo

| Legado (`sei-pro.js` e funções que só ele usava) | Destino |
|---|---|
| `getNewTabProcesso`, `initNewTabProcesso`, `atualizarBotoesMarcadosPro`, `openListNewTab`, botões de Ferramentas de PDF, Agente de IA, Estúdio de Fluxo e Histórico da barra | `controle-processos/` (`barra`): mesmos ids e classes (`iconPro_*`); nova aba pelo `href` da linha |
| `dialogChangeTypeProc`, `changeTypeProc`, `getChangeTypeProc` (iframe oculto) | `controle-processos/` (`tipo`): `alterarProcesso` do núcleo, por clique |
| `getProcessoNaoLido` (SFP; 3 GET por processo) | `controle-processos/` (`barra`): `registrarAndamento` do núcleo |
| `initViewEspecifacaoProcesso`, `initFullnameAtribuicao`, `initUrgentePro`, `initTrancadoPro`, `initNaoVisualizadoPro` | `controle-processos/` (`marcas`); o prefixo "(Não Visualizado)" do tooltip não é mais posto |
| `replaceSticknoteHome` (checklist no tooltip), `getAllMarcadoresHome` | descontinuados: o card de `anotacoes-controle/` mostra o checklist e não há mais leitor dos caches |
| `initFaviconNrProcesso` (`Favico`) | `controle-processos/` (`contador`): canvas próprio |
| `addAcompanhamentoEspIcon`, `getListaAcompanhamentoEspUnidadePro`, `checkListaAcompanhamentoEspIconPro` | `controle-processos/` (`acompanhamento`): só lê o cache `dadosAcompanhamentoEspProcessoPro` |
| `initNewBtnHome`, `checkDadosAcompEspecial`, `getListAcompanhamentoEspecial` e cadeia, `checkReaberturaProcesso`, `dialogReaberturaProcesso`, `goReaberturaProcesso`, `reopenProcessAjax` | `controle-processos/` (`reabertura`): lista paginada por `Formulario`, `reabrirProcesso` do núcleo |
| `setControlePrazo`, `initControlePrazo`, ouvintes `spro-prazos-*` | `prazos/` (esqueleto da coluna) |
| `insertDivPanel`, `insertDivPanelControleProc`, `initSortDivPanel`, `toggleTablePro` do Controle | `ordem-paineis/` (`#processosSEIPro`, título, recolher; move os nós, sem clonar) |
| grupo de acompanhamento na grade; `configDataRecebimentoPro` | `grade-controle/` |
| agrupar, filtro, quadro (Kanban), CSV, remover paginação, tablesorter, `replaceSelectAll`, `forceOnLoadBody`, `observeAreaTela` | apagados (grade TS, decisão 9.1) |

## Estrutura de arquivos

```
controle-processos/
  package.json, tsconfig.json, build.mjs, README.md
  src/modelo/        opcoes.ts, linhas.ts, grupo.ts (acompanhamento), reabertura.ts (quais reabrir, período)
  src/pagina/        main.ts, iniciar.ts, marcas.ts, contador.ts, acompanhamento.ts, barra.ts, tipo.ts, reabertura.ts, estilo.css
  tests/             verificar-*.ts com fixtures reais (sei-nucleo/tests/fixtures: sei41/caixa.html, sei5/controle_gerados.html)
```

### Task 1: pacote, opções, marcas e contador

Pacote, `init_controle_processos.js` (mundo isolado, só a janela de topo com `acao=procedimento_controlar`, cede ao Módulo
SEI Pro), bloco no `dist/manifest.json`. Marcas (especificação, nomes de usuários, urgente, trancado só no Lab) e contador.

### Task 2: acompanhamento especial e reabertura programada

Ícone da lista pelo cache; leitura paginada da lista (clique e checagem periódica); diálogo de reabertura; reabrir pelo núcleo.

### Task 3: barra de ações

Nova aba, não lido, alterar tipo, prazo (evento `spro-prazos-abrir`), Ferramentas de PDF, Agente, Estúdio e Histórico.

### Task 4: contêiner, esqueleto de Prazos e grade

`ordem-paineis/` cria `#processosSEIPro`; `prazos/` cria o esqueleto da coluna; `grade-controle/` lê o grupo de acompanhamento
e grava `configDataRecebimentoPro` ao coletar os andamentos.

### Task 5: corte do legado

Apagar do `sei-pro.js` tudo do Controle e as funções que ficarem sem chamador (`tools/referencias-legado.mjs`), cargas,
manifest, `fora-do-escopo.json`; recompilar os bundles.

### Task 6: validação ao vivo e documentação

sei5-local e sei3-local (e o SP se der); mapa, READMEs, spec §10 e `pages/`.

## Rulings (decididos na escrita do plano)

- Ruling: pacote `controle-processos/` com um content script próprio, e não dentro do `grade-controle/` — a grade é opcional e
  a lista nativa precisa dos realces sem ela — custo se errado: mover arquivos.
- Ruling: a lista de acompanhamentos vira cache lido pelo ícone; só a reabertura programada (checagem periódica, opção
  ligada) e o clique no botão a relêem — decisão 9.2 — custo: sem a opção ligada, o ícone usa a última lista lida (ou nenhum).
- Ruling: checklist `[ ]`/`[X]` do tooltip da anotação e o prefixo "(Não Visualizado)" não são portados — mexiam no atributo
  `onmouseover` e só serviam ao filtro do tablesorter e à árvore legada — custo: o tooltip mostra os colchetes.
- Ruling: contador da aba desenhado em canvas, sem a biblioteca Favico — custo: visual um pouco diferente.
- Ruling: `data-spro-tip` (tooltip do legado) não é usado nos elementos novos: `title` — o legado sai no plano 9.
- Ruling: o legado sai do Controle mesmo nos manifests sem o pacote (whitelabels, gerados) — o gerador de pacotes inclui o
  bundle novo — custo: whitelabel antigo perde os realces até o pacote ser refeito.

## Rulings (decididos na execução)

- Ruling: `sei-pro.js` fica como um arquivo de 96 linhas, e não apagado — o `init.js` deriva dele o endereço da extensão (`getUrlExtension("js/sei-pro.js")`) e o manifest e o módulo o listam; apagar pede mexer em ambos e nos testes do módulo — custo: um arquivo quase vazio carregado a mais.
- Ruling: `setSelectAllTr`/`updateTipSelectAll` ficam no `sei-pro.js` (sem o ramo de grupo) — a tabela de Ações em Lote da árvore (`getDocumentosActions`, quando o pacote `acoes-lote` não cobre) ainda chama — custo: duas funções legadas até o plano 9.
- Ruling: `optionsPro.usuarioSistema` passa a ser gravado pelo `controle-processos/` — a revisão do editor o lê e só o `initSeiPro` o gravava — custo: nenhum (mesma chave).
- Ruling: a biblioteca Favico e as cargas de jkanban/tablesorter no `init.js` não são removidas aqui — tocam manifest, pacotes gerados e `tools/conferir-bibliotecas`; o inventário de bibliotecas é outro corte — custo: bibliotecas carregadas sem uso no Controle.
- Ruling: a carga automática de todas as páginas do Controle (`removepaginacao`) não volta como botão nativo — o Controle fica fora de `FORMULARIOS_DE_LISTA` e a grade carrega as páginas por clique (decisão 9.2) — custo: quem usa a lista nativa com várias páginas só vê a primeira.
- Ruling: o evento `spro-anotacao-colunas` e os testes de tablesorter de `anotacoes-controle/` saem — o tablesorter não roda mais no Controle — custo: nenhum.
- Ruling: a checagem periódica da reabertura programada continua lendo `acompanhamento_listar` por período, só com a opção ligada (desligada por padrão) — custo: uma requisição por período para quem ligou.
