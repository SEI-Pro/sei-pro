import { readFileSync } from "node:fs";
import { DOMParser } from "linkedom";

const RAIZ = new URL("../../sei-nucleo/tests/fixtures/", import.meta.url);

/** HTML de uma fixture real do sei-nucleo (`sei41/trabalhar.html`). */
export function fixture(caminho: string): string {
  return readFileSync(new URL(caminho, RAIZ), "utf8");
}

export function documento(caminho: string): Document {
  const doc = new DOMParser().parseFromString(fixture(caminho), "text/html") as unknown as Document;
  (globalThis as { document?: Document }).document = doc;
  return doc;
}
