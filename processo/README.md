# processo

Tudo o que o SEI Pro desenha em volta da árvore de um processo, em TypeScript: painéis abaixo da árvore, menu do documento,
capa com cards, histórico de tramitação em Gantt (com comparativo, CSV e impressão), filtro da árvore, título da aba, aviso de
documentos não assinados no Enviar Processo, edição de assuntos e interessados e a pesquisa dos processos de um interessado.
Desenho: `docs/superpowers/specs/2026-10-23-processo-design.md`; plano: `docs/superpowers/plans/2026-10-24-processo.md`.

## Estado

Etapas 1 a 5 concluídas, a etapa 6 (fechamento) feita e a etapa 7 (24/10/2026: título da aba, aviso de não assinados, edição de
assuntos e interessados, processos do interessado e a pele de post-it do modal da anotação) entregue; a rodada seguinte (24/10/2026) igualou os cabeçalhos dos painéis ao rótulo nativo "Consultar Andamento" e trocou o modal da anotação pela edição no próprio painel (ver "Escala de tamanhos" e a etapa 7, item 5). Em 26/10/2026 a tela "Personalizar menu rápido" foi portada (seção própria, com a auditoria do menu rápido). Base e painéis: base e painéis, menu da árvore,
andamentos e Gantt, capa e cards, filtro da árvore. Testadas ao vivo no SEI SP de treinamento (4.1.5, CK4), com todas as opções ligadas e com perfil limpo mais só as
opções do módulo. **O SEI 5 não foi exercitado ao vivo** (sem credencial utilizável sem login manual); só há teste com árvore
sintética no formato do 5 e leitura do fonte do 5.0.0. Entrega só no `dist/manifest.json` (Lab, MV3).

## Visão geral

Dois content scripts, ambos `all_frames` e no mundo isolado, só no `dist/manifest.json` do Lab:

| Bundle | Roda em | O que faz |
| --- | --- | --- |
| `js/init_processo_arvore.js` (`src/pagina/main.ts`, `document_start`) | quadro da árvore (`acao=procedimento_visualizar`) e janela de topo do processo (só para marcar a capa) | painéis, menu do documento, Gantt (modal), filtro da árvore, ponte de dados para a capa |
| `js/init_processo_capa.js` (`src/capa/main.ts`, `document_idle`) | quadro do visualizador que traz `#divArvoreHtml` | capa com cards, copiar resumo, QR, alerta de parado |

Os dois quadros não compartilham memória: o quadro da árvore é o dono da escrita (loja do processo, cache, coleta do histórico) e
a capa só lê o cache (`chrome.storage.onChanged`) e pede por evento. A árvore do processo é SEMPRE a que o quadro já tem na tela
(`lerArvore(paginaDe(document))`): nenhum recurso do módulo busca `procedimento_visualizar`, `arvore_montar` ou
`procedimento_atribuicao_cadastrar` (que gravam "Processo recebido"); o `build.mjs` reprova esses endereços. O histórico completo
só é coletado por clique (cache de 30 min).

## Estrutura

```
processo/
  build.mjs            esbuild (IIFE, ASCII) + portões: sem innerHTML & cia, sem endereços que gravam "Processo recebido"
  estatico/processo.css  CSS do módulo (vai DENTRO do bundle e entra numa <style>; tema do SEI, nunca do sistema)
  src/
    modelo/            SEM DOM: loja do processo (fatias com estado, cache, fila), textos, tipos, constantes, lista editável
                       (assuntos/interessados), pesquisador (busca incremental) e busca de processos do interessado
    repositorio.ts     cache em chrome.storage.local
    pagina/            quadro da árvore: main, árvore, contexto, leituras, operações, opções, marca (cessão do legado), titulo
      paineis/ modais/ painéis e edições (lupa.ts: assuntos e interessados; interessado.ts: processos do interessado;
                         paineis/anotacaoEditor.ts: editor da anotação no próprio painel, sem modal)
      menuDoc/ menu vertical e ícones fixos do documento
      personalizar/      tela "Personalizar menu rápido" (catálogo, modelo/armazenamento, modal, abertura) e a aplicação ao vivo (mudancas.ts)
      paineisVivos.ts    monta/tira os painéis conforme a personalização, ao vivo
      filtro/            filtro da árvore (modelo, DOM, barra)
      aviso/             aviso de não assinados no quadro do Enviar Processo (modelo, DOM, ligar)
      pastas/            fila de carregamento das pastas da árvore (fila.ts): usada pelo filtro e pelo "Verificar pastas" do aviso
    gantt/             modal do histórico: modelo, SVG, dica, comparativo, CSV/impressão, cache de 30 min
    capa/              capa e cards: dados, cards, resumo, QR próprio, parado, controle (vigia)
    ui/                casca do painel, glifos preenchidos (SVG próprio), esqueleto, erro com "Tentar de novo"
  tests/               tsx + linkedom (verificar-*.ts); fixtures reais em ../sei-nucleo/tests/fixtures
```

No núcleo (`sei-nucleo/src/dominio`): `painelProcesso.ts` (leituras e escritas dos painéis), `historico.ts` + `historicoSessao.ts`
(coleta do histórico completo com cache incremental e restauro da sessão), `passagens.ts` (passagens por unidade), e acréscimos
em `arvore.ts`/`processo.ts`. Em `sei-comum`: ícones novos em `ui/dom.ts` e `valorOpcaoLegada` exportada.

## Opções

Todas na página de opções (`opcoes-pagina/src/schema-dados.ts`, mantido à mão), gravadas em `chrome.storage.sync` (`dataValues`):

| Opção | Padrão | Efeito |
| --- | --- | --- |
| `infoarvore` | ligada | painéis abaixo da árvore (respeita também a personalização `configViewFlashPanelArvorePro`) |
| `menurapido` | ligada | menu do documento e do processo e ícones fixos (independente de `infoarvore`) |
| `filtroarvore` | ligada, só no Lab | lupa na fileira de ícones do topo da árvore que abre a barra de filtro (fechada por padrão). Decisão desta etapa: ligada porque só esconde linhas quando o usuário pede, não faz consulta nenhuma, é invisível ao SEI e vale só no pacote do Lab (testadores); quem não quiser desliga na página de opções |
| `processoparado` | 15 (dias; 0 desliga), só no Lab | destaque do card "Na unidade atual" na capa |
| `disablequery` | desligada | quando marcada, nenhuma consulta além do que a tela traz (painéis ficam com o que a árvore tem) |
| `naoassinados` | ligada (padrão do legado) | agora lida pelo módulo: o aviso de documentos não assinados no Enviar Processo (`pagina/aviso/`); desligada, nem o módulo nem o legado mostram o aviso |
| `reaberturaprogramada`, `citacaodoc`, `uploaddocsexternos`, `acoesemlote` | do legado | lidas, não definidas aqui |

O título da aba não tem opção própria (o legado também não tinha): vale sempre, menos com `disablequery` ligada (sem consulta
nenhuma, o título do SEI fica como está) e em processo sigiloso. Os filtros "Tramitados na unidade" e "De mesmo tipo" da pesquisa
do interessado são lembrados nas mesmas chaves do legado (`optionsPro`: `panelDadosArvoreInteressados_tramiteUnidade` e
`panelDadosArvoreInteressados_mesmaNatureza`).

A personalização do menu e dos painéis é a do legado (mesmas chaves do `localStorage`), para ninguém perder o que já escolheu.

## Chaves de storage

| Onde | Chave | Quem |
| --- | --- | --- |
| `chrome.storage.local` | `processo/<host\|login>/<idProcedimento>` | cache das fatias do processo, agora com `protocolo` e `unidade` (plano 3; o editor lê dali) (teto de 200 processos e 2 MB; entrada acima de 64 KB só em memória; sigiloso nunca grava) |
| `chrome.storage.local` | `processo-historico/<host\|login>/<idProcedimento>` | histórico completo coletado por clique (30 min; até 900 KB por entrada, 12 processos, 24 h) |
| `localStorage` do SEI | `seiProHistoricoRestauro` | pendência de restauro da paginação do histórico (10 min) |
| `localStorage` do SEI | `configViewFlashPanelArvorePro`, `optionsPro` (`panelDadosArvorePro_<tipo>`, `optionsFlashMenu_*`), `configViewFlashMenuPro`, `configViewFlashDocMenuPro`, `configViewFlashDocArvorePro` | personalização do legado: lida pelo menu e pelos painéis e GRAVADA pela tela "Personalizar menu rápido" (mesmos formatos; ver a seção própria) e pelos painéis recolhidos |
| `localStorage` do SEI | `processo/pasta-tamanho/<host>` | quantos protocolos cabem numa pasta da árvore (inteiro, aprendido das pastas carregadas; a capa estima o total de documentos com ele) |
| `localStorage` do SEI | `optionsPro.sumDocsPasta` | SÓ LEITURA: o tamanho que o contador de documentos do legado guarda (só quando passa de 20); último recurso do tamanho da pasta |
| `localStorage` do SEI | `configDataRecebimentoPro` | data de recebimento: o legado a guardava; desde o plano 3 (09/12/2026) o `processo/` a GRAVA ao guardar o histórico completo (`src/pagina/recebimento.ts`, mesmo formato). Alimenta o alerta de parado, a grade e o editor. A gravação pela grade é do plano 6 |
| `localStorage` do SEI | `optionsPro.arrayListUsersSEI` | lista de usuários da unidade; o `processo/` a renova ao ler a atribuição (plano 3), para o editor ("Responsável:") |

O filtro da árvore NÃO persiste nada (o estado vive na tela; recarregar a árvore volta ao filtro limpo e à barra fechada).

## Cessão do legado (atributos `data-seipro-processo-*`)

Cada peça do legado cede por um atributo no `<html>`, posto em `document_start` (síncrono, antes de o legado olhar), para cada
etapa poder ceder sem desligar as outras:

| Atributo | Posto em | O que o legado deixa de fazer (`dist/js/…`) |
| --- | --- | --- |
| `data-seipro-processo-paineis` | quadro da árvore | `sei-pro-arvore.js`: só `setAtividadesProcesso` (preenche o espaço do módulo). Antes, o `stylePanelArvore` já não desenhava o painel legado de Atribuição em caso nenhum; a guarda dele, a de `setDadosProcessoArvore` e a de `getDadosAnotacao` saíram em 07/12/2026 (plano 1), e o próprio `stylePanelArvore` foi apagado no plano 2 |
| `data-seipro-processo-menu` | quadro da árvore | nada hoje: `initToolbarDocs`, `setToolbarDocs`, `getToolbarPro`, `addIconActionsArvore` e `menuCedidoPro()`, que a guardavam, foram apagados em 07/12/2026 (plano 1); o atributo segue posto pelo módulo, e o legado só escuta o evento `seipro-processo-menu` |
| `data-seipro-processo-gantt` | quadro da árvore | `sei-functions-pro.js`: `initGanttHistoryProc` dispara `spro-processo-gantt-abrir` e sai (sem frappe-gantt nem jmespath) |
| `data-seipro-processo-titulo` | janela de topo (`acao=procedimento_trabalhar`, `document_start`) | `sei-functions-pro.js`: `updateTitlePage`, modo `processo`, não grava mais o `<title>` (o modo `editor` segue do legado; o `updateUrlPage` da URL amigável foi apagado no plano 2 e a URL amigável é de `pagina/urlAmigavel.ts`) |
| `data-seipro-processo-aviso` | janela de topo (idem) | nada hoje: `initCheckNaoAssinados`, `boxCheckNaoAssinados` e o `getActionsOnSendProcess` que os chamava foram apagados de `dist/js` no plano 2b (07/12/2026); o atributo segue posto pelo módulo |

O filtro da árvore não cede nada (não havia equivalente no legado) e só põe `data-spro-f-oculto` nas linhas que esconde.
Outros sinais entre peças (diagnóstico e ponte): `data-spro-capa-estado`, `data-spro-capa-coleta`, `data-spro-capa-contagem` ("Contar tudo"), `data-spro-pm-pedido` (+ evento
`seipro-processo-menu`), `data-spro-slot="atividades"`, `data-spro-tema`.

## O que sobra no legado

> **Atualização de 09/12/2026 (plano 9, apagar o elemento):** `getCheckerProcessoPro` e o `#frmCheckerProcessoPro` foram apagados, junto com as
> funções que só ele alimentava (168 no total) e os arquivos legados sem uso. As Ações em lote legadas saíram: o menu da árvore agora só dispara o
> evento `spro-acoes-lote-abrir`, que o pacote `acoes-lote/` escuta. As menções ao elemento nas atualizações e nos históricos abaixo descrevem o que
> existia antes. Lista do que ficou e por quê: `docs/mapa-do-legado.md` 2.4.

> **Atualização de 09/12/2026 (plano 4, corte da carga, H1):** a cadeia automática do iframe oculto saiu. `initDadosProcesso` e as 17 funções que
> só ela chamava (`getDadosIframeProcessoPro`, `checkDadosIframeProcessoPro`, `getDadosProcessoPro`, `getLinksProcessoPro`, `getLinksArvorePro`,
> `getDadosPesquisaPro`, `getListaAtribuicaoProcesso`, `marcarProcessoSigilosoPro`, `ajaxDadosProcessoPro`, `ajaxDadosDocumentosPro`,
> `checkDadosIframeDocumentosPro`, `arrayDadosIframeDocumentosPro`, `getDadosAndamentoPro`, `setHistoryProcessosPro`, `updateTitlePage`,
> `getPartesTituloEditorPro`, `reverseArray`) foram apagadas: abrir o processo não monta mais o `#frmCheckerProcessoPro` nem dispara
> `procedimento_gerar_pdf`, `protocolo_pesquisar`, `procedimento_consultar_historico`, `procedimento_atribuicao_cadastrar` e as cargas repetidas de
> `procedimento_trabalhar`/`procedimento_alterar`. `dadosProcessoPro` só existe preenchido na janela do editor (calço do plano 3). O elemento
> (`getCheckerProcessoPro`) continua, só para as funções por clique que sobram (`updateDadosArvore*`, `updateDadosProcesso`, `batchActionsPro`,
> `openDialogDoc`, upload pela árvore e as do Controle), e sai no plano 9. Os consumidores que restam e o que acontece com cada um estão em
> `docs/superpowers/plans/2026-12-09-arvore-controle-p4-corte-carga.md`; o texto abaixo é o histórico até o plano 3, inclusive as listas de consumidores; os nomes ~~riscados~~ nelas foram apagados no plano 4 (e `updateTitlePage`, que também saiu, dava o título do editor, hoje de `editor/src/pagina/dados.ts`).

O iframe oculto `#frmCheckerProcessoPro` (`initDadosProcesso`, `sei-pro.js:928`, chamado por `initSeiPro`) e a cadeia
`dadosProcessoPro` NÃO foram desligados. A etapa 7 tirou mais dois consumidores (o título da aba e o aviso de não assinados) e a
conta foi refeita função a função (`grep` em `dist/js` por `dadosProcessoPro`, `getDadosIframeProcessoPro`, `frmCheckerProcessoPro`,
24/10/2026). **Sobram consumidores; por isso a cadeia continua.** O módulo novo não depende dela (painéis, capa, título, aviso, edições
e pesquisa leem a árvore da tela, a loja e o cache), e com o módulo ativo ela só carrega o que os consumidores abaixo pedem.

Quem cria o iframe: `initDadosProcesso` (modo `processo`, sempre, a não ser com `disablequery`) e, por pedido, `getDadosIframeProcessoPro`
de Favoritos (`favorites`), do Editor (`editor`) e de Projetos (`projeto`). Consumidores que sobram (função, arquivo):

| Consumidor | Onde lê `dadosProcessoPro` | Observação |
| --- | --- | --- |
| Editor | núcleo TS do editor (`editor/src/nucleo/campos-dinamicos.ts`, no lugar de `arrayDadosEditor`, `replaceDadosEditor`, `camposDinamicosProcesso` e `sumTagValue`, apagados em 06/12/2026) e os recursos `dados-processo`, `citacao`, `escrita-interativa`, `link-sei-lote`, `minuta-watermark` e `processo-publico` leem `window.dadosProcessoPro`; `sei-functions-pro.js`: ~~`openCamposDinamicosForm`~~, `getInteressadosProcesso`, ~~`getListaAtribuicaoProcesso`~~, título do editor (`updateTitlePage`, modo `editor`) | janela do editor, outro documento: o módulo não roda lá |
| Edição legada de dados do processo | `updateDadosArvore*` (Iframe, Mult), ~~`updateDadosProcesso`~~, `getSelectHipoteseLegal`, `getHipoteseLegal`, (o `addUrgenteProcessoPro` saiu com as Prescrições, em 09/12/2026) | chamada pelas Ações em lote; `editDadosArvorePro_`, `formControlerAlterarProcesso`, `getIsProcUrgente` e `confirmaDadosUrgencia` saíram no plano 2b |
| Lista de documentos e Ações em lote | `getListDocumentosArvore`, ~~`checkDadosIframeDocumentosPro`~~, ~~`arrayDadosIframeDocumentosPro`~~, `getBatchActionsPro`, `fillDocumentosActionsPro`, `refreshDocumentosActionsPro`, `getDocumentosActions`, `resetDocsActions`, `openDialogDoc`, `setAppendIconsDocumentosActions` | o aviso antigo de não assinados (`initCheckNaoAssinados`) foi apagado no plano 2b |
| Histórico legado | `mergeAllAndamentosProcesso`, ~~`setHistoryProcessosPro`~~ (opção `historicoproc`), ~~`getDadosAndamentoPro`~~, `getBlocoProcessoHistorico`/`initBlocoProcessoHistorico`, `getDataRecebimentoPro` (esta alimenta o `configDataRecebimentoPro` que a capa nova lê) | o Gantt e os cards já usam o leitor do núcleo |
| Controle de processos e pesquisa | `getDadosProcedimentosControlar`, `initCheckDadosProcedimentos`, `newTabDadosProcedimentosControlar`, `breakDadosProcedimentosControlar`, ~~`getDadosPesquisaPro`~~ | |
| ~~Atividades, prescrição, projetos~~ | removidos em 09/12/2026 (`sei-pro-atividades.js`, `sei-pro-prescricoes.js`, `sei-pro-projetos.js`, `checkTipoPrescricaoProcesso`, `updateSelectConcluirProjetoEtapa`) | deixaram de ser consumidores da cadeia |
| Upload pela árvore | `sei-pro.js`: `iniciarUploadArvoreProcessoPro`, `loadIframeProcessUpload`, `setUploadFilesInProcess` | |
| Outros | ~~`getLinksProcessoPro`~~, `getAjaxListaAtribuicao`, `setSessionProcessosPro`/`pullDadosProcessoSession`, `getLinksArvore` (árvore; o `initPanelPrescricaoProcesso` saiu em 09/12/2026) | |

Saíram da lista nesta etapa: o título da aba (modo `processo` de `updateTitlePage`), o aviso de não assinados do Enviar Processo
(`initCheckNaoAssinados`, que também coletava o histórico completo sozinho) e a pesquisa "processos do interessado"
(`getDadosInteressadosArvore`, que carregava `protocolo_pesquisar` no iframe oculto; apagada em 07/12/2026): esta última já estava sem chamador, porque
o painel legado de Interessados (que a chamava) cede por `data-seipro-processo-paineis`.

Também seguem do legado: `jquery.toolbar` e as janelas "Enviar documento externo" e "Ações em lote" (a "Personalizar menu" virou tela do módulo em 26/10/2026; o modal antigo só abre sem o módulo). "Copiar para outro processo" (`dialogCopyNewDoc`), os extras do Enviar Processo, as marcas de urgência e trancado nos formulários e o bloco Protocolo saíram no plano 2b (ver abaixo). Saíram do legado no plano 2 (07/12/2026) e vivem neste pacote, ver "Restos da árvore (plano 2)": a numeração, as duas linhas, o destaque de não assinados, as cores dos marcadores, a dica de assinatura, o estilo do Consultar Andamento e dos Relacionados, o aviso "Bloqueada consultas adicionais", a URL amigável, as hipóteses legais e a classe `newSEI` da árvore.

Limpeza do plano 1 (07/12/2026, `dist/js/sei-pro-arvore.js`, `sei-pro.js`, `sei-pro-all.js`, `sei-functions-pro.js`): saíram o menu rápido legado
(`initToolbarDocs`, `setToolbarDocs`, `getToolbarPro`, `actionToolbarPro`, `actionToolbarDocs`, `updateLinksToolbar`, `callActionsArvore`,
`addIconActionsArvore`, `getActionsArvore` e afins), os painéis legados (Interessados, Atribuição, `initDadosProcessoArvore*`), os efeitos
(`setDadosProcessoArvore*`, `initAnchorImg`) e a leitura e o desenho automáticos da anotação legada (`getDadosAnotacao`, `setDadosAnotacao` e os auxiliares `sticknoteCheck`, `sticknoteToggleCheck`, `sticknotePriority`, `sticknoteSetDate`, `sticknoteSetDateKey`, `sticknoteSaveDate`, `removeFormatting`, `checkLimitTextArvore`), mais funções sem chamador. As funções de edição da anotação (`sticknoteEdit`, `sticknoteUpdate`, `sticknoteSave`, `sticknoteRemove` e afins) ficam no `sei-pro-arvore.js` só porque o `sei-pro-atividades.js` as chama, até o Atividades sair. (Essas funções de edição saíram em 09/12/2026, com o Atividades.)
Cortes de requisição: o POST `procedimento_paginar` extra por pasta aberta (`getLinksArvorePasta`: 2 para 1, só o do SEI) e o GET
`andamento_marcador_gerenciar` do legado (`getDataMarcadorProcesso`: 2 para 1 no SEI 5 e no SEI 3 locais; o que sobra é do painel Marcador deste módulo).
Com o módulo, sem mudança visível e sem erro no console, em todos os quadros, no SEI 4.1.5, no 5.0 e no 3.1 (validado ao vivo).
Os links dos documentos de uma pasta aberta depois (de que o "Abrir em nova aba" e os botões de baixar HTML/DOCX dependem) passaram a
ser lidos do `#ifrPasta` que o SEI já carregou (`guardarLinksPastaArvorePro`), no lugar do POST apagado (validado ao vivo no SEI 4.1.5).

## Restos da árvore (plano 2, 07/12/2026)

Os restos da árvore que o legado ainda decorava foram portados para este pacote e apagados de `dist/js` (plano 2 da frente B,
`docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md`). Todos rodam no quadro da árvore, sem requisição nova
(só o DOM que o SEI já entregou), e só quando este pacote decora (sem módulo na página).

| Peça | Arquivo | Opção |
| --- | --- | --- |
| Numeração dos documentos | `src/pagina/decoracao/numeracao.ts` | `numerar_documentos` |
| Duas linhas (nome e, abaixo, recuo e número SEI) | `decoracao/duasLinhas.ts` | `duaslinhas` |
| Destaque de não assinados | `decoracao/naoAssinados.ts` | `destacarnaoassinados` |
| Cores dos marcadores na árvore | `decoracao/coresMarcadores.ts` | `coresmarcadores` |
| Dica dos ícones de assinatura | `decoracao/dicaAssinatura.ts` | (sempre) |
| Número SEI do documento (modelo do núcleo, com recuo para o rótulo) | `decoracao/numeroDoDocumento.ts` | |
| Estilo do Consultar Andamento e dos Relacionados, aviso "Bloqueada consultas adicionais", classe `newSEI` | `src/pagina/nativos.ts` | `infoarvore` (e `disablequery` para o aviso) |
| URL amigável (`#protocolo@número`) | `src/pagina/urlAmigavel.ts` e `pesquisa-rapida/src/amigavel.ts` | `urlamigavel` |
| Hipóteses legais (lista da página de opções) | `src/pagina/hipoteses.ts` | |

`decoracao/ligar.ts` liga os decoradores: uma passada ao chegar a árvore, outra a cada pasta aberta depois (`#ifrPasta`, SEI 4.1) e
outra a cada mudança de `#divArvore`, com espera de 150 ms e o observador desligado durante a passada; rodar duas vezes deixa o DOM
igual ao de uma. A numeração e as duas linhas usam âncoras de documento por `id` (`anchor<id>`/`anchorImg<id>`), que valem no SEI 3,
4.1 e 5; o tamanho da pasta é o mesmo da capa (`processo/pasta-tamanho/<host>`). O `#frmCheckerProcessoPro` não é decorado.
As opções vêm de `sei-comum/src/opcoes/legadas.ts` (`opcaoLegadaMarcada` para as desligadas de fábrica, `opcaoLegadaLigada` para as ligadas).

