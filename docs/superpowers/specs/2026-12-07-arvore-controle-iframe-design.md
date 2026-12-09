# Árvore, Controle de Processos/home e o corte do iframe oculto (item 4 do mapa do legado)

Data: 07/12/2026. Inventário função a função: `2026-12-07-arvore-controle-inventario.md` (anexos A a D). Estado: **aprovado
pelo Pedro em 07/12/2026**, com as recomendações da seção 9 (abordagem B, divisão da seção 10, remoção do Atividades antes do
corte da carga).

## 1. Intenção

Tirar do legado jQuery o que sobra da Árvore do processo e do Controle de Processos/home (e o que deles mora no
`sei-functions-pro.js`), portando para pacotes TS o que tem uso e apagando o resto, e com isso desligar o iframe oculto
`#frmCheckerProcessoPro`: a cadeia `initDadosProcesso` → `getDadosIframeProcessoPro` → `dadosProcessoPro`, que carrega cada
processo uma segunda vez (7 a 9 cargas por abertura de processo e outras tantas por abertura do editor), com URL montada à mão.
O porquê: custo e intermitência para o usuário, risco de bloqueio do SEI Pro pelos órgãos (premissa de zero requisições
extras) e os ~8 mil linhas de legado desses blocos, que impedem fechar o `sei-functions-pro.js`.

## 2. Decisões já tomadas pelo Pedro

- Atividades, Projetos antigo, Prescrições e login Google serão **removidos** em outra tarefa (07/12/2026). Nada deles é
  portado. Onde o corte depende dessa remoção, o plano marca (seção 7), e o Pedro decide a ordem.
- Já em TS e fora deste trabalho: `processo/` (capa, painéis, menu do processo e do documento, filtro, Gantt, título, aviso de
  não assinados, personalizar menu), `grade-controle/`, `menu-suspenso/`, `pesquisa-rapida/`, `acoes-lote/`, `favoritos/`,
  `historico/`, `prazos/`.
- A Legística e o ZIP estão com outra sessão (worktree `feat/legado-legis-zip`). Ela porta só o ZIP e o mover ícone e deixa
  para cá a barra de ações da visualização (`sei-pro-visualizacao.js`), o "Substituir seleção" (`sei-pro-visualizacao-chosen.js`)
  e os dois `init_visualizacao*.js` (decisão 1 dela, recomendada, ainda não aprovada; se o Pedro escolher o contrário, a
  frente F deste desenho encolhe).
- Forma de trabalho: um plano por vez, worktree própria, um agente por tarefa, commit por tarefa, sem push; validação ao vivo
  obrigatória antes do corte; no fim de cada etapa, apagar o legado substituído e atualizar mapa, `processo/README.md` e ajuda.

## 3. Metas, não-metas e antimetas

**Metas**
1. Nenhuma carga automática no iframe oculto: abrir um processo ou o editor não carrega o processo de novo.
2. Cada funcionalidade viva dos blocos Árvore, Controle/home, todas as telas (`sei-pro-all.js`) e barra da visualização num
   pacote TS, com a mesma opção da página de opções e a mesma página de ajuda.
3. No fim: `sei-pro-arvore.js`, `sei-pro.js`, `sei-pro-all.js`, `sei-pro-visualizacao*.js`, `init_arvore.js`, `init_all.js`,
   `init_visualizacao*.js` apagados (ou reduzidos ao que só o Atividades usa, até a remoção dele), e as cargas no `init.js`, as
   entradas do manifest e do WAR, e as funções do `sei-functions-pro.js` que só eles usavam, fora.
4. Requisições: o porte nunca faz mais do que o legado fazia, e o que era automático sem necessidade vira cache ou clique.

**Não-metas**
- Portar Atividades, Projetos antigo, Prescrições, login Google, relatório de bug (vai ao servidor do Atividades).
- Fechar o `sei-functions-pro.js` (item 6 do mapa): só sai dele o que só os blocos deste trabalho usam.
- Redesenhar funcionalidades que já são TS (grade, capa, painéis).
- Os manifests de marca congelados (2.2.3 e 3.4): pela regra 4.1 do mapa, todo pacote novo nasce de `dist/manifest.json`.

