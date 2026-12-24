import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const saidas = [
  ['src/base/main.ts', '../dist/js/ponte-config.js'],
  ['src/opcoes/main.ts', '../dist/js/ponte-config-opcoes.js'],
  ['src/ferramentas/main.ts', '../dist/js/ponte-config-ferramentas.js'],
  ['src/pagina/main.ts', '../dist/js/ponte-config-pagina.js'],
];
for (const [entrada, saida] of saidas) {
  const outfile = fileURLToPath(new URL(saida, import.meta.url));
  await build({
    entryPoints: [fileURLToPath(new URL(entrada, import.meta.url))],
    outfile,
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['chrome116', 'firefox102'],
    charset: 'ascii',
    legalComments: 'none',
    banner: { js: '/* GERADO por ponte-config/build.mjs. NAO EDITE. Rode: npm run build */' },
  });
  if ((await readFile(outfile)).some((byte) => byte > 127)) throw new Error(`Bundle com bytes nao ASCII: ${saida}`);
}
console.log('Ponte de configuracao: bundles gerados.');
