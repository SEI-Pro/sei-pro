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
| Idêntico ao oficial | 24 | declarar origem e versão (10 deles trocados pelo oficial em 04/12/2026: 8 tinham cabeçalho acrescentado, o jQuery UI tinha 1 caractere trocado e o moment era o 2.24.0 com cabeçalho de 2.29.4) |
| Código alterado pelo SEI Pro | 6 | decidir caso a caso (ver abaixo) |
| Versão não identificada ou fork de terceiro | 5 | trocar por uma versão oficial e testar |
| Montagem própria (não existe como arquivo oficial) | 2 | entregar fonte e receita, ou separar nos originais |
| Código do próprio SEI Pro | 2 | entra no pacote de código-fonte, não é de terceiros |
| Sem uso (ninguém carrega) | 1 | remover |

São 40 arquivos JavaScript, mais o `ckeditor/tableselection.css`.

Além do JavaScript, há uma pendência de licença no **Font Awesome Pro** (ver "Folhas de estilo e fontes").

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
| `jszip.min.js` | JSZip 3.10.0 | MIT ou GPL-3.0+ | idêntico | `449129fe5458a0ff` | declarar |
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
| `jszip-utils.min.js` | jszip-utils 0.1.0 | MIT ou GPL-3.0 | idêntico (trocado em 04/12/2026; antes tinha o cabeçalho do JSZip, outra biblioteca) | `e4686a0e93c1d5ba` | declarar |
| `jquery-ui.min.js` | jQuery UI 1.12.1, **build completo** (`jquery-ui-dist`; não é build customizado, como se supunha) | MIT | idêntico (trocado em 04/12/2026; antes tinha 1 caractere trocado numa expressão regular) | `28ce75d953678c49` | declarar |
| `moment.min.js` | moment 2.29.4 (`min/moment.min.js`) | MIT | idêntico (trocado em 04/12/2026; antes era o 2.24.0 com cabeçalho dizendo 2.29.4, na faixa da CVE-2022-31129) | `f343aa319a17a3fc` | declarar |
| `jquery-3.4.1.min.js` | jQuery 3.4.1 | MIT | **alterado**: retirado o ouvinte de `unload` do IE/Edge antigo (aviso "Permissions policy violation: unload" no Chrome) | `9ac296ee3f2e934c` | ver "Código alterado" |
| `frappe-gantt.js` | Frappe Gantt 0.6.0 | MIT | **alterado**: 15 trechos (opção `edit_task`, meses em `\uXXXX`, cabeçalho) | `8c63924fb3da4ebb` | ver "Código alterado" |
| `jkanban.min.js` | jKanban 1.3.1 | Apache-2.0 | **alterado**: evento `context` e outras mudanças no meio do código | `3c3aca4e362c4b4e` | ver "Código alterado" |
| `jquery.tagsinput-revisited.js` | jQuery Tags Input Revisited 2.0.0 | MIT | **alterado**: opção `whitelist`, botão de remover no lugar do link | `65510899e3a8ad7c` | ver "Código alterado" |
| `ckeditor/tableselection.js` | plugin `tableselection` do CKEditor 4 (base 4.17–4.19) | GPL-2.0+ / LGPL / MPL (CKEditor 4) | **alterado**: 99 trechos (função de abertura comentada, classes e chamadas trocadas) | `7e46ad1e1f2fab50` | ver "Código alterado" |
| `modalLink.js` | plugin jQuery modalLink 1.1.0, **modificado para o SEI Pro** ("isolated namespace ... (SEI Pro)") | não declarada no arquivo | sem original público para conferir | `2f8b76312dd749af` | identificar a origem e a licença; se não houver, tratar como código próprio |
| `chosen.jquery.min.js` | Chosen **1.8.2-hanoii** (fork de terceiro, não é versão oficial) | MIT | não confere com o 1.8.2 nem com o 1.8.3 oficiais | `5b51983a468ae985` | trocar pelo Chosen 1.8.7 oficial e testar o caso do select oculto |
| `filerobot-image-editor.min.js` | Filerobot Image Editor (cabeçalho diz 4.2.0) | MIT | não confere com 4.0.0–4.3.7 do CDN da Scaleflex | `e8d84e1bfd1fe509` | trocar por uma versão oficial e testar o editor de imagem |
| `leaflet-geocoder.js` | Leaflet Control Geocoder (versão não identificada) | BSD-2-Clause | não confere com nenhuma versão do npm | `673109833b3062fc` | trocar por uma versão oficial e testar o mapa |
| `moment-duration-format.min.js` | Moment Duration Format (cabeçalho diz 2.2.2) | MIT | não confere: a 2.2.2 oficial minificada tem 13 KB; este tem 4 KB | `2713bf2f328b3eac` | trocar pela 2.2.2 oficial e testar |
| `jquery-table-edit.min.js` | SimpleTableCellEditor (GitHub `unwild`), **renomeado** e minificado por terceiro | MIT (repositório) | o repositório não publica versão minificada nem tags | `f2a7bc496aea8352` | usar o `SimpleTableCellEditor.js` do repositório com o nome original, fixando o commit |
| `buffer.min.js` | **montagem própria**: buffer 6.0.3 + base64-js 1.5.1 + ieee754 1.2.1 + shims de `global`/`process` | MIT / MIT / BSD-3-Clause | não existe como arquivo oficial | `08c5915d3d2dc98c` | separar nos originais ou entregar fonte e receita |
| `ckeditor/ckeditor.js` | **montagem própria do CKEditor 5 v29.0.0**, com traduções pt-br embutidas | GPL-2.0-or-later | não existe como arquivo oficial | `d36f183036fd3abf` | entregar o projeto de montagem (lista de plugins) ou trocar por um build oficial |
| `_chosen.jquery.min.js` | Chosen 1.8.7 oficial **com um plugin `chosenImage` colado no fim** | MIT | **ninguém carrega** | `6a0118de85d363cf` | remover |
| `jquery-preservar-plugins-pro.js` | código do SEI Pro (preserva plugins do jQuery da página) | AGPL-3.0 (SEI Pro) | — | `7729be0768790959` | código próprio: vai no pacote de fontes |
| `sei-pro-exportar-doc.js` | código do SEI Pro, gerado por `exportar-documento/build.mjs` | AGPL-3.0 (SEI Pro) | — | `5df92714f6e1a7c0` | código próprio: vai no pacote de fontes |