**Antimetas (falha mesmo que "funcione")**
- Trocar o iframe por outra requisição automática ao SEI (GET escondido no lugar da carga escondida).
- Montar link do SEI à mão (o `infra_hash` derruba a sessão do SEI 5).
- `innerHTML`/`insertAdjacentHTML`/`outerHTML` com dado do SEI.
- O editor ficar sem campos dinâmicos, citação, link SEI em lote, marca de minuta ou "processo público" por falta de dados.
- Gravar "Processo recebido" sem o usuário pedir (os bundles TS que leem a árvore não buscam `procedimento_visualizar`,
  `arvore_montar` nem `procedimento_atribuicao_cadastrar`, e o `build.mjs` do `processo/` reprova esses endereços).
- Quebrar o Módulo SEI Pro: todo content script novo cede com `extensaoDeveCeder`, e `modulo-sei/tests/verificar-legados.ts`
  continua passando.

## 4. Restrições

- DOM do SEI, sem requisição extra; quando uma for inevitável, dizer quantas e quando, e só por clique.
- `dist/js` escrito à mão: acento só como `\uXXXX` (editar por script ASCII e conferir bytes > 127 nas linhas `+` do diff).
  Bundles TS: `charset: 'ascii'` e portão de bytes no build.
- Cessão por marca `data-seipro-*` no `<html>`, posta síncrona antes do legado olhar; recolhimento com o Módulo SEI Pro.
- `tools/fora-do-escopo.json` trava as ferramentas se um nome listado deixar de existir: cada apagamento atualiza a lista e o
  gerador do Firefox (`tools/gerar-pacote-firefox.mjs`, ignorado pelo git; mudança à mão no clone principal, anotada no plano).
- Conflito esperado com a outra sessão em `init.js`, `dist/manifest.json`, `sei-functions-pro.js`, `docs/mapa-do-legado.md`:
  tocar o mínimo, rebase antes de cada integração.

## 5. Abordagens consideradas

**A. Porte arquivo por arquivo, corte no fim** (a ordem sugerida no pedido: árvore, controle, fontes, corte). Simples de
acompanhar, mas a cadeia (o maior custo) só sai depois de portar ~8 mil linhas, inclusive o Controle, que depende da remoção do
Atividades.

**B. Fontes de dados e corte da carga cedo, porte por funcionalidade depois** (recomendada). Primeiro a limpeza sem porte, os
restos da árvore que são consumidores dos dados, a fonte nova do editor e o **corte da carga**; depois o resto, por frente. O
iframe deixa de carregar já no 4º plano; o ELEMENTO fica, só como operário por clique, até os pacotes que o usam serem portados,
e sai no último plano.

**C. Calço de compatibilidade**: o TS publica um `window.dadosProcessoPro` no formato antigo em toda janela, montado do cache, e
a cadeia é cortada sem mexer nos consumidores. É o corte mais rápido, mas prolonga a vida dos consumidores legados e espalha um
formato que queremos matar. Usado só onde vale a pena: na janela do editor, para os recursos TS que já leem esse formato (8.G).

## 6. Desenho por frente

Pacotes (proposta; nomes na decisão 9.7):

