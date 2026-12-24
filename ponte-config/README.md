# ponte-config

O que restava do `init.js`, do `init_all.js` e do `sei-functions-pro.js`. Gera três bundles:

- `dist/js/ponte-config.js` (content script): `versaoSei`, `isNewSEI`, classes `newSEI`/`isSEI_5`, `configBasePro`
  (sem credenciais), `configBasePro_atividades`, fontes de ícones e o script de página.
- `dist/js/ponte-config-ferramentas.js` (content script): injeta `sei-pro-ferramentaspdf.js`, fora do editor.
- `dist/js/ponte-config-pagina.js` (mundo da página): silenciador de `unload` do jQuery, recarga do `modalLink` do SEI e
  o socorro da janela de senha do processo sigiloso.

`npm run build` roda os testes antes de gerar.
