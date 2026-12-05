/** Tela de login (sip/login.php): marca, folha própria e as regras da folha. */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CONFIG_PADRAO } from "@comum/tema/config";
import { ATRIBUTO_LOGIN, aplicarTemaLogin } from "../src/login/aplicar";
import { ATRIBUTO_ATIVO } from "../src/pagina/aplicar";
import { checar, instalarDom, secao } from "./util";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");

export function verificarLogin(): void {
  secao("tela de login");
  const loginCss = readFileSync(join(RAIZ, "estatico", "login.css"), "utf8");
  const doc = instalarDom('<html><head><link rel="stylesheet" href="sei.css"></head><body><form id="frmLogin"></form></body></html>');
  const antes = doc.documentElement.outerHTML;

  aplicarTemaLogin(doc, { ...CONFIG_PADRAO, ativo: true }, false, loginCss);
  const raiz = doc.documentElement;
  const folha = doc.querySelector("style[data-spro-tema-estilo]")?.textContent ?? "";
  checar("ligado: marca o login e o tema ativo", raiz.hasAttribute(ATRIBUTO_LOGIN) && raiz.hasAttribute(ATRIBUTO_ATIVO));
  checar("ligado: a folha traz os tokens e as regras do login", folha.includes("--spro-barra:") && folha.includes("[data-spro-login]"));
  checar("ligado: nada da casca das telas internas", !folha.includes("#infraMenu") && !folha.includes("barraBotoesSEI"));
  aplicarTemaLogin(doc, { ...CONFIG_PADRAO, ativo: true, modo: "escuro" }, false, loginCss);
  checar(
    "escuro: esquema escuro e um so <style>",
    raiz.getAttribute("data-spro-tema") === "escuro" && doc.querySelectorAll("style").length === 1,
  );
  aplicarTemaLogin(doc, { ...CONFIG_PADRAO, ativo: false }, false, loginCss);
  checar("desligado: zero rastro", doc.documentElement.outerHTML === antes, doc.documentElement.outerHTML);
  aplicarTemaLogin(doc, { ...CONFIG_PADRAO }, false, loginCss);
  checar("padrao (Estilo Avancado desligado): login intocado", doc.documentElement.outerHTML === antes);

  secao("folha login");
  const css = loginCss.replace(/\/\*[\s\S]*?\*\//g, "");
  checar("login: nenhuma cor literal", !/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(css));
  checar("login: sem recurso externo", !/@import|url\(/i.test(css));
  const seletores = css
    .split("{")
    .slice(0, -1)
    .map((b) => b.split("}").pop() ?? "")
    .map((b) => b.replace(/\((?:[^()]|\([^()]*\))*\)/g, "()"))
    .join(",")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const fora = seletores.filter(
    (s) => !s.startsWith(":root[data-spro-tema-ativo][data-spro-login]") && !/^(@keyframes|@media|from|to|\d+%)/.test(s),
  );
  checar("login: todo seletor fica sob o tema ativo E a marca do login", fora.length === 0, fora.slice(0, 3));

  secao("manifesto: login");
  for (const nome of ["manifest.json"]) {
    // os v2 sao gerados por tools/gerar-pacote-firefox.mjs (e ignorados pelo git)
    const m = JSON.parse(readFileSync(join(RAIZ, "..", "dist", nome), "utf8")) as {
      content_scripts: { js?: string[]; matches: string[]; exclude_matches?: string[]; run_at?: string; all_frames?: boolean }[];
    };
    const login = m.content_scripts.filter((c) => c.js?.includes("js/init_estilo_login.js"));
    const interno = m.content_scripts.find((c) => c.js?.includes("js/init_estilo.js"));
    checar(
      `${nome}: um content script do login, em document_start, so no quadro de cima`,
      login.length === 1 && login[0]!.run_at === "document_start" && !login[0]!.all_frames,
    );
    checar(`${nome}: casa o login do SIP`, !!login[0]?.matches.some((p) => p.includes("login.php")));
    checar(`${nome}: o init_estilo.js continua fora do login`, !!interno?.exclude_matches?.includes("*://*.br/*login.php*"));
  }
}