| Frente | O que entra | Pacote |
|---|---|---|
| A. Limpeza sem porte | apagar MORTAS (distribuição automática, `initGetConfigHost`/`loadScriptEntidade`, `checkBlankPageSEI`, `htmlCruArvorePro`, `literalArvorePro`, `initChangeUrl`, `getTypeSEI`, `getIsProcTrancado`, `initMergeAllAndamentosProcesso`…), as COBERTAS da árvore (menu rápido 14, anotação 21, painéis e efeitos 10, estilo antigo 2) e suas guardas; cortar as requisições automáticas sem consumidor (POST `procedimento_paginar` por pasta, GET `andamento_marcador_gerenciar`, `getLisDocsProcessoPro`) | — |
| B. Restos da árvore e do processo | numerar documentos, duas linhas, destacar não assinados, cores de marcadores na árvore; estilo do Consultar Andamento e dos Relacionados; aviso "consultas bloqueadas"; dica de assinatura; "Copiar para outro processo"; URL amigável; Enviar Processo: "Reabrir em data certa", "Remover marcadores" e "Remover atribuição" (`getActionsOnSendProcess`, `automaticActions`) e as unidades do `@`; urgência e trancado nos formulários de documento e de processo (`addUrgentPro`, `getCampoMarcaPro`, `confirmaDadosUrgencia`, `formControlerAlterarDocumento`, `formControlerAlterarProcesso`, ligados por `setNewDocDefault`, `setNewProcDefault`, `setHtmlProtocoloAlterar`), gravando pelo `sei-nucleo` em vez do iframe; hipóteses legais da página de opções; classe `newSEI`. Decisão do desenho: os escritores pelo iframe entram neste trabalho (sem eles o H2 não apaga o elemento); se o plano 2 ficar grande, Enviar Processo e formulários viram o plano 2b | `processo/` |
| C. Envio de documentos | arrastar e soltar na árvore (Dropzone, `uploaddocsexternos`, `sortbeforeupload`, `newdoc*`) e "Enviar documentos em processos" no Controle; função nova `receberDocumentoExterno` no `sei-nucleo` (hoje não há `documento_receber`), reaproveitando `ferramentas-pdf/src/ponte/enviarDocumento.ts` e `sei-nucleo/src/dominio/documento.ts`; sai o `dropzone.min.js` | `envio-documentos/` (novo) |
| D. Controle de Processos | conforme a decisão 9.1: barra de ações (`getNewTabProcesso`: nova aba, alterar tipo, não lido, reabertura…), marcas na lista (especificação, nomes de usuários, urgente/trancado, anotação), ícone e lista de acompanhamento especial (a grade usa), contador no ícone da aba (`contadoricone`), reabertura programada; esqueleto da coluna Prazos (`setControlePrazo`/`initControlePrazo`) para `prazos/`; `#processosSEIPro` (`initSortDivPanel`) para `ordem-paineis/`; corrige o nome do grupo de acompanhamento na grade | `controle-processos/` (novo), `prazos/`, `ordem-paineis/`, `grade-controle/` |
| E. Todas as telas (`sei-pro-all.js`) | ordenar/filtrar tabelas e Shift (`ordernartabela`); ferramentas da Pesquisa (copiar/baixar tabela, visualização rápida pelo link da linha, baixar documentos); rolagem infinita e remover paginação (decisão 9.2); itens e ordem do menu (`telas-sei/`, não o `menu-suspenso/`: o suspenso é um layout desligado por padrão); cor de marcador do usuário; caixas de seleção com busca e troca de unidade (`substituiselecao`, `trocaunidade`, inclusive o `sei-pro-visualizacao-chosen.js`); valores padrão de novo processo (VALDEFAULT); `initSlimPro` (interruptor e paleta) e `initToolbarOnTop` (barra de comandos fixa) para o `estilo-avancado/`; estilo antigo apagado | `telas-sei/` (novo), `menu-suspenso/`, `estilo-avancado/` |
| F. Barra da visualização | **(decidido no plano 8: um pacote só, `barra-documento/`, põe todos os botões; ver os Rulings do plano. Voltar a um botão por pacote é mecânico: a tabela `definicoes` em `pagina/botoes.ts` é a única fonte.)** Previsto: cada pacote TS põe o próprio botão (ações e documentos em lote, comparador, ferramentas de PDF, agente, histórico), como `termo-abertura/src/barra.ts`; o resto (hashcode, certidão de sigilo, campos dinâmicos de formulário, vídeo, zoom de imagem, parágrafos numerados, "Incluir Documento" do SEI 3, dicas nos botões) num pacote; nova aba/baixar HTML e DOCX/Google Docs para `exportar-documento/`; sai a injeção do `sei-functions-pro.js` inteiro no quadro da barra a cada clique (depois de prova ao vivo) | `barra-documento/` (novo), pacotes existentes |
| G. Fontes de dados | editor (8.G), data de recebimento, lista de usuários atribuíveis, escritores do editor (`updateDadosProcesso` → `alterarProcesso` do núcleo, por clique) | `processo/`, `editor/`, `sei-nucleo/` |
| H. Corte | H1: corte da carga (sai `initDadosProcesso`, a chamada do boot do editor, `checkDadosIframeProcessoPro` e a cadeia de leituras, a cópia em `sessionStorage`). H2: sai o elemento (`getCheckerProcessoPro`) e os arquivos legados inteiros | — |

### 6.1 Requisições no porte