- Hipóteses legais: a lista fica em `listasSei` (`chrome.storage.local`, por endereço do SEI) e é a página de opções que a lê
  (`opcoes-pagina/src/listas.ts`). São 2 POST (nível 1 e 2) só com o cache de 12 h vencido, pelo `consultarDaArvore` do núcleo.
- URL amigável: a pesquisa rápida (`pesquisa-rapida/src/amigavel.ts`) lê o hash `#protocolo@número` e envia o formulário nativo
  (`#frmProtocoloPesquisaRapida`) uma vez; funciona mesmo com `urlamigavel` desligada. O endereço usa o caminho da instalação do SEI
  (não fixa `/sei/`), nunca leva `acao=` nem `infra_hash` e só troca o endereço (preserva um hash de outro uso, como
  `#&acao_pro=duplicar_documento`).

### Números ao vivo (Task 7, 07/12/2026, linha de base `aca5f89f` contra `882b1a2d`; SEI SP 4.1.5, sei5-local e sei3-local)

- Numeração: passa a aparecer no SEI 4.1 (antes: nenhuma; 61..74 nos 14 documentos visíveis e 1..20 com a pasta aberta, no SP). Igual no SEI 5 e no SEI 3.
- Requisições por `acao=` iguais à linha de base em todas as fases medidas (abertura do processo, dica, URL, pasta aberta, hipóteses,
  `infoarvore`), nos três SEIs: nenhuma requisição nova.
- Colar um endereço amigável (SP): 1 POST `protocolo_pesquisa_rapida` do formulário nativo e nenhum XHR POST (antes: XHR POST por fora e
  navegação); o mesmo com a opção ligada ou desligada.
- Hipóteses legais (SP): 2 POST só com o cache de 12 h vencido; na abertura seguinte, 0. Nos SEIs locais a lista vem vazia e não marca horário, então são 2 POST a cada abertura (igual ao legado).
- Duas linhas: número em todos os documentos (14/14 no SP, inclusive os rótulos sem parênteses); ícones e estrela na segunda linha, como no legado.
- Console sem erro novo em todos os quadros; nenhuma decoração dentro de `#frmCheckerProcessoPro`.

### Mudanças deliberadas em relação ao legado

- Processos Relacionados: o texto mantém os acentos e mostra só o primeiro argumento do tooltip (o legado juntava o título); o item fica cinza (era preto).
- Aviso "Bloqueada consultas adicionais": o texto do clique diz "ativar" (o legado dizia "desativar", invertido); o clique grava a opção e
  recarrega só a árvore, sem a confirmação e sem recarregar a página toda. `forceOnLoadBodyPage` e `enableConsultasExtras` foram apagadas.
- URL amigável: o diretório segue a instalação; o histórico usa `replaceState` (o Voltar/Avançar quem move são os quadros do SEI, e o
  endereço os acompanha, sem entrada duplicada); o Voltar nunca abre uma pasta fechada; documento sem número legível deixa o endereço só com o processo.
- Dica de assinatura: o balão é do próprio pacote (`.spro-dica`, `position: fixed`), no lugar do `#divInfraTooltip`; some ao tirar o mouse (não fecha por si só se o ícone for removido com o mouse em cima).
- Duas linhas: o número aparece sem parênteses (o legado deixava os que o rótulo trazia entre parênteses).
- Sem a guarda de janela auxiliar (numeração, duas linhas e aviso valem em qualquer quadro da árvore onde o pacote decora).

### Módulos antigos e favoritos congelados

Os SEIs com um Módulo SEI Pro antigo no servidor perdem estas peças até o pacote do módulo ser refeito: o legado apagado não volta (os pacotes de marca
são congelados, regra 4.1 do `docs/mapa-do-legado.md`) e, com o módulo na página, a cópia da extensão cede. O pacote antigo e congelado de
favoritos ainda põe a estrela antes da quebra das duas linhas (os ícones ficam certos); só o favoritos novo corrige.

O e2e do módulo (`modulo-sei/tests/e2e/linha-de-base.json`) contava o `.iconDadosProcesso` na tela do processo (era o ícone que o
`stylePanelArvore` punha no Consultar Andamento); agora esse ícone é um SVG (`.spro-nat-icone`) e a expectativa saiu do arquivo.

## Escritores da frente B (plano 2b, 07/12/2026)

Os escritores que o legado fazia pelo iframe oculto ou por link montado à mão foram portados e apagados de `dist/js`
(`getActionsOnSendProcess`, `automaticActions`, `dialogCopyNewDoc`, `setInteressadosSend` e afins, `addUrgentPro`,
`formControlerAlterarProcesso` e o diálogo antigo `editDadosArvorePro_`). Tudo grava pelo `sei-nucleo`, com link colhido do
DOM, só por ação do usuário, e só quando este pacote decora (sem módulo na página).

| Peça | Arquivo | Escreve |
| --- | --- | --- |
| Remover marcadores, remover atribuição, reabrir em data certa | `src/pagina/enviar/extras.ts` | `removerMarcadores`, `atribuirProcesso(null)` e a ponte `quadro/ponteReabrir.ts` |
| Unidades do `@` no Enviar | `src/pagina/enviar/unidadesArroba.ts` | nada (só preenche o destino) |
| Marcas de urgência e trancado (documento e processo) | `src/pagina/formularios/marcas.ts` | `registrarAndamento` (só no processo) |
| Bloco "Protocolo / Data de Autuação" | `src/pagina/formularios/protocolo.ts` | nada |
| Copiar para outro processo | `src/pagina/menuDoc/copiarPara.ts` | `copiarDocumentoPara` |
| Segurar o envio, núcleo ancorado na árvore do topo | `src/pagina/quadro/escrita.ts` | |

### Desenho: escrever antes do envio

As telas do Enviar e dos formulários moram no quadro do visualizador, que navega ao enviar ou salvar e leva o content script
junto. Por isso toda escrita roda ANTES do envio nativo: o `submit` é segurado (só se a validação do SEI passou e há o que
fazer), as escritas correm pelo núcleo (um `SeiDaPagina` ancorado na árvore da janela de topo, mesma origem, sem requisição para
achar o processo) e o envio nativo é refeito com o mesmo botão (`requestSubmit(submitter)`; o `sbmEnviar` ou `btnSalvar` vai no
POST). Enviar recusado pelo SEI (sem unidade de destino) não roda nenhuma remoção. Clique duplo ou Enter repetido fazem uma
rodada só. O Salvar do Alterar Processo é `type="button"` (sem evento `submit`): o clique é pego na captura, um `submit`
sintético faz o `onsubmit` do SEI validar, e depois o botão é clicado de novo.

### Mudanças deliberadas em relação ao legado

- As caixas e os campos novos não têm `name`: não vão no POST do SEI.
- Escrita antes do envio, com pergunta na falha: se uma escrita falha, o usuário escolhe entre "Enviar mesmo assim" e "Voltar". A
  pergunta lista o que já foi removido (por exemplo "Os marcadores já foram removidos."), porque cada caixa é independente. O
  legado corria as escritas soltas, ao mesmo tempo que o envio, e o processo saía em silêncio.
- "Reabrir processo em data certa" só aparece no SEI 3. O SEI 4.1 e o 5 têm a "Reabertura programada" nativa na mesma tela,
  feita pelo servidor (`txtPrazoReaberturaProgramada` no `procedimento_enviar.php` do 5; o do 3 não tem). No SEI 3 a caixa abre
  o modal do acompanhamento especial lendo o acompanhamento atual: 1 GET por marcação (o mesmo do legado).
- Copiar para outro processo copia direto pelo núcleo, sem aba nova e sem abrir o editor. No fim mostra "Documento copiado
  para o processo X (nº SEI Y)" com o botão "Abrir processo de destino", que abre em aba nova o link assinado colhido da
  pesquisa rápida. Destino igual à origem, inexistente, sigiloso ou sem o tipo na unidade: mensagem clara e nada criado.
  X e Esc ficam travados durante a cópia.
- As unidades do `@` valem 30 s (eram 120 s) e só preenchem o Enviar aberto pela barra do documento do mesmo processo.
- O andamento "Adicionada/Removida marca de urgência no processo" passa a ser gravado ao salvar o Alterar Processo, só se a
  urgência mudou (mudar e desfazer não grava). O andamento é gravado ANTES de salvar e fica gravado mesmo se o servidor recusar
  o Alterar Processo (por exemplo, tipo vazio): é inerente a escrever antes do envio nativo. O legado nunca gravou andamento ao marcar a urgência de um DOCUMENTO, e isto
  continua assim (o documento só muda o texto do campo).
- O trancado só existe no SEI Pro Lab, como antes.

### Requisições por ação (validado ao vivo, 07/12/2026)

| Ação | Requisições | Orçamento |
| --- | --- | --- |
| Remover atribuição | 1 GET + 1 POST | igual ao legado |
| Remover marcadores | 1 GET, e 1 POST só se houver marcador | igual |
| Andamento da urgência do processo | 1 GET + 1 POST, só se a marca mudou | igual |
| Reabrir em data certa (SEI 3) | 1 GET ao marcar; ao gravar, GET + POST + 1 releitura | igual ao legado, mais a releitura |
| Unidades do `@`, bloco Protocolo | 0 | 0 |
| Abrir Enviar, Alterar Processo, Alterar Documento | 1 GET cada, como na linha de base | sem novas |
| Copiar para outro processo | **8** (pesquisa, árvore do destino, alteração do original, escolher tipo GET + 2 POST, cadastro, releitura) | o plano previa 7 |

