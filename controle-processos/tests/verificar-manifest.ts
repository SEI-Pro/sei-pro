import { readFileSync } from "node:fs";
import { checar, secao } from "./util";

/** O corte do `sei-pro.js` no Controle so vale se TODO pacote levar os quatro content scripts do Controle. */
export function verificarManifest(): void {
  secao("manifest: os quatro content scripts do Controle");
  const m = JSON.parse(readFileSync(new URL("../../dist/manifest.json", import.meta.url), "utf8")) as {
    content_scripts: Array<{ js?: string[]; matches?: string[]; exclude_matches?: string[]; all_frames?: boolean }>;
  };
  const bloco = (nome: string) => m.content_scripts.find((c) => (c.js ?? []).includes(`js/${nome}.js`));
  const ref = bloco("init_favoritos");
  for (const nome of ["init_controle_processos", "init_prazos", "init_ordem_paineis", "init_grade_controle"]) {
    const b = bloco(nome);
    checar(
      `${nome}: bloco com os mesmos matches e exclusoes do init_favoritos`,
      !!b && !!ref && JSON.stringify(b.matches) === JSON.stringify(ref.matches) && JSON.stringify(b.exclude_matches ?? []) === JSON.stringify(ref.exclude_matches ?? []),
    );
  }
  checar("controle-processos so na janela de topo", bloco("init_controle_processos")?.all_frames === false);
}
