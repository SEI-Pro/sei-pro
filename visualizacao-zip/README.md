# visualizacao-zip

Pré-visualizador de pacotes ZIP do SEI Pro, em TypeScript e sem biblioteca: o diretório central do ZIP é lido à mão
(`src/zip/leitor.ts`) e os dados deflate são expandidos com `DecompressionStream('deflate-raw')` (`src/zip/extrair.ts`).
Nomes sem a flag UTF-8 são lidos como CP437 (`src/zip/cp437.ts`), como fazem os ZIPs do Windows.

Não há suporte a ZIP64 nem a arquivos criptografados: o leitor lança `ErroZip` e a interface mostra uma mensagem.

## Comandos

- `npm install`
- `npm run verificar`: testes (tsx + linkedom), saída `OK n: nome`
- `npm run tipos` e `npm run checar`: TypeScript e biome
- `npm run build`: verifica e gera `../dist/js/init_visualizacao_zip.js` (só ASCII; o arquivo gerado vai no commit)
