# Mapa do legado do SEI Pro

Data: 20/11/2026 (após o Comparador de Documentos em TS e a limpeza do legado, versão em preparação 3.9.5). Atualizado em 06/12/2026: seção 2.1 (editor: recursos e, depois, o núcleo em TS; monólito e adapter legado apagados) e ordem sugerida (seção 4). Atualizado em 07/12/2026: **decisão do autor — Atividades, Projetos antigo, Prescrições e login Google serão descontinuados** (seções 2.2, 2.7, 2.10, 3 e 4) e contagens de linhas revistas. Atualizado em 07/12/2026: **Legística e Visualização de ZIP em TS** (recurso `legistica` do editor, com `sei-legis.js` apagado; pacote `visualizacao-zip/`, com as funções do ZIP e o JSZip apagados — seções 1, 2.1, 2.3, 2.6, 2.8 e 4). Atualizado em 07/12/2026: **plano 2b da árvore (escritores da frente B) feito** (seções 2.3, 2.4, 2.5, 2.8 e 4).

Este documento diz **o que já foi refatorado para a stack TypeScript** e **o que ainda roda no código legado** (JavaScript com jQuery, em `dist/js/`), com o tamanho de cada pedaço, as dependências que impedem removê-lo e uma ordem sugerida para as próximas refatorações.

## Como este mapa foi feito (e o que ele não garante)

- Contagem de funções top-level por arquivo legado, agrupadas por palavras do nome. É heurística: um nome pode cair no grupo errado, e os números são aproximados.
- Cruzamento com `tools/fora-do-escopo.json` (funções com substituto TS), `processo/README.md` ("O que sobra no legado"), `init.js` (o que carrega o quê) e os manifests.
- Os nomes das funcionalidades vêm das páginas de ajuda (`pages/*.md`). Onde o item está marcado **(confirmar)**, a associação com o código foi feita só pelo nome da página, não lendo o código.
- Os manifests de marca (`dist/manifest_*.json`, ignorados pelo git) estão defasados e não foram usados como fonte; vale só `dist/manifest.json` (Lab, 3.9.4).

## 1. Já refatorado (pacotes TS)

Cada pasta tem `src/`, `tests/` e build próprio; compartilham `sei-comum` (UI, ponte, armazenamento, sincronia) e `sei-nucleo` (leitura e escrita no SEI).

| Pacote | Funcionalidade |
|---|---|
| `favoritos` | Favoritos / Monitorados |
| `projetos` | Projetos (Gantt, entregas, compartilhamento) |
| `demandas` | Demandas |
| `prazos` | Prazos |
| `documentos-lote`, `processos-lote`, `acoes-lote` | Documentos, Processos e Ações em lote |
| `comparador-documentos` | Comparador de Documentos (diff em duas fases, em Web Worker) |
| `historico` | Histórico de processos visitados |
| `link-permanente` | Link permanente e pesquisa |
| `pesquisa-rapida` | Pesquisa rápida |
| `anotacoes-controle` | Anotações do Controle de Processos |
| `grade-controle` | Grade do Controle de Processos |
| `menu-suspenso`, `ordem-paineis` | Menu suspenso, ordem dos painéis |
| `estilo-avancado` | Estilo avançado 2 |
| `blocos-assinatura` | Blocos de assinatura |
| `processo` | Capa, painéis, filtro da árvore, menu rápido, Gantt de tramitação, título e aviso |
| `agente-ia` | Agente de IA (inclui MCP, fluxos, backup) |
| `ferramentas-pdf` | Ferramentas de PDF |
| `opcoes-pagina` | Página de opções |
| `base-conhecimento` | Base de Conhecimento em pastas (árvore + coluna "Pasta") |
| `editor` | Editor de documentos: os 40 recursos e o núcleo (barra, boot, imagens, teclas, campos dinâmicos, certidão), CK4 e CK5; ver 2.1 |
| `editor` (recurso `legistica`) | Legística ("Enumerar norma", SEI Legis): enumeração, referências cruzadas `#` e externas `@`, só no CK4; ver 2.6 |
| `tabela-colunas` | Tabela com colunas em % (só CK5) |
| `visualizacao-zip` | Pré-visualizador de ZIP sob demanda ("Ver arquivos do ZIP", leitor de ZIP próprio, sem biblioteca) e mover o ícone de excluir para o fim (SEI 3); ver 2.8 |

## 2. Ainda no legado

Tamanho = linhas do arquivo em `dist/js/`; "restantes" = funções que **não** têm substituto TS segundo `fora-do-escopo.json`.

### 2.1 Editor de documentos (maior bloco com uso visível)

