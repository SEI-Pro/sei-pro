import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const saidas = [
  ['src/pagina/main.ts', '../dist/js/init_barra_documento.js'],
  ['src/pagina/main-html.ts', '../dist/js/init_barra_documento_html.js'],
];
for (const [entrada, saida] of saidas) {
  const outfile = fileURLToPath(new URL(saida, import.meta.url));
  await build({
    entryPoints: [fileURLToPath(new URL(entrada, import.meta.url))],
    outfile,
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['chrome116', 'firefox115'],
    charset: 'ascii',
    legalComments: 'none',
    loader: { '.css': 'text' },
    banner: { js: '/* GERADO por barra-documento/build.mjs. NAO EDITE. Rode: npm run build */' },
  });
  if ((await readFile(outfile)).some((byte) => byte > 127)) throw new Error(`Bundle com bytes nao ASCII: ${saida}`);
}
console.log('Barra do documento: bundles gerados.');
