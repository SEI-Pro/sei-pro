# Inventário: Árvore, Controle de Processos/home e o iframe oculto (item 4 do mapa do legado)

Data: 07/12/2026, sobre a `master` em `b8f9c8d2`. Levantado por leitura do código, função a função (grafo de chamadas por
`acorn` em todo o `dist/js` mais leitura de cada corpo), **sem teste ao vivo**. Desenho e divisão em planos:
`2026-12-07-arvore-controle-iframe-design.md`.

Destinos: **PORTAR** (para um pacote TS, dito na linha), **COBERTA** (já há substituto TS e marca de cessão; o legado só roda
sem o pacote TS), **COBERTA\*** (há substituto, mas o legado ainda roda em caso comum, por exemplo com a grade fechada),
**MORTA** (sem chamador vivo), **REMOCAO** (só serve Atividades, Prescrições, Projetos antigo ou login Google: sai na remoção
deles, decisão de 07/12/2026), **INFRA** (carregador ou ajudante genérico que fica até o fim do arquivo ou até a fase do
`sei-functions-pro.js`).

## Sobre os manifests

Os quatro levantamentos anotam que os manifests de marca (`dist/manifest_antaq*`, `antt*`, `cfq*`, `conab*`, versão 2.2.3, e
`manifest_seipro.json`, versão 3.4) não têm os pacotes TS. Eles são ignorados pelo git, estão congelados em versões antigas e já
não têm nem o editor TS (o monólito saiu em 06/12/2026). Pela regra 4.1 do mapa, todo pacote novo é regenerado a partir de
`dist/manifest.json`. Por isso **COBERTA vale para todos os pacotes futuros**, e apagar o legado coberto não tira nada de quem
receber uma versão nova. O que exige é que nenhum pacote saia sem os content scripts TS (já é regra).

## Números (recalculados em 07/12/2026)

| Arquivo | Funções | Já em `fora-do-escopo.json` | PORTAR | COBERTA / COBERTA\* | MORTA | REMOCAO | INFRA |
|---|---|---|---|---|---|---|---|
| `sei-pro-arvore.js` (3.127 l) + `init_arvore.js` | 110 + 6 | 5 | 35 (1.050 l) | 45 (1.421 l) | 6 | 5 | 19 + 6 |
| `sei-pro.js` (3.798 l) | 136 | 41 | ~38 | ~39 COBERTA\* (grade) + 2 | 11 (9 da distribuição automática) | 2 | ~19 |
| `sei-pro-all.js` (1.005 l) + `init_all.js` | 50 + 15 | 2 | ~30 | 2 | ~8 | 2 | ~8 + 15 |
| Barra da visualização (`sei-pro-visualizacao*.js`, `init_visualizacao*.js`) + o que o despachante chama no `sei-functions-pro.js` | ~70 | — | ~45 | — | ~9 (estilo antigo) | 2 | despachante e carregadores |
| `sei-functions-pro.js`, do domínio Árvore/Controle e da cadeia do iframe | 163 | 63 (o arquivo todo) | 36 | 53 + 15\* | 19 (13 só depois do corte) | 1 | 27 (+12 fora do domínio) |

Os números de "restantes" do mapa (105, 88, 48) eram de 20/11; hoje são 105, 95 e 48 funções sem substituto declarado, mas a
leitura mostrou que boa parte delas já está coberta (marca sempre posta pelo módulo `processo/`) e que 4 funções do
`fora-do-escopo.json` não estão cobertas de verdade (`setControlePrazo`, `initControlePrazo`, `initSortDivPanel`, `initSlimPro`).

## Achados que mudam o desenho

1. **A cadeia custa 7 a 9 cargas por abertura de processo e outras tantas por abertura do editor** (`procedimento_trabalhar`
   com 3 páginas, `procedimento_alterar`, `procedimento_gerar_pdf`, histórico, `protocolo_pesquisar`, atribuição, árvore com
   `abrir_pastas=1`, +2 POST de hipóteses a cada 12 h). O módulo `processo/` já faz e guarda em cache o `procedimento_alterar`.
   A URL do iframe é montada à mão.
2. **Cortar a CARGA não apaga o ELEMENTO.** 31 funções usam `#frmCheckerProcessoPro` como "operário" (carregam outra tela por
   clique e salvam) sem ler `dadosProcessoPro`: escritores `updateDadosArvore*`, `updateDadosFormAdicionarPro`,
   `updateDadosProcesso`, o envio de documentos do Controle, agrupar por datas e quadro por usuário, `openDialogDoc`,
   `enableConsultasExtras`, `sticknoteUpdate`.
3. **Consumidores VIVOS dos dados da cadeia, no Lab, com o módulo ativo**: o editor (núcleo e 6 recursos TS, título,
   `updateDadosProcesso`, `getInteressadosProcesso`), "Reabrir em data certa" no Enviar Processo (`editDadosArvorePro_`),
   campos dinâmicos de formulário (`openCamposDinamicosForm`), URL amigável (`updateUrlPage`), a data de recebimento
   (`getDataRecebimentoPro`, que a capa nova lê de `configDataRecebimentoPro`) e o combo de hipóteses legais da página de
   opções (`registrarHipotesesParaOpcoesPro`, que não estava na lista de 24/10). Todo o resto que lê a cadeia já cede ao módulo.
4. **Requisições automáticas sem consumidor, que podem sair já**: um POST `procedimento_paginar` a cada pasta aberta (menu
   legado cedido), um GET `andamento_marcador_gerenciar` (às vezes dois) que só alimenta efeitos cedidos, o GET de
   `getLisDocsProcessoPro` em janela auxiliar.
5. **A grade TS é opcional e começa na lista nativa** (`grade-controle/src/main.ts`: só o botão; a grade abre por clique e a
   escolha fica no `localStorage`). Sem ela aberta, agrupar, filtro, quadro (Kanban), CSV, remover paginação e ordenar do legado
   rodam inteiros. A grade depende do legado em dois pontos: o ícone `.acompanhamentoesp_icon` e o nome do grupo (que ela
   procura no `onmouseover` e o legado já trocou por `data-spro-tip-titulo`: o nome nunca chega, bug).
6. **Envio de documentos em vários processos (Controle)** não lê `dadosProcessoPro`: usa o iframe só para ter a árvore de cada
   processo (o link assinado "Incluir Documento" e o código de envio da árvore). Custo ~P × (3 + 6N) requisições.
7. **A barra de ações da visualização** (`sei-pro-visualizacao.js`) é do item 4, não do ZIP (a outra sessão porta só o ZIP e o
   mover ícone). Os ícones dos pacotes que já são TS (ações e documentos em lote, comparador, ferramentas de PDF, agente) ainda
   são postos pelo legado; o porte é cada pacote pôr o seu botão (`termo-abertura/src/barra.ts`, `vigiarBarra`, é o modelo).
8. **O Estilo Avançado apaga `localStorage.seiSlim` antes do legado** (`estilo-avancado/src/pagina/main.ts:37`): o código do
   estilo antigo é morto em todo pacote com o EA. Exceção: o interruptor e a paleta que o EA usa são desenhados por
   `initSlimPro` (legado), e `initStyleBoxSlimPro` chama a barra de comandos fixa (`initToolbarOnTop`).
9. **Colisão de nomes no quadro da árvore**: `sei-functions-pro.js` e `sei-pro-arvore.js` carregam em paralelo e definem 5
   funções iguais (`checkProcessoSigiloso` com comportamento diferente). Vale o que carregar por último.
10. **Links montados à mão** (proibido): o iframe da cadeia, "Abrir em nova aba", o envio de documentos, o quadro, o CSV, a
    distribuição, "Copiar para outro processo", `getTablePesquisaDownload` e `openDialogDoc` (sem `infra_hash`, quebram no SEI 5).
11. **Laços com a remoção do Atividades/Prescrições/Projetos**: `ajaxDadosProcessoPro` chama `setTipoPrescricaoProcesso`;
    o painel de Prescrições lê `dadosProcessoPro`; `sei-pro-projetos.js:completeEtapa` chama `getDadosIframeProcessoPro`;
    `getServerAtividades` usa os escritores pelo iframe; o Atividades chama `setSelectAllTr`, `updateTipSelectAll`,
    `initNewTabProcesso`, `orderDivPanel`, `initSortDivPanel`, `sticknoteUpdate`, `sticknoteEdit`; o relatório de bug do
    `sei-pro-all.js` vai para o servidor do Atividades.

## Consumidores do iframe (conta refeita)

Ver o anexo D, seções 1 e 2 (consumidor, campos, janela, fonte substituta campo a campo).

## Anexos (levantamentos completos, com a tabela função a função)

- A. `sei-pro-arvore.js` e `init_arvore.js`
- B. `sei-pro.js`
- C. `sei-pro-all.js`, `init_all.js` e a barra de ações da visualização
- D. Cadeia do iframe, consumidores, fontes substitutas e funções do `sei-functions-pro.js`


---

# Anexo A

## Inventário: `dist/js/sei-pro-arvore.js` e `dist/js/init_arvore.js`

Leitura do código em 07/12/2026, na master (`b8f9c8d2`).

Abreviações: ARV = `sei-pro-arvore.js`; SFP = `sei-functions-pro.js`; SP = `sei-pro.js`; ATIV = `sei-pro-atividades.js`.
"Topo" = a janela `procedimento_trabalhar`, que é o `parent` do quadro da árvore. "Módulo" = `processo/` (TS).

### 0. Contexto que muda a leitura

1. **O módulo `processo/` só existe em 3 manifests**: `dist/manifest.json` (Lab, MV3), `manifest_v2.json` e
   `manifest_seipro_v2.json`. Os outros 9 (`manifest_antaq*`, `manifest_antt*`, `manifest_cfq*`, `manifest_conab*` e
   `manifest_seipro.json`) carregam `init_arvore.js` **sem** `init_processo_arvore.js`. Neles nenhuma marca
   `data-seipro-processo-*` é posta, e o legado desenha tudo: painéis, menu, anotação. "COBERTA" abaixo quer dizer
   "coberta onde o módulo é entregue". Ver a dúvida 1.
2. **No quadro da árvore o módulo põe as marcas sempre e sem condição** (`processo/src/pagina/main.ts:57-60`:
   `marcarAtivo`, `marcarMenu`, `marcarGantt`), inclusive na árvore que roda dentro do iframe oculto
   `#frmCheckerProcessoPro`. As opções `infoarvore` e `menurapido` só decidem se o módulo **monta** alguma coisa.
3. **O mesmo quadro carrega SFP e ARV no mundo da página**, os dois por `$.getScript` em paralelo
   (`init_arvore.js:121-122`). Cinco nomes existem nos dois arquivos: `checkProcessoSigiloso`, `getLinksInText`,
   `dropzoneCancelInfo`, `encodeUrlUploadArvore` e `loadStyleDesign`. Vale o arquivo que terminar de carregar por último.
   Para `checkProcessoSigiloso` isso muda o comportamento (ver o grupo INFRA).
4. Quem chama ARV de fora usa `$('#ifrArvore')[0].contentWindow.X` (SFP, SP, ATIV) ou `contentW.X` (SP, upload).
   No sentido contrário, ARV chama `parent.X` (topo) e, no upload, `parent.parent.X` (ver o item 1.4).

---

### 1. Resumo por grupo de funcionalidade

Totais (110 funções, ~3.000 linhas): **PORTAR 35 (1.050 l)**, **COBERTA 45 (1.421 l)**, **INFRA 19 (272 l)**,
**MORTA 6 (93 l)**, **REMOCAO 5 (165 l)**. Somam ~3.000 linhas; as outras ~125 são código solto (variáveis, a ponte
`seipro-processo-menu` e o `$(document).ready`).

#### 1.1 Infraestrutura do quadro: resolvedor DOM seguro, boot, sacola de links (INFRA 19 / 272 l; MORTA 4 / 42 l)

- **Funções:** `blocoArvorePro`, `htmlArvorePro`, `lerHtmlArvorePro`, `argsArvorePro`, `estiloArvorePro`,
  `blocoDisponivelArvorePro`, `aguardarBlocoArvorePro`, `getPathArvorePro`, `getAnchorDocPro`,
  `loadSelectedItensPanelArvorePro`, `menuCedidoPro`, `getLinksPage`, `getLinksInText`, `getLinksArvore`,
  `checkProcessoSigiloso`, `checkArvoreProntaPro`, `waitInitSeiProArvore`, `initLoadPastaArvorePro` e `initSeiProArvore`.
  Mortas: `htmlCruArvorePro` e `literalArvorePro` (nenhum chamador), `initChangeUrl` (nenhum chamador; monta link
  `procedimento_trabalhar` à mão e faz `pushState`) e a cópia ARV de `encodeUrlUploadArvore` (o único uso é
  `parent.parent.encodeUrlUploadArvore`, que é a cópia do SFP no topo).
- **Destino:** fica até o fim do arquivo. O resolvedor (`*ArvorePro`) é a ponte para o `htmlPro`/DOMPurify do SFP e
  morre com o último consumidor. A sacola de links (`getLinksArvore` → `arrayLinksArvore`, `arrayLinksArvoreAll`,
  `arrayIconsView`; `getLinksPage` → `arrayLinksPage` e `parent.linksArvore`) é lida **por fora** por cerca de 15
  funções do SFP: `editDadosArvorePro_`, `getRemoverMarcador`, `getSelectAtribuicaoProcesso`, `updateDadosArvoreIframe`,
  `updateDadosArvoreMultIframe`, `getLinkArvoreProcessoPro`, `getUrlNewDocArvore`, `insertIconNewTab`,
  `appendIconDocCertidao`, `getDocCertidao`, `mergeAllAndamentosProcesso`, `getLisDocsProcessoPro`, além das de ações em
  lote, já cobertas. O upload do Controle de Processos também a usa: `iniciarUploadArvoreProcessoPro` espera
  `arrayLinksArvore.length > 0`. No TS, o substituto natural é `sei-nucleo/src/links` com a árvore da tela
  (`processo/src/pagina/contexto.ts`), mas só quando esses consumidores saírem.
- **Requisições:** nenhuma ao SEI. `getLinksArvore` lê `parent.dadosProcessoPro.listLinks`, os links da tela de
  visualização que o iframe oculto do topo coleta em `getLinksProcessoPro`: Concluir, Ciência, Enviar Correspondência,
  Incluir em Bloco, Reabrir e Atualizar Andamento.
- **Riscos:**
  - `checkProcessoSigiloso` existe em ARV, onde só grava `processo_sigiloso_<id>` na sessionStorage e devolve
    `undefined`, e em SFP, onde lê os scripts e devolve um booleano. No quadro, a versão que vale é a do último arquivo
    carregado. Se for a do SFP, a marca da sessão nunca é gravada, e o topo perde essa fonte para detectar sigilo.
  - `getLinksPage` roda duas vezes seguidas no boot.

#### 1.2 Boot do quadro (`initSeiProArvore`): o roteiro, passo a passo

Quem dispara, e quantas vezes: o `$(document).ready` (via `aguardarBlocoArvorePro`, até 10 s esperando `htmlPro` e
DOMPurify), `waitInitSeiProArvore` (espera `#topmenu/#divArvore a[id^=anchor]`, `localStorageRestorePro` e
`parent.checkConfigValue`/`verifyConfigValue`, mais 1 s de folga), `initLoadPastaArvorePro` (no `load` do `#ifrPasta`,
quando a pasta aberta traz documentos sem `data('arvore-pro')`), SFP `getLinksProcessoPro` (quando o iframe oculto do
topo termina, ou seja, uma segunda rodada inteira) e SFP `initLoadSeiProArvore`/`execArvorePro` (no `load` do
`#ifrArvore` e no clique do "+" de cada pasta). Por isso a árvore passa por **3 a 5 rodadas** por carga. A trava
`initSeiProArvoreAplicado` só impede o ready e o `waitInit` de repetir.

| # | Passo | Condição | Liga o quê | Destino |
| --- | --- | --- | --- | --- |
| 1 | `initAnchorImg` | sempre | `data-img` e embrulho `anchorJoinPro`/`anchorSpacePro` (só o CSS `.seiSlim` usa) | COBERTA/morta (estilo antigo) |
| 2 | `loadStyleDesign` | `localStorage.seiSlim` | classes `seiSlim`/`dark-mode` no corpo, 3 voltas de 1,5 s | COBERTA (Estilo Avançado apaga `seiSlim`) |
| 3 | `checkProcessoSigiloso` | sempre | `sessionStorage.processo_sigiloso_<id>` | INFRA (ver 1.1) |
| 4 | `initPanelPrescricaoProcesso` | `checkCapacidade('view_prescricoes')` e `gerenciarprescricoes` | barra de prescrição no `#topmenu` | REMOCAO |
| 5 | `getLinksArvore`, `getLinksPage` (2x) | sempre | `arrayLinksArvore`, `arrayLinksArvoreAll`, `arrayIconsView`, `arrayLinksPage`, `parent.linksArvore` | INFRA |
| 6 | `initStylePanelArvore` → `stylePanelArvore` | `infoarvore` (e `optionsFlashMenu_panelinfo` ≠ `disabled`); sem `infoarvore` só `parent.forceOnLoadBodyPage()` | painéis legados, estilo do Consultar Andamento e dos Relacionados, aviso de consultas bloqueadas, efeitos | ver 1.7 e 1.8 |
| 7 | `initToolbarDocs` + `initCSSArvore` | `menurapido` | menu legado (jquery.toolbar) ou, cedido, só `getTooltipOnSign`; CSS do `#divMsgClipboard` | COBERTA + PORTAR pequenos |
| 8 | `initBreakDocTwoLines` | `duaslinhas` | duas linhas por documento | PORTAR |
| 9 | `parent.resizeArvoreMaxWidth()` | `resizearvore` (a guarda olha o `resizeArvoreMaxWidth` local do SFP, mas chama o do topo) | largura da coluna | fora deste arquivo (SFP) |
| 10 | `initNumericDocsPro` | `numerar_documentos` | numeração | PORTAR |
| 11 | `initDestacarNaoAssinadosPro` | `destacarnaoassinados` | destaque âmbar | PORTAR |
| 12 | `parent.initAtividadesProcesso()` | `gerenciaratividades` e `configBasePro_atividades` | Atividades | REMOCAO |
| 13 | `parent.initCheckDadosProcesso()` | sem `disablequery` | 2ª metade de "Copiar para outro processo" (`getCheckDadosProcesso` → `getDuplicateDoc` quando a URL traz `#&acao_pro=duplicar_documento`) | PORTAR (com 1.4) |
| 14 | `initUploadArvore` | `uploaddocsexternos` | Dropzone na árvore | PORTAR |
| 15 | `parent.setClickUrlAmigavel()` | `urlamigavel` | URL amigável | fora (SFP) |
| 16 | `parent.setSizeIframePro(...)` | `optionsPro.iframeSizeSlimPro` | largura do estilo antigo | fora (SFP, estilo antigo) |
| 17 | `replaceColorsIcons` (SFP, no quadro) | `coresmarcadores` | cores personalizadas nos ícones de marcador do topo da árvore | PORTAR para `processo` (CORESMARCADORES) |
| 18 | `data('arvore-pro')` nos documentos; `urgentePro` no nó do processo com "(URGENTE)" | sempre | marca de documento já tratado; destaque de urgente | o urgente já está em `processo/src/pagina/menuTopo.ts` |
| 19 | `setTimeout` 500 ms: `parent.execArvorePro(initSeiProArvore)` se sobrou documento sem marca; `parent.loadResizeIframeArvoreNewSEI()`; `$.getScript` de jmespath e purify se faltarem; com `disablequery` e `duplicar_documento` pendente, `parent.initCheckDadosProcesso()` | – | novas rodadas | INFRA |

`initSeiProArvore` não faz requisição ao SEI. As que acontecem vêm dos passos 6 (efeitos), 13 e 19 (rodadas extras).

#### 1.3 Menu rápido da árvore: menu do processo e do documento, ícones fixos (COBERTA 14 / 587 l; PORTAR 2 / 19 l)

- **Funcionalidade:** MENURAPIDO e COPIARDOC (`pages/MENURAPIDO.md`, `pages/COPIARDOC.md`). Opção `menurapido`, mais
  as chaves `optionsFlashMenu_menuproc`, `_menudoc`, `_iconstree`, `configViewFlashMenuPro`, `configViewFlashDocMenuPro`
  e `configViewFlashDocArvorePro`.
- **COBERTA** por `processo/src/pagina/menuDoc/*` (`ligar.ts`, `menu.ts`, `acoes.ts`, `servicos.ts`, `icones.ts`,
  `documentos.ts`, `copiar.ts`) e pela tela `personalizar/`, com a marca `data-seipro-processo-menu` via `menuCedidoPro()`.
  Funções: `initToolbarDocs`, `setToolbarDocs`, `getToolbarPro`, `actionToolbarDocs`, `actionToolbarPro`,
  `getElemProcessoArvorePro`, `closeToolbarPro`, `checkToolbarToClose`, `updateLinksToolbar`, `addIconActionsArvore`,
  `getActionsArvore`, `callActionsArvore`, `setLoadingActionDoc` e `getLinksArvorePasta`.
  `getLinksArvorePasta` é coberta porque `menuDoc/documentos.ts` lê os links das pastas no próprio `#ifrPasta`.
- **PORTAR para `processo`:**
  - `getTooltipOnSign`: transforma o `title` dos ícones de assinatura em `infraTooltipMostrar`. Continua rodando com o
    módulo, porque o ramo cedido de `initToolbarDocs` ainda a chama.
  - `initCSSArvore`: 6 linhas de CSS do `#divMsgClipboard`.
- **Requisições que somem com a cessão:**
  - `actionToolbarDocs` faz um GET de `arvore_visualizar` do documento a **cada hover** no menu (com trava de 1 s),
    automático.
  - `getLinksArvorePasta` faz um **POST `procedimento_paginar`** a cada pasta aberta, automático. **Esse POST continua
    disparando com o módulo**: `initLoadPastaArvorePro` e o `execArvorePro` do SFP chamam a função, e o resultado
    (`arrayLinksArvoreAll`) só tem um consumidor vivo no Lab: `insertIconNewTab` (`sei-functions-pro.js`, chamado por
    `sei-pro-visualizacao.js`), que procura ali o `documento_visualizar` do documento aberto para os botões "Abrir em
    nova aba" e baixar HTML/DOCX. Requisição extra para cortar já, desde que os links da pasta continuem chegando à
    lista sem ela (o plano 1 os lê do `#ifrPasta` que o SEI já carregou: `guardarLinksPastaArvorePro`).
- **iframe oculto:** `getToolbarPro` só monta o menu depois que `parent.dadosProcessoPro` existe (o iframe do topo).
- **Observações:**
  - `callActionsArvore` monta à mão `procedimento_trabalhar&id_procedimento=…&id_documento=…`. É o "link permanente", e
    o TS tem `copiar.ts`/`linkPermanente`.
  - `getToolbarPro` põe a classe `clipboard` em `a[id*=anchorImg]` (SEI 4.x). **A numeração da árvore depende disso**
    (ver 1.9).
  - `initToolbarDocs` tem um bug: `typeof typeof $().toolbar !== 'undefined'` é sempre verdadeiro.
  - `getTooltipOnSign` cola o `title` (nomes de assinantes, dado do SEI) dentro de uma string JS de `onmouseover`, sem
    escapar. Um apóstrofo no nome quebra o handler, e é injeção de código com dado do SEI. O portão do DOM seguro não pega
    porque o handler entra por `.attr()`.
  - jquery.toolbar só serve a este menu (cedido) e às Atividades (remoção).

#### 1.4 Duplicar documento / Copiar para outro processo (PORTAR 6 / 260 l)

- **Funcionalidade:** DUPLICARDOC (`pages/DUPLICARDOC.md`), item "Copiar para..." do menu (MENURAPIDO).
- **Funções:** `getDadosDoc`, `getDuplicateDoc`, `ajaxPostDuplicateArvore`, `ajaxGetDuplicateArvore`,
  `saveDuplicateArvore` e `openAlertDuplicateDoc`.
- **O que já está coberto:** duplicar no **mesmo** processo. `processo/src/pagina/menuDoc/servicos.ts` → núcleo
  `duplicarDocumento` (`sei-nucleo/src/dominio/documento.ts:405`), cujo comentário já diz que substitui estas funções.
  Os chamadores legados `callActionsArvore('clone')` (menu cedido) e SFP `getBatchActionsPro` (ações em lote cedidas a
  `acoes-lote/`, marca `data-seipro-acoes-lote`) já não rodam no Lab.
- **O que ainda está vivo:** **"Copiar para outro processo"**. O menu TS pede `copiar-para` à ponte
  `seipro-processo-menu` (ARV:211) → SFP `dialogCopyNewDoc` (pesquisa o protocolo de destino com `getIDProtocoloSEI`) →
  `contentWindow.getDadosDoc(doc, idDestino)` → `getDuplicateDoc(..., newproc)` grava `optionsPro.currentCloneDoc` e abre
  outra aba em `procedimento_trabalhar&id_procedimento=<destino>#&acao_pro=duplicar_documento`, link montado à mão. Na
  aba nova, o boot (passo 13) → SFP `getCheckDadosProcesso` → `contentWindow.getDuplicateDoc(nome, paramDoc)`, que cria
  o documento no destino.
- **Destino:** PORTAR para `processo/menuDoc` (o item "Copiar para..." com a própria janela), estendendo o núcleo com
  `duplicarDocumento(..., { destino })`. A janela `dialogCopyNewDoc` é do SFP e iria junto.
- **Requisições, todas por clique:**
  - GET `documento_consultar`/`documento_alterar`: o link vem do script da árvore e lê assuntos, interessados, número,
    descrição, observação, nível e hipótese.
  - GET "Incluir Documento" (`documento_escolher_tipo`).
  - GET `documento_gerar&id_serie=…` ou POST de `#frmDocumentoEscolherTipo`.
  - POST de `#frmDocumentoCadastro` em ISO-8859-1. O sucesso é conferido por `responseURL` com
    `acao_origem=documento_gerar`.
- **Observações:**
  - O tipo é escolhido por regex no **começo do nome na árvore**, contra a lista de tipos. É frágil: "Ofício" casa antes de
    "Ofício Circular". O núcleo usa `hdnIdSerie`.
  - `itemSelected` é lido antes de existir (hoisting, inofensivo).
  - `saveDuplicateArvore` recarrega a árvore (`window.location`) e abre o editor (`parent.openWindowEditor`).

#### 1.5 Enviar múltiplos documentos externos, arrastar e soltar (PORTAR 20 / 549 l)

- **Funcionalidade:** UPLOADDOCS (`pages/UPLOADDOCS.md`). No Controle de Processos, botão "Enviar documentos em processos"
  (BARRAACOES). Opções: `uploaddocsexternos` (liga), `sortbeforeupload` ("Ordenar antes de enviar"), `newdocname`
  (tipo padrão), `newdocnivel`/`newdocsigilo` (nível e hipótese), `newdocformat` (nato-digital ou digitalizado e tipo de
  conferência), todas da VALDEFAULT. Chave `localStorage.arvoreDropzone_acceptedFiles` (extensões aceitas) e
  `optionsPro.noNotify_upload`.
- **Funções:** `initUploadArvore`, `loadUploadArvore`, `dropzoneDivInfoHover`, `dropzoneCancelInfo`, `openModalDropzone`,
  `dropzoneNormalizeImg`, `sortUploadArvore`, `enviarUploadArvorePro`, `statusUploadArvore`, `sendUploadArvore`,
  `ajaxGetUploadArvore`, `ajaxPostUploadArvore`, `submitUploadArvore`, `cancelUploadFileArvore`, `nextUploadFileArvore`,
  `getInfoArvoreLastDoc`, `dropzoneAlertBoxInfo`, `getElemPreviewUploadPro`, `erroUploadArvorePro` e
  `avisarFalhaUploadProcessoPro`.
- **Destino:** PORTAR para um **pacote novo, sugestão `upload-externos/`**, com uma função de núcleo nova (não existe hoje:
  `sei-nucleo` não tem `documento_receber`), por exemplo `incluirDocumentoExterno(sei, linkIncluirDocumento, arquivo,
  opcoes)`, e duas interfaces: a da árvore (dentro de `processo` ou do pacote novo) e a do Controle de Processos (ao lado
  de `processos-lote`/`grade-controle`). Sem Dropzone (arrastar nativo + `FormData`) e sem jQuery UI `sortable`.
- **Requisições, por arquivo, todas por ação do usuário (soltar o arquivo ou clicar "Enviar documentos"):**
  1. GET "Incluir Documento" (`documento_escolher_tipo`, link de `arrayLinksArvore`);
  2. GET `documento_receber` ou, no SEI 4.1/5 (âncoras `href="#"`), POST de `#frmDocumentoEscolherTipo` com
     `hdnIdSerie=-1`;
  3. POST multipart `filArquivo` no endereço do `objUpload = new infraUpload(...)` lido do script da tela;
  4. POST do `#frmDocumentoCadastro` (`documento_receber`) em ISO-8859-1, com `hdnAnexos` montado por
     `encodeUrlUploadArvore`. O sucesso é conferido por `responseURL` com `acao=arvore_visualizar&acao_origem=documento_receber`;
  5. **GET `procedimento_visualizar`** (o link `atualizarArvore('…')` da resposta), só para pôr o link e o ícone no preview.
     A árvore é recarregada no fim de qualquer jeito. É o endereço que o `processo/build.mjs` reprova ("grava Processo
     recebido").

  Os passos 1 e 2 se repetem **a cada arquivo** (`sendUploadArvore('upload')` depois de cada sucesso), ou seja, duas
  telas a mais por arquivo.
- **iframe oculto:** a árvore não lê `dadosProcessoPro` aqui. O lado do Controle de Processos usa o iframe oculto do
  **topo** (ver abaixo).
- **Como as duas pontas conversam:**
  - **Ponta 1, árvore visível** (`procedimento_trabalhar` > `#ifrArvore`): `initUploadArvore` cria um Dropzone no
    `body` do quadro (`previewsContainer: '#divArvore'`, `clickable: '#dz-infoupload'`). O item "Enviar Documento Externo"
    do menu (TS, pela ponte `enviar-externo`) só chama `openModalDropzone()`, que põe `dz-drag-hover`. `addedfiles` →
    `sendUploadArvore('upload')` → passos 1-2 → `submitUploadArvore` monta os parâmetros, troca `options.url` pelo
    endereço do `infraUpload` e chama `processQueue()` → `success` → passo 4 → próximo arquivo → `getInfoArvoreLastDoc`
    (passo 5) → fila vazia: `dropzoneAlertBoxInfo` e recarga. Aqui `parent` e `parent.parent` são a mesma janela (o topo
    do processo).
  - **Ponta 2, Controle de Processos** (SP): o botão `initUploadFilesInProcess` → `setUploadFilesInProcess` → para o
    primeiro processo marcado, **apaga e recria `#frmCheckerProcessoPro`** e o carrega com
    `controlador.php?acao=procedimento_trabalhar&id_procedimento=<id>`, **link montado à mão**
    (`loadIframeProcessUpload`). O SEI monta o processo inteiro ali dentro, o `#ifrArvore` interno roda `init_arvore.js`
    (`all_frames`) e injeta SFP e ARV. Como o `parent` (o `procedimento_trabalhar` oculto) não tem SEI Pro no mundo da
    página, quase todo o boot pula (`parent.checkConfigValue` indefinido), mas `getLinksArvore` roda e enche
    `arrayLinksArvore`. `iniciarUploadArvoreProcessoPro` sonda a cada 500 ms, até 40 vezes, `janelaArvore.sendUploadArvore`
    e `arrayLinksArvore.length > 0`, e guarda `contentW = janelaArvore`. Na primeira vez, `getUploadFilesInProcess` cria
    um Dropzone **na janela do Controle** (`#uploadListPro`), com lógica copiada de `loadUploadArvore`, e passa a chamar
    **a função da árvore com o Dropzone do topo**: `contentW.sendUploadArvore('upload', false, arvoreDropzone,
    $(containerUpload))`. Dentro da árvore oculta, `parent.parent` é o Controle, e por isso as chamadas de volta são todas
    `parent.parent.*`:
    - `escolherTipoUploadArvorePro` (pergunta o tipo), `procLote_paraLatin1`, `removeAcentos`, `getConfigValue`,
      `checkConfigValue`, `localStorageStorePro`, `encodeUrlUploadArvore` e `scrollToElementArvore`;
    - fim da fila: `nextUploadFilesInProcess`, que desmarca o processo e chama `setUploadFilesInProcess(false)` para o
      próximo;
    - falha: `falhaUploadFilesInProcess(motivo)` via `avisarFalhaUploadProcessoPro`, que só avisa se
      `parent.parent.arvoreDropzone === arrayDropzone`, isto é, só na fila do Controle;
    - lista vazia: `removeUploadFilesInProcess`.

    Os mesmos `File` são reenfileirados a cada processo (`cleanUploadFilesInProcess`), e a escolha de tipo fica guardada
    no próprio arquivo (`file.tipoUploadArvorePro`).
  - **Consequência para o porte:** as duas pontas precisam do link assinado "Incluir Documento" **de cada processo**, que
    só existe no HTML da árvore. Hoje isso custa carregar o processo inteiro no iframe oculto (procedimento_trabalhar +
    procedimento_visualizar + o boot do legado ali dentro). Um porte limpo pede uma decisão do autor (dúvida 4).
- **Observações e bugs:**
  - **Provável bug:** o "CANCELAR" do aviso da árvore aponta para `parent.parent.dropzoneCancelInfo`, que tira
    `dz-drag-hover` do `body` **do topo**, não do quadro da árvore. Conferir ao vivo.
  - `getInfoArvoreLastDoc`, linha 1579: `.attr('span'+id)` é leitura, não escrita (queria `attr('id','span'+id)`).
    `urlArvore` vira global implícita.
  - Mistura de `parent.parent.checkConfigValue('newdocformat')` com o `checkConfigValue('newdocnivel')` local.
  - `dropzoneAlertBoxInfo` põe o nome do arquivo (do disco do usuário) e a mensagem de erro do SEI em HTML do
    `alertaBoxPro`.
  - Dependências: Dropzone, jQuery UI `sortable`, moment (data de elaboração), jmespath.
  - O lado do Controle tem cópias próprias em SP de `sortUploadArvore` e da criação do Dropzone, e SFP tem cópias de
    `dropzoneCancelInfo` e `encodeUrlUploadArvore`.

#### 1.6 Anotação pela árvore, o bilhete (COBERTA 21 / 384 l)

- **Funcionalidade:** NOTAARVORE (`pages/NOTAARVORE.md`). `infoarvore` + item "Anotações" de `configViewFlashPanelArvorePro`.
- **COBERTA** por `processo/src/pagina/paineis/anotacaoEditor.ts` e `anotacoes.ts` (edição no lugar), com a marca
  `data-seipro-processo-paineis`: `getDadosAnotacao` sai na primeira linha, e todo o resto (`setDadosAnotacao`,
  `sticknote*`, `formatDadosAnotacao`, `removeFormatting`, `checkLimitTextArvore`, `getSticknoteUser`,
  `setStickNoteCheck`) só é alcançado a partir dela.
- **Chamador residual:** ATIV `updateAnotacaoProcesso` chama `contentWindow.sticknoteEdit` e `sticknoteUpdate`. Isso é
  Atividades e sai na remoção.
- **Requisições:**
  - `getDadosAnotacao`: GET `anotacao_registrar` (link "Anotações" de `arrayLinksPage`), automático, sem `disablequery`.
  - `sticknoteUpdate`: carrega a mesma tela num **iframe oculto criado dentro do quadro da árvore**
    (`getCheckerProcessoPro` do SFP local), preenche `#txaDescricao`/`#chkSinPrioridade` e clica em submit. Por clique.
- **Observações:**
  - `formatDadosAnotacao` monta HTML com o texto da anotação via `replaceTextToProcessoSEI`, sem escapar (passa pelo
    DOMPurify).
  - Bug: `else if ('paragraph')` é sempre verdadeiro.

#### 1.7 Informações na árvore: painéis e "efeitos" (COBERTA 8 / 420 l; MORTA 2 / 51 l)

- **Funcionalidade:** INFOARVORE (`pages/INFOARVORE.md`), CORESMARCADORES, URGENTE, REABRIRPROCESSOS. Opções
  `infoarvore`, `coresmarcadores`, `panelDadosArvorePro_<tipo>`, `panelDadosArvoreInteressados_*`.
- **COBERTA** por `processo/src/pagina/paineis/*`, `modais/interessado.ts` + núcleo `pesquisa.ts`, `modelo/texto.ts`
  (CONTROLEPRAZO) e `menuTopo.ts`, com a marca `data-seipro-processo-paineis`. Funções: `setDadosProcessoArvore`,
  `checkReleituraAcompEspUnidadeArvorePro`, `togglePanelDadosArvore`, `getDadosInteressadosArvore`,
  `optionSearchInteressado`, `getHtmlPrazoNativoArvore`, `initDadosProcessoArvore` e `initDadosProcessoArvoreSession`.
- **(b) `setDadosProcessoArvore`, o que roda com o módulo e o que sobra sem ele:**
  - **Com o módulo** (marca presente), só `setDadosProcessoArvoreEfeitosPro(prop, id)`:
    1. `parent.getHtmlMarcador(...)`, que lê o cache `sessionStorage.dadosMarcadoresProcessoPro`;
    2. `parent.forceOnLoadBodyPage()`, que **reexecuta o `onload` do `<body>` do topo** com `new Function`, se houver
       `resizable`;
    3. se não há marcador em cache e o processo está aberto, `getDataMarcadorProcesso()`: **GET automático de
       `andamento_marcador_gerenciar`**, que grava o cache e chama `setDadosProcessoArvore()` de novo;
    4. `parent.setCapaProcesso()`, que no topo vira nada por causa de `data-seipro-processo-capa`;
    5. `replaceColorsIcons(...)` nos ícones de marcador do topo da árvore, repetindo o passo 17 do boot;
    6. `parent.getDadosCorporativo()`, que **não existe em lugar nenhum** do `dist/js`.

    Os leitores do cache de marcador são a capa legada (cedida), o painel legado (cedido), `editDadosArvorePro_`/
    `getRemoverMarcador` (a edição legada, que relê se faltar) e `addKanbanProc` (SP). Ou seja: com o módulo, os "efeitos"
    são **uma requisição automática a mais que só alimenta código cedido**, mais um `eval` do `onload` do SEI. Classifico
    `setDadosProcessoArvoreEfeitosPro` e `getDataMarcadorProcesso` como **MORTA com o módulo** (cortar no ramo da marca).
    O único efeito visível, as cores dos marcadores, já é feito no boot.
  - Agravante: `stylePanelArvore` chama `initDadosProcessoArvore()` (espera `parent.dadosProcessoPro.propProcesso`, até
    ~5 s) **e** `initDadosProcessoArvoreSession()` (sessionStorage `dadosSessionProcessoPro` via
    `parent.getDadosProcessoSession`, mais `parent.updateTitlePage`, cedido). As duas chegam aos efeitos, e o GET de
    marcador pode sair **duas vezes**. Além disso, o boot roda várias vezes por carga (1.2).
  - **Sem o módulo** (os 9 manifests sem `processo/`): monta 9 painéis (Bloco Interno, Marcador, Acompanhamento Especial,
    Especificação, Tipo, Nível de Acesso, Interessados, Assuntos, Observações) com `parent.dadosProcessoPro.propProcesso`
    (`txtDescricao`, `hdnNomeTipoProcedimento`, `hdnIdTipoProcedimento`, `rdoNivelAcesso`, `selHipoteseLegal`,
    `selHipoteseLegal_select`, `selInteressadosProcedimento_list`, `selAssuntos_select`, `txaObservacoes`),
    `getHtmlMarcador`, `localStorage.dadosAcompanhamentoEspProcessoPro`, `parent.initBlocoProcessoHistorico()` e
    `getDadosProcessoSession().listAndamento.historico_completo`. Com o painel "Bloco Interno" escolhido,
    `initBlocoProcessoHistorico` dispara `mergeAllAndamentosProcesso`: **coleta automática do histórico completo**
    (`procedimento_consultar_historico`, paginado). `checkReleituraAcompEspUnidadeArvorePro` dispara
    `parent.getListAcompanhamentoEspecial` (`acompanhamento_listar` paginado), automático, uma vez por carga. A função
    também marca `urgentePro`/`trancadoPro` no `#topmenu`. Tudo por concatenação de HTML com dado do SEI (descrição,
    interessados, assuntos, observações, hipótese), passado pelo DOMPurify.
- **Outras requisições e iframe:**
  - `getDadosInteressadosArvore`: carrega `protocolo_pesquisar` (link do menu do topo) num **iframe oculto dentro do
    quadro**, preenche o formulário e submete. Por clique. Monta à mão `procedimento_trabalhar&id_procedimento=` nos
    resultados.
  - `initDadosProcessoArvore`: o ramo "janela auxiliar" chama `getLisDocsProcessoPro`, mas a condição é
    `$('#ifrArvore').length` **dentro do quadro da árvore**, que é sempre 0. Ramo morto.
- **Observação:** o comentário da linha 2286 diz que o prazo do marcador e o selo de reabertura "entram crus", mas o código
  (2482-2483) usa `htmlArvorePro` (sanitizado), não `htmlCruArvorePro`. Conferir se o `onclick` do selo sobrevive. Só
  importa sem o módulo.

#### 1.8 Estilo dos elementos nativos abaixo da árvore + aviso de consultas bloqueadas (PORTAR 2 / 118 l)

- **Funções:** `stylePanelArvore` e `initStylePanelArvore`. Opção `infoarvore` (+ `optionsFlashMenu_panelinfo`).
  `stylePanelArvore` está marcada I (lê o iframe oculto via `initDadosProcessoArvore`) e A (chama
  `initAtividadesProcesso`).
- **O que de `stylePanelArvore` ainda roda com o módulo** (no primeiro passe, quando ainda não há `.iconDadosProcesso`):
  1. estilo do `#divConsultarAndamento` (borda, classe `newLink`, ícone de lupa, tira a `img`);
  2. estilo dos **Processos Relacionados** (`#divRelacionados`, `#divRelacionadosParciais`: ícone de pasta aberta ou
     fechada e o texto do tooltip nativo, extraído do `onmouseover` por `parent.extractTooltip`, anexado ao link).
     Esconde `#divRelacionados` vazio;
  3. o aviso **"Bloqueada consultas adicionais"** (`#divConsultaExtras`, clique `enableConsultasExtras`), quando
     `checkHostLimit()`. DESATIVACONSULTAS. O módulo não tem equivalente (grep sem resultado);
  4. `initAtividadesProcesso()` (REMOCAO);
  5. `initDadosProcessoArvore()`/`initDadosProcessoArvoreSession()` → efeitos (1.7: MORTA com o módulo);
  6. `parent.forceOnLoadBodyPage()`;
  7. `getDadosAnotacao()` (sai pela marca).

  Fica de fora com o módulo: o painel "Atribuição" (`Nos[0].html` da árvore, coberto por `paineis/atribuicao.ts`) e o
  espaço das Atividades.
- **Destino:** **PORTAR os itens 1 a 3 para `processo`**. O README do módulo já lista "Processos Relacionados (elemento
  nativo estilizado)" como "segue do legado", e a harmonia dos cabeçalhos do módulo foi medida contra o Consultar
  Andamento já estilizado. Os demais itens: cortar. `initStylePanelArvore` é só espera (`selectedItensPanelArvore`,
  `parent.__` e `parent.initNameConst`) e some junto.
