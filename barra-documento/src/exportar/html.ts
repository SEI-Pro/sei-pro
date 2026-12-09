/** "Baixar documento (HTML)": o HTML do documento mostrado, como o legado o salvava (com o prólogo HTML 4.01 e a marca BOM). */

const PROLOGO = '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">';

export function htmlDoDocumento(conteudo: Document): string {
  return PROLOGO + conteudo.documentElement.outerHTML;
}

export function baixarArquivo(doc: Document, blob: Blob, nome: string): void {
  const url = URL.createObjectURL(blob);
  const link = doc.createElement("a");
  link.href = url;
  link.download = nome;
  doc.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function baixarHtml(doc: Document, conteudo: Document, nomeArquivo: string): void {
  baixarArquivo(doc, new Blob(["﻿", htmlDoDocumento(conteudo)]), `${nomeArquivo}.html`);
}

/** Porte de `getNomeSei`/`getNrSei`: o nome do arquivo é "<documento> (<citação><nº SEI>)". */
export function nomeDoArquivo(prefixo: string, titulo: string, numero: string): string {
  const base = titulo.trim() || "documento";
  return numero ? `${base} (${prefixo}${numero})` : base;
}