**Recursos: todos em TS.** O pacote `editor/` (mundo da página, bundle `js/editor/pagina.js`, adaptador CK4/CK5 próprio) tem os 40 recursos, e os módulos legados de `dist/js/modules/editor/` foram apagados (sobra lá só `tabela-colunas.js`, gerado pelo pacote TS `tabela-colunas/`):
- plano 1 (20/11/2026): ghs-unlock, page-break, session-break, checkbox, cap-letter, align, font-size, style-editor, quick-table, folha-papel, tiny-url, latex;
- plano 2 (22/11/2026): copy-style, link-pro, table-styles, sumario, ref-interna, nota-rodape, qr-code, legis;
- grupos 2 a 4 (24/11/2026, `ab3ae637`): image-quality, image-base64, image-background, image-editor, dados-processo, escrita-interativa, citacao, processo-publico, link-sei-lote, minuta-watermark, sigilo, review, ditado, importar-doc, context-menu, auto-cleanup;
- depois: styles-frequentes e mini-toolbar (PR #205), icones-pro, e o menu de contexto do CK5 com o mouse (`df98252c`);
- 07/12/2026: legistica (ver 2.6).

**Núcleo: em TS desde 06/12/2026** (plano `docs/superpowers/plans/2026-12-06-editor-ts-monolito.md`). O núcleo (`editor/src/nucleo/`) monta a barra, faz o boot e o estado por instância, o CSS do conteúdo e o tema escuro, colar, soltar e redimensionar imagens, os atalhos de estilo e as teclas da escrita interativa no CK4, os campos dinâmicos, a certidão e o documento automático, a tarja de sigilo, os diálogos nativos de link do CK4 e os reparos do CK4. Foram **apagados**:
- `sei-pro-editor.js` (o monólito, 2,5 mil linhas) e `sei-pro-editor-adapter.js` (1,1 mil linhas). A fachada mínima `window.SeiProEditorAdapter` do núcleo atende o `tabela-colunas`.
- As funções de D6 em `sei-functions-pro.js` (`updateDialogDefinitionPro`, `montarAtalhoLoteNoDialogoPro`, `initResizeImg`, `loadCSSResize`, `getStylesOnEditor`, `camposDinamicosProcesso`, `sumTagValue`, `getQRProcesso`, com `getHtmlListDocumentos`) e os globais do redimensionar imagem antigo (`Resizer`, `DragEvent`, que sobrescrevia o `DragEvent` nativo da página, `toArray`, `bind`, `positionElement`, `resizeElement`, `getBoundingBox`).

**Ainda no legado, ligado ao editor:**
- Os ajudantes genéricos de `sei-functions-pro.js` que o núcleo chama por `window` com guarda (`enableButtonSavePro`, `insertFontIcon`, `reloadModalLink`, `checkLoadJqueryUI`, `getDadosIframeProcessoPro`, `checkHostLimit`, `alertaBoxPro`, `getHashTagsPro`, `loadGoogleDocs`), e o estado de compatibilidade `oEditor`/`idEditor` que o núcleo mantém para eles.
- O editor continua lendo `dadosProcessoPro`, que o iframe oculto carrega (ver 2.9).
- O salvamento automático, código morto, não foi portado (a opção `salvamentoautomatico` continua na página de opções).
- Link curto (tiny-url e QR Code com link curto) está quebrado por CORS do TinyURL; o autor fará um encurtador próprio no seipro.app.

### 2.2 Atividades (modo servidor)

- Arquivo: `sei-pro-atividades.js` — **27 mil linhas, 495 funções, nenhuma com substituto TS**. É o maior arquivo do repositório.
- Conteúdo (por nome): Kanban e Gantt de atividades (~205 funções), configuração e sincronia local (~77), tabelas e filtros do controle (~42), planos de trabalho e entregas (~18), perfil e capacidade, termo antes de assinar, avaliação de trabalho.
- Depende de um **servidor próprio** (`URL_API`, `KEY_USER`, em `configBasePro_atividades`) e de login Google (`gapi.auth2`, ver 2.10).
- Carrega sempre (`init.js:487`), sem marcador. Faz o `sei-pro-projetos.js` legado continuar carregando quando há servidor configurado (ver 3).
- **Decisão do autor (07/12/2026): será descontinuado** (não será portado). A remoção é uma tarefa própria, ainda por planejar.

### 2.3 `sei-functions-pro.js` (depósito de utilidades)

- 12,5 mil linhas (12.523, depois do plano 2b da árvore, 07/12/2026; eram 13.753 depois do plano 2 e 13.948 depois de o ZIP sair), 571 funções de nível superior (contadas pelo acorn; eram 600 antes do plano 2b e 605 antes do plano 2; as 652 mais antigas vinham de outra contagem), 61 com substituto TS (eram 63: as duas do aviso de não assinados saíram junto); **510 restantes** (o grupo "árvore e processo" abaixo é de 20/11, antes dos planos 1, 2 e 2b). O plano 2b apagou 29 funções (cerca de 1.230 linhas), entre elas `getActionsOnSendProcess`, `automaticActions`, `getAutomaticActions`, `initCheckNaoAssinados`, `boxCheckNaoAssinados`, `dialogCopyNewDoc`, as marcas de urgência e trancado dos formulários (`addUrgentPro`, `formControlerAlterarDocumento`, `formControlerAlterarProcesso`, `confirmaDadosUrgencia`), o diálogo antigo de edição do processo (`editDadosArvorePro` e `editDadosArvorePro_`) e as auxiliares que ficaram sem chamador (método: `wc -l` e declarações `function` de nível superior pelo acorn, na linha de base `10c07f0c` e no alvo `cf6eb169`).
- Grupos por nome: utilitários gerais (~254), árvore e processo (~77), menu/UI (~57), controle (~50), configuração (~29), histórico do legado (~29, em grande parte substituído por `historico`/`processo`), editor (~19; as de D6, `getHtmlListDocumentos` e o redimensionar antigo saíram em 06/12/2026, e o arquivo caiu para ~14,1 mil linhas; as oito do ZIP saíram em 07/12/2026, ver 2.8), links/QR/hash (~18), arquivos/CSV (~17), marcadores e cores (~15).
- Funcionalidades: Urgente/trancado (as marcas dos formulários e o andamento da urgência saíram no plano 2b; ficam o `addUrgenteProcessoPro`, que o Prescrições chama, e o destaque da lista do Controle), Sigilo do documento, Certidão de sigilo, Hashcode, QR Code, Duplicar documento (o "Copiar para outro processo" saiu no plano 2b), Baixar documento, Documento público, Barra de ações, Marca de minuta **(confirmar)**, Inserir documento e planilha **(confirmar)**, Play de vídeo **(confirmar)**.
- É o arquivo mais difícil de fatiar: não tem fronteira de funcionalidade, e muita coisa dele é chamada por todos os outros.

### 2.4 Árvore do processo

- Arquivo: `sei-pro-arvore.js` — 1,6 mil linhas (1.566), 61 funções (4 com substituto, **57 restantes**; eram 3.127 linhas e 110 funções antes do plano 1, 1.798 e 71 depois dele e 1.596 e 61 depois do plano 2; o plano 2b, de 07/12/2026, tirou mais 30 linhas e nenhuma função: só os trechos que chamavam o que saiu).
- Conteúdo: upload de documentos externos por arrastar (dropzone, `uploaddocsexternos`), post-its (`sticknote*`), barra de ações do documento, valores padrão de novo documento (`newdoc*`: formato, nome, nível, sigilo, observação, hoje), ajuste do tamanho da árvore, citações. Numerar documentos, cores de marcadores, divisão de linhas e destaque de não assinados saíram no plano 2.
- O módulo `processo` já cobre capa, painéis, filtro, menu rápido, Gantt, título e aviso; o que sobra aqui é o resto.
- Plano 1 (limpeza sem porte) feito em 07/12/2026: saíram o menu rápido legado (`initToolbarDocs`, `getToolbarPro`, `callActionsArvore`, `addIconActionsArvore` e afins), os painéis legados (`initDadosProcessoArvore*`, `getDadosInteressadosArvore`), os efeitos (`setDadosProcessoArvore*`, `initAnchorImg`), a leitura e o desenho automáticos da anotação (`getDadosAnotacao`, `setDadosAnotacao` e auxiliares `sticknote*` de checagem, data e prioridade; as funções de edição `sticknoteEdit`/`sticknoteUpdate` e afins ficam só para o Atividades, até ele sair), o estilo antigo e funções sem chamador (`sei-pro.js`, `sei-pro-all.js` e `sei-functions-pro.js` perderam 9, 4 e 7 funções). Duas requisições automáticas a menos: o POST `procedimento_paginar` por pasta aberta (2 para 1; o que fica é o do SEI) e o GET `andamento_marcador_gerenciar` do legado (2 para 1 no SEI 5 e no SEI 3; o que fica vem do painel Marcador de `processo/`). Validado ao vivo no SEI 4.1.5, 5.0 e 3.1, com o módulo, sem mudança visível nem erro no console; os links dos documentos de pasta aberta depois ("Abrir em nova aba", baixar HTML/DOCX) passaram a ser lidos do `#ifrPasta` que o SEI já carregou, no lugar do POST apagado. Sem o módulo, a numeração no SEI 4.x deixa de aparecer (item abaixo).
- Plano 2 (restos da árvore) feito em 07/12/2026: portados para `processo/` (ver "Restos da árvore (plano 2)" no `processo/README.md`) e apagados do legado a numeração, as duas linhas, o destaque de não assinados, as cores dos marcadores, a dica de assinatura, o estilo do Consultar Andamento e dos Relacionados (`stylePanelArvore`), o aviso "Bloqueada consultas adicionais" (`enableConsultasExtras`, `forceOnLoadBodyPage`), a URL amigável (`updateUrlPage`), as hipóteses legais e a classe `newSEI`. O defeito antigo (a numeração não aparecia no SEI 4.1) está corrigido: no SP 4.1.5 ela aparece (61..74 nos 14 documentos visíveis), sem requisição nova. Validado ao vivo no SEI 4.1.5, 5.0 e 3.1. Os SEIs com um módulo antigo no servidor perdem estas peças até o pacote do módulo ser refeito. Contagem do plano 2 (07/12/2026): `sei-pro-arvore.js` 1.798 para 1.596 linhas e 71 para 61 funções; `sei-pro.js` 3.474 para 3.425 e 127 para 125; `sei-pro-all.js` 962 para 921 e 46 para 44; `sei-functions-pro.js` 13.838 para 13.753 e 605 para 600 (método: `wc -l` e declarações `function` de nível superior pelo acorn, na linha de base `aca5f89f` e no alvo `882b1a2d`).
- Plano 2b (escritores da frente B) feito em 07/12/2026: portados para `processo/` e `sei-nucleo/` e apagados do legado os extras do Enviar Processo (remover marcadores, remover atribuição, reabrir em data certa só no SEI 3, unidades do `@`), as marcas de urgência e trancado nos formulários de documento e de processo (com o andamento da urgência), o bloco "Protocolo / Data de Autuação" e "Copiar para outro processo". Tudo grava pelo núcleo, antes do envio nativo, sem o iframe oculto e sem a aba nova. Validado ao vivo no SEI 4.1.5 (só telas), no 5.0 e no 3.1 locais; a validação achou três regressões, corrigidas (entre elas, copiar e acompanhamento especial no SEI 3, agora também do núcleo). Contagem do plano 2b (07/12/2026): `sei-functions-pro.js` 13.753 para 12.523 linhas e 600 para 571 funções; `sei-pro-arvore.js` 1.596 para 1.566 linhas e 61 funções; `sei-pro.js` 3.425 para 3.412 e 125 para 124; `sei-pro-all.js` 921 e 44, sem mudança; `sei-pro-visualizacao.js` 67 para 64 linhas (método: `wc -l` e declarações `function` de nível superior pelo acorn, na linha de base `10c07f0c` e no alvo `cf6eb169`). Detalhes em "Escritores da frente B" no `processo/README.md`.
- Plano 3 (fontes de dados do editor) feito em 09/12/2026: o editor deixou de carregar o iframe oculto (`#frmCheckerProcessoPro`) e de chamar `getDadosIframeProcessoPro` no boot. Os dados vêm do cache do `processo/` (agora com protocolo e unidade; também renova `optionsPro.arrayListUsersSEI` e grava `configDataRecebimentoPro` ao guardar o histórico completo) e da árvore da janela de origem, por `postMessage` (`editor/src/dados/`, `editor/src/ponte/dados.ts`, `editor/src/pagina/dados.ts`). Os campos Personalizados gravam pelo `alterarProcesso` do núcleo (com `observacoesDe`, que lê as observações na hora) e o `@` da escrita interativa busca unidades pelo link de envio da árvore de origem (`linkAutocompletarEnvio`), sem os dois GET montados à mão do legado. O diálogo "Dados do processo" avisa quando a lista de documentos é parcial (pastas fechadas) e oferece "Carregar todos" (a fila do "Contar tudo" do `processo/`, que abre as pastas pelo clique do SEI), e pede para abrir o editor a partir do processo quando não há árvore. Apagadas de `sei-functions-pro.js` `getInteressadosProcesso`, `getInteressadosProcessoAjax` e `getLinksProcessoAjax` (sem chamador no grafo; `tools/faixas-sfp.mjs` passou a usar `extractDataFormulario` como fronteira das áreas 3 e 4). Contagem do plano 3: `sei-functions-pro.js` 12.523 para 12.467 linhas e 571 para 568 funções. Fora deste plano: `openCamposDinamicosForm` (descontinuado), a gravação de `configDataRecebimentoPro` pela grade (plano 6) e as demais funções da cadeia (plano 4). Pendência manual: o acesso do mundo isolado a `window.opener` no Firefox passa por Xray (ver `editor/README.md`). Validado ao vivo em 09/12/2026 no SEI SP 4.1.5, no sei5-local (5.0.0), no sei3-local (3.1) e com o Módulo SEI Pro no sei5-local; o editor fez só as próprias requisições (SP e SEI 5: 2 contra 12 da linha de base; no SEI 3 as demais vêm da aba do processo, que o próprio SEI recarrega, iguais à linha de base); a corrida com `var dadosProcessoPro = {}` do legado (a linha zerava o global já entregue) foi corrigida (`var dadosProcessoPro = window.dadosProcessoPro || {}`). Limitação conhecida: recarregar a aba do processo com o editor aberto invalida o `window.opener` e o editor deixa de receber novas entregas até ser reaberto.

### 2.5 Controle de Processos / home legados

- Arquivos: `sei-pro.js` (3,4 mil linhas, 3.412, 124 funções, 41 com substituto, **83 restantes**) e `sei-pro-all.js` (0,9 mil linhas, 921, 44 funções, 2 com substituto, **42 restantes**) (contagens de 07/12/2026, depois do plano 2b; o `sei-pro-all.js` não mudou no 2b; eram 3.425 linhas e 125 funções no `sei-pro.js` depois do plano 2 e 3.474 e 127 depois do plano 1, e 962 e 46 no `sei-pro-all.js`).
- Conteúdo: tabela ordenável (`ordernartabela`) e filtro, post-its e marcadores da home, acompanhamento especial, reabertura programada, nomes de usuários, contador de processos no ícone, marcar não lido, remover paginação, rolagem infinita da pesquisa, trocar unidade, ordenar menu, upload de arquivos no processo, cor de marcador do usuário (a URL amigável saiu no plano 2).
- A `grade-controle` TS cobre a grade; esses são os complementos.

### 2.6 Legística (SEI Legis) — feito (07/12/2026)

- **Em TS:** recurso `legistica` do pacote `editor/` (global `initLegis`, chamado pelo botão "Enumerar norma"; motor em `editor/src/util/legistica/`, por DOM, sem `innerHTML` com conteúdo do documento). O `sei-legis.js` (707 linhas, 33 funções) foi **apagado**: saiu do `init.js` e do `web_accessible_resources`. O `resolverNormasLegisPro` deixou de ser global do recurso `legis` (o único que o chamava era o `sei-legis.js`); a legística TS consulta a API de legislação do SEI Pro direto.
- **O que o porte corrigiu** (cada um com teste; golden do legado em `editor/tests/legado-legistica.json`): o motor só reescreve o que muda, então o Enter no meio de um artigo já enumerado não come nem duplica o texto digitado e não move o cursor; `<strong>` não fechado em Seção e Subseção; "§ ." na referência cruzada a partir do § 10; textos dos alertas ("devem ser", "vírgula"); `console.log` no artigo; `&nbsp;` trocado por espaço só nos parágrafos que a legística altera; seção somente leitura (cabeçalho) não é mais enumerada; âncoras de alínea e item sob parágrafo (sem a letra, duplicadas) e alerta espúrio em `Inc.`/`Alin.`/`Item.` com maiúscula; um ouvinte de Enter por corpo (o legado religava a cada clique). A numeração digitada à mão é reconhecida de forma mais estrita que no legado: "Departamento 3" e "Parte 2" não viram dispositivo. O número digitado depois de `Art.`/`§` é trocado pelo enumerado, com `º`, `°`, `o` ou `ª` de ordinal e pontuação colada ("Art. 9o Fica" vira "Art. 1º Fica"; "Art. 5º, caput" vira "Art. 1º, caput", com a vírgula e o ponto e vírgula mantidos no texto e o ponto de "10." absorvido). O dispositivo acrescido ("Art. 1º-A", "§ 3º-B") e qualquer outro número que o motor não entende ficam como estão, sem rótulo prefixado e fora da contagem.
- **Em cada máquina:** `tools/check-dom-injection.mjs` é ignorado pelo git; tire dele a entrada `'dist/js/sei-legis.js'` de `ARQUIVOS_CONVERTIDOS` (sem isso, depois do merge, o portão falha porque o arquivo não existe mais). No M5 já foi tirada em 07/12/2026.
- **Pendente: CK5 (SEI 5).** Os botões "Enumerar norma" e "Ajuda" não aparecem no CK5 (no legado o modo nunca funcionou lá; no CK5 `initLegis` só alterna o botão). Suportar o CK5 pede escrever pelo modelo do CK5: plano próprio.
- **Limitações conhecidas:** item sob alínea fica com âncora sem a letra da alínea (herdado do legado; as âncoras de item se repetem entre alíneas); `Item.` sem inciso antes gera âncora que pode colidir com a de outro artigo (ex.: `art11`); "ANEXO ÚNICO" nunca foi gerado (a ajuda prometia; saiu de `pages/LEGISTICA.md`).

### 2.7 Prescrições

- **Decisão do autor (07/12/2026): será descontinuado** (não será portado).
- Arquivo: `sei-pro-prescricoes.js` — 400 linhas, 14 funções (carrega sempre pelo `init.js`), mais pedaços em `atividades`, `arvore` e `functions`.
- Conteúdo: painel e cálculo de prescrição por processo (`gerenciarprescricoes`).
- Não confundir com o módulo `prazos` TS.

### 2.8 Visualização de ZIP — feito (07/12/2026)

- **O que o ZIP era de fato:** seis funções do `sei-functions-pro.js` (`initDocZipPro`, `checkDocZipPro`, `loadDocZipPro`, `abrirArquivoZipPro`, `openDocZipPro`, `openFileZip`), chamadas pelo `sei-pro-visualizacao.js`; baixavam o anexo inteiro do SEI sozinhas (`JSZipUtils.getBinaryContent`) toda vez que um documento ZIP era aberto na árvore, e liam o pacote com o JSZip. O "mover ícone" era o `initMoveIconDeleteToEnd`/`moveIconDeleteToEnd` (só SEI 3).
- **Em TS:** pacote `visualizacao-zip/`, content script `js/init_visualizacao_zip.js` (quadro `arvore_visualizar`, `all_frames`, `document_idle`; cede ao Módulo SEI Pro). O painel mostra o botão **"Ver arquivos do ZIP"** abaixo das informações do documento e só baixa o pacote no clique (nenhuma requisição antes); o leitor de ZIP é próprio (`DecompressionStream`, CP437, sem ZIP64 nem criptografia, teto de 200 MiB por entrada); nomes vêm do ZIP e entram como texto, sem caracteres de controle nem de formatação (bidi); a lista some se outro documento for aberto durante o download; se o quadro interno do SEI 4.1+ recarregar com o anexo, o painel volta. O mover ícone usa `MutationObserver` por 10 s. Marca `data-seipro-visualizacao-zip` no `<html>` do quadro.
- **Apagado:** as oito funções acima do `sei-functions-pro.js`, as linhas do ZIP e do mover ícone do `sei-pro-visualizacao.js`, o bloco `#divZip` do `sei-slim.css` (que também pintava o painel novo: marcador preto no tema escuro, fonte de 10 px) e as bibliotecas `js/lib/jszip.min.js` e `js/lib/jszip-utils.min.js` (arquivos e `web_accessible_resources`). `getScriptIframe` e `getProtocoloSelecionadoArvorePro` ficam (têm outros chamadores).
- **Os quatro arquivos `*visualizacao*` continuam:** `sei-pro-visualizacao.js` (64 linhas, depois do plano 2b) e `sei-pro-visualizacao-chosen.js` (111), carregados por `init_visualizacao.js` (141) e `init_visualizacao_html.js` (126), ainda montam a barra de ações da visualização (ícones de integridade, campos dinâmicos, novo documento, certidão, lotes, comparar, PDF, IA, vídeo e imagem), o Substituir seleção (`chosen`) e o estilo do documento. Vão junto com a Árvore (2.4).
- **Em cada máquina:** `tools/check-dom-injection.mjs` é ignorado pelo git; a contagem de modo de inserção do `sei-functions-pro.js` cai um `'after'` (o `htmlPro` do `#divZip` no `loadDocZipPro`): em `REDUCOES_ESPERADAS`, `'dist/js/sei-functions-pro.js'` passa a `{ append: 5, prepend: 1, before: 1, after: 1 }`. As listas de `tools/conferir-bibliotecas/` (`conferir.mjs`, `sem-cabecalho.mjs`) perdem as entradas do `jszip`. Em `tools/pacote-fontes-amo/gerar.sh` e `build.sh` (também ignorados), acrescente `visualizacao-zip` à lista de pacotes TS, senão o pacote de fontes da AMO sai sem ele. No M5 já foi feito em 07/12/2026; no M1, falta.

### 2.9 Infraestrutura

- `init.js` (529 linhas): carrega o legado, a configuração (`loadConfigPro`, `ouvirConfigSyncPro`) e a base de atividades.
- Pilha jQuery: jQuery 3.7.1, jQuery UI, chosen, tablesorter, entre outros em `dist/js/lib/`.
- Cadeia do iframe oculto `#frmCheckerProcessoPro` (`dadosProcessoPro`, criada por `initDadosProcesso`): continua ativa porque ainda há consumidores — Favoritos legado, editor, edição legada de dados do processo, URL amigável, lista de documentos e Ações em lote, histórico legado, controle e pesquisa, Atividades/Prescrição/Projetos e upload pela árvore (lista completa em `processo/README.md`, "O que sobra no legado").

### 2.10 Integração com o Google

- **Google Sheets como base de dados** (Projetos antigo, Formulários e Sincronizar processos): **removido em 20/11/2026**. Já estava descontinuado, e o código vivo (carregadores em `init.js`, `handleClientLoadPro`, botões "Conectar Base de Dados", ícone de formulário na planilha, a opção `sincronizarprocessos`, as páginas de ajuda) saiu. Sobra apenas o formato de perfil com `CLIENT_ID`/`API_KEY`/`spreadsheetId`, que a página de opções preserva sem usar.
- **Decisão do autor (07/12/2026): o login Google sai junto com o Atividades.**
- **Login Google do Atividades**: o código (`getTokenGoogle`, `onLoad`, `signOutProfile` em `sei-pro-atividades.js` e o bloco `initClientPro…` em `sei-functions-pro.js`) já estava **comentado**; os comentários foram removidos de `sei-functions-pro.js` e ficam em `sei-pro-atividades.js` até a decisão sobre o Atividades. O `CLIENT_ID` do perfil do Atividades (`perfilLoginAtiv`) continua em uso.

## 3. Resíduos de funcionalidades já refatoradas

Em 20/11/2026 saíram `sei-pro-favoritos.js` (1,8 mil linhas), `sei-pro-docs-lote.js` (1,5 mil) e `sei-pro-proc-lote.js` (0,8 mil), junto com ~60 funções de Favoritos legado em outros arquivos (cluster de arquivo local/File System, estrela, painel, etiquetas, "config dates"). As pontes viraram evento ou aviso (`abrirProcessosLotePro`, `initDocLoteModalSelecaoDoc`), e `procLote_paraLatin1` (tabela de travessão e aspas curvas) passou para `sei-functions-pro.js`, porque três chamadores dependem dela.

Resta um resíduo:

| Arquivo | Linhas | Quando carrega | O que impede remover |
|---|---|---|---|
| `sei-pro-projetos.js` | 2,0 mil | `init.js`, sem o marcador `data-seipro-projetos` **ou com servidor do Atividades configurado** (vira "Projetos (Atividades)") | Enquanto o Atividades existir, ele continua. **Descontinuado com o Atividades (decisão de 07/12/2026).** |

## 4. Ordem sugerida

1. ~~Limpeza de baixo risco (Google Sheets e pontes dos lotes)~~: feita em 20/11/2026.
2. ~~**Editor** (2.1)~~: feito. Recursos em TS (20/11 a 24/11/2026) e núcleo em TS, com o monólito e o adapter legado apagados (06/12/2026).
3. ~~**Pequenos e isolados:** Legística (2.6) e ZIP (2.8)~~: feitos em 07/12/2026 (a legística menos o CK5). O editor fechou em 06/12/2026; Prescrições (2.7) saiu da lista, porque será descontinuado (07/12/2026).
4. **Fechar a cadeia do iframe oculto:** Árvore (2.4) e home/controle (2.5), que são os consumidores que sobram de `dadosProcessoPro` (o editor já não usa o iframe oculto nem `dadosProcessoPro` do legado: desde o plano 3 recebe os dados do cache do `processo/` e da árvore da janela de origem; o iframe ainda é criado, fora do editor, pelas telas do processo e do Controle, pelo Atividades e pelas funções restantes de `sei-functions-pro.js`). Inventário, desenho e divisão em 9 planos aprovados em 07/12/2026: `docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md`; a remoção do item 5 vem antes do plano 4 (corte da carga do iframe). **Plano 1 (limpeza sem porte) feito em 07/12/2026** (ver 2.4). **Plano 2 (restos da árvore) feito em 07/12/2026** (ver 2.4); **Plano 2b (escritores da frente B) feito em 07/12/2026** (Enviar Processo, urgência e trancado nos formulários, bloco Protocolo e Copiar para outro processo, em `processo/`; ver 2.4 e "Escritores da frente B" no `processo/README.md`); **Plano 3 (fontes de dados do editor) feito em 09/12/2026** (ver 2.4 e "Dados do processo" no `editor/README.md`); falta o plano 4.
5. **Descontinuar** Atividades (2.2), `sei-pro-projetos.js` legado, Prescrições (2.7) e o login Google (decisão do autor, 07/12/2026): remover, não portar. Leva junto as funções de `sei-functions-pro.js`, `sei-pro-arvore.js` e `init.js` que só servem a eles e a opção/base `configBasePro_atividades`.
6. **`sei-functions-pro.js`** (2.3): vai diminuindo conforme os itens acima levam suas funções; no fim, o que sobrar vira `sei-comum`/`sei-nucleo` ou é descartado.

## 4.1. Regra de empacotamento depois da limpeza (20/11/2026)

Sem os arquivos legados, **nenhum pacote pode sair sem os três content scripts TS** `js/init_favoritos.js`, `js/init_processos_lote.js` e `js/init_documentos_lote.js`: sem eles, o botão Documentos em lote e o item Processos em lote só mostram "Recarregue a página (F5)", e o Favoritos desaparece. O último zip oficial do Chrome em `release/` (3.4) e os manifests de marca locais (`dist/manifest_*.json`) **não** têm esses scripts: regenere-os a partir de `dist/manifest.json` e ajuste a receita do Chrome oficial (que tratava o Processos em lote como "só do Lab") antes de qualquer build que não seja o Lab.

**Editor em TS (20/11/2026):** além dos três content scripts acima, todo pacote precisa do bloco de content script `js/init_editor.js` (mesmos `matches` e `exclude_matches` do bloco do editor legado, `run_at: document_end`) e de `js/editor/pagina.js` em `web_accessible_resources`. Sem eles o editor fica sem nenhuma ferramenta do SEI Pro (o monólito e o adapter legado foram apagados em 06/12/2026, não há mais legado para cair). `js/sei-pro-editor.js` e `js/sei-pro-editor-adapter.js` saíram do `web_accessible_resources`; `js/modules/editor/*.js` fica (o núcleo injeta o `tabela-colunas.js`). `dist/manifest_*.json` e a receita de empacotamento (`tools/gerar-pacote-firefox.mjs` só copia blocos que já têm `exclude_matches`) não foram atualizados: conferir no próximo release que não esperam mais os dois arquivos apagados.

**ZIP em TS (07/12/2026):** todo pacote leva o content script `js/init_visualizacao_zip.js` (mesmos `matches`/`exclude_matches` do bloco do `init_visualizacao.js`, o quadro `acao=arvore_visualizar`; `all_frames: true`, `run_at: document_idle`, sem jQuery). Sem ele não há pré-visualizador de ZIP nem o mover ícone: o legado e o `jszip` foram apagados. `js/lib/jszip.min.js` e `js/lib/jszip-utils.min.js` saíram do `web_accessible_resources`; conferir no próximo release que `dist/manifest_*.json` e a receita de empacotamento não esperam mais esses dois arquivos.

**Base de Conhecimento (24/11/2026; incorporada em 01/12/2026): MÓDULO SÓ DO LAB.** A opção `baseconhecimento` tem `visivelEm: "lab"` e vem desligada. O pacote Lab (Chrome e o Lab do Firefox) leva o bloco de content script `js/init_base_conhecimento.js` (carregador de ~2 KB; mesmos `matches`/`exclude_matches` canônicos, `all_frames: true`, `run_at: document_start`) e o pacote da página `js/base-conhecimento/pagina.js`, que precisa estar em `web_accessible_resources`. **Na receita do pacote oficial (Chrome e Firefox)**, tirar o content script `js/init_base_conhecimento.js`, a entrada `js/base-conhecimento/` do WAR e a pasta `js/base-conhecimento/` do zip: em `tools/gerar-pacote-firefox.mjs` (privado), `SO_LAB = { scripts: ['js/init_base_conhecimento.js'], war: ['js/base-conhecimento/'], arquivos: ['js/init_base_conhecimento.js', 'js/base-conhecimento'] }`; idem na receita do Chrome oficial. Sem isso, o oficial carrega só o carregador, que lê a opção (escondida e desligada) e para ali.

## 5. Atualizações de documentação pendentes

- `processo/README.md` ("O que sobra no legado") ainda cita `getNewDocCompareDocs` como consumidor de `dadosProcessoPro`; a função foi removida com o comparador legado (20/11/2026).
- `dist/manifest_*.json` das marcas (ignorados pelo git) estão defasados e sem `init_comparador.js`; regenerar a partir de `dist/manifest.json` antes de empacotar qualquer marca.
