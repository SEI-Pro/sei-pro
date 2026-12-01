// Converte os content_scripts do manifesto da extensao em uma tabela PHP de injecao.

export type RunAt = "document_start" | "document_end" | "document_idle";

export interface BlocoInjecao {
  incluir: string[];
  excluir: string[];
  js: string[];
  css: string[];
  runAt: RunAt;
  allFrames: boolean;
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

function regexes(padroes: string[] | undefined): string[] {
  return unicos((padroes ?? []).map(padraoParaRegex));
}

export function gerarTabela(manifesto: { content_scripts: any[] }, opcoes: { removerJs: string[] }): BlocoInjecao[] {
  return manifesto.content_scripts.map((bloco) => ({
    incluir: regexes(bloco.matches),
    excluir: regexes(bloco.exclude_matches),
    js: ((bloco.js ?? []) as string[]).filter((arquivo) => !opcoes.removerJs.includes(arquivo)),
    css: bloco.css ?? [],
    runAt: bloco.run_at ?? "document_idle",
    allFrames: bloco.all_frames === true,
  }));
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
    `'all_frames'=>${b.allFrames ? "true" : "false"}`,
    ")",
  ].join("");
}

export function tabelaParaPhp(tabela: BlocoInjecao[], versao: string): string {
  const blocos = tabela.map((b) => `${blocoPhp(b)},`).join("\n");
  return `<?php return array('versao'=>${textoPhp(versao)},'blocos'=>array(\n${blocos}\n));\n`;
}