| Hoje (legado) | No porte |
|---|---|
| cadeia: 7–9 cargas por abertura de processo e de editor | zero (cache do módulo + árvore na tela) |
| POST `procedimento_paginar` por pasta, GET `andamento_marcador_gerenciar` | zero (sem consumidor) |
| `acompanhamento_listar` relido a cada carga do Controle | cache com validade; releitura por clique (decisão 9.2) |
| remover paginação: N+1 POST por lista, automáticos, sem respeitar `disablequery` | decisão 9.2 (recomendado: botão "carregar todas as páginas") |
| rolagem infinita: 1 POST por página ao rolar | igual (equivale a "Próxima"), respeitando `disablequery` |
| visualização rápida da Pesquisa: 4 por documento | 1 (link `documento_visualizar` da linha) |
| envio em vários processos: ~P × (3 + 6N) + a árvore inteira no iframe | por clique, com confirmação; tipo escolhido uma vez por processo; sem a árvore inteira (decisão 9.3) |
| agrupar por datas: o andamento de cada processo, sem aviso | herdado pela grade; fora do porte (a grade já é TS) |

## 7. Dependências com a remoção do Atividades/Prescrições/Projetos

| Ponto | O que depende | Sem a remoção antes |
|---|---|---|
| H1 (corte da carga) | `ajaxDadosProcessoPro` → `setTipoPrescricaoProcesso`; painel de Prescrições lê `dadosProcessoPro`; `sei-pro-projetos.js:completeEtapa` chama `getDadosIframeProcessoPro` | dá para cortar mantendo `getDadosIframeProcessoPro` só como chamada sob demanda do Projetos antigo; as Prescrições perdem o tipo e os dados do processo (degradam) |
| D (Controle) | o Atividades chama `setSelectAllTr`, `updateTipSelectAll`, `initNewTabProcesso`, `orderDivPanel`, `initSortDivPanel`; botão "Nova Demanda" na barra | as funções ficam no legado só para o Atividades, sem uso do Controle |
| A/B (árvore) | `sticknoteUpdate`/`sticknoteEdit` (anotação legada) chamados pelo Atividades; `initAtividadesProcesso`, `initPanelPrescricaoProcesso` no boot da árvore | as funções do bilhete ficam até a remoção |
| E | relatório de bug do `sei-pro-all.js` (`dialogDebugScreen` do Atividades) | fica no carregador até a remoção |
| H2 (apagar os arquivos inteiros) | tudo acima | **não dá**: H2 vem depois da remoção |

## 8. Fontes de dados

### 8.G O editor

Hoje o boot TS do editor chama `getDadosIframeProcessoPro(id, 'editor')`, que repete a cadeia inteira dentro da janela do
editor. No lugar:
1. **Metadados** (especificação, tipo e id do tipo, nível, hipótese em texto, assuntos, interessados com id, observações da
   unidade e das outras, autuação): do cache do módulo, chave `processo/<host|login>/<id_procedimento da URL do editor>`,
   lido pelo content script do editor (`init_editor.js`, que tem `chrome.storage`) e acompanhado por `onChanged` na primeira
   abertura (o padrão `criarFonteDeCache` da capa). O módulo passa a gravar também o **número do processo** na entrada.
   Observações sem linhas `#` e campos personalizados (`txaTagsObservacoes`) saem das mesmas observações, pela regra do legado.
2. **Documentos, número e o link de gravação**: lidos ao vivo na árvore da janela que abriu o editor (`window.opener`, mesma
   origem), conferindo o id do processo. Se a janela fechou ou mudou de processo, fica o cache, e a lista de documentos falta.
3. **Lista parcial**: a árvore só tem as pastas abertas; com pastas fechadas, `#documento-ultimo`, `totaldocumentos` e
   `#documentoN` saem incompletos (decisão 9.4; recomendado: o diálogo de campos dinâmicos avisa e oferece "Carregar todos",
   por clique).
4. **Entrega**: o content script monta o objeto no formato antigo (`propProcesso`, `listDocumentos`, `listAndamento.processo`,
   `listAtribuicaoProcesso`) e entrega por `postMessage` ao bundle da página, que grava `window.dadosProcessoPro` (calço só
   aqui) e avisa os recursos; a espera de 9 s por sondagem vira promessa. Os recursos TS não mudam nesta etapa.
