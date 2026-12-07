# Bibliotecas de terceiros no pacote do SEI Pro

Inventário das bibliotecas de outros autores que vão dentro da extensão (`dist/js/lib/` e as folhas de estilo e fontes
correspondentes), com a versão real de cada uma, a licença e a conferência contra o arquivo oficial publicado.

**Por que existe.** A Mozilla recusou o SEI Pro em 17/06/2025 com o item *Third party library information missing*
(`js/lib/*`). Para a loja do Firefox, cada biblioteca precisa ser **idêntica** a uma versão oficial, com origem e versão
informadas ao revisor. Biblioteca alterada, renomeada ou sem versão identificável precisa ser trocada pelo original ou
entregue com código-fonte e modo de montagem. Ver `docs/superpowers/specs/2026-09-23-dom-seguro-firefox-design.md`, seção 8.

**Como foi conferido (04/12/2026, master `23537a26`, versão 3.9.6; tabela atualizada depois das trocas do mesmo dia).** Cada arquivo foi comparado byte a byte (SHA-256) com o
arquivo oficial baixado do npm (via jsDelivr), do GitHub (via jsDelivr) ou do cdnjs. Quando a versão era desconhecida,
foram percorridas as versões publicadas. Depois, uma segunda comparação **sem os comentários do início do arquivo**, para
separar quem só ganhou um cabeçalho de quem teve o código alterado.

## Resumo

| Situação | Quantos | O que fazer |
|---|---|---|
| Idêntico ao oficial | 30 | declarar origem e versão (o JSZip e o jszip-utils saíram em 07/12/2026; 10 deles trocados pelo oficial em 04/12/2026: 8 tinham cabeçalho acrescentado, o jQuery UI tinha 1 caractere trocado e o moment era o 2.24.0 com cabeçalho de 2.29.4; mais o jKanban, trocado pelo build oficial do commit, o Tags Input, que já era a `v2.1` do GitHub, e o jQuery 3.4.1 alterado, trocado pelo 3.7.1 oficial; e, num segundo passo, o Chosen do fork, o chosenImage separado, o Filerobot, o Leaflet Geocoder 3.3.1 e o Moment Duration Format 1.3.0) |
| Código alterado pelo SEI Pro | 2 | Frappe Gantt e SimpleTableCellEditor (ficam no Chrome, saem do Firefox; ver abaixo) |
| Montagem própria (não existe como arquivo oficial) | 2 | entregar fonte e receita, ou separar nos originais |
| Código do próprio SEI Pro | 2 | entra no pacote de código-fonte, não é de terceiros |

São 36 arquivos JavaScript (o `tableselection`, o `modalLink` e o `_chosen.jquery.min.js` saíram e o `chosenImage.jquery.js` entrou em 04/12/2026; o `jszip.min.js` e o `jszip-utils.min.js` saíram em 07/12/2026). O `html-to-docx.browser.js` e o `mammoth.browser.min.js` trazem um JSZip próprio dentro do pacote deles e não dependiam dos dois arquivos.

## Tabela completa (`dist/js/lib/`)

SHA-256 abreviado (16 caracteres) do arquivo como está no pacote.

