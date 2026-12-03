// Converte os content_scripts do manifesto da extensao em uma tabela PHP de injecao.

export type RunAt = "document_start" | "document_end" | "document_idle";

export interface BlocoInjecao {
  incluir: string[];
  excluir: string[];
  js: string[];
  css: string[];
  runAt: RunAt;
  allFrames: boolean;
  /** Bloco que o injetor so emite quando o orgao configurou IA (o do Agente). */
  soComIA?: boolean;
}

// Corpo PCRE ancorado (sem delimitadores) sobre caminho+query; o PHP usa o delimitador '#'.
export function padraoParaRegex(padrao: string): string {
  const semEsquema = padrao.replace(/^[^:/]+:\/\//, "");
  const barra = semEsquema.indexOf("/");
  const caminho = barra === -1 ? "/" : semEsquema.slice(barra);
  const corpo = caminho
    .split("*")
    .map((parte) => parte.replace(/[.+?^${}()|[\]\\#]/g, "\\$&"))
    .join(".*");
  return `^${corpo}$`;
}

function unicos(lista: string[]): string[] {
  return [...new Set(lista)];
}

// Padrao amarrado a um host concreto (sem '*'), p.ex. "*://sei.exemplo.gov.br/*": o modulo roda dentro
// do proprio SEI e a tabela nao carrega host, entao ele viraria '^/.*$' (casaria tudo; como excluir,
// anularia o bloco inteiro). Padroes de host concreto sao regras de whitelabel da extensao e saem.
function hostConcreto(padrao: string): boolean {
  const m = padrao.match(/^[^:/]+:\/\/([^/]*)/);
  return m !== null && m[1] !== "" && !m[1].includes("*");
}

function regexes(padroes: string[] | undefined): string[] {
  return unicos((padroes ?? []).filter((p) => !hostConcreto(p)).map(padraoParaRegex));
}

// Copia do manifesto sem os arquivos dados nas listas js/css de cada content_scripts; entrada que fica sem js e
// sem css sai. Nao muda o original.
export function semArquivos<M extends { content_scripts: any[] }>(manifesto: M, arquivos: string[]): M {
  const fora = (lista: string[]) => lista.filter((a) => !arquivos.includes(a));
  const content_scripts = manifesto.content_scripts
    .map((bloco) => {
      const novo = { ...bloco };
      if (bloco.js) novo.js = fora(bloco.js);
      if (bloco.css) novo.css = fora(bloco.css);
      return novo;
    })
    .filter((bloco) => (bloco.js?.length ?? 0) + (bloco.css?.length ?? 0) > 0);
  return { ...manifesto, content_scripts };
}

// soComIA: arquivos js que marcam o bloco como "so com IA" (o bloco que traz algum deles).
export function gerarTabela(manifesto: { content_scripts: any[] }, opcoes: { removerJs: string[]; soComIA?: string[] }): BlocoInjecao[] {
  return manifesto.content_scripts.map((bloco) => {
    const js = ((bloco.js ?? []) as string[]).filter((arquivo) => !opcoes.removerJs.includes(arquivo));
    const entrada: BlocoInjecao = {
      incluir: regexes(bloco.matches),
      excluir: regexes(bloco.exclude_matches),
      js,
      css: bloco.css ?? [],
      runAt: bloco.run_at ?? "document_idle",
      allFrames: bloco.all_frames === true,
    };
    if (js.some((arquivo) => (opcoes.soComIA ?? []).includes(arquivo))) entrada.soComIA = true;
    return entrada;
  });
}

function textoPhp(valor: string): string {
  return `'${valor.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}

function listaPhp(lista: string[]): string {
  return `array(${lista.map(textoPhp).join(",")})`;
}

function blocoPhp(b: BlocoInjecao): string {
  return [
    "array(",
    `'incluir'=>${listaPhp(b.incluir)},`,
    `'excluir'=>${listaPhp(b.excluir)},`,
    `'js'=>${listaPhp(b.js)},`,
    `'css'=>${listaPhp(b.css)},`,
    `'run_at'=>${textoPhp(b.runAt)},`,
    `'all_frames'=>${b.allFrames ? "true" : "false"}${b.soComIA ? "," : ""}`,
    ...(b.soComIA ? ["'so_com_ia'=>true"] : []),
    ")",
  ].join("");
}

export function tabelaParaPhp(tabela: BlocoInjecao[], versao: string): string {
  const blocos = tabela.map((b) => `${blocoPhp(b)},`).join("\n");
  return `<?php return array('versao'=>${textoPhp(versao)},'blocos'=>array(\n${blocos}\n));\n`;
}