5. **Login para a chave**: `#lnkUsuarioSistema` da janela do editor, se existir; senão o da janela de origem (a conferir ao vivo).
   Sem login, sem cache (nunca procurar por prefixo de host: misturaria usuários).
6. **Gravações** (campos personalizados nas observações, `updateDadosProcesso`): `alterarProcesso` do `sei-nucleo`, por clique,
   com o link `procedimento_alterar` lido da árvore na hora (link assinado nunca vai para o cache).
7. `sessionStorage` só como reserva; sigiloso nunca (o módulo já não grava sigiloso no cache, e a cadeia também não rodava).

### 8.1 Outros campos

| Dado | Fonte nova |
|---|---|
| data de recebimento (`configDataRecebimentoPro`, capa "parado", exportação da grade) | hoje só o agrupar legado e a cadeia gravam essa chave, e os dois saem. Decisão do desenho: a grade TS, que já coleta os andamentos por processo para agrupar por recebimento (`grade-controle/src/modelo/andamentos.ts`, cache de 24 h), passa a gravar a chave no formato do legado ao coletar (tarefa do plano 6); o módulo `processo/` grava a partir do histórico completo quando ele é coletado. Sem coleta, nada automático (decisão 9.5) |
| lista de usuários atribuíveis (`Responsável:` no editor) | `optionsPro.arrayListUsersSEI` no `localStorage`, renovada pelo módulo quando o usuário abre a atribuição |
| hipóteses legais da página de opções | o módulo, aproveitando o HTML que `consultarDaArvore` já baixa (mesmos 2 POST a cada 12 h) |
| `listDocumentosAssinados` (data de assinatura), `tiposDocumentos`, `acompanhamentoEsp`, `selTipoProcedimento_select` | descartados (sem consumidor vivo; sob demanda, `listarOpcoes` do núcleo) |

## 9. Decisões (aprovadas em 07/12/2026: vale a recomendação de cada item)

1. **Lista nativa do Controle sem a grade aberta.** Recomendado: a grade TS é o caminho; o agrupar, filtro, quadro, CSV,
   remover paginação e ordenar do legado (~1,7 mil linhas, quase tudo já no `fora-do-escopo.json`) saem, e a lista nativa volta
   a ser a do SEI com só os realces leves da frente D. Alternativa: portar esses realces para a lista nativa também (dobra a
   frente D).
2. **Requisições automáticas herdadas.** Recomendado: remover paginação vira botão "carregar todas as páginas" (por clique);
   rolagem infinita fica (equivale a "Próxima") e passa a respeitar `disablequery`; `acompanhamento_listar` vira cache com
   releitura por clique; a reabertura programada mantém a checagem periódica (é a própria função).
3. **Envio de documentos em vários processos.** Recomendado: manter, por clique e com confirmação listando os processos; cada
   processo é aberto pelo link da própria linha (equivale a o usuário abri-lo, e pode registrar "recebido", como hoje); sem
   iframe e sem a árvore inteira. Alternativa: só na árvore do processo aberto (some do Controle).
4. **Editor com lista de documentos parcial.** Recomendado: zero requisição automática; "Carregar todos" por clique (8.G.3).
   Alternativa: 1 GET `procedimento_gerar_pdf` por abertura do editor (em vez dos 7 a 9 de hoje).
5. **Data de recebimento do processo aberto sem histórico coletado.** Recomendado: não buscar; o alerta de parado usa o que
   houver. Alternativa: 1 GET do histórico resumido quando `processoparado` estiver ligada.
6. **Portar ou descontinuar** (recomendação entre parênteses): distribuição automática (apagar: protótipo sem chamador);
   URL amigável (portar, submetendo a pesquisa rápida, zero requisição); "Reabrir em data certa" no Enviar Processo (portar);
   "Copiar para outro processo" (portar, pelo núcleo, sem a aba nova montada à mão); campos dinâmicos de formulário (sem página
   de ajuda; descontinuar); valores padrão de novo processo (hoje só roda no SEI 3; portar e ligar no 4/5); "Incluir Documento"
   na barra do SEI 3 e `repairLnkControleProcesso` (descontinuar); opções do SEI Pro dentro da tela Configurações do SEI
   (descontinuar: há a página de opções); visualização rápida e baixar documentos da Pesquisa (portar pelos links da linha);
   barra de comandos fixa (`initToolbarOnTop`; portar para o `estilo-avancado/`); regra SP/ANTT de consultas desligadas de
   fábrica (manter).
