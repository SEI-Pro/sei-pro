const ALTA =
  "ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜ¢£¥₧ƒáíóúñÑªº¿⌐¬½¼¡«»░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■ ";

/** Nome de entrada do ZIP: flag bit 11 = UTF-8; sem ela tenta UTF-8 estrito e cai para CP437 (ZIPs do Windows). */
export function decodificarNome(bytes: Uint8Array, utf8: boolean): string {
  if (utf8) return new TextDecoder("utf-8").decode(bytes);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    let saida = "";
    for (const b of bytes) saida += b < 0x80 ? String.fromCharCode(b) : ALTA[b - 0x80];
    return saida;
  }
}
