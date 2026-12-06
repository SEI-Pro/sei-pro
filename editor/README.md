# editor

Editor de documentos do SEI Pro em TypeScript. Substituiu o legado do editor recurso por recurso e, por fim, o
monolito (`dist/js/sei-pro-editor.js`) e o adapter legado (`dist/js/sei-pro-editor-adapter.js`), ambos apagados. Do
legado ficam so `dist/js/modules/editor/tabela-colunas.js` (gerado de `tabela-colunas/`) e os ajudantes genericos do
`sei-functions-pro.js` que o nucleo chama por `window`. Desenho: `docs/superpowers/specs/2026-11-20-editor-ts-design.md`.

## Como roda

- `dist/js/init_editor.js` (content script isolado, `src/ponte/`): grava no `<html>` o atributo
  `data-seipro-editor-ts="id1,id2,..."` e injeta o bundle.
- `dist/js/editor/pagina.js` (mundo da pagina, `src/pagina/`): so la existe o CKEditor (`CKEDITOR.instances` no CK4;
  `ckeditorInstance` e `INFRA_EDITOR_CONFIG` no CK5). Instala em `window` os globais de cada recurso (mesmos nomes
  do legado) e inicia os recursos quando o editor esta pronto.
- O atributo sempre termina em `nucleo` (`src/nucleo/`, `ID_NUCLEO` em `src/contrato.ts`): o nucleo TS monta a barra do
  SEI Pro e faz o que o monolito fazia (boot, instancias CK4, imagens, teclas, campos dinamicos, certidao e documento
  automatico, dialogos de link do CK4). A fachada minima `window.SeiProEditorAdapter` (`nucleo/compat.ts`) atende quem
  ficou (`modules/editor/tabela-colunas.js`, que o proprio nucleo injeta). Sem o bundle (falha de carga) o editor fica
  sem as ferramentas do SEI Pro: nao ha mais legado para cair.

## Estrutura

- `src/adaptador/`: CK4 e CK5 atras de uma interface unica (`Adaptador`); recursos nunca falam com `CKEDITOR.*`.
- `src/recursos/<id>.ts`: um recurso por arquivo (`Recurso`: `id`, `globais`, `iniciar`); registrar em `ids.ts` e `indice.ts`.
- `src/ui/`: dialogo (sem "Cancelar") e aviso por DOM API, sem `innerHTML`; `src/util/`: helpers.
- `tests/`: provas com linkedom e CKEditor falsos (`tests/falsos/`), sem framework. `tests/contrato-legado.json`
  congela os globais que o legado chamava dos modulos apagados; `tests/legado-*.json` congelam o comportamento do
  monolito e das funcoes de D6 do `sei-functions-pro.js`. Os geradores (`tests/gerar-legado-*.ts`) leem esses arquivos
  apagados do commit da master em que ainda existiam, pelo `git show` (`tests/fonte-legado.ts`, `SPRO_LEGADO_REF`).

## Comandos

    npm install && npm run tipos && npm run verificar && npm run checar
    npm run build            # gera dist/js/editor/pagina.js e dist/js/init_editor.js (ASCII)

## Novo recurso

1. Fixar casos entrada -> saida no teste (o legado, quando houver, sai de `git show`: ver `tests/fonte-legado.ts`).
2. Teste em `tests/recursos/<id>.ts` nos dois editores (`nosDoisEditores`), registrar em `tests/verificar.ts`.
3. `src/recursos/<id>.ts` (globais com os nomes que a barra do nucleo chama, `acao` em `nucleo/barra/catalogo.ts`);
   registrar em `ids.ts` e `indice.ts`.
4. Validar ao vivo no CK4 (SP; SEI 3: `sei3-local`) e no CK5 (ANTAQ ou `sei5-local`), ver `vivo/README.md`; o nucleo
   tem a suite `node vivo/suite.cjs nucleo <sp|antaq|local>`. **Depois de `installExtension` o primeiro carregamento usa o content
   script antigo: confira `data-seipro-editor-ts` e recarregue pelo menos 2 vezes.**
5. Se o recurso substituir codigo do `sei-functions-pro.js`, apagar la so com prova de referencias vivas (`acorn`),
   `node tools/check-dom-injection.mjs` e `node tools/escape-nonascii.mjs --check`.

## Armadilhas conhecidas

- SEI 4.1: a barra e compartilhada e mora no wrapper da 1a instancia (Cabecalho, somente leitura); `getInstance`
  prefere a instancia com foco.
- CK5: o cursor do model fica na raiz focada; escritas em raiz somente leitura sao ignoradas. Classe/estilo/atributo
  so pelo model (`window.SeiProGhs`, recurso `ghs-unlock`); o estilo SEI do paragrafo e o atributo `estilo`.
