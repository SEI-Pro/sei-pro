import type { ConfigTema } from "@comum/tema/config";
import { aplicarTema } from "../pagina/aplicar";

/** Marca da tela de login no <html>: escopo de login.css (as telas internas nunca a têm). */
export const ATRIBUTO_LOGIN = "data-spro-login";

/**
 * Tema na tela de login: os mesmos tokens das telas internas (cor da barra, claro/escuro, tom do fundo) com a
 * folha própria do login. Desligado, a tela volta a ser exatamente a do SEI (sem marca, sem <style>).
 */
export function aplicarTemaLogin(doc: Document, cfg: ConfigTema, sistemaEscuro: boolean, loginCss: string): void {
  const raiz = doc.documentElement;
  if (!raiz) return;
  if (cfg.ativo) raiz.setAttribute(ATRIBUTO_LOGIN, "");
  else raiz.removeAttribute(ATRIBUTO_LOGIN);
  aplicarTema(doc, cfg, sistemaEscuro, loginCss);
}
