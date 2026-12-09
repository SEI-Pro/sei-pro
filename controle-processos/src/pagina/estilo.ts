/** O CSS viaja dentro do JS e entra numa <style> de cada documento onde há algo desenhado (quadro da árvore e topo). */
const ID = "spro-controle-estilo";

export function garantirEstilo(doc: Document, css: string): void {
  if (!css || doc.getElementById(ID)) return;
  const el = doc.createElement("style");
  el.id = ID;
  el.textContent = css;
  (doc.head ?? doc.documentElement).append(el);
}
