# Remoção do Atividades, Projetos antigo, Prescrições e login Google (item 5 do mapa do legado)

Data: 09/12/2026. Branch `feat/remocao-atividades`. Decisão do autor (07/12/2026): **remover, não portar**.
Fontes: `docs/mapa-do-legado.md` (item 5, seções 2.2, 2.7, 2.10 e 3), spec da árvore e do Controle (seção 7 e decisão 9.8,
a remoção vem antes do H1) e inventário (`2026-12-07-arvore-controle-inventario.md`).

## O que sai

| Peça | Onde | Linhas |
|---|---|---|
| Atividades | `dist/js/sei-pro-atividades.js` | 27 070 |
| Projetos antigo | `dist/js/sei-pro-projetos.js` | 2 042 |
| Prescrições | `dist/js/sei-pro-prescricoes.js` | 400 |
| Login Google do Atividades | `getTokenGoogle`, `onLoad`, `signOutProfile` (dentro do `sei-pro-atividades.js`); o bloco `initClientPro…` já havia saído do `sei-functions-pro.js` | (nos 27 mil) |

Cargas e declarações:
- `init.js` (função `loadScriptPro`): as três linhas `sproGetScript("js/sei-pro-atividades.js")`, `…projetos.js` e `…prescricoes.js`,
  a guarda `servidorAtividadesConfiguradoPro` e o `typeof loadAtividadesPro/loadProjetosPro/loadPrescricoesPro`.
- `dist/manifest.json` (WAR): `js/sei-pro-atividades.js`, `js/sei-pro-projetos.js`, `js/sei-pro-prescricoes.js`.
- `modulo-sei/tests/verificar-legados.ts` (lista dos legados que o Módulo SEI Pro carrega) e `projetos/tests/verificar-manifest.ts`
  (conferia a guarda do `init.js` e o `sei-pro-atividades.js`).
- Locais, fora do git (`tools/` é ignorado): `tools/check-dom-injection.mjs` (lista de arquivos e contagens),
  `tools/fora-do-escopo.json`, `tools/chamadores-fora.mjs`, `tools/gerar-pacote-firefox.mjs` (separava o Atividades e a guarda do
  Projetos), `tools/produtores-pendentes.mjs`. Ajustados na máquina e registrados no relatório.

## Pontos de chamada que saem (chamam globais dos arquivos apagados)

Levantados por `tokenizer` (acorn) sobre os 589 nomes globais dos três arquivos, nos arquivos que ficam:

- `sei-pro.js`: botão de atividade da barra (`saveAtividade`, `checkCapacidade`, `configBasePro_atividades`, ~linha 1123) e o boot
  que chama as funções da árvore.
- `sei-pro-arvore.js`: `initAtividadesProcesso`, `setAtividadesProcesso` e a cadeia `getAtividadesProcessoArvore`,
  `initPanelPrescricaoProcesso`, `getInsertIconAtividade` (e o boot que as chama).
- `sei-pro-visualizacao.js`: `insertIconAtividade`, `setTipoPrescricaoProcesso`.
- `sei-functions-pro.js`: Kanban de etiquetas (`filterTagKanban`, `getKanbanUserPriority`, `updateCountKanbanBoard`,
  `getHtmlKanbanUserPriority`), servidor (`getServerAtividades`, `getConfigServer`, `getConfigServerDoc`), configuração
  (`arrayConfigAtividades`, `arrayAtividades*`, `tableConfigList`, `checkPerfilNivelAdm`), nomes (`initNameConst`,
  `getName`, `getNameGenre`, do `sei-pro-atividades.js`), prescrição (`setTipoPrescricaoProcesso`, `checkListTipoPrescricaoInProcesso`,
  `getCtrPrescricao`, `appendIconCtrPrescricao`, `checkTipoPrescricaoProcesso`), editor do Atividades
  (`setParamEditorAtiv`, `extractDataDocument`, `signCancelDocumento`), `checkPageAtividadesVisualizacao`,
  `dialogDebugScreen` (relatório de bug que ia ao servidor do Atividades; `appendDebugReport` em `sei-functions-pro.js` e o
  `debugScreen` do `sei-pro-all.js`).
- `init_db.js`: `perfilLoginAtiv` (lia o `CLIENT_ID` do perfil do Atividades para o login Google).

Cada chamada é cortada (ou guardada por `typeof` que fica sem sentido e sai). Em seguida, o fechamento por alcance:
`/private/tmp/…/orfas2.mjs` (script de trabalho, fora do repositório) parte das raízes (código de topo, outros arquivos,
`data-spro-click` e cadeias de texto), calcula quem fica inalcançável **só** por causa da remoção (compara com o estado antes) e
lista as funções a apagar com o grafo de chamadores. Rodadas até não sobrar órfão. Prova final com
`tools/referencias-legado.mjs arquivo:função …` (declaradas e chamadores restantes, incluindo `data-spro-click`).

