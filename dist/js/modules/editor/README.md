# Módulos do Editor SEI Pro (`js/modules/editor/`)

> **Aviso (06/12/2026):** o editor inteiro foi portado para TypeScript (pacote [`editor/`](../../../../editor/) na raiz,
> bundle `js/editor/pagina.js`). Os módulos desta pasta, o monólito `js/sei-pro-editor.js` e o adapter legado
> `js/sei-pro-editor-adapter.js` foram apagados. Veja `editor/README.md`.

## O que sobra aqui

- `tabela-colunas.js`, **gerado** a partir de [`tabela-colunas/`](../../../../tabela-colunas/) (TypeScript, com
  testes). Não edite aqui: altere o fonte e rode `npm run build` naquela pasta.

## Como ele carrega

O núcleo TS do editor (`editor/src/nucleo/compat.ts`) injeta `js/modules/editor/tabela-colunas.js` na página do
editor e expõe a fachada mínima `window.SeiProEditorAdapter` (`getInstance`, `openDialog`, `addContextMenu`,
`registerFeature`), que é tudo o que o módulo usa. O botão `.getTabelaColunasButtom` e o clique estão na barra do
núcleo (`editor/src/nucleo/barra/catalogo.ts`). Por isso `js/modules/editor/*.js` continua em
`web_accessible_resources` no `manifest.json`.

## Recurso novo

Não crie módulo novo nesta pasta: recurso novo do editor vai para `editor/src/recursos/<id>.ts` (ver
`editor/README.md`).