`ckeditor/tableselection.css` (1 KB) acompanha o plugin do CKEditor 4 e entra na mesma decisão dele.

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

- **jQuery 3.4.1** — o ouvinte de `unload` só existia para o IE/Edge antigo e gerava aviso no Chrome. Opções: aceitar o
  aviso com o arquivo oficial, ou subir para uma versão do jQuery que já não tenha esse trecho (exige teste amplo, porque o
  SEI Pro injeta este jQuery na página; ver `jquery-preservar-plugins-pro.js`).
- **Frappe Gantt, jKanban, Tags Input, tableselection** — as mudanças são funcionalidades do SEI Pro dentro da biblioteca.
  Para a Mozilla, o caminho é tratá-las como **código próprio derivado**: declarar a base (versão e licença), entregar o
  arquivo com as diferenças documentadas no pacote de fontes, ou mover a mudança para fora (código do SEI Pro que estende a
  biblioteca oficial). Frappe Gantt e jKanban são usados pelo Atividades/Projetos, que está sendo descontinuado e já sai do
  pacote do Firefox com `--sem-atividades`: confirmar se ainda há uso fora dele antes de investir.

## Folhas de estilo e fontes

Não foram conferidas byte a byte nesta rodada (o item da Mozilla era sobre `js/lib/*`), mas entram na declaração:
`chosen.min.css`, `dropzone.min.css`, `frappe-gantt.css`, `jkanban.min.css` e `_jkanban.min.css` (duas cópias),
`jquery-ui.css`, `jquery.toolbar.css`, `leaflet.css` (com `images/`), `chart.min.css`, `tableselection.css`,
`fontawesome.min.css` (Font Awesome Free 5.15.0) e `fontawesome.pro.min.css`.

**Pendência de licença — Font Awesome Pro.** `css/fontawesome.pro.min.css` é o **Font Awesome Pro 5.14.0** ("Commercial
License"), e as 25 fontes Pro estão em `dist/webfonts/pro/`, no repositório público desde 2022 (commit `15d301d8`), e
são carregadas pelo `manifest.json`. A licença comercial do Font Awesome Pro, em geral, não permite redistribuir os
arquivos Pro num projeto aberto. Decisão do autor: conferir os termos da licença em uso; se não cobrir a redistribuição,
trocar os ícones Pro pelos equivalentes do Font Awesome Free (que já está no pacote) e retirar os arquivos Pro.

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
