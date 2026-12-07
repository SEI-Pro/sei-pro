/**
 * Alertas de redacao dos dispositivos (porte de `checkText`, `alertText` e `getCodTip` de `sei-legis.js`, legado
 * apagado em 07/12/2026), com as correcoes deliberadas: "dever ser" -> "devem ser", "ponto e u00EDrgula" -> "ponto e
 * virgula", o texto dos itens sem "dois pontos (:)" (a regra deles, como a do legado, nunca o aceitou) e o rotulo
 * digitado (`Art.`, `Inc.`, `Alin.`, `Item.`) tirado do inicio sem diferenciar maiusculas (antes `Inc.` gerava alerta
 * espurio).
 */

export type TipoDispositivo = "art" | "par" | "inc" | "alin" | "item";

const TEXTOS: Record<number, string> = {
  0: "Artigos e parágrafos devem ser terminados com ponto final (.) ou dois pontos (:), sem espaço antes da pontuação. ",
  1: "Artigos e parágrafos devem ser iniciados com letra maiúscula. ",
  2: "Incisos ou Alíneas devem ser terminados com ponto final (.), dois pontos (:) ou ponto e vírgula (;), sem espaço antes da pontuação. ",
  3: "Incisos ou Alíneas devem ser iniciados com letra minúscula. ",
  4: "Itens devem ser terminados com ponto final (.) ou ponto e vírgula (;), sem espaço antes da pontuação. ",
  5: "Itens devem ser iniciados com letra minúscula.",
};

const escaparRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Codigos de alerta do dispositivo. `texto` e o texto do paragrafo como a legistica o ve (o rotulo do dispositivo ja
 * enumerado volta a ser o rotulo curto: "art. Fica..."); `rotulo` e o rotulo sem o ponto (o `disp` do legado: "art",
 * "inc"...), tirado do inicio com o ponto literal e sem diferenciar maiusculas. Para `par` o rotulo e "par" e o texto
 * comeca pelo "§": nada e tirado e o "§" nunca alerta a maiuscula (como no legado).
 */
export function codigosDeAlerta(texto: string, tipo: TipoDispositivo, rotulo: string): number[] {
  const corpo = texto
    .trim()
    .replace(new RegExp(`^${escaparRegex(rotulo)}[.]`, "i"), "")
    .trim();
  const primeiro = corpo.charAt(0);
  const ultimo = corpo.slice(-1);
  const ultimaPalavra = corpo.split(" ").pop() ?? "";
  const conjuncao = ultimaPalavra === "e" || ultimaPalavra === "ou";
  const codigos: number[] = [];
  if (tipo === "art" || tipo === "par") {
    if (ultimo !== "." && ultimo !== ":") codigos.push(0);
    if (primeiro !== primeiro.toUpperCase()) codigos.push(1);
  } else if (tipo === "inc" || tipo === "alin") {
    if (ultimo !== "." && ultimo !== ":" && ultimo !== ";" && !conjuncao) codigos.push(2);
    if (primeiro !== primeiro.toLowerCase()) codigos.push(3);
  } else if (tipo === "item") {
    if (ultimo !== "." && ultimo !== ";" && !conjuncao) codigos.push(4);
    if (primeiro !== primeiro.toLowerCase()) codigos.push(5);
  }
  return codigos;
}

/** O texto do balao: os textos dos codigos, na ordem, emendados (codigo desconhecido e ignorado). */
export function textoDosAlertas(codigos: number[]): string {
  return codigos.map((c) => TEXTOS[c] ?? "").join("");
}