O orçamento da cópia é 8, não 7: quando a tela Escolher Tipo vem só com os mais usados, o núcleo faz um POST a mais ("todos os
tipos"), o mesmo caminho do duplicar. É a mesma ordem do legado, que fazia cerca de 8 e ainda carregava a aba nova. No SEI 3 a
sequência também é de 8 (escolher tipo GET + POST, cadastro GET + POST). Medido no sei5 local (5.0.0) e no sei3 local.

### Validação ao vivo (SEI SP 4.1.5 só abertura de telas; sei5-local e sei3-local com escrita)

- Enviar com as duas caixas: o processo chega ao destino sem marcador e sem atribuição (conferido no banco nos dois locais).
  Enviar sem destino: alerta nativo, 0 requisição, nada removido. Falha forçada no POST da atribuição: pergunta com "Voltar" e
  "Enviar mesmo assim"; "Voltar" não envia.
- Urgência: salvar com mudança grava 1 andamento; salvar sem mudar ou mudar e desfazer, 0. Formulário inválido com urgência
  mudada: alerta nativo do SEI, 0 requisição, 0 andamento.
- Copiar: cópia criada no destino nos dois locais, aviso e botão corretos, nenhum editor nem aba automática.
- Contagens por ação (abrir processo, Enviar, Alterar Processo, clicar documento, Alterar Documento) idênticas à linha de base
  nos três SEIs; console sem erro novo; nada carrega em `#frmCheckerProcessoPro` pelas peças novas.
- A validação achou três regressões, já corrigidas e conferidas de novo: o estilo do módulo não era injetado nos quadros de
  formulário (`1315ebf8`); "Reabrir em data certa" não abria o modal no SEI 3 (`38619077`); copiar falhava no SEI 3 e o
  acompanhamento especial não funcionava no SEI 3 (`be7deb60`, `c93cc615`, `cf6eb169`, no núcleo).

### Limites e módulos antigos

- Ao gravar, o andamento da urgência vem antes de o servidor aceitar o Alterar Processo: se o servidor recusar o formulário
  depois (por exemplo, tipo vazio), o andamento fica gravado e a descrição não muda. É inerente a "escrever antes do envio".
- O "trancado" fora do SEI Pro Lab não foi medido ao vivo (só a presença no Lab).
- **Pacotes com o núcleo embutido.** O agente, o comparador, documentos em lote, termo de abertura, grade do controle e
  processos em lote embutem o `sei-nucleo` no próprio bundle, e só recebem as correções do SEI 3 (escolha do tipo do
  documento por `documento_gerar`, acompanhamento especial por `acompanhamento_cadastrar`, grupos do acompanhamento) no
  próximo build de cada um. Até lá, copiar, duplicar e acompanhamento nesses pacotes seguem como antes no SEI 3.
- Os SEIs com um Módulo SEI Pro antigo no servidor perdem estas peças até o pacote do módulo ser refeito: o legado apagado não
  volta e, com o módulo na página, a cópia da extensão cede (mesma regra da seção "Módulos antigos e favoritos congelados").

## Limites conhecidos

- SEI 5: não exercitado ao vivo (a árvore sintética no formato do 5 e o fonte do 5.0.0 estão nos testes). Só o SEI SP 4.1.5.
- Entrega só no Lab MV3: os manifests derivados (oficial, whitelabels, Firefox) não têm o módulo, e as opções novas só aparecem no Lab.
- Filtro da árvore: ao filtrar, a fila de pastas abre as pastas fechadas uma por vez (ver "Fila de pastas"); a
  linha de um processo anexado/relacionado nunca é escondida; "Não assinados" mostra os documentos do editor da unidade do usuário
  (a unidade geradora só vem no SEI 4+; sem ela vale o documento); os chips somam (um ou outro) e a busca restringe; o estado não
  sobrevive à recarga da árvore.
- Cards e filtro contam o que a árvore tem na tela. O "Bloco interno" só aparece depois de consultado no painel (ou coletado pelo Gantt).
- Histórico completo: cada coleta muda o estado do "Consultar Andamento" na sessão do SEI (o módulo restaura); em processo com
  milhares de andamentos há dezenas de POSTs (progresso e cancelamento existem).
- Edição: o nível sigiloso não se define por aqui. Assuntos e interessados se editam (adicionar e retirar), mas não se criam contatos
  nem assuntos novos (só os que a pesquisa do SEI devolve); item acrescentado por OUTRA unidade não sai (regra da tela nativa).
  Detalhes em "Divergências e pendências" e na etapa 7.
- Modo escuro antigo (`dark-mode` no corpo, sem Estilo Avançado) não foi visto ao vivo; o `data-tema` segue o mesmo teste dos painéis.
- O primeiro processo aberto num perfil novo, com todas as opções do legado ligadas, às vezes demora até ~3 s para os painéis (a
  variação é do servidor do SEI: 0,6 a 3,1 s em 4 medições); com a sessão aquecida, 0,3 a 0,5 s.

## Como testar

```
cd processo && npm run tipos && npm run verificar && npm run build   # build = verificar + gera os dois bundles em ../dist/js
cd ../sei-nucleo && npm run tipos && npm run verificar
cd ../opcoes-pagina && npm run tipos && npm run build                # build = verificar + dist/html/options.js
```

Portões na raiz do repositório (a pasta `tools/` é ignorada pelo git: ver "Alteração necessária em `tools/`"):
`node tools/check-dom-injection.mjs` e `node tools/patch-manifests.mjs --check`.

Ao vivo (SEI SP de treinamento 4.1.5, unidade TESTE; nunca enviar, tramitar nem concluir processo): Chrome for Testing com
`puppeteer.launch({ enableExtensions: true, pipe: true, ignoreDefaultArgs: ["--disable-extensions"], args: ["--remote-debugging-port=PORTA"] })`
e `browser.installExtension("<repo>/dist")`; ligar as opções abrindo `chrome-extension://<id>/html/options.html` e gravando
`chrome.storage.sync.set({ dataValues: JSON.stringify([{ configGeral: [{ name, value }] }]) })` (perfil limpo lê TODA opção como
desligada; nunca ligar `disablequery` junto; reinstalar a extensão zera esse storage). Ao pesquisar o processo, usar sempre a
pesquisa rápida ou links assinados (URL sem `infra_hash` derruba a sessão do SEI 5). Para o teste de perfil limpo, perfil novo e só
`infoarvore`, `menurapido` e `filtroarvore` ligadas.

### Alteração necessária em `tools/` (gitignorado)

`tools/check-dom-injection.mjs` precisa conhecer os bundles novos. Em `ARQUIVOS_GERADOS`, acrescentar:

```js
  'dist/js/init_processo_arvore.js',
  'dist/js/init_processo_capa.js'
```

(Aplicado só na cópia local da worktree; no clone principal a mesma alteração deve ser feita à mão.)

## Escala de tamanhos do quadro da árvore

Variáveis em `estatico/processo.css` (valem no `<html data-seipro-processo-paineis>`, nos painéis `.spro-p-raiz` e no filtro). Medido ao vivo no SEI SP (quadro de 373 px, 24/10/2026); os modais e o menu do documento não mudam.

**Regra da harmonia (24/10/2026): o cabeçalho de cada painel é o rótulo nativo "Consultar Andamento".** O legado desenha esse rótulo como
`a.newLink` com `i.fas.fa-search.azulColor.iconDadosProcesso`; os painéis do módulo (e "Processos Relacionados", que o legado estiliza) copiam o
estilo medido, não o estilo que parecia certo:

| Variável (`processo.css`) | Valor | Origem |
| --- | --- | --- |
| `--spro-p-fonte-titulo` | 13,5 px, peso 400, `line-height` 18,9 px, `letter-spacing: normal`, mesma família (Roboto) | `a.newLink` com o módulo ativo |
| `--spro-p-cor-titulo` | claro `#666666`; escuro `#fbfbfe` | `a.newLink` (`#666`) e a regra `.seiSlim.dark-mode *` do legado |
| `--spro-p-cor-icone` | claro `#4285f4`; escuro `#0494c7` | `azulColor` e `.seiSlim.dark-mode i.azulColor` |
| `--spro-p-icone`, `--spro-p-gap-icone` | 16 px; 5 px | a lupa (`font-size: 16px`) e a margem de 5 px do ícone |
| `--spro-p-recuo` | 17,4 px | 8 (quadro) + 2,4 (padding de `#divConsultarAndamento`) + 5 (margem do link) + 5 (padding do link) = lupa em x 25,4 px; o texto sai 21 px depois (x 46,4 px) |
| `--spro-p-cor-corpo` | claro `#444b52`; escuro `#dfe2e6` | corpo um degrau abaixo do título em tamanho (`--spro-p-fonte-corpo`, 13 px) e cinza escuro, não preto |
| `--spro-p-alvo` | 26 px | botões de ação e de recolher (cinza, preenchidos, `--spro-suave`; azul só no hover) |

Os ícones são SVG PREENCHIDOS próprios (`src/ui/glifos.ts`, grade de 24, `currentColor`): sem Font Awesome, sem jQuery, mesmo peso visual dos `fas fa-*`.
Equivalências: Anotações = sticky-note, Atribuição = user-tie, Marcador = tags, Acompanhamento = eye, Bloco Interno = book, Especificação = comment-dots,
Tipo = inbox, Nível de Acesso = globe-americas / lock / user-slash (o ícone do cabeçalho troca com o nível, como no legado), Interessados = users,
Assuntos = bookmark, Observações = comment-alt; ações: lápis, lixeira, mais, exclamação (prioridade, urgência), cadeado, chevron, lupa, disquete,
checklist, calendário, fechar. No modo escuro antigo o SEI Pro pinta todo descendente de claro com `!important`; o ícone reafirma o azul com `!important`.
O ícone fica na linha de cima da caixa do texto, como no link nativo (o `a.newLink` alinha a lupa pela linha de base: o ícone sobe 2,0 px em relação ao topo do texto);
o cabeçalho é `header > .spro-p-titulo (ícone + h3) + ações + recolher`.

### Computed styles: Consultar Andamento x cabeçalhos (SEI SP, quadro de 373 px, 24/10/2026)

Alvo: diferença de 0 nos pares. `x` é a posição absoluta no quadro; `dY` é a distância entre o topo do ícone e o topo da caixa do texto. Antes: o cabeçalho tinha 650
de peso, `#1b1f24`, ícone traçado de 1,8 px em `#1f5fbf` na coluna x 12 e o texto em x 34.

| Linha | cor do texto | tamanho / peso / altura de linha | cor do ícone | ícone | ícone x | texto x | dY |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Consultar Andamento (nativo), claro | `rgb(102,102,102)` | 13,5 px / 400 / 18,9 px | `rgb(66,133,244)` | 16 x 16, glifo FA 900 | 25,4 | 46,4 | -2 |
| Cabeçalhos ANTES (todos, claro) | `rgb(27,31,36)` | 13,5 px / **650** / 18,9 px | `rgb(31,95,191)` | 16 x 16, traço | **12** | **34** | -0,05 |
| Cabeçalhos DEPOIS (11 painéis, claro) | `rgb(102,102,102)` | 13,5 px / 400 / 18,9 px | `rgb(66,133,244)` | 16 x 16, preenchido | 25,4 | 46,4 | -2 |
| Processos Relacionados ANTES (claro) | `rgb(33,37,41)` | 13,5 px / 400 / 18,9 px | `rgb(66,133,244)` | **20** x 16 | **27,4** | **52,4** | -2 |
| Processos Relacionados DEPOIS (claro) | `rgb(102,102,102)` | 13,5 px / 400 / 18,9 px | `rgb(66,133,244)` | 16 x 16 | 25,4 | 46,4 | -2 |
| Consultar Andamento (nativo), escuro | `rgb(251,251,254)` | 13,5 px / 400 / 18,9 px | `rgb(4,148,199)` | 16 x 16 | 25,4 | 46,4 | -2 |
| Cabeçalhos ANTES (escuro) | `rgb(251,251,254)` | 13,5 px / **650** / 18,9 px | **`rgb(251,251,254)`** (o `*` do legado pintava o ícone de branco) | 16 x 16 | **12** | **34** | -0,05 |
| Cabeçalhos DEPOIS (11 painéis, escuro) | `rgb(251,251,254)` | 13,5 px / 400 / 18,9 px | `rgb(4,148,199)` | 16 x 16 | 25,4 | 46,4 | -2 |

Capturas lado a lado (antes | depois): `scratchpad/live/shots/lado-a-lado-{claro,escuro}-{topo,paineis}.png` (e as originais `antes-*` / `depois-*`).

### Escala geral (24/10/2026, antes da harmonia dos cabeçalhos)

| Elemento | Antes | Depois |
| --- | --- | --- |
| "Consultar Andamento" (legado `a.newLink`) | 14,4 px, lupa 17,3 px | 13,5 px (`--spro-p-fonte-titulo`), lupa 16 px (`--spro-p-icone`) |
| "Processos Relacionados" (rótulo / itens) | 14 px, ícone 16,8 px / 14 px | 13,5 px, ícone 16 px / 13 px |
| Corpo, vazio, erro, link, status do filtro | 12 / 11,5 px | 13 px (`--spro-p-fonte-corpo`) |
| Chips, chips do filtro | 11 / 11,5 px | 12 px (`--spro-p-fonte-pequena`) |
| Botões de ação e de recolher | 22 px | 26 px (`--spro-p-alvo`) |
| Ícone dentro de chip e do nível | 11 a 13 px | 13 px (`--spro-p-icone-mini`) |
| Campo de busca do filtro / chip do filtro | 28 / 22 px | 30 / 26 px |

O legado só cede de tamanho com o módulo ativo (`html[data-seipro-processo-paineis]`); sem o módulo nada muda. A anotação segue a pele do post-it do legado
(degradê amarelo `#f9efaf` a `#f7e98d`, borda tracejada fina, sombra suave, canto dobrado), amarelo também no escuro, com texto escuro reafirmado por
`!important` porque `.seiSlim.dark-mode *` pinta todo descendente de claro. A edição é no próprio painel (etapa 7, item 5).

## Base e painéis (etapa 1)

### O que existe

- `src/modelo/`: sem DOM. `loja.ts` (`LojaProcesso`: fatias com estado, cache, fila de gravações), `texto.ts` (marcador com
  prazo, anotação com checklist e data, marcas (URGENTE)/(TRANCADO), observações, atribuição), `paineis.ts` (tipos, ordem,
  personalização do menu), `dados.ts` (o que cada fatia guarda).
- `src/repositorio.ts`: cache em `chrome.storage.local`, uma chave `processo/<host|login>/<id>` por processo, teto de 200
  processos e 2 MB, entrada acima de 64 KB só em memória, qualquer falha do storage (cota cheia) é engolida.
- `src/pagina/` (content script do quadro da árvore, `js/init_processo_arvore.js`):
  - `marca.ts`: `data-seipro-processo-paineis` no `<html>`, síncrono, só no quadro `acao=procedimento_visualizar` (não na
    janela de topo, e a árvore dentro do iframe oculto `frmCheckerProcessoPro` nem monta painéis).
  - `main.ts`, `arvore.ts` (espera a árvore por `MutationObserver` com prazo de 10 s e remonta sozinha se algo tirar os
    painéis da página), `contexto.ts` (`SeiDaPagina`: o `Sei` do núcleo devolvendo a árvore que já está na tela, em vez de
    buscá-la de novo), `leituras.ts` (quem alimenta cada fatia), `operacoes.ts` (escritas do núcleo com `aplicar: true`, na
    fila do processo), `opcoes.ts` (mesmas chaves do legado), `menuTopo.ts` (marca `urgentePro`/`trancadoPro` no menu).
  - `paineis/`: um por painel, cada um só redesenha o seu corpo na sua fatia. `modais/`: edição, em `dialog.spro-dialogo`
    aberto na janela de topo (o quadro da árvore é estreito), sem botão Cancelar.
- `src/ui/`: casca do painel (opção A: cabeçalho com ícone, ações à direita, recolher), esqueleto, erro com "Tentar de novo".
- `estatico/processo.css`: o CSS vai dentro do bundle (junto com o `base.css`) e entra numa `<style>`; o tema é o do SEI
  (Estilo Avançado ou `dark-mode` no corpo), nunca o do sistema operacional.

Painéis, na ordem do legado: Anotações (logo depois de "Consultar Andamento"), espaço das Atividades
(`[data-spro-slot="atividades"]`, antes dos Processos Relacionados, preenchido pelo legado), e no fim do formulário da
árvore: Atribuição, Bloco Interno, Marcador, Acompanhamento Especial, Especificação, Tipo, Nível de Acesso, Interessados,
Assuntos, Observações. Respeitam `configViewFlashPanelArvorePro`, `panelDadosArvorePro_<tipo>` e `infoarvore`; nenhum
depende do menu rápido.

### Edições (todas por função de escrita do núcleo, com prova de sucesso)

Atribuição (lista com busca, remover), Marcador (adicionar, trocar, texto, prazo com vencimento, remover), Acompanhamento
(grupo, texto, reabertura programada), Anotação (texto, checklist, data, prioridade, remover; marcar item e prioridade direto
no painel, lendo a anotação dentro da fila para dois cliques seguidos não se atropelarem), Especificação (editar, urgência,
trancamento só no Lab), Tipo, Nível (público ou restrito com hipótese), Observações da unidade, Interessados (retirar).

### Cessão do legado (`dist/js/sei-pro-arvore.js`)

A única guarda por `data-seipro-processo-paineis` que resta é a de `setAtividadesProcesso` (preenche o espaço do módulo). O
`stylePanelArvore` já não desenhava o painel legado de Atribuição em caso nenhum, com ou sem o módulo (a guarda dele saiu com o painel); no plano 2 a função inteira foi apagada.
`setDadosProcessoArvore` (com os efeitos de que a capa legada dependia) e `getDadosAnotacao` também tinham guarda e foram apagados
em 07/12/2026 (plano 1).

O iframe oculto `#frmCheckerProcessoPro` (`initDadosProcesso`) CONTINUA: `dadosProcessoPro` ainda alimenta a capa legada
(`setCapaProcesso`: propProcesso, cache de marcador, `listAndamento`/Bloco Interno), os editores (`editDadosArvorePro_`,
`getIsProcUrgente`), a lista de documentos assinados, o título da página e as Atividades. Ele só sai quando a capa nova
(Etapa 4) e o leitor de andamentos (Etapa 3) existirem. Os painéis novos não esperam por ele.

### Bloco Interno

Só sai do histórico do processo, e **só consulta por clique** (premissa: nenhuma requisição sem pedido do usuário).
Spec: `docs/superpowers/specs/2026-11-25-bloco-interno-sob-demanda-design.md`.

- `src/blocoInterno/consulta.ts`: lê o histórico com `pararQuando` (que pode ser assíncrona) e para na primeira página com um
  bloco **confirmado como interno** em que o processo está. O histórico usa a mesma frase para bloco de reunião: só é interno
  o número visto na lista de blocos internos. Diante de número desconhecido, a lista é consultada uma vez por clique, no meio
  da coleta; se falhar, a leitura segue até o fim.
- A regra é por número de bloco (`blocosDoHistorico`): o primeiro evento de cada número, na ordem do SEI, decide.
- `src/blocoInterno/nomes.ts`: número → descrição (vazia inclusive) em `processo-blocos/<host>|<unidade>`
  (`chrome.storage.local`, sem sincronizar), aprendidos da lista de blocos internos que o usuário abre (só com o painel ligado)
  ou consultados no clique. Estar nesse cofre é o que confirma o bloco como interno.
- Fatia `blocoInterno`: `{unidade, blocos: [{numero, nome?, foraDaLista?}], completo, coletadoEm}`, válida por 30 minutos e só na unidade
  consultada. Só `completo` pode dizer
  “Nenhum bloco localizado”. Uma consulta parcial mais nova que o histórico guardado não é sobrescrita por ele.

**Teste ao vivo (25/11/2026, SEI SP de treinamento 4.1.5, unidade TESTE):**

- Andamentos: `Processo inserido no bloco N` / `Processo retirado do bloco N`; N é o número da lista de blocos internos.
- Abrir a lista de blocos internos guardou os nomes sem requisição a mais.
- Requisições por clique: 4 ao achar na primeira página; 5 no “Ver todos” de um histórico de 2 páginas; 1 `bloco_interno_listar`
  só com número desconhecido. O “Consultar Andamento” continuou no tipo resumido, página 0.
- Dois blocos, retirada de um: o outro continua aparecendo.
- Bloco de REUNIÃO gera o mesmo andamento e não aparece na lista de blocos internos: daí a regra de confirmação. A capa mostra
  só os confirmados. A lista
  respeita o filtro guardado na sessão e pagina: número ausente é “não confirmado”, nunca “não é interno”.
- Com a regra de confirmação: processo só em bloco de reunião leu o histórico até o fim, 1 `bloco_interno_listar`; com o de
  reunião mais recente que o interno, a lista foi consultada no meio da leitura, o interno apareceu com nome, o de reunião à
  parte, e o “Consultar Andamento” voltou ao resumido, página 0.
- Abrir o processo não dispara consulta do painel. O legado (`getDadosAndamentoPro`, em `sei-functions-pro.js`) já lê o
  histórico ao abrir, independentemente deste painel.

**Teste ao vivo no SEI 5.0.4 (01/12/2026, base de produção, só leitura: nenhum bloco criado ou alterado):**

- A frase do andamento é a mesma do 4.1.5 (`Processo inserido no bloco N`). Documento incluído em bloco
  (`Documento … inserido no bloco N`) e bloco disponibilizado ou retornado não contam, como esperado.
- Bloco interno da unidade: número e nome na 1ª página, 4 requisições; “Ver todos” num histórico de 3 páginas, 6.
- Bloco de reunião da unidade: “Nenhum bloco interno confirmado” e o número à parte. Histórico de 481 andamentos lido até o
  fim: 9 requisições, uma delas `bloco_interno_listar`, no meio da leitura. **O custo cresce com o histórico** quando só há
  bloco não confirmado.
- Bloco de reunião de outra unidade, só disponibilizado à unidade atual: não aparece (o andamento é de quem incluiu).
- Abrir a lista de blocos internos guardou os 29 nomes sem requisição a mais. A capa mostrou o bloco confirmado com o nome e
  omitiu o não confirmado.
- Tipo e página do histórico na sessão iguais antes e depois; nenhuma exceção no console da aba.
- Não exercitado na produção; coberto no SEI 5.0.0 local (01/12/2026, Docker): reunião mais recente que o interno (interno com
  nome, reunião à parte); dois internos e retirada de um (o outro continua); lista sem o estado “Gerado” (“Nenhum bloco interno
  confirmado” + os números, sem afirmar que não são internos); reaberta a lista sem filtro, o resultado já guardado passa a
  mostrar o nome. No 5.0.0 o campo da descrição do bloco é `txaDescricao`.
- Ainda não exercitado: lista de blocos com mais de uma página.
- A extensão não injeta em `localhost`: para testar no SEI local, usar uma cópia de `dist/` com `http://localhost/` somado aos
  `matches` do manifesto.

### Resultado do teste ao vivo (Task 4, 24/10/2026, SEI SP de treinamento 4.1.5, unidade TESTE)

Chrome for Testing com a extensão carregada de `dist/`, todas as opções ligadas (menos `disablequery`) pela `options.html`.
24 processos abertos em sequência (22 já visualizados da unidade, 1 sigiloso, 1 não visualizado), pela pesquisa rápida.
Marco zero = a árvore na tela.

| Situação | Painéis | Tempo após a árvore (mediana / pior) |
| --- | --- | --- |
| Sem cache, menu rápido desligado (23 processos) | 230 de 230 "pronto", nenhum painel legado, 2 raízes por processo | Anotações 76 / 175 ms; Marcador 231 / 521 ms; Acompanhamento 362 / 514 ms; Especificação, Interessados, Assuntos, Observações 361 / 544 ms; Tipo, Nível e Atribuição na hora (da árvore, sem rede) |
| Com cache, menu rápido desligado | 230 de 230 | Primeiro conteúdo do cache no mesmo instante da árvore (0 ms); a rede confirma em até 816 ms, sem trocar o layout |
| Sem cache, menu rápido ligado (13 processos) | 130 de 130 | Igual: pior 804 ms |

Metas da spec: 300 ms com cache, 2 s por painel sem cache. Cumpridas. O processo sigiloso (pede a senha do usuário num modal
do SEI) mostrou Anotações, Atribuição, Marcador, Acompanhamento, Tipo e Nível "Sigiloso", e nenhum de Especificação,
Interessados, Assuntos, Observações ou Bloco Interno; nada dele foi para o cache (23 entradas para 24 processos).

Edições conferidas no SEI (reabrindo o processo) e desfeitas: atribuição (trocar e voltar), marcador (adicionar com prazo,
editar o texto, remover), anotação (texto, checklist, data, prioridade, remover e restaurar igual ao original), acompanhamento
em outro processo (grupo, texto, reabertura programada, restaurar), especificação (editar, urgência ligar e desligar, com a
marca no menu da árvore), observações, tipo e nível (público e de volta a restrito com a mesma hipótese). Três cliques juntos
(dois itens da checklist e a prioridade) gravaram os três. Leitura que devolve tela de erro (injetada): o painel com cache
mantém o dado e mostra "Tentar de novo"; ao tentar de novo, volta. Painéis tirados da página (simulando a árvore que se refaz) voltam sozinhos, sem duplicar, mesmo repetindo.
Nenhuma mensagem de erro do módulo no console nas rodadas de 24 processos.

### Menu da árvore (etapa 2): `src/pagina/menuDoc/`

Substituiu o "menu rápido" do legado (jquery.toolbar: `initToolbarDocs`, `setToolbarDocs`, `getToolbarPro`,
`actionToolbarDocs`, `actionToolbarPro`, `updateLinksToolbar`, `callActionsArvore`) e os ícones fixos ao lado do documento
(`addIconActionsArvore`, `getActionsArvore`); todas essas funções do legado foram apagadas em 07/12/2026 (plano 1). Liga com a opção `menurapido`, independente de `infoarvore`.

- `catalogo.ts`: os itens do documento e do processo, com o NOME de cada um igual ao do legado (`iconsFlashDocMenu`,
  `iconsFlashMenu`, `iconsFlashDocArvore`), porque o nome é a chave da personalização (`configViewFlashMenuPro`,
  `configViewFlashDocMenuPro`, `configViewFlashDocArvorePro`, `optionsFlashMenu_menuproc/_menudoc/_iconstree`; "Ativar menu ao
  clicar" continua sendo uma entrada da lista do menu do documento). Os nomes antigos "Add/Remover Urgência" e "Ações em lote"
  valem como alias. Cada item diz de onde vem: local, endereço de ação (`acao=...`), conteúdo (`src` do nó) ou função do botão
  sem endereço (`excluirDocumento`, `cienciaDocumento`...). O catálogo só cita endereços como dado; o `build.mjs` o libera do
  portão dos endereços que gravam "Processo recebido" (nada ali busca coisa alguma).
- `acoes.ts`: `itensDoDocumento(alvo, opc)` / `itensDoProcesso(opc)` / `iconesFixosDoDocumento`. Só aparece o que a árvore
  oferece (nunca pelo rótulo). Itens locais sempre presentes (copiar número SEI, nome, link, número com link, nome com link,
  respeitando `citacaodoc`; duplicar com a pergunta "remover MINUTA"; copiar para), desativados com o motivo quando não valem
  (anexo, documento cancelado, processo fechado). Quem mexe no mundo (copiar, abrir, duplicar, perguntar) é o `Servicos`,
  trocado por falsos nos testes.
- `menu.ts`: menu vertical agrupado em Copiar, Abrir e Ações, `role=menu`, setas/Home/End/Enter/Esc/Tab, `aria-label` (sem
  `title`), foco de volta no ícone ao fechar; item "Personalizar menu" no pé. `ligar.ts`: um só ouvinte no documento da árvore
  (passar o mouse com espera de 150 ms para abrir e 300 ms para fechar; clique se "Ativar menu ao clicar" estiver na lista, e
  então o balão de cópia nativo do SEI não aparece; seta para baixo no ícone abre pelo teclado). Serve tanto o 4.1
  (`a.clipboard[id^=anchorImg][data-toggle=popover]`) quanto o 5 (`a[id^=anchorImg][data-serialtip]`): casa pelo id do nó.
- `documentos.ts`: o mapa dos documentos que o menu conhece. Os da árvore (`lerArvore`) e os das pastas abertas sob demanda: o
  SEI as carrega no `#ifrPasta` e a resposta (com os `Nos[n].acoes`) fica nos comentários do documento do iframe;
  `lerDocumentosDaPagina` (núcleo) a lê a cada `load` do iframe, sem requisição.
- `icones.ts`: ícones fixos com as mesmas classes (`action-doc action-<modo>`, `data-id`) que Favoritos e Ações em Lote
  procuram, depois do nome e das quebras de linha do "duas linhas"; mantidos por MutationObserver, idempotentes. Fora da ordem
  de Tab (`tabindex=-1`): pelo teclado, as mesmas ações estão no menu.
- `servicos.ts`: duplicar pelo núcleo (`duplicarDocumento`, com prova de sucesso; `semMinuta` tira a palavra da descrição e do
  nome da cópia) e recarga da árvore; excluir pede confirmação; o `SeiDaPagina` agora resolve o processo da tela e os
  documentos da tela (inclusive os das pastas) sem a pesquisa rápida. "Copiar para outro processo", "Enviar documento
  externo" e "Ações em lote" continuam do legado/outros módulos ("Personalizar menu" abre a tela nova do módulo, ver "Personalizar menu rápido"): o módulo grava o pedido em
  `data-spro-pm-pedido` no `<html>` e dispara o evento `seipro-processo-menu`; um ouvinte pequeno em `sei-pro-arvore.js` (mundo da
  página, registrado uma vez) lê, apaga e chama a função. Se ninguém apagar o pedido, o menu avisa que a função ainda carrega.
- Núcleo: `DocumentoArvore.funcoes` e `Arvore.funcoesProcesso` (nomes das funções dos botões sem endereço, opcionais),
  `lerDocumentosDaPagina`, `tirarMinuta` e a opção `semMinuta` de `duplicarDocumento`.

Cessão do legado (`dist/js/sei-pro-arvore.js`): `data-seipro-processo-menu` no `<html>` (síncrono, `marcarMenu`, só no quadro da
árvore). Havia guardas pequenas em `initToolbarDocs`, `setToolbarDocs`, `getToolbarPro` e `addIconActionsArvore` (via
`menuCedidoPro()`); essas funções foram apagadas em 07/12/2026 (plano 1). Como `selectedItensPanelArvore` era preenchida só dentro do `setToolbarDocs` e o `initStylePanelArvore`
espera por ela, a leitura virou `loadSelectedItensPanelArvorePro()`. No plano 2 (07/12/2026) o `initStylePanelArvore`, o `stylePanelArvore` e o `getTooltipOnSign` saíram: o estilo do Consultar Andamento e dos Relacionados e a dica de assinatura são deste pacote
(`pagina/nativos.ts`, `decoracao/dicaAssinatura.ts`). `jquery.toolbar` continua carregado (as Atividades usam o `.toolbar_control`).

### Resultado do teste ao vivo (Task 6, 24/10/2026, SEI SP de treinamento 4.1.5, unidade TESTE)

Processo de teste 99906.713-630.000032/2025-82 (62 documentos), opções todas ligadas menos `disablequery`, personalização
com TODOS os itens. Capturas em `scratchpad/live/shots/menu-*.png`.

| Documento | Itens do SEI oferecidos (além dos 5 de copiar, duplicar e copiar para) |
| --- | --- |
| interno não assinado (0103947) | visualizar em nova aba, baixar, consultar, versões, incluir em bloco, assinatura externa, favoritos, assinar, excluir (editar só em documento que o SEI libera, como o recém-duplicado) |
| externo PDF (0103949) | visualizar, baixar, consultar, cancelar, favoritos, ciência, e-mail, mover; duplicar e copiar para desativados ("só documento do SEI") |
| assinado (0094793, 0094776) | + cancelar, ciência, e-mail; sem excluir nem editar |
| cancelado (0104044) | o SEI não oferece nada (sem ações nem conteúdo): só os de copiar; duplicar e copiar para desativados ("cancelado") |
| zip, vídeo movido, processo anexado | zip: como o externo; movido: copiar número e nome; anexado (sem número SEI): o menu nem abre |

Itens executados com o mouse de verdade: copiar número, nome, link, número com link e nome com link (conferidos na área de
transferência, inclusive o `text/html`); visualizar em nova aba (interno e anexo); baixar (o download começa com o arquivo e o
tamanho certos; neste Chrome de teste nem um download de blob termina, então o fim não foi gravado); consultar, versões,
incluir em bloco (sem confirmar), assinatura externa, favoritos, cancelar (sem confirmar) e mover (sem confirmar) abrem no quadro
interno do visualizador mantendo a barra de botões; assinar e e-mail abrem em nova aba; editar abre o `editor_montar` em nova aba;
copiar para outro processo abre a janela do legado; excluir pergunta, "Voltar" não faz nada, "Excluir" pede o endereço da exclusão
(requisição abortada de propósito nos documentos reais); ciência (abortada de propósito). Duplicar: o documento 0103947 foi
duplicado 4 vezes no mesmo processo (0105189 a 0105192), a árvore recarregou a cada vez, e cada duplicado foi excluído pelo
próprio menu ("Excluir"): o processo voltou aos 62 documentos. A pergunta "remover MINUTA" aparece quando o nome do nó tem
MINUTA (testado trocando o texto do nó na tela) e fechar pelo Esc não duplica.
Menu do processo: copiar número, só o número e link; enviar documento externo (a zona de soltar do legado abre); ações em lote
(abre o modal do módulo); personalizar menu (a janela do legado); urgência liga e desliga (a especificação ganha e perde
"(URGENTE)" e a marca do menu da árvore acompanha); atribuir, anotações, marcador, acompanhamento especial, consultar/alterar,
incluir documento e gerar PDF abrem no visualizador; incluir em bloco (processo) clica o botão nativo da barra e abre o "Selecionar
Bloco"; ciência e concluir pelo endereço certo (abortados de propósito).
Modo clique: passar o mouse não abre, o clique abre e o balão nativo não aparece, o segundo clique fecha. Teclado: Enter no ícone
(modo clique) ou seta para baixo (modo hover) abre com o foco no primeiro item; setas, End, Enter e Esc funcionam, e o Esc devolve
o foco ao ícone.
Rede: 0 requisições `arvore_visualizar` ao passar o mouse em 8 tipos de nó (e nenhuma nas pastas abertas sob demanda). Menu rápido
ligado, desligado, só-menu (painéis desligados) e tudo desligado: sem erro de console, painéis novos (10) intactos, sem barra do
jquery.toolbar, `selectedItensPanelArvore` preenchida enquanto houver painel, ícones fixos só com o menu ligado.

### Divergências e pendências do menu

- Cinco itens do documento não têm endereço na árvore (`excluirDocumento`, `cienciaDocumento`, `assinarDocumento`,
  `editarConteudo`, `enviarEmailDocumento`) e três do processo (`cienciaProcesso`, `reabrirProcesso`, `enviarEmailProcedimento`):
  o endereço está na tela do nó (`var linkX` da `arvore_visualizar`). Por isso, SÓ quando o usuário escolhe um deles, há UM GET
  da tela do nó. Ao passar o mouse não há requisição nenhuma. "Incluir em bloco" do processo clica o botão nativo (precisa do
  processo aberto no visualizador; senão o menu orienta a clicar no número).
- "Editar documento" não aparece em documento assinado (o SEI pergunta antes de perder a assinatura; essa pergunta fica com o
  botão da barra). "Reabrir processo" e "Ciência" executam na hora, como o botão nativo.
- Itens locais respeitam a personalização: sem personalizar valem os 5 padrões do legado (e, no processo, a urgência, que o
  legado perdia por usar o `alt` como nome). "Sempre presentes" quer dizer que não dependem do SEI oferecer.
- "Imprimir Web", "Gerar circular" e "Intimação eletrônica" não são oferecidos ao perfil do SP de treinamento; só foram
  provados por teste com a barra sintética. O SEI 5 não foi exercitado ao vivo (sem acesso nesta rodada): a ancora do 5
  (`data-serialtip`) e a árvore sintética saem do fonte do 5.0.0 (`arvore_montar.js`, `ProtocoloINT.php`) e estão nos testes; não há
  captura real de árvore do 5 nas fixtures.
- Modo escuro: coberto por teste (`data-tema`), mas o modo noturno antigo não pintou a página neste perfil e o Estilo Avançado
  não foi ligado, então não há captura ao vivo do menu no escuro. Processo sigiloso: não exercitado (pede senha).
- O ícone de "Duplicar documento" do menu e o de "Copiar número SEI" são parecidos (dois quadrados); "Copiar para outro processo"
  e "Enviar documento externo" dependem do legado.

### Divergências e pendências

- Assuntos e interessados: a edição (adicionar e retirar) e a pesquisa dos processos do interessado entraram na etapa 7 (abaixo).
- Nível: define público e restrito; o sigiloso não se define por aqui (o núcleo não opera processo sigiloso, então no
  sigiloso nenhuma edição aparece).
- Processos Relacionados continua o elemento nativo da árvore, estilizado por `pagina/nativos.ts` (o `stylePanelArvore` legado foi apagado no plano 2).
- Marcador: a lista de escolha ainda não mostra o ícone de cada marcador.
- Bloco Interno: depende da Etapa 3 (coleta do histórico).
- A capa legada só atualiza a especificação, o nível e o marcador depois de uma edição na próxima carga (o `dadosProcessoPro`
  dela vem do iframe oculto); a capa nova (Etapa 4) lê a mesma loja.
- Só o SEI SP (4.1.5) foi exercitado ao vivo; o MJ 5.0.4 ainda não.

## Leitor de andamentos e passagens (etapa 3, Task 7, `sei-nucleo`)

### Medição: a coleta do histórico completo deixa o "Consultar Andamento" nativo trocado? SIM, restaurar é necessário

O README do núcleo dizia que restaurar era desnecessário; o legado dizia que era necessário. Medido ao vivo (24/10/2026, SEI SP
de treinamento 4.1.5, unidade TESTE, processo 99906.713-630.000047/2023-89, 50 andamentos resumidos, 150 no completo, 2 páginas),
com o fluxo do próprio núcleo (`andamentosDoLink` completo, que não restaurava):

| Momento | O que o Consultar Andamento nativo mostra |
| --- | --- |
| Antes da coleta | `R`, página 0: "Lista de Andamentos (50 registros)" |
| Depois da coleta (aba nova, e a aba antiga recarregada) | `P`, página 1: "150 registros - 101 a 150", só os 50 mais antigos, com o link "página anterior" |

O estado (tipo `hdnTipoHistorico` e página `hdnInfraPaginaAtual` do último POST) fica na SESSÃO do SEI: vale para todas as abas
e para qualquer processo (outro processo aberto depois também sai no tipo completo). Não saiu vazio nesta medição (isso
acontecia quando a coleta parava numa página além da última); saiu trocado e paginado, que é o que o antiobjetivo da spec
proíbe. A página só é lembrada quando o hash dos critérios bate (um POST com tipo trocado e o hash do formulário antigo volta à
página 0), por isso o percurso usa sempre o formulário da resposta anterior.

Decisão: RESTAURAR, em `src/dominio/historico.ts` + `src/dominio/historicoSessao.ts` do núcleo, e não só no coletor, porque
`andamentos(... tipo: "completo"|"total")` (Ações em Lote, cancelar assinatura, agente) tinha o mesmo defeito:

- o percurso lê o tipo e a página da sessão no GET inicial e, depois do último POST, reenvia o formulário ORIGINAL com esse
  estado (sem o sinal de cancelamento: devolver a sessão não se cancela); sem POST quando a sessão já está no tipo e na página
  pedidos e a primeira tela basta (histórico resumido comum: um GET, sem exclusão);
- só um percurso por vez em toda a origem (`navigator.locks`, que o navegador solta se a aba morre; sem ele, fila no contexto),
  porque o "estado original" de uma segunda coleta seria o que a primeira deixou no meio;
- pendência de restauro em `localStorage` (gravada antes do 1º POST, apagada depois do restauro, vale 10 min, por host): se a
  aba morrer no meio, a próxima coleta devolve o estado de antes antes de ler o seu "original" (equivale às "coletas
  interrompidas" do legado, sem os registros por token);
- cancelar a última chamada interessada só solta o chamador depois que a sessão voltou ao estado de antes.

Validado ao vivo (nucleo empacotado, aba SEI):

| Cenário | Resultado |
| --- | --- |
| Coleta completa (150 andamentos, 2 páginas, 1,1 s) e abrir o nativo depois | `R`/0, "50 registros" (igual ao antes); pedidos: GET, GET, POST P/0, POST P/1, POST R/0 |
| Segunda coleta com o cache (hash + total) | só a 1ª página: GET, GET, POST P/0, POST R/0; resultado idêntico; cache sem o andamento mais recente: junta o novo sem a 2ª página; cache adulterado: coleta tudo |
| Duas chamadas simultâneas | uma coleta (mesmo resultado, 5 pedidos) |
| Cancelar depois da 1ª página | `CANCELADO` e sessão em `R`/0 |
| Duas "abas" (dois contextos JS da mesma origem) coletando juntas | a segunda espera a primeira (A termina em 1,1 s, B em 2,2 s); estado final `R`/0 |
| Usuário em `T`/0 (histórico total) ou em `P`/1 (2ª página do completo) quando a coleta roda | a coleta devolve `T`/0 e `P`/1 |
| Pendência (aba que morreu no meio, sessão deixada em `P`) | a coleta seguinte devolve `R`/0 |
| `andamentosDoLink` resumido com a sessão em `R`/0 | um GET, nenhum POST |
| `andamentosDoLink` resumido com a sessão em `P`/1 | lê o resumido e devolve `P`/1 |

Não foi exercitado: o mesmo no SEI 5.0.4 (sem acesso nesta rodada; o formulário `#frmProcedimentoHistorico` e o fonte
`procedimento_historico.php` do 5.0.0 são os mesmos que as fixtures do 4.1.5 mostram).

### O que existe

- `Andamento` ganhou `dataISO` (`aaaa-mm-ddThh:mm:00`, o relógio do SEI sem fuso), `usuarioNome`, `nrSei` e `idDocumento` (do
  `a.ancoraHistoricoProcesso`; o link de um documento excluído não traz `id_documento`), `unidadeCitada`/`unidadeCitadaNome`
  (em "Processo remetido pela unidade X": a unidade X) e `aberto` (linha `andamentoAberto`). Todos opcionais; os consumidores
  atuais (grade do controle, agente, ações em lote) não mudam.
- `coletarHistorico(sei, link, {sinal, aoProgresso, cache, limite})` e `coletarHistoricoDaArvore` (recusa sigiloso):
  histórico completo (`P`), cache incremental (`hdnInfraHashCriterios` + total; confere os 10 mais recentes por
  `dataISO|unidade|usuario|descricao`), progresso em páginas ("1/2", "7/34"), uma coleta por vez por processo (quem chega durante
  ela recebe o mesmo resultado e o progresso já andado; só cancela quando todos desistem). O cache de 30 minutos (spec 8.2) fica
  com quem chama: `CacheHistorico = {hash, total, andamentos}` vem de `HistoricoColetado`.
- `calcularPassagens(andamentos, agora)`: ver abaixo. Rótulos do SEI numa tabela única, `ROTULOS` (acentos em `\uXXXX`).

### Passagens (spec 5.6): como o SEI escreve o histórico e o que isso muda

Conferido em processos reais: a linha "Processo remetido pela unidade S" fica na unidade DESTINO (coluna Unidade) e cita S (no
texto e no `title` do link); o usuário da linha é quem enviou. Daí: a passagem de S termina na primeira linha que cita S depois
da entrada, e os destinos são as unidades dessas linhas.

- Começa em "recebido", "Processo ... gerado" ou "Reabertura"; termina na primeira remessa que cita a unidade ou na "Conclusão";
  sem fim, em curso. Reabertura vira nova passagem. A mesma unidade nunca tem duas ao mesmo tempo.
- Remessa para várias unidades: linhas do mesmo envio com até 2 minutos entre si (o envio cruza a virada do minuto: medido, 15:39
  e 15:40) entram nos destinos da mesma passagem.
- Identidade da unidade: o histórico NÃO traz o id. O nome (`title`) não identifica: "Chefia de Gabinete" é o nome de cinco
  unidades de órgãos diferentes, e a sigla SSP-CG aparece com dois nomes ao longo do histórico (provavelmente renomeada). Então:
  a sigla identifica; o nome só desempata quando a mesma sigla tem duas passagens abertas ao mesmo tempo (a remessa que cita
  "GAB" fecha o "GAB" do nome citado) e só nesse caso separa as raias (`chave` = `sigla|nome`).
- Mesmo minuto: não basta a posição na lista. O SEI grava o "recebido" da unidade DEPOIS (id maior) da remessa que ela mesma faz
  no mesmo minuto (medido: DETRAN-VICEPRE), e a remessa que traz o processo precisa estar registrada antes de a unidade
  recebê-lo. Cada minuto vale em três fases: chegadas (as remessas), "recebido", e o resto na ordem da lista (geração, reabertura,
  conclusão, remessa que fecha). Conclusão e reabertura no mesmo minuto ficam na ordem da lista (duas passagens).
- Sem fuso: o horário é o relógio do servidor do SEI. As datas das passagens são esse relógio escrito como UTC (`relogioDoISO`),
  então a duração é a diferença do relógio, sem horário de verão nem o fuso do computador (testado em 4 fusos, com a virada do
  horário de verão de 2018). `agora` é um instante real (`new Date()`), convertido pelos campos locais (`relogioDe`).
- Documentos: "Gerado documento" e "Assinado Documento" (`documentos`, `assinaturas`: `nrSei`, `idDocumento`, `em`, `titulo`)
  vão para a passagem da unidade cujo intervalo os contém; se nenhuma contém (a unidade seguiu trabalhando depois de remeter), para
  a mais recente que já havia começado. Assinatura de unidade que nunca teve o processo (assinou de fora) não entra em passagem.
- Quem recebeu e quem enviou: `usuarioRecebeu`/`usuarioEnviou` (login) e `...Nome`, `origem` (sigla da unidade que enviou), `chegouEm`
  (quando a remessa foi registrada, antes do "recebido") e `destinos`.

Divergências do legado (`getGanttHistoryProc`):

1. Remetido a uma unidade que ainda não abriu o processo (nenhum "recebido"): vira passagem em curso com `pendenteRecebimento`.
   O legado ignorava; mas é onde o processo está, e o SEI a pinta de amarelo.
2. Remessa "mantendo o processo aberto na unidade": o histórico não distingue pelo texto, mas o SEI marca a linha da unidade como
   `andamentoAberto` (fonte do SEI: `sin_ultima_unidade_historico`). Se a passagem foi fechada por remessa e a unidade ainda
   tem a linha amarela, ela segue em curso (`mantidoAberto`, `remetido` nulo, `enviouEm` com a data da remessa). Sem a marca
   (tela sem a classe), vale a regra da spec.
3. Pareamento por sigla com desempate por nome, em vez de só pela sigla ou só pelo nome.

### Validação ao vivo de `calcularPassagens` contra a tela do Consultar Andamento (4 processos reais, SEI SP, 24/10/2026)

Para cada processo: a coleta do módulo (`coletarHistorico`), o cálculo, e em seguida o Consultar Andamento nativo aberto numa
aba, passado ao histórico completo pelo link da própria tela, página a página (clicando em "próxima"), e de volta ao resumido, lendo
as linhas e a classe de cada `tr`. Conferido: (a) as linhas coletadas são exatamente as da tela, na mesma ordem; (b) cada
passagem tem a linha de entrada na tela; o fim bate com a primeira remessa que cita a unidade (ou a conclusão); os destinos são as
unidades das linhas do mesmo envio; (c) os totais de documentos gerados e assinados batem com as linhas "Gerado documento" e
"Assinado Documento" das unidades que tiveram passagem; (d) as unidades "em curso" são EXATAMENTE as que o próprio SEI pinta de
amarelo (`andamentoAberto`). E o Consultar Andamento nativo reaberto depois voltou ao que mostrava antes, em todos.

| Processo | Andamentos | Passagens | Em curso (SEI amarelo = módulo) | Resultado |
| --- | --- | --- | --- | --- |
| 99906.713-630.000047/2023-89 | 150 (2 páginas) | 20 (2 pendentes de recebimento) | 4 = 4 | tudo confere |
| 026.00000054/2023-36 | 60 | 12 (1 pendente) | 3 = 3 | tudo confere (CGE-CG com dois nomes) |
| 001.00000003/2026-62 | 79 | 37 (19 pendentes; remessa para 35 unidades) | 35 = 35 | tudo confere |
| 99906.713-630.000032/2025-82 | 169 (2 páginas) | 5 | 2 = 2 | confere, exceto a regra "remessa fecha": TESTE remeteu mantendo aberto (divergência 2) |

Duas conferências falharam no caminho e viraram correção: a identidade só pelo nome (misturava unidades de mesmo nome) e a
ordem do mesmo minuto (a unidade que recebe e devolve no mesmo minuto ficava em curso para sempre).

### Fixtures (reais, anonimizadas) e testes

`sei-nucleo/tests/fixtures/sei41/historico_completo_{p0,p1,siglas}.html` (ver o `LEIAME.md`). `tests/verificar-historico2.ts`: 118
conferências (leitura; coleta, cache, uma coleta por vez, cancelamento, falha e pendência com um SEI falso que guarda tipo e página
da sessão; passagens reais e montadas: vazio, siglas repetidas, reabertura, remessa múltipla, em curso, mesmo minuto, mantido
aberto, documentos, datas e fuso).

## Gantt de tramitação (etapa 3, Tasks 8 e 9): `src/gantt/`

Ponto de entrada: o link “Histórico de tramitação do processo” da capa LEGADA. `initGanttHistoryProc` (`sei-functions-pro.js`) tem uma
guarda no começo: se o `<html>` do `#ifrArvore` tem `data-seipro-processo-gantt` (marcado em `document_start` por `marcarGantt`), dispara
`spro-processo-gantt-abrir` nesse documento e sai (sem frappe-gantt, sem jmespath). `gantt/ligar.ts` escuta o evento (sempre, com ou sem
painéis e menu ligados) e chama `abrirGantt(ctx)`, que a capa nova (Etapa 4) reusa. O contexto agora tem `coletarHistorico`,
`documentos` (árvore + pastas abertas) e o gancho do Bloco Interno ligado (hoje `aoPedirBlocoInterno`, com “página x de y”).

- `modelo.ts` (sem DOM): raias por unidade (“GPF 3x”), escalas Dia 28 / Semana 9 / Mês 2,2 px por dia (teto de 30 mil px; escala
  inicial = a mais detalhada que cabe), eixo em duas faixas, durações, texto das dicas. `svg.ts`: SVG com `createElementNS`; barra
  por passagem, listrada se em curso, pontilhada e tracejada se aguardando recebimento, trecho listrado depois da marca da remessa se
  “mantido aberto”, losango por documento (clique/Enter/Espaço), linha “Agora”, cabeçalho e rótulos fixos na rolagem. `dica.ts`: balão
  próprio (`role=tooltip`, por mouse e foco), nunca `title`. `visualizacao.ts`: o losango abre o documento num diálogo com o `src` que
  a árvore já tem (nunca montado); documento fora da tela avisa (pasta fechada ou excluído).
- `visao.ts` + `modal.ts`: `dialog.spro-dialogo` sem Cancelar; estados coletando (progresso + “Cancelar coleta”, que para só a coleta),
  erro (“Tentar de novo”), cancelado, vazio, sigiloso, pronto e desatualizado; abas Gantt e Tempo por unidade; Atualizar, Exportar CSV,
  Imprimir. Fechar o modal para a coleta.
- `comparativo.ts`: `tempoPorUnidade` (maior para o menor; dias e % com uma casa). Regra: em curso conta até agora; passagens
  simultâneas contam cada uma na sua unidade e o % é sobre a SOMA do tempo de todas (fecha em 100%); o tempo corrido vai à parte.
- `exportar.ts`: CSV (BOM, `;`, aspas, fórmula neutralizada; 13 colunas) e visão de impressão (`.spro-g-impressao`, só visível em
  `@media print` com `data-spro-imprimindo`; tabela de passagens, tempo por unidade e o gráfico numa largura só).
- `coleta.ts`: cache de 30 min do histórico completo numa chave PRÓPRIA (`processo-historico/<host|login>/<id>`, até 900 KB por
  entrada, 12 processos, 24 h; acima disso fica só em memória), porque cabe pouco na entrada de 64 KB dos painéis. Dentro de 30 min:
  sem rede. Vencido: o dado antigo aparece como “desatualizado” e a coleta INCREMENTAL do núcleo o atualiza. Sigiloso nunca coleta
  nem grava. Toda coleta publica a fatia `blocoInterno`; ao abrir o processo, histórico ainda válido no cache preenche o Bloco Interno
  sem rede (`restaurarBlocoInterno`). A coleta só começa por clique.

### Resultado do teste ao vivo (Task 9, 24/10/2026, SEI SP de treinamento 4.1.5, unidade TESTE)

Processo grande 99906.713-630.000047/2023-89 (150 andamentos, 2 páginas, 20 passagens, 12 raias) e pequeno 99906.713-630.000111/2023-21
(9 andamentos, 5 passagens). Capturas em `scratchpad/live/shots/gantt-*.png`.

| Cenário | Resultado |
| --- | --- |
| 1ª abertura (grande) | modal em 80 ms, coleta de 1,5 s, 20 barras, 17 losangos, raias “TESTE 2x, SSP-CG 5x...”; 37 KB no cache |
| 2ª abertura | 60 ms, 0 requisições de histórico |
| Cancelar no meio (POST atrasado 1,8 s) | “página 1 de 2”, cancela, aviso “Coleta cancelada”, nada gravado no cache |
| Atualizar (incremental) | GET, GET, POST P/0, POST R/0 (só a 1ª página) |
| Cache vencido (40 min) | abre na hora com as 20 barras e o aviso “coletado há 40 min enquanto é atualizado”; atualiza e some o aviso |
| “Consultar Andamento” nativo | antes `R`/0, 50 registros; depois da coleta, do cancelamento e da atualização: idêntico (e 9 registros no pequeno) |
| CSV (download real) | BOM `efbbbf`, `;`, cabeçalho + 20 linhas, datas e unidades iguais às da validação da Task 7 |
| Imprimir | `window.print()` abre a prévia do Chrome (2 páginas: gráfico, passagens, tempo por unidade); aberta e fechada, sem imprimir |
| Dica | por mouse e por foco: quem recebeu/enviou, datas, duração, documentos; pendente e em curso distintos |
| Visualização rápida | losango com a pasta aberta na árvore abre o documento (0000130) no diálogo; Esc fecha só ele; pasta fechada avisa |
| Escalas | Dia, Semana e Mês com rolagem e “Ir para o mais recente” |
| Tema escuro | `data-spro-tema=escuro` no quadro da árvore escurece o modal |

Divergências e pendências: o histórico tem 4 unidades “em curso” ao mesmo tempo, então o Tempo por unidade dá ~24,6% a cada uma (regra
acima). Abrir pelo link da capa legada só funciona com a opção que mostra a capa; a capa nova virá na Etapa 4. A visualização rápida só
acha documentos da árvore e das pastas já abertas. O SEI 5 não foi exercitado (sem acesso nesta rodada).

## Capa e cards (etapa 4, Tasks 10 e 11): `src/capa/`

Content script `js/init_processo_capa.js` (`src/capa/main.ts`; `all_frames`, `document_idle`, só no `dist/manifest.json` do Lab). Age só
no quadro do visualizador que traz a capa (`#divArvoreHtml`), nunca na janela de topo nem na cópia oculta `#frmCheckerProcessoPro`.

### Como a capa obtém os dados (e a divergência da spec 8.1)

- Árvore: lida DIRETO do quadro vizinho (`topo.querySelector('#ifrArvore').contentDocument` + `lerArvore`, mesma origem, zero rede). A
  spec dizia "só lê o cache e pede por mensagem"; para os cards da árvore isso seria mais lento e não traria nada (a árvore já está na
  tela, no quadro ao lado). O que é DADO (cadastro, marcadores, histórico) segue pelo cache.
- Cadastro e marcadores: o cache do processo (`chrome.storage.local`, `processo/<host|login>/<id>`, as fatias `dadosProcesso` e
  `marcador`), lido uma vez e de novo a cada `chrome.storage.onChanged` dessa chave. Se faltar, a capa PEDE ao quadro da árvore (o dono
  da escrita da loja) por evento no documento da árvore (`spro-processo-capa-pedir`); o quadro da árvore carrega as fatias e grava o
  cache, e o `onChanged` redesenha a capa. Sem resposta em 8 s, os campos viram "Não foi possível carregar" com "Tentar de novo".
- Histórico: o cache de 30 min (`processo-historico/...`). Cards do histórico em três estados: tracejados com "Calcular" (sem cache ou
  vencido), "Calculando... página x de y" e calculados. "Calcular" dispara `spro-processo-capa-calcular` no quadro da árvore, que roda
  `obterHistorico` (coleta do núcleo, com restauro) e devolve o progresso em `data-spro-capa-coleta` no `<html>` da árvore
  (`coletando:3/34`, `erro:mensagem`, `pronto`); a capa observa o atributo. "Cancelar o cálculo" dispara `...-cancelar`. O `detail` de
  um evento não atravessa mundos isolados: por isso os pedidos são só o NOME do evento e a resposta vai por atributo/cache. O link
  "Histórico de tramitação do processo" dispara o `spro-processo-gantt-abrir` que já existia (abre o Gantt da etapa 3).
- Quem escreve é sempre o quadro da árvore (`src/pagina/ponteCapa.ts`); a capa nunca grava nem busca nada por rede.

### O que se vê

Faixa de cards (opção A) e, abaixo, os campos preservados do legado (cada valor copiável com um clique): link do histórico, número do
processo com copiar link, autuação, tipo, especificação (selo URGENTE), assuntos, interessados, nível de acesso com hipótese legal,
marcador com prazo (e o prazo nativo do SEI), bloco interno (só com o histórico em cache), observações da unidade e das outras, mais
QR code e o aviso do SEI ("Processo aberto somente na unidade X") do lado.

- Cards da árvore (instantâneos): documentos (avisa "pasta fechada não contada": o SEI só traz a pasta quando o usuário a abre, e a
  contagem é do que a árvore tem), internos / externos, assinados de N, cancelados, sigilosos (com os restritos no detalhe), pastas.
- Cards do histórico: unidades por onde passou, tramitações (passagens encerradas por remessa), tempo total, "Na unidade atual" e, se o
  histórico diz, "Gerado por" e "Última assinatura".
- Alerta de parado: o card "Na unidade atual" ganha destaque quando `dias > limite`. Fonte: a passagem em curso da unidade; sem
  histórico, a data de recebimento guardada em `localStorage.configDataRecebimentoPro` (o legado a gravava ao abrir o processo; desde o
  plano 3 o `processo/` a grava ao guardar o histórico completo, e a gravação pela grade é do plano 6; formato real medido ao vivo:
  `datahora: "aaaa-mm-dd hh:mm:ss"`, o do andamento "Processo recebido na unidade" da unidade do usuário). Com essa data o card sai pronto na hora, sem "Calcular". Opção nova `processoparado` (número de dias,
  padrão 15, 0 desliga; ausente = 15): `opcoes-pagina/src/schema-dados.ts` (a mão, `gerar-schema.mjs` não rodou) e a página rebuildada.
- Copiar resumo: `resumoDoProcesso` (número, tipo, interessados, situação com a frase do SEI de onde está aberto, unidade atual com dias
  na unidade, contagem de documentos). Sigiloso: só o número.
- Sigiloso: só número, tipo, nível e os cards da árvore; nem o cache é lido; a capa não pede nada ao quadro da árvore, não há link do
  histórico nem cards do histórico; "Copiar resumo" copia só o número.
- QR code: gerador próprio (`qr.ts`, ISO 18004, modo byte, nível M, versões 1 a 10 = até 213 bytes), desenhado em SVG (um `path`, zona de
  silêncio e fundo branco: o escuro do SEI não o inverte). Sem jQuery, sem `jquery-qrcode`, sem HTML por string. Conferido: BCH do
  formato e da versão contra as tabelas da norma, resto de Reed-Solomon zero em cada bloco, e DECODIFICADO pelo `BarcodeDetector` do
  Chrome em 14 textos de 3 a 213 bytes (versões 1 a 10, vários blocos, UTF-8): todos voltam idênticos. O link é o permanente do
  processo (`<origem><caminho do quadro>?acao=procedimento_trabalhar&id_procedimento=...`); a base vem do PRÓPRIO quadro, não da janela
  de topo, cuja URL vira `/sei/#processo?...` (URL amigável) e quebrava o link.
- Não se redesenha em loop: a vista é comparada (assinatura), cada parte (faixa, campos, barra, lado) só se refaz se mudou, os eventos
  são agrupados num `setTimeout(0)`, e há UM relógio que refaz a faixa quando o histórico vence (30 min). 20 atualizações e 5
  `onChanged` sem mudança = 0 redesenhos (teste).
- Reposicionamento por vigia, não por relógio: o SEI às vezes reescreve o `#divArvoreHtml` DEPOIS de nós (medido ao vivo no processo
  sigiloso, depois da senha) e leva a capa junto; um `MutationObserver` (filhos do corpo, ignorando o que muda dentro da própria capa) a
  põe de volta e copia o aviso do SEI de novo. O legado usava um laço de 1,5 s para isso.
- Diagnóstico: `data-spro-capa-estado` no `<html>` do quadro (`iniciando`, `desenhada`, `desistiu: motivo`, `erro: mensagem`).
- Acessibilidade: a faixa é uma lista; o card pendente é um botão DENTRO do item; sem `title`; tema escuro pelo atributo do Estilo
  Avançado ou o `dark-mode` antigo (`data-tema` na raiz).

### Agente de IA (`agente-ia/src/ponte/capa.ts`)

O Agente procura `#capaProcessoPro` (a cada 2 s) e põe o cartão de sugestão como primeiro filho dela. A raiz nova mantém esse id e
`data-spro-capa="1"`, e nós trocamos só as partes internas, sem apagar filhos de outros módulos. Provado com o PRÓPRIO
`mostrarCartaoNaCapa` do agente (teste) e ao vivo (a mesma travessia de iframes acha a capa na profundidade 2, e o cartão sobrevive a um
`onChanged` que redesenha). Nada mudou no agente.

### Cor da capa (25/10/2026)

A capa não usa laranja. O alerta de parado (`.spro-c-card.alerta`, rótulo, valor e detalhe) e o chip `.atencao` usam a cor de destaque do
usuário: borda na cor (1 px + 0,5 px por dentro, sem mexer no layout), fundo `color-mix` 9% sobre `--spro-fundo`, texto em peso 600; ícone de
alerta preservado. A caixa do aviso do SEI (`.spro-c-info`) ficou neutra (`--spro-fundo-2`, borda `--spro-borda`, texto normal): o aviso é
informativo, não alerta. `--spro-aviso` saiu do CSS da capa. O destaque agora SEGUE O TEMA DO SEI: `controle.ts` põe `data-cor-sei` e
`--spro-cor-sei` na raiz (`corTema` do contexto, de `corDoTemaSei`: quadro e, na falta, janela de topo) e o CSS faz `--spro-destaque:
var(--spro-cor-sei)` (no escuro, misturado 45% com branco); `destaqueDaCorSei` já escurece cor clara demais. Sem cor do tema fica o azul
`#1f5fbf`. Os painéis e modais (`processo.css`) ainda usam o azul fixo: divergência registrada, fora desta rodada.
Ao vivo (SEI SP, tema `#0494c7`, trocado para verde, vermelho e amarelo, claro e escuro): `scratchpad/live/shots/alerta-*.png`.

### Cessão do legado

- `setCapaProcesso` (a capa antiga) foi apagada do `sei-functions-pro.js` no plano 8 (09/12/2026): o atributo `data-seipro-processo-capa` e o `marcarCapa` saíram junto. A capa nova (`capa/`) é a única.
- O iframe oculto `#frmCheckerProcessoPro` (`initDadosProcesso`, sei-pro.js) e `dadosProcessoPro` NÃO foram desligados: sobram
  consumidores, e a capa legada era só um deles. Os que sobraram (funções, `dist/js`):
  - (Favoritos legado, `sei-pro-favoritos.js`: removido em 20/11/2026, não é mais consumidor);
  - Editor: NÃO é mais consumidor do iframe (plano 3, 09/12/2026). O editor não carrega o `#frmCheckerProcessoPro`: o núcleo TS
    (`editor/src/nucleo/campos-dinamicos.ts`) e os recursos TS leem o `dadosProcessoPro` que o próprio editor monta a partir do
    cache do `processo/` e da árvore da janela de origem (ver "Dados do processo" no `editor/README.md`). No legado ficam
    ~~`openCamposDinamicosForm`~~ (descontinuado) e ~~`getListaAtribuicaoProcesso`~~ (`getInteressadosProcesso` saiu no plano 3);
  - Edição legada de dados do processo: `editDadosArvorePro_`, `addUrgenteProcessoPro`, `getIsProcUrgente`,
    `confirmaDadosUrgencia`, `updateDadosArvore*`, ~~`updateDadosProcesso`~~, `formControlerAlterarProcesso`,
    `getSelectHipoteseLegal`, `getHipoteseLegal`;
  - Documentos assinados e lista de documentos: `initCheckNaoAssinados`/`boxCheckNaoAssinados` (o aviso de não assinados),
    `getListDocumentosArvore`, `fillDocumentosActionsPro`, `refreshDocumentosActionsPro`, `getDocumentosActions`, `openDialogDoc`,
    `getBatchActionsPro` (ações em lote);
  - Histórico legado: `mergeAllAndamentosProcesso`, ~~`setHistoryProcessosPro`~~, ~~`getDadosAndamentoPro`~~, `getBlocoProcessoHistorico`,
    `getDataRecebimentoPro` (esta é quem alimenta o `configDataRecebimentoPro` que a capa nova lê);
  - Título do editor: `updateTitlePage` (modo `editor`; a URL amigável saiu do legado no plano 2);
  - Controle de processos e pesquisa: `getDadosProcedimentosControlar`, `initCheckDadosProcedimentos`, ~~`getDadosPesquisaPro`~~;
  - (Atividades e prescrição saíram em 09/12/2026, com a remoção dos dois.)
  - Upload pela árvore: `iniciarUploadArvoreProcessoPro`, `loadIframeProcessUpload`, `setUploadFilesInProcess` (`sei-pro.js`).

### Testes

`tests/verificar-capa.ts` (175 conferências; o pacote todo, 581): QR (tabelas da norma, Reed-Solomon, estrutura, SVG);
cards da árvore nas fixtures do 4.1 (completa, com pastas fechadas) e numa árvore no formato do 5 (sintética: internos, PDF e zip,
cancelado, restrito e sigiloso, assinado, sem pastas); cards do histórico (sem cache, com cache, vencido aos 31 min, válido aos 29);
parado (histórico, data do legado no formato real, limite 0, limite inválido); resumo (e a situação em várias linhas); sigiloso; vista;
ponte (estado da coleta, cache e `onChanged`); controle (uma raiz, sem laço, reage a `onChanged`, preserva o cartão do Agente, erro
com "Tentar de novo", Calcular/progresso/erro/cancelar, copiar, abrir o Gantt, seleção do nó, capa antiga do legado trocada, vigia,
destruir); o lado da árvore (pedir, calcular, cancelar, erro, sigiloso); compatibilidade com o `mostrarCartaoNaCapa` do Agente.

### Resultado do teste ao vivo (Task 11, 24/10/2026, SEI SP de treinamento 4.1.5, unidade TESTE)

Chrome for Testing com a extensão de `dist/`, opções todas ligadas menos `disablequery`. Capturas em `scratchpad/live/shots/capa-*.png`.

| Cenário | Resultado |
| --- | --- |
| 20 processos em sequência, SEM cache (cache zerado) | 20 de 20: uma raiz, 10 cards, 9 campos, dados prontos; a capa aparece 19 ms (mediana) / 207 ms (pior) depois de o quadro dela existir |
| Os mesmos 20, COM cache | 20 de 20; 38 ms / 69 ms |
| Tempo total | O quadro do visualizador chega 0,8 a 1,6 s depois da árvore (ritmo do próprio SEI); a meta de "300 ms" vale DEPOIS dele: é onde a capa pode existir |
| "Calcular" (processo de 150 andamentos, 2 páginas) | "Calculando... página 1 de 2" e "2 de 2", 3,4 s no total; cards: 12 unidades, 8 tramitações, 1285 d, "parado há 1268 dias", "Gerado por", "Última assinatura"; pedidos de rede: 2 GET + 3 POST de `procedimento_consultar_historico`, todos do quadro da árvore; Consultar Andamento nativo depois: `R`/0, 50 registros (restaurado) |
| Cache de 30 min | reabrir o processo mostra os cards calculados sem clicar e sem requisição |
| Erro de rede na coleta (POST abortado) | "Sem conexão com o SEI. Tentar de novo" nos 3 cards; depois com a rede boa, calcula; Consultar Andamento nativo intacto |
| Cancelar no meio (POST atrasado 3 s) | volta a "Calcular", atributo limpo, nada gravado, nativo intacto |
| Alerta de parado | limite 5, 15 e 100 com a data real do legado (606 dias): card em alerta; limite 0: card pronto sem alerta; valor `true` (opção marcada pela página) cai no padrão 15 |
| Data do legado sem histórico | "Na unidade atual" pronto e em alerta, os outros 3 tracejados |
| Copiar resumo | área de transferência: número, tipo, situação ("Processo aberto nas unidades: A, B, C"), unidade atual com dias, documentos; toast "Resumo copiado." |
| Copiar link do processo, copiar valor | `.../sei/controlador.php?acao=procedimento_trabalhar&id_procedimento=...`; o valor clicado |
| Link "Histórico de tramitação do processo" | abre o Gantt (20 barras) e a capa segue intacta ao fechar |
| Sigiloso (`034.00000265/2026-31`, senha pelo modal) | só processo, tipo, nível "Sigiloso" e 6 cards da árvore; sem cards do histórico; copiar resumo = só o número; nenhuma chave `processo...` no storage; nenhuma requisição de dados feita pela capa. A capa só apareceu depois do vigia (o SEI reescreve o quadro depois da senha) |
| Painéis e menu desligados | a capa pede as fatias ao quadro da árvore e os campos chegam em ~1,2 s; 0 painéis na árvore |
| `disablequery` ligada | nota "as consultas adicionais estão desativadas nas opções do SEI Pro", sem erro |
| Árvore recarregada / documento aberto e volta ao nó do processo | uma raiz só, 10 cards |
| Mudar o cache de fora (`onChanged`) | a especificação ganha "(URGENTE)" e o selo aparece em < 600 ms; o cartão do Agente (simulado) continua no lugar |
| Estilo Avançado escuro | raiz `data-tema=escuro`, cards e QR legíveis (QR sempre sobre branco) |
| QR code | `BarcodeDetector` decodifica o link permanente do processo (e, no teste à parte, 14 textos de 3 a 213 bytes, versões 1 a 10) |
| Console | sem erro do módulo nas rodadas |

### Divergências e pendências da capa

- O SEI 5 não foi exercitado ao vivo (sem acesso nesta rodada); a árvore do 5 dos testes é sintética (mesmo formato `infraArvoreNo`).
- Os cards da árvore contam o que a árvore tem na tela; com pastas por carregar o card Documentos ESTIMA o total e os outros dizem "nas pastas abertas" (ver "Documentos com pastas fechadas" abaixo).
- "Bloco interno" só aparece depois de consultado no painel ou com o histórico completo em cache.
- O Estilo Avançado desligado + modo noturno ANTIGO (`dark-mode` no corpo, sem `data-spro-tema`) não foi visto ao vivo (nem a etapa 3 o pintou): o `data-tema` segue o mesmo teste dos painéis.
- A capa legada deixou de ser desenhada; o iframe oculto e a cadeia `dadosProcessoPro` ficaram (lista acima).

### Documentos com pastas fechadas (25/10/2026): estimar, mostrar que é estimado e "Contar tudo"

Pedido do autor (captura com "Documentos 10 / 5 pastas fechadas não contadas", "Assinados 8 de 10 (80% do processo)"): a pasta tem um tamanho conhecido (20 no SEI SP),
então dá para calcular; o aprendizado fica no localStorage; e o 10 / 80% não pode parecer o total. Código: `src/capa/pastas.ts` (lê a árvore da TELA), `estimativa.ts` (a
conta e os textos), `src/modelo/tamanhoPasta.ts` (o tamanho e a persistência), `cards.ts`/`vista.ts` (cards), `capa.ts` + `estatico/capa.css` (botão e barra), `ponte.ts` (capa)
e `src/pagina/ponteCapa.ts` (quadro da árvore) para o "Contar tudo".

**A capa agora lê o DOM da árvore, não só os `Nos[n]` do HTML.** O `lerArvore` do núcleo lê o texto dos scripts da página, que só traz os documentos da pasta aberta de
fábrica (a última); os das pastas abertas depois (clique do usuário ou da fila) vêm do `#ifrPasta` e só existem no DOM. Medido ao vivo: abrir a pasta I deixa os `Nos` com 1
documento e o DOM com 20. `lerDaTela` junta os dois por id (o DOM acrescenta os que o núcleo não conhece, com ícone, assinatura `anchorA<id>` e nível `iconNA<id>`).
Sem as âncoras `anchorPASTAn` no DOM (página estática, testes) vale só o HTML dos nós.

**O que o legado guardava.** O "contador de documentos na árvore" (`getSumDocsPasta`, apagado no plano 2; a numeração é hoje `decoracao/numeracao.ts`, que não grava essa chave) mantinha `optionsPro.sumDocsPasta` no localStorage da origem
(um inteiro, sem chave por host) e SÓ gravava quando a maior pasta lida passava de 20; nunca guardava o 20. Hoje ninguém a atualiza: só pode restar o valor deixado por versões antigas. Por isso o módulo só LÊ essa chave (último recurso) e guarda o seu
próprio valor em `processo/pasta-tamanho/<host>` (localStorage da origem do SEI, inteiro; os dois quadros da capa e da árvore são da mesma origem). Não grava no formato
do legado.

**Regra do tamanho da pasta** (`resolverTamanho`, a cada desenho da capa, sem rede): (1) `medido`: toda pasta carregada que NÃO é a última (a parcial) mostra, em número de
protocolos, o tamanho da página; vale o valor mais frequente (empate: o maior) e SUBSTITUI o guardado (a contagem de agora corrige o aprendido; é o que o "Contar tudo"
faz); (2) `aprendido`: o guardado; (3) `legado`: `optionsPro.sumDocsPasta`; (4) `padrao`: 20, só como valor provisório e sempre marcado como estimado ("20 é o padrão do SEI").
Valores fora de 2 a 1000 e lixo no storage são ignorados. Pasta carregada vazia ("Nenhum protocolo") não ensina.

**A conta** (`estimarDocumentos`). As pastas I, II... são páginas do processo; só a ÚLTIMA (a mais recente, a de cima de todas) fica parcial. "Carregada" = o SEI já trouxe os
documentos (aberta ou fechada na tela: o conteúdo continua no DOM, fechar e abrir não faz pedido). Total = documentos das pastas carregadas + (pastas não carregadas que não
são a última) x tamanho. Se a última também não está carregada, ela tem de 1 a "tamanho" e o valor vira faixa (`≈ 41 a 60`). Todas carregadas: exato, sem `≈` e sem subtexto.
Subtexto curto: `estimado: 5 pastas × 20 + 10 abertos` (e ` + a última pasta (de 1 a 20)`; `(20 é o padrão do SEI)` quando nada foi aprendido). Pastas dentro de pastas
(`topo: false`) e fechadas valem uma página cheia; "a última" é sempre a de cima. Cancelados e movidos continuam sendo nós da página (medido: `documento_movido` e
`documento_cancelado` contam nos 20); documento EXCLUÍDO sai da paginação (o SEI repagina), então as pastas cheias continuam cheias.

**Limite conhecido (medido).** A página conta PROTOCOLOS; o card conta DOCUMENTOS. Um processo anexado ocupa um lugar na página sem ser documento, então a estimativa pode
passar do real por esse tanto (SEI SP: 99906.713-630.000032/2025-82 estimou 61 e deu 60; 99906.713-630.000047/2023-89 estimou 22 e deu 21, cada um com 1 processo anexado
na pasta I). Para o autor, "≈" quer dizer isso.

**Os outros cards.** Com pastas por carregar, Internos e externos, Assinados, Cancelados e Sigilosos mostram o que as pastas carregadas têm e dizem "nas pastas abertas"
(Assinados sem o "% do processo"; Sigilosos "N restritos, nas pastas abertas"); o card Pastas diz "N por carregar". Tudo carregado: voltam ao texto de antes. "Copiar resumo"
diz `Documentos: ≈ 110 (nas pastas abertas: 10; ...)`.

**"Contar tudo"** (botão discreto no card Documentos, só quando há pasta por carregar; nunca roda sozinho). A capa vive em OUTRO quadro e só dispara o evento
`spro-processo-capa-contar` no documento da árvore (e `...-contar-parar`); o quadro da árvore (`ligarPonteDaCapa`) cria uma `criarFila` (a mesma do filtro: uma pasta por vez,
clique do usuário no "+", intervalo de 500 ms, prazo de 15 s, teto de 60, sessão expirada, aba oculta) com `abrirCarregadas: false` (o que já veio não precisa abrir) e
devolve o andamento em `data-spro-capa-contagem` no `<html>` da árvore: `contando:<feitas>/<total>`, `parou:<restantes>`, `erro:<mensagem>`, `pronto`. A capa mostra
"contando as pastas: 2 de 5" + barra fina + "Parar"; ao fim recalcula (exato) e aprende o tamanho medido. As pastas que a contagem abriu são RE-FECHADAS (`encerrar(true)`:
só as que a fila abriu e o usuário não tocou), e o conteúdo continua contado. Parar: nenhuma outra pasta é pedida, a que estava em carga termina e é re-fechada, e o card
oferece "Continuar" (retoma só as que faltam). Erros ("1 pasta não carregou.", "A sessão do SEI expirou.", "Outra carga de pastas está em andamento.") aparecem no card com
"Tentar de novo". A capa redesenha por um observador da árvore (250 ms de espera) que só avisa quando as pastas ou a contagem mudam (ícones e filtro não a acordam).

Testes: `tests/verificar-contagem.ts` (tamanho aprendido/legado/padrão/persistência; conta com 0, 1, várias e a última fechada; leitura da tela com cancelado e movido; cards
estimado, parcial e exato; subtextos; copiar resumo; Contar tudo na árvore falsa: progresso, re-fechar, parar/continuar, erro, outra fila; capa inteira com o botão, o
aprendizado ao abrir uma pasta, o exato ao fim e o valor aprendido valendo em outro processo). Pacote todo: 1183 conferências.

Ao vivo (SEI SP 4.1.5, 25/10/2026; 50300.019861/2022-79 não existe no SP e nenhum processo da unidade tem 5 pastas: o maior tem 4):

| Processo | Antes (estimado) | Depois de "Contar tudo" (real) | Pastas |
| --- | --- | --- | --- |
| 99906.713-630.000032/2025-82, nada aprendido | `≈ 61` = 3 × 20 + 1 aberto, "(20 é o padrão do SEI)" | 60 documentos (3 pastas de 20 protocolos + 1 na IV; 1 processo anexado), 39 internos / 21 externos, 4 assinados | 4 |
| o mesmo, depois de aprendido | `≈ 61`, sem a nota do padrão | 60 | 4 |
| 99906.713-630.000047/2023-89 | `≈ 22` = 1 × 20 + 2 aberto | 21 | 2 |

O tamanho aprendido (20) ficou em `processo/pasta-tamanho/treinamento.sei.sp.gov.br` e vale ao abrir outro processo e depois de recarregar o quadro. Parar no meio (2 pastas sem
contar, uma pasta já carregada e re-fechada), Continuar (só as que faltavam), 3 pastas pedidas uma por vez e re-fechadas, claro e escuro, sem erro de console. A última pasta
fechada e NÃO carregada (faixa) não se reproduz ao vivo: o SEI abre a última sozinho; está só nos testes. SEI 5 não exercitado. Capturas:
`scratchpad/live/shots/capa-estimado-{claro-antes,claro-contando,claro-depois,aprendido-claro-antes,aprendido-claro-contando,aprendido-claro-depois,escuro-antes,escuro-contando,escuro-depois,parou-claro}.png`.

## Filtro da árvore (etapa 5, Task 12): `src/pagina/filtro/`

Barra acima da lista da árvore, no quadro `#frmArvore` (logo antes de `#divArvore`), FECHADA por padrão e aberta pela lupa do topo (ver "A lupa" abaixo): campo de busca, três chips (Não assinados,
Externos, Cancelados), botão de limpar e uma linha de estado ("21 de 60 documentos") com o andamento do carregamento das pastas. Liga com a opção
`filtroarvore`, independente de `infoarvore` e `menurapido`. Sem rede, sem tocar na árvore do SEI.

- `filtro.ts` (sem DOM): `aplicarFiltro(arv, f, {unidade})` devolve os ids à vista (documentos que casam e as pastas com algum
  deles); `documentoCasa`, `naoAssinado`, `eExterno`, `contar`. Regras: os chips SOMAM (com mais de um ligado vale quem casa com
  qualquer um; "e" daria sempre vazio), a busca RESTRINGE (todas as palavras, sem acento e sem caixa, no nome da árvore ou no número
  SEI; `normalizarTexto` do `@comum`) e combina com os chips em "e". "Não assinados" = documento do editor (interno ou circular),
  sem assinatura, não cancelado e, quando a árvore diz a unidade geradora (SEI 4+), da unidade do usuário: é o mesmo conjunto que o
  destaque do legado (`naoAssinadoPro`) pinta. O núcleo marca o circular como "externo" (o ícone dele não está na lista de internos);
  o filtro corrige (`eExterno`).
- `dom.ts`: a árvore do SEI é plana (cada nó são irmãos terminados por `<span><br></span>`; os filhos de uma pasta ficam num `<div>`
  à parte), então esconder um nó é pôr `data-spro-f-oculto` em cada irmão da linha (numeração, ligação, ícone, nome, duas linhas,
  ícones rápidos, estrela, unidade geradora, quebra) e o CSS faz `display: none !important`. Nenhum nó muda de lugar; nenhuma classe,
  id, `href` ou ouvinte do SEI ou dos outros módulos é tocado (o destaque do legado refaz a própria classe sem conflito); limpar
  devolve o HTML idêntico (teste). A pasta fica à vista se algum documento dela ficar; o `<div>` dos filhos some junto com a pasta.
  Pasta sem documento conhecido (fechada: só o "Aguarde...") fica à vista e conta no aviso; o nó do processo e qualquer nó que não
  seja documento (processo anexado) nunca somem. Documento que a árvore mostra mas o modelo não conhece (a leitura do `#ifrPasta` ainda
  não aconteceu) é classificado pelo DOM (ícone, assinatura `anchorA`, unidade `anchorUG`), igual ao núcleo.
- `barra.ts`: a barra (`role=search`, `aria-label`; busca `type=search` com `aria-label`; chips são `<button aria-pressed>` com
  `aria-label` completo; limpar com `aria-label`; estado em `role=status aria-live=polite`; sem `title`). Teclado: Tab percorre busca,
  limpar e chips; Enter/Espaço alterna o chip; Esc na busca limpa o filtro inteiro e mantém o foco. Digitar espera 90 ms. Um
  `MutationObserver` (só `childList`: o filtro mexe em atributos e não pode se disparar) reaplica quando a árvore muda por baixo
  (pasta aberta sob demanda, numeração, duas linhas): logo, no fim da mesma tarefa (para um nó novo numa linha escondida não piscar),
  e uma vez mais 120 ms depois. Se algo tirar a barra da página, ela volta no mesmo lugar com o mesmo estado. Processo sem documentos
  nem pastas: a barra se esconde. Tema pelo `data-tema` (Estilo Avançado ou `dark-mode`).
- Pastas abertas sob demanda: o SEI carrega os documentos da pasta no `#ifrPasta`; `ctx.documentos` (o mesmo mapa do menu) os lê a
  cada `load`, e o observador reaplica. Pasta aberta depois entra no filtro. O aviso "Pastas fechadas não entram" deixou de existir: a fila de pastas (abaixo) abre as pastas.
- Opção `filtroarvore` (e `processoparado`) com `visivelEm: "lab"` em `opcoes-pagina/src/schema-dados.ts` (a mão; `gerar-schema.mjs`
  não foi rodado) e a página rebuildada (`dist/html/options.js`).

### Testes e resultado ao vivo

`tests/verificar-filtro.ts` (99 conferências; o pacote todo, 680): modelo na fixture real do 4.1 (43 documentos: cada chip, união,
busca por nome, sem acento e sem caixa, por número, várias palavras, texto + chip, pastas) e numa árvore sintética no formato do 5
(cancelado, circular, formulário, outra unidade geradora); DOM montado como a `InfraArvore.js` do SEI monta (linha inteira com
numeração, duas linhas, ícones rápidos e estrela; pasta fechada; pasta aberta depois; documento só do DOM; processo anexado;
HTML idêntico ao limpar; ouvintes e classe do destaque do legado intactos; a regra de CSS existe); barra (aria, teclado, Esc,
contagem, observador, barra tirada que volta, mudança dentro da barra que não reaplica, tema); borda (sem documentos, sem árvore,
processo de nível sigiloso, com `fetch` que lança: nada de rede).

Ao vivo (SEI SP 4.1.5, processo de 60 documentos em 4 pastas): Não assinados 35 de 60 (os mesmos 35 do destaque do legado),
Externos 21, Cancelados 1, Despacho + Maria 2, número `0103947` 1; pasta sem documento à vista some (PASTA4 com o filtro de externos)
e as fechadas ficam; abrir as pastas depois reaplica; Tab, Tab, Enter liga o chip; Esc limpa; botão de limpar. Processo sigiloso
(`034.00000265/2026-31`, senha pelo modal): barra e filtros funcionam, 0 requisições durante o uso, sem erro de console. Escuro:
legível (capturas em `scratchpad/live/shots/fim-filtro-*.png`). O botão de limpar do navegador (X dobrado em `type=search`) foi escondido.

### Fila de pastas (25/10/2026): usar o filtro carrega as pastas fechadas, uma por vez

Pedido do autor: "pasta fechada não entrar no filtro é muito ruim; por padrão, ao usar o filtro, abrir todas as pastas, UMA POR VEZ, sem onerar o servidor, com
feedback". `src/pagina/pastas/fila.ts` (sem rede própria; testes em `tests/verificar-pastas.ts` com a árvore falsa de `tests/arvore-sei-falsa.ts`).

**Mecanismo (o gancho escolhido).** O mesmo clique do usuário no "+" da pasta (`ancjoinPASTAn`, com `preventDefault` em captura para o `href` `javascript:` não
virar erro de CSP no mundo isolado). Não dá para chamar `abrirFecharPasta()` (função da página, fora do mundo isolado) e o nome da pasta abre por `javascript:`. O
SEI então posta o formulário da árvore no `#ifrPasta` (`procedimento_paginar`, UM `#ifrPasta` por quadro) e `processarPasta()` troca o nó "Aguarde..." pelos nós
dos documentos. **Medido ao vivo: um segundo clique antes da resposta CANCELA a primeira pasta** (ela fica "Aguarde..." para sempre); por isso a fila nunca tem duas
pastas em carga, e espera qualquer pasta que o USUÁRIO esteja abrindo (aberta e ainda "Aguarde...") antes de clicar na próxima.

**Estado vem do DOM, não de uma lista** (`estadoDaPasta`): `carregada` (há nó de documento no `#divPASTAn`, ou o SEI escreveu "Nenhum protocolo encontrado"),
`falhou` ("Erro carregando protocolos." / "Não foi possível carregar os protocolos."), `pendente` (nó "Aguarde..."), `ausente`. A cada passo a próxima pasta é a
primeira pendente na ordem da árvore: idempotente com o laço de ícones, recarga do `divArvore` e pasta aberta pelo usuário. **Subpastas** descobertas entram na
posição em que aparecem (logo depois da mãe: profundidade primeiro) e o total do progresso cresce.

**Fim da pasta, sem tempo fixo:** `MutationObserver` no `#divArvore` (childList, subtree, characterData) até a pasta ficar `carregada` ou `falhou`; um relógio de 300 ms
só serve de reserva. **Prazo por pasta: 15 s** (vira "falhou", a fila segue). **Intervalo mínimo entre pastas: 500 ms** (desde o fim da anterior). **Teto: 60 pastas
por rodada**; acima disso a fila para em "Limite de 60 pastas por vez: N ainda fechadas. Continuar". **3 falhas seguidas** interrompem a rodada ("N pastas não
carregaram. Tentar de novo"); **sessão expirada** (o `#ifrPasta` trouxe o login) interrompe na hora. **Aba oculta** (`document.hidden`) pausa antes da próxima pasta
("Em pausa: a aba está oculta") e retoma no `visibilitychange`. **Parar** deixa terminar a pasta em carga (o pedido do SEI não se cancela) e não pede mais nenhuma;
digitar de novo NÃO retoma uma fila parada (só "Continuar"). Uma marca no `<html>` (`data-spro-pastas-fila`, renovada a cada passo, vale 30 s) impede duas
instâncias no mesmo quadro (filtro e aviso) de carregar ao mesmo tempo. Recarregar o quadro derruba o módulo (filtro volta fechado), então não há o que retomar.

**Quando começa:** só quando o usuário de fato filtra (digitou texto ou ligou um chip); abrir a lupa vazia não pede nada. Filtro só por texto vale igual. Limpar o
filtro (X, Esc, apagar o texto, desligar o chip) ou fechar a barra PARA a fila e re-fecha as pastas.

**Re-fechar (decisão): sim, só as que o filtro abriu.** A fila guarda as pastas que ELA abriu (estavam fechadas) e, ao limpar/fechar, clica no "+" de novo. Não fecha:
a que o usuário tocou durante a rodada (clique que não veio da fila, no "+", no nome ou dentro da pasta), a que já vinha aberta (o SEI abre a última sozinho), a que tem o documento
selecionado (`.infraArvoreNoSelecionado`) nem a que ainda está carregando (se a fila foi encerrada com uma pasta em carga, ela é fechada quando terminar). **Confirmado ao
vivo: fechar e reabrir uma pasta já carregada não faz requisição nenhuma** (o conteúdo fica no DOM do SEI, `no.carregado`); ligar o filtro de novo reabre as pastas
sem pedir nada. Pastas já carregadas mas FECHADAS (o usuário as fechou antes) também são abertas pela fila (sem pedido) para o que casa ficar à vista, e voltam
fechadas. Efeito colateral do SEI, igual ao do clique do usuário: a última pasta aberta fica "selecionada" (realce escuro no nome).

**Feedback (na barra, `role=status aria-live=polite`):** "Carregando pastas 2 de 6: II" + barra de progresso fina (`role=progressbar`, `aria-valuenow`) + botão "Parar"
(`aria-label`); contagem "9 de 20 documentos" em tempo real (antes de chegar algo: "Nenhum documento até agora (1 na árvore)."); fim "Todas as pastas carregadas" (some em
4 s); "Parou: 2 pastas ainda fechadas. Continuar"; "1 pasta não carregou. Tentar de novo". Na árvore, a pasta em carga ganha realce azul e um aro girando
(`data-spro-pasta="carregando"`, sem animação com `prefers-reduced-motion`) e a que falhou, um x vermelho; o atributo sai ao fim. O campo de busca nunca é refeito
(o foco fica nele) e a fila devolve o foco se o clique o tirar do lugar.

**Medido ao vivo (SEI SP 4.1.5, 99906.713-630.000032/2025-82, chip Externos, 3 pastas fechadas de 20 a 66 nós):** por pasta, 1 POST nativo `procedimento_paginar`
(documento no `#ifrPasta`, 0,5 a 1,2 s). Nenhum `procedimento_visualizar`, `arvore_montar` ou `arvore_visualizar` do módulo. O LEGADO do SEI Pro (`getLinksArvorePasta`)
dispara 1 XHR a mais com a mesma URL a partir da 2ª pasta (5 requisições `procedimento_paginar` em 3 pastas; vale para o clique do usuário também). Tempo total das 3 pastas:
3,96 s (intervalos de 0,5 s incluídos); nunca duas pastas em carga ao mesmo tempo (conferido com resposta atrasada em 1,5 s por interceptação: início de uma pasta
sempre depois do fim da anterior). Contagem final 21 de 60 (os mesmos 21 externos de antes). Parar no meio, Continuar, limpar (as 3 voltam fechadas), religar (0 requisições),
fechar a barra, falha forçada de uma pasta (resposta inesperada: "1 pasta não carregou", Tentar de novo pede só ela), sessão expirada forçada, aba oculta (pausa, retoma) e
recarga do quadro no meio (nenhuma pasta pedida depois): tudo passou, claro e escuro, sem erro de console. O aviso do Enviar Processo usa a mesma fila ("Carregando as pastas da
árvore (2 de 3: II)..." com Parar; 3 pastas, uma por vez), sem abrir as já carregadas e sem fechar nenhuma.

Limites: o 15 s e o 500 ms são constantes (`OpcoesFila`), não opções do usuário. SEI 5 não exercitado ao vivo (mesmos ids do `InfraArvore.js`; o fonte do 5.0.0 foi lido). Capturas:
`scratchpad/live/shots/pastas-{1-carregando-claro,2-parou-claro,3-fim-claro,4-limpo-refechado-claro,5-refiltrado-sem-pedidos-claro,6-carregando-escuro,7-fim-escuro,8-falha-claro,9-sessao-claro}.png`.

### A lupa que abre e fecha a barra (25/10/2026)

Por padrão a barra e os chips NÃO aparecem. `filtroarvore` agora controla se a **lupa** existe (`ControleFiltro.lupa()`, botão `.spro-f-lupa-btn` em `barra.ts`).

- **Onde fica** (`destinoDaLupa`, dentro de `#topmenu`, a fileira do número do processo): colada DEPOIS do alvo dos monitorados (`.spro-fav-estrela` dos Favoritos novos
  ou `.iconFavoritePro` do legado). Sem o alvo (opção desligada): depois do último ícone do SEI Pro da fileira (`.spro-prj-ic`, `.spro-fav-abrir`); sem nenhum: ao lado
  do número (`a.infraArvoreNo`). Fica colada à estrela (e não depois do botão "abrir painel") de propósito: a fileira não quebra linha e o quadro da árvore tem 300 px,
  onde só cabem 2 ou 3 ícones a mais depois do número. Se o botão "abrir painel" entra depois, a lupa permanece colada e ele fica atrás dela.
- **Como sobrevive**: o legado (laço de 1,5 s), os Favoritos (espera até 10 s pelo nó) e a recarga do quadro refazem ícones. Um `MutationObserver` só de `childList`
  sobre o próprio `#topmenu` (que mora no `#header`, FORA do `#frmArvore` que a barra observa) devolve a lupa ao lugar; `colocarLupa` é idempotente (só move se
  `previousElementSibling !== alvo`, então não há briga nem duplicata) e remove lupas velhas do documento ao ligar. Recarregar o quadro refaz tudo (módulo novo, barra fechada).
- **Estilo**: glifo CHEIO (`fill: currentColor`, o resto do módulo é de traço), azul `#1f5fbf` (escuro `#79acff`, a mesma cor do ícone de projetos), caixa de 26x24 como os
  vizinhos, hover/pressionado com fundo azul translúcido. `aria-label="Filtrar documentos"`, `aria-pressed` = barra aberta, sem `title`.
- **Comportamento**: clicar abre (foco na busca) ou fecha. Esc na busca com filtro limpa tudo e mantém a barra; Esc na busca sem filtro, ou em qualquer outro controle
  da barra, fecha e devolve o foco à lupa. **Fechar LIMPA o filtro** (texto, chips e nós escondidos): nunca fica documento escondido sem a barra à vista. Proteção: se
  um filtro ficar ativo com a barra fechada (só por API, `definir`), a lupa ganha `data-ativo` (ponto vermelho) e `aria-label` "Filtrar documentos (filtro ativo)".
- **Estado**: aberto/fechado NÃO persiste (nem o filtro). O legado não guarda nada parecido (não havia filtro).
- **Bordas**: processo sem documentos nem pastas esconde a lupa e a barra; quadro sem `#topmenu` não tem onde pendurar a lupa, então a barra fica sempre à vista
  (nunca inacessível). Não toca o menu do documento nem o destaque de não assinados (só põe/tira `data-spro-f-oculto`).
- **SEI 5**: usa os mesmos nós da fileira (`#topmenu`, estrela dos Favoritos, `a.infraArvoreNo` ou `a[target=ifrConteudoVisualizacao]` como número). Não exercitado ao vivo.

Testes: `verificar-filtro.ts` ganhou a seção "a lupa" (criada uma vez, abrir/fechar, limpar ao fechar, foco, Esc, `aria-pressed`, indicação com a barra fechada, reinserção
idempotente, estrela refeita/que chega depois, opção dos monitorados desligada, legado, sem fileira, sem documentos, reinjeção, destruir); o pacote todo: 1008 conferências.

Ao vivo (SEI SP 4.1.5, processo 99906.713-630.000032/2025-82, 60 documentos): sem barra por padrão; lupa em 269-295 px do quadro de 300 px; abrir mostra a barra e põe o
foco na busca; Externos + "relat" = "14 de 60 documentos"; Não assinados 35 de 60; Esc limpa, Esc fecha (foco na lupa); fechar com chip ligado: 0 nós escondidos; lupa
única depois de 6 s do laço do legado; recarregar o quadro: barra fechada, uma lupa; claro e escuro; sem erro de console. Capturas em `scratchpad/live/shots/lupa-*.png`.
Armadilhas da rodada: (1) o Chrome for Testing antigo sumiu do cache: baixado o 156 (`npx @puppeteer/browsers install chrome@stable --path ~/.cache/cft`); (2) com ele o
WAF do SEI SP responde "Not Found" ao login: limpar cookies (`Network.clearBrowserCookies`) e `navigator.webdriver = false` por `evaluateOnNewDocument`; a senha é o campo
`input[name=pwdSenha]` (o `#pwdSenha` é espelho); (3) neste Chrome o mouse e o teclado do CDP (`Input.dispatch*`) NÃO chegaram à página do SEI (a mesma sequência funciona
numa aba em branco), então o clique, a digitação e o Esc ao vivo foram sintéticos (`element.click()`, `input` e `keydown` disparados no quadro); o alvo do clique foi
conferido por `elementFromPoint` (a lupa não está coberta). Clique real do ponteiro NÃO foi visto ao vivo.

## Etapa 7 (24/10/2026): título, aviso de não assinados, assuntos e interessados, processos do interessado, anotação

### 1. Título da aba (`src/pagina/titulo.ts`)

Formato do legado (`updateTitlePage`, modo `processo`): `<especificação> | SEI - Processo <número>`. O quadro da árvore grava o título
da JANELA DE TOPO (mesma origem) a partir da fatia `dadosProcesso` da loja: o cache pinta na hora, a rede confirma e troca; não há
iframe oculto. A janela de topo ganha `data-seipro-processo-titulo` em `document_start` (ver "Cessão do legado"); o legado só deixa de
gravar o texto do título, e o título do editor seguem dele (a URL amigável saiu do legado no plano 2).

Divergências do legado: processo sem especificação fica `SEI - Processo <número>` (o legado deixava ` | SEI - Processo ...` com a barra
sobrando); sigiloso não é tocado (a especificação dele não vai para a tela, spec 8.1); `disablequery` ligada deixa o título do SEI como
está (como o legado, que nem tinha o dado). O título só se aplica na janela de topo do processo (`acao=procedimento_trabalhar`), não em
janela auxiliar. A fatia `dadosProcesso` passa a ser carregada mesmo com painéis e menu desligados (um GET do formulário do processo).

### 2. Aviso de documentos não assinados (`src/pagina/aviso/`)

Onde aparece e quando: no quadro do **Enviar Processo** (`acao=procedimento_enviar`, aninhado no visualizador), com a opção
`naoassinados` ligada (padrão). Uma linha na barra de localização (no lugar do `#checkNaoAssinados` do legado) e o diálogo
"Documentos pendentes de assinatura", que abre sozinho quando há pendentes (como no legado); "Detalhes" o reabre; clicar num documento
o seleciona na árvore. O quadro do Enviar lê a árvore do quadro vizinho (`#ifrArvore` da janela de topo): **nenhuma requisição**.

**O que o legado fazia e o que muda (regra da spec 8.2: nenhum recurso coleta histórico sozinho).** O legado, ao abrir o Enviar Processo
com a opção ligada (que é o padrão), chamava `mergeAllAndamentosProcesso`: coletava o HISTÓRICO COMPLETO do processo (dezenas de POSTs
em processo longo) só para saber a unidade de cada documento (`listDocumentos[].unidade`) e a data, e então filtrava
`assinado == false`, `unidade == sigla da unidade atual` e `nativo` (ícone de documento interno). Agora:

| Legado | Módulo |
| --- | --- |
| Unidade do documento vinda do histórico completo, coletado a cada Enviar Processo | Unidade vinda da própria árvore (SEI 4+: `unidadeGeradora`, a sigla do `anchorUG`); **sem coleta de histórico, nunca** |
| Data do documento (do histórico) na lista | Só quando o histórico completo JÁ está no cache de 30 min (coletado por clique, Gantt ou cards): a data de geração aparece na lista; senão a lista vem sem data |
| `nativo` = ícone `documento_interno` | Documento do editor do SEI: interno **ou circular** (mesmo critério do chip "Não assinados" do filtro da árvore); cancelado não conta |
| SEI 3.x: unidade pelo histórico | Sem `unidadeGeradora` na árvore (SEI 3.x, fora do alvo) vale o documento, de qualquer unidade |
| Só os documentos que a árvore tinha na tela | Idem, mais os que o SEI inseriu no DOM ao abrir uma pasta; **e** o aviso diz quantas pastas fechadas faltam verificar, em vez de afirmar "tudo assinado", e oferece "Verificar pastas" |
| Diálogo navegava o visualizador de volta ao Enviar Processo | Não navega: só seleciona o documento na árvore |

"Verificar pastas" usa a fila de pastas (`src/pagina/pastas/fila.ts`, ver "Fila de pastas" no filtro): clica no "+" (`ancjoinPASTAn`) de cada pasta fechada, uma de cada
vez, e o SEI carrega a pasta por conta própria (`procedimento_paginar`, o mesmo que o usuário dispararia); depois verifica de novo.
O nome da pasta (`anchorPASTAn`) abre por `javascript:` no `href`, que o navegador bloqueia quando o clique vem do mundo isolado
(erro de CSP no console); o "+" tem ouvinte normal, e o clique ainda leva `preventDefault` para não executar o `href`.

Cessão: `data-seipro-processo-aviso` na janela de topo; `getActionsOnSendProcess` não chama mais `initCheckNaoAssinados`. O legado
continua capaz de tudo isso quando o módulo não está carregado.

### 3. Assuntos e interessados (`src/pagina/modais/lupa.ts`, `src/modelo/lista.ts`, `src/modelo/pesquisador.ts`)

Os painéis ganharam o lápis "Editar assuntos" e (já existia) "Editar interessados": modal `dialog.spro-dialogo` sem Cancelar com a lista do
processo (Retirar/Manter; item novo mostra "Novo" e "Desfazer"), busca incremental (3 letras, 350 ms, Enter pesquisa na hora, seta para baixo
vai aos resultados) no AUTOCOMPLETAR DO PRÓPRIO SEI e o botão Salvar, que grava pela lupa do formulário do processo.

- Núcleo: `alterarProcesso` ganhou `assuntos` (`selAssuntos`/`hdnAssuntos`); `lerFormularioDoProcesso` traz `assuntos`, os itens "negados"
  e `pesquisarAssuntos`/`pesquisarContatos`, que usam o link do `infraAjaxAutoCompletar` lido do script da tela (`hdnIdAssunto` e
  `hdnIdInteressadoProcedimento`; nunca montado) e a codificação da tela (o de contatos já codifica o termo). `MetadadosProcesso` traz
  `assuntosItens`, `interessadosItens` e `idTipo`. Os mesmos ids e a mesma codificação no fonte do SEI 5.0.0.
- Prova de sucesso e fila: igual às demais edições (`alterarProcesso` com `aplicar: true`, o SEI precisa sair de `procedimento_alterar`;
  fila do processo; só o painel afetado muda). Não aparece em sigiloso (os painéis nem existem) nem em processo não aberto na unidade
  (sem `editavel`, como Tipo, Nível e Observações).
- Regras do SEI replicadas: o processo precisa de ao menos um assunto (`Informe os Assuntos.` da tela; o modal e o núcleo recusam antes de
  gravar); assunto ou interessado acrescentado por OUTRA unidade não se retira (`arrAssuntosNegados`/`arrInteressadosNegados` do script da
  tela; o modal mostra "Acrescentado por <sigla>" sem botão, e o núcleo lança a mensagem da própria tela).
- Estados: carregando (formulário), erro com "Tentar de novo" (formulário e pesquisa), "Digite mais N letras", "Pesquisando…" (`aria-busy`),
  "N resultados", vazio ("Nenhum resultado para ..."), item já no processo desabilitado; `aria-label` em tudo (nenhum `title`); o foco vai ao
  campo de busca ao abrir e ao próximo "Adicionar" livre depois de adicionar. A resposta de uma busca antiga é descartada e a requisição é abortada.

### 4. Processos do interessado (`sei-nucleo/src/dominio/pesquisa.ts`, `src/pagina/modais/interessado.ts`, `src/modelo/buscaProcessos.ts`)

Na linha de cada interessado do painel, o botão "Processos de <nome>" abre o modal com a lista (número, tipo, unidade com sigla e nome,
usuário com nome e login, data), os dois filtros do legado ("Tramitados na unidade" = `chkSinTramitacao`; "De mesmo tipo (<tipo>)" =
`selTipoProcedimentoPesquisa`, pelo `idTipo` do processo) e "Mais resultados (N restantes)" (páginas de 10, `hdnInicio`). Clicar no número
abre o processo por `abrirProcesso` (`@comum/pagina/abrir`: pesquisa rápida do cabeçalho, nunca um link montado); Ctrl ou Cmd (ou o botão
do meio) abre em outra aba e mantém o modal.

Núcleo: `pesquisarProcessosDoInteressado(sei, {interessadoId, tramitadoNaUnidade?, tipoProcesso?, inicio?})` é a mesma pesquisa da tela
(`protocolo_pesquisar`, o formulário do menu, com `rdoPesquisarEm=P` e `hdnIdContato`); só vêm os processos que o usuário pode ver. Lê o
resultado com `lerResultados` (agora com `idProcedimento`, `unidadeNome`, `usuarioNome` e o total também em "13 resultados", que é como
a última página escreve). **Com um único resultado o SEI pula direto para o processo** (`procedimento_trabalhar`): o módulo lê só o número
(título da tela) e o id da URL, sem buscar a árvore. Rede: um GET do formulário da pesquisa e um POST por página. Divergências do
legado: não usa iframe; sigiloso não tem o painel; o legado montava a URL do processo à mão (`...?acao=procedimento_trabalhar&id_procedimento=`),
que derruba a sessão no SEI 5.

### 5. Edição da anotação NO LUGAR, sem modal (`src/pagina/paineis/anotacaoEditor.ts`, `anotacoes.ts`)

O modal de edição da anotação foi apagado (a pele de post-it e o rodapé que se sobrepunha ao contador ficaram para trás). Clicar no papel do cartão, no
lápis, no "+" ou em "Adicionar anotação" troca o cartão, no mesmo painel, por um editor com a mesma pele do post-it (amarelo nos dois temas):

- **Área de texto** (`aria-label="Anotação"`) que CRESCE com o conteúdo (mede o `scrollHeight`; teto de 60% da altura do quadro, depois rola), limite de **500
  caracteres** (o SEI: `definirAnotacao` corta em 500 e o legado tem `maxlength=500`), contador "N caracteres restantes" e, no limite, "Você atingiu o número máximo
  de caracteres.". O texto gravado é aparado.
- **Barra de ferramentas** em linha própria (`role=toolbar`, quebra de linha em vez de sobrepor, qualquer largura): Salvar, Prioridade (`aria-pressed`), Checklist
  (alterna `[ ]` nas linhas selecionadas, como o legado), subir e descer linhas, data (`<input type=date>`: coloca ou troca a primeira data `dd/mm/aaaa` do texto),
  Remover (só anotação existente, com confirmação) e Descartar. Todos os botões têm `aria-label`; alvos de 26 px; sem `title`.
- **Checklist**: Enter no fim (ou no meio) de um item abre o próximo item ABERTO levando o resto da linha; Enter em item vazio tira a marca e sai da lista;
  Alt+seta para cima/baixo move as linhas selecionadas (com o cursor sem seleção, ele continua na mesma coluna: digitar não apaga nada). Marcar e desmarcar
  itens continua direto no cartão, sem entrar em edição: grava na hora (`alternarItemDaAnotacao`, lendo a anotação dentro da fila) e o painel relê.
- **Atalhos**: Ctrl/Cmd+Enter salva; Esc descarta, e só pergunta ("Descartar as alterações desta anotação?") se houver mudança (texto OU prioridade).
- **Quando grava (decisão pelo legado, `sticknoteSave_`)**: o legado gravava ao SAIR do campo (blur, com 500 ms de espera e sem gravar se o mouse estava na barra) e
  tinha o botão salvar; o editor faz as duas coisas. Sair do campo grava só se mudou, e só com **gesto do usuário**: clique fora do editor neste quadro, Tab, ou o foco
  ir para OUTRO quadro visível do SEI (o visualizador do documento). O foco que some sem gesto (captura de tela, diálogo, script da página, trocar de aba) NÃO grava, nem
  fecha o editor. Sair sem mudança fecha o editor. Texto apagado nunca grava sozinho (apagar tudo e Salvar pergunta "Tem certeza que deseja remover esta anotação?").
- **Estados**: "Salvando…" (campo só de leitura, botões travados, `aria-busy`); em erro o editor continua aberto com o texto digitado, a mensagem do SEI (`role=alert`) e
  "Tentar de novo". Quando a escrita do núcleo (`definirAnotacao`, `{aplicar: true}`, na fila da loja) confirma, o valor gravado entra na fatia como pronto (sem piscar o
  texto antigo) e a releitura confere com o SEI.
- **O painel não derruba o editor**: o painel devolve sempre o MESMO elemento e a casca (`sincronizarFilhos` em `ui/painel.ts`) só mexe no DOM do que mudou, em vez de
  `replaceChildren` (que tirava o campo da página e perdia o foco). Se a fatia mudar enquanto se escreve, o editor só marca `data-desatualizado` e mostra "Esta anotação mudou no
  SEI enquanto você editava. Se salvar, a sua versão substitui a do SEI." com "Usar a versão do SEI" (nada do que foi digitado se perde sem pedir). Se a árvore se refizer e
  o painel for remontado, o editor volta com o texto (o foco não).
- Sigiloso e processo não aberto na unidade seguem só de leitura (sem lápis, sem "+", sem clique no papel).

Divergências do legado: o legado não tinha reordenar linhas nem Enter de checklist (só alternava a marca nas linhas); gravava ao perder o foco da janela; apagar tudo e sair
gravava a remoção sem perguntar.

### Testes (etapa 7)

`processo/tests/verificar-titulo-aviso.ts` (título: formato, cache, rede, erro, sigiloso, `disablequery`; aviso: modelo na árvore real, dialogo,
datas só com histórico em cache, outra unidade, árvore inacessível, duas cópias da extensão, pastas fechadas e "Verificar pastas", documentos
do DOM), `verificar-lupa.ts` (lista editável, pesquisador, modais de assuntos e interessados), `verificar-anotacao.ts` (o editor inline: abrir, digitar, contador, salvar, erro sem perder o texto, fatia mudando durante a edição, checklist, atalhos, sair do foco, descartar e remover) e, em `verificar-paineis.ts`, o painel (lápis, clique no papel, a fatia atualizando sem refazer o campo, `sincronizarFilhos`),
`verificar-processos-interessado.ts` (paginação, corrida, filtros, modal sobre a pesquisa real). No núcleo: `verificar-lupas-processo.ts`
(negados, lupa, pesquisa com o XML real, gravação, prova de sucesso) e `verificar-pesquisa-interessado.ts` (páginas reais, único resultado,
vazio, erro). Fixtures reais anonimizadas do SEI SP em `sei-nucleo/tests/fixtures/sei41` (ver o `LEIAME.md`).

### Resultado ao vivo (24/10/2026, SEI SP de treinamento 4.1.5, unidade TESTE)

| Cenário | Resultado |
| --- | --- |
| Título da aba em 5 processos, sem cache | mediana 272 ms depois da árvore (223 a 540 ms); `data-seipro-processo-titulo` na janela de topo, o legado não regrava |
| Título com cache | no mesmo instante da árvore (a diferença medida foi de -89 a -16 ms: o título chega antes dos nós) |
| Título: sem especificação; sigiloso; `disablequery` | `SEI - Processo <número>`; sigiloso fica `SEI - <número>` do próprio SEI; com `disablequery` o módulo não mexe |
| Aviso: banner e diálogo | 0,4 a 1,9 s depois do clique em Enviar Processo (tempo do SEI), nenhuma requisição do módulo; o `#checkNaoAssinados` legado não aparece |
| Aviso: pastas fechadas | 3 pastas fechadas avisadas; "Verificar pastas" abre as 3 em 3 s; de 1 para 35 pendentes (os mesmos 35 do destaque do legado e do chip do filtro) |
| Aviso com e sem histórico em cache | sem cache: lista sem datas; com o Gantt aberto antes (cache de 30 min): a data de geração aparece (`18/10/2026`) |
| Aviso com `naoassinados` desligada; perfil limpo (só 4 opções) | nenhum aviso; no perfil limpo o aviso e o título funcionam (o iframe oculto continua sendo criado: ver "O que sobra") |
| Assuntos: adicionar, retirar | pesquisa "contrata": 41 resultados; adicionado "004.01.05.005" (painel e SEI atualizados em 0,9 s), retirado: estado final IGUAL ao original, conferido abrindo o formulário de novo |
| Interessados: adicionar, retirar | pesquisa "seguran": adicionado um contato (id e nome no painel e no SEI), retirado: estado final IGUAL ao original |
| Processos do interessado | contato órgão com 13 processos: 10 + "Mais resultados (3 restantes)" = 13; "Tramitados na unidade": 2; mais "De mesmo tipo (Decreto)": 1; sem filtros: volta a 13; clique abriu o processo pela pesquisa rápida e o título da aba mudou |
| Rede do módulo nas edições | só `procedimento_alterar` (GET do formulário, POST de gravação) e o autocompletar (POST); nenhuma `arvore_montar`/`procedimento_visualizar`/`atribuicao_cadastrar` partiu do bundle do módulo (as que apareceram no log vêm do jQuery do legado: iframe oculto) |
| Edição da anotação (substituída no item 5) | ver a tabela "Edição da anotação no lugar" abaixo |
| Console | sem erro nem aviso do módulo em todas as rodadas |

Capturas em `scratchpad/live/shots/`: `aviso-1.png`, `aviso-pastas.png`, `aviso-com-cache.png`, `lupa-assuntos-1..3.png`, `lupa-interessados-1.png`,
`interessado-1..3.png`, `anotacao-antes-{claro,escuro}.png`, `anotacao-depois2-{claro,escuro}.png`, `anotacao-largura-{900,520,400}.png`,
`sigiloso-titulo-aviso.png`.

### Edição da anotação no lugar: resultado ao vivo (24/10/2026, SEI SP de treinamento 4.1.5, unidade TESTE, processo `99906.713-630.000032/2025-82`)

Tudo num processo só; o estado inicial foi guardado (texto exato e prioridade) e o final conferido reabrindo o processo pela pesquisa rápida: **igual ao original**
(`Aguardando parecer da área técnica.` + 3 itens de checklist, com prioridade). Teclado de verdade pelo `page.keyboard` do Puppeteer.

| Cenário | Resultado |
| --- | --- |
| Abrir pelo lápis e clicando no texto do cartão | o editor entra no lugar do cartão, com o foco no campo; nenhum `<dialog>` aberto (nem no quadro nem no topo) |
| Digitar, contador, Enter em checklist, Enter em item vazio, Alt+seta | `[ ] item` abre o próximo item; Enter em item vazio sai da lista; Alt+cima move a linha e o cursor continua na coluna |
| Crescer com o conteúdo | 137 px (7 linhas) para 254 px (13 linhas); contador "249 caracteres restantes" |
| Ctrl+Enter | "Salvando…", depois o cartão com o texto novo; reaberto no SEI o texto é o mesmo |
| Marcar item no cartão | não entra em edição; gravou (reaberto: `[true,false,false,true]`) |
| Sair do campo clicando em outro lugar do quadro | gravou sozinho (reaberto no SEI) |
| Sair do campo clicando no quadro do visualizador (outro quadro) | gravou sozinho |
| Captura de tela, diálogo e troca de janela | NÃO gravam nem fecham o editor (o foco do quadro oculto `frmCheckerProcessoPro` não conta) |
| Erro: `setOfflineMode(true)` e Salvar | o editor segue aberto, "Falha ao falar com o SEI: Failed to fetch" + "Tentar de novo", o texto digitado preservado; de novo com rede: gravou |
| Painel refeito com o editor aberto (a raiz dos painéis removida da página) | os painéis voltam sozinhos e o editor volta com o texto; o foco não volta |
| Esc com mudança | confirmação ("Descartar as alterações desta anotação?"); "Cancelar" mantém o editor e o texto; "Descartar" volta ao cartão sem gravar |
| Remover (lixeira do cartão) e "Adicionar anotação" | confirmou, o SEI ficou sem anotação ("Sem anotação."); o editor novo abre vazio e sem "Remover"; recriada com o texto e a prioridade originais |
| Claro e escuro | papel amarelo nos dois; área de texto sem fundo próprio; botões legíveis (`shots/editor-{claro,escuro}.png`) |
| Larguras do papel de 170, 230 e 240 px | a barra quebra em 4 a 7 linhas e nenhum item se sobrepõe a outro nem sai do papel; o contador fica sobre a barra (`shots/ed-6-largura-*.png`) |
| Console | nenhum erro ou aviso do módulo |

Capturas em `scratchpad/live/shots/`: `ed-1-aberto-claro.png`, `ed-3-cresce-claro.png`, `ed-4-confirma-descartar.png`, `ed-5-aberto-escuro.png`, `ed-6-largura-{240,300,520}.png`,
`ed-7-digitado-claro.png`, `ed-8-cartao-salvo-claro.png`, `ed-9-erro-{claro,escuro}.png`, `ed-10-vazio-claro.png`, `ed-11-final-restaurado.png`, `editor-{claro,escuro}.png`, `editor-largura-{240,300}.png`.

Armadilhas da rodada: (1) o Chrome for Testing recente DESABILITA extensão descompactada com o perfil sem "modo desenvolvedor" (`unsupportedDeveloperExtension`): `chrome.developerPrivate.updateProfileConfiguration({inDeveloperMode: true})`
na página `chrome://extensions` e reativar; `chrome.developerPrivate.reload(id)` serve para recarregar o `dist/` e mantém o storage; (2) `page.screenshot` tira o foco do quadro (`WINBLUR`) e põe o foco
em um iframe OCULTO (`frmCheckerProcessoPro`): uma primeira versão do editor tratava isso como "foco foi para outro quadro" e gravava sozinha; (3) no macOS, Ctrl+End não vai ao fim do texto.
**Não visto ao vivo**: o aviso "mudou no SEI enquanto você editava" (sem um segundo usuário/aba para mudar a anotação durante a edição; coberto nos testes com o `linkedom`).

### Divergências e pendências da etapa 7

- SEI 5: não exercitado ao vivo (sem acesso nesta rodada). Os campos e o autocompletar vêm do fonte do 5.0.0; o aviso e o título não dependem
  de nada específico do 4.1 além de `#divInfraBarraLocalizacao` (que o 5 também tem) e do `unidadeGeradora` da árvore.
- Aviso: documentos de pastas fechadas só entram depois de "Verificar pastas" (o aviso diz quantas faltam). Circular conta como do editor.
- Assuntos e interessados: não cria contato nem assunto; um contato que a pesquisa não acha continua precisando da tela do SEI.
- Pesquisa do interessado: lê só o que o SEI devolve na primeira tela de cada página; um interessado com milhares de processos pede página a página.
- O título do editor era do legado (`updateTitlePage`, apagada no plano 4) e hoje é de `editor/src/pagina/dados.ts`; a URL amigável é deste pacote desde o plano 2.
- Anotação inline: SEI 5 não exercitado ao vivo (o editor só usa o formulário de `definirAnotacao`, já provado nos dois SEI nos testes do núcleo). O foco não volta ao campo quando a árvore se refaz e o painel é remontado.
  "Sair do campo grava" depende de `topo.activeElement` (quadro visível) para distinguir clique em outro quadro de captura de tela: em SEI com outra estrutura de quadros esse caso pode não gravar, o botão Salvar e o Ctrl+Enter continuam valendo.

## Seletores com busca nos modais (24/10/2026)

As listas de escolha única dos modais (a lista nativa de rolagem da Atribuição e o `<select multiple>` do Marcador, que ficaram feios no SEI) viraram o
**seletor com busca do SEI Pro**, `criarCombo` de `@comum/ui/combobox`, o mesmo de Favoritos, Projetos, Demandas e Histórico. O popup mora DENTRO do
`dialog.spro-dialogo` (não é cortado) e sobe quando falta espaço embaixo.

### O que trocou

| Modal | Antes | Agora |
| --- | --- | --- |
| Atribuição | campo Buscar + `<select size>` com "login - Nome" | seletor com busca por login e nome (sem acento nem caixa): **login** forte e nome completo suave; o usuário atual vem marcado; contagem "15 usuários na unidade"; "Remover atribuição" segue como botão (só aparece com atribuição) |
| Marcador (adicionar e editar) | `<select multiple>` | seletor com busca; cada opção e o valor escolhido com a **etiqueta SVG na cor do marcador** (e a nota "Atual: …" do editar); prazo, vencimento e texto como estavam |
| Acompanhamento especial: Grupo | `<select>` | seletor com "(sem grupo)" como primeira opção |
| Tipo de processo | lista com busca (≥ 9 itens) | seletor com busca, 150 por vez e "Mostrando 150 de 584. Digite para refinar." |
| Nível de acesso: Hipótese legal | lista com busca | seletor com busca; só é pedida ao SEI quando o nível é Restrito (`adiar`), uma vez só |

Não mudaram: assuntos e interessados (autocompletar próprio), o seletor segmentado Público/Restrito (dois itens, `radiogroup`) e todas as regras de gravação.
`listaComBusca` e o CSS `.spro-p-lista`/`.spro-p-busca` foram removidos.

### Estados e acessibilidade

`escolhaComBusca` (`src/pagina/modais/comum.ts`) monta o seletor e cuida da carga: o modal abre na hora; o botão mostra "Carregando…" (`aria-busy`) e a
lista, um esqueleto; a falha vira "Não foi possível carregar" no botão (borda de erro) e, na lista, a mensagem (`role=alert`) com **Tentar de novo**
(também alcançável por Tab). `role=combobox` no botão, `listbox`/`option` na lista, `aria-expanded`, `aria-activedescendant` (já do componente),
`aria-label` no botão e na busca. Teclado: digitar no botão abre já com a letra, setas, Home/End, Enter escolhe, Esc fecha SÓ a lista (o modal fica), Tab.
Sem `title` e sem `innerHTML`; o foco inicial do modal cai no seletor.

### Cores do marcador (`src/ui/tagMarcador.ts`)

O SEI diz a cor pelo nome do arquivo do ícone (`data-imagesrc="svg/marcador_azul_marinho.svg?18"` no `<option>`, `<img src>` na tabela do processo). Os 32
nomes do SEI 4.1/5.0 (36 arquivos menos adicionar, anotacao, gerenciar e remover) foram mapeados para o hex do `fill` dos SVG do 5.0.0. Dois temas: no claro vale o hex do
SEI; no escuro, o que tem luminância relativa < 0,17 é clareado até passar disso (azul marinho `#002d9e` vira `#6681c5`, verde escuro e vinho idem) e o preto vira `#d5d9de`.
Um contorno fino (a cor do texto a 32%) segura o amarelo e o branco no fundo claro. Sem ícone ou nome desconhecido: cinza `#9aa3ac` nos dois temas (marcador inativo
ou sem cor). A etiqueta é `glifo("tag")` com `--spro-tag` e `--spro-tag-escuro` no `style`; o CSS escolhe pelo `data-tema="escuro"`. O painel **Marcador** do quadro
passou a usar a mesma etiqueta (antes era o `<img>` do SEI, que não acompanhava o tema escuro: o preto sumia), agora ANTES do nome.

### Componente comum (`sei-comum/src/ui/combobox.ts`, `base.css`): o que foi acrescentado (tudo opcional, usos existentes intactos)

- `OpcaoCombo.complemento` (texto suave ao lado do rótulo; entra na busca e no destaque) e `OpcaoCombo.marca` (fábrica de um nó à esquerda, na opção e no botão).
- `ConfigCombo.limite` (desenha N opções; o resto aparece ao filtrar, com o aviso de quantas faltam), `resumo` (frase sob a lista) e `dicaBusca`.
- `Combo.definirEstado({tipo: "pronto" | "carregando" | "erro", ...})`, com esqueleto, mensagem e "Tentar de novo" (`prefers-reduced-motion` desliga o brilho).
- Na ordenação da busca, quem tem o termo no início do rótulo vem antes; depois, quem o tem no início de uma palavra do rótulo OU do complemento.

### Testes

`tests/verificar-combo-modais.ts` (68 verificações): cores (32 nomes, claro/escuro, luminância, desconhecida), opções (login/nome, marca nova por chamada), e cada modal com
operações falsas: carregando com esqueleto, filtro por login e por nome sem acento, teclado, valor inicial, Remover atribuição, erro e Tentar de novo, marcador (tag na cor, prazo, edição,
troca tira o antigo), grupo "(sem grupo)", 220 tipos limitados e hipótese só no Restrito. Em `sei-comum`, `verificarComboboxExtensoes` cobre complemento, marca, estados e lista longa.

### Resultado ao vivo (24/10/2026, SEI SP de treinamento 4.1.5, unidade TESTE, processo `99906.713-630.000032/2025-82`)

| Cenário | Resultado |
| --- | --- |
| Atribuição: abrir | esqueleto enquanto carrega (4 linhas), depois 15 usuários; `pedro.soares` marcado e no botão; foco no seletor |
| Atribuição: buscar, atribuir, remover, devolver | "lucas" achou `lscalima`; Enter + Salvar: painel "atribuído para lscalima"; Remover atribuição: "não atribuído"; de volta a `pedro.soares`; reaberto: **igual ao original** |
| Marcador: adicionar com cor e desfazer | `Teste!` (laranja) com o texto "combo teste": painel com a etiqueta laranja; Editar abre com o marcador, a tag e o texto; remover pelo painel; reaberto: `Para Bruna assinar` (azul marinho) e `teste` (preto), **igual ao original** |
| Cores | as 14 opções do SEI SP com a cor certa (rosa, vermelho, amarelo, branco com contorno, azul marinho, verde amazonas, laranja, preto...) |
| Claro e escuro | lista, busca, destaque, esqueleto e painel legíveis nos dois; azul marinho e preto viram tons claros no escuro |
| Esc | com a lista aberta, fecha só a lista; de novo, fecha o modal |
| Larguras e alturas | viewports de 420x560, 360x740 e 900x420: lista dentro da janela (encolhe em altura); com o modal mais embaixo a lista abre PARA CIMA |
| Tipo de processo | 584 tipos: 150 desenhados + resumo "584 tipos" e "Mostrando 150 de 584"; "servicos" filtra para 61, com o trecho em destaque |
| Hipótese legal | lista de hipóteses do SEI no seletor, só pedida ao abrir o nível restrito |
| Console | nenhum erro nem aviso do módulo |

Capturas em `scratchpad/live/shots/`: `combo-atrib-{0-carregando,1-fechado,2-aberto,3-filtro}-{claro,escuro}.png`, `combo-marc-{1-fechado,2-aberto,3-escolhido}-{claro,escuro}.png`,
`combo-marc-4-preenchido-claro.png`, `combo-marc-5-painel-{claro,escuro}.png`, `combo-marc-6-editar-claro.png`, `combo-tipo-{1-aberto,2-filtro}-{claro,escuro}.png`,
`combo-acomp-1-aberto-claro.png`, `combo-nivel-1-aberto-claro.png`, `combo-largura-420-baixa.png`, `combo-largura-360.png`, `combo-altura-420.png`, `combo-sobe-quando-falta-espaco.png`.

Armadilha: o CSS do SEI pinta todo `input` da janela de topo (fundo cinza `#dfdfdf`) e vencia o `.spro-combo-busca` do componente; `processo.css` repete a regra com `dialog.spro-p-dialogo .spro-combo-pop input.spro-combo-busca`.

### Divergências e pendências

- "Sem atribuição" ficou como o botão existente (Remover atribuição), não como item da lista: é uma ação destrutiva, fica separada e só aparece quando há atribuição.
- A capa (quadro do visualizador) ainda usa o `<img>` do SEI para o marcador; só o painel do quadro da árvore e os modais ganharam a etiqueta própria.
- Marcador no SEI 5: não exercitado ao vivo (o `data-imagesrc` e a tabela do processo vêm do fonte do 5.0.0).
- Os bundles de Favoritos, Projetos, Demandas, Histórico, Processos em Lote, Ações em Lote, Documentos em Lote e Grade do controle foram regerados (o CSS e o componente comuns mudaram; nada do comportamento deles).

## Fechamento (etapa 6, Task 13)

### Fluxo completo ao vivo, numa sessão contínua (SEI SP de treinamento 4.1.5, unidade TESTE, 24/10/2026)

Processo `99906.713-630.000032/2025-82` (60 documentos, 169 andamentos em 2 páginas). Sequência: abrir (sem cache) → painéis → editar uma
anotação e desfazer → menu do documento (copiar número SEI) → capa → Calcular → Gantt → comparativo → exportar CSV → filtro (chips,
busca, Esc) → reabrir com cache → limpar o cache e reabrir. Duas configurações: TODAS as opções ligadas (menos `disablequery`) e PERFIL
LIMPO (Chrome novo) só com `infoarvore`, `menurapido` e `filtroarvore`. Em ambas: todas as etapas passaram, a anotação voltou idêntica ao
original (conferida reabrindo o modal), a área de transferência recebeu `0105060`, o CSV saiu com BOM, `;` e 6 linhas, o "Consultar
Andamento" nativo não foi tocado, **0 erros de console** (nem avisos `[SEI Pro]`). Marco zero da tabela de painéis e capa: a árvore na tela.

| Medida | Todas as opções | Perfil limpo + só do módulo |
| --- | --- | --- |
| Árvore na tela, contada do pedido (1º processo do perfil, sem cache) | 3,2 / 5,6 / 6,2 / 1,8 s (4 medições; servidor do SEI) | 1,9 s |
| Painéis prontos depois da árvore, 1º processo do perfil, sem cache | 0,6 a 3,1 s (3,1 / 1,6 / 2,7 / 0,6 s) | 0,29 s |
| Painéis prontos depois da árvore, sessão aquecida, sem cache | 0,33 s | 0,45 s |
| Painéis prontos depois da árvore, com cache (o conteúdo do cache aparece junto com a árvore; a rede confirma) | 0,49 s | 0,36 s |
| Capa depois da árvore (o visualizador chega depois, ritmo do SEI): 1º processo / com cache / aquecida | 1,4 a 1,8 / 1,3 / 0,6 s | 1,4 / 0,6 / 1,3 s |
| Barra do filtro | junto com a árvore (até 0,2 s antes de os nós serem desenhados) | idem |
| Editar anotação (salvar e o painel mostrar o novo texto) / desfazer | 0,8 a 1,8 s / 0,5 a 2,7 s (SEI) | 2,2 s / 0,46 s |
| Menu do documento abre (inclui os 150 ms de espera do mouse) | 0,17 a 0,19 s | 0,18 s |
| Calcular (169 andamentos, 2 páginas: 2 GET + 3 POST) | 1,6 s | 1,6 s |
| Gantt abre com o histórico em cache / comparativo / CSV | 34 a 101 ms / 17 a 23 ms / 76 a 135 ms | 34 ms / 22 ms / 66 ms |
| Filtro: aplicar um chip (60 documentos) | 1,2 a 1,9 ms | 2,7 ms |

Metas da spec: 300 ms com cache e 2 s por painel sem cache. Com cache e na sessão aquecida, cumpridas no sentido de "o primeiro conteúdo
aparece junto com a árvore"; "todos os painéis fora de carregando ou desatualizado" leva 0,33 a 0,49 s (a rede confirma o cache). No PRIMEIRO
processo de um perfil novo, com todas as opções do legado ligadas, 2 das 4 medições passaram de 2 s (3,1 e 2,7 s); a quarta, feita com log de
rede, deu 0,6 s e mostrou os 6 GETs de dados do módulo terminando entre 0,1 e 0,6 s depois de pedidos. Não consegui reproduzir uma medição
lenta com log de rede, então a causa (servidor do SEI e o legado pedindo muita coisa ao mesmo tempo no primeiro processo) é hipótese, não
prova. Fica como pendência de acompanhamento.

### SEI 5

Não testado no SEI 5. A única credencial de teste do SEI 5 conhecida é a do ambiente de homologação do MJ, e ela não consta com senha na
memória do autor (precisaria de login manual); produção (`sei.mj.gov.br`) nunca se usa. Fica como a pendência número 1.

### Portões (24/10/2026, na worktree, branch `feat/processo-ts`)

| Pacote | `tipos` | `verificar` |
| --- | --- | --- |
| processo | ok | 680 ok |
| sei-nucleo (+ `build`) | ok | 511 ok |
| sei-comum | ok (havia 1 erro de tipo antigo em `tests/verificar-opcoes.ts`, que já existia no master; corrigido) | 763 ok |
| opcoes-pagina (+ `build`) | ok | 645 ok |
| acoes-lote / agente-ia / documentos-lote / favoritos / historico / processos-lote | ok | 704 / 1669 / 961 / 620 / 485 / 723 ok |
| estilo-avancado / link-permanente / ferramentas-pdf | ok | 132 / 117 / 6 ok |
| projetos | ok | 2588 ok |
| anotacoes-controle / grade-controle / menu-suspenso / ordem-paineis / pesquisa-rapida / prazos / blocos-assinatura | ok | verdes (34 / "tudo certo" / 17 / 41 / 19 / 58 / OK) |
| demandas | ok | 1038 ok, **1 falha que já existe no master** ("sem projeto com etapas abertas": `tests/verificar-integracao-projetos.ts`), reproduzida num `git archive` do master; não tem relação com o módulo |

`node tools/check-dom-injection.mjs` (com os dois bundles em `ARQUIVOS_GERADOS`): 0 erros, 0 avisos. `node tools/patch-manifests.mjs
--check`: 0 manifests a ajustar (a worktree só tem o `dist/manifest.json` do Lab; os derivados são gerados do Lab e, por decisão da
spec, não recebem o módulo). Bytes: os dois bundles e `dist/html/options.js` só ASCII; as linhas que a branch acrescentou em
`dist/js/sei-pro-arvore.js` e `sei-functions-pro.js` (escritos à mão) não têm nenhum byte acima de 127 (os 381 de
`sei-functions-pro.js` já eram do master) nem NUL; sem cópias "nome 2.ext" do iCloud.

### Portões da etapa 7 (24/10/2026)

`tipos` sem erro e `verificar` verde em todos os pacotes que importam o núcleo ou o comum: processo 822, sei-nucleo 562, sei-comum 763,
opcoes-pagina 645 (não foi tocada), acoes-lote 704, agente-ia 1669, documentos-lote 961, favoritos 620, historico 485, processos-lote 723,
projetos 2588, estilo-avancado 132, link-permanente 117, ferramentas-pdf 6, anotacoes-controle 34, grade-controle, menu-suspenso 17,
ordem-paineis 41, pesquisa-rapida 19, prazos 58, blocos-assinatura; demandas 1038 com a mesma 1 falha que já existe no master
(`verificar-integracao-projetos.ts`). `node tools/check-dom-injection.mjs`: 0 erros, 0 avisos; `node tools/patch-manifests.mjs --check`:
0 manifests a ajustar. Os dois bundles e as linhas novas de `dist/js/sei-functions-pro.js` só têm ASCII (os 381 bytes altos do arquivo já
eram do master).

### Portões da rodada de harmonia e anotação inline (24/10/2026)

`tipos` sem erro e `verificar` verde: processo 909 (eram 822), sei-nucleo 562. `node tools/check-dom-injection.mjs`: 0 erros, 0 avisos. Os dois bundles só têm ASCII.
`sei-comum` e `opcoes-pagina` não foram tocados (o módulo ganhou glifos próprios em vez de acrescentar ícones ao `ui/dom.ts` compartilhado).

## Alinhamento vertical dos ícones fixos do documento (26/10/2026)

**Causa.** Na árvore do SEI (3.1, 4.1 e 5) `div.infraArvore` tem `line-height: 0` e o nome (`a.infraArvoreNo`), a unidade (`a.infraArvoreInformacao`) e os
ícones nativos ficam em `vertical-align: text-top`. Com `line-height: 0` o CENTRO dessas caixas cai exatamente no topo da área de conteúdo da linha. Os nossos ícones
(`span.action-doc.spro-pm-icone`, `inline-flex` de 19 px, `vertical-align: middle`) são caixas atômicas de altura cheia: ficavam 8 px abaixo do texto e eram maiores
que os 16 px dos ícones nativos. O CSS do legado (`span.action-doc { vertical-align: super }`) não chegava a valer (especificidade menor), mas o "super" do Estilo
Avançado (`.seiSlim_arvore #divArvore a`) mostra que o alinhamento do nome muda conforme o modo.

**Correção (`estatico/processo.css`).** Caixa de altura fixa `--spro-pm-h: 16px` (svg de 12 px, padding 2), `vertical-align: text-top` e `margin-top: calc(var(--spro-pm-h) / -2)`:
o topo da caixa vai para o text-top e a margem negativa sobe meia altura, então o centro coincide com o do texto, da unidade, do alvo e da caneta, qualquer que seja a
fonte. Não depende de `line-height` do ícone nem de medir nada em JS. No Estilo Avançado (`.seiSlim.seiSlim_arvore`, nome em `baseline`) a variante é
`vertical-align: middle` + `top: -1.6px`. Tooltip (`::after`), menu, classes e `data-*` não mudaram; o tooltip continua em `top: calc(100% + 3px)`.

Centro Y medido ao vivo (SEI SP 4.1.5, 59 documentos com ícones, `getBoundingClientRect`), diferença para o centro do texto do nome (px):

| Elemento | Antes | Depois |
|---|---|---|
| ícone de ação (caixa e svg) | +8,1 a +8,2 | +0,2 a +0,3 |
| badge da unidade (`anchorUG`) | 0 | 0 |
| alvo / anotação (`anchorNA`), caneta (`anchorA`), ciência (`anchorCD`) | -0,7 a -0,8 | -0,7 a -0,8 |
| ícone do documento (`anchorImg`) | -0,7 a -0,8 | -0,7 a -0,8 |
| Estilo Avançado emulado (classes `seiSlim seiSlim_arvore`) | +1,6 | 0 a +0,1 |

Também medido: ícones desligados (`optionsFlashMenu_iconstree = "disabled"`) e `menurapido` desligado: 0 ícones, badge a 0,00 px do texto em todas as 61 linhas; ligado de novo: 157
ícones. Linha selecionada (realce azul), cancelado, externo (e-mail, PDF), com e sem badge/alvo/caneta: o centro é o da âncora, que não muda. Capturas (clique
real não necessário: a classe de seleção foi posta no span, igual à do SEI) em `scratchpad/live/shots/alinha-{antes,depois}-{claro,escuro}[-sel].png`.

Testes: `verificar-menu.ts` confere o container (`span.action-doc.spro-pm-icone` irmão do nome, svg 12 px) e as regras do CSS (altura fixa, `text-top`, margem negativa,
variante do Estilo Avançado). Divergências: (1) SEI 5 e SEI 3 com Estilo Avançado não foram vistos ao vivo (a regra do SEI 5 vem do `infra-arvore.css` 5.0.0, igual ao 4.1);
(2) com "duas linhas" ligado o nº SEI da segunda linha continua ~4 px mais baixo que o grupo de ícones: agora o grupo (ação, badge, alvo, caneta) fica alinhado entre si;
(3) o modo escuro foi exercitado pelo atributo `data-spro-tema="escuro"` (cores) sem mudar a geometria.

## Personalizar menu rápido (26/10/2026): `src/pagina/personalizar/`

Pedido: refatorar o modal de "Personalizar menu rápido" (o jQuery UI do legado: `configFlashMenuPro`) e conferir se o menu rápido inteiro já
estava na stack TypeScript. A resposta da auditoria vem primeiro; depois, o que foi construído.

### Auditoria do menu rápido (antes desta rodada e depois)

| Peça do menu rápido | Antes | Agora | O que sobra no legado e por quê |
| --- | --- | --- | --- |
| Menu do processo (número do processo na árvore) | TS (`menuDoc/acoes.ts` `itensDoProcesso`, `menuDoc/ligar.ts`) | TS | "Ações em Lote" (`getDocumentosActions`) e "Copiar para..." (`dialogCopyNewDoc`) seguem por EVENTO ao legado (`seipro-processo-menu`, `data-spro-pm-pedido`): são outras ferramentas, não o menu. "Enviar Documento Externo" dispara `seipro-envio-abrir` para o pacote `envio-documentos/` (plano 5, 09/12/2026; `menuDoc/servicos.ts` `pedirEnvioExterno`: sem o pacote ativo no quadro, avisa que a função ainda carrega) |
| Menu do documento (ícone do documento) | TS (`acoes.ts` `itensDoDocumento`, `menu.ts`) | TS | idem (Copiar para) |
| Ícones fixos ao lado do documento | TS (`menuDoc/icones.ts`), mas ligados só no carregamento | TS, **ao vivo** (liga, desliga e refaz ao mudar a personalização) | nada: `addIconActionsArvore`/`getActionsArvore` foram apagadas em 07/12/2026 (plano 1) |
| Painel da árvore (quais painéis aparecem) | TS (`modelo/paineis.ts`, `arvore.ts`), lido uma vez na carga | TS, **ao vivo** (`paineisVivos.ts`) | `loadSelectedItensPanelArvorePro` (só a leitura da seleção; o estilo dos Processos Relacionados passou para `pagina/nativos.ts` no plano 2) |
| "Ativar menu ao clicar" | TS (`ligar.ts` `cliqueLigado`), mas só se editava no modal legado | TS, editado na tela nova | nada |
| Aliases de nomes antigos (`Add/Remover Urgência`, `Ações em lote`) | TS (`menuDoc/catalogo.ts` `nomeCanonico`) | TS, usado também pela tela nova (lê com o alias, grava o nome novo) | o modal legado perdia a urgência pelo alias; some junto com ele |
| Migração de configuração (chave solta `optionsFlashMenu_*` para dentro do `optionsPro`) | só no legado (`updateOptionsPro`, ao ler a primeira vez) | TS: `opcoes.ts` `valorDaOpcao`/`gravarOpcao` leem a chave solta e gravam como o `setOptionsPro` | nada |
| **Tela de personalização** (4 abas, interruptores, ordem) | **LEGADO**: `configFlashMenuPro`, `configFlashMenuTrPro`, `changeFlashMenuGeneralPro`, `changeFlashMenuPro` (`sei-functions-pro.js`), jQuery UI `tabs`/`sortable`, CSS `.tableFlashMenu` (`sei-pro.css`) | **TS** (`personalizar/`) | o modal antigo continua no arquivo e abre quando o módulo não está (ver "Cessão do legado") |
| Catálogos de itens (`iconsFlashMenu`, `iconsFlashDocMenu`, `iconsFlashDocArvore`, `iconsFlashPanelArvore`) | legado (`sei-functions-pro.js:366-444`) | TS, copiados com os mesmos nomes e a mesma ordem (`personalizar/catalogo.ts`; teste compara com uma fixture extraída do legado e com o arquivo) | o legado ainda os usa (`getLinksArvore`, `getLinksArvoreAjax`, "Ações em lote": `parent.iconsFlashMenu`) |
| Menu e ícones do legado (jquery.toolbar) | cedidos desde a etapa 2 | cedidos | `initToolbarDocs`, `setToolbarDocs`, `getToolbarPro`, `actionToolbarPro`, `actionToolbarDocs`, `updateLinksToolbar`, `callActionsArvore` (`sei-pro-arvore.js`): apagadas em 07/12/2026 (plano 1); `jquery.toolbar` fica carregado (as Atividades usam) |
| Link para a personalização | item "Personalizar menu" no pé dos dois menus; o item do processo e o do documento abriam a janela do legado por evento | o item chama a tela nova direto (e abre na aba do menu de onde veio) | `seipro-processo-menu` com `personalizar` ainda chega a `configFlashMenuPro`, que cede à tela nova (guarda) |
| Botão na página de opções | não existe (só o liga/desliga `menurapido` e o manual `MENURAPIDO`) | idem | `pages/MENURAPIDO.md` (e o GIF) ainda mostra o modal antigo |
| Sincronização entre computadores | **não existe** para estas chaves: ficam no localStorage do SEI (`configViewFlash*`, `optionsPro`), não em `dataValues`/`storage.sync` | idem (nenhum caminho novo criado) | — |

Resto de legado do menu rápido, função por função. Apagadas em 07/12/2026 (plano 1): `initToolbarDocs`, `setToolbarDocs`, `getToolbarPro`, `actionToolbarPro`, `actionToolbarDocs`, `updateLinksToolbar`, `callActionsArvore`, `addIconActionsArvore`, `getActionsArvore`. Ainda no arquivo: `getLinksArvore` (`sei-pro-arvore.js`); o `getTooltipOnSign` saiu no plano 2 (a dica de assinatura é de `decoracao/dicaAssinatura.ts`);
`configFlashMenuPro`, `configFlashMenuTrPro`, `changeFlashMenuGeneralPro`, `changeFlashMenuPro`, `getLinksArvoreAjax` e os catálogos `iconsFlash*` (`sei-functions-pro.js`);
regras `.tableFlashMenu*` (`dist/css/sei-pro.css`). Funcionalidades vizinhas que **continuam por evento ao legado** e não foram portadas, de propósito: Ações em lote,
Copiar para outro processo, Enviar documento externo.

### A tela (`modal.ts`, `modelo.ts`, `catalogo.ts`)

- `dialog.spro-dialogo` na janela de topo (o quadro da árvore é estreito), sem Cancelar nem Ok: o X e o Esc fecham. **Não há "Concluir"**: tudo é salvo AO MUDAR e aplicado ao vivo; um botão final
  só repetiria o que já aconteceu (decisão registrada).
- Quatro abas (`role=tablist`; setas, Home e End; ativação automática): Processo, Documentos, Árvore, Painel, na ordem e com os rótulos do legado; cada uma com o título grande do legado,
  uma linha de descrição, o interruptor GERAL (as chaves `optionsFlashMenu_menuproc/_menudoc/_iconstree/_panelinfo`), o contador "n de m ativos" e a lista.
- Cada item: alça (arrastar), glifo PREENCHIDO próprio (`ui/glifosMenu.ts`, mesma grade e peso de `ui/glifos.ts`; 38 glifos novos, os demais vêm de `glifos.ts`), nome do legado, descrição curta quando
  o nome não basta, etiqueta do grupo (Copiar, Abrir, Ações) nas abas de menu, botões subir/descer e o interruptor (`<button role="switch" aria-checked>`: Espaço e Enter são os do botão nativo).
- Interruptor geral desligado: a lista fica a 50% e todos os controles `disabled` (o legado fazia igual com `.disableOptions`), com aviso quando a OPÇÃO do SEI Pro (`menurapido`, `infoarvore`) está desligada
  nas Opções ("estas escolhas ficam salvas e passam a valer quando você ligar").
- Busca no topo (sem acento nem caixa; casa nome, descrição e grupo; vale em todas as abas e cada aba mostra quantos itens casam). Esc com texto limpa a busca e não fecha o modal.
- "Restaurar padrão" por aba, com confirmação: apaga a chave da lista (volta a "nunca personalizou", como se o usuário não tivesse mexido) e liga a função.
- **Ordem**: só os itens LIGADOS se movem, trocando com o ligado vizinho (a ordem dos desligados nunca é gravada); botões, Alt+seta (no interruptor) e arrastar pela alça. O Painel não reordena
  (a ordem dos painéis é fixa, `ORDEM_FINAL`). `Alt+seta` chama `stopPropagation` porque o SEI usa Alt+setas na janela de topo para andar pela árvore e puxava o foco para lá (medido ao vivo).
- Tema: `data-tema="escuro"` quando o SEI está escuro; cor de destaque do SEI (`corDoTemaSei`, `data-cor-sei`/`--spro-cor-sei`, a mesma regra da capa, clareada no escuro). Tokens `--spro-*`; fonte 13 px,
  descrição 11,5 px, título da aba 15 px (a escala dos modais, não a do quadro da árvore).
- Erro de gravação (cota cheia, janela privada): aparece no modal e a tela volta ao que está salvo.

### Compatibilidade: as chaves e os formatos do legado, byte a byte

| O quê | Onde | Formato |
| --- | --- | --- |
| Lista de cada aba | `localStorage` `configViewFlashMenuPro`, `configViewFlashDocMenuPro`, `configViewFlashDocArvorePro`, `configViewFlashPanelArvorePro` | `[["nome"],["nome"],...]`, só os LIGADOS, na ordem em que o menu os mostra (o legado grava na ordem das linhas da tabela) |
| "Ativar menu ao clicar" | dentro de `configViewFlashDocMenuPro` | entrada `["Ativar menu ao clicar"]` (a tela nova a põe na frente) |
| Interruptor geral de cada aba | `localStorage.optionsPro` | `optionsFlashMenu_menuproc|_menudoc|_iconstree|_panelinfo` = `"enabled"`/`"disabled"` (sem apagar as outras opções do `optionsPro`); a chave solta antiga (`optionsFlashMenu_x`) ainda é LIDA e some quando se grava, como o `updateOptionsPro` |
| Nomes antigos | lidos | `Add/Remover Urgência` e `Ações em lote` valem; a tela grava `Adicionar ou Remover Urgência` e `Ações em Lote` |
| Lista vazia | — | o legado (e o menu) tratam `[]` como "nunca personalizou": vale o padrão. A tela avisa quando uma aba fica sem nenhum item marcado |

Provas: `tests/fixtures/personalizar-capturado-legado.json` é o `localStorage` gravado DE VERDADE pelo modal antigo no SEI SP (script de captura em `scratchpad/live/pz6.mjs`); o teste lê, confere os itens e a ordem, e
**regrava o mesmo estado e exige os mesmos bytes**. `personalizar-perfil-legado.json` cobre os casos de canto (aliases, nome que não existe mais, chave solta, clique). Ao vivo: a tela nova grava, o modal
legado (aberto à força, com a guarda desligada só nessa chamada) mostra exatamente os mesmos marcados e a mesma chave geral; e o inverso (perfil do legado lido pela tela nova).
**Padrões**: o legado tinha DOIS padrões diferentes para o processo (o modal mostrava "Incluir Documento, Consultar/Alterar, Enviar Documento Externo, Atribuir, Add/Remover Urgência" e o menu usava "Copiar número, Copiar link,
Enviar Externo, Ações em Lote, Atribuir, Urgência"). A tela nova mostra o que o menu EFETIVAMENTE usa (`menuDoc/catalogo.ts` `PADRAO_*`, `modelo/paineis.ts` `SELECAO_PADRAO`): é a divergência intencional.

### Aplicação ao vivo (`mudancas.ts`, `paineisVivos.ts`, `menuDoc/ligar.ts`)

O modal roda no content script do quadro da árvore (mundo isolado), o MESMO onde moram o menu, os ícones e os painéis: a tela grava no `localStorage` (compartilhado com o legado, na mesma origem) e avisa por um
barramento em memória (`avisarPersonalizacao`); quem muda a personalização em OUTRA janela (o legado) é pego pelo evento `storage`. `observarPersonalizacao` só chama o consumidor quando a assinatura da aba (lista +
chave geral) mudou de fato: o `optionsPro` é gravado por muita coisa (painéis recolhidos, filtros) e não pode refazer o menu à toa.

- Menu do processo e do documento: já liam o armazenamento a cada abertura; uma mudança fecha o menu aberto, e o próximo já vem com a lista nova.
- Ícones fixos: `sincronizarIcones` liga/desliga o observador conforme a chave geral da aba Árvore e refaz os ícones (assinatura por modos, em ordem).
- Painéis: `ligarPaineisVivos` monta/tira todos pela chave geral da aba Painel e remonta com a lista nova; só pede à rede as fatias que NENHUM painel pediu antes (trocar a personalização não repete consulta).
  Por isso `principal()` passou a criar o contexto quando a opção `infoarvore` está ligada, mesmo com a chave desligada.

### Cessão do legado e abertura

- Item "Personalizar menu" dos menus novos: chama `abrirPersonalizar` direto (`DepsLigar.personalizar`), na aba do menu de onde veio.
- Legado (`configFlashMenuPro`, rodando na janela de topo, mundo da página): primeira linha nova, `if (abrirPersonalizarMenuNovoPro()) return;`. A guarda dispara `spro-processo-personalizar-abrir` no documento do quadro
  da árvore (o mesmo padrão do Gantt) e olha, logo em seguida, o atributo `data-spro-pers-ack` no `<html>` dele: o módulo (mundo isolado) o põe de forma SÍNCRONA no ouvinte. Se o atributo existe, o legado o apaga e
  não abre a janela dele; se não existe (módulo ausente, desligado, pacote antigo), a janela do legado abre como sempre. Handshake em vez de atributo de cessão no `<html>`: o legado nunca fica sem tela por um
  content script que não carregou. Pontos cobertos pela mesma guarda: o item de menu legado (`seipro-processo-menu` com `personalizar`) e a ação `configMenu` da toolbar antiga.
- A tela abre na janela de TOPO (como os demais modais do módulo; a coluna da árvore é estreita) mas é montada pelo content script do quadro da árvore, que é quem escuta o evento (o legado, no mundo da página,
  só dispara o evento no documento da árvore).

### Testes (`tests/verificar-personalizar.ts`, `tests/fixtures/`)

Catálogo igual ao legado (fixture `personalizar-legado.json`, regerada por `tests/fixtures/extrair-personalizar.mjs`, e conferida também contra o `dist/js/sei-functions-pro.js` de hoje), todos os itens com glifo e
conhecidos pelo menu, leitura/gravação nos formatos do legado (inclusive a captura real e a regravação byte a byte), aliases, migração da chave solta, restaurar padrão, lista vazia, busca (sem acento, por dica e
grupo), ordem (`mover`, `moverPara`, `podeMover`), barramento e observador, a tela (abas, switches, chave geral, teclado, busca, Esc, restaurar com confirmação, tema escuro, cor do SEI, erro de gravação), a aplicação
ao vivo (ícones, menu do processo e do documento, painéis) e a guarda do legado executada num `vm` (módulo presente, ausente, sem quadro). O linkedom não tem foco real, layout nem arrastar: isso é ao vivo.

### Resultado ao vivo (26/10/2026, SEI SP de treinamento 4.1.5, unidade TESTE, processo `99906.713-630.000032/2025-82`, Chrome for Testing 156)

Nada foi enviado, tramitado nem concluído. Sem erro de console (nem `pageerror`) em nenhum roteiro. Roteiros e capturas em `scratchpad/live/pz2.mjs` a `pz9.mjs`; capturas em `/private/tmp/claude-501/-Users-phs-Documents-Git-Lab2Code-SEI-Pro-sei-pro/76700c42-e537-4785-a338-862d657a28af/scratchpad/live/shots/personalizar-*.png`.

- **Caminho real**: passar o mouse no número do processo, abrir o menu e clicar "Personalizar menu" abre a tela na aba Processo; pelo menu do DOCUMENTO abre na aba Documentos (`01`, `03`).
- **Legado cedendo**: `configFlashMenuPro()` chamada na página abre a tela nova (0 `.ui-dialog`, sem `#flashMenu_tabs`; o atributo de confirmação é consumido). Com a guarda desligada só nessa chamada, o modal ANTIGO abre e funciona (`00-legado-modal-atual`).
- **Migração**: perfil do legado (aliases, nome inexistente, chave solta `optionsFlashMenu_menuproc`, clique) lido pela tela nova: itens, ordem e chaves gerais corretos nas 4 abas (`02-migracao-*`).
- **Ida e volta com o modal legado de verdade**: o legado gravou (fixture `personalizar-capturado-legado.json`), e o inverso: a tela nova gravou e o modal legado mostrou os mesmos marcados e as mesmas chaves gerais (`10-legado-lendo-o-novo`).
- **Árvore (ícones fixos), sem recarregar a página** (marcador `window.__marcaSemRecarga` do quadro sobreviveu a tudo): ligar "Visualizar em nova aba" põe o ícone `view`; desligar "Copiar número SEI" tira o `copy`; subir (botão e Alt+seta) refaz na ordem nova;
  chave geral desligada tira os 154 ícones e ligada devolve; grava `optionsFlashMenu_iconstree` (`04`, `05`, `20` e `22` antes/depois).
- **Painel**: ligar "Bloco Interno" monta o painel, desligar "Marcador" tira, a chave geral tira todos e devolve com a lista salva (`06`, `21` e `23` antes/depois).
- **Menus**: o menu do processo ganha "Copiar somente o número" e "Anotações" e perde "Ações em Lote"; com a chave geral desligada não abre; "Ativar menu ao clicar" faz o passar do mouse não abrir o menu do documento e o clique abrir (`07`, `08`, `09`, `11`).
- **Persistência**: fechar pelo X e reabrir mostra o mesmo; Esc fecha.
- **Busca** (teclado real): "urgencia" deixa só "Adicionar ou Remover Urgência"; Esc limpa sem fechar; sem resultado mostra a mensagem (`12`, `13`).
- **Teclado nas abas** (setas, End, Home, Tab para o conteúdo), **Espaço e Enter** nos interruptores e **Alt+seta** funcionam. O Alt+seta puxava o foco para a árvore do SEI até pôr `stopPropagation`.
- **Restaurar padrão**: confirmação ("Cancelar" mantém; "Restaurar" apaga a lista e liga a função; a tela mostra "6 de 29 ativos") (`14`, `15`).
- **Escuro** (atributo `data-spro-tema="escuro"`, o do Estilo Avançado) nas abas Processo, Documentos e Painel (`16`, `17`, `18`).

**Para repetir**: depois de cada `npm run build`, REINSTALAR a extensão (`reiniciar2.sh`: o Chrome mantém a versão antiga dos content scripts e o `chrome.developerPrivate.reload` deixou a extensão bloqueada, `ERR_BLOCKED_BY_CLIENT`).
Se o DNS do SEI de treinamento não resolver (o resolvedor do sistema falhou por minutos em 26/10/2026, o `8.8.8.8` resolvia), abrir o Chrome com `--host-resolver-rules="MAP treinamento.sei.sp.gov.br 45.223.112.140"`.

### Divergências e pendências (personalizar)

- O SEI 5 não foi exercitado ao vivo (sem credencial utilizável); a tela não depende do DOM da árvore, só do `localStorage` e do modal do topo, e o fluxo de abertura é o mesmo do Gantt.
- Escuro: coberto pelo atributo `data-spro-tema` (Estilo Avançado), não por uma troca real de tema do SEI; a cor do SEI no escuro vem da regra da capa (clarear 45%), conferida só no claro ao vivo (a barra do SP é azul-petróleo).
- Arrastar pela alça (HTML5 drag and drop) é provado só por código e pelo teste do modelo (`moverPara`); não foi arrastado com mouse de verdade. Os botões e o Alt+seta, sim.
- Lista com nenhum item marcado volta ao padrão no menu (é o comportamento do legado, que não dá para mudar sem quebrar quem usa o pacote antigo): a tela avisa e sugere desligar a chave geral para esconder tudo.
- "Restaurar padrão" não existia no legado; é novo e vale por aba.
- `pages/MENURAPIDO.md` e o GIF `img/tela-menurapido2.gif` ainda mostram o modal antigo (texto continua correto: "Personalizar Menu" no pé do menu).
- Legado que continua (só roda sem o módulo): ver a lista da auditoria; a remoção definitiva do `configFlashMenuPro` e dos catálogos `iconsFlash*` depende de portar `getLinksArvore`/`getLinksArvoreAjax`/"Ações em lote".
- O `menurapido` desligado nas Opções não esconde a tela (ela só edita a personalização); a tela avisa em cada aba.

## Comandos

```
npm run tipos       # tsc --noEmit
npm run verificar   # testes (tsx + linkedom)
npm run build       # verificar + build.mjs (gera init_processo_arvore.js e init_processo_capa.js em ../dist/js)
```

O `build.mjs` reprova, no código que roda na página, `innerHTML` & cia e os endereços que gravam
"Processo recebido" (`procedimento_visualizar`, `arvore_montar`, `procedimento_atribuicao_cadastrar`).
