/**
 * Normalizacao do HTML da legistica para comparar o motor TS com o golden do legado (`legado-legistica.json`).
 * O legado gera `data-ref` aleatorio (`randomString(16)`) e a ordem dos atributos depende de quem escreveu primeiro,
 * entao a comparacao so vale depois de:
 *  - trocar todo `data-ref="..."` e `data-anchor="..."` por `r1`, `r2`... na ordem em que o valor aparece pela primeira vez
 *    (valores iguais viram o mesmo `rN`, o que preserva a ligacao entre a referencia cruzada e o dispositivo);
 *  - ordenar os atributos de cada tag em ordem alfabetica, sempre com aspas duplas;
 *  - tirar o `contenteditable` dos `span.tooltips` (o legado o poe e o portao do SEI Pro o derruba).
 * Sem dependencias: so texto, para valer tanto no gerador (jsdom) quanto nos testes (linkedom).
 * Usada pelo gerador `gerar-legado-legistica.ts` e pelo teste da legistica.
 */

const TAG_ABERTURA = /<([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>"']+))?)*)\s*(\/?)>/g;
const ATRIBUTO = /([^\s=>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+)))?/g;

export function normalizarLegistica(html: string): string {
  const tokens = new Map<string, string>();
  const token = (valor: string): string => {
    let t = tokens.get(valor);
    if (!t) {
      t = `r${tokens.size + 1}`;
      tokens.set(valor, t);
    }
    return t;
  };
  return html.replace(TAG_ABERTURA, (_tudo, nome: string, atributos: string, fecha: string) => {
    const lista: Array<[string, string | null]> = [];
    for (const m of atributos.matchAll(ATRIBUTO)) {
      const valor = m[2] ?? m[3] ?? m[4] ?? null;
      lista.push([m[1], valor]);
    }
    const classe = lista.find(([n]) => n === "class")?.[1] ?? "";
    const ehTooltip = nome.toLowerCase() === "span" && classe.split(/\s+/).includes("tooltips");
    const saida = lista
      .filter(([n]) => !(ehTooltip && n === "contenteditable"))
      .map(([n, v]): [string, string | null] => [n, v !== null && (n === "data-ref" || n === "data-anchor") ? token(v) : v])
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
      .map(([n, v]) => (v === null ? n : `${n}="${v}"`));
    return `<${nome}${saida.length ? ` ${saida.join(" ")}` : ""}${fecha ? " /" : ""}>`;
  });
}