Estimativa da primeira passada: ~90 funções órfãs diretas (1 400 linhas) em `sei-functions-pro.js`, `sei-pro-arvore.js` e `sei-pro.js`,
antes de cortar as chamadas acima; o resto aparece nas rodadas seguintes.

## O que fica (e por quê)

- A cadeia do iframe oculto (`initDadosProcesso`, `getDadosIframeProcessoPro`, `ajaxDadosProcessoPro`, `dadosProcessoPro`):
  o Atividades era um consumidor entre vários (Favoritos legado, edição de dados do processo, URL amigável, Ações em lote…);
  o corte da carga é o H1, depois desta remoção. As funções só do Atividades/Prescrições dentro da cadeia (`setTipoPrescricaoProcesso`
  e afins) saem; a cadeia fica.
- O pacote `projetos/` (Projetos em TS) e seu importador do Atividades: lê `configBasePro_atividades`, `configDataAtividadesPadraoPro*`
  e `optionsPro.perfilAtividadesSelected` do `localStorage` da página para **importar** projetos do servidor do Atividades.
  Por isso o `init.js` continua gravando `configBasePro_atividades` a partir do perfil do tipo "Atividades" da Base de Dados
  (`cacheConfigPaginaPro`, `loadDataBaseApiAtividadesPro`, `removeLocalStorageAtividades`), e a página de opções continua
  oferecendo esse tipo de perfil. Decisão (ver relatório): sem a opção `gerenciaratividades` como porteira.
- Dados do usuário: nada é apagado do storage de forma automática, a não ser a limpeza que o `init.js` já fazia
  (`removeLocalStorageAtividades` quando não há perfil). Chaves `configDataAtividades*`, `optionsPro` e afins ficam guardadas; o relatório lista.
- Bibliotecas que o Atividades puxava no `init.js` (`frappe-gantt`, `jkanban`, `jquery.toolbar`, `jquery.tagsinput`, `chart`,
  `moment-weekday-calc`): cada uma é conferida por uso restante (código e TS) e só sai se não houver outro consumidor.

## Opções, ajuda e documentação

- Página de opções (`opcoes-pagina/`): sai **Gerenciar Atividades** (`gerenciaratividades`) e **Gerenciar Prescrições Processuais**
  (`gerenciarprescricoes`), seguindo o padrão de `2e9afa34` (lista `REMOVIDAS` do teste de paridade; contagens dos testes; recompilar
  `dist/html/options.js`). O tipo de perfil "Atividades" fica (importador do Projetos).
- `agente-ia/tests/verificar-opcoes-sync.ts` e demais testes que citam as chaves.
- Ajuda (`pages/`): `PRESCRICOES.md` sai; `PROJETOS.md`, `ORDEMPAINEIS.md`, `DESATIVARFUNCOES.md` perdem as menções; `HISTORICO.md` recebe a nota.
- README do `processo/` (tabela "O que sobra no legado"), do `projetos/` (comentários da guarda do `init.js`), `README.md` da raiz se citar.
- `fora-do-escopo.json` (local) perde as entradas dos arquivos apagados.
- `docs/mapa-do-legado.md`: item 5 feito em 09/12/2026, com contagem de linhas; seções 2.2, 2.7, 2.9, 2.10, 3 e 4; spec §10.

## Tarefas (um commit por tarefa)

1. Plano (este arquivo).
2. Apagar os três arquivos e cortar cargas, WAR e testes que os listam.
3. Cortar as chamadas nos arquivos que ficam (`sei-pro.js`, `sei-pro-arvore.js`, `sei-pro-visualizacao.js`, `sei-pro-all.js`, `init_db.js`).
4. Funções órfãs de `sei-functions-pro.js`, `sei-pro-arvore.js`, `sei-pro.js` e `init.js`, por rodadas (um commit por arquivo se ficar grande).
5. Opções (`opcoes-pagina/`), perfil, `projetos/` (comentário e teste do manifest) e bibliotecas sem uso.
6. Ajuda (`pages/`), READMEs e `docs/`; mapa do legado.

## Prova (regras do item 4)

`npm run tipos`, `verificar` e `build` nos pacotes tocados (`opcoes-pagina`, `projetos`, `modulo-sei`); `node tools/check-dom-injection.mjs`;
`node tools/patch-manifests.mjs --check`; `modulo-sei/tests/verificar-legados.ts`; `tools/referencias-legado.mjs`.
Ao vivo (sei5-local e sei3-local, Controle, processo e editor): console sem `ReferenceError` nem `[SEIPro] … falhou`, sem 404 de arquivo
removido, requisições ao SEI iguais ou menores.
