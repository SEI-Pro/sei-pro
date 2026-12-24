# ponte-config

O que restava do `init.js`, do `init_all.js` e do `sei-functions-pro.js`. Gera quatro bundles:

- `dist/js/ponte-config.js` (content script): `versaoSei`, `isNewSEI`, classes `newSEI`/`isSEI_5`, fontes de ícones,
  o script de página e a limpeza das chaves de IA antigas. Cobertura ampla.
- `dist/js/ponte-config-opcoes.js` (content script): `configBasePro` (sem credenciais) e `configBasePro_atividades`. No
  manifest, só onde o `init.js` rodava.
- `dist/js/ponte-config-ferramentas.js` (content script): injeta `sei-pro-ferramentaspdf.js`, fora do editor.
- `dist/js/ponte-config-pagina.js` (mundo da página): silenciador de `unload` do jQuery, recarga do `modalLink` do SEI e
  o socorro da janela de senha do processo sigiloso.

`npm run build` roda os testes antes de gerar.