| Arquivo | Biblioteca e versão real | Licença | Conferência | SHA-256 | Ação |
|---|---|---|---|---|---|
| `chart.min.js` | Chart.js 2.9.4 (`chart.js@2.9.4/dist/Chart.min.js`) | MIT | idêntico | `b7d5093eb11205e1` | declarar |
| `favico-0.3.10.min.js` | favico.js 0.3.10 | MIT | idêntico | `691a2eafc9720268` | declarar |
| `html-to-docx.browser.js` | @turbodocx/html-to-docx 1.22.0 (`dist/html-to-docx.browser.js`) | MIT | idêntico | `7cd610b42451ea0a` | declarar (não é montagem à mão, como se supunha) |
| `html2canvas.min.js` | html2canvas 1.4.1 | MIT | idêntico | `e87e550794322e57` | declarar |
| `jquery-qrcode-0.18.0.min.js` | jquery-qrcode 0.18.0 (lrsjng, GitHub `v0.18.0`) | MIT | idêntico | `7b83cf329a9f3c87` | declarar |
| `jschardet.min.js` | jschardet 3.0.0 | LGPL-2.1+ | idêntico (só fim de linha) | `5afe567c5f839817` | declarar; manter o aviso da LGPL |
| ~~`jszip.min.js`~~ | JSZip 3.10.0 | MIT ou GPL-3.0+ | **removido em 07/12/2026**: o pré-visualizador de ZIP passou para TS (`visualizacao-zip/`, leitor próprio) | — | — |
| `leaflet.js` | Leaflet 1.7.1 | BSD-2-Clause | idêntico | `c837347a297c1a35` | declarar |
| `mammoth.browser.min.js` | mammoth 1.9.1 | BSD-2-Clause | idêntico | `78afc1f7bd087923` | declarar |
| `moment-weekday-calc.js` | moment-weekday-calc 1.1.5 (`src/`) | MIT | idêntico (só espaços) | `f7a9cd4c9974caea` | declarar |
| `papaparse.js` | PapaParse 5.0.2 | MIT | idêntico | `624f532459ab52fe` | declarar |
| `pdfjs.js` | PDF.js 3.11.174 (`pdfjs-dist/build/pdf.min.js`, renomeado) | Apache-2.0 | idêntico | `5b5799e6f8c68066` | declarar; de preferência voltar ao nome `pdf.min.js` |
| `pdf.worker.min.js` | PDF.js 3.11.174 (`build/pdf.worker.min.js`) | Apache-2.0 | idêntico | `feabdf309770ed24` | declarar |
| `purify.min.js` | DOMPurify 3.2.5 | MPL-2.0 ou Apache-2.0 | idêntico | `48298679f9e308f0` | declarar |
| `jquery.tablesorter.combined.min.js` | tablesorter 2.31.3 (fork do Mottie, com versões próprias) | MIT ou GPL-2.0 | idêntico (trocado em 04/12/2026; antes tinha cabeçalho acrescentado) | `a2e9c2df05b067d8` | declarar |
| `crypto-js.min.js` | crypto-js 4.0.0 (cdnjs) | MIT | idêntico (trocado em 04/12/2026; antes tinha cabeçalho acrescentado) | `eab5d90a71736f26` | declarar |
| `dropzone.min.js` | Dropzone 5.8.1 (`dist/min/dropzone.min.js`) | MIT | idêntico (trocado em 04/12/2026; antes tinha cabeçalho acrescentado) | `fc4734a05c8fef24` | declarar |
| `jmespath.min.js` | jmespath 0.16.0 (`artifacts/jmespath.min.js`) | Apache-2.0 | idêntico (trocado em 04/12/2026; antes tinha cabeçalho acrescentado) | `6be8c5840031c00e` | declarar |
| `jquery-visible.min.js` | jquery-visible 1.2.0 | MIT | idêntico (trocado em 04/12/2026; antes tinha cabeçalho acrescentado) | `5735dc0f41e6575b` | declarar |
| `jquery.maskedinput.min.js` | jQuery Masked Input 1.4.1 (GitHub `digitalBush/jquery.maskedinput`, tag `1.4.1`, `dist/`) | MIT | idêntico (trocado em 04/12/2026; antes tinha cabeçalho acrescentado) | `fb82877818fa23c8` | declarar |
| `jquery.toolbar.min.js` | Toolbar.js 1.1.0 (GitHub `paulkinzett/toolbar`, commit `fbfde3e13bab7af899e7040ad530d467d594d361`, último do repositório, de 2016) | MIT | idêntico (trocado em 04/12/2026; antes tinha cabeçalho acrescentado) | `fe36ef8d4bb4cfb5` | declarar |
| ~~`jszip-utils.min.js`~~ | jszip-utils 0.1.0 | MIT ou GPL-3.0 | **removido em 07/12/2026**, junto com o JSZip (só o ZIP legado o usava) | — | — |
| `jquery-ui.min.js` | jQuery UI 1.12.1, **build completo** (`jquery-ui-dist`; não é build customizado, como se supunha) | MIT | idêntico (trocado em 04/12/2026; antes tinha 1 caractere trocado numa expressão regular) | `28ce75d953678c49` | declarar |
| `moment.min.js` | moment 2.29.4 (`min/moment.min.js`) | MIT | idêntico (trocado em 04/12/2026; antes era o 2.24.0 com cabeçalho dizendo 2.29.4, na faixa da CVE-2022-31129) | `f343aa319a17a3fc` | declarar |
| `jquery-3.7.1.min.js` | jQuery 3.7.1 (`jquery@3.7.1/dist/jquery.min.js`, igual ao de `code.jquery.com`) | MIT | idêntico (trocado em 04/12/2026; antes era o `jquery-3.4.1.min.js`, alterado — sem o ouvinte de `unload` — e com as CVE-2020-11022/11023) | `fc9a93dd241f6b04` | declarar |
| `frappe-gantt.js` | Frappe Gantt 0.6.0, **alterado pelo SEI Pro** (código derivado) | MIT | **alterado**: alças de arrastar só com `edit_task`, rótulo sempre dentro da barra, popup escondido por `display`, meses em `\uXXXX`, cabeçalho | `8c63924fb3da4ebb` | Chrome: fica, declarado como código derivado (a MIT permite). Firefox: **sai do pacote** com `--sem-atividades` (04/12/2026) |
| `jkanban.min.js` | jKanban, build oficial do commit `c1915fc8e33fb4976adace01cddb06e79794ec39` (19/08/2021) do GitHub `riktar/jkanban`, posterior à 1.3.1 e fora do npm | Apache-2.0 | idêntico (trocado em 04/12/2026; antes tinha cabeçalho acrescentado — não era alteração do SEI Pro) | `23478c96f6e4f874` | declarar |
| `jquery.tagsinput-revisited.js` | jQuery Tags Input Revisited **2.1** (GitHub `underovsky/jquery-tagsinput-revisited`, tag `v2.1`; o npm só tem a 2.0.0) | MIT | idêntico byte a byte à tag `v2.1` (não era alteração do SEI Pro: a `whitelist` e a montagem sem concatenar HTML são do autor) | `65510899e3a8ad7c` | declarar |
| ~~`ckeditor/tableselection.js`~~ | plugin `tableselection` do CKEditor 4.20 adaptado (com 10 `console.log`) | — | **removido em 04/12/2026**: nenhum código o carregava desde 08/2022 (só constava do `web_accessible_resources`) | — | — |
| ~~`modalLink.js`~~ | cópia do plugin modalLink 1.1.0 **do próprio SEI** (`infra_js/modal/jquery.modalLink-1.0.0.js`) com namespace isolado | — | **removido em 04/12/2026**: o SEI 5 já traz o próprio `$.modalLink`; a cópia só era necessária quando o SEI Pro injetava o jQuery dele por cima do da página (até a 1.6.23) | — | — |
| `chosen.jquery.min.js` | Chosen **1.8.2-hanoii**, fork com versão própria (GitHub `hanoii/chosen`, release `v1.8.2-hanoii`, pacote `chosen_v1.8.2-hanoii.zip`); o fork só acrescenta a opção `normalize_search_text`, que o SEI Pro usa na busca sem acento | MIT | idêntico ao arquivo do pacote do fork (trocado em 04/12/2026; antes tinha o plugin `chosenImage` colado no fim) | `ab8ece2706fe65f2` | declarar |
| `chosenImage.jquery.js` | plugin chosenImage (GitHub `djgrant/chosen-image`, commit `e6566db85fa4fa92b8b8c5d75dd020e8570d2ae8`, `chosenImage/chosenImage.jquery.js`) | MIT (o do Chosen, no repositório) | idêntico (separado do `chosen.jquery.min.js` em 04/12/2026) | `2728c0d9699470a1` | declarar |
| `filerobot-image-editor.min.js` | Filerobot Image Editor 4.2.0 (build da Scaleflex de 26/04/2022, `cdn.scaleflex.it/plugins/filerobot-image-editor/4.2.0/`) | MIT | idêntico (trocado em 04/12/2026; antes tinha tirado as chamadas a `i18n.ultrafast.io` e `neo.wordplex.io` e escapado ▴▾). As chamadas agora ficam desligadas por `useBackendTranslations: false` na configuração (`editor/src/recursos/image-editor.ts`), e o arquivo é carregado com `scriptCharset: 'UTF-8'` (`checkLoadFileRobot`) | `e0159d39a5f1a70c` | declarar |
| `leaflet-geocoder.js` | Leaflet Control Geocoder **3.3.1** (`leaflet-control-geocoder@3.3.1/dist/Control.Geocoder.js`, renomeado) | BSD-2-Clause | idêntico (trocado em 04/12/2026; antes era o 2.3.0 sem o JSONP e sem o Bing, tirados à mão em 09/2026; a 3.x já não tem JSONP). O módulo dos Monitorados só usa o Nominatim | `dfd7e8e6d4285a3a` | declarar |
| `moment-duration-format.min.js` | Moment Duration Format **1.3.0** (`cdnjs.cloudflare.com/ajax/libs/moment-duration-format/1.3.0/moment-duration-format.min.js`) | MIT | idêntico (trocado em 04/12/2026; antes tinha um cabeçalho dizendo v2.2.2) | `4a33c3b963d12f15` | declarar |
| `jquery-table-edit.min.js` | SimpleTableCellEditor (GitHub `unwild`, commit `9a42c13653`), minificado e **alterado pelo SEI Pro** (código derivado): trava `isAssigned` que ignora cliques e teclas repetidos por 100 ms | MIT | não há arquivo oficial igual | `f2a7bc496aea8352` | Chrome: fica, declarado como código derivado; só o Atividades usa (o pré-carregamento do `sei-pro.js` saiu). Firefox: **sai do pacote** com `--sem-atividades` |
| `buffer.min.js` | **montagem própria, com receita**: moldura do SEI Pro (shims de `global`/`process`/`setImmediate` e um carregador mínimo) com o `index.js` de buffer 6.0.3, base64-js 1.5.1 e ieee754 1.2.1 embutidos **sem alteração** (conferido byte a byte com o npm). Usado pela exportação para DOCX (o `@turbodocx/html-to-docx`, até a 1.24.0, usa o `Buffer` do Node) | MIT / MIT / BSD-3-Clause | não existe arquivo oficial pronto para o navegador (o pacote buffer só publica CommonJS) | `08c5915d3d2dc98c` | receita em `bibliotecas/buffer/` (`npm install && node montar.mjs --conferir` reproduz o arquivo exato); vai no pacote de fontes |
| `ckeditor/ckeditor.js` | **montagem própria do CKEditor 5 v29.0.0**, com traduções pt-br embutidas | GPL-2.0-or-later | não existe arquivo oficial igual | `d36f183036fd3abf` | só o editor rico do Atividades usa (planos, termos, entidades, `openEditorDoc`). Chrome: fica. Firefox: **sai do pacote** com `--sem-atividades` (04/12/2026). Sai de vez com o Atividades |
| ~~`_chosen.jquery.min.js`~~ | segunda cópia do Chosen (1.8.7 oficial com o plugin `chosenImage` colado no fim) | — | **removido em 04/12/2026**: nenhum código nem manifest o citava | — | — |
| `jquery-preservar-plugins-pro.js` | código do SEI Pro (preserva plugins do jQuery da página) | AGPL-3.0 (SEI Pro) | — | `7729be0768790959` | código próprio: vai no pacote de fontes |
| `sei-pro-exportar-doc.js` | código do SEI Pro, gerado por `exportar-documento/build.mjs` | AGPL-3.0 (SEI Pro) | — | `5df92714f6e1a7c0` | código próprio: vai no pacote de fontes |

