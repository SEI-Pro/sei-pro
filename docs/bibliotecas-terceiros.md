# Bibliotecas de terceiros no pacote do SEI Pro

Inventário do código, das folhas de estilo e das fontes de outros autores que vão dentro da extensão (`dist/`), com versão
e origem de cada um. Atualizado em 24/12/2026. Ao trocar, atualizar ou remover uma biblioteca, atualizar esta página.

**Por que existe.** A Mozilla pede que cada biblioteca no pacote do Firefox seja **idêntica** a uma versão oficial, com
origem e versão informadas; a que não for precisa vir com código-fonte e modo de montagem.

**O resto do JavaScript.** Todos os outros arquivos `.js` de `dist/` são gerados dos pacotes TypeScript do repositório
(começam por `/* GERADO por <pacote>/build.mjs ...`). Não há JavaScript escrito à mão em `dist/`.

## JavaScript (11 arquivos)

SHA-256 abreviado (16 caracteres) do arquivo como está no pacote.

| Arquivo (em `dist/`) | Biblioteca e versão | Licença | Origem | SHA-256 |
|---|---|---|---|---|
| `js/lib/filerobot-image-editor.min.js` | Filerobot Image Editor 4.2.0 | MIT | oficial, `cdn.scaleflex.it/plugins/filerobot-image-editor/4.2.0/` | `e0159d39a5f1a70c` |
| `js/lib/html-to-docx.browser.js` | @turbodocx/html-to-docx 1.22.0 | MIT | oficial, npm (`dist/html-to-docx.browser.js`) | `7cd610b42451ea0a` |
| `js/lib/leaflet.js` | Leaflet 1.7.1 | BSD-2-Clause | oficial, npm `leaflet` (`dist/leaflet.js`) | `c837347a297c1a35` |
| `js/lib/leaflet-geocoder.js` | Leaflet Control Geocoder 3.3.1 | BSD-2-Clause | oficial, npm `leaflet-control-geocoder` (`dist/Control.Geocoder.js`, renomeado) | `dfd7e8e6d4285a3a` |
| `js/lib/mammoth.browser.min.js` | mammoth 1.9.1 | BSD-2-Clause | oficial, npm (`mammoth.browser.min.js`) | `78afc1f7bd087923` |
| `js/lib/buffer.min.js` | buffer 6.0.3, base64-js 1.5.1 e ieee754 1.2.1 | MIT / MIT / BSD-3-Clause | **montagem própria**: os três módulos do npm sem alteração, dentro de um carregador mínimo nosso. Receita em `bibliotecas/buffer/` (`npm install && node montar.mjs --conferir` reproduz o arquivo byte a byte) | `08c5915d3d2dc98c` |
| `vendor/ferramentas-pdf/pdfjs/pdf.worker.min.mjs` | pdfjs-dist 6.3.289 | Apache-2.0 | npm, `build/pdf.worker.min.mjs` | `8ab0e5e30031b4a0` |
| `vendor/ferramentas-pdf/pdfjs/wasm/jbig2_nowasm_fallback.js` | pdfjs-dist 6.3.289 | ver `LICENSE_JBIG2` e `LICENSE_PDFJS_JBIG2` | npm, `wasm/` | `04c795a6657a4553` |
| `vendor/ferramentas-pdf/pdfjs/wasm/openjpeg_nowasm_fallback.js` | pdfjs-dist 6.3.289 | ver `LICENSE_OPENJPEG` e `LICENSE_PDFJS_OPENJPEG` | npm, `wasm/` | `0f998419819da449` |
| `vendor/ferramentas-pdf/tesseract/worker.min.js` | tesseract.js 7.0.0 | Apache-2.0 | npm, `dist/worker.min.js` | `7ecfa6dd9d82721f` |
| `vendor/ferramentas-pdf/tesseract/core/tesseract-core-simd-lstm.wasm.js` | tesseract.js-core 7.0.0 | Apache-2.0 | npm | `c58b46a4c796c0b8` |

Os arquivos de `dist/vendor/ferramentas-pdf/` são copiados do `node_modules` por `ferramentas-pdf/build.mjs`, nas versões
travadas no `package-lock.json` do pacote.

## Dados que acompanham as Ferramentas de PDF (`dist/vendor/ferramentas-pdf/`)

| Caminho | O que é | Origem e licença |
|---|---|---|
| `pdfjs/wasm/{jbig2,openjpeg,qcms_bg}.wasm` | decodificadores de imagem e de cor | pdfjs-dist 6.3.289; arquivos `LICENSE_*` na mesma pasta |
| `pdfjs/standard_fonts/Foxit*.pfb` | fontes padrão do PDF | pdfjs-dist 6.3.289; `LICENSE_FOXIT` |
| `pdfjs/standard_fonts/LiberationSans-*.ttf` | idem | pdfjs-dist 6.3.289; `LICENSE_LIBERATION` |
| `pdfjs/iccs/CGATS001Compat-v2-micro.icc` | perfil de cor | pdfjs-dist 6.3.289; CC0 1.0 (`iccs/LICENSE`) |
| `tesseract/lang/por.traineddata.gz` | modelo de português do OCR | `tessdata_fast` do projeto Tesseract (Apache-2.0); versionado em `ferramentas-pdf/assets/` |

## Folhas de estilo, imagens e fontes

| Arquivo (em `dist/`) | O que é | Licença |
|---|---|---|
| `css/leaflet.css` e `css/images/*.png` (5 imagens) | Leaflet 1.7.1 | BSD-2-Clause |
| `css/fontawesome.min.css` e `webfonts/fa-{brands-400,regular-400,solid-900}.*` | Font Awesome Free 5.15.0 | ícones CC BY 4.0, fontes SIL OFL 1.1, código MIT |

As folhas de estilo não foram conferidas byte a byte com o publicado. `css/sei-pro.css`, nossa, também tem regras de
aparência adaptadas de plugins que saíram do pacote (por exemplo, `.tagsinput`, do jQuery Tags Input).

## Bibliotecas compiladas dentro dos pacotes TypeScript

Vão compactadas nos arquivos gerados. Para elas a Mozilla pede o código-fonte com as instruções de montagem, que é o
pacote de fontes (`tools/pacote-fontes-amo/`).

A tabela traz as dependências diretas; as que elas puxam (como `pako` e `@pdf-lib/*`) vão junto.

| Biblioteca | Versão | Licença | Pacote que a usa |
|---|---|---|---|
| @cantoo/pdf-lib | 2.9.1 | MIT | `ferramentas-pdf` |
| pdfjs-dist | 6.3.289 | Apache-2.0 | `ferramentas-pdf` |
| tesseract.js | 7.0.0 | Apache-2.0 | `ferramentas-pdf` |
| fflate | 0.8.3 | MIT | `ferramentas-pdf`, `acoes-lote` |
| DOMPurify | 3.5.2 | MPL-2.0 ou Apache-2.0 | `editor` |
| qrcode-generator | 2.0.4 | MIT | `editor` |
| fractional-indexing | 3.4.0 | CC0-1.0 | `sei-comum` |
| Frappe Gantt (cópia ajustada no repositório) | 1.2.2 (ajustes em `projetos/src/vendor/frappe-gantt/AJUSTES.md`) | MIT | `projetos` |

## Como refazer a conferência

`node tools/conferir-bibliotecas/conferir.mjs <raiz do repositório>` compara os arquivos de `dist/js/lib/` com o
publicado (`sem-cabecalho.mjs`, `restantes.mjs`, `diferencas.mjs` e `uso.mjs` completam). `tools/` é local, fora do git.