- **Observação:** usa `checkHostLimit()` sem `parent.` (o do SFP local), enquanto o resto do arquivo usa o do topo.

#### 1.9 Árvore decorada: numeração, duas linhas, não assinados (PORTAR 5 / 104 l)

- **Funcionalidade e opções:**
  - NUMERARDOCSARVORE (`numerar_documentos`): `initNumericDocsPro`, `getSumDocsPasta`;
  - DIVIDIRLINHASARVORE (`duaslinhas`): `breakDocTwoLines`, `initBreakDocTwoLines`;
  - DOCSNAOASSINADOS, "Destacar na árvore os documentos da unidade ainda não assinados" (`destacarnaoassinados`):
    `initDestacarNaoAssinadosPro`.
- **Destino:** PORTAR para `processo`, numa subpasta sugerida `src/pagina/decoracao/`. O README do módulo já lista "a
  numeração e as duas linhas da árvore" e "o destaque de não assinados" como "seguem do legado". Junto, levar as cores
  dos marcadores (`replaceColorsIcons`, passo 17 do boot) e a reaplicação ao abrir pasta (`#ifrPasta`, que o módulo já
  escuta em `pastas/fila.ts` e `menuDoc/documentos.ts`).
- **Requisições:** nenhuma. Não lê o iframe oculto. Só o DOM da árvore, `parent.siglaUnidadeAtual` e
  `optionsPro.sumDocsPasta`.
- **Riscos:**
  - `getAnchorDocPro()` no SEI 3/4 é `a.clipboard[id*=anchorImg]`, e quem põe a classe `clipboard` nos documentos do SEI
    4.x é `getToolbarPro` (menu legado, **cedido**). Com o módulo, a numeração pode não achar documento no SEI 4.x. A
    conferir ao vivo; o README do módulo não registra teste da numeração depois da cessão do menu.
  - `getSumDocsPasta` grava `optionsPro.sumDocsPasta`, que `processo/` lê como último recurso: o porte tem de manter ou
    migrar para `processo/pasta-tamanho/<host>`.
  - Ícones fixos do módulo já contam com `breackline_doc` (`menuDoc/icones.ts:15`).
  - `breakDocTwoLines` espera `resizeArvoreMaxWidth` existir (SFP) só como sinal de "SFP carregou".

#### 1.10 Estilo antigo, seiSlim (COBERTA 2 / 30 l)

- **Funções:** `loadStyleDesign` (já em `fora-do-escopo.json`) e `initAnchorImg`.
- O Estilo Avançado TS apaga `localStorage.seiSlim` (`estilo-avancado/src/pagina/main.ts:37`) e marca
  `data-spro-estilo2`. Os produtos de `initAnchorImg` (`data-img`, `.anchorJoinPro`, `.anchorSpacePro`) só são usados
  por regras `.seiSlim` do `css/sei-slim.css`. É a decisão 1 do Plano 3 (estilo antigo morre): **COBERTA** por
  `estilo-avancado`. `initAnchorImg` roda sem condição em toda rodada do boot e a cada 1,5 s dentro de `loadStyleDesign`.

#### 1.11 Atividades e Prescrições (REMOCAO 5 / 165 l)

`initAtividadesProcesso`, `setAtividadesProcesso`, `filterTagKanbanArvore` e `getAtividadesProcessoArvore` (todas já
em `fora-do-escopo.json`), mais `initPanelPrescricaoProcesso` (barra de prescrição; lê
`parent.dadosProcessoPro.propProcesso.txtDescricao` e pode chamar `parent.addUrgenteProcessoPro()` sozinha depois de
4 s). Fora do escopo: saem na remoção. **Junto com elas devem sair:**
- o passo 4 e o passo 12 do boot;
- `initAtividadesProcesso()` dentro de `stylePanelArvore`;
- o espaço `[data-spro-slot="atividades"]` do módulo;
- os chamadores ATIV de `sticknoteEdit`/`sticknoteUpdate`, `initAtividadesProcesso` e `initPanelPrescricaoProcesso`;
- o carregamento de jquery.toolbar em `init_arvore.js`.

#### 1.12 `init_arvore.js`, o carregador (content script, mundo isolado, todos os quadros `procedimento_visualizar`)

- **Funções:** `sproCedeAoModulo` (cede ao módulo do servidor; idêntica em todos os pontos de entrada, conferida por
  `modulo-sei/tests/verificar-legados.ts`), `sproGetScript` (`$.getScript` = mundo da página, sem repetir o que o módulo
  do servidor já carregou), `getUrlExtension`, `pathExtensionSEIPro`, `loadFontIcons` (fonte de ícones) e
  `loadStyleDesign` (`seiSlim`/`dark-mode` e **`newSEI`** no corpo; a classe `newSEI` é usada pelo `sei-pro.css`, por
  exemplo em `.newSEI #topmenu .urgentePro`).
- **Código solto:** carrega no mundo da página jquery.toolbar, jmespath e purify (sem guarda, de propósito: o mundo
  isolado já tem os dois), dropzone, moment, `sei-functions-pro.js` e `sei-pro-arvore.js`. O CSS do manifest:
  `sei-pro.css`, `jquery.toolbar.css` e `dropzone.min.css`.
- **Destino:** INFRA. Fica enquanto ARV existir, e emagrece por etapa:
  - jquery.toolbar sai com as Atividades;
  - dropzone sai com o porte do upload;
  - moment sai com upload, bilhete e prescrição;
  - a classe `newSEI` (e o que mais o `sei-pro.css` pedir no quadro) passa para `processo/src/pagina/estilo.ts`.
- **Observações:**
  - O manifest injeta isto nos 12 pacotes, e o `init_processo_arvore.js` só em 3.
  - `sproGetScript` carrega SFP inteiro (14 mil linhas) **no quadro da árvore**: é daí que vêm as colisões de nome do
    item 0.3.

---

### 2. Tabela função a função

Destino: P = PORTAR, C = COBERTA, M = MORTA, R = REMOCAO, I = INFRA. "Auto" = requisição automática; "clique" = por ação
do usuário.