`ckeditor/tableselection.css` e `css/tableselection.css` saíram junto com o plugin (04/12/2026).

## Trocas feitas em 04/12/2026

Os 10 arquivos marcados como "trocado em 04/12/2026" foram substituídos pelo arquivo oficial, com o mesmo nome (nenhum
carregador mudou). Em 9 deles o código já era idêntico; só o moment mudou de versão (2.24.0 para 2.29.4). Conferência:
`tests/legado/moment-2-29-4.test.mjs` compara, com os plugins (`moment-duration-format`, `moment-weekday-calc`) e a
localização pt-br do SEI Pro, 25 chamadas típicas (parse nos formatos usados, formatação, diferenças, duração, dias
úteis): resultados iguais no 2.24.0 e no 2.29.4. Ao vivo no SEI SP 4.1.5: moment 2.29.4 com pt-br, tablesorter 2.31.3
ordenando, jmespath, CryptoJS, jquery-visible, toolbar e Dropzone carregados, sem erro novo no console (os avisos
"Permissions policy violation: unload" vêm do jQuery 3.7.0 do próprio SEI).

## Código alterado: decisões

As alterações foram feitas para resolver problemas reais. Antes de voltar ao original é preciso decidir, para cada uma,
como manter o efeito sem mexer na biblioteca:

- **jQuery** — o 3.4.1 do pacote era alterado (sem o ouvinte de `unload` do IE/Edge antigo, que gera o aviso
  "Permissions policy violation: unload" no Chrome) e tinha as CVE-2020-11022/11023. Trocado em 04/12/2026 pelo 3.7.1
  oficial, aceitando o aviso: nenhuma versão tira esse ouvinte (3.5.1, 3.7.1 e 4.0.0 ainda o têm) e o jQuery 3.7.0 do
  próprio SEI já gera o mesmo aviso. O jQuery da extensão roda no mundo isolado (content scripts); na página do SEI 4 e
  5 vale o 3.7.0 do SEI. Ele só é injetado na página quando a dela é mais antiga que 3.4.1 (SEI 3), regra mantida.
- **jKanban e Tags Input** — não eram alterações do SEI Pro (ver a tabela): o jKanban voltou ao build oficial do commit
  do autor e o Tags Input já era a `v2.1` do GitHub.
- **tableselection** — removido: nenhum código o carregava.
- **JSZip e jszip-utils** — removidos em 07/12/2026. Só o pré-visualizador de ZIP legado (`sei-functions-pro.js`) os carregava;
  ele passou para TS (`visualizacao-zip/`), com um leitor de ZIP próprio (`DecompressionStream`).