7. **Nomes dos pacotes novos**: `envio-documentos`, `controle-processos`, `telas-sei`, `barra-documento`.
8. **Ordem com a remoção do Atividades** (seção 7): recomendado fazer a remoção antes do H1, para cortar sem ponte; se vier
   depois, o H1 mantém `getDadosIframeProcessoPro` só para o Projetos antigo e as Prescrições degradam até a remoção.

Também aprovados: os escritores pelo iframe (Enviar Processo, urgência nos formulários) entram na frente B (plano 2, ou 2b se
crescer); a data de recebimento passa a ser gravada pela grade TS e pelo histórico do `processo/` (8.1); o calço
`window.dadosProcessoPro` existe só na janela do editor (8.G).

## 10. Divisão em planos (ordem recomendada)

| # | Plano | Frente | Pré-requisito | Fecha |
|---|---|---|---|---|
| 1 | Limpeza sem porte | A | — | MORTAS e COBERTAS da árvore; 3 requisições automáticas a menos. **Feito em 07/12/2026** (2 cortadas ao vivo; ver `docs/mapa-do-legado.md` 2.4) |
| 2 | Restos da árvore e do processo | B | 1 | numeração, duas linhas, não assinados, cores de marcadores, dica de assinatura, estilo dos nativos, aviso de consultas, URL amigável e hipóteses legais, em TS. **Feito em 07/12/2026** (ver `docs/mapa-do-legado.md` 2.4 e `processo/README.md`) |
| 2b | Escritores da frente B | B | 2 | Enviar Processo (remover marcadores/atribuição, reabrir em data certa, unidades do `@`); urgência e trancado nos formulários; Copiar para outro processo. Antes do plano 3. **Feito em 07/12/2026** (ver `docs/mapa-do-legado.md` 2.4 e `processo/README.md`, "Escritores da frente B") |
| 3 | Fontes de dados do editor | G | 2 | o editor sem a cadeia. **Feito em 09/12/2026, validado ao vivo nos três SEIs e no módulo** (ver `docs/mapa-do-legado.md` 2.4 e `editor/README.md`, "Dados do processo") |
| 3b | Remoção do Atividades, Projetos antigo e Prescrições | — | — | decisão 9.8: antes do H1. **Feito em 09/12/2026** (plano `docs/superpowers/plans/2026-12-09-remocao-atividades.md`; ver `docs/mapa-do-legado.md` 2.2) |
| 4 | Corte da carga (H1) | H1 | 2, 3 e 3b (a remoção, decisão 9.8, já feita) | a cadeia automática; ao vivo nos 3 SEIs. **Feito em 09/12/2026, validado ao vivo nos três SEIs** (plano `docs/superpowers/plans/2026-12-09-arvore-controle-p4-corte-carga.md`; ver `docs/mapa-do-legado.md` 2.4) |
| 5 | Envio de documentos | C | 1 | o upload sem iframe; sai o Dropzone. **Feito em 09/12/2026, validado ao vivo** (plano `docs/superpowers/plans/2026-12-09-arvore-controle-p5-envio-documentos.md`; pacote `envio-documentos/`; ver `docs/mapa-do-legado.md` 2.4) |
| 6 | Controle de Processos | D | 9.1, 9.2 | `sei-pro.js` sem uso do Controle. **Feito em 09/12/2026, validado ao vivo no SEI 5 e no SEI 3 (sem requisição automática nova; a checagem da reabertura programada só com a opção ligada), com ressalvas: o SEI SP não foi validado e a carga automática de todas as páginas do Controle virou clique na grade** (plano `docs/superpowers/plans/2026-12-09-arvore-controle-p6-controle-processos.md`; pacote `controle-processos/`; ver `docs/mapa-do-legado.md` 2.5) |
| 7 | Todas as telas | E | — | `sei-pro-all.js` apagado. **Feito em 09/12/2026, validado ao vivo no SEI 5 e no SEI 3, com ressalvas: a Pesquisa real, a rolagem infinita e o SEI SP não foram validados ao vivo; a troca de unidade, só no sei5-local** (plano `docs/superpowers/plans/2026-12-09-arvore-controle-p7-telas-sei.md`; pacote `telas-sei/`; ver `docs/mapa-do-legado.md` 2.5) |
| 8 | Barra da visualização | F | decisão da outra sessão | despachante e `init_visualizacao*.js`. **Feito em 09/12/2026, validado ao vivo no SEI 5 e no SEI 3 (documento interno e externo, cada botão; sem requisição automática nova), com ressalvas: vídeo, zoom de imagem, Google Docs e o SEI SP não foram validados ao vivo; a certidão só no SEI 5** (plano `docs/superpowers/plans/2026-12-09-arvore-controle-p8-barra-visualizacao.md`; pacote `barra-documento/`; ver `docs/mapa-do-legado.md` 2.4) |
| 9 | Apagar o elemento e os arquivos (H2) | H2 | 4–8 e a remoção do Atividades | `getCheckerProcessoPro`, os arquivos legados inteiros, cargas e manifest. **Feito em 09/12/2026, validado ao vivo no SEI 5 e no SEI 3 (nenhum `#frmCheckerProcessoPro` em nenhum quadro, console limpo, mesmas requisições da base), com ressalvas: o SEI SP e o Firefox não foram testados, e o upload real pela árvore só foi validado até a zona de queda** (plano `docs/superpowers/plans/2026-12-09-arvore-controle-p9-apagar-iframe.md`; 168 funções e 17 bibliotecas apagadas; ver `docs/mapa-do-legado.md` 2.4 e 4) |