| Função | Linha | Destino | Grupo | Requisições / iframe | Observação curta |
| --- | --- | --- | --- | --- | --- |
| blocoArvorePro | 20 | I | Infra | – | resolve `htmlPro`/`lerHtmlPro`/`argsPro` local ou do topo |
| htmlArvorePro | 29 | I | Infra | – | inserção sanitizada (DOMPurify do SFP) |
| htmlCruArvorePro | 35 | M | Infra | – | nenhum chamador |
| lerHtmlArvorePro | 41 | I | Infra | – | parse de HTML de resposta |
| argsArvorePro | 46 | I | Infra | – | `data-spro-args` do despachante |
| literalArvorePro | 50 | M | Infra | – | nenhum chamador |
| estiloArvorePro | 56 | I | Infra | – | `<style>` por DOM API |
| blocoDisponivelArvorePro | 69 | I | Infra/boot | – | `htmlPro` + DOMPurify presentes |
| aguardarBlocoArvorePro | 73 | I | Infra/boot | – | espera até 10 s |
| getPathArvorePro | 85 | I | Infra | – | caminho das imagens (`parent.isNewSEI`); upload e duas linhas |
| getAnchorDocPro | 88 | I | Infra | – | seletor de documento; depende da classe `clipboard` (ver 1.9) |
| initCSSArvore | 92 | P (processo) | Menu rápido | – | CSS do `#divMsgClipboard`; 6 linhas |
| dropzoneCancelInfo | 105 | P (upload-externos) | Upload | – | duplicada no SFP; o CANCELAR usa a do topo (provável bug) |
| encodeUrlUploadArvore | 112 | M | Upload/Infra | – | cópia sombreada; quem chama é `parent.parent.*` (SFP); tem `console.log` |
| loadSelectedItensPanelArvorePro | 132 | I | Infra/painéis | – | `configViewFlashPanelArvorePro`; SFP `setCapaProcesso` lê o global |
| menuCedidoPro | 137 | I | Menu rápido | – | guarda da marca `data-seipro-processo-menu`; morre com o menu |
| initToolbarDocs | 140 | C (menuDoc) | Menu rápido | – | ramo cedido ainda chama `getTooltipOnSign`; bug `typeof typeof` |
| setToolbarDocs | 157 | C (menuDoc + personalizar) | Menu rápido | – | HTML do menu com nomes de ação |
| getTooltipOnSign | 227 | P (processo) | Menu rápido | – | `title` do SEI dentro de `onmouseover` sem escape (quebra com apóstrofo) |
| getLinksPage | 233 | I | Infra | – | lê `Nos[0].acoes`; chamada 2x no boot; alimenta `parent.linksArvore` |
| getElemProcessoArvorePro | 256 | C | Menu rápido | – | nó raiz do processo |
| actionToolbarPro | 262 | C | Menu rápido | dispara as do item (clique) | despacho por rótulo |
| closeToolbarPro | 385 | C | Menu rápido | – | – |
| checkToolbarToClose | 390 | C | Menu rápido | – | – |
| getToolbarPro | 400 | C | Menu rápido | lê `parent.dadosProcessoPro` (só como portão) | põe a classe `clipboard` nos documentos (numeração depende) |
| actionToolbarDocs | 446 | C | Menu rápido | GET `arvore_visualizar` do documento a cada hover (auto) | jquery.toolbar |
| getLinksArvorePasta | 516 | C (menuDoc/documentos.ts) | Menu rápido | **POST `procedimento_paginar` a cada pasta aberta (auto), ainda vivo no Lab** | resultado sem consumidor vivo; cortar já |
| getLinksInText | 535 | I | Infra | – | extrai `controlador.php…` de texto; duplicada no SFP |
| updateLinksToolbar | 562 | C | Menu rápido | – | mostra itens conforme links e ícones |
| getLinksArvore | 610 | I | Infra | lê `parent.dadosProcessoPro.listLinks` | sacola de links lida por ~15 funções do SFP e pelo upload do Controle |
| initChangeUrl | 667 | M | Infra | – | sem chamador; link montado à mão + `pushState` |
| addIconActionsArvore | 682 | C (menuDoc/icones.ts) | Menu rápido | – | ícones fixos |
| getActionsArvore | 710 | C | Menu rápido | – | clique do ícone fixo |
| callActionsArvore | 723 | C (menuDoc/acoes.ts, servicos.ts, copiar.ts) | Menu rápido | abre telas (clique) | link permanente montado à mão (é o propósito) |
| getDadosDoc | 868 | P (processo/menuDoc + núcleo) | Duplicar/Copiar para | GET `documento_consultar`/`_alterar` (clique) | vivo por SFP `dialogCopyNewDoc` |
| getDuplicateDoc | 916 | P | Duplicar/Copiar para | GET `documento_escolher_tipo` (clique) | abre outra aba com link montado à mão (`#&acao_pro=duplicar_documento`); tipo por regex do nome |
| ajaxPostDuplicateArvore | 987 | P | Duplicar/Copiar para | POST `#frmDocumentoEscolherTipo` (clique) | – |
| ajaxGetDuplicateArvore | 1004 | P | Duplicar/Copiar para | GET `documento_gerar&id_serie` (clique) | – |
| saveDuplicateArvore | 1009 | P | Duplicar/Copiar para | POST `#frmDocumentoCadastro` ISO-8859-1 (clique) | abre editor e recarrega a árvore |
| openAlertDuplicateDoc | 1121 | P | Duplicar/Copiar para | – | – |
| setLoadingActionDoc | 1128 | C | Menu rápido (duplicar) | – | só via `callActionsArvore('clone')` |
| loadUploadArvore | 1133 | P (upload-externos) | Upload | Dropzone; `success` monta `hdnAnexos` | lógica copiada em SP `getUploadFilesInProcess` |
| statusUploadArvore | 1214 | P | Upload | – | trava o botão |
| enviarUploadArvorePro | 1219 | P | Upload | – | botão "Enviar documentos" |
| sortUploadArvore | 1223 | P | Upload | – | jQuery UI `sortable` (`sortbeforeupload`); SP tem cópia |
| getElemPreviewUploadPro | 1250 | P | Upload | – | procura o preview no quadro ou em `parent.parent` |
| avisarFalhaUploadProcessoPro | 1259 | P | Upload | – | avisa `parent.parent.falhaUploadFilesInProcess` (Controle) |
| erroUploadArvorePro | 1265 | P | Upload | – | – |
| sendUploadArvore | 1269 | P | Upload | GET `documento_escolher_tipo` por arquivo; POST `documento_receber` (clique) | ponto de entrada que SP chama com o Dropzone do topo |
| ajaxPostUploadArvore | 1326 | P | Upload | POST `#frmDocumentoEscolherTipo` `hdnIdSerie=-1` (clique) | SEI 4.1/5 |
| ajaxGetUploadArvore | 1345 | P | Upload | GET `documento_receber` (clique) | – |
| submitUploadArvore | 1352 | P | Upload | (prepara o POST multipart do `infraUpload`) | tipo, nível e formato por opções; pergunta o tipo no topo |
| cancelUploadFileArvore | 1528 | P | Upload | – | – |
| nextUploadFileArvore | 1534 | P | Upload | – | segue a fila; fecha a ferramenta do Controle |
| getInfoArvoreLastDoc | 1554 | P | Upload | **GET `procedimento_visualizar` por arquivo** (clique) | `.attr('span'+id)` é leitura (bug); `urlArvore` global |
| dropzoneAlertBoxInfo | 1609 | P | Upload | – | nome de arquivo e erro do SEI em HTML |
| dropzoneDivInfoHover | 1640 | P | Upload | – | CANCELAR aponta para o topo |
| dropzoneNormalizeImg | 1652 | P | Upload | – | ícone por MIME |
| openModalDropzone | 1669 | P | Upload | – | alvo da ponte `enviar-externo` do menu TS |
| initUploadArvore | 1672 | P | Upload | – | espera Dropzone e `#divArvore` |
| initDadosProcessoArvoreSession | 1685 | C | Painéis | lê `getDadosProcessoSession` | com o módulo só leva aos efeitos (+ `updateTitlePage`, cedido) |
| initDadosProcessoArvore | 1692 | C | Painéis | espera `parent.dadosProcessoPro.propProcesso` | ramo `getLisDocsProcessoPro` morto (`#ifrArvore` dentro do quadro) |
| sticknoteUpdate | 1708 | C (paineis/anotacaoEditor.ts) | Anotação | iframe oculto **dentro do quadro**: `anotacao_registrar` + submit (clique) | chamada também por ATIV (remoção) |
| sticknoteRemove | 1773 | C | Anotação | via `sticknoteUpdate` | – |
| sticknoteSave_ | 1784 | C | Anotação | – | – |
| sticknoteSave | 1794 | C | Anotação | via `sticknoteUpdate` | – |
| sticknoteCancel | 1806 | C | Anotação | – | – |
| sticknoteEdit | 1826 | C | Anotação | – | chamada por ATIV (remoção) |
| sticknoteSaveDate | 1841 | C | Anotação | – | – |
| sticknoteSetDateKey | 1868 | C | Anotação | – | – |
| sticknoteSetDate | 1873 | C | Anotação | – | – |
| getSticknoteUser | 1895 | C | Anotação | – | `optionsPro.arraySticknoteHome` |
| sticknoteDates | 1901 | C | Anotação | – | – |
| sticknotePriority | 1916 | C | Anotação | – | – |
| removeFormatting | 1931 | C | Anotação | – | – |
| checkLimitTextArvore | 1941 | C | Anotação | – | – |
| formatDadosAnotacao | 1950 | C | Anotação | – | `else if ('paragraph')` sempre verdadeiro |
| setDadosAnotacao | 1992 | C | Anotação | – | – |
| sticknotePosition | 2025 | C | Anotação | – | – |
| sticknoteCheck | 2036 | C | Anotação | – | – |
| sticknoteToggleCheck | 2048 | C | Anotação | – | – |
| setStickNoteCheck | 2063 | C | Anotação | – | – |
| getDadosAnotacao | 2080 | C | Anotação | GET `anotacao_registrar` (auto; só sem o módulo) | sai pela marca de painéis |
| togglePanelDadosArvore | 2093 | C | Painéis | – | grava `panelDadosArvorePro_<tipo>` |
| getDadosInteressadosArvore | 2103 | C (modais/interessado.ts) | Painéis | iframe oculto dentro do quadro: `protocolo_pesquisar` + submit (clique) | links montados à mão; HTML com dado do SEI |
| optionSearchInteressado | 2200 | C | Painéis | – | mesmas chaves que o módulo lê |
| getHtmlPrazoNativoArvore | 2218 | C (modelo/texto.ts) | Painéis | – | lê CONTROLEPRAZO do script |
| setDadosProcessoArvoreEfeitosPro | 2236 | M (com o módulo) | Painéis/efeitos | dispara `getDataMarcadorProcesso` (auto) | `forceOnLoadBodyPage` (eval do onload), `getDadosCorporativo` inexistente |
| setDadosProcessoArvore | 2252 | C (paineis/*) | Painéis | lê `dadosProcessoPro.propProcesso` (9 campos) e `getDadosProcessoSession`; sem o módulo: histórico completo e acompanhamento (auto) | 245 l; com o módulo vira os efeitos |
| checkReleituraAcompEspUnidadeArvorePro | 2502 | C | Painéis | `acompanhamento_listar` paginado (auto, 1x/carga, só sem o módulo) | – |
| getDataMarcadorProcesso | 2516 | M (com o módulo) | Painéis/efeitos | **GET `andamento_marcador_gerenciar` (auto), ainda vivo no Lab** | só alimenta cache lido por código cedido; pode sair 2x |
| initAtividadesProcesso | 2551 | R | Atividades | `parent.getAtividades` (servidor externo) | F |
| setAtividadesProcesso | 2567 | R | Atividades | – | F; preenche o espaço do módulo |
| filterTagKanbanArvore | 2591 | R | Atividades | – | F; `onclick` inline |
| getAtividadesProcessoArvore | 2620 | R | Atividades | – | F |
| stylePanelArvore | 2660 | P parcial (processo) | Estilo nativo + aviso | aciona `initDadosProcessoArvore*` (iframe/sessão) e `getDadosAnotacao` | portar: Consultar Andamento, Relacionados, "Bloqueada consultas adicionais"; resto cortar ou remover |
| initStylePanelArvore | 2755 | P (some no porte) | Estilo nativo | – | só espera |
| breakDocTwoLines | 2778 | P (processo/decoracao) | Árvore decorada | – | `duaslinhas` |
| initBreakDocTwoLines | 2795 | P | Árvore decorada | – | espera o SFP |
| loadStyleDesign | 2806 | C (estilo-avancado) | Estilo antigo | – | F; nome colide com o SFP no quadro |
| initNumericDocsPro | 2824 | P (processo/decoracao) | Árvore decorada | – | `numerar_documentos`; risco da classe `clipboard` |
| initDestacarNaoAssinadosPro | 2852 | P (processo/decoracao) | Árvore decorada | – | `destacarnaoassinados`; SEI 4.0+ (`anchorUG`) |
| getSumDocsPasta | 2887 | P (processo/decoracao) | Árvore decorada | – | grava `optionsPro.sumDocsPasta` (o módulo lê) |
| checkProcessoSigiloso | 2906 | I | Infra | – | colide com a do SFP no mesmo quadro (comportamento diferente) |
| initPanelPrescricaoProcesso | 2912 | R | Prescrições | lê `parent.dadosProcessoPro.propProcesso.txtDescricao` | pode pôr URGENTE sozinha |
| initAnchorImg | 2968 | C (estilo-avancado) | Estilo antigo | – | sem condição; só `.seiSlim` usa |
| checkArvoreProntaPro | 3002 | I | Boot | – | – |
| waitInitSeiProArvore | 3010 | I | Boot | – | – |
| initLoadPastaArvorePro | 3031 | I | Boot | aciona `getLinksArvorePasta` (POST auto) | reaplica no `load` do `#ifrPasta` |
| initSeiProArvore | 3048 | I | Boot | ver 1.2 | 3 a 5 rodadas por carga |
| *(código solto)* ponte `seipro-processo-menu` | 211 | I | Menu rápido | – | atende o módulo: `copiar-para`, `enviar-externo`, `acoes-em-lote`, `personalizar` |
| *(init_arvore)* sproCedeAoModulo | 6 | I | Carregador | – | idêntica nos pontos de entrada |
| *(init_arvore)* sproGetScript | 14 | I | Carregador | – | `$.getScript` = mundo da página |
| *(init_arvore)* getUrlExtension | 29 | I | Carregador | – | – |
| *(init_arvore)* pathExtensionSEIPro | 36 | I | Carregador | – | – |
| *(init_arvore)* loadFontIcons | 41 | I | Carregador | – | fonte de ícones |
| *(init_arvore)* loadStyleDesign | 91 | I | Carregador | – | `newSEI` no corpo (o CSS usa); `seiSlim` morre |

---

### 3. Dúvidas que só o autor resolve

1. **Os 9 manifests sem `processo/`** (`antaq`, `antt`, `cfq`, `conab`, nas versões v3 e v2, e `seipro.json`) ainda são
   entregues? Se forem, as 45 funções "COBERTA" (painéis, menu, bilhete) continuam vivas para quem usa esses pacotes, e
   apagá-las exige pôr o módulo neles primeiro. Se não forem, dá para apagar já e cortar os manifests.
2. **Cortar já, no ramo da marca, as duas requisições automáticas que sobraram no Lab sem consumidor vivo?** São o POST
   `procedimento_paginar` a cada pasta aberta (`getLinksArvorePasta`) e o GET `andamento_marcador_gerenciar`
   (`getDataMarcadorProcesso` via efeitos, às vezes 2x). Elas contrariam a premissa "sem requisição extra". O único
   leitor do cache de marcador fora do código cedido é a edição legada (`editDadosArvorePro_`/`getRemoverMarcador`) e o
   `addKanbanProc`.
3. **`parent.forceOnLoadBodyPage()`** reexecuta o `onload` do `<body>` do topo do SEI com `new Function`. Ainda é
   preciso? (era para o `resizable` da divisória da árvore). Se for, o porte precisa de outro gatilho; se não, sai.
4. **Upload no Controle de Processos:** o porte precisa do link assinado "Incluir Documento" de cada processo, que só está
   no HTML da árvore. Hoje o legado carrega o processo inteiro no iframe oculto (`procedimento_trabalhar` montado à mão,
   depois `procedimento_visualizar`, depois o boot do legado). Qual caminho o autor aceita?
   - (a) manter o iframe oculto só para isso;
   - (b) dois GETs por processo (`procedimento_trabalhar` → `src` do `#ifrArvore`), como o SFP `setNewDoc`, sabendo que
     `procedimento_visualizar` é endereço que o `processo/build.mjs` reprova ("grava Processo recebido");
   - (c) restringir a ferramenta aos processos cujas árvores já estejam abertas.

   E o GET `procedimento_visualizar` por arquivo de `getInfoArvoreLastDoc` (só para o preview) pode sumir?
5. **Onde vive o upload:** pacote novo (`upload-externos/`, servindo árvore e Controle) ou dentro de `processo` (árvore)
   e de `processos-lote` (Controle)? O núcleo ainda não tem `documento_receber`/`infraUpload`.
6. **"Copiar para outro processo":** porta junto com a janela `dialogCopyNewDoc` (SFP) para `processo/menuDoc`, usando o
   `duplicarDocumento` do núcleo com processo de destino? O fluxo atual abre outra aba com
   `#&acao_pro=duplicar_documento` e `optionsPro.currentCloneDoc`. Manter essa mecânica de aba nova ou duplicar direto
   pelo núcleo e só abrir o destino?
7. **`getTooltipOnSign`** (tooltip com quebra de linha nos ícones de assinatura) e **`initCSSArvore`** (CSS do
   `#divMsgClipboard`): ainda valem a pena? São pequenos, mas são os únicos restos vivos do menu legado no Lab, e o
   primeiro tem a falha de escape descrita.
8. **Numeração da árvore no SEI 4.x com o menu cedido:** foi conferida ao vivo depois da cessão? O seletor depende da
   classe `clipboard` que só o menu legado põe. Se quebrou, o porte resolve, mas vale saber se há usuário afetado agora.
9. **"Bloqueada consultas adicionais"** (aviso com clique para reativar, DESATIVACONSULTAS): deve ir para o `processo`
   (é o único lugar em que ele aparece) ou para um ponto comum (`sei-comum`)?
10. **Colisão de nomes SFP × ARV no quadro** (`checkProcessoSigiloso` principalmente): corrigir já no legado (renomear a
    de ARV) ou esperar o porte? Hoje o resultado depende de qual `$.getScript` termina por último.

---

# Anexo B

## Inventário de `dist/js/sei-pro.js` (3.798 linhas, 136 funções)

Leitura do código feita em 07/12/2026, na `master` (b8f9c8d2).

Roda no mundo da página, na janela de topo. `$(document).ready` → `initSeiProAposFunctions` (espera o `sei-functions-pro.js` e o DOMPurify) → `initSeiPro`, que tem dois ramos: o **Controle de Processos** (tabelas `#tblProcessos*`), onde mora quase tudo, e a **janela do processo** (`#ifrArvore`), onde só rodam `initDadosProcesso` (iframe oculto) e a URL amigável.

### 0. Fatos que mudam a leitura do `fora-do-escopo.json`

1. **A grade é opcional.** `grade-controle/src/main.ts`: com `gradecontrole` ligada aparece só o **botão**. A tela começa na **lista nativa**, e a grade só a substitui quando o usuário clica (a escolha fica no `localStorage`, `spro_grade`). Sem a grade aberta não há `data-spro-grade` no `<html>`, e o agrupamento, o quadro, o filtro, o CSV e a remoção de paginação legados rodam inteiros. A guarda pela marca só existe em 4 funções (`insertGroupTable`, `initProcessoPaginacao`, `initAddKanbanProc`, `addKanbanProc`). As outras ficam inalcançáveis por tabela.
2. **Manifests.** `dist/manifest.json` (Lab) tem todos os módulos TS. `manifest_seipro.json` (oficial do Chrome) **não tem** `init_grade_controle`, `init_link_permanente`, `init_estilo` nem o `processo`. Tem prazos, ordem-paineis, favoritos, anotações e pesquisa rápida. Os whitelabels (`antaq`, `antt`, `cfq`, `conab`) **não têm nenhum módulo TS**. Neles todo este arquivo é a única implementação.
3. **Firefox.** O pacote do Firefox leva a grade nova e, com `--sem-fora-do-escopo`, esvazia as 41 funções F. No Firefox o agrupamento legado já não existe.
4. **A marca do grade-controle é `data-spro-grade`, e a do prazos é `data-spro-prazos="1"`.** Neste arquivo não há nenhum `data-seipro-*`.
5. **A cópia oculta.** `init.js` não roda no subquadro (`all_frames` falso para `procedimento_trabalhar`), então o iframe oculto não cria outro iframe. Já o `init_arvore.js` (`all_frames`) injeta `sei-functions-pro.js` e `sei-pro-arvore.js` na árvore oculta, que roda o `initSeiProArvore` inteiro. O módulo TS `processo` detecta a cópia oculta (`dentroDoVerificadorOculto`) e não monta lá.

### 1. Resumo por grupo de funcionalidade

Siglas de destino: **COBERTA\*** = há substituto TS, mas o legado ainda roda quando o substituto não está ativo (grade fechada, manifest sem o módulo). **D1** = depende da decisão 1 da seção 3.

| Grupo | Funções | Linhas | Destino | Pacote | Opção / ajuda |
| --- | --- | --- | --- | --- | --- |
| G1 Agrupar, filtrar, quadro (Kanban), CSV, remover paginação | 39 (33 F) | ~1.350 | COBERTA\* (1 MORTA) | grade-controle | `agruparlista`, `removepaginacao`, `substituiselecao` / AGRUPAR.md, REMOVEPAGINACAO.md, LISTAPROCESSOS.md, SUBSTITUIRSELECAO.md, GRADECONTROLE.md |
| G2 Ordenar e filtrar a tabela (tablesorter) | 13 | ~320 | COBERTA\* (grade) / D1 | grade-controle | `ordernartabela` / ORDENARTABELA.md |
| G3 Selecionar tudo em lote | 4 | ~70 | INFRA (3), PORTAR ou MORTA (1) | sei-comum / controle-lista | sem opção |
| G4 Marcas na lista nativa | 9 | ~120 | PORTAR ou MORTA (D1) (7), INFRA (2) | controle-lista (novo) / anotacoes-controle | `especificaprocesso`, `nomesusuarios`, `infoarvore` / ESPECIFICACAOPROCESSO.md, NOMESUSUARIOS.md, URGENTE.md, INFOARVORE.md |
| G5 Acompanhamento especial na lista | 7 | ~80 | PORTAR (6), INFRA (1) | controle-lista | sem opção / AGRUPAR.md |
| G6 Contador no ícone da aba | 1 | 13 | PORTAR | controle-lista | `contadoricone` / CONTADORPROCESSOICONE.md |
| G7 Barra de ações do Controle | 8 | ~300 | PORTAR (com um trecho em REMOCAO) | barra-controle (novo) | vários / BARRAACOES.md, REABRIRPROCESSOS.md, NAOLIDO.md |
| G8 Prazos | 4 (todas F) | ~385 | COBERTA (2, só sem a marca), PORTAR (2) | prazos | `gerenciarprazos` / PRAZOS.md |
| G9 Enviar documentos em processos | 21 | ~315 | PORTAR | documentos-lote ou envio-processos (novo) | `uploaddocsexternos`, `sortbeforeupload` / UPLOADDOCS.md |
| G10 Painel do Controle e ordem dos painéis | 4 (2 F) | ~85 | PORTAR (3), REMOCAO (1) | ordem-paineis | ORDEMPAINEIS.md |
| G11 Janela do processo: iframe oculto e URL amigável | 3 | ~70 | INFRA (1), PORTAR (2) | processo | `urlamigavel` / URLAMIGAVEL.md |
| G12 Distribuição automática (protótipo) | 9 | ~280 | MORTA | apagar | nenhuma |
| G13 Ajudantes da edição legada de dados do processo | 3 | ~45 | INFRA (até a fase do SFP) | sei-functions-pro | nenhuma |
| Boot e infraestrutura (G0) | 9 | ~145 | INFRA | sei-comum / some com os consumidores | nenhuma |
| Pesquisa de link permanente | 2 (F) | 7 | COBERTA (link-permanente) | link-permanente | LINKPERMANENTE.md |

#### G1. Agrupar, filtrar, quadro, CSV e remover paginação (o núcleo da “grade antiga”)
- **Funções:** `insertGroupTable`, `selectFilterTableHome`/`getFilterTableHome`, `initUpdateGroupTable`/`updateGroupTable`/`initTableTag`/`getTableTag`/`getListTypes`/`getUniqueTableTag`/`getTableOnTag`/`appendGerados`/`removeAllTags`, os 8 do Kanban (`selectPanelKanbanHome` até `updateCountKanbanBoardProc`), a remoção de paginação (`initProcessoPaginacao`/`checkProcessoPaginacao`/`getProcessosPaginacao`), `getTableProcessosCSV`, os caches `updateGroupTablePro`/`storeGroupTablePro`/`getArrayProcessoRecebido`/`cleanConfigDataRecebimento`, mais `urgenteProMoveOnTop`, `getSelectAllTr` e `setTimeTest` (só o SFP de depuração chama).
- **Substituto:** grade-controle (agrupamento, quadro com arrastar, filtros, exportação em `modelo/exportar.ts`, carga de todas as páginas, datas pelo andamento com aviso e cache de 24 h).
- **Requisições:**
  - `removepaginacao` faz 1 POST `procedimento_controlar` por página, automático, e mais 1 POST para voltar à página 0.
  - Agrupar por data ou unidade de envio chama `getDadosProcedimentosControlar` (SFP), que abre o andamento de **cada** processo sem aviso (a grade pede confirmação).
  - O quadro por marcador chama `getAjaxListaMarcador` (automático).
  - Arrastar no quadro chama `updateDadosArvore`, que carrega o processo no **iframe oculto**, um por cartão.
- **Riscos para apagar:**
  - `removeAllTags` é chamada por vivos sem marca (`insertDivPanelControleProc`, `initSortDivPanel`, `initFilterTableProcessos`) e chama vivos (`initControlePrazo`, `initViewEspecifacaoProcesso`, `addAcompanhamentoEspIcon`).
  - `storeGroupTablePro` é lida pelo SFP `viewEspecifacaoProcesso` e por G10.
  - `getArrayProcessoRecebido` alimenta G5.
- **Bugs vistos:**
  - `orderbyTableGroup`: precedência na troca do ícone.
  - `getTagName`: condição impossível.
  - `getUniqueTableTag`: `'</span>';` solto.
  - `selectPanelKanbanHome`: `type = true` anula o cálculo.
  - innerHTML com nomes de grupo e tipo sem escape (`selectFilterTableHome`, `getTableOnTag`).
  - Links `procedimento_trabalhar&id_procedimento=` montados à mão (Kanban, CSV).

#### G2. Ordenar e filtrar a tabela (tablesorter)
- **Funções:** `initTableSorterHome`, `setTableSorterHome` (169 linhas), `tableHomeDestroy`, `forceTableHomeDestroy`, `checkLoadedTableSorter`, `initFilterTableProcessos`/`filterTableProcessos`, `controlePaginadoPro`/`avisoFiltroPaginadoPro`/`valorFiltroHomeRestauradoPro`, `filtrosComAnotacao` (só chamada por F de G1), `deslocarOrdemAnotacao`/`migrarEstadoAnotacao` e o ouvinte `spro-anotacao-colunas` (conversa com o anotacoes-controle TS).
- **Não fazem requisição.** Rodam **também com a grade aberta**, sobre a tabela oculta (trabalho à toa). Alteram o DOM que a grade lê: dividem o `th colspan=3` do SEI 4 e criam a coluna de anotação.
- **Fios soltos:** chave de ordenação com `.progressPrescricao` (Prescrições); `TimeOut` indefinido no log de `forceTableHomeDestroy`; os cliques nativos `ancLiberar*` são reatados duas vezes (aqui e no `initSeiPro`).
- **Destino:** COBERTA pela grade. Para a lista nativa não há substituto. Ou se aposenta (D1) ou se porta para um `controle-lista`.

#### G3. Selecionar tudo
`setSelectAllTr` (cliques em lotes de 100), `updateTipSelectAll` e `removeDuplicateValue` são chamadas pelo SFP (`dialogReaberturaProcesso`, `getDocumentos`) e pelo Atividades: ficam como INFRA até a fase do SFP. `replaceSelectAll` troca o “marcar todos” nativo do Controle e roda sempre: PORTAR para controle-lista, ou MORTA se a lista nativa voltar a ser a do SEI.

#### G4. Marcas na lista nativa
- **Funções:**
  - `initViewEspecifacaoProcesso` (`especificaprocesso`)
  - `initFullnameAtribuicao` (`nomesusuarios`)
  - `initUrgentePro`
  - `initTrancadoPro` (só Lab)
  - `initNaoVisualizadoPro` (prefixo “(Não Visualizado)” no tooltip, de que dependem o filtro e o `removePrefixoNaoVisualizadoPro`)
  - `replaceSticknoteHome`/`initReplaceSticknoteHome` (`infoarvore`: checklist [ ]/[X] no tooltip da anotação, grava `optionsPro.arraySticknoteHome`, lido só pela árvore legada)
  - `getAllMarcadoresHome`/`initAllMarcadoresHome` (cache `sessionStorage.dadosMarcadoresProcessoPro`, lido pela árvore legada, pelo SFP e pelo Atividades)
- **Não fazem requisição.** A grade já mostra especificação, nomes, urgente, trancado e não visualizado. Na lista nativa só o legado faz isso.
- **Destino:** PORTAR para `controle-lista` se a lista nativa melhorada continuar, ou MORTA (D1). Os dois caches são INFRA e somem com os leitores legados.

#### G5. Acompanhamento especial na lista
- **Funções:** `addAcompanhamentoEspIcon`, `tituloGrupoAcompEspPro`, `getGrupoAcompanhamentoEspPro`, `getGrupoListaAcompanhamentoEspPro`, `checkListaAcompanhamentoEspIconPro`, `updateListaAcompanhamentoEspGroupTable` e `getListaAcompanhamentoEspUnidadePro` (INFRA: a árvore legada e o SFP também a usam).
- **Pré-requisito da grade:** `grade-controle/src/leitura/linha.ts` lê o `.acompanhamentoesp_icon` que o legado põe na linha para agrupar por “acompanhamento especial”. Apagar G5 quebra esse agrupamento.
- **Bug:** a grade procura o nome do grupo no `onmouseover` do ícone, mas o legado já o põe em `data-spro-tip-titulo`. O grupo nunca chega à grade.
- **Requisição automática fora da premissa:** `acompanhamento_listar`, no máximo uma vez por carga, no SEI 4+, quando a lista tem mais de 24 h ou é de outra unidade. O substituto deve só ler o cache `dadosAcompanhamentoEspProcessoPro` (gravado pela reabertura programada e pelo painel do processo).

#### G6. Contador no ícone
`initFaviconNrProcesso` → `getFaviconNrProcesso` (SFP) conta os `a.processoNaoVisualizado` da tela. Não faz requisição. Vale com ou sem grade, e nada em TS faz isso. PORTAR (é pequeno, cabe no controle-lista).

#### G7. Barra de ações do Controle
- **Funções:** `initNewTabProcesso`, `getNewTabProcesso`, `atualizarBotoesMarcadosPro`, `openListNewTab`, `initNewBtnHome`, `dialogChangeTypeProc`/`changeTypeProc`/`getChangeTypeProc`.
- **Os botões funcionam também com a grade aberta:** ela marca os checkboxes nativos, e o observador do legado mostra os botões.
- **Requisições por clique:**
  - Alterar tipo: GET `protocolo_pesquisa` e, por processo, o iframe oculto (3 GETs) mais o GET e o POST de `procedimento_alterar`. Substituir por `alterarProcesso` (sei-nucleo, já usado pela grade).
  - Marcar como não visualizado (`getProcessoNaoLido`, SFP): 3 ou mais GETs por processo, com link montado à mão.
  - Reabertura: `acompanhamento_listar`.
- **Abrir em nova aba** monta o link à mão, sem infra_hash. Deve usar o href da linha.
- **Destino:** PORTAR para um pacote novo `barra-controle`, que injeta os botões e despacha para os módulos existentes (prazos por `spro-prazos-abrir`, historico TS, agente por postMessage, envio de documentos). O trecho “Nova Demanda” é REMOCAO. Detalhes em (c).

#### G8. Prazos
- `addControlePrazo` e `setPrazoMarcador`: com `data-spro-prazos` o legado só despacha o evento. O corpo legado (GET do formulário de marcador e POST por processo) só roda sem o módulo: manifests sem prazos, whitelabels.
- **`setControlePrazo` e `initControlePrazo` estão no fora-do-escopo por engano:** o esqueleto da coluna (th/td `.prazoBoxDisplay` e a célula da linha de filtro do tablesorter) é do legado **por contrato** (`prazos/src/pagina/celulas.ts`: “O esqueleto … continua do legado”). Só o preenchimento cede. PORTAR o esqueleto para o prazos antes de apagar.
- Os ouvintes de topo `spro-prazos-alterado` (recria o tablesorter) e `spro-prazos-desligado` vão junto.

#### G9. Enviar documentos em processos (fluxo completo na seção 2)
São 21 funções, entre `initUploadFilesInProcess` e `sortUploadArvore`. Usam o **iframe oculto** só para obter a árvore do processo (o link assinado “Incluir Documento”) e o código de envio do `sei-pro-arvore.js`. **Não leem `dadosProcessoPro`:** o processo/README.md as lista como consumidoras da cadeia, mas elas são só do iframe. PORTAR, reaproveitando `ferramentas-pdf/src/ponte/enviarDocumento.ts` (envio de documento externo já em TS) e `sei-nucleo/src/dominio/documento.ts` (`acaoNaArvore(arv, "documento_escolher_tipo")`, `tiposDocumento`). O motor de lote, com pausa e resumo, sugere o documentos-lote.

#### G10. Painel do Controle e ordem dos painéis
- `orderDivPanel` é F, mas os **únicos chamadores são o Atividades e o Projetos antigo**: REMOCAO. A regra já foi copiada em `sei-comum/src/painel/embutido.ts`.
- **`initSortDivPanel` está no fora-do-escopo por engano:** `setSortDivPanel` (SFP) já é `return`, mas o corpo útil chama `insertDivPanelControleProc`. Essa função cria `#processosSEIPro`, o título com ícone e o recolher, que **o ordem-paineis (PROTEGIDOS e botão) e o botão da grade usam**. PORTAR esse contêiner para o ordem-paineis (ou para a grade).
- `insertDivPanelControleProc` usa `$.fn.moveTo`, que **clona** o formulário. É a causa do `forceOnLoadBody` (reexecuta o `onload` do SEI) e da remontagem da grade (`guardarHost`). Um substituto que mova o nó sem clonar elimina os dois.
- No Firefox (`initSortDivPanel` esvaziada) o `#processosSEIPro` não deve nascer: conferir.

#### G11. Janela do processo
`initDadosProcesso`: iframe oculto **automático em toda abertura de processo** (≥5 GETs: `procedimento_trabalhar`, árvore, visualização, `procedimento_alterar/consultar`, `procedimento_gerar_pdf`, mais o que o `sei-pro-arvore.js` faz na árvore oculta). INFRA até os consumidores listados no processo/README.md saírem. A URL amigável (`initObserveUrlChange`/`setObserveUrlChange`, `urlamigavel`) vai para o processo/. Ela depende de `iHistoryArray`, `delayCrash` e `setClickUrlAmigavel` do SFP, e o `updateUrlPage` lê `dadosProcessoPro.propProcesso`, que o módulo pode ler da tela. O nº SEI da URL entra cru num seletor `:contains()`.

#### G12. Distribuição automática (protótipo morto)
Ver (b) na seção 2.

#### G0. Boot e infraestrutura
- **Funções:** `initSeiPro`, `initSeiProAposFunctions`, `getElemCheckboxPro`, `storeLinkUsuarioSistema`, `storeVersionSEI`, `observeAreaTela`, `initReloadModalLink`, `initReplaceNewIcons` (estilo antigo “seiSlim”, decisão 1 do SFP; a 1ª linha põe `botaoSEI` na barra e o CSS depende dela) e `forceOnLoadBody` (GET automático do `jquery.modalLink` do próprio SEI no SEI 4+ quando falta `$.modalLink`).
- **Pelo `initSeiPro` saem automáticas do SFP:** `checkDadosAcompEspecial` (reabertura programada, `acompanhamento_listar` a cada N horas) e `getConfigHost`.
- **Código morto:** as linhas 1057–1091 (`observeHistoryBrowserPro`) estão comentadas e podem sair.

### 2. Respostas às perguntas de atenção especial

#### (a) As 41 funções F: estão mortas com o TS presente? Podem ser apagadas já?
**Não podem ser apagadas já.**

1. **Com a grade aberta (Lab):** de fato não rodam 30 das 33 funções F de G1 (o CSV entre elas). Seguem rodando sem marca:
   - `removeAllTags`, chamada por `insertDivPanelControleProc`, `initSortDivPanel` e `initFilterTableProcessos` na carga;
   - `storeGroupTablePro`, lida por vivos;
   - `getArrayProcessoRecebido`, usada por G5.
2. **Com a lista nativa (padrão do Lab até o clique no botão), no oficial do Chrome (sem grade) e nos whitelabels (sem TS):** todas rodam. Para eles são a única implementação.
3. **Mal classificadas, porque o substituto não as cobre:**
   - `setControlePrazo` e `initControlePrazo`: o esqueleto da coluna é contrato do prazos.
   - `initSortDivPanel`: cria o contêiner de que o ordem-paineis depende.
   - `orderDivPanel`: não é coberta pelo ordem-paineis, só o Atividades e o Projetos a chamam (REMOCAO).
4. **Cobertas só com o módulo presente:**
   - `addControlePrazo` e `setPrazoMarcador`: o corpo legado só roda sem prazos.
   - `copyTableResultProtocoloSEI` e `downloadTableResultProtocoloSEI`: o oficial do Chrome não tem link-permanente.
5. **Ordem segura para apagar:**
   1. Decidir D1 e D2.
   2. Portar o esqueleto da coluna Prazos, o contêiner `#processosSEIPro` e o ícone de acompanhamento especial.
   3. Trocar, nos vivos, as chamadas a `removeAllTags`/`storeGroupTablePro`/`getArrayProcessoRecebido` por versões mínimas.
   4. Só então apagar G1, G2 e o legado dos prazos.

#### (b) `txtPadrao_*`, `getTableDistribAutomatica`, `setAtribuicaoAutomatica`, `getMapaControleProcesso`
São um **protótipo inacabado de “Distribuição Automática de Processos”**.
- **Ideia:** guardar a regra “tipo de processo → usuário” como JSON num **Texto Padrão interno do SEI** chamado `[_DISTRIBUICAO_AUTOMATICA_SEIPRO]`. Os `txtPadrao_*` fazem o CRUD desse texto: GET da lista `texto_padrao_interno_listar`, GET de consultar e alterar, POST do cadastro. É usar o SEI como banco de dados.
- **Fluxo previsto:** `getTableDistribAutomatica` leria a regra, listaria os recebidos (`getMapaControleProcesso` lê a tabela) e mostraria a “nova atribuição”.
- **Por que não funciona:** o botão “Atribuir processos” chama `getAtribuicaoAutomatica`, que **não existe**, e `setAtribuicaoAutomatica` é um diálogo vazio.
- **Nenhum chamador em todo o repositório:** nem `data-spro-click`, nem opção, nem página de ajuda. O único uso está num comentário.
- **Destino:** MORTA, apagar (9 funções, ~280 linhas). O `urlTxtPadrao` do SFP continua existindo para outros usos.

#### (c) `getNewTabProcesso` (170 linhas)
Monta a **barra de ações do Controle de Processos** (BARRAACOES.md). São 10 botões, mais um observador que só os mostra com processo marcado:
1. Abrir em nova aba (sempre).
2. **Nova Demanda** (Atividades: `gerenciaratividades`, `configBasePro_atividades`, `checkCapacidade`, `parent.saveAtividade`).
3. Adicionar prazo (`gerenciarprazos`, vai ao prazos TS pela marca).
4. Alterar informações do processo (troca de tipo em lote, aparece **só com `gerenciarprazos`**).
5. Enviar documentos em processos (`uploaddocsexternos`, G9).
6. Ferramentas de PDF (página da extensão).
7. Agente de IA (`ferramentasia`, postMessage).
8. Estúdio de Fluxo (`estudiofluxo`).
9. Histórico (`historicoproc`, cede ao historico TS por `data-seipro-historico`).
10. Marcar como não visualizado (`marcar_naolido`).

O botão Reabertura Programada vem de `initNewBtnHome`, chamado no começo da função.

**Atividades** é só o bloco `htmlBtnAtiv`: ~11 linhas, cerca de 6% da função. O Atividades também chama `initNewTabProcesso` (`initFunctionsPanelAtiv`). O resto é nosso e vai para o `barra-controle`.

#### Fluxo do envio de documentos pelo Controle de Processos (G9)
1. **Clique** em “Enviar documentos em processos”. O botão só aparece com processo marcado. `initUploadFilesInProcess` zera as filas e carrega o `dropzone.min.js` da extensão.
2. **Escolha do processo.** `setUploadFilesInProcess(true)` pega o 1º processo marcado e não pulado, remove o `#frmCheckerProcessoPro` e chama `loadIframeProcessUpload`.
3. **Carga do iframe oculto.** `loadIframeProcessUpload` cria o iframe (`getCheckerProcessoPro`, SFP) com `controlador.php?acao=procedimento_trabalhar&id_procedimento=ID`, **montado à mão**.
   - O SEI carrega a página, que carrega `#ifrArvore` (`procedimento_visualizar`) e `#ifrVisualizacao` (`arvore_visualizar`): **3 GETs**.
   - Na árvore oculta o `init_arvore.js` injeta jmespath, purify, dropzone, moment, `sei-functions-pro.js` e `sei-pro-arvore.js`. O `initSeiProArvore` legado roda inteiro, com as automáticas dele.
4. **Espera da árvore.** `iniciarUploadArvoreProcessoPro`, no `load`, espera até 20 s (40 × 500 ms) a árvore expor `sendUploadArvore` e `arrayLinksArvore` (com o link assinado “Incluir Documento”). Se esgotar o tempo, chama `falhaUploadFilesInProcess` e passa ao próximo processo.
5. **Área de soltar (1º processo).** `getUploadFilesInProcess` cria o Dropzone no body do Controle (`autoProcessQueue: false`). Ao soltar os arquivos, ele chama `contentW.sendUploadArvore('upload')` no contexto da árvore oculta. Com `sortbeforeupload` e mais de um arquivo, `sortUploadArvore` antes mostra a lista ordenável e o botão “Enviar documentos”.
6. **Preparação de cada arquivo** (`sendUploadArvore('upload')`, `sei-pro-arvore.js`):
   - GET de “Incluir Documento” (`documento_escolher_tipo`);
   - GET de `documento_receber` ou, sem esse link, POST de `frmDocumentoEscolherTipo` com `hdnIdSerie=-1`;
   - `submitUploadArvore` lê o formulário, a URL do `infraUpload` e as extensões aceitas (grava `arvoreDropzone_acceptedFiles`). Escolhe o tipo pelo nome do arquivo, por `newdocname`, por “Anexo” ou perguntando ao usuário. Aplica `newdocsigilo`, `newdocnivel` e `newdocformat`. Chama `processQueue()`;
   - **POST multipart** do arquivo ao `infraUpload` (Dropzone).
7. **Gravação** (no `success`, `sei-pro.js`): monta `hdnAnexos` e chama `sendUploadArvore('save')`.
   - **POST** do cadastro (ISO-8859-1). O XHR segue o redirecionamento para `arvore_visualizar&acao_origem=documento_receber`: +1 GET, que confirma a gravação.
   - Em seguida volta ao passo 6 para o próximo arquivo, refazendo o GET de “Incluir Documento”.
   - Em paralelo, `getInfoArvoreLastDoc` faz um **GET da árvore** para achar o nó novo e pôr link e ícone no preview.
8. **Fim da fila do processo.** Abre o alerta e agenda `location.reload()` da árvore oculta, que provavelmente nem acontece, porque o iframe é removido em seguida. `parent.parent.nextUploadFilesInProcess` desmarca o processo (clique no checkbox nativo). Se ainda há pendentes, `cleanUploadFilesInProcess` reenfileira os mesmos `File` e `setUploadFilesInProcess(false)` repete os passos 3 e 4, já sem a área de soltar, e chama direto o `sendUploadArvore('upload')`.
9. **Erros.** Erros da árvore (`erroUploadArvorePro` → `avisarFalhaUploadProcessoPro`), o `error` do Dropzone e o tempo da árvore vão para `falhaUploadFilesInProcess`: registra, deixa o processo marcado e pula para o próximo. No fim, `resumoUploadFilesInProcess` lista as falhas (innerHTML sem escape).

**Conta de requisições:** com P processos e N arquivos, são **P × (3 + 6N)**, mais as automáticas do `sei-pro-arvore.js` em cada árvore oculta, que não foram medidas. Por arquivo são 6: escolher tipo, formulário externo, upload, cadastro, redirecionamento e árvore. Exemplo: 10 processos com 2 arquivos dão cerca de 150 requisições, mais as da árvore.

O indispensável por arquivo são 3 ou 4: formulário, upload e cadastro. Os outros dois cortes possíveis:
- **O GET de escolher tipo** pode ser feito uma vez por processo.
- **O iframe** inteiro (página, visualização e árvore legada rodando) só serve para achar o link assinado “Incluir Documento”. Bastam o href assinado da própria linha do Controle e a árvore (`src` do `#ifrArvore`): 2 GETs, sem scripts. Ou então o que o `sei-nucleo` já faz em `documento.ts`.

### 3. Dúvidas que só o autor resolve

1. **D1, a lista nativa:** a lista do SEI sem a grade aberta deve continuar “melhorada” (agrupamento, tablesorter, marcas G4)? Se não, G1, G2, G4 e `replaceSelectAll` viram MORTA quando o TS estiver em todos os pacotes, e a lista nativa volta a ser a do SEI. Se sim, falta um dono TS (`controle-lista`) para G2 e G4.
2. **D2, os manifests:** o oficial do Chrome não tem grade nem link-permanente, e os whitelabels (antaq, antt, cfq, conab) não têm nenhum módulo TS. Apagar G1, G2 e o legado dos prazos tira esses recursos deles. Os whitelabels passam a receber os módulos, congelam no legado ou saem?
3. **Firefox:** com `initSortDivPanel` esvaziada, o `#processosSEIPro` nasce? O ordem-paineis e o botão da grade funcionam lá? (falta conferir ao vivo)
4. **Requisições automáticas que sobram:** `acompanhamento_listar` da releitura de G5 e da reabertura programada (`checkDadosAcompEspecial` a cada N horas). Podem ficar como estão, já que são do recurso Reabertura programada, ligado por padrão? Ou o substituto deve só ler o cache e reler quando o usuário pedir?
5. O botão “Alterar informações do processo” só aparece com `gerenciarprazos`. É intencional ou precisa de opção própria?
6. **Envio de documentos:** vai para dentro do documentos-lote (motor de lote, pausa, resumo) ou para um pacote próprio? Pode ser refeito sem a árvore oculta (2 GETs por processo para o link assinado)?
7. **`removepaginacao`:** a grade já carrega todas as páginas. A opção sai junto com G1?
8. **`initTrancadoPro`** só roda no Lab. Promover para todos ou apagar?
9. **URL amigável:** portar para o processo/ ou descontinuar?
10. **Caches que só a árvore legada lê** (`arraySticknoteHome`, `dadosMarcadoresProcessoPro`) e `configDataRecebimentoPro`, que só o legado poda e que a capa nova e a exportação da grade leem: quem cuida deles depois?
11. **Distribuição automática:** confirmar que pode apagar (era guardar a regra num Texto Padrão do SEI).
12. **Grupo do acompanhamento especial na grade:** a grade lê o nome do grupo no `onmouseover` do ícone, e o legado já o põe em `data-spro-tip-titulo`. É bug da grade, a corrigir junto com o porte de G5?

### 4. Tabela função a função

Grupos: G0 boot/infra; G1 agrupar, filtrar, quadro, CSV e sem paginação; G2 ordenar tabela; G3 selecionar tudo; G4 marcas na lista nativa; G5 acompanhamento especial; G6 contador no ícone; G7 barra de ações; G8 prazos; G9 enviar documentos; G10 painel e ordem; G11 janela do processo; G12 distribuição automática; G13 ajudantes da edição legada. “F” = está em `tools/fora-do-escopo.json`.

| Função | Linha | Destino | Grupo | Requisições / iframe | Observação |
| --- | --- | --- | --- | --- | --- |
| `getElemCheckboxPro` | 17 | INFRA | G0 Boot/infra | - | Seletor do checkbox por versão do SEI; vai para sei-comum (ou some com os consumidores). |
| `setTimeTest` | 24 | MORTA | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | Cronômetro de depuração; só o SFP `initCheckDadosProcedimentos` (cadeia fora-do-escopo das datas do agrupamento) chama. Morre com G1. |
| `getListTypes` | 33 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | lê cache `configDataRecebimentoPro`; nenhuma requisição | Só `getTableTag`/`addKanbanProc` (F) chamam. 77 linhas de faixas de data com moment; usa `onmouseover.split` (frágil). |
| `appendGerados` | 177 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | Só `initTableTag` (F). Clona linhas de Gerados para Recebidos. |
| `removeDuplicateValue` | 213 | INFRA | G3 Selecionar tudo | - | Ajudante dos campos `hdn*ItensSelecionados`; vai junto com G3/G7. |
| `setSelectAllTr` | 218 | INFRA | G3 Selecionar tudo | - | Selecionar tudo em lotes de 100 cliques. Chamado pelo SFP (`dialogReaberturaProcesso`, `getDocumentos`) e pelo Atividades. Fica até a fase do SFP. |
| `getSelectAllTr` | 262 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | Só cabeçalhos de grupo do agrupamento (F) e o diálogo morto da distribuição. |
| `updateTipSelectAll` | 273 | INFRA | G3 Selecionar tudo | - | Dica do botão Selecionar tudo; callers SFP/ATIV/G3. |
| `replaceSelectAll` | 289 | PORTAR (controle-lista) ou MORTA se a lista nativa for aposentada | G3 Selecionar tudo | - | Troca o “marcar todos” nativo pelo `setSelectAllTr` em lotes. Roda sempre, também com a grade aberta (tabela oculta). |
| `cleanConfigDataRecebimento` | 295 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | lê/grava `configDataRecebimentoPro` (localStorage) | Só `initTableTag` (F). A capa nova e a exportação da grade LEEM esse cache: se G1 morrer, ninguém mais o poda (só a coleta do SFP grava). |
| `removeAllTags` | 311 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. Mas também chama `initControlePrazo`, `initViewEspecifacaoProcesso`, `addAcompanhamentoEspIcon` e `tableHomeDestroy` (vivos) e é chamada por `insertDivPanelControleProc`/`initSortDivPanel`/`initFilterTableProcessos` (vivos). |
| `getTagName` | 349 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. Bug: condição impossível (`undefined && == ''`); metade do corpo não serve para nada. |
| `getUniqueTableTag` | 356 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. innerHTML com nome de grupo/contagem; `'</span>';` solto deixa o span aberto. |
| `getTrGroupTablePro` | 390 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. Também usado por `setSelectAllTr` (G3) com tagname: só com agrupamento. |
| `toggleGroupTablePro` | 393 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. |
| `getTableOnTag` | 409 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. innerHTML com especificação vinda do tooltip (`txt_desc` entra em atributo e texto sem escape). |
| `orderbyTableGroup` | 471 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. Bug de precedência na troca do ícone (`'...'+x == 'asc' ? ...`). |
| `getArrayProcessoRecebido` | 481 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | lê `configDataRecebimentoPro` | F. Também usada por `getGrupoAcompanhamentoEspPro` (G5, vivo) e CSV. Precisa de substituto leve se G5 for portado. |
| `getGrupoAcompanhamentoEspPro` | 498 | PORTAR (controle-lista) | G5 Acompanhamento especial na lista | lê `configDataRecebimentoPro` e `dadosAcompanhamentoEspProcessoPro` | Vivo via `addAcompanhamentoEspIcon`. |
| `getGrupoListaAcompanhamentoEspPro` | 508 | PORTAR (controle-lista) | G5 Acompanhamento especial na lista | lê `dadosAcompanhamentoEspProcessoPro` | Vivo (G5 + CSV). |
| `getListaAcompanhamentoEspUnidadePro` | 519 | INFRA | G5 Acompanhamento especial na lista | lê `dadosAcompanhamentoEspProcessoPro` | Também chamada pela árvore legada e pelo SFP (`editDadosArvorePro_`): vai para sei-comum como leitura do cache. |
| `updateListaAcompanhamentoEspGroupTable` | 532 | PORTAR (controle-lista) | G5 Acompanhamento especial na lista | AUTOMÁTICA: `acompanhamento_listar` via `getListAcompanhamentoEspecial` (SFP), ≤1x por carga (SEI 4+, lista com >24 h ou de outra unidade) | Depois refaz o agrupamento/quadro (F). Requisição extra fora da premissa: o substituto deve só ler o cache ou a tela de Acompanhamento aberta. |
| `checkListaAcompanhamentoEspIconPro` | 551 | PORTAR (controle-lista) | G5 Acompanhamento especial na lista | dispara a de cima | Decide se relê a lista (24 h/unidade). |
| `updateGroupTablePro` | 574 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | grava `selectGroupTablePro` | F. |
| `storeGroupTablePro` | 606 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | lê `selectGroupTablePro` | F. Mas é lida por vivos (`insertDivPanelControleProc`, `initSortDivPanel`, SFP `viewEspecifacaoProcesso`): ao apagar, trocar por `false`. |
| `insertGroupTable` | 621 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F, guardada pela marca. Monta `#newFiltro` (filtro, Tabela/Quadro, agrupar, CSV). Sem `agruparlista` e com `removepaginacao`, chama a remoção de paginação. |
| `initChosenFilterHome` | 685 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. `$.getScript` do chosen (arquivo da extensão). |
| `removeCacheGroupTable` | 708 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. Só pelo duplo clique escondido em “N registros” (`actionTest`). Atalho de depuração. |
| `updateGroupTable` | 716 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. Também chamada pelo SFP (fora-do-escopo). |
| `initUpdateGroupTable` | 723 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | agrupar por datas/unidade de envio dispara `getDadosProcedimentosControlar` (SFP): abre o andamento de CADA processo | F. |
| `getTableTag` | 760 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. |
| `initTableTag` | 766 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. Também chama `initNewTabProcesso` (G7) e o destaque de urgentes. |
| `urgenteProMoveOnTop` | 798 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | Só `initTableTag` (F). |
| `checkLoadedTableSorter` | 803 | COBERTA* (grade) / decisão D1 | G2 Ordenar tabela (tablesorter) | - | Ajudante do tablesorter; também chamada por `insertDivPanelControleProc` e `initSortDivPanel`. |
| `controlePaginadoPro` | 810 | COBERTA* (grade) / decisão D1 | G2 Ordenar tabela (tablesorter) | - | Aviso de filtro paginado (#91). |
| `avisoFiltroPaginadoPro` | 813 | COBERTA* (grade) / decisão D1 | G2 Ordenar tabela (tablesorter) | - | Escreve em `#newFiltro` (criado por G1). Já sugere a grade. |
| `valorFiltroHomeRestauradoPro` | 836 | COBERTA* (grade) / decisão D1 | G2 Ordenar tabela (tablesorter) | lê sessionStorage | Repõe a escolha de `#filterTableHome` (G1). |
| `getFilterTableHome` | 854 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. |
| `selectFilterTableHome` | 906 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. innerHTML com nomes de tipo/marcador/usuário em `value` sem escape. |
| `initDadosProcesso` | 965 | INFRA (iframe oculto; desligar quando os consumidores saírem) | G11 Janela do processo (iframe oculto, URL amigável) | AUTOMÁTICA a cada abertura de processo: iframe `procedimento_trabalhar` (+ árvore + visualização) e, em `checkDadosIframeProcessoPro`, `procedimento_alterar/consultar` e `procedimento_gerar_pdf` (≥5 GETs); a árvore oculta ainda roda o `sei-pro-arvore.js` | Enche `window.dadosProcessoPro` (modo `processo`). O módulo TS não depende dela. Link montado à mão em `getDadosIframeProcessoPro`. Ver processo/README.md, “O que sobra no legado”. |
| `getProcessosPaginacao` | 988 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | AUTOMÁTICA (removepaginacao): 1 POST `procedimento_controlar` por página + 1 POST para voltar à página 0 | F. Desabilita checkboxes das páginas anexadas. |
| `checkProcessoPaginacao` | 1034 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | pode dar `submit` no formulário | F. |
| `initProcessoPaginacao` | 1044 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F, guardada pela marca. |
| `initNewBtnHome` | 1092 | PORTAR (barra-controle) | G7 Barra de ações do Controle | clique: `checkDadosAcompEspecial(true)` → `acompanhamento_listar` (+ reabertura) | Botão Reabertura Programada (`reaberturaprogramada`, REABRIRPROCESSOS.md). |
| `initNewTabProcesso` | 1111 | PORTAR (barra-controle) | G7 Barra de ações do Controle | - | Espera `verifyConfigValue`; chamada também pelo Atividades (`initFunctionsPanelAtiv`). |
| `atualizarBotoesMarcadosPro` | 1126 | PORTAR (barra-controle) | G7 Barra de ações do Controle | - | Mostra/esconde os botões conforme os checkboxes nativos (a grade clica neles, então vale com a grade). |
| `getNewTabProcesso` | 1138 | PORTAR (barra-controle); trecho “Nova Demanda” = REMOCAO | G7 Barra de ações do Controle | nenhuma ao montar; cada botão tem a sua (ver G7) | 170 linhas, 10 botões. Atividades = só o `htmlBtnAtiv` (~11 linhas, ~6%). Ver resumo (c). |
| `openListNewTab` | 1308 | PORTAR (barra-controle) | G7 Barra de ações do Controle | abre 1 aba por processo (`window.open`) | LINK MONTADO À MÃO (`url_host+?acao=procedimento_trabalhar&id_procedimento=`), sem infra_hash: usar o href da própria linha. |
| `dialogChangeTypeProc` | 1322 | PORTAR (barra-controle → sei-nucleo `alterarProcesso`) | G7 Barra de ações do Controle | clique: GET `protocolo_pesquisa` (lista de tipos, `initListTypesSEI`) | Botão “Alterar informações do processo”. Só aparece com `gerenciarprazos` (acoplamento estranho). |
| `changeTypeProc` | 1360 | PORTAR (barra-controle) | G7 Barra de ações do Controle | - | Glue do diálogo. |
| `getChangeTypeProc` | 1366 | PORTAR (barra-controle → `alterarProcesso`) | G7 Barra de ações do Controle | clique, por processo: `updateDadosArvore` carrega o processo no IFRAME OCULTO (3 GETs) + GET/POST de `procedimento_alterar` | Recursiva sobre os marcados. Feedback visual só existe com agrupamento (`td.tagintable`). |
| `orderDivPanel` | 1393 | REMOCAO | G10 Painel do Controle/ordem | - | F, mas os ÚNICOS chamadores são `sei-pro-atividades.js` e `sei-pro-projetos.js`. A regra foi copiada em `sei-comum/src/painel/embutido.ts`. |
| `insertDivPanelControleProc` | 1412 | PORTAR (ordem-paineis ou grade-controle) | G10 Painel do Controle/ordem | - | Cria `#processosSEIPro`, título com ícone e recolher. `$.fn.moveTo` CLONA o formulário (motivo do `forceOnLoadBody` e da remontagem da grade). ordem-paineis e o botão da grade DEPENDEM desse contêiner. |
| `insertDivPanel` | 1452 | PORTAR (ordem-paineis) | G10 Painel do Controle/ordem | - | Cria `#panelHomePro` se o painel de favoritos TS ainda não criou. |
| `initSortDivPanel` | 1461 | PORTAR (ordem-paineis) — F mal classificada | G10 Painel do Controle/ordem | - | Está no fora-do-escopo, mas o corpo útil (`insertDivPanelControleProc`) é pré-requisito do ordem-paineis; `setSortDivPanel` (SFP) já é `return`. No Firefox (esvaziada) o `#processosSEIPro` não nasce: conferir. |
| `getTableProcessosCSV` | 1479 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | lê `configDataRecebimentoPro` | F. Coberta por `grade-controle/src/modelo/exportar.ts`. Link permanente montado à mão. |
| `copyTableResultProtocoloSEI` | 1578 | COBERTA (link-permanente, `data-seipro-link-permanente`) | Pesquisa de link permanente | - | F. Único chamador `initBoxSearchProtocoloSEI` (SFP), que cede pela marca. |
| `downloadTableResultProtocoloSEI` | 1582 | COBERTA (link-permanente, `data-seipro-link-permanente`) | Pesquisa de link permanente | - | F. Idem. |
| `initFilterTableProcessos` | 1585 | COBERTA* (grade) / decisão D1 | G2 Ordenar tabela (tablesorter) | - | Lupa “Pesquisar na tabela”. |
| `filterTableProcessos` | 1597 | COBERTA* (grade) / decisão D1 | G2 Ordenar tabela (tablesorter) | - |  |
| `initTableSorterHome` | 1611 | COBERTA* (grade) / decisão D1 | G2 Ordenar tabela (tablesorter) | - | `ordernartabela` (ORDENARTABELA.md). Roda mesmo com a grade aberta (tabela oculta): trabalho desperdiçado. |
| `setTableSorterHome` | 1630 | COBERTA* (grade) / decisão D1 | G2 Ordenar tabela (tablesorter) | - | 169 linhas. Divide o `th colspan=3` do SEI 4 e cria a coluna de anotação (DOM que a grade lê). Chave de ordenação usa `.progressPrescricao` (Prescrições). Reata os cliques nativos `ancLiberar*` (duplicado no `initSeiPro`). |
| `tableHomeDestroy` | 1799 | COBERTA* (grade) / decisão D1 | G2 Ordenar tabela (tablesorter) | - | Também ouvido por `spro-prazos-alterado` (TS prazos pede recriar o tablesorter). |
| `forceTableHomeDestroy` | 1817 | COBERTA* (grade) / decisão D1 | G2 Ordenar tabela (tablesorter) | - | Bug: `TimeOut` indefinido no log (ReferenceError com `debugpage`). |
| `forceOnLoadBody` | 1830 | INFRA | G0 Boot/infra | AUTOMÁTICA no SEI 4+ sem `$.modalLink`: GET do `jquery.modalLink` do próprio SEI | Reexecuta o `onload` do body porque o `moveTo` clonou o formulário. Some se G10 parar de clonar. |
| `observeAreaTela` | 1849 | INFRA | G0 Boot/infra | - | ResizeObserver → `setResizeAreaTelaD` (SFP). |
| `replaceSticknoteHome` | 1861 | PORTAR (anotacoes-controle) ou MORTA (D1) | G4 Marcas na lista nativa | grava `optionsPro.arraySticknoteHome` | `infoarvore`. Checklist [ ]/[X] no tooltip da anotação. O leitor (`getSticknoteUser`, árvore legada) é do painel antigo de anotação. |
| `initReplaceSticknoteHome` | 1892 | PORTAR (anotacoes-controle) ou MORTA (D1) | G4 Marcas na lista nativa | - | Espera `checkConfigValue`. |
| `initFullnameAtribuicao` | 1905 | PORTAR (controle-lista) ou MORTA (D1) | G4 Marcas na lista nativa | - | `nomesusuarios` (NOMESUSUARIOS.md). A grade já trata `nomesusuarios`. |
| `initViewEspecifacaoProcesso` | 1918 | PORTAR (controle-lista) ou MORTA (D1) | G4 Marcas na lista nativa | - | `especificaprocesso` (ESPECIFICACAOPROCESSO.md). `viewEspecifacaoProcesso` (SFP) põe HTML do tooltip via `htmlPro`. |
| `initFaviconNrProcesso` | 1931 | PORTAR (controle-lista) | G6 Contador no ícone | - | `contadoricone` (CONTADORPROCESSOICONE.md). Vale com ou sem grade; nada em TS faz isso. |
| `initReloadModalLink` | 1944 | INFRA | G0 Boot/infra | - | `reloadModalLink` (SFP). Roda nas duas janelas. |
| `initReplaceNewIcons` | 1955 | INFRA (estilo antigo, decisão 1 do SFP) | G0 Boot/infra | - | Ícones do “seiSlim”. A 1ª linha (classe `botaoSEI` na barra) roda sempre e o CSS depende dela. |
| `initObserveUrlChange` | 1967 | PORTAR (processo) | G11 Janela do processo (iframe oculto, URL amigável) | - | `urlamigavel` (URLAMIGAVEL.md). Janela do processo. |
| `setObserveUrlChange` | 1978 | PORTAR (processo) | G11 Janela do processo (iframe oculto, URL amigável) | - | Navega na árvore pelo `#@nº SEI` da URL. Número da URL vai cru num seletor `:contains("…")`. Depende de `iHistoryArray`, `delayCrash`, `setClickUrlAmigavel` (SFP); `updateUrlPage` lê `dadosProcessoPro.propProcesso`. |
| `selectPanelKanbanHome` | 2015 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. Bug: `type = true` anula o cálculo. |
| `removeDataPanelProc` | 2027 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. Limpa caches `listaMarcadores`/`arrayListUsersSEI`. |
| `getPanelProc` | 2032 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. Tabela/Quadro. |
| `initAddKanbanProc` | 2064 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F, guardada pela marca. `$.getScript` jkanban. |
| `addKanbanProc` | 2077 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | quadro por marcador: `getAjaxListaMarcador` (AUTOMÁTICA ao abrir); arrastar: `updateDadosArvore` (IFRAME OCULTO por processo) para atribuir/alterar tipo; marcador via formulário | F, guardada pela marca. 335 linhas. Kanban do Controle (não é o do Atividades). Links montados à mão (`procedimento_trabalhar&id_procedimento=`). |
| `cancelMoveKanbanItensProc` | 2412 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. |
| `pinKanbanItensProc` | 2421 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. |
| `updateOrderKanbanBoardProc` | 2445 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. |
| `collapseKanbanBoardProc` | 2456 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. |
| `updateCountKanbanBoardProc` | 2464 | COBERTA* (grade-controle, `data-spro-grade`) | G1 Agrupar/filtrar/quadro/CSV/sem paginação | - | F. |
| `tituloGrupoAcompEspPro` | 2476 | PORTAR (controle-lista) | G5 Acompanhamento especial na lista | - | Escapa o grupo para `data-spro-tip-titulo`. |
| `addAcompanhamentoEspIcon` | 2480 | PORTAR (controle-lista) — PRÉ-REQUISITO da grade | G5 Acompanhamento especial na lista | dispara a releitura (G5) | Sem opção; roda sempre. `grade-controle/src/leitura/linha.ts` LÊ `.acompanhamentoesp_icon` para o agrupamento “acompanhamento especial” (e ainda procura o grupo no `onmouseover`, que o legado já trocou por `data-spro-tip-titulo`: o grupo nunca chega à grade). |
| `addControlePrazo` | 2496 | COBERTA (prazos, `data-spro-prazos`) com resto legado | G8 Prazos | sem a marca: GET do formulário de marcador + POST por processo (`setPrazoMarcador`) | F. Com a marca só despacha `spro-prazos-abrir`. O corpo legado (150 linhas) só roda sem o módulo (oficial sem prazos? whitelabels). |
| `setPrazoMarcador` | 2652 | COBERTA (prazos) — só sem a marca | G8 Prazos | GET `andamento_marcador_cadastrar/gerenciar` + POST, por processo | F. Só o corpo legado de `addControlePrazo` chama. |
| `getListaMarcadores` | 2797 | INFRA | G13 Ajudantes da edição legada (SFP) | - | Lê `#selMarcador` de um HTML; chamada pelo SFP (`editDadosArvorePro_`, `getAjaxListaMarcador`) e Atividades. Fica até a fase do SFP. |
| `configDatesSwitchChangePrazo` | 2812 | INFRA | G13 Ajudantes da edição legada (SFP) | - | Só o SFP `editDadosArvorePro_` (edição legada de dados do processo). |
| `configDatesSwitchChangeHome` | 2825 | INFRA | G13 Ajudantes da edição legada (SFP) | - | SFP `editDadosArvorePro_` e corpo legado de `addControlePrazo`. |
| `getMapaControleProcesso` | 2840 | MORTA | G12 Distribuição automática (protótipo) | - | Só `getTableDistribAutomatica` (sem chamador). |
| `updateCountIconDist` | 2864 | MORTA | G12 Distribuição automática (protótipo) | - | Só o diálogo da distribuição. |
| `txtPadrao_getList` | 2882 | MORTA | G12 Distribuição automática (protótipo) | faria GET da lista de textos padrão | Sem chamador. |
| `txtPadrao_newLink` | 2902 | MORTA | G12 Distribuição automática (protótipo) | faria GET | Só `txtPadrao_setConfig` (sem chamador). |
| `txtPadrao_getConfig` | 2908 | MORTA | G12 Distribuição automática (protótipo) | faria 2 GETs | Só `getTableDistribAutomatica`. |
| `txtPadrao_setConfig` | 2924 | MORTA | G12 Distribuição automática (protótipo) | faria GETs + POST (gravaria texto padrão `[_DISTRIBUICAO_AUTOMATICA_SEIPRO]`) | Sem chamador; uso só em comentário. |
| `txtPadrao_createConfig` | 2935 | MORTA | G12 Distribuição automática (protótipo) | POST de texto padrão | Só `txtPadrao_setConfig`. |
| `getTableDistribAutomatica` | 2968 | MORTA | G12 Distribuição automática (protótipo) | faria GETs de texto padrão | Sem chamador em todo o repositório (nem `data-spro-click`). Botão chama `getAtribuicaoAutomatica`, que NÃO existe. Link montado à mão. |
| `setAtribuicaoAutomatica` | 3109 | MORTA | G12 Distribuição automática (protótipo) | - | Diálogo vazio; só o botão do diálogo morto. |
| `setControlePrazo` | 3128 | PORTAR (prazos) — F mal classificada | G8 Prazos | - | Está no fora-do-escopo, mas o ESQUELETO da coluna (th/td `.prazoBoxDisplay`, linha de filtro do tablesorter) é do legado por contrato (`prazos/src/pagina/celulas.ts`). Só o preenchimento das células cede à marca. |
| `initControlePrazo` | 3214 | PORTAR (prazos) — F mal classificada | G8 Prazos | - | Idem; também ouvida por `spro-prazos-desligado`. |
| `getAllMarcadoresHome` | 3227 | INFRA (cache para a árvore legada) | G4 Marcas na lista nativa | grava `sessionStorage.dadosMarcadoresProcessoPro` | Leitores: árvore legada, SFP e Atividades. Some quando os leitores sumirem. |
| `initAllMarcadoresHome` | 3250 | INFRA | G4 Marcas na lista nativa | - |  |
| `initNaoVisualizadoPro` | 3264 | PORTAR (controle-lista) ou MORTA (D1) | G4 Marcas na lista nativa | - | Prefixa “(Não Visualizado)” no tooltip (o filtro do tablesorter e o `removePrefixoNaoVisualizadoPro` dependem). Também chamada por `getProcessoNaoLido` (SFP). |
| `initUrgentePro` | 3271 | PORTAR (controle-lista) ou MORTA (D1) | G4 Marcas na lista nativa | - | URGENTE.md. A grade já marca urgente. |
| `initTrancadoPro` | 3278 | PORTAR (controle-lista) ou MORTA (D1) | G4 Marcas na lista nativa | - | Só no Lab. A grade já marca trancado. |
| `initUploadFilesInProcess` | 3296 | PORTAR (documentos-lote ou novo envio-processos) | G9 Enviar documentos em processos | ver fluxo G9 | `uploaddocsexternos` (UPLOADDOCS.md). `$.getScript` dropzone. |
| `getListIdProtocoloSelected` | 3306 | PORTAR (barra-controle) | G9 Enviar documentos em processos | - | Também do SFP `getProcessoNaoLido`. |
| `getListIdProtocoloPendentePro` | 3313 | PORTAR | G9 Enviar documentos em processos | - |  |
| `getCheckboxProtocoloPro` | 3319 | PORTAR | G9 Enviar documentos em processos | - |  |
| `getNumProcessoUploadPro` | 3323 | PORTAR | G9 Enviar documentos em processos | - |  |
| `setUploadFilesInProcess` | 3328 | PORTAR | G9 Enviar documentos em processos | remove e recria o iframe oculto | Lista do processo/README.md a põe entre consumidores de `dadosProcessoPro`: ela usa o IFRAME, mas NÃO lê `dadosProcessoPro`. |
| `loadIframeProcessUpload` | 3335 | PORTAR | G9 Enviar documentos em processos | IFRAME OCULTO: GET `procedimento_trabalhar` (+ árvore + visualização) | LINK MONTADO À MÃO sem infra_hash. |
| `iniciarUploadArvoreProcessoPro` | 3351 | PORTAR | G9 Enviar documentos em processos | espera até 40×500 ms o `arrayLinksArvore` da árvore oculta | Usa `contentWindow.sendUploadArvore` do `sei-pro-arvore.js` dentro do iframe. |
| `completeIdProtocoloSelected` | 3381 | PORTAR | G9 Enviar documentos em processos | - | Desmarca o processo concluído (clique no checkbox nativo). |
| `nextUploadFilesInProcess` | 3386 | PORTAR | G9 Enviar documentos em processos | - | Chamada pela árvore oculta (`parent.parent`). |
| `falhaUploadFilesInProcess` | 3392 | PORTAR | G9 Enviar documentos em processos | - | Chamada pela árvore oculta. |
| `seguirUploadFilesInProcess` | 3404 | PORTAR | G9 Enviar documentos em processos | - |  |
| `resumoUploadFilesInProcess` | 3413 | PORTAR | G9 Enviar documentos em processos | - | innerHTML com nº do processo e motivo (texto do SEI/servidor) sem escape. |
| `textoFalhaUploadPro` | 3438 | PORTAR | G9 Enviar documentos em processos | - |  |
| `removeUploadFilesInProcess` | 3443 | PORTAR | G9 Enviar documentos em processos | - | Chamada pela árvore oculta. |
| `onClickRemoveDragHoverHome` | 3451 | PORTAR | G9 Enviar documentos em processos | - |  |
| `cleanUploadFilesInProcess` | 3459 | PORTAR | G9 Enviar documentos em processos | - | Reenfileira os mesmos File por processo. |
| `cancelarUploadProcessosPro` | 3481 | PORTAR | G9 Enviar documentos em processos | - |  |
| `getUploadFilesInProcess` | 3485 | PORTAR | G9 Enviar documentos em processos | cada arquivo: POST do Dropzone para o `infraUpload` + `sendUploadArvore("save")` | 110 linhas; Dropzone no body do Controle. |
| `sendUploadArvoreHomeStart` | 3595 | PORTAR | G9 Enviar documentos em processos | - |  |
| `sortUploadArvore` | 3598 | PORTAR | G9 Enviar documentos em processos | - | `sortbeforeupload`. Também chamada por `loadUploadArvore` (árvore legada). |
| `storeLinkUsuarioSistema` | 3624 | INFRA | G0 Boot/infra | grava `optionsPro.usuarioSistema` |  |
| `storeVersionSEI` | 3627 | INFRA | G0 Boot/infra | - |  |
| `initSeiPro` | 3632 | INFRA | G0 Boot/infra | dispara as automáticas: `checkDadosAcompEspecial` (reabertura, a cada N h: `acompanhamento_listar`), releitura de acompanhamentos (G5), `forceOnLoadBody`, e, na janela do processo, o iframe oculto | Orquestrador. Comentário sobre o jquery-table-edit (Atividades) só. |
| `initSeiProAposFunctions` | 3711 | INFRA | G0 Boot/infra | - | Espera o SFP e o DOMPurify (corrida do $.getScript). |
| `filtrosComAnotacao` | 3724 | COBERTA* (grade-controle, `data-spro-grade`) | G2 Ordenar tabela (tablesorter) | - | Só `getFilterTableHome`/`removeAllTags` (F). |
| `deslocarOrdemAnotacao` | 3769 | COBERTA* (grade) / decisão D1 | G2 Ordenar tabela (tablesorter) | - | Ouvinte `spro-anotacao-colunas` (evento do anotacoes-controle TS) ajusta o tablesorter. |
| `migrarEstadoAnotacao` | 3774 | COBERTA* (grade) / decisão D1 | G2 Ordenar tabela (tablesorter) | - | Idem, ao montar o tablesorter. |

---

# Anexo C

## Inventário: `sei-pro-all.js` + `init_all.js` e barra de ações da visualização (`sei-pro-visualizacao*.js`, `init_visualizacao*.js`)

Data: 07/12/2026. Só leitura (nada do repositório foi alterado). Base: master `b8f9c8d2`.
Fora deste inventário (outra sessão): ZIP (`initDocZipPro` e cia., opção `visualizarzip`) e "mover ícone" (`initMoveIconDeleteToEnd`, `moveIconDeleteToEnd`, opção `movericone`).

Legenda de destino: **PORTAR** (pacote sugerido), **COBERTA** (TS e marca que já a substitui), **MORTA** (sem efeito hoje), **REMOCAO** (só serve a Atividades/Projetos antigo/Prescrições/login Google), **INFRA** (carregador ou ajudante genérico que fica até a fase do `sei-functions-pro.js` ou vai para `sei-comum`).
"SFP" = `dist/js/sei-functions-pro.js`. "EA" = `estilo-avancado`. Nomes de pacote novos são sugestões: `tabelas-sei`, `pesquisa-tela`, `caixas-selecao`, `barra-documento`.

---

### 0. Fatos de contexto que mudam o destino de várias funções

1. **O EA apaga `localStorage.seiSlim`** (`estilo-avancado/src/pagina/main.ts:33-38`, roda em `document_start`, antes do legado) e põe `data-spro-estilo2` no `<html>`. Tudo que depende de `seiSlim` (estilo antigo) é código morto em qualquer pacote que leve o EA: `initInfraImg`, `insertNewIcons`/`appendNewIcons`, `loadStyleDesign` dos três `init_*`, o modo noturno do corpo do documento (`init_visualizacao_html.js`).
2. **O relatório de bug (`appendDebugReport` → `dialogDebugScreen` → `sendErrorReportServer`) vive em `sei-pro-atividades.js` e manda ao servidor do Atividades** (`getServerAtividades`). A captura de `console.log`/`window.onerror` do fim de `initSeiProAll` só existe para alimentá-lo → REMOCAO.
3. **Ícones da barra de ações dos pacotes TS ainda são postos pelo legado.** `acoes-lote`, `documentos-lote`, `comparador-documentos` e `processos-lote` só usam `#iconBatchActions`, `#iconBatchDocs`, `#iconCompareDocs` e `#processosLotePro` para devolver o foco ao fechar o modal (`seletorItemMenu` em `sei-comum/src/ui/modalIframe.ts`); o `agente-ia` só marca `#iconAIActions`. Ou seja: a AÇÃO é TS, o BOTÃO é legado. Precedente TS de botão na barra: `termo-abertura/src/barra.ts` (`instalarBotao`, `vigiarBarra`, roda no topo e alcança a barra pelo `contentDocument`).
4. **`initSlimPro` está em `tools/fora-do-escopo.json`, mas é a porta de entrada do EA**: o interruptor e a paleta na barra do SEI continuam sendo desenhados por ele e só disparam `spro-estilo2-alternar`/`spro-estilo2-paleta`, que o EA escuta (`main.ts:57,170,175`). O ícone do modo noturno, ao lado, ainda chama `setDarkModePro` (estilo antigo).
5. **`initStyleBoxSlimPro` (também em fora-do-escopo) chama `initToolbarOnTop` sempre**, com ou sem `seiSlim`: é a barra de comandos do Controle de Processos que fica fixa ao rolar. O EA só ajusta o `top` dela (`navbar.ts`), não a implementa.
6. **Mundos e cópias.** `init_all.js` é content script só do quadro de topo (`all_frames` ausente) de todas as telas do SEI, menos login/SIP/externo; roda no mundo isolado, onde o manifest já carregou jQuery, jQuery UI, jmespath, purify, moment, chosen, chosenImage e uma cópia do SFP. As guardas `typeof jmespath/moment/$().chosen/jQuery.ui` dele rodam no mundo ISOLADO e dão sempre "definido": por isso o `init_all.js` nunca injeta essas libs no mundo da PÁGINA. Quem as injeta na página, nas telas que não têm `init.js` (Pesquisa, listas, blocos, cadastros), é o `initSeiProAll` (`$.getScript` de jmespath, purify, moment, tablesorter, chosen) e o `initCheckLoadJqueryUI` (jQuery UI).
7. `sei-pro-visualizacao.js` roda no mundo da página do quadro `arvore_visualizar` (injetado por `init_visualizacao.js`) e chama tudo por `parent.*` (cópia do SFP no mundo da página do topo, posta pelo `init.js`). `init_visualizacao_html.js` roda no mundo ISOLADO do quadro do documento e chama `parent.parent.getLinhaNumerada`/`getBrightnessColor` (cópia ISOLADA do SFP no topo): funciona no Chrome; no Firefox (xray) não foi verificado.

---

### 1. Resumo por grupo de funcionalidade

#### 1.1 `sei-pro-all.js` (1.005 linhas, 50 funções; ~981 linhas em funções)

| Grupo (página de ajuda; opção) | Funções / linhas | Destino | Pacote | Requisições ao SEI | Riscos |
|---|---|---|---|---|---|
| **Boot e infra** (`DEBUGPAGE` em parte) | 8 / 114 (`initSeiProAll`, `initSeiProAllAposFunctions`, `initSetMomentPtBr`, `initCheckLoadJqueryUI`, `initQRCodeLib`, `appendVersionSEIPro`, `repairLnkControleProcesso`, `checkBlankPageSEI`) | INFRA (carga de libs no mundo da página); REMOCAO (captura de console/onerror + `appendDebugReport`); MORTA (`checkBlankPageSEI`, sem chamador) | carregador TS / `sei-comum` | nenhuma (só recursos da extensão) | Se o arquivo sumir, as telas sem `init.js` perdem jmespath/moment/chosen/jQuery UI no mundo da página: a cópia do SFP da página passa a ler toda opção como desligada (`verifyConfigValue` sem jmespath = false) e os diálogos jQuery UI quebram. Mover essas cargas para o `init_all.js` (testando no mundo da página) ou eliminar os consumidores antes. |
| **Ordenar e filtrar tabelas + Shift + Baixar/Copiar** (`ORDENARTABELA`, `BARRAACOES` "Marcar vários com o Shift"; `ordernartabela`, padrão ligado) | 4 / 192 (`initTableSorter`, `setTableSorter` 148, `filterIfraTable`, `initRangerSelectShift`) + SFP `corrigeTableSEI`, `filterTextExtractDate`, `extractTooltip`, `downloadTablePro`, `copyTablePro`, `checkboxRangerSelectShift` | PORTAR | novo `tabelas-sei` | nenhuma | Depende do plugin jQuery tablesorter (widgets saveSort/filter gravam no localStorage): precisa de substituto TS. `checkboxRangerSelectShift` faz `$chkboxes.unbind()` em TODAS as caixas da página (tira handlers jQuery do próprio SEI) e alterna em vez de marcar. `console.log` esquecidos. |
| **Ferramentas da tela de Pesquisa** (`PESQUISA`; sem opção) | 12 / 238 (Baixar Lista/Copiar/Baixar Documentos, visualização rápida, rolagem até o resultado) + SFP `openSEINrPro`, `getIDProtocoloSEI`, `openDialogDoc`, `openDialogAnexo` | PORTAR | novo `pesquisa-tela` (pode reaproveitar o leitor de `sei-nucleo/src/dominio/pesquisa.ts`, que já declara substituir `getTablePesquisaDownload`, só para o agente) | Por clique: visualização rápida de documento = 4 (POST pesquisa rápida + GET `procedimento_trabalhar` + GET árvore + iframe da visualização); de anexo = 1. **Baixar Documentos** = 4 por documento interno (a cada 2 s, via iframe oculto `#frmCheckerProcessoPro`) + 1 por anexo. Baixar Lista/Copiar = 0. | **Link montado à mão** em `getTablePesquisaDownload` (coluna do processo) e em `openDialogDoc` (`url_host+'?acao=procedimento_trabalhar&id_procedimento=…'`, sem `infra_hash`: quebra no SEI 5). Texto do SEI concatenado em HTML sem escape. O `href` de `documento_visualizar` já está na linha do resultado: a visualização rápida cabe em 1 requisição, sem link à mão. Destaque da linha (`markQuickViewSearch`) não casa no SEI 4/5. |
| **Rolagem infinita na pesquisa** (`ROLAGEMINFINITA`; `rolageminfinita`, padrão desligado) | 4 / 82 | PORTAR (com redesenho) | `pesquisa-tela` | 1 POST por página (10 resultados), disparado pela rolagem perto do fim, só se houver "Próxima"; +1 POST de "reset" (`hdnInicio=0`) se uma página voltar vazia. Ver 1.4(a). | Envia o formulário com `removeAcentos` em todos os campos: a busca repetida difere da do usuário. Handler de scroll sem limitação de frequência (a trava é a lista `pagesInfiniteSearch`). |
| **Remover paginação das listas** (exceto o Controle, que é do `grade-controle`) (`REMOVEPAGINACAO`; `removepaginacao`, padrão desligado) | 1 / 44 (`initRemovePaginacaoAll`) + SFP `getTablePaginacao` (58) | PORTAR (com redesenho) | `tabelas-sei` | **Automática ao abrir** 15 listas (Acompanhamento Especial, Sobrestados, Blocos, Modelos, Textos Padrão, Contatos, Marcadores, Unidades, Assinantes, Grupos, Hipóteses Legais, Usuários, relatórios): N+1 POSTs encadeados para N páginas (N+2 se a lista abriu numa página do meio). Ver 1.4(a). | Conflita com a premissa. Não respeita `disablequery`. Depende de a página além da última voltar vazia (se o SEI devolvesse a última de novo, seria laço). `getTablePaginacao` também serve a `initTablePaginacaoHistorico` (SFP). |
| **Itens no menu lateral + ordenar menu** (`LINKPERMANENTE`, `HISTORICOPROC`, `FERRAMENTASPDF`, `PROCESSOSEMLOTE`, `ORDERNARMENU`; `historicoproc`, `ferramentaspdf`, `proclote`, `ordenarmenu`) | 4 / 34 (+ var `iconesMenuPro`) + SFP `initMenuSEISortable`/`menuSEISortable` | PORTAR (itens); ações COBERTAS (`link-permanente`, `historico`, `processos-lote`; marcas `data-seipro-link-permanente`, `-historico`, `-processos-lote`) | `menu-suspenso` (menu e ordenação) ou cada pacote insere o próprio item | nenhuma | Ordenar usa jQuery UI `sortable`. EA já tem as pastilhas desses ids (`estilo-avancado/src/icones/mapa.ts:108-111`). |
| **Cores personalizadas em marcadores** (`CORESMARCADORES`; `coresmarcadores`, padrão ligado) | 3 / 56 + SFP `replaceColorsIcons`, `extractHexColor` | PORTAR | novo pequeno (`marcadores-cor`) ou `tabelas-sei` | nenhuma | `replaceColorsIcons` também é usado pela árvore e pela capa legada: portar como ajudante em `sei-comum`. |
| **Caixas de seleção inteligentes + troca de unidade** (`SUBSTITUIRSELECAO`; `substituiselecao`, `trocaunidade`, ambas desligadas) | 2 / 46 (`initReplaceSelectAll`, `initCaixaSelecaoUnidadesSEI`) + SFP `getUnidadesPermissaoSEI`, `setSelectUnidadePro`, `changeUnidadeSEI`, `chosenReparePosition` | PORTAR | novo `caixas-selecao` (junto com a parte da visualização, 1.2) | Troca de unidade: 1 GET automático por sessão (lista de unidades, guardada no sessionStorage; respeita `disablequery`); 2 por troca (GET + POST), por escolha do usuário. Link vem do `onclick` de `#lnkInfraUnidade` (não montado). | Chosen é plugin jQuery; `sei-comum/src/ui/combobox.ts` pode ser a base. |
| **URL amigável: abrir pelo endereço** (`URLAMIGAVEL`; a leitura independe da opção `urlamigavel`) | 2 / 40 | PORTAR | `processo` (já tem o título da aba) ou novo | Automática só quando a URL tem `#…` com `/` ou `@`: 1 POST na pesquisa rápida (form da própria página) e redireciona para a `responseURL`. | Dá para fazer com 0 requisição extra: submeter o `#frmProtocoloPesquisaRapida` (`sei-comum/src/pagina/abrir.ts` já faz isso). A escrita da URL (`updateUrlPage`, SFP) lê `dadosProcessoPro`: fora deste inventário. |
| **Estilo antigo e barra do sistema** (`ESTILOAVANCADO`) | 4 / 55 (`initSlimPro`, `initStyleBoxSlimPro`, `initInfraImg`, `checkPageParent`) | `initSlimPro`: PORTAR para o EA (é a entrada do EA). `initStyleBoxSlimPro`: parte MORTA, parte viva (`initToolbarOnTop`). `initInfraImg`: MORTA com EA. `checkPageParent`: MORTA com EA (dúvida) | `estilo-avancado` (+ `grade-controle` para a barra fixa) | nenhuma | Ver 0.4 e 0.5: fora-do-escopo diz "tem TS", mas o EA depende deste HTML. |
| **"Configuração por órgão/entidade"** | 3 / 31 (`loadScriptEntidade`, `appendIconEntidade`, `initGetConfigHost`) | MORTA | — | nenhuma | Ver 1.4(b). |
| **Exclusão de processo do bloco** (cache do histórico legado) | 1 / 16 (`setOnClickExcluirProcBloco`) | MORTA com a capa TS; senão vai com a cadeia do iframe oculto | — | nenhuma (só sessionStorage) | Zera `historico_completo` no cache `dadosSessionProcessoPro` para a capa legada recoletar; com `data-seipro-processo-capa` o consumidor (`setCapaProcesso`) cede. |
| **Valores padrão ao iniciar processo (SEI 3)** (`VALDEFAULT`; `newdocdefault`, `newdocnivel`, `newdocsigilo`, `newproc_selfunidade`) | 1 / 13 (`initNewProcDefault`) + SFP `setNewProcDefault` (56) | PORTAR | junto dos valores padrão de documento (árvore, fora deste inventário) | `newproc_selfunidade` (**padrão ligado**): 1 POST automático em `contato_auto_completar` ao abrir "Iniciar Processo" (link tirado do `<script>` da página, não montado). | Só é chamado no SEI 3 (`!isNewSEI`): no SEI 4/5 ninguém chama `setNewProcDefault` (conferir se a opção funciona lá). Variável livre `ifrVisualizacao` no ramo da urgência (bug latente). |
| **Opções do SEI Pro na tela "Configurações" do SEI** (sem página) | 1 / 20 (`initConfigSEIPro`) | PORTAR | `opcoes-pagina` (carregador) | nenhuma (iframe de `html/options.html`, recurso da extensão) | — |

#### 1.2 Barra de ações da visualização (`sei-pro-visualizacao.js` 71, `sei-pro-visualizacao-chosen.js` 111, `init_visualizacao.js` 141, `init_visualizacao_html.js` 126) e o que o despachante chama no SFP

| Grupo (página; opção) | Funções (arquivo) | Destino | Pacote | Requisições | Riscos |
|---|---|---|---|---|---|
| **Despachante e carregadores** | `initSeiProVisualizacao` (despachante, 67 l.), carga de jmespath no quadro; `init_visualizacao.js` (8 funções + topo, injeta o SFP inteiro e `sei-pro-visualizacao.js` no quadro a cada navegação da barra); `init_visualizacao_html.js` (paridade `sproCedeAoModulo`/`sproGetScript`/…); SFP `waitLoadPro`, `reagendarIconeBarraPro` | INFRA → some quando cada pacote TS puser o próprio botão | ajudante novo em `sei-comum` (generalizar `vigiarBarra` do `termo-abertura`) | nenhuma | O SFP injetado no quadro parece servir só como despachante de `data-spro-click` (`installActionsPro`), que o `htmlPro` do topo já instala no documento-alvo (SFP:1107): provável redundância de ~14 mil linhas por clique na árvore. |
| **Ícones de pacotes TS já existentes** (Ações em lote, Documentos em lote, Comparador, Ferramentas de PDF, Agente de IA, Estúdio de Fluxo, Histórico de visitados) (`ACOESEMLOTE`, `DOCUMENTOSEMLOTE`, `COMPARARDOCUMENTOS`, `FERRAMENTASPDF`, `AGENTEIA`, `FLUXOS`, `HISTORICOPROC`; `acoesemlote`, `documentosemlote`, `comparardocumentos`, `ferramentaspdf`, `ferramentasia`*, `estudiofluxo`*, `historicoproc`) | 14 funções SFP (`insertIcon*`/`appendIcon*`) + pontes `initDocLoteModalSelecaoDoc`, `initBoxAIActions`, `abrirAgenteIAPro`, `iconeHistoricoBarraPro` | PORTAR o botão para o próprio pacote; a ação já é COBERTA (`data-seipro-acoes-lote`, `-documentos-lote`, `-comparador`, `-historico`; agente por `postMessage`) | `acoes-lote`, `documentos-lote`, `comparador-documentos`, `ferramentas-pdf`, `agente-ia` (agente e estúdio), `historico` | nenhuma ao pôr o ícone. Ações em lote e Documentos em lote só aparecem sem `disablequery` (`checkHostLimit`). | *`restrictConfigValue`: nas marcas ANTAQ/ANTT só para unidades beta. O `modulo-sei` esconde `#iconAIActions` sem IA configurada (`modulo-sei/src/shim/instalar.ts:296`): o TS precisa manter a regra. |
| **Hashcode** (`HASHCODE`; sem opção) | SFP `insertIconIntegrity`, `appendIconIntegrity`, `getChecksumPro`, `openChecksumPro`, `sendChecksumPro` | PORTAR | novo `barra-documento` | Por clique: 1 GET do anexo (link de download da própria página) para calcular o hash. | — |
| **Certidão de documento com sigilo** (`CERTIDAOSIGILO`; `certidaosigilo`, `certidaosigilo_nomedoc`) | SFP `insertIconDocCertidao`, `appendIconDocCertidao`, `getDocCertidao` (156 l.) | PORTAR | `barra-documento` (a tarja ao abrir já é do editor TS) | Por clique: ≥4 (GET "Incluir Documento" da árvore + POST lista completa de tipos + GET formulário do tipo + POST criação) + recarga da árvore. Links vêm da árvore (`arrayLinksArvore`). | É uma "criação de documento por requisições": o `sei-nucleo` (`dominio/documento.ts`, `escrita.ts`) deve ter a operação equivalente. |
| **Campos dinâmicos do formulário** (sem página própria; relaciona-se a `DADOSPROCESSO`, campos personalizados) | SFP `insertIconDynamicField`, `appendIconDynamicField`, `openCamposDinamicosForm`, `extractDataFormulario`, `updateDadosProcesso` | PORTAR | `barra-documento` + operação "alterar processo" do `sei-nucleo` | Por clique (Adicionar): carrega o formulário de alteração do processo no **iframe oculto** e clica Salvar (GET + POST). **Lê `dadosProcessoPro`** (`propProcesso.txaObservacoes`, `propProcesso.action`). | Botão não documentado. Grava os campos nas Observações da unidade. |
| **Vídeo e imagem no visualizador** (`PLAYVIDEO`; imagem sem página) | SFP `initDocVideoPro`, `checkDocVideoPro`, `loadDocVideoPro`; `initDocImagemPro`, `checkDocImagemPro`, `zoomImagemPro` | PORTAR | `barra-documento` (ou `visualizacao`) | Vídeo: automática ao abrir documento de vídeo (o `<video>` baixa o anexo pelo link da página). Imagem: nenhuma. | `onclick` inline `parent.parent.zoomImagemPro(this)` posto em conteúdo do SEI. |
| **Abrir em nova aba / Baixar HTML / DOCX / Google Docs** (`BAIXARDOCUMENTO`; `exportargoogledocs`) | SFP `insertIconNewTab`, `nivelAcessoDocExportacaoPro`, `downloadDocumentVisualizacao`, `downloadDocxVisualizacao`, `exportarGoogleDocsVisualizacao`, `preCarregarExportacaoDocPro` | PORTAR | `exportar-documento` (já TS: gera `js/lib/sei-pro-exportar-doc.js`) | nenhuma ao SEI (lê o documento já carregado; "nova aba" usa o link do SEI de `arrayLinksArvoreAll`, só prefixado com o caminho). | Roda uma vez por carga, sem vigia. |
| **Unidades do `@` como destino do Enviar** (`ESCRITAINTERATIVA`, "Bônus") | SFP `insertActionInteressadosSend`, `setInteressadosSend` (+ consumo em `checkPageVisualizacao`, SFP ~4003) | PORTAR | `processo` (Enviar) ou `editor` (escrita interativa) | nenhuma | Sobrescreve o `onclick` do ícone Enviar do SEI com atributo inline. |
| **"Incluir Documento" na barra do documento (SEI 3)** (sem página/opção) | SFP `insertIconNewDoc`, `appendIconNewDoc` | PORTAR (baixa prioridade) | `barra-documento` | nenhuma (link da árvore, `linksArvore`) | Só SEI 3. |
| **Dicas nos botões da barra** (sem página/opção; roda quando não há `seiSlim`, isto é, sempre) | SFP `insertTooltipOnButtons`, `appendTooltipOnButtons` | COBERTA em parte pelo EA (`estilo-avancado/src/pagina/dicas.ts` inclui `#divArvoreAcoes`, com o tema ligado); sem tema: PORTAR ou abandonar | `estilo-avancado` | nenhuma | `onmouseover` inline com o `title` do SEI concatenado (apóstrofo no título quebra o handler). Tem o remendo do `seiCrc32` do SEI 5. |
| **Caixas de seleção nos formulários da visualização** (`SUBSTITUIRSELECAO`; `substituiselecao`) | `sei-pro-visualizacao-chosen.js` (6 funções + topo) + SFP `replaceSelectAllVisualizacao`, `aplicarChosenNoIframePro`, `initChosenVisualizacaoPro`, `insertActionHipoteseLegal`, `larguraChosenPro`, `setReplaceSelectAllVisualizacao` (sem chamador) | PORTAR | `caixas-selecao` | nenhuma | Injeta chosen + este arquivo em todo iframe de visualização mesmo com a opção desligada; `repareChosenIntimacaoEletronica` aplica o chosen em `#selTipoIntimacao` SEM checar a opção (bug). `setReplaceSelectOnVisualizacao` chama `setInfraImg` (CSS do estilo antigo) sem condição. |
| **Parágrafos numerados no visualizador** (`PARAGRAFOSNUMERADOS`; `linhanumerada`, desligada) | `init_visualizacao_html.js` `initLinhaNumerada` + SFP `getLinhaNumerada` | PORTAR | `barra-documento` (ou `visualizacao`) | nenhuma | O CSS `.linhaNumerada` está em `dist/css/sei-slim.css` (estilo antigo): conferir se ainda carrega com o EA. |
| **Estilo antigo no quadro e no documento** | `init_visualizacao.js` `loadStyleDesign`, `initNewIcons`; `init_visualizacao_html.js` `loadStyleDesign`, `initRepareBgTableColor`, `repareBgTableColor`, `setBgTableColor`; SFP `insertNewIcons`, `appendNewIcons`, `appendStyleNewIcons`, `replaceNewIcons` | MORTA com EA (`seiSlim` removido); o modo noturno do corpo do documento é COBERTO pelo remapeamento do EA em `documento_visualizar` | — | nenhuma | `initNewIcons` já não é chamado (linha comentada). |
| **Prescrições e Atividades no despachante** | ramos `setTipoPrescricaoProcesso`/`checkTipoPrescricaoProcesso`/`appendIconCtrPrescricao` e `insertIconAtividade` | REMOCAO | — | `checkTipoPrescricaoProcesso` lê `dadosProcessoPro.propProcesso` | — |
| **Capa do processo** | ramo `setCapaProcesso` | COBERTA (`processo`, `data-seipro-processo-capa`; está em fora-do-escopo) | — | (legado lê `dadosProcessoPro`) | — |

#### 1.3 `init_all.js` (208 linhas, 14 funções + topo): o que carrega e o que deixaria de ser carregado

**Pelo manifest (content script, mundo isolado, quadro de topo):** jQuery 3.7.1, jQuery UI, jmespath, purify, pdfjs + worker, moment (+ weekday-calc, duration-format), frappe-gantt, jkanban, tagsinput, chosen, chosenImage, cópia isolada do SFP, `init_all.js`; CSS `sei-pro.css`, Font Awesome Pro e Free, frappe-gantt, jkanban, chosen, jquery-ui.

**Pelo próprio `init_all.js` (se não cede ao módulo):**
- No topo do arquivo: injeta o SFP no mundo da página (fora do editor, uma vez por documento, trava `sfpPedidoPaginaPro`).
- `loadScriptProAll` (1 s depois na marca `SPro`, já na hora nas outras): `getPathExtensionPro` (grava `URL_SPRO`, `NAMESPACE_SPRO`, versão e ícones em `sessionStorage.new_extension`, lido por `_P()`/`getNameSpaceSessionPro`), `divDialogsPro` (contêineres `.divBoxPro` dos diálogos legados), `loadFilesUI` (CSS do jQuery UI; o JS não chega à página, ver 0.6), `loadFontIcons` (Font Awesome Pro), e no mundo da página: purify, tablesorter, chosenImage, favico e **`sei-pro-all.js`**. As guardas de jmespath, moment e chosen nunca disparam (mundo isolado).
- `loadStyleDesign`: classes do estilo antigo (morta com EA).

**Se o `sei-pro-all.js` sumir (sem mover nada):**
- Somem os grupos de 1.1 (ordenar/filtrar tabelas, Shift, ferramentas da pesquisa, rolagem infinita, remover paginação das listas, itens do menu e ordenação, cores de marcadores, caixas inteligentes e troca de unidade, abrir por URL amigável, interruptor/paleta do EA na barra, barra de comandos fixa, valores padrão do processo no SEI 3, opções na tela Configurações, versão no título do logo).
- Nas telas que só têm o `init_all.js`: o mundo da página deixa de receber jmespath, moment, chosen e jQuery UI (purify, tablesorter, favico e chosenImage continuam vindo do `init_all.js`). A cópia do SFP da página passa a ler todas as opções como desligadas e qualquer `.dialog()` legado quebra.
- `tablesorter` e `favico` continuariam sendo injetados sem consumidor nessas telas (o favico é do contador no ícone, que mora no SFP/controle).
- Nada mais referencia globais do `sei-pro-all.js` fora dele, exceto `frmPesquisaProtocolo` (redeclarado em `init_agente.js`, `init_processo_arvore.js`, `sei-pro.js` e SFP) e `logMessages`/`debugScreen` (só o relatório de bug do Atividades). `filterIfraTable` aparece no SFP e no `init_estilo.js` só como classe CSS.

#### 1.4 Respostas às perguntas

**(a) Remover paginação e rolagem infinita: quantas requisições e quando; conflito com a premissa?**

| | Rolagem infinita (`getTableInfiniteSearch`) | Remover paginação das listas (`initRemovePaginacaoAll` → SFP `getTablePaginacao`) |
|---|---|---|
| Gatilho | Rolar até 120 px do fim da lista na Pesquisa, se houver "Próxima" | Automático, 1 s depois de abrir uma das 15 listas, se houver `.infraAreaPaginacao a` |
| Requisições | 1 POST (`action` do formulário, `hdnInicio` = página×10) por página nova; +1 POST de "reset" (`hdnInicio=0`) só se uma página voltar sem tabela | POSTs encadeados, um por página (`hdnInfraPaginaAtual` = 1, 2, …) até uma voltar vazia, + 1 POST de "reset" (`hdnInfraPaginaAtual=0`, para o SEI não reabrir a lista na última página da sessão). N páginas = N+1 POSTs (N+2 se a lista abriu numa página do meio, porque recomeça da 0). Há link "cancelar" (`window.tablepaginacao_cancel`). |
| `disablequery` | não verifica | não verifica |
| Conflito | **Fraco.** É 1 para 1 com o clique em "Próxima" que o usuário faria, mas disparado por rolagem (gesto implícito), e as páginas se acumulam. Para ficar dentro da premissa: trocar por um botão "Carregar mais resultados" (clique explícito) ou manter como opção desligada por padrão, e respeitar `disablequery`. | **Forte.** Requisições automáticas, sem clique, proporcionais ao tamanho da lista, a cada visita. Para ficar dentro da premissa: só por clique ("Carregar todas as páginas"), com limite e respeitando `disablequery`; ou descontinuar. |

**(b) `initGetConfigHost`/`loadScriptEntidade`: configuração por órgão/entidade?** Não mais. `appendIconEntidade` não tem chamador, então `initGetConfigHost` nunca roda; `loadScriptEntidade` tem o corpo inteiro comentado (era um pedido de chave do Atividades para `.antaq.gov.br`). O que resta de "configuração por órgão" é a lista fixa `CONFIG_HOSTS_PRO = { matches: ['.sp.gov.br', '.antt.gov.br'] }` (SFP:1298; cópia em `init_db.js`; antes era `config_hosts.json`). Ela é usada por `checkHostLimit` (SFP:7328): na marca "SEI Pro", nesses domínios, as consultas adicionais ficam DESLIGADAS a não ser que o usuário grave `disablequery=false` (`checkConfigValue` trata opção ausente como ligada). Também é usada por `sei-pro-icons.js` (ícone da entidade no login, via `init_db.js`), `sei-pro.js` (`initSeiPro`) e o Atividades. As três funções do `sei-pro-all.js` são MORTAS; `getConfigHost`/`setConfigHost`/`checkHostLimit` são INFRA.

**(c) O que o `init_all.js` carrega:** ver 1.3.

---

### 2. Tabela função a função

Colunas de requisição: "—" = nenhuma requisição ao SEI. "dPP" = lê `dadosProcessoPro`. "iframe" = usa o iframe oculto `#frmCheckerProcessoPro`.

#### 2.1 `dist/js/sei-pro-all.js`

| arquivo | nome | linha | destino | grupo | requisições / iframe | observação |
|---|---|---|---|---|---|---|
| sei-pro-all.js | (globais: `loadSEIProAll`, `logBackup`, `logMessages`, `pagesInfiniteSearch`, `frmPesquisaProtocolo`, `iconesMenuPro`) | 1-5, 135 | INFRA / REMOCAO (`logBackup`, `logMessages`) | boot | — | `frmPesquisaProtocolo` aceita `#seiSearch` (pesquisa de módulo). |
| sei-pro-all.js | getTableInfiniteSearch | 7 | PORTAR `pesquisa-tela` | rolagem infinita (`rolageminfinita`, ROLAGEMINFINITA) | 1 POST por página, ao rolar; +1 POST reset se vazia | `removeAcentos` nos campos; move as tabelas da resposta; chama `startQuickViewSearch`. |
| sei-pro-all.js | getInfiniteSearch | 53 | PORTAR `pesquisa-tela` | rolagem infinita | — | Página atual lida do texto do paginador + '0'. |
| sei-pro-all.js | startPagesInfiniteSearch | 59 | PORTAR `pesquisa-tela` | rolagem infinita | — | Scroll sem limitação; mede `#divInfraAreaTelaD` no SEI 4/5. |
| sei-pro-all.js | repairLnkControleProcesso | 71 | PORTAR `menu-suspenso` ou MORTA (dúvida) | menu/cabeçalho (sem opção/página) | — | Troca `onclick` por `href` em `#lnkControleProcessos` (abrir em nova aba); URL vem do próprio onclick. |
| sei-pro-all.js | initRangerSelectShift | 78 | PORTAR `tabelas-sei` | Shift (BARRAACOES) | — | Fora da Pesquisa. `checkboxRangerSelectShift` (SFP) desliga handlers jQuery de todas as caixas. A grade TS já tem o seu. |
| sei-pro-all.js | initSetMomentPtBr | 91 | INFRA | boot | — | Locale pt-BR do moment; vai com `sei-comum/datas`. |
| sei-pro-all.js | initTableSorter | 105 | PORTAR `tabelas-sei` | ordenar tabelas (`ordernartabela`, ORDENARTABELA) | — | Espera moment/jmespath/tablesorter; fora da Pesquisa. |
| sei-pro-all.js | initInsertNewLinksMenu | 122 | PORTAR `menu-suspenso` | menu lateral | — | Espera checkConfigValue/jmespath. |
| sei-pro-all.js | iconeMenuPro | 141 | PORTAR `menu-suspenso` | menu lateral | — | SVG 24×24 (MDI) só no SEI 4/5. |
| sei-pro-all.js | insertNewLinksMenu | 147 | PORTAR (itens); ações COBERTAS | menu lateral (`historicoproc`, `ferramentaspdf`, `proclote`, `ordenarmenu`; LINKPERMANENTE, HISTORICOPROC, FERRAMENTASPDF, PROCESSOSEMLOTE, ORDERNARMENU) | — | "Pesquisar Link Permanente" sempre; chama `initMenuSEISortable` (jQuery UI). Trava por `#pesquisaLinkPermanentePro` por causa do item do agente. |
| sei-pro-all.js | abrirProcessosLotePro | 162 | COBERTA `processos-lote` (`data-seipro-processos-lote`) | menu lateral | — | Ponte por evento; sai com o item do menu. |
| sei-pro-all.js | setTableSorter | 166 | PORTAR `tabelas-sei` | ordenar/filtrar + Baixar/Copiar | — | 148 linhas; tablesorter com saveSort/filter no localStorage; `console.log` em `textExtraction` (coluna 2) e "removeLastTD"; ids aleatórios em tabelas sem id. |
| sei-pro-all.js | getTablePesquisaDownload | 314 | PORTAR `pesquisa-tela` | pesquisa (PESQUISA) | — | **Link à mão** `url_host+'?acao=procedimento_trabalhar&id_procedimento=…'`; texto do SEI em HTML sem escape; `sei-nucleo/dominio/pesquisa.ts` declara substituí-la (só no agente). |
| sei-pro-all.js | copyTablePesquisa | 392 | PORTAR `pesquisa-tela` | pesquisa | — | Copia HTML (SFP `copyToClipboardHTML`). |
| sei-pro-all.js | downloadTablePesquisa | 403 | PORTAR `pesquisa-tela` | pesquisa | — | CSV (`downloadTableCSV`); `sei-comum/csv.ts` serve. |
| sei-pro-all.js | setTablePesquisaDownload | 415 | PORTAR `pesquisa-tela` | pesquisa | — | Três botões; pede moment de novo. |
| sei-pro-all.js | initTablePesquisaDownload | 436 | PORTAR `pesquisa-tela` | pesquisa | — | Flag "A" do automático é falso positivo ("projeto" em comentário). |
| sei-pro-all.js | initScrollToElement | 453 | PORTAR `pesquisa-tela` | pesquisa (só SEI 3) | — | Rola até o resultado. |
| sei-pro-all.js | setOnClickExcluirProcBloco | 464 | MORTA com capa TS / sai com a cadeia do iframe oculto | blocos (cache do histórico legado) | — (sessionStorage `dadosSessionProcessoPro`) | Só serve à capa legada (`getBlocoProcessoHistorico`). |
| sei-pro-all.js | loadScriptEntidade | 480 | MORTA | "entidade" | — | Corpo comentado (chave do Atividades/ANTAQ). |
| sei-pro-all.js | appendIconEntidade | 491 | MORTA | "entidade" | — | Sem chamador. |
| sei-pro-all.js | initGetConfigHost | 496 | MORTA | "entidade" | — | Só chamada por `appendIconEntidade`; esperava `urlServerAtiv` (Atividades). |
| sei-pro-all.js | initReplaceSelectAll | 511 | PORTAR `caixas-selecao` | caixas inteligentes (`substituiselecao`, SUBSTITUIRSELECAO) | — | Chosen em todo `<select>` visível do topo (exceto alguns ids); pede o chosen à página. |
| sei-pro-all.js | appendVersionSEIPro | 543 | PORTAR (`sei-comum`/EA) | boot | — | Versão no `title` do logo do SEI. |
| sei-pro-all.js | filterIfraTable | 549 | PORTAR `tabelas-sei` | filtro de tabela | — | Alterna a linha de filtros. |
| sei-pro-all.js | initRemovePaginacaoAll | 563 | PORTAR (redesenho) `tabelas-sei` | remover paginação (`removepaginacao`, REMOVEPAGINACAO) | **automática**: N+1 POSTs por lista (via SFP `getTablePaginacao`) | 15 telas; não respeita `disablequery`; caixas das linhas trazidas ficam desabilitadas. |
| sei-pro-all.js | initPagesInfiniteSearch | 607 | PORTAR `pesquisa-tela` | rolagem infinita | — | Espera jmespath do mundo da página. |
| sei-pro-all.js | initQuickViewSearch | 625 | PORTAR `pesquisa-tela` | visualização rápida (PESQUISA) | — | — |
| sei-pro-all.js | markQuickViewSearch | 638 | PORTAR `pesquisa-tela` | visualização rápida | — | Seletor `#conteudo .resultado tr` não existe no SEI 4/5 (`table.pesquisaResultado`): destaque não funciona lá. |
| sei-pro-all.js | abrirVisualizacaoRapidaPro | 644 | PORTAR `pesquisa-tela` | visualização rápida | por clique: 4 (POST pesquisa rápida, GET trabalhar **à mão**, GET árvore, iframe) | Dá para usar o `href` `documento_visualizar` da linha: 1 requisição. |
| sei-pro-all.js | abrirAnexoRapidoPro | 648 | PORTAR `pesquisa-tela` | visualização rápida | por clique: 1 (iframe com o link do anexo da linha) | — |
| sei-pro-all.js | startQuickViewSearch | 652 | PORTAR `pesquisa-tela` | visualização rápida | — | `href`/texto do SEI concatenados em atributo (o DOMPurify do `htmlPro` mitiga). |
| sei-pro-all.js | downloadAllDocsSearch | 666 | PORTAR (redesenho) `pesquisa-tela` | Baixar Documentos (PESQUISA) | por clique: 4 por documento interno (POST pesquisa rápida + GET trabalhar **à mão** + GET árvore + **iframe oculto** com a visualização), 1 por anexo, a cada 2 s | Volume proporcional à lista (pior com rolagem infinita); `console.log`. |
| sei-pro-all.js | initObserveUrlPage | 714 | PORTAR `processo` | URL amigável (URLAMIGAVEL) | — | — |
| sei-pro-all.js | observeUrlPage | 725 | PORTAR `processo` | URL amigável | automática com `#…/` ou `#…@`: 1 POST pesquisa rápida + redireciona | Independe da opção; trocar por submit do form (`sei-comum/pagina/abrir.ts`). |
| sei-pro-all.js | initSlimPro | 754 | PORTAR `estilo-avancado` (F, mas o EA depende dele) | estilo / barra do sistema (ESTILOAVANCADO) | — | Interruptor e paleta disparam eventos do EA; ícone do modo noturno chama `setDarkModePro` (estilo antigo); cria o contêiner usado por `appendDebugReport`. Handlers inline (`onchange`, `onclick`, `onmouseover`). |
| sei-pro-all.js | initStyleBoxSlimPro | 774 | parte MORTA (`seiSlim_openBox`, `colorSlimPro`); parte PORTAR (`initToolbarOnTop`, barra fixa) | estilo / barra de comandos | — | F em fora-do-escopo, mas `initToolbarOnTop` roda sempre. |
| sei-pro-all.js | initMarcadorUserColor | 791 | PORTAR `marcadores-cor` | cores de marcadores (`coresmarcadores`, CORESMARCADORES) | — | — |
| sei-pro-all.js | setMarcadorUserColor | 805 | PORTAR `marcadores-cor` | cores de marcadores | — | Cadastro, gerenciar, controle, lista; `replaceColorsIcons` (SFP). |
| sei-pro-all.js | changeMarcadorUserColor | 840 | PORTAR `marcadores-cor` | cores de marcadores | — | Grava `#rrggbb` no nome do marcador. |
| sei-pro-all.js | checkBlankPageSEI | 847 | MORTA | boot | — | Sem chamador (chamada comentada). |
| sei-pro-all.js | initCheckLoadJqueryUI | 858 | INFRA | boot | — | Única fonte do jQuery UI no mundo da página nas telas sem `init.js`. |
| sei-pro-all.js | checkPageParent | 863 | MORTA com EA (dúvida) | estilo | — | Classe `seiSlim_view` e largura fixa no "Iniciar Processo" (SEI 3). |
| sei-pro-all.js | initInfraImg | 870 | MORTA com EA | estilo | — | Só com `seiSlim`. |
| sei-pro-all.js | initQRCodeLib | 881 | INFRA | boot | — (recurso da extensão) | Carrega o plugin QR no topo do processo (QRCODE, fora deste inventário). |
| sei-pro-all.js | initNewProcDefault | 886 | PORTAR (valores padrão) | VALDEFAULT (SEI 3) | via `setNewProcDefault`: 1 POST automático (`newproc_selfunidade`) | Só chamado com `!isNewSEI`. |
| sei-pro-all.js | initConfigSEIPro | 899 | PORTAR `opcoes-pagina` | opções na tela Configurações do SEI | — | iframe `html/options.html` montado por DOM API. |
| sei-pro-all.js | initCaixaSelecaoUnidadesSEI | 919 | PORTAR `caixas-selecao` | troca de unidade (`trocaunidade`) | via `getUnidadesPermissaoSEI`: 1 GET por sessão (automático) | Respeita `disablequery`; fora do processo. |
| sei-pro-all.js | initSeiProAll | 933 | INFRA (cargas de libs e agenda) + REMOCAO (console/onerror → `appendDebugReport`) | boot | — | Ver 0.2 e 0.6. |
| sei-pro-all.js | initSeiProAllAposFunctions | 999 | INFRA | boot | — | Espera `checkHostLimit` e DOMPurify (corrida com o SFP). |

#### 2.2 `dist/js/init_all.js`

| arquivo | nome | linha | destino | grupo | requisições / iframe | observação |
|---|---|---|---|---|---|---|
| init_all.js | sproCedeAoModulo | 6 | INFRA | carregador | — | Igual em todos os pontos de entrada (`modulo-sei/tests/verificar-legados.ts`). |
| init_all.js | sproGetScript | 14 | INFRA | carregador | — | Idem. |
| init_all.js | compareVersionNumbers_initall | 29 | INFRA | carregador | — | Para `isSEI_5`. |
| init_all.js | (topo: `isNewSEI`, `isSEI_5`, `frmEditor`, injeção do SFP na página) | 30-45 | INFRA | carregador | — | Trava `sfpPedidoPaginaPro` contra a corrida com o `init.js`. |
| init_all.js | getUrlExtension | 47 | INFRA | carregador | — | — |
| init_all.js | getManifestExtension | 54 | INFRA | carregador | — | — |
| init_all.js | loadFontIcons | 61 | INFRA | carregador (Font Awesome Pro; não mexer) | — | — |
| init_all.js | loadStylePro | 111 | INFRA | carregador | — | — |
| init_all.js | loadFilesUI | 121 | INFRA | carregador | — | O JS do jQuery UI não chega à página (guarda no mundo isolado). |
| init_all.js | pathExtensionSEIPro | 125 | INFRA | carregador | — | — |
| init_all.js | getPathExtensionPro | 130 | INFRA | carregador | — | Grava `sessionStorage.new_extension`. |
| init_all.js | setSessionNameSpace | 140 | INFRA | carregador | — | — |
| init_all.js | _P | 143 | INFRA | carregador | — | Lido pelo SFP (`getNameSpaceSessionPro`). |
| init_all.js | loadStyleDesign | 146 | MORTA com EA | estilo antigo | — | Classes `seiSlim`/`dark-mode`. |
| init_all.js | divDialogsPro | 158 | INFRA | diálogos legados | — | `.divBoxPro` (`#alertaBoxPro`, `#dialogBoxPro`, `#iframeBoxPro`…). Fica enquanto houver diálogo jQuery UI. |
| init_all.js | loadScriptProAll | 170 | INFRA | carregador | — | Injeta purify, tablesorter, chosenImage, favico e `sei-pro-all.js` na página. |

#### 2.3 Visualização: `sei-pro-visualizacao.js`, `sei-pro-visualizacao-chosen.js`, `init_visualizacao.js`, `init_visualizacao_html.js`

| arquivo | nome | linha | destino | grupo | requisições / iframe | observação |
|---|---|---|---|---|---|---|
| sei-pro-visualizacao.js | (topo: `loadSEIProVisualizacao`, carga do jmespath no quadro) | 1-3 | INFRA | despachante | — | — |
| sei-pro-visualizacao.js | initSeiProVisualizacao | 5 | INFRA (some quando cada pacote puser o seu botão) | despachante | — | 22 ramos `parent.*`; condições estranhas (ex.: `typeof parent.initDocZipPro` habilita vídeo/imagem). Ramos REMOCAO: prescrição (26-28) e `insertIconAtividade` (59-64). |
| sei-pro-visualizacao-chosen.js | replaceSelectOnVisualizacao | 1 | PORTAR `caixas-selecao` | caixas na visualização | — | Pede o chosen ao quadro. |
| sei-pro-visualizacao-chosen.js | setReplaceSelectOnVisualizacao | 18 | PORTAR `caixas-selecao` | caixas na visualização | — | Chama `parent.setInfraImg` (estilo antigo) sem condição. |
| sei-pro-visualizacao-chosen.js | larguraChosenPro | 49 | PORTAR `caixas-selecao` | caixas | — | Duplicada no SFP (12884). |
| sei-pro-visualizacao-chosen.js | repareChosenIntimacaoEletronica | 55 | PORTAR `caixas-selecao` | caixas (módulo Intimação Eletrônica) | — | Roda no topo do arquivo sem checar `substituiselecao` (bug). |
| sei-pro-visualizacao-chosen.js | initForceChosenVisualizacao | 71 | MORTA | caixas | — | Chamada comentada. |
| sei-pro-visualizacao-chosen.js | initChosenIframeInternoPro | 97 | PORTAR `caixas-selecao` | caixas (iframe interno: Atribuir Processo etc.) | — | — |
| sei-pro-visualizacao-chosen.js | (topo: `setTimeout` 2 s) | 109 | PORTAR | caixas | — | — |
| init_visualizacao.js | sproCedeAoModulo | 6 | INFRA | carregador | — | Paridade. |
| init_visualizacao.js | sproGetScript | 14 | INFRA | carregador | — | Paridade. |
| init_visualizacao.js | getUrlExtension | 29 | INFRA | carregador | — | — |
| init_visualizacao.js | pathExtensionSEIPro | 36 | INFRA | carregador | — | — |
| init_visualizacao.js | loadFontIcons | 41 | INFRA | carregador | — | Font Awesome no quadro e, 500 ms depois, no iframe interno (ícones `fas` dos botões "nova aba"). |
| init_visualizacao.js | verifyConfigValue | 91 | INFRA | carregador | — | Cópia local; só usada no debug de `initNewIcons`. |
| init_visualizacao.js | initNewIcons | 103 | MORTA | estilo antigo | — | Chamada comentada. |
| init_visualizacao.js | loadStyleDesign | 114 | MORTA com EA | estilo antigo | — | — |
| init_visualizacao.js | (topo: injeta SFP e `sei-pro-visualizacao.js` no quadro) | 131-141 | INFRA | carregador | — | A guarda `typeof loadFunctionsPro` é do mundo isolado: o SFP inteiro é injetado a cada carga da barra. Provável redundância (ver 1.2). |
| init_visualizacao_html.js | sproCedeAoModulo | 6 | INFRA | carregador | — | Paridade. |
| init_visualizacao_html.js | sproGetScript | 14 | INFRA | carregador | — | Só paridade (sem uso aqui). |
| init_visualizacao_html.js | getUrlExtension | 29 | INFRA | carregador | — | Sem uso aqui. |
| init_visualizacao_html.js | pathExtensionSEIPro | 36 | INFRA | carregador | — | Sem uso aqui. |
| init_visualizacao_html.js | loadStyleDesign | 41 | MORTA com EA; COBERTA pelo remapeamento do EA em `documento_visualizar` | estilo antigo / modo noturno | — | CSS de modo noturno no corpo do documento. |
| init_visualizacao_html.js | verifyConfigValue | 74 | INFRA | carregador | — | — |
| init_visualizacao_html.js | initLinhaNumerada | 86 | PORTAR `barra-documento` | parágrafos numerados (`linhanumerada`, PARAGRAFOSNUMERADOS) | — | Chama a cópia ISOLADA do SFP no topo (`parent.parent`). |
| init_visualizacao_html.js | initRepareBgTableColor | 97 | MORTA com EA | modo noturno antigo | — | — |
| init_visualizacao_html.js | repareBgTableColor | 108 | MORTA com EA | modo noturno antigo | — | — |
| init_visualizacao_html.js | setBgTableColor | 113 | MORTA com EA | modo noturno antigo | — | — |

#### 2.4 Funções do `sei-functions-pro.js` chamadas pelo despachante e pelo `sei-pro-all.js` (um ou dois níveis)

| arquivo | nome | linha | destino | grupo | requisições / iframe | observação |
|---|---|---|---|---|---|---|
| SFP | reagendarIconeBarraPro | 12561 | INFRA | barra | — | Uma cadeia de reagendamento por ícone (1,5 s). |
| SFP | waitLoadPro | 5265 | INFRA | barra | — | Usado por muitos outros. |
| SFP | insertIconIntegrity / appendIconIntegrity | 12862 / 12872 | PORTAR `barra-documento` | Hashcode (HASHCODE) | — | Espera o link de download no iframe interno. |
| SFP | getChecksumPro / openChecksumPro / sendChecksumPro | 12264 / 12227 / 12247 | PORTAR `barra-documento` | Hashcode | por clique: 1 GET do anexo (link da página) | — |
| SFP | insertIconDynamicField / appendIconDynamicField | 12844 / 12848 | PORTAR `barra-documento` | campos dinâmicos do formulário | — | Só com o nó selecionado de formulário (`formulario1.gif`). |
| SFP | openCamposDinamicosForm | 2571 | PORTAR `barra-documento` | campos dinâmicos | dPP | Diálogo jQuery UI. |
| SFP | extractDataFormulario | 2450 | PORTAR `barra-documento` | campos dinâmicos | — | Lê o formulário do documento. |
| SFP | updateDadosProcesso | 2355 | PORTAR (operação do `sei-nucleo`) | campos dinâmicos / edição de dados | por clique: GET formulário de alteração + POST salvar, **iframe**, dPP (`propProcesso.action`) | Também usado pela edição legada de dados do processo. |
| SFP | initDocVideoPro / checkDocVideoPro / loadDocVideoPro | 4802 / 5186 / 5201 | PORTAR `barra-documento` | vídeo (PLAYVIDEO) | automática: o `<video>` carrega o anexo | — |
| SFP | initDocImagemPro / checkDocImagemPro / zoomImagemPro | 4477 / 4662 / 4682 | PORTAR `barra-documento` | zoom de imagem (sem página) | — | `onclick` inline em conteúdo do SEI. |
| SFP | insertIconNewDoc / appendIconNewDoc | 12818 / 12821 | PORTAR `barra-documento` (baixa prioridade) | "Incluir Documento" na barra do documento (SEI 3) | — | Link de `linksArvore` (do SEI). |
| SFP | insertTooltipOnButtons / appendTooltipOnButtons | 12786 / 12789 | COBERTA em parte (EA `dicas.ts`); resto PORTAR ou abandonar | dicas da barra | — | `onmouseover` inline com `title` concatenado; remendo `seiCrc32` do SEI 5. |
| SFP | insertIconDocCertidao / appendIconDocCertidao | 12754 / 12757 | PORTAR `barra-documento` | certidão de sigilo (`certidaosigilo`, CERTIDAOSIGILO) | — | Só em documento nativo assinado com "Incluir Documento" disponível. |
| SFP | getDocCertidao | 10433 | PORTAR `barra-documento` | certidão de sigilo | por clique: ≥4 (Incluir Documento, lista de tipos, formulário, criação) + recarga da árvore | Corrigido em 2e7b3e7c; links da árvore. |
| SFP | checkTipoPrescricaoProcesso | 12736 | REMOCAO | prescrições | dPP | — |
| SFP | appendIconCtrPrescricao | 12714 | REMOCAO | prescrições | — | — |
| SFP | insertIconBatchActions / appendIconBatchActions | 12565 / 12568 | PORTAR para `acoes-lote` (ação COBERTA, `data-seipro-acoes-lote`) | Ações em lote | — | Exige `!checkHostLimit()`. |
| SFP | insertIconBatchDocs / appendIconBatchDocs | 12670 / 12673 | PORTAR para `documentos-lote` | Documentos em lote | — | Exige `!checkHostLimit()`. |
| SFP | initDocLoteModalSelecaoDoc | 12683 | COBERTA `documentos-lote` (`data-seipro-documentos-lote`) | Documentos em lote | — | Ponte por evento. |
| SFP | insertIconCompareDocs / appendIconCompareDocs | 12657 / 12660 | PORTAR para `comparador-documentos` (ação COBERTA, `data-seipro-comparador`) | Comparador | — | — |
| SFP | insertIconFerramentasPdf / appendIconFerramentasPdf | 12600 / 12603 | PORTAR para `ferramentas-pdf` | Ferramentas de PDF | — | Link para `html/ferramentas-pdf.html`. |
| SFP | insertIconAIActions / appendIconAIActions / initBoxAIActions / abrirAgenteIAPro | 12578 / 12581 / 12597 / 12593 | PORTAR para `agente-ia` | Agente de IA (`ferramentasia`, restrito) | — | `postMessage` ao topo. |
| SFP | insertIconEstudioFluxo / appendIconEstudioFluxo | 12622 / 12625 | PORTAR para `agente-ia` (estúdio) | Estúdio de Fluxo (`estudiofluxo`, restrito; FLUXOS) | — | Link para `html/fluxos.html`. |
| SFP | insertIconHistoricoProcessos / appendIconHistoricoProcessos / iconeHistoricoBarraPro | 12643 / 12646 / 12638 | PORTAR para `historico` (ação COBERTA, `data-seipro-historico`) | Histórico de visitados | — | `iconeHistoricoBarraPro` também é usado por `sei-pro.js`. |
| SFP | insertNewIcons / appendNewIcons / appendStyleNewIcons / replaceNewIcons | 13322 / 13353 / 13327 / 13365 | MORTA com EA | estilo antigo | — | Só com `seiSlim`. |
| SFP | insertActionInteressadosSend / setInteressadosSend | 4816 / 2426 | PORTAR `processo` (ou `editor`) | `@` como destino do Enviar (ESCRITAINTERATIVA) | — | Consumo do resultado em `checkPageVisualizacao` (~4003). |
| SFP | insertIconNewTab | 4829 | PORTAR `exportar-documento` | nova aba / baixar (BAIXARDOCUMENTO; `exportargoogledocs`) | — | Link da árvore (`arrayLinksArvoreAll`), só prefixado. |
| SFP | nivelAcessoDocExportacaoPro / downloadDocumentVisualizacao / downloadDocxVisualizacao / exportarGoogleDocsVisualizacao / preCarregarExportacaoDocPro | 4871 / 4893 / 4967 / 5029 / 4939 | PORTAR `exportar-documento` | idem | — | Lê nível de acesso da árvore; DOCX já é TS. |
| SFP | setCapaProcesso | 10220 | COBERTA `processo` (`data-seipro-processo-capa`) | capa | dPP | Em fora-do-escopo. |
| SFP | replaceSelectAllVisualizacao / aplicarChosenNoIframePro / initChosenVisualizacaoPro | 12923 / 12913 / 12939 | PORTAR `caixas-selecao` | caixas na visualização | — | Injetam chosen mesmo com a opção desligada. |
| SFP | setReplaceSelectAllVisualizacao | 12890 | MORTA | caixas | — | Sem chamador. |
| SFP | insertActionHipoteseLegal | 12952 | PORTAR `caixas-selecao` | caixas (formato/nível de acesso) | — | — |
| SFP | larguraChosenPro / chosenReparePosition | 12884 / 2252 | PORTAR `caixas-selecao` | caixas | — | — |
| SFP | getLinhaNumerada | 3489 | PORTAR `barra-documento` | parágrafos numerados | — | — |
| SFP | getTablePaginacao | 5957 | PORTAR (redesenho) `tabelas-sei` | remover paginação | automática: N+1 POSTs | Também chamada por `initTablePaginacaoHistorico`. |
| SFP | getUnidadesPermissaoSEI / setSelectUnidadePro | 13214 / 13277 | PORTAR `caixas-selecao` | troca de unidade | 1 GET por sessão | — |
| SFP | changeUnidadeSEI / _changeUnidadeSEI | 13253 / 13250 | PORTAR `caixas-selecao` | troca de unidade | por escolha: GET + POST, recarrega | URL do `onclick` de `#lnkInfraUnidade`. |
| SFP | setNewProcDefault | 12456 | PORTAR (valores padrão) | VALDEFAULT | 1 POST automático (`contato_auto_completar`) com `newproc_selfunidade` | Variável livre `ifrVisualizacao`. |
| SFP | initMenuSEISortable / menuSEISortable | 6939 / 6950 | PORTAR `menu-suspenso` | ordenar menu | — | jQuery UI sortable. |
| SFP | setInfraImg | 13787 | MORTA com EA (dúvida) | estilo antigo | — | Também chamada pela parte de caixas e por `checkPageVisualizacao`. |
| SFP | replaceColorsIcons / extractHexColor | 13377 / 1571 | PORTAR (`sei-comum`) | cores de marcadores | — | Usados também pela árvore e pela capa legada. |
| SFP | checkLoadJqueryUI | 1494 | INFRA | boot | — | — |
| SFP | setMomentPtBr | 11123 | INFRA | boot | — | — |
| SFP | corrigeTableSEI / filterTextExtractDate / extractTooltip | 2285 / 1373 / 2023 | PORTAR `tabelas-sei` | ordenar tabelas | — | Também usados pela home (`sei-pro.js`) e pelo Atividades. |
| SFP | downloadTablePro / copyTablePro | 10637 / 10718 | PORTAR `tabelas-sei` | Baixar/Copiar tabela | — | Também usados pelo histórico legado e por Ações em lote legado. |
| SFP | checkboxRangerSelectShift | 2266 | PORTAR `tabelas-sei` | Shift | — | `unbind()` geral (risco). |
| SFP | openSEINrPro / getIDProtocoloSEI | 11497 / 7634 | PORTAR `pesquisa-tela` | visualização rápida | por clique: 1 POST pesquisa rápida | `getIDProtocoloSEI` tem vários outros chamadores. |
| SFP | openDialogDoc | 11930 | PORTAR (substituir) | visualização rápida / Baixar Documentos | 2 GETs (**link à mão** para `procedimento_trabalhar`) + iframe (diálogo ou **iframe oculto** para baixar) | Também usado pelo Atividades. |
| SFP | openDialogAnexo | 11886 | PORTAR `pesquisa-tela` | visualização rápida de anexo | 1 (iframe com o link da página) | — |
| SFP | appendDebugReport | 1668 | REMOCAO | relatório de bug (Atividades) | — | `dialogDebugScreen` está em `sei-pro-atividades.js`. |
| SFP | getConfigHost / setConfigHost / checkHostLimit | 1299 / 1302 / 7328 | INFRA | lista fixa SP/ANTT + `disablequery` | — | Ver 1.4(b). |

---

### 3. Dúvidas que só o autor resolve

1. **Remover paginação das listas** (N+1 POSTs automáticos a cada visita, sem respeitar `disablequery`): portar só por clique ("Carregar todas as páginas"), portar como está (opção desligada por padrão) ou descontinuar?
2. **Rolagem infinita**: aceitar o disparo pela rolagem (1 POST por página, equivalente ao "Próxima") ou trocar por um botão "Carregar mais"? E deve respeitar `disablequery`?
3. **Baixar Documentos da Pesquisa** (4 requisições por documento, iframe oculto, link à mão): manter? Se sim, posso baixar direto pelo `href` que a linha já traz (documento interno vira HTML da visualização, sem pesquisa rápida nem `procedimento_trabalhar`)?
4. **Visualização rápida**: pode abrir o `href` `documento_visualizar` da própria linha (1 requisição) em vez do caminho atual (4, com link à mão)? Os botões Imprimir/Baixar/Abrir do diálogo continuam necessários?
5. **Estilo antigo** (`seiSlim`): todo pacote leva o EA? Se sim, `initInfraImg`, `insertNewIcons`, `checkPageParent`, `setInfraImg`, os `loadStyleDesign` e o modo noturno do documento podem ser apagados sem porte. Há marca/pacote sem EA que ainda dependa deles?
6. **Interruptor/paleta na barra do SEI e ícone do modo noturno** (`initSlimPro`): o EA passa a desenhar o próprio interruptor? O ícone do modo noturno (que chama `setDarkModePro`, do estilo antigo) continua existindo com o EA ou sai?
7. **Barra de comandos fixa** (`initToolbarOnTop`, chamada sempre por `initStyleBoxSlimPro`): é funcionalidade a manter? Vai para o `grade-controle` ou para o EA?
8. **Dicas da barra** (`insertTooltipOnButtons`): sem o tema do EA ligado ainda valem? Basta o `dicas.ts` do EA rodar sempre?
9. **Campos dinâmicos do formulário** (botão na barra quando o nó é formulário): é funcionalidade a manter? Não tem página de ajuda e grava nas Observações da unidade.
10. **"Incluir Documento" na barra do documento (SEI 3)** e `repairLnkControleProcesso`: ainda valem a pena?
11. **Valores padrão ao iniciar processo**: no SEI 4/5 o `setNewProcDefault` nunca é chamado. É regressão a corrigir no porte ou a função ficou só para o SEI 3? E `newproc_selfunidade` (padrão ligado) faz 1 POST automático em `contato_auto_completar` ao abrir "Iniciar Processo": aceitável pela premissa?
12. **URL amigável (abrir)**: pode passar a submeter o formulário da pesquisa rápida (navegação normal, 0 requisição extra) em vez do POST por XHR? E a abertura pelo endereço deve continuar valendo com a opção `urlamigavel` desligada?
13. **Opções na tela "Configurações" do SEI** (`initConfigSEIPro`, iframe de `options.html`): manter?
14. **Lista fixa `.sp.gov.br`/`.antt.gov.br`** (consultas adicionais desligadas por padrão nesses domínios): continua valendo? Se sim, vai para `sei-comum` junto com `checkHostLimit`.
15. **SFP injetado no quadro da barra** a cada clique na árvore (`init_visualizacao.js`): pode sair se o despachante de `data-spro-click` vier do topo (`htmlPro` já o instala no documento-alvo)? Precisa de teste ao vivo antes.
16. **Parágrafos numerados**: o CSS `.linhaNumerada` está só em `sei-slim.css`. Com o EA esse CSS ainda é carregado no documento? Se não, a opção `linhanumerada` já está quebrada.
17. **Nomes de pacote**: `tabelas-sei`, `pesquisa-tela`, `caixas-selecao`, `barra-documento` e `marcadores-cor` são aceitáveis, ou prefere agrupar (por exemplo, a pesquisa dentro de `pesquisa-rapida`, os itens do menu dentro de `menu-suspenso`, os botões dos pacotes dentro de cada pacote)?

---

# Anexo D

## Inventário: desligar o iframe oculto `#frmCheckerProcessoPro`, e as funções do `sei-functions-pro.js` (Árvore/Controle)

Só leitura. 07/12/2026, master `b8f9c8d2`. Abreviaturas: **sfp** = `dist/js/sei-functions-pro.js`, **sp** = `dist/js/sei-pro.js`,
**arv** = `dist/js/sei-pro-arvore.js`, **all** = `dist/js/sei-pro-all.js`. "Lab" = pacote com os módulos TS (`manifest.json`,
`manifest_v2.json`, `manifest_seipro_v2.json`; o `modulo-sei` gera a tabela a partir do `dist/manifest.json` e leva os mesmos).
Whitelabels (antaq/antt/cfq/conab) e `manifest_seipro.json` NÃO carregam `init_processo_arvore`, `init_editor`, `init_acoes_lote`,
`init_grade_controle`: lá o legado é a única implementação.

### 0. O que a cadeia custa hoje (por abertura)

Cada abertura de processo (janela de topo) E cada abertura do editor refaz a cadeia inteira no iframe oculto:
`procedimento_trabalhar` (3 páginas: moldura, árvore, visualização) → GET `procedimento_alterar`/`consultar` → GET
`procedimento_gerar_pdf` → GET `procedimento_consultar_historico` → GET `protocolo_pesquisar` → GET "Atribuir Processo"
(`procedimento_atribuicao_cadastrar`) → recarga da árvore com `abrir_pastas=1` (quando há o link) → +2 POST de hipóteses legais a
cada 12 h. São 7 a 9 cargas por abertura; o módulo `processo/` já substitui a de `procedimento_alterar` (fatia `dadosProcesso`,
com cache).

### 1. Consumidores do iframe e da cadeia `dadosProcessoPro` (conta refeita função a função)

Método: `grep` de `dadosProcessoPro|frmCheckerProcessoPro|getDadosIframeProcessoPro|dadosSessionProcessoPro|getDadosProcessoSession|
pullDadosProcessoSession|setSessionProcessosPro|getCheckerProcessoPro|configDataRecebimentoPro|getDataRecebimentoPro` em `dist/js/*.js`
(fora `lib/`), `dist/js/editor/pagina.js` e `*/src/**/*.ts`, cada linha mapeada à função que a contém (`grafo.json`) e lida.

Legenda "Vivo": **SIM** = roda no Lab com o módulo; **só s/ módulo** = cede ao módulo (só whitelabels/`manifest_seipro.json`);
**MORTO** = sem chamador. "Remoção?" = pertence a Atividades/Prescrições/Projetos antigo/login Google (sai em outra tarefa).
Fontes (coluna final): (a) árvore na tela/`lerArvore`; (b) loja/cache do módulo `processo/`; (c) histórico coletado; (d) tela já aberta
(inclui a árvore da janela que abriu o editor); (e) sem fonte: requisição mínima, por clique.

#### 1.1 Quem cria/recarrega o iframe para a cadeia

| Consumidor | arquivo:função | Campos | Vivo? | Janela | Remoção? | Fonte substituta |
| --- | --- | --- | --- | --- | --- | --- |
| Carga do processo | sp:`initDadosProcesso` (965) ← `initSeiPro` (3681) → `getDadosIframeProcessoPro(id,'processo')` | (produz todos) | SIM (sempre que há `#ifrArvore`, salvo `disablequery`/`checkHostLimit`) | topo do processo | não | some: os consumidores vivos passam às fontes da seção 2 |
| Carga no editor | `editor/src/nucleo/boot.ts:76` (`iniciarLegados`) → `getDadosIframeProcessoPro(id,'editor')` | (produz `propProcesso`, `listDocumentos`, `listAtribuicaoProcesso`) | SIM (toda abertura do editor) | janela do editor | não | ponte da seção 3 |
| Projetos antigo | `sei-pro-projetos.js:completeEtapa` (1418) → modo `projeto` | `listDocumentos` (via `updateSelectConcluirProjetoEtapa`) | SIM só com Projetos antigo | topo | **SIM (Projetos)** | sai com a remoção |
| Recarga "abrir pastas" | sfp:`checkDadosIframeDocumentosPro` (8906) | recarrega o iframe com `abrir_pastas=1` | interno da cadeia | iframe | não | some com a cadeia |
| Modo `gantt` | sfp:`arrayDadosIframeDocumentosPro` → `updateSelectConcluirEtapa()` | — | MORTO (função não existe; ninguém passa `gantt`) | — | — | apagar |
| Modo `favorites` (Favoritos legado) | — | — | MORTO (citado no README de 24/10; não há mais chamador) | — | — | — |

Escritores internos da cadeia (morrem com ela): `getDadosProcessoPro` (8505), `ajaxDadosProcessoPro` (8724, `propProcesso`; também chama
`setHistoryProcessosPro`, `updateTitlePage`, `setTipoPrescricaoProcesso` [Prescrições] e `registrarHipotesesParaOpcoesPro`),
`ajaxDadosDocumentosPro` (8700, `listDocumentosAssinados`), `arrayDadosIframeDocumentosPro`/`getListDocumentosArvore` (8925/8947,
`listDocumentos`), `getLinksProcessoPro` (8660, `listLinks`, e no fim chama `initSeiProArvore()` da árvore visível), `getLinksArvorePro` →
`getDadosAndamentoPro` (8543/8569, `listAndamento` + `getDataRecebimentoPro`), `getDadosPesquisaPro` (8458, `tiposDocumentos`),
`getListaAtribuicaoProcesso` → `getSelectAtribuicaoProcesso` (3474/3458, `listAtribuicaoProcesso` + `optionsPro.arrayListUsersSEI`),
`setSessionProcessosPro`/`pullDadosProcessoSession`/`getDadosProcessoSession` (10904/10894/10898, cópia `dadosSessionProcessoPro`).

**Consumidor escondido (não estava na lista de 24/10):** `registrarHipotesesParaOpcoesPro` (sfp:8872), chamado só por
`ajaxDadosProcessoPro`, é a ÚNICA fonte da lista de hipóteses legais da página de opções (`postMessage seiProListas` →
`init_db.js:ouvirListasSeiPro` → `chrome.storage.local.listasSei[host]` → `opcoes-pagina/src/listas.ts`). Cortar a cadeia sem
substituto deixa o combo de hipóteses das Opções sem atualização.

#### 1.2 Quem lê `dadosProcessoPro` (janela de topo do processo e quadros dela)

| Consumidor | arquivo:função | Campos | Vivo? | Janela | Remoção? | Fonte substituta |
| --- | --- | --- | --- | --- | --- | --- |
| Links do processo na árvore | arv:`getLinksArvore` (610) ← `initSeiProArvore` (sempre) | `listLinks` (mescla em `arrayLinksArvore`) | SIM, mas sem efeito no Lab: no SEI ≥ 4.1 `listLinks` = `getLinksArvoreAjax` da MESMA árvore (duplica o que ela já lê); no 3.x/4.0 traz Concluir/Ciência/Correspondência/Incluir em Bloco/Reabrir/Atualizar Andamento do `ifrVisualizacao`, usados só pela barra legada | quadro da árvore | não | (a) `lerArvore` `acoesProcesso`/`funcoesProcesso`; (d) `ifrVisualizacao` visível quando mostra o processo |
| Barra legada (jquery.toolbar) | arv:`getToolbarPro` (400) | só `typeof parent.dadosProcessoPro` (sempre verdadeiro: `var dadosProcessoPro = {}` em sfp:53) | só s/ módulo (`menuCedidoPro`) | árvore | não | — (teste trivial) |
| Efeitos pós-dados na árvore | arv:`initDadosProcessoArvore` (1692) ← `stylePanelArvore` (opção `infoarvore`) → `setDadosProcessoArvore` → com módulo `setDadosProcessoArvoreEfeitosPro` (2236) | espera `propProcesso` existir (sondagem ~5 s); depois NÃO usa os campos com o módulo | SIM (`infoarvore`) | árvore | não | desacoplar: os efeitos (`getDataMarcadorProcesso` = GET "Gerenciar Marcador" → `dadosMarcadoresProcessoPro`; `setCapaProcesso` [cede]; cores de marcadores `coresmarcadores`; `getDadosCorporativo` [whitelabels]) devem disparar pela árvore pronta, não pela chegada da cadeia. Com o corte o GET de marcador some (o painel do módulo já lê o marcador) |
| Painel legado / interessados | arv:`setDadosProcessoArvore` (2252, corpo depois do `return` do módulo), `getDadosInteressadosArvore` (2103, carrega `protocolo_pesquisar` no iframe), `initDadosProcessoArvoreSession` (1685) | `propProcesso` inteiro (`selInteressadosProcedimento_list`, `selHipoteseLegal_select`, `hdnIdTipoProcedimento`...), cópia de sessão | só s/ módulo (`data-seipro-processo-paineis`); `initDadosProcessoArvoreSession` roda SIM mas só chama `setDadosProcessoArvore` (cede) e `updateTitlePage` | árvore | não | (b) fatia `dadosProcesso` (o módulo já desenha os painéis) |
| URL amigável | sfp:`updateUrlPage` (10977) ← `updateTitlePage('processo')`, `setClickUrlAmigavel`, `initSeiProArvore` | `propProcesso.txtProtocoloExibir`/`hdnProtocoloFormatado` | SIM (opção `urlamigavel`) | topo | não | (a) `arv.protocolo` (o número está na árvore); nenhuma requisição |
| Título da aba / editor | sfp:`updateTitlePage` (10957) | `propProcesso.txtDescricao`, protocolo | modo `processo`: título cede (`data-seipro-processo-titulo`), só repassa a `updateUrlPage`; modo `editor`: SIM | topo / editor | não | processo: já é `processo/src/pagina/titulo.ts`; editor: seção 3 (especificação do cache + protocolo) |
| Histórico de processos visitados | sfp:`setHistoryProcessosPro` (10851, opção `historicoproc`) | `propProcesso` (protocolo, tipo, datas, assuntos, observações, especificação) | só s/ módulo (`data-seipro-historico`; `init_historico` está até no `manifest_seipro.json`) | topo | não | já é `historico/` |
| Edição legada ("Reabrir em data certa" do Enviar Processo) | sfp:`editDadosArvorePro_` (2626) ← `editDadosArvorePro_AcompEsp` ← `reabrirAoEnviarPro` | `propProcesso` inteiro já na 1ª linha (`selTipoProcedimento_select`, `urlHipoteseLegal`, `selHipoteseLegal`, `rdoNivelAcesso`, `txtDescricao`...); grava de volta na sessão | SIM no Lab pelo Enviar Processo (opção `reaberturaprogramada`); o painel legado que também a chamava cede | topo | não | portar o ponto do Enviar para `processo/` (o modal de acompanhamento/reabertura já existe: `processo/src/pagina/modais/acompanhamento.ts`, `sei-nucleo/processo.ts`) |
| Hipótese legal no formulário legado | sfp:`getSelectHipoteseLegal` (3558), `getHipoteseLegal` (8850) | `propProcesso.urlHipoteseLegal`, `selHipoteseLegal` | via `editDadosArvorePro_` e `changeSelectHipoteseLegal` (Ações em lote legado, cede) | topo | não | `sei-nucleo/dominio/opcoes.ts` (`hipoteses_legais`), `processos-lote/src/sei/hipoteses.ts` (por clique, como hoje) |
| Urgência/Trancado (menu legado) | sfp:`addUrgenteProcessoPro` (7216), `addTrancadoProcessoPro` (7234), `getIsProcUrgente` (1266) | `propProcesso.hdnIdProcedimento`, `txtDescricao` | só s/ módulo (menu/painel legado), mais `editDadosArvorePro_` e `initPanelPrescricaoProcesso` | topo | parcial: `initPanelPrescricaoProcesso` é **Prescrições** | `processo` menuDoc + `sei-nucleo/processo.ts` |
| Urgência/Trancado (teste) | sfp:`getIsProcTrancado` (1271) | `propProcesso.txtDescricao` | MORTO | — | — | apagar |
| Espelho da edição no formulário nativo | sfp:`formControlerAlterarProcesso` (5149) | escreve `propProcesso.txtDescricao/selTipoProcedimento/hdnIdTipoProcedimento/hdnNomeTipoProcedimento` + sessão | SIM (Consultar/Alterar Processo), mas o espelho é dispensável sem a cadeia | topo | não | nada a ler: apagar o espelho; a urgência (andamento) fica |
| Urgência ao salvar documento | sfp:`confirmaDadosUrgencia` (12515) | só copia `propProcesso` da sessão; o uso real está comentado | SIM (formulário de documento) mas a leitura é resto | topo | não | nenhuma: apagar o trecho |
| Campos dinâmicos de formulário | sfp:`openCamposDinamicosForm` (2571), `getNumProcesso` (1239), `updateDadosProcesso` (2355) | `propProcesso.txaObservacoes` (da unidade), `hdnProtocoloFormatado` (só sem `#ifrArvore`); grava por `propProcesso.action` NO iframe | SIM (documento formulário na visualização, `sei-pro-visualizacao.js`) | topo + visualização | não | leitura: (b) `dadosProcesso.observacoes`; gravação: `sei-nucleo/processo.ts alterarProcesso` com o link de `procedimento_alterar` da árvore (a), por clique |
| Aviso de não assinados (legado) | sfp:`initCheckNaoAssinados` (4490), `boxCheckNaoAssinados` (4598) | `listDocumentos` (assinatura) | só s/ módulo (`data-seipro-processo-aviso`) | topo | não | já é `processo/src/pagina/aviso/` |
| Capa, Gantt e histórico legados | sfp:`setCapaProcesso` (10220), `initBlocoProcessoHistorico`/`getBlocoProcessoHistorico` (6015/6033), `initGanttHistoryProc`/`getGanttHistoryProc` (6059/6094), `mergeAllAndamentosProcesso` (9139) | `propProcesso` (nível, hipótese, datas), `listAndamento`, `listDocumentos` | só s/ módulo (`data-seipro-processo-capa`/`-gantt`); `initMergeAllAndamentosProcesso` MORTO | topo/visualização | não | já é `processo/src/capa`, `processo/src/gantt`, `sei-nucleo/historico.ts` |
| Ações em lote (legado) | sfp:`batchActionsPro` (9218), `getBatchActionsPro` (9438), `fillDocumentosActionsPro` (9776), `refreshDocumentosActionsPro` (9803), `getDocumentosActions` (9818), `setAppendIconsDocumentosActions` (10057) | `listDocumentos` (lê e corrige assinatura/sigilo na sessão); também usam o iframe como operário | só s/ módulo (`data-seipro-acoes-lote`) | topo | não | já é `acoes-lote/src` (lê a árvore) |
| Data de recebimento | sfp:`getDataRecebimentoPro` (8605) | lê `propProcesso.txaObservacoes`; recebe `listAndamento`; grava `localStorage.configDataRecebimentoPro` | SIM por dois caminhos: a cadeia (`getDadosAndamentoPro`) e a coleta do Controle (`getDadosHistoricoUrlPro`/`getDadosHistoricoPaginacao`, opção `agruparlista`) | topo / Controle | não | ver 1.4 |
| Tipos de documento | sfp:`getTypeSEI` (8474) | `tiposDocumentos`, `propProcesso.selTipoProcedimento_select` | MORTO (sem chamador) | — | — | nenhum leitor vivo: `tiposDocumentos` pode sumir |
| Prescrições | sfp:`checkTipoPrescricaoProcesso` (12736); `sei-pro-atividades.js:setTipoPrescricaoProcesso` (27026, chamado por `ajaxDadosProcessoPro`); `sei-pro-prescricoes.js:optionSelectDocsPrescricao` (284), `checkListTipoPrescricaoInProcesso` (300); arv:`initPanelPrescricaoProcesso` (2912) | `propProcesso.hdnIdTipoProcedimento`, `txtDescricao`; `listDocumentosAssinados` | SIM só com `gerenciarprescricoes` | topo/árvore | **SIM (Prescrições)** | sai com a remoção |
| Projetos antigo | `sei-pro-projetos.js:updateSelectConcluirProjetoEtapa` (1825) | `listDocumentos` | SIM só com Projetos | topo | **SIM (Projetos)** | sai com a remoção |

#### 1.3 Quem lê `dadosProcessoPro` na janela do EDITOR (o módulo `processo/` não roda lá)

| Consumidor | arquivo:função | Campos | Vivo? | Remoção? | Fonte substituta |
| --- | --- | --- | --- | --- | --- |
| Núcleo dos campos dinâmicos | `editor/src/nucleo/campos-dinamicos.ts`: `listaDadosEditor`, `camposDoProcesso`, `somaDeTag`, `substituirCampos`, `qrDoProcesso` | `propProcesso.{txtProtocoloExibir, hdnProtocoloFormatado, txtDtaGeracaoExibir, hdnDtaGeracao, hdnIdProcedimento, hdnNomeTipoProcedimento, txtDescricao, rdoNivelAcesso, selInteressadosProcedimento, selAssuntos_select, txaObservacoes[{unidade,observacao}], txaTagsObservacoes[{unidade,tags}]}`; `listDocumentos[{id_protocolo, nr_sei, documento}]` (ordem e totalidade importam: `#documento3`, `#documento-ultimo`, `totaldocumentos`); `listDocumentosAssinados` (só se `listDocumentos` faltar); `listAtribuicaoProcesso[{name}]` | SIM | não | seção 3 |
| Dados do processo (diálogo) | `editor/src/recursos/dados-processo.ts` | idem núcleo + `txaTagsObservacoes`/`txaObservacoes` (CRUD dos "Personalizados"); grava por `w.updateDadosProcesso('txaObservacoes', ...)` (sfp, usa `propProcesso.action` e o iframe); espera `propProcesso` e `listDocumentos` por até 9 s; cai em `w.getDadosProcessoSession()` — que NO EDITOR não acha nada (procura o id em `#ifrArvore`, que não existe lá) | SIM | não | leitura: seção 3; gravação: `alterarProcesso` (sei-nucleo) com o link `procedimento_alterar` da árvore da janela de origem, por clique |
| Citação de documento | `editor/src/recursos/citacao.ts` | `listDocumentos[{id_protocolo, documento, nr_sei}]` (espera até 9 s) | SIM | não | seção 3 (documentos) |
| Escrita interativa | `editor/src/recursos/escrita-interativa.ts` | `propProcesso` (via `listaDadosEditor`), `listDocumentos`; e `w.getInteressadosProcesso` (sfp:2382), que tira o `id_procedimento` do `src` do `#frmCheckerProcessoPro` | SIM | não | dados: seção 3; id: `id_procedimento` da URL do editor (já existe `paramDoEditor`) |
| Link SEI em lote | `editor/src/recursos/link-sei-lote.ts` | `listDocumentos[].nr_sei` (comprimentos), `propProcesso.txtProtocoloExibir/hdnProtocoloFormatado`; cai na cópia `sessionStorage.dadosSessionProcessoPro` pelo `id_procedimento` da URL (essa queda funciona: o `window.open` copia o sessionStorage do processo) | SIM | não | seção 3 |
| Marca d'água de minuta | `editor/src/recursos/minuta-watermark.ts` (`nomeDoDocumento`, `insertAutomaticMinutaWatermark`, chamada por `arrayDadosIframeDocumentosPro` modo `editor`) | `listDocumentos[].{id_protocolo, documento}` só para achar o NOME do documento aberto | SIM | não | (d) o próprio título da janela do editor ("SIGLA - NÚMERO - TIPO", `getPartesTituloEditorPro`): sem lista nenhuma |
| Processo público | `editor/src/recursos/processo-publico.ts` | `listAndamento.processo` (só o NÚMERO do processo) | SIM | não | protocolo (seção 3); `listAndamento` dispensável |
| Título do editor | sfp:`updateTitlePage('editor')` | `propProcesso.txtDescricao`, protocolo | SIM | não | portar para `editor/src` com a ponte da seção 3 |
| Lista de usuários | sfp:`getListaAtribuicaoProcesso` (modo `editor`) | escreve `listAtribuicaoProcesso` | SIM (interna da cadeia) | não | ver 2.6 |
| `getDialogDadosEditor()` sem argumento | `arrayDadosIframeDocumentosPro` modo `editor` | — | chamada que não faz nada (o recurso sai sem elemento) | não | apagar |

#### 1.4 Quem lê a cópia de sessão e `configDataRecebimentoPro`

| Consumidor | arquivo:função | O que lê | Vivo? | Janela | Remoção? | Fonte substituta |
| --- | --- | --- | --- | --- | --- | --- |
| Cópia de sessão (legado interno) | `pullDadosProcessoSession`/`getDadosProcessoSession` em ~15 funções das tabelas 1.2 (não assinados, lote, capa, histórico, edição legada, urgência) | `dadosSessionProcessoPro[id]` | segue cada consumidor (quase todos só s/ módulo) | topo | não | morre com eles |
| Editor | `link-sei-lote.ts` (sessionStorage direto), `dados-processo.ts` (`getDadosProcessoSession`, quebrada no editor) | idem | SIM | editor | não | seção 3 |
| Cache do histórico completo (legado) | sfp:`lerCacheHistoricoPro` (5909), `guardarCacheHistoricoPro`, `atualizarCacheHistoricoPro` ← `getDadosHistoricoUrlPro` | `dadosSessionProcessoPro[].listAndamento` com `historico_completo` | SIM pela coleta do Controle (agrupar) e pelo `mergeAllAndamentosProcesso` (cede) | topo/Controle | não | fica enquanto a coleta do Controle for legado (independe da cadeia) |
| Blocos internos | all:`setOnClickExcluirProcBloco` (464) | invalida `historico_completo` da cópia ao excluir processo do bloco | SIM | tela de bloco | não | morre com o cache legado do histórico |
| Prescrições | `sei-pro-prescricoes.js:optionSelectDocsPrescricao` | `getDadosProcessoSession().listDocumentosAssinados` | só Prescrições | topo | **SIM** | sai |
| `ferramentas-pdf/src/ponte/sei-pro-ferramentaspdf.ts` | declara `pullDadosProcessoSession`/`setSessionProcessosPro` | não usa | — | — | não | apagar as declarações |
| Capa "processo parado" | `processo/src/capa/parado.ts:recebimentoDoLegado` | `configDataRecebimentoPro[id].datahora` (2ª fonte; a 1ª é o histórico completo coletado) | SIM (opção `processoparado`) | visualização | não | (c) histórico completo (já é a 1ª fonte); sem ele, (e) 1 GET do histórico resumido (`andamentosDaArvore`) — só se a capa precisar e a opção estiver ligada |
| Exportação da grade | `grade-controle/src/modelo/exportar.ts` | `configDataRecebimentoPro` (datas/descrições) | SIM | Controle | não | segue alimentada pela coleta do Controle |
| Agrupar por datas (Controle) | sp:`getArrayProcessoRecebido` (481), `addAcompanhamentoEspIcon` (2480), `cleanConfigDataRecebimento` (295), `removeCacheGroupTable` (708); sfp:`getDadosProcedimentosControlar` (5328) | idem | SIM (`agruparlista`) | Controle | não | idem (a coleta do Controle grava; a cadeia era o 2º alimentador, por processo aberto) |

#### 1.5 Quem usa só o ELEMENTO `#frmCheckerProcessoPro` (operário), sem ler a cadeia

Cortar a carga NÃO apaga o iframe: `getCheckerProcessoPro` (sfp:8410) segue como fábrica enquanto estes existirem.

| Consumidor | arquivo:função | Para quê | Vivo? | Remoção? |
| --- | --- | --- | --- | --- |
| Escritores pelo formulário | sfp:`updateDadosArvore`/`updateDadosArvoreIframe`/`updateDadosArvoreMult`/`updateDadosArvoreMultIframe` (3573–3875), `updateDadosFormAdicionarPro` (4436), `updateDadosProcesso` (2355) | carregam a tela no iframe, preenchem e salvam | SIM (Enviar Processo: remover marcador/atribuição, urgência; Controle: tipo, quadro) | parcial: `sei-pro-atividades.js:getServerAtividades` (**Atividades**) |
| Controle: agrupar/datas | sfp:`initCheckDadosProcedimentos` (5387), `newTabDadosProcedimentosControlar` (5342), `breakDadosProcedimentosControlar` (5495) | `pesquisa_agrupamento` e coleta | SIM (`agruparlista`) | não |
| Controle: quadro por usuário | sfp:`getAjaxListaAtribuicao` (3377) | carrega `procedimento_trabalhar` para ler os usuários | SIM | não |
| Upload em vários processos | sp:`setUploadFilesInProcess`/`loadIframeProcessUpload`/`iniciarUploadArvoreProcessoPro` (3328–3351) | abre outro processo no iframe e usa a árvore dele | SIM (`uploaddocsexternos`) | não |
| Anotação rápida | arv:`sticknoteUpdate` (1708) | grava a anotação | SIM (painel legado) e chamada por `sei-pro-atividades.js` (**Atividades**) | parcial |
| Baixar documento | sfp:`openDialogDoc` (11930) | baixa o HTML | SIM (Pesquisa) + Atividades/Prescrições | parcial |
| Ativar consultas | sfp:`enableConsultasExtras` (12982) | grava a opção (`acao_pro=set_option`) | SIM (com `disablequery`) | não |
| Atividades | `sei-pro-atividades.js:removeTokenAcessoRevogado` (7882), `getServersPro` (26469) | gravam configuração (`acao_pro=set_database`) | só Atividades | **SIM** |
| Guardas defensivas | `processo/src/pagina/marca.ts`, `pesquisa-rapida/src/leitura.ts`, `agente-ia/src/ponte/capa.ts`, `init_arvore.js` (comentário) | ignoram o quadro oculto | SIM | não (ficam enquanto o operário existir) |

#### 1.6 Saldo em relação à lista de 24/10

- Saíram: `updateTitlePage` modo processo (título), aviso de não assinados, `getDadosInteressadosArvore` (sem chamador com módulo),
  Favoritos legado, `getNewDocCompareDocs`; morreram/estão mortos `getTypeSEI`, `getIsProcTrancado`, `initMergeAllAndamentosProcesso`,
  modo `gantt`.
- Entraram na conta: `registrarHipotesesParaOpcoesPro` (página de opções), os efeitos de `setDadosProcessoArvoreEfeitosPro`
  (GET de marcador, cores) e o re-disparo de `initSeiProArvore` feito por `getLinksProcessoPro` (hoje coberto por
  `waitInitSeiProArvore`, conferir ao vivo).
- **Vivos no Lab que leem a cadeia** (o que precisa de substituto ANTES do corte): (1) editor inteiro (núcleo + 6 recursos + título
  + `updateDadosProcesso` + `getInteressadosProcesso`); (2) "Reabrir em data certa" do Enviar Processo (`editDadosArvorePro_`);
  (3) campos dinâmicos de formulário (`openCamposDinamicosForm`/`updateDadosProcesso`); (4) URL amigável (`updateUrlPage`);
  (5) efeitos de `initDadosProcessoArvore`; (6) `configDataRecebimentoPro` por processo aberto (capa "parado");
  (7) hipóteses das Opções.
- **Dependem da remoção de Atividades/Prescrições/Projetos** (o corte pode ir antes, mas esses trechos quebram ou têm de ser
  podados junto): `setTipoPrescricaoProcesso` chamado de dentro de `ajaxDadosProcessoPro`; `checkTipoPrescricaoProcesso`;
  `optionSelectDocsPrescricao`, `checkListTipoPrescricaoInProcesso`, `initPanelPrescricaoProcesso` (Prescrições);
  `completeEtapa` → `getDadosIframeProcessoPro` e `updateSelectConcluirProjetoEtapa` (Projetos); `getServerAtividades`,
  `removeTokenAcessoRevogado`, `getServersPro`, `sticknoteUpdate`/`openDialogDoc` chamados por Atividades (estes só usam o
  operário, não a cadeia). Nenhum consumidor do login Google lê a cadeia.

### 2. Campo a campo: de onde vem sem requisição nova

Fatia `dadosProcesso` do módulo = `MetadadosProcesso` (`sei-nucleo/src/dominio/processo.ts`, `consultarDaArvore`): um GET de
`procedimento_alterar` (ou `consultar`) pelo link da árvore, feito por padrão na janela de topo do processo (`processo/src/pagina/main.ts:170`,
título; ou pelos painéis com `infoarvore`), salvo `disablequery`, processo sigiloso ou janela auxiliar. Guardada em
`chrome.storage.local["processo/<host|login>/<id>"]` (`fatias.dadosProcesso = {disponivel, valor}`), teto 64 KB por entrada, 200
processos, 2 MB; sigiloso nunca grava.

#### 2.1 `propProcesso`

| Campo legado | Quem lê (vivo) | (a) árvore | (b) loja/cache do módulo | (c)/(d) | (e) mínimo, por clique |
| --- | --- | --- | --- | --- | --- |
| `txtProtocoloExibir`/`hdnProtocoloFormatado` | editor (núcleo, link-lote, título, processo-público), `updateUrlPage` | **`arv.protocolo`** | NÃO está em `MetadadosProcesso` (o título usa `ctx.protocolo`): acrescentar à entrada do cache | árvore da janela de origem | — |
| `hdnIdProcedimento` | editor (link e QR) | `arv.idProcedimento` | é a chave do cache | URL do editor (`id_procedimento`) | — |
| `hdnNomeTipoProcedimento` | editor | `arv.tipo` (tooltip do nó raiz) | `tipo` | — | — |
| `hdnIdTipoProcedimento` | só Prescrições, painel legado | — | `idTipo` | — | — |
| `txtDescricao` (especificação) | editor (campo, título), URL? não | — | `especificacao` | — | — |
| `rdoNivelAcesso` | editor (`#acesso`) | `arv.nivel` | `nivel` (`publico/restrito/sigiloso` → 0/1/2) | — | — |
| `selHipoteseLegal` (id) e `_select` | só edição legada | `arv.hipotese` (texto) | `hipotese` (texto, sem id) | — | `listarOpcoes('hipoteses_legais')` |
| `urlHipoteseLegal` | edição legada, hipóteses das Opções | — | não guardado; está no MESMO HTML que `consultarDaArvore` já baixa | — | os 2 POST/12 h que já existem passam ao módulo |
| `selAssuntos_select`/`selAssuntos` | editor | — | `assuntos` | — | — |
| `selInteressadosProcedimento` (+`_list` com id) | editor; `_list` só painel legado | — | `interessados` (+ `interessadosItens` com id) | — | — |
| `txaObservacoes[{unidade,observacao}]` (sem linhas `#`) | editor, campos dinâmicos de formulário, `getDataRecebimentoPro` | — | `observacoes` (da unidade, texto cru) + `observacoesOutras` (cru): transformar sem requisição (tirar as linhas que começam com `#`, sigla da unidade atual) | — | — |
| `txaTagsObservacoes[{unidade,tags}]` | editor (Personalizados) | — | derivado das mesmas `observacoes`/`observacoesOutras` (linhas `#nome: valor`), mesma regra de `ajaxDadosProcessoPro` | — | — |
| `txtDtaGeracaoExibir`/`hdnDtaGeracao` | editor (`#autuacao`), histórico legado | — | `autuacao` | — | — |
| `action` (URL de `procedimento_alterar`) | `updateDadosProcesso` (gravação pelo editor e pelos campos de formulário) | `acaoNaArvore(arv,'procedimento_alterar')` | não guardar (link assinado, da sessão) | árvore da janela de origem | a própria gravação é o clique |
| `acompanhamentoEsp` | ninguém (comentado) | — | — | — | descartar |
| `selTipoProcedimento_select` | `editDadosArvorePro_`, `getTypeSEI` (morta) | — | — | — | `listarOpcoes('tipos_processo')` |
| demais `hdn*`/`txt*`/`sel*` soltos | ninguém vivo | — | — | — | descartar |

#### 2.2 Demais chaves

| Chave | Quem lê (vivo) | Fonte sem requisição | Observação / mínimo |
| --- | --- | --- | --- |
| `listDocumentos[{id_protocolo, nr_sei, documento, assinatura, sigilo, nativo}]` | editor (núcleo, citação, escrita, link-lote, minuta) | (a) `lerArvore().documentos` → `{id, numero, titulo, assinaturas, nivel/hipotese, formato}`; `DocumentosDaTela` do módulo soma as pastas abertas; (d) a árvore da janela que abriu o editor | o legado abria TODAS as pastas (`abrir_pastas=1`). A árvore na tela só tem as pastas carregadas: com pastas fechadas `#documento-ultimo`/`totaldocumentos`/`#documentoN` saem incompletos → (e) "carregar todos" por clique, pela fila de pastas do módulo (`pagina/pastas/fila.ts`) ou um GET de `procedimento_gerar_pdf`. O módulo NÃO guarda a lista no cache (e não deve pôr na mesma entrada: 64 KB derrubariam as outras fatias) |
| `listDocumentosAssinados[{id_documento, nr_sei, documento, data_assinatura}]` | campos dinâmicos (só se `listDocumentos` faltar); `getListDocumentosArvore` (`data_documento`); Prescrições | nenhuma para a DATA de assinatura (a árvore só diz se e quem assinou) | nenhum consumidor vivo do editor usa a data → descartar; se um dia precisar: GET `procedimento_gerar_pdf` por clique (`favoritos/src/pagina/documentos.ts` já tem a paridade) |
| `listAndamento{processo, id_procedimento, andamento[]}` | `processo-publico.ts` (só `.processo`); `getDataRecebimentoPro`; histórico legado (cede) | `.processo` = protocolo (2.1); andamentos: (c) `processo-historico/<host|login>/<id>` (histórico completo, coletado por clique, 30 min/24 h) | data de recebimento sem coleta: (e) 1 GET do histórico resumido (`andamentosDaArvore`), só quando a capa "parado" pedir |
| `listLinks` | `getLinksArvore` (mescla) e a barra legada | (a) `arv.acoesProcesso`/`botoesProcesso`/`funcoesProcesso` | no 3.x/4.0 a parte que vinha do `ifrVisualizacao` só interessa à barra legada (cede) |
| `tiposDocumentos` | ninguém vivo | — | descartar (sob demanda: `listarOpcoes('tipos_documento')`) |
| `listAtribuicaoProcesso[{value, username, name}]` (todos os usuários atribuíveis, NÃO o atribuído) | editor (`Responsável: nome`) | `localStorage.optionsPro.arrayListUsersSEI` (mesma origem: o editor lê) enquanto alguém o renovar; após o corte só o quadro do Controle (`getAjaxListaAtribuicao`) renova | o módulo pode gravar a lista quando o usuário abre a atribuição (já lê a tela); ou (e) `listarOpcoes('usuarios')` por clique, com o link "Atribuir Processo" da árvore de origem |
| `configDataRecebimentoPro` (localStorage) | capa "parado", grade (exportar), agrupar | (c) histórico completo; coleta do Controle (`agruparlista`) segue gravando | perde só o alimentador "processo aberto" |
| hipóteses para as Opções (`listasSei`) | `opcoes-pagina` | — | mover `registrarHipotesesParaOpcoesPro` para o módulo, aproveitando o HTML de `consultarDaArvore` (mesmo teto de 12 h, mesmos 2 POST) |

#### 2.3 Limites que valem para todas as fontes

- Processo **sigiloso**: o módulo nunca grava cache (fatia só em memória, e `dadosProcesso` nem é lida: `arvore.ts:40`); a cadeia legada
  também não rodava (`checkProcessoSigiloso`), e os recursos do editor já recusam sigiloso. Nada muda para o usuário.
- Entrada > 64 KB: não vai para o cache, fica em memória no quadro da árvore (outro documento): a janela do editor não a alcança por
  `chrome.storage`. Só a leitura ao vivo da árvore de origem (seção 3) cobre.
- Cache por `host|login`: o editor precisa do login para montar a chave (ver seção 3). Sem login = sem cache (nunca procurar por prefixo
  de host: misturaria usuários do mesmo navegador).
- `disablequery` ligada: o módulo não lê `dadosProcesso` (nem a cadeia rodava); o editor fica com o que a árvore traz (protocolo, tipo,
  nível, documentos).
- Primeira abertura (sem cache) e editor aberto antes de a fatia chegar: a leitura é assíncrona; o editor deve esperar o aviso de
  mudança do `chrome.storage` (`onChanged`) em vez da sondagem de 9 s.

### 3. Proposta: como o editor recebe os dados

O editor é outra janela (`window.open` a partir do quadro de visualização do processo). Nele rodam o content script `init_editor.js`
(mundo isolado, TEM `chrome.storage`) e, no mundo da página, `js/editor/pagina.js` (o TS do editor) e o `sei-functions-pro.js`; o
módulo `processo/` não roda lá. Proposta, em camadas, sem requisição nova ao abrir:

1. **Metadados: cache do módulo por `chrome.storage.local`.** Um leitor novo no lado isolado do editor (`init_editor`/`editor/src/ponte`)
   lê `processo/<host|login>/<id_procedimento>` (id da URL do editor; host de `location.host`; login do cabeçalho do editor
   `#lnkUsuarioSistema` se a página o tiver, senão de `window.opener.top.document`, mesma origem — conferir ao vivo no 3.1/4.1/5.0)
   e escuta `chrome.storage.onChanged` para a primeira abertura. O módulo passa a gravar também o `protocolo` (falta em
   `MetadadosProcesso`). É o mesmo padrão que a capa já usa (`processo/src/capa/ponte.ts:criarFonteDeCache`).
2. **Documentos, protocolo e link de gravação: a árvore da janela de origem, ao vivo.** `window.opener` → `.top` →
   `#ifrArvore.contentDocument` (mesma origem), conferindo que o `id_procedimento` da árvore é o do editor; `lerArvore`/
   `lerDocumentosDaPagina` (sei-nucleo) dá documentos, protocolo, tipo, nível e o link assinado de `procedimento_alterar`. Se a janela
   de origem fechou ou mudou de processo: só o cache (sem documentos); "carregar a lista" vira botão (GET `procedimento_gerar_pdf`).
   Pastas fechadas: aviso de lista parcial + "carregar todos" por clique.
3. **Entrega ao mundo da página sem reescrever os recursos.** O lado isolado monta o objeto no formato que os recursos já leem
   (`propProcesso` adaptado de `MetadadosProcesso` com a regra das observações/tags de `ajaxDadosProcessoPro`, `listDocumentos`
   `{id_protocolo, nr_sei, documento}`, `listAtribuicaoProcesso` de `arrayListUsersSEI`) e entrega por `postMessage` com origem (o
   inverso do `seiProListas` do `init_db.js`) ou por atributo no `<html>`; o `pagina.js` grava `window.dadosProcessoPro` e dispara o
   que hoje o `arrayDadosIframeDocumentosPro` dispara (minuta automática, título). Num segundo passo, trocar a sondagem de 9 s por
   uma promessa do núcleo (`dadosDoProcesso()`).
4. **Gravações (Personalizados → Observações):** `alterarProcesso` (sei-nucleo) com o link de `procedimento_alterar` da árvore de
   origem, só no clique, no lugar de `updateDadosProcesso` (iframe). Sem árvore de origem: avisar que é preciso o processo aberto.
5. **Peças pequenas:** `getInteressadosProcesso` usa o `id_procedimento` da URL; marca d'água usa o título da janela; processo
   público usa o protocolo; título do editor sai do item 1+2.
6. **sessionStorage:** NÃO como fonte principal (é foto do momento do `window.open`, cota de 5 MB por origem, e hoje só funciona porque a
   cadeia grava antes do clique). Pode ficar como queda para o protocolo/documentos, gravada pelo módulo na aba do processo, desde que
   nunca para sigiloso.

### 4. Funções do `sei-functions-pro.js` (exclusivas Árvore/Controle + iframe): classificação por grupo

**Atenção — "COBERTA" vale para o pacote Lab** (`manifest.json`, `manifest_v2.json`, `manifest_seipro_v2.json`). Os whitelabels (`manifest_antaq*`, `antt*`, `cfq*`, `conab*`) e o `manifest_seipro.json` NÃO carregam `init_processo_arvore`, `init_grade_controle`, `init_acoes_lote`, `init_link_permanente` nem `init_editor` (o `manifest_seipro.json` só tem `init_historico`): lá o legado ainda é a única implementação, e "COBERTA" não autoriza apagar.

#### 4.0 Resumo numérico

| Classificação | Funções |
| --- | --- |
| COBERTA | 53 |
| PORTAR | 36 |
| INFRA | 27 |
| COBERTA parcial (grade-controle aberta) | 15 |
| MORTA após o corte da cadeia | 13 |
| FICA (sem TS, fora do escopo) | 12 |
| MORTA | 5 |
| MORTA (segue o grupo) | 1 |
| REMOCAO | 1 |
| **Total** | **163** |

| Dependência | Funções |
| --- | --- |
| usa o elemento #frmCheckerProcessoPro (E) | 31 |
| lê dadosProcessoPro/sessão (D) | 50 |

PORTAR por destino: `processo` (Enviar Processo, urgência nos formulários, Copiar para, URL amigável, upload, campos dinâmicos, reabrir pelo Enviar); `editor/src` (`updateDadosProcesso`, `getInteressadosProcesso`, título do editor); `grade-controle` (agrupar/datas/quadro, reabertura programada, não lido, favicon, especificação); `sei-nucleo/historico` ou `processo-historico` (`getDataRecebimentoPro`).

#### 4.1 Grupos

##### G1. Cadeia do iframe oculto (`dadosProcessoPro`) — `initDadosProcesso`, sem opção própria (só `disablequery` desliga) (18)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 3474 | `getListaAtribuicaoProcesso` | idem (modos processo/editor) | `checkDadosIframeProcessoPro` | MORTA após o corte | GET Atribuir → `listAtribuicaoProcesso`; substituto `sei-nucleo/dominio/opcoes.ts` (por clique) | D |
| 8410 | `getCheckerProcessoPro` | — | criador do iframe; chamado por ~20 funções (leitura e escrita) | INFRA (até migrar os escritores) | Cria `#frmCheckerProcessoPro`. Some só quando G1, G4, G12 (datas/kanban), `openDialogDoc`, `enableConsultasExtras` e `sticknoteUpdate` (arvore) deixarem de usá-lo | E |
| 8423 | `getDadosIframeProcessoPro` | `initDadosProcesso` (sem opção; não roda com `disablequery`) | `sei-pro.js:initDadosProcesso`, `sei-pro-projetos.js:completeEtapa` (REMOCAO), editor `boot.ts:76` | MORTA após o corte | Ponto de entrada da cadeia; substituto: loja/cache do módulo processo + árvore (Tarefa 2) | D E |
| 8434 | `checkDadosIframeProcessoPro` | idem | `getDadosIframeProcessoPro` | MORTA após o corte | Disparador das 5 leituras; com sigiloso remove o iframe | D E |
| 8458 | `getDadosPesquisaPro` | idem | `checkDadosIframeProcessoPro` | MORTA após o corte | GET `protocolo_pesquisar` → `tiposDocumentos`; substituto `sei-nucleo/dominio/opcoes.ts` (por clique) | D |
| 8474 | `getTypeSEI` | — | nenhum (só citada em `sei-nucleo/dominio/opcoes.ts`) | MORTA | Já sem chamador | D |
| 8534 | `getLisDocsProcessoPro` | `initDadosProcessoArvore` só em JANELA AUXILIAR | `sei-pro-arvore.js:initDadosProcessoArvore` | MORTA após o corte | GET `procedimento_gerar_pdf` na janela auxiliar; ninguém lê o resultado lá além da cópia de sessão | D |
| 8569 | `getDadosAndamentoPro` | idem | `getLinksArvorePro` | MORTA após o corte | GET histórico → `listAndamento` + `getDataRecebimentoPro`; substituto `sei-nucleo/dominio/historico.ts` / processo-historico | D |
| 8605 | `getDataRecebimentoPro` | — (alimenta `configDataRecebimentoPro`) | `getDadosHistoricoUrlPro`, `getDadosHistoricoPaginacao` (coleta de histórico do Controle/agrupar), `getDadosAndamentoPro` | PORTAR (sei-nucleo/historico ou processo-historico) | A capa nova lê `configDataRecebimentoPro`; o corte de G1 tira um dos dois alimentadores (o outro é G12) | D |
| 8660 | `getLinksProcessoPro` | idem | `checkDadosIframeProcessoPro` | MORTA após o corte | Lê os links da barra do iframe → `listLinks`; substituto: `lerArvore`/`funcoesProcesso` da árvore da tela | D |
| 8700 | `ajaxDadosDocumentosPro` | idem | `getDadosProcessoPro`, `getLisDocsProcessoPro` | MORTA após o corte | GET `procedimento_gerar_pdf` → `listDocumentosAssinados`; `favoritos/src/pagina/documentos.ts` já tem a paridade | D |
| 8724 | `ajaxDadosProcessoPro` | idem (+ `historicoproc` p/ `setHistoryProcessosPro`) | `getDadosProcessoPro` | MORTA após o corte | GET `procedimento_alterar` → `propProcesso`; substituto `sei-nucleo/dominio/processo.ts` (MetadadosProcesso/consultarDaArvore) e loja do processo. Chama `setTipoPrescricaoProcesso` (REMOCAO) e `updateTitlePage` | D |
| 8906 | `checkDadosIframeDocumentosPro` | idem | `ajaxDadosProcessoPro` → ... | MORTA após o corte | Abre todas as pastas no iframe → `listDocumentos`; modo `projeto` chama `updateSelectConcluirProjetoEtapa` (REMOCAO) | D E |
| 8925 | `arrayDadosIframeDocumentosPro` | idem | `ajaxDadosProcessoPro` → ... | MORTA após o corte | Abre todas as pastas no iframe → `listDocumentos`; modo `projeto` chama `updateSelectConcluirProjetoEtapa` (REMOCAO) | D E |
| 8947 | `getListDocumentosArvore` | — | `initCheckNaoAssinados` (cedida), `arrayDadosIframeDocumentosPro`, `getDocumentosActions` (cedida) | COBERTA | `sei-nucleo/src/dominio/arvore.ts` (`lerArvore`); morre com G1 e G7 | D |
| 10851 | `setHistoryProcessosPro` | `historicoproc` | `ajaxDadosProcessoPro` | COBERTA | `historico/` (cede por `data-seipro-historico`; presente também no `manifest_seipro.json`) | D |
| 10894 | `pullDadosProcessoSession` | — | ~15 consumidores legados (ver tabela) + declarados (não usados) em `ferramentas-pdf/src/ponte/sei-pro-ferramentaspdf.ts` | MORTA após o corte dos consumidores | Cópia em `sessionStorage` `dadosSessionProcessoPro` | D |
| 10904 | `setSessionProcessosPro` | — | ~15 consumidores legados (ver tabela) + declarados (não usados) em `ferramentas-pdf/src/ponte/sei-pro-ferramentaspdf.ts` | MORTA após o corte dos consumidores | Cópia em `sessionStorage` `dadosSessionProcessoPro` | D |

##### G2. Edição legada de dados do processo (INFOARVORE.md, DADOSPROCESSO.md; `infoarvore`) (12)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 788 | `decodificarEntidadesPro` | — | `getRemoverMarcador`, `sei-pro.js:addKanbanProc`, `sei-pro-arvore.js:getDataMarcadorProcesso` | INFRA | Ajudantes de marcador; seguem os chamadores |  |
| 1266 | `getIsProcUrgente` | — | `editDadosArvorePro_` | MORTA com G2 | Lê `propProcesso.txtDescricao` | D |
| 2611 | `editDadosArvorePro` | `infoarvore` (painel legado); `reaberturaprogramada` (Enviar) | painel legado `setDadosProcessoArvore`/`stylePanelArvore` (cedidos com o módulo) e `editDadosArvorePro_AcompEsp` ← `reabrirAoEnviarPro` (Enviar Processo, VIVO no Lab) | COBERTA (painéis/edição do módulo) — resta o caminho do Enviar | `processo/src/pagina/modais/*` + `sei-nucleo/processo.ts`. Lê `dadosProcessoPro.propProcesso` logo na 1ª linha: o "Reabrir processo em data certa" do Enviar quebra sem a cadeia → PORTAR esse ponto para `processo` (modal de acompanhamento já existe) | D |
| 2626 | `editDadosArvorePro_` | `infoarvore` (painel legado); `reaberturaprogramada` (Enviar) | painel legado `setDadosProcessoArvore`/`stylePanelArvore` (cedidos com o módulo) e `editDadosArvorePro_AcompEsp` ← `reabrirAoEnviarPro` (Enviar Processo, VIVO no Lab) | COBERTA (painéis/edição do módulo) — resta o caminho do Enviar | `processo/src/pagina/modais/*` + `sei-nucleo/processo.ts`. Lê `dadosProcessoPro.propProcesso` logo na 1ª linha: o "Reabrir processo em data certa" do Enviar quebra sem a cadeia → PORTAR esse ponto para `processo` (modal de acompanhamento já existe) | D |
| 3088 | `getRemoverMarcador` | — | `editDadosArvorePro_`, `automaticActions` (Enviar: "Remover marcadores", VIVO), painel legado (cedido) | PORTAR (processo, no Enviar Processo) / COBERTA no painel | `sei-nucleo/acoesProcesso.ts definirMarcador`; usa `linksArvore`, não a cadeia |  |
| 3212 | `normalizarNomeMarcadorPro` | — | `getRemoverMarcador`, `sei-pro.js:addKanbanProc`, `sei-pro-arvore.js:getDataMarcadorProcesso` | INFRA | Ajudantes de marcador; seguem os chamadores |  |
| 3219 | `getMarcadorCacheListagemPro` | — | `getRemoverMarcador`, `sei-pro.js:addKanbanProc`, `sei-pro-arvore.js:getDataMarcadorProcesso` | INFRA | Ajudantes de marcador; seguem os chamadores |  |
| 3558 | `getSelectHipoteseLegal` | — | `editDadosArvorePro_`, `changeSelectHipoteseLegal` (Ações em lote legado) | COBERTA | `sei-nucleo/dominio/opcoes.ts`, `processos-lote/src/sei/hipoteses.ts`; lê `propProcesso.urlHipoteseLegal` | D |
| 4395 | `configDatesSwitchChangeReabertura` | `reaberturaprogramada` | `editDadosArvorePro_` | COBERTA | `processo/src/pagina/modais/acompanhamento.ts`, `sei-nucleo/opcoes.ts` (grupos) |  |
| 4411 | `getHtmlFormAcompEspPro` | `reaberturaprogramada` | `editDadosArvorePro_` | COBERTA | `processo/src/pagina/modais/acompanhamento.ts`, `sei-nucleo/opcoes.ts` (grupos) |  |
| 4462 | `getListaGruposAcompEsp` | `reaberturaprogramada` | `editDadosArvorePro_` | COBERTA | `processo/src/pagina/modais/acompanhamento.ts`, `sei-nucleo/opcoes.ts` (grupos) |  |
| 8850 | `getHipoteseLegal` | — | `editDadosArvorePro_`, `changeSelectHipoteseLegal` (Ações em lote legado) | COBERTA | `sei-nucleo/dominio/opcoes.ts`, `processos-lote/src/sei/hipoteses.ts`; lê `propProcesso.urlHipoteseLegal` | D |

##### G3. Enviar Processo: remover marcador/atribuição, reabertura, não assinados (DOCSNAOASSINADOS.md; `naoassinados`, `reaberturaprogramada`) (5)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 3920 | `automaticActions` | idem; também urgência de documento/processo | `getActionsOnSendProcess`, `formControlerAlterarProcesso`, `confirmaDadosUrgencia` | PORTAR (processo / sei-nucleo acoesProcesso) | Fila de ações pós-envio via `updateDadosArvore` (iframe) | E |
| 3943 | `getActionsOnSendProcess` | sempre (Enviar Processo); `naoassinados`, `reaberturaprogramada` | `checkPageVisualizacao` (janela de topo) | PORTAR (processo) | Checkboxes "Remover marcadores/atribuição" e "Reabrir em data certa" no Enviar; o aviso de não assinados já cede (`data-seipro-processo-aviso`) |  |
| 4045 | `getAutomaticActions` | idem; também urgência de documento/processo | `getActionsOnSendProcess`, `formControlerAlterarProcesso`, `confirmaDadosUrgencia` | PORTAR (processo / sei-nucleo acoesProcesso) | Fila de ações pós-envio via `updateDadosArvore` (iframe) | E |
| 4490 | `initCheckNaoAssinados` | `naoassinados` | `getActionsOnSendProcess` (só sem `data-seipro-processo-aviso`), `openCheckNaoAssinados` | COBERTA | `processo/src/pagina/aviso/*`; legado só nos pacotes sem módulo | D |
| 4598 | `boxCheckNaoAssinados` | `naoassinados` | `getActionsOnSendProcess` (só sem `data-seipro-processo-aviso`), `openCheckNaoAssinados` | COBERTA | `processo/src/pagina/aviso/*`; legado só nos pacotes sem módulo | D |

##### G4. Escritores pelo iframe oculto e pontes chamadas pelo editor (7)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 2355 | `updateDadosProcesso` | — | `openCamposDinamicosForm` (topo) e editor `recursos/dados-processo.ts:294` (`w.updateDadosProcesso`, janela do editor) | PORTAR (editor + processo, via `sei-nucleo/processo.ts alterarProcesso`) | Lê `propProcesso.action` (URL de `procedimento_alterar`): sem a cadeia, as Observações pelo editor param | D E |
| 2382 | `getInteressadosProcesso` | "Escrita interativa" no editor (ESCRITAINTERATIVA.md) | editor `recursos/escrita-interativa.ts:298-325` (`w.getInteressadosProcesso`, janela do editor) | PORTAR (editor) | Tira o `id_procedimento` do `src` do `#frmCheckerProcessoPro` NA JANELA DO EDITOR; sem o iframe, não descobre o link de autocompletar (3 GET extras por cima). O id pode vir do `window.opener`/URL do editor | E |
| 3573 | `updateDadosArvore` | — | G2, G3, G5, `editFieldProc`, `sei-pro.js:getChangeTypeProc/addKanbanProc` (Controle), `sei-pro-atividades.js:getServerAtividades` (REMOCAO), `setMarcadorProcessoPro` | COBERTA (sei-nucleo `formulario/formulario.ts`, `processo.ts`, `acoesProcesso.ts`) — fica até migrar os chamadores | Escrevem carregando a tela no iframe oculto; NÃO leem `dadosProcessoPro`. Cortar a cadeia não as mata | E |
| 3592 | `updateDadosArvoreIframe` | — | G2, G3, G5, `editFieldProc`, `sei-pro.js:getChangeTypeProc/addKanbanProc` (Controle), `sei-pro-atividades.js:getServerAtividades` (REMOCAO), `setMarcadorProcessoPro` | COBERTA (sei-nucleo `formulario/formulario.ts`, `processo.ts`, `acoesProcesso.ts`) — fica até migrar os chamadores | Escrevem carregando a tela no iframe oculto; NÃO leem `dadosProcessoPro`. Cortar a cadeia não as mata | E |
| 3856 | `updateDadosArvoreMult` | — | G2, G3, G5, `editFieldProc`, `sei-pro.js:getChangeTypeProc/addKanbanProc` (Controle), `sei-pro-atividades.js:getServerAtividades` (REMOCAO), `setMarcadorProcessoPro` | COBERTA (sei-nucleo `formulario/formulario.ts`, `processo.ts`, `acoesProcesso.ts`) — fica até migrar os chamadores | Escrevem carregando a tela no iframe oculto; NÃO leem `dadosProcessoPro`. Cortar a cadeia não as mata | E |
| 3875 | `updateDadosArvoreMultIframe` | — | G2, G3, G5, `editFieldProc`, `sei-pro.js:getChangeTypeProc/addKanbanProc` (Controle), `sei-pro-atividades.js:getServerAtividades` (REMOCAO), `setMarcadorProcessoPro` | COBERTA (sei-nucleo `formulario/formulario.ts`, `processo.ts`, `acoesProcesso.ts`) — fica até migrar os chamadores | Escrevem carregando a tela no iframe oculto; NÃO leem `dadosProcessoPro`. Cortar a cadeia não as mata | E |
| 4436 | `updateDadosFormAdicionarPro` | — | `editDadosArvorePro_` | COBERTA (`sei-nucleo/acoesProcesso.ts`) | Morre com G2 | E |

##### G5. Urgência e Trancado (URGENTE.md) (8)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 1271 | `getIsProcTrancado` | — | nenhum | MORTA | — | D |
| 5149 | `formControlerAlterarProcesso` | sempre (Consultar/Alterar Processo) | `setHtmlProtocoloAlterar` (← `checkPageVisualizacao`) | PORTAR (processo) | Espelha a edição em `dadosProcessoPro`+sessão (dispensável sem a cadeia) e dispara andamento de urgência | D |
| 7216 | `addUrgenteProcessoPro` | menu "Adicionar ou Remover Urgência" | `actionToolbarPro`/painel legado (só sem módulo), `editDadosArvorePro_`, `initPanelPrescricaoProcesso` (REMOCAO) | COBERTA | `sei-nucleo/processo.ts` + `processo` menuDoc; lê/grava `propProcesso.txtDescricao` | D |
| 7234 | `addTrancadoProcessoPro` | só Lab (`(TRANCADO)`) | painel legado `setDadosProcessoArvore` (cedido) | COBERTA | `processo` (`usaTrancado` em `pagina/main.ts`) | D |
| 12374 | `getCampoMarcaPro` | sempre (formulários de documento/processo) | `setNewDocDefault`, `setNewProcDefault`, `setHtmlProtocoloAlterar` | PORTAR (processo, formulários na visualização) | Marca "(URGENTE)" em `#txtNumero`/`#txtDescricao` |  |
| 12382 | `addUrgentPro` | sempre (formulários de documento/processo) | `setNewDocDefault`, `setNewProcDefault`, `setHtmlProtocoloAlterar` | PORTAR (processo, formulários na visualização) | Marca "(URGENTE)" em `#txtNumero`/`#txtDescricao` |  |
| 12512 | `formControlerAlterarDocumento` | idem | `setNewDocDefault`/`setNewProcDefault` | PORTAR (processo) | Registra andamento de urgência via `updateDadosArvore`; a leitura de `dadosProcessoPro` é resto (só copia `propProcesso` da sessão; o uso está comentado) | D |
| 12515 | `confirmaDadosUrgencia` | idem | `setNewDocDefault`/`setNewProcDefault` | PORTAR (processo) | Registra andamento de urgência via `updateDadosArvore`; a leitura de `dadosProcessoPro` é resto (só copia `propProcesso` da sessão; o uso está comentado) | D |

##### G6. Capa, Gantt e histórico legados (CAPAPROCESSO.md, HISTORICOPROC.md) (7)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 6015 | `initBlocoProcessoHistorico` | — | `setCapaProcesso`, painel legado (ambos cedidos) | COBERTA | `sei-nucleo/dominio/painelProcesso.ts` | D |
| 6033 | `getBlocoProcessoHistorico` | — | `setCapaProcesso`, painel legado (ambos cedidos) | COBERTA | `sei-nucleo/dominio/painelProcesso.ts` | D |
| 6059 | `initGanttHistoryProc` | link "Histórico de tramitação" da capa legada | `setCapaProcesso` (cedida) | COBERTA | `processo/src/gantt` + `sei-nucleo/passagens.ts` (cede por `data-seipro-processo-gantt`) | D |
| 6094 | `getGanttHistoryProc` | link "Histórico de tramitação" da capa legada | `setCapaProcesso` (cedida) | COBERTA | `processo/src/gantt` + `sei-nucleo/passagens.ts` (cede por `data-seipro-processo-gantt`) | D |
| 9124 | `initMergeAllAndamentosProcesso` | — | nenhum | MORTA | — | D |
| 9139 | `mergeAllAndamentosProcesso` | — | G3 não assinados, G6, G7 (todos cedidos no Lab) | COBERTA | `processo-historico`/`sei-nucleo/historico.ts`; MORTA no Lab | D |
| 10220 | `setCapaProcesso` | sempre (capa legada) | `setDadosProcessoArvoreEfeitosPro`, painel legado, `sei-pro-visualizacao.js` | COBERTA | `processo/src/capa` (cede por `data-seipro-processo-capa`) | D |

##### G7. Ações em lote (ACOESEMLOTE.md; `acoesemlote`) (6)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 9218 | `batchActionsPro` | `acoesemlote` (ACOESEMLOTE.md) | menu legado/`appendIconBatchActions`/`seipro-processo-menu` | COBERTA | `acoes-lote/src` (cede por `data-seipro-acoes-lote`); legado só sem módulo | D E |
| 9438 | `getBatchActionsPro` | `acoesemlote` (ACOESEMLOTE.md) | menu legado/`appendIconBatchActions`/`seipro-processo-menu` | COBERTA | `acoes-lote/src` (cede por `data-seipro-acoes-lote`); legado só sem módulo | D E |
| 9776 | `fillDocumentosActionsPro` | `acoesemlote` (ACOESEMLOTE.md) | menu legado/`appendIconBatchActions`/`seipro-processo-menu` | COBERTA | `acoes-lote/src` (cede por `data-seipro-acoes-lote`); legado só sem módulo | D E |
| 9803 | `refreshDocumentosActionsPro` | `acoesemlote` (ACOESEMLOTE.md) | menu legado/`appendIconBatchActions`/`seipro-processo-menu` | COBERTA | `acoes-lote/src` (cede por `data-seipro-acoes-lote`); legado só sem módulo | D E |
| 9818 | `getDocumentosActions` | `acoesemlote` (ACOESEMLOTE.md) | menu legado/`appendIconBatchActions`/`seipro-processo-menu` | COBERTA | `acoes-lote/src` (cede por `data-seipro-acoes-lote`); legado só sem módulo | D E |
| 10057 | `setAppendIconsDocumentosActions` | `acoesemlote` (ACOESEMLOTE.md) | menu legado/`appendIconBatchActions`/`seipro-processo-menu` | COBERTA | `acoes-lote/src` (cede por `data-seipro-acoes-lote`); legado só sem módulo | D E |

##### G8. Menu rápido da árvore e personalização (MENURAPIDO.md, DUPLICARDOC.md, COPIARDOC.md; `menurapido`) (13)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 5364 | `initCheckDadosProcesso` | "Duplicar documento" (DUPLICARDOC.md) | `initSeiProArvore` (sempre) | COBERTA | `processo/menuDoc/servicos.ts` + `sei-nucleo/documento.ts duplicarDocumento`; no Lab vira no-op (sem `currentCloneDoc`) |  |
| 5375 | `getCheckDadosProcesso` | "Duplicar documento" (DUPLICARDOC.md) | `initSeiProArvore` (sempre) | COBERTA | `processo/menuDoc/servicos.ts` + `sei-nucleo/documento.ts duplicarDocumento`; no Lab vira no-op (sem `currentCloneDoc`) |  |
| 6968 | `configFlashMenuTrPro` | `menurapido` (MENURAPIDO.md) | `actionToolbarPro`, evento `seipro-processo-menu` | COBERTA | `processo/src/pagina/personalizar/*` |  |
| 6984 | `abrirPersonalizarMenuNovoPro` | idem | `configFlashMenuPro` | INFRA (ponte) | Some junto com `configFlashMenuPro` |  |
| 6998 | `configFlashMenuPro` | `menurapido` (MENURAPIDO.md) | `actionToolbarPro`, evento `seipro-processo-menu` | COBERTA | `processo/src/pagina/personalizar/*` |  |
| 7179 | `changeFlashMenuGeneralPro` | `menurapido` (MENURAPIDO.md) | `actionToolbarPro`, evento `seipro-processo-menu` | COBERTA | `processo/src/pagina/personalizar/*` |  |
| 7193 | `changeFlashMenuPro` | `menurapido` (MENURAPIDO.md) | `actionToolbarPro`, evento `seipro-processo-menu` | COBERTA | `processo/src/pagina/personalizar/*` |  |
| 7251 | `dialogCopyNewDoc` | menu "Copiar para..." | `callActionsArvore` e evento do menu do módulo (VIVO no Lab) | PORTAR (processo) | Deixado no legado de propósito (README); lê `objProcessosUnidadePro` |  |
| 7286 | `appendAutocompleteProc` | menu "Copiar para..." | `callActionsArvore` e evento do menu do módulo (VIVO no Lab) | PORTAR (processo) | Deixado no legado de propósito (README); lê `objProcessosUnidadePro` |  |
| 7542 | `targetIfrVisualizacaoPro` | `menurapido` | `actionToolbarPro` (só sem módulo) | COBERTA | `processo` menuDoc + `sei-nucleo/processo.ts` (concluir/reabrir) |  |
| 7552 | `getIframeAcaoVisualizacaoPro` | `menurapido` | `actionToolbarPro` (só sem módulo) | COBERTA | `processo` menuDoc + `sei-nucleo/processo.ts` (concluir/reabrir) |  |
| 7562 | `execIncluirEmBlocoPro` | `menurapido` | `actionToolbarPro` (só sem módulo) | COBERTA | `processo` menuDoc + `sei-nucleo/processo.ts` (concluir/reabrir) |  |
| 7565 | `execConcluirReabrirProcessoPro` | `menurapido` | `actionToolbarPro` (só sem módulo) | COBERTA | `processo` menuDoc + `sei-nucleo/processo.ts` (concluir/reabrir) |  |

##### G9. Título e URL amigável (TITULOPAGINA.md, URLAMIGAVEL.md; `urlamigavel`) (3)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 5308 | `setClickUrlAmigavel` | `urlamigavel` (URLAMIGAVEL.md) | `updateTitlePage`, `initSeiProArvore` | PORTAR (processo) | Número do processo pode vir da árvore (`lerArvore`); `ferramentas-pdf/ponte/processoAberto.ts` já contorna o efeito | D |
| 10957 | `updateTitlePage` | título (TITULOPAGINA.md); modo `editor` | `ajaxDadosProcessoPro`, `sei-pro-arvore.js:initDadosProcessoArvoreSession`; modo editor pelo editor | COBERTA (modo processo: `processo/src/pagina/titulo.ts`) / PORTAR (modo editor → editor/src) | Lê `propProcesso.txtDescricao/hdnProtocoloFormatado` | D |
| 10977 | `updateUrlPage` | `urlamigavel` (URLAMIGAVEL.md) | `updateTitlePage`, `initSeiProArvore` | PORTAR (processo) | Número do processo pode vir da árvore (`lerArvore`); `ferramentas-pdf/ponte/processoAberto.ts` já contorna o efeito | D |

##### G10. Upload pela árvore (UPLOADDOCS.md; `uploaddocsexternos`) (5)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 1276 | `dropzoneCancelInfo` | `uploaddocsexternos` (UPLOADDOCS.md) | `sei-pro-arvore.js` (`loadUploadArvore`, `submitUploadArvore`, `getInfoArvoreLastDoc`, `dropzoneAlertBoxInfo`), `sei-pro.js` upload | PORTAR (processo; `ferramentas-pdf/ponte/enviarDocumento.ts` já repete as regras do `hdnAnexos`) | Upload pela árvore ainda é legado |  |
| 1283 | `encodeUrlUploadArvore` | `uploaddocsexternos` (UPLOADDOCS.md) | `sei-pro-arvore.js` (`loadUploadArvore`, `submitUploadArvore`, `getInfoArvoreLastDoc`, `dropzoneAlertBoxInfo`), `sei-pro.js` upload | PORTAR (processo; `ferramentas-pdf/ponte/enviarDocumento.ts` já repete as regras do `hdnAnexos`) | Upload pela árvore ainda é legado |  |
| 2315 | `scrollToElementArvore` | `uploaddocsexternos` (UPLOADDOCS.md) | `sei-pro-arvore.js` (`loadUploadArvore`, `submitUploadArvore`, `getInfoArvoreLastDoc`, `dropzoneAlertBoxInfo`), `sei-pro.js` upload | PORTAR (processo; `ferramentas-pdf/ponte/enviarDocumento.ts` já repete as regras do `hdnAnexos`) | Upload pela árvore ainda é legado |  |
| 2515 | `escolherTipoUploadArvorePro` | `uploaddocsexternos` (UPLOADDOCS.md) | `sei-pro-arvore.js` (`loadUploadArvore`, `submitUploadArvore`, `getInfoArvoreLastDoc`, `dropzoneAlertBoxInfo`), `sei-pro.js` upload | PORTAR (processo; `ferramentas-pdf/ponte/enviarDocumento.ts` já repete as regras do `hdnAnexos`) | Upload pela árvore ainda é legado |  |
| 12344 | `noNotifyPro` | `uploaddocsexternos` (UPLOADDOCS.md) | `sei-pro-arvore.js` (`loadUploadArvore`, `submitUploadArvore`, `getInfoArvoreLastDoc`, `dropzoneAlertBoxInfo`), `sei-pro.js` upload | PORTAR (processo; `ferramentas-pdf/ponte/enviarDocumento.ts` já repete as regras do `hdnAnexos`) | Upload pela árvore ainda é legado |  |

##### G11. Campos dinâmicos de formulário (sem opção) (2)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 1239 | `getNumProcesso` | sempre (documento formulário na visualização) | `appendIconDynamicField` ← `insertIconDynamicField` ← `sei-pro-visualizacao.js` | PORTAR (processo) | Lê `propProcesso.txaObservacoes` e grava via `updateDadosProcesso` (`propProcesso.action`): depende da cadeia; `getNumProcesso` só usa `dadosProcessoPro` sem `#ifrArvore` | D |
| 2571 | `openCamposDinamicosForm` | sempre (documento formulário na visualização) | `appendIconDynamicField` ← `insertIconDynamicField` ← `sei-pro-visualizacao.js` | PORTAR (processo) | Lê `propProcesso.txaObservacoes` e grava via `updateDadosProcesso` (`propProcesso.action`): depende da cadeia; `getNumProcesso` só usa `dadosProcessoPro` sem `#ifrArvore` | D |

##### G12. Controle de Processos: agrupar lista, datas e quadro (AGRUPAR.md, GRADECONTROLE.md; `agruparlista`) (14)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 1657 | `extractAllTextBetweenQuotes` | `agruparlista` (quadro, tipo, edição, CSV, cronômetro) | `sei-pro.js` (`addKanbanProc`, `dialogChangeTypeProc`, `getTableOnTag`, `getTableProcessosCSV`, `setTimeTest`) | COBERTA parcial (grade-controle + `sei-nucleo/opcoes.ts`) | Legado vivo enquanto a grade não estiver aberta |  |
| 1943 | `pad` | `agruparlista` (quadro, tipo, edição, CSV, cronômetro) | `sei-pro.js` (`addKanbanProc`, `dialogChangeTypeProc`, `getTableOnTag`, `getTableProcessosCSV`, `setTimeTest`) | COBERTA parcial (grade-controle + `sei-nucleo/opcoes.ts`) | Legado vivo enquanto a grade não estiver aberta |  |
| 3377 | `getAjaxListaAtribuicao` | `agruparlista` Quadro por usuário | `sei-pro.js:addKanbanProc` | COBERTA parcial (grade-controle `ui/quadro.ts`) | Carrega `procedimento_trabalhar` no iframe oculto para ler os usuários | E |
| 3388 | `getAjaxListaMarcador` | `agruparlista` (quadro, tipo, edição, CSV, cronômetro) | `sei-pro.js` (`addKanbanProc`, `dialogChangeTypeProc`, `getTableOnTag`, `getTableProcessosCSV`, `setTimeTest`) | COBERTA parcial (grade-controle + `sei-nucleo/opcoes.ts`) | Legado vivo enquanto a grade não estiver aberta |  |
| 3422 | `editFieldProc` | `agruparlista` (quadro, tipo, edição, CSV, cronômetro) | `sei-pro.js` (`addKanbanProc`, `dialogChangeTypeProc`, `getTableOnTag`, `getTableProcessosCSV`, `setTimeTest`) | COBERTA parcial (grade-controle + `sei-nucleo/opcoes.ts`) | Legado vivo enquanto a grade não estiver aberta |  |
| 5328 | `getDadosProcedimentosControlar` | `agruparlista` (AGRUPAR.md), grupos por data/acompanhamento | `sei-pro.js:initUpdateGroupTable` | COBERTA parcial (grade-controle, só com a grade aberta) / PORTAR o resto para grade-controle | Roda `pesquisa_agrupamento` no iframe oculto e coleta histórico de cada processo → `configDataRecebimentoPro`. Usa o ELEMENTO, não `dadosProcessoPro` | E |
| 5342 | `newTabDadosProcedimentosControlar` | `agruparlista` (AGRUPAR.md), grupos por data/acompanhamento | `sei-pro.js:initUpdateGroupTable` | COBERTA parcial (grade-controle, só com a grade aberta) / PORTAR o resto para grade-controle | Roda `pesquisa_agrupamento` no iframe oculto e coleta histórico de cada processo → `configDataRecebimentoPro`. Usa o ELEMENTO, não `dadosProcessoPro` | E |
| 5352 | `observeNewTabDados` | `agruparlista` (AGRUPAR.md), grupos por data/acompanhamento | `sei-pro.js:initUpdateGroupTable` | COBERTA parcial (grade-controle, só com a grade aberta) / PORTAR o resto para grade-controle | Roda `pesquisa_agrupamento` no iframe oculto e coleta histórico de cada processo → `configDataRecebimentoPro`. Usa o ELEMENTO, não `dadosProcessoPro` | E |
| 5387 | `initCheckDadosProcedimentos` | `agruparlista` (AGRUPAR.md), grupos por data/acompanhamento | `sei-pro.js:initUpdateGroupTable` | COBERTA parcial (grade-controle, só com a grade aberta) / PORTAR o resto para grade-controle | Roda `pesquisa_agrupamento` no iframe oculto e coleta histórico de cada processo → `configDataRecebimentoPro`. Usa o ELEMENTO, não `dadosProcessoPro` | E |
| 5415 | `cleanPageProgress` | `agruparlista` (AGRUPAR.md), grupos por data/acompanhamento | `sei-pro.js:initUpdateGroupTable` | COBERTA parcial (grade-controle, só com a grade aberta) / PORTAR o resto para grade-controle | Roda `pesquisa_agrupamento` no iframe oculto e coleta histórico de cada processo → `configDataRecebimentoPro`. Usa o ELEMENTO, não `dadosProcessoPro` | E |
| 5450 | `setProcessGroupTable` | `agruparlista` (AGRUPAR.md), grupos por data/acompanhamento | `sei-pro.js:initUpdateGroupTable` | COBERTA parcial (grade-controle, só com a grade aberta) / PORTAR o resto para grade-controle | Roda `pesquisa_agrupamento` no iframe oculto e coleta histórico de cada processo → `configDataRecebimentoPro`. Usa o ELEMENTO, não `dadosProcessoPro` | E |
| 5473 | `cancelDadosProcedimentosControlar` | `agruparlista` (AGRUPAR.md), grupos por data/acompanhamento | `sei-pro.js:initUpdateGroupTable` | COBERTA parcial (grade-controle, só com a grade aberta) / PORTAR o resto para grade-controle | Roda `pesquisa_agrupamento` no iframe oculto e coleta histórico de cada processo → `configDataRecebimentoPro`. Usa o ELEMENTO, não `dadosProcessoPro` | E |
| 5495 | `breakDadosProcedimentosControlar` | `agruparlista` (AGRUPAR.md), grupos por data/acompanhamento | `sei-pro.js:initUpdateGroupTable` | COBERTA parcial (grade-controle, só com a grade aberta) / PORTAR o resto para grade-controle | Roda `pesquisa_agrupamento` no iframe oculto e coleta histórico de cada processo → `configDataRecebimentoPro`. Usa o ELEMENTO, não `dadosProcessoPro` | E |
| 8385 | `initListTypesSEI` | `agruparlista` (quadro, tipo, edição, CSV, cronômetro) | `sei-pro.js` (`addKanbanProc`, `dialogChangeTypeProc`, `getTableOnTag`, `getTableProcessosCSV`, `setTimeTest`) | COBERTA parcial (grade-controle + `sei-nucleo/opcoes.ts`) | Legado vivo enquanto a grade não estiver aberta |  |

##### G13. Controle de Processos: reabertura programada (REABRIRPROCESSOS.md; `reaberturaprogramada`) (11)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 2000 | `setIconLoadinBtnSEI` | — | `getProcessoNaoLido`, `checkDadosAcompEspecial` | INFRA | Segue os chamadores |  |
| 4093 | `getListAcompanhamentoEspecial` | `reaberturaprogramada` (REABRIRPROCESSOS.md) | `sei-pro.js:initSeiPro/initNewBtnHome` (Controle); `getListAcompanhamentoEspecial` também pelo painel legado, `checkReleituraAcompEspUnidadeArvorePro` e agrupar | PORTAR (grade-controle ou módulo próprio; `sei-nucleo/processo.ts` já reabre, `painelProcesso.ts` já lê a lista) | Execução periódica da reabertura só existe no legado; a configuração já está no módulo processo |  |
| 4104 | `ajaxListAcompanhamentoEspecial` | `reaberturaprogramada` (REABRIRPROCESSOS.md) | `sei-pro.js:initSeiPro/initNewBtnHome` (Controle); `getListAcompanhamentoEspecial` também pelo painel legado, `checkReleituraAcompEspUnidadeArvorePro` e agrupar | PORTAR (grade-controle ou módulo próprio; `sei-nucleo/processo.ts` já reabre, `painelProcesso.ts` já lê a lista) | Execução periódica da reabertura só existe no legado; a configuração já está no módulo processo |  |
| 4119 | `postListAcompanhamentoEspecial` | `reaberturaprogramada` (REABRIRPROCESSOS.md) | `sei-pro.js:initSeiPro/initNewBtnHome` (Controle); `getListAcompanhamentoEspecial` também pelo painel legado, `checkReleituraAcompEspUnidadeArvorePro` e agrupar | PORTAR (grade-controle ou módulo próprio; `sei-nucleo/processo.ts` já reabre, `painelProcesso.ts` já lê a lista) | Execução periódica da reabertura só existe no legado; a configuração já está no módulo processo |  |
| 4150 | `saveListAcompanhamentoEspecial` | `reaberturaprogramada` (REABRIRPROCESSOS.md) | `sei-pro.js:initSeiPro/initNewBtnHome` (Controle); `getListAcompanhamentoEspecial` também pelo painel legado, `checkReleituraAcompEspUnidadeArvorePro` e agrupar | PORTAR (grade-controle ou módulo próprio; `sei-nucleo/processo.ts` já reabre, `painelProcesso.ts` já lê a lista) | Execução periódica da reabertura só existe no legado; a configuração já está no módulo processo |  |
| 4206 | `finalizarListAcompanhamentoEspecial` | `reaberturaprogramada` (REABRIRPROCESSOS.md) | `sei-pro.js:initSeiPro/initNewBtnHome` (Controle); `getListAcompanhamentoEspecial` também pelo painel legado, `checkReleituraAcompEspUnidadeArvorePro` e agrupar | PORTAR (grade-controle ou módulo próprio; `sei-nucleo/processo.ts` já reabre, `painelProcesso.ts` já lê a lista) | Execução periódica da reabertura só existe no legado; a configuração já está no módulo processo |  |
| 4217 | `checkDadosAcompEspecial` | `reaberturaprogramada` (REABRIRPROCESSOS.md) | `sei-pro.js:initSeiPro/initNewBtnHome` (Controle); `getListAcompanhamentoEspecial` também pelo painel legado, `checkReleituraAcompEspUnidadeArvorePro` e agrupar | PORTAR (grade-controle ou módulo próprio; `sei-nucleo/processo.ts` já reabre, `painelProcesso.ts` já lê a lista) | Execução periódica da reabertura só existe no legado; a configuração já está no módulo processo |  |
| 4247 | `goReaberturaProcesso` | `reaberturaprogramada` (REABRIRPROCESSOS.md) | `sei-pro.js:initSeiPro/initNewBtnHome` (Controle); `getListAcompanhamentoEspecial` também pelo painel legado, `checkReleituraAcompEspUnidadeArvorePro` e agrupar | PORTAR (grade-controle ou módulo próprio; `sei-nucleo/processo.ts` já reabre, `painelProcesso.ts` já lê a lista) | Execução periódica da reabertura só existe no legado; a configuração já está no módulo processo |  |
| 4278 | `dialogReaberturaProcesso` | `reaberturaprogramada` (REABRIRPROCESSOS.md) | `sei-pro.js:initSeiPro/initNewBtnHome` (Controle); `getListAcompanhamentoEspecial` também pelo painel legado, `checkReleituraAcompEspUnidadeArvorePro` e agrupar | PORTAR (grade-controle ou módulo próprio; `sei-nucleo/processo.ts` já reabre, `painelProcesso.ts` já lê a lista) | Execução periódica da reabertura só existe no legado; a configuração já está no módulo processo |  |
| 4343 | `checkReaberturaProcesso` | `reaberturaprogramada` (REABRIRPROCESSOS.md) | `sei-pro.js:initSeiPro/initNewBtnHome` (Controle); `getListAcompanhamentoEspecial` também pelo painel legado, `checkReleituraAcompEspUnidadeArvorePro` e agrupar | PORTAR (grade-controle ou módulo próprio; `sei-nucleo/processo.ts` já reabre, `painelProcesso.ts` já lê a lista) | Execução periódica da reabertura só existe no legado; a configuração já está no módulo processo |  |
| 4362 | `reopenProcessAjax` | `reaberturaprogramada` (REABRIRPROCESSOS.md) | `sei-pro.js:initSeiPro/initNewBtnHome` (Controle); `getListAcompanhamentoEspecial` também pelo painel legado, `checkReleituraAcompEspUnidadeArvorePro` e agrupar | PORTAR (grade-controle ou módulo próprio; `sei-nucleo/processo.ts` já reabre, `painelProcesso.ts` já lê a lista) | Execução periódica da reabertura só existe no legado; a configuração já está no módulo processo |  |

##### G14. Controle de Processos: outras opções (`especificaprocesso`, `nomesusuarios`, `contadoricone`, `marcar_naolido`, `ordernartabela`) (8)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 2106 | `setSortDivPanel` | — | `initSortDivPanel`, `changePanelSortPro` | MORTA | `setSortDivPanel` tem `return` na 1ª linha (aposentada pelo `ordem-paineis`); `controleSortDivPanel` só é chamada depois do `return` |  |
| 2140 | `controleSortDivPanel` | — | `initSortDivPanel`, `changePanelSortPro` | MORTA | `setSortDivPanel` tem `return` na 1ª linha (aposentada pelo `ordem-paineis`); `controleSortDivPanel` só é chamada depois do `return` |  |
| 2285 | `corrigeTableSEI` | `ordernartabela` (ORDENARTABELA.md) | `sei-pro.js:initTableSorterHome`, `sei-pro-all.js:initTableSorter` | INFRA (fica) | Também fora do Controle |  |
| 3633 | `viewEspecifacaoProcesso` | `especificaprocesso` (ESPECIFICACAOPROCESSO.md) | `sei-pro.js:initViewEspecifacaoProcesso` | PORTAR (grade-controle) / fica | Tabela nativa |  |
| 3685 | `fullnameAtribuicao` | `nomesusuarios` (NOMESUSUARIOS.md) | `sei-pro.js:initFullnameAtribuicao` | COBERTA parcial (grade-controle lê `nomesusuarios`) | Tabela nativa sem a grade |  |
| 3693 | `getProcessoNaoLido` | `marcar_naolido` (NAOLIDO.md) | `sei-pro.js:getNewTabProcesso` | PORTAR (grade-controle, com `sei-nucleo/tramitacao.ts enviarProcesso`) | 3 GET + POST por processo |  |
| 4016 | `getFaviconNrProcesso` | `contadoricone` (CONTADORPROCESSOICONE.md) | `sei-pro.js:initFaviconNrProcesso` | PORTAR (grade-controle) / fica | — |  |
| 10814 | `setSortLocaleCompare` | `ordernartabela` (ORDENARTABELA.md) | `sei-pro.js:initTableSorterHome`, `sei-pro-all.js:initTableSorter` | INFRA (fica) | Também fora do Controle |  |

##### G15. Pesquisa por link permanente (LINKPERMANENTE.md) (5)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 13415 | `loopIDProtocoloSEI` | menu "Pesquisar link permanente" (LINKPERMANENTE.md) | `sei-pro-all.js:insertNewLinksMenu` | COBERTA | `link-permanente/` (cede por `data-seipro-link-permanente`) |  |
| 13451 | `initBoxSearchProtocoloSEI` | menu "Pesquisar link permanente" (LINKPERMANENTE.md) | `sei-pro-all.js:insertNewLinksMenu` | COBERTA | `link-permanente/` (cede por `data-seipro-link-permanente`) |  |
| 13504 | `initSearchProtocoloSEI` | menu "Pesquisar link permanente" (LINKPERMANENTE.md) | `sei-pro-all.js:insertNewLinksMenu` | COBERTA | `link-permanente/` (cede por `data-seipro-link-permanente`) |  |
| 13521 | `cleanSearchProtocoloSEI` | menu "Pesquisar link permanente" (LINKPERMANENTE.md) | `sei-pro-all.js:insertNewLinksMenu` | COBERTA | `link-permanente/` (cede por `data-seipro-link-permanente`) |  |
| 13531 | `appendSearchProtocoloSEI` | menu "Pesquisar link permanente" (LINKPERMANENTE.md) | `sei-pro-all.js:insertNewLinksMenu` | COBERTA | `link-permanente/` (cede por `data-seipro-link-permanente`) |  |

##### G16. Fora do domínio Árvore/Controle (topo, estilo, menu, pesquisa, SEI 3) (22)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 1668 | `appendDebugReport` | erro de página fora do Lab | `sei-pro-all.js:initSeiProAll` (`window.onerror`) | INFRA | — |  |
| 5954 | `cancelarPaginacaoPro` | `removepaginacao` (REMOVERPAGINACAO.md) | `sei-pro-all.js:initRemovePaginacaoAll`, `initTablePaginacaoHistorico` | fica (sem TS) | Listas de acompanhamento/sobrestamento/histórico |  |
| 5957 | `getTablePaginacao` | `removepaginacao` (REMOVERPAGINACAO.md) | `sei-pro-all.js:initRemovePaginacaoAll`, `initTablePaginacaoHistorico` | fica (sem TS) | Listas de acompanhamento/sobrestamento/histórico |  |
| 6266 | `cancelTablePaginacao` | `removepaginacao` (REMOVERPAGINACAO.md) | `sei-pro-all.js:initRemovePaginacaoAll`, `initTablePaginacaoHistorico` | fica (sem TS) | Listas de acompanhamento/sobrestamento/histórico |  |
| 6923 | `setOrderMenuSEISortable` | `ordenarmenu` (ORDERNARMENU.md) | `sei-pro-all.js:insertNewLinksMenu` | fica (sem TS; candidata menu-suspenso) | Fora do domínio |  |
| 6933 | `saveOrderMenuSEISortable` | `ordenarmenu` (ORDERNARMENU.md) | `sei-pro-all.js:insertNewLinksMenu` | fica (sem TS; candidata menu-suspenso) | Fora do domínio |  |
| 6939 | `initMenuSEISortable` | `ordenarmenu` (ORDERNARMENU.md) | `sei-pro-all.js:insertNewLinksMenu` | fica (sem TS; candidata menu-suspenso) | Fora do domínio |  |
| 6950 | `menuSEISortable` | `ordenarmenu` (ORDERNARMENU.md) | `sei-pro-all.js:insertNewLinksMenu` | fica (sem TS; candidata menu-suspenso) | Fora do domínio |  |
| 11886 | `openDialogAnexo` | visualização rápida na Pesquisa | `sei-pro-all.js:abrirAnexoRapidoPro` | fica | Fora do domínio |  |
| 11930 | `openDialogDoc` | Pesquisa (abrir/baixar documento) + Atividades/Prescrições | `openSEINrPro`, `sei-pro-all.js:downloadAllDocsSearch`, `sei-pro-atividades.js` (5), `sei-pro-prescricoes.js:getCtrPrescricao` | fica (parte REMOCAO) | Usa o iframe oculto só para BAIXAR o HTML (`forceDownload`) | E |
| 12456 | `setNewProcDefault` | `newdocdefault`, `newdocnivel`, `newdocsigilo`, `newproc_selfunidade` (VALDEFAULT.md) | `sei-pro-all.js:initNewProcDefault` (só SEI 3, `!isNewSEI`) | fica (sem TS) | — |  |
| 12994 | `openStyleBoxSlimPro` | estilo antigo (ESTILOAVANCADO.md) | `sei-pro-all.js:initSlimPro/initStyleBoxSlimPro` | COBERTA (estilo-avancado cede por `data-spro-estilo2`) | Legado nos pacotes sem `init_estilo.js` |  |
| 12997 | `openStyleBoxSlimPro_` | estilo antigo (ESTILOAVANCADO.md) | `sei-pro-all.js:initSlimPro/initStyleBoxSlimPro` | COBERTA (estilo-avancado cede por `data-spro-estilo2`) | Legado nos pacotes sem `init_estilo.js` |  |
| 13064 | `changeSlimPro` | estilo antigo (ESTILOAVANCADO.md) | `sei-pro-all.js:initSlimPro/initStyleBoxSlimPro` | COBERTA (estilo-avancado cede por `data-spro-estilo2`) | Legado nos pacotes sem `init_estilo.js` |  |
| 13081 | `_setColorSlimPro` | estilo antigo (ESTILOAVANCADO.md) | `sei-pro-all.js:initSlimPro/initStyleBoxSlimPro` | COBERTA (estilo-avancado cede por `data-spro-estilo2`) | Legado nos pacotes sem `init_estilo.js` |  |
| 13086 | `setColorSlimPro` | estilo antigo (ESTILOAVANCADO.md) | `sei-pro-all.js:initSlimPro/initStyleBoxSlimPro` | COBERTA (estilo-avancado cede por `data-spro-estilo2`) | Legado nos pacotes sem `init_estilo.js` |  |
| 13155 | `setIconLabel` | estilo antigo (ESTILOAVANCADO.md) | `sei-pro-all.js:initSlimPro/initStyleBoxSlimPro` | COBERTA (estilo-avancado cede por `data-spro-estilo2`) | Legado nos pacotes sem `init_estilo.js` |  |
| 13163 | `setBtnRight` | estilo antigo (ESTILOAVANCADO.md) | `sei-pro-all.js:initSlimPro/initStyleBoxSlimPro` | COBERTA (estilo-avancado cede por `data-spro-estilo2`) | Legado nos pacotes sem `init_estilo.js` |  |
| 13171 | `initToolbarOnTop` | sempre (ícone modo escuro; barra fixa) | `sei-pro-all.js:initSlimPro/initStyleBoxSlimPro`, `openStyleBoxSlimPro_` | INFRA (fica) | Fora do domínio Árvore/Controle |  |
| 13214 | `getUnidadesPermissaoSEI` | `trocaunidade` | `sei-pro-all.js:initCaixaSelecaoUnidadesSEI` | fica (sem TS) | Fora do domínio |  |
| 13277 | `setSelectUnidadePro` | `trocaunidade` | `sei-pro-all.js:initCaixaSelecaoUnidadesSEI` | fica (sem TS) | Fora do domínio |  |
| 13300 | `setDarkModePro` | sempre (ícone modo escuro; barra fixa) | `sei-pro-all.js:initSlimPro/initStyleBoxSlimPro`, `openStyleBoxSlimPro_` | INFRA (fica) | Fora do domínio Árvore/Controle |  |

##### G17. Infraestrutura que fica (16)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 118 | `resolverDivComandosPro` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 541 | `setSeiVersionPro` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 1102 | `htmlCruPro` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 1130 | `literalInlinePro` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 1478 | `reloadModalLink` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 1494 | `checkLoadJqueryUI` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 1886 | `forceOnLoadBodyPage` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 1962 | `addAlpha` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 5292 | `execArvorePro` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 11123 | `setMomentPtBr` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 12982 | `enableConsultasExtras` | `disablequery` ligada (link "ativar consultas" na árvore) | `sei-pro-arvore.js` (`data-spro-click`, só com `checkHostLimit()`) | INFRA (fica) | Usa o iframe oculto para gravar a opção (`acao_pro=set_option`); o grafo não pegou o chamador (template literal) | E |
| 13802 | `isModalAcessoAbertoPro` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 13807 | `initModalNewSEISigiloso` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 13824 | `fnJqueryPro` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 14017 | `loadResizeIframeArvoreNewSEI` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |
| 14048 | `loadDBClickResizeIframeArvore` | — | vários (`initSeiPro`, `initSeiProArvore`, `sei-pro-all.js`; editor `boot.ts` exige `reloadModalLink` e `checkLoadJqueryUI`) | INFRA | Ajudantes genéricos que ficam; `htmlCruPro`/`literalInlinePro` são do DOM seguro (plano 3) |  |

##### G18. Atividades/Prescrições (sai na remoção) (1)

| Linha | Função | Opção que liga | Chamadores reais | Classificação | Destino / observação | Dep. |
| --- | --- | --- | --- | --- | --- | --- |
| 12736 | `checkTipoPrescricaoProcesso` | `gerenciarprescricoes` | `sei-pro-atividades.js:setTipoPrescricaoProcesso`, `sei-pro-visualizacao.js:initSeiProVisualizacao` | REMOCAO | Lê `propProcesso.hdnIdTipoProcedimento`; sai com as Prescrições | D |
#### 4.x Achados que mudam o plano do corte

1. **Cortar a cadeia não apaga o iframe.** Quem usa o ELEMENTO `#frmCheckerProcessoPro` sem ler `dadosProcessoPro`: escritores `updateDadosArvore*`, `updateDadosFormAdicionarPro`, `updateDadosProcesso`; Controle (`initCheckDadosProcedimentos`/`newTab…`/`break…`, `getAjaxListaAtribuicao`); `openDialogDoc` (baixar); `enableConsultasExtras`; `sticknoteUpdate` (sei-pro-arvore.js); o editor (`getInteressadosProcesso` lê o `src`). O alvo realista é parar a CARGA `initDadosProcesso`/`getDadosIframeProcessoPro`; o elemento sobrevive como "operário" até os escritores migrarem para `sei-nucleo`.
2. **Consumidores vivos no Lab que leem a cadeia:** "Reabrir processo em data certa" do Enviar Processo (`reabrirAoEnviarPro` → `editDadosArvorePro_`, 1ª linha lê `propProcesso`); campos dinâmicos de formulário (`openCamposDinamicosForm` + `updateDadosProcesso`); URL amigável (`updateUrlPage`); editor (`updateDadosProcesso`, título modo editor). O resto que lê a cadeia já cede ao módulo.
3. `getTypeSEI`, `getIsProcTrancado`, `initMergeAllAndamentosProcesso` estão sem chamador; `setSortDivPanel` tem `return` na 1ª linha e arrasta `controleSortDivPanel`.
4. O grafo marcou "Atividades" por engano em `getProcessoNaoLido`, `dialogReaberturaProcesso`, `getActionsOnSendProcess` (casaram `frmAtividadeListar`/`tableAtividades`, que são do SEI). Os laços reais com a remoção são: `ajaxDadosProcessoPro` → `setTipoPrescricaoProcesso`, `arrayDadosIframeDocumentosPro` modo `projeto` → `updateSelectConcluirProjetoEtapa`, `sei-pro-projetos.js:completeEtapa` → `getDadosIframeProcessoPro`, `initPanelPrescricaoProcesso` → `addUrgenteProcessoPro`, `getServerAtividades` → `updateDadosArvore*`, `checkTipoPrescricaoProcesso`.


### 5. Dúvidas que só o autor resolve

1. **Alcance do corte**: só o pacote Lab (guarda por marca, como as outras cessões) ou os módulos `processo/`, `editor/`,
   `acoes-lote/`, `grade-controle/` chegam antes aos whitelabels e ao `manifest_seipro.json`? Lá o legado é a única implementação
   (barra, painéis, capa, lote) e vários "COBERTA" viram "quebra".
2. **Editor**: aceita a ponte proposta (cache do módulo por `chrome.storage` + árvore da janela de origem ao vivo, sem requisição na
   abertura), com a consequência de que, com pastas fechadas ou sem a janela de origem, a lista de documentos fica parcial/vazia até um
   clique ("carregar todos")? Ou prefere um GET por abertura do editor (só `procedimento_gerar_pdf`, em vez dos 7 a 9 de hoje)?
3. **Login na janela do editor**: a página do editor (SEI 3.1/4.1/5.0) tem `#lnkUsuarioSistema`? Se não, vale ler o login pela
   `window.opener.top` (mesma origem)? Sem login não há chave de cache (`host|login`).
4. **"Reabrir processo em data certa" no Enviar Processo**: portar para o módulo `processo/` (o modal de acompanhamento/reabertura já
   existe) ou retirar a caixa do Enviar?
5. **Campos dinâmicos de formulário** (`openCamposDinamicosForm` na visualização): portar para `processo/` ou descontinuar?
6. **URL amigável** (`urlamigavel`): portar (o número vem da árvore, sem requisição) ou descontinuar?
7. **Data de recebimento** (`configDataRecebimentoPro`) por processo aberto: aceitar que a capa "parado" só saiba a data depois de
   coletar o histórico (ou pela coleta do Controle), ou fazer 1 GET do histórico resumido quando a opção `processoparado` estiver
   ligada?
8. **Lista de usuários para "Responsável:"** no editor: basta o `arrayListUsersSEI` do localStorage (renovado pelo módulo ao abrir a
   atribuição), ou o item sai do diálogo?
9. **Hipóteses das Opções**: mover `registrarHipotesesParaOpcoesPro` para o módulo `processo/` (mesmo teto de 12 h) — de acordo?
10. **Operário**: os escritores pelo iframe (`updateDadosArvore*`, upload em vários processos, Controle) entram neste corte (migração para
    `sei-nucleo/formulario`) ou ficam para etapa própria, mantendo `getCheckerProcessoPro` vivo por enquanto?
11. **Controle sem a grade aberta** (agrupar por datas, quadro por usuário, reabertura programada, não lido, favicon, especificação):
    a grade-controle vira padrão e o legado morre, ou cada recurso é portado?
12. `getLisDocsProcessoPro` faz um GET de `procedimento_gerar_pdf` em toda janela auxiliar e ninguém usa o resultado: pode sair já?
13. Ordem com a remoção de Atividades/Prescrições/Projetos: o corte espera a remoção, ou poda já os ganchos (`setTipoPrescricaoProcesso`
    dentro de `ajaxDadosProcessoPro`, modo `projeto`)?