- **Frappe Gantt** — alterado de verdade. Usos: o Gantt antigo do histórico de tramitação (plano B: o módulo TS do
  processo, `processo/src/gantt`, desenha o próprio Gantt em SVG) e o Atividades/Projetos (em descontinuação). Decisão de
  04/12/2026: no Chrome fica, declarado como código derivado da 0.6.0 (MIT); no pacote do Firefox sai com
  `--sem-atividades` quando o `js/init_processo_arvore.js` está no pacote (`tools/gerar-pacote-firefox.mjs`,
  `LIBS_SO_ATIVIDADES`: tira o `.js` e o `.css` do zip, dos content scripts, do WAR e do `init.js`). O plano B do
  `sei-functions-pro.js` (`initGanttHistoryProc`) só pede o Frappe se o Gantt TS ainda não marcou a página.
- **modalLink** — removido em 04/12/2026. Era a cópia do `infra_js/modal/jquery.modalLink-1.0.0.js` do próprio SEI,
  carregada só no SEI 5, para repor o `$.modalLink` que o `infraAbrirJanelaModal` usa (assinatura, aviso de novidades). Ela
  contornava a injeção do jQuery do SEI Pro por cima do da página, que apagava o plugin; desde a 1.6.23 essa injeção só
  acontece no SEI 3. O aviso de novidades duplicado tinha outra causa (`forceOnLoadBody`, corrigida em `d163b408`).
  Testado no SEI 5.0.0 local com e sem a cópia (modal pelo `infraAbrirJanelaModal`, assinatura pela árvore e pelo editor:
  um modal, fechando no X, nos dois casos) e no SEI SP 4.1.5 (aviso de novidades único, fechando no X).

## Folhas de estilo e fontes

Não foram conferidas byte a byte nesta rodada (o item da Mozilla era sobre `js/lib/*`), mas entram na declaração:
`chosen.min.css`, `dropzone.min.css`, `frappe-gantt.css`, `jkanban.min.css` e `_jkanban.min.css` (duas cópias),
`jquery-ui.css`, `jquery.toolbar.css`, `leaflet.css` (com `images/`), `chart.min.css`,
`fontawesome.min.css` (Font Awesome Free 5.15.0) e `fontawesome.pro.min.css`.

## Fora de `dist/js/lib/`: código compilado

Os módulos em TypeScript (`dist/js/agente/`, `dist/js/ferramentas-pdf/`, `dist/js/editor/`, `dist/js/processo/` e os
demais gerados por `build.mjs`) vão compilados e compactados, com bibliotecas do npm embutidas. Para eles a Mozilla pede
o **código-fonte com as instruções de montagem**, enviado junto com o pacote, e não uma declaração por biblioteca. O
repositório tem esse código; falta preparar o pacote de fontes e a receita.

## Como refazer a conferência

Os scripts usados estão em `tools/conferir-bibliotecas/` (fora do git, como o resto de `tools/`): `conferir.mjs`
(comparação exata, percorrendo versões), `sem-cabecalho.mjs` (comparação sem os comentários do início),
`diferencas.mjs` e `restantes.mjs` (onde cada arquivo diverge). Ao trocar ou atualizar uma biblioteca, atualizar esta
tabela.