Os planos 5 a 8 são independentes entre si e podem trocar de ordem. Cada plano termina apagando o legado que substituiu
(funções, `fora-do-escopo.json`, manifest/WAR, `init.js`) e atualizando `docs/mapa-do-legado.md`, `processo/README.md` (ou o
README do pacote) e as páginas de ajuda afetadas.

## 11. Como se prova

- Por plano: `npm run tipos`, `npm run verificar` e `npm run build` dos pacotes tocados; `node tools/check-dom-injection.mjs`;
  `node tools/patch-manifests.mjs --check`; `modulo-sei/tests/verificar-legados.ts`; testes com fixtures reais do SEI 3, 4.1 e 5.
- Grafo: depois de apagar, nenhum chamador restante (o mesmo grafo por `acorn` do inventário, incluindo `data-spro-click`).
- Ao vivo (harness `editor/vivo/`, perfil próprio, `SPRO_PORTA` próprio se a 9444 estiver em uso, encerrar só o Chrome
  que subiu, `bringToFront` o mínimo): SEI SP de treinamento (4.1.5, CK4), `sei5-local` (:8800, CK5) e `sei3-local` (:8310).
  Antes do H1, pelo CDP `Network`: abrir processo e editor não carrega `procedimento_trabalhar`, `procedimento_gerar_pdf`,
  `protocolo_pesquisar` nem histórico; campos dinâmicos, citação, link SEI em lote, marca de minuta e processo público
  preenchidos; nenhum `#frmCheckerProcessoPro` no DOM; console sem `[SEIPro] ... falhou` nem `ReferenceError`.

## 12. Riscos e o que fica para o construtor

- **Numeração no SEI 4.x** depende de uma classe que só o menu legado punha; com o menu cedido pode não achar documento
  (conferir ao vivo no plano 2).
- **Firefox**: com `initSortDivPanel` esvaziada pelo gerador, `#processosSEIPro` pode não nascer; conferir ao portar para o
  `ordem-paineis/`.
- **Colisão de nomes** no quadro da árvore (`checkProcessoSigiloso`): resolvida quando a árvore legada sair; até lá, não mexer.
- **Primeira abertura do editor** antes de a fatia chegar ao cache: esperar o `onChanged`, com prazo; sem dado, os recursos
  mostram o que já mostram hoje sem dados.
- Entrada de cache acima de 64 KB fica só em memória: o editor recorre à árvore da janela de origem.
- Fica com o construtor: a forma dos módulos internos de cada pacote, os testes e fixtures, a ordem das tarefas dentro de cada
  plano, e as marcas de cessão de cada pacote novo (`data-seipro-<pacote>`).
