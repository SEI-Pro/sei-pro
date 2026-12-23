/**
 * Mais de uma instalacao do SEI Pro ativa no navegador (ex.: o SEI Pro Lab da loja e uma copia carregada sem
 * compactacao). As copias disputam os mesmos nomes no mundo da pagina e o mesmo sessionStorage. Cada copia registra no
 * `<html>` (que todas enxergam) o host da propria URL, nome, versao e origem. As versoes anteriores nao registram e sao
 * reconhecidas pelos arquivos que carregam com a URL da propria extensao, confirmados um a um. Com mais de uma copia
 * aparece uma barra amarela fixa no topo; fechada, nao volta na mesma aba para o mesmo conjunto. Os dados lidos do
 * `<html>` entram so como texto. Porte de `initAlertaCopiasSeiPro` (e auxiliares) do `sei-functions-pro.js`: os nomes
 * `data-spro-copias` e `sproAlertaCopiasFechado` sao o contrato com as versoes instaladas e nao podem mudar.
 */
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";

const IDS_LOJA: Record<string, string> = { ajchjgnbfdchmhldfbmajofhgnkojhab: "SEI Pro Lab", pdbbapplhjopafpgidbgceccbbmehcjj: "SEI Pro" };

export interface RuntimeAviso {
  id: string;
  getURL(caminho: string): string;
  getManifest(): { name: string; short_name?: string; version: string; update_url?: string };
}

interface Copia {
  host: string;
  id?: string;
  nome?: string;
  versao?: string;
  origem?: string;
}

type Sondar = (url: string) => Promise<boolean>;

export function iniciarAviso(doc: Document, win: Window, runtime: RuntimeAviso, sondar: Sondar): void {
  const janela = win as Window & { alertaCopiasSeiProIniciado?: boolean };
  if (janela.alertaCopiasSeiProIniciado || win.top !== win || extensaoDeveCeder(doc, win)) return;
  try {
    const url = String(runtime.getURL(""));
    // So a copia isolada da extensao: no modulo SEI Pro a URL e a do proprio servidor.
    if (!/^[a-z-]+-extension:\/\/[^/]+\//.test(url)) return;
    janela.alertaCopiasSeiProIniciado = true;
    const manifesto = runtime.getManifest();
    // A extensao antiga (SPro) convive de proposito com a nova durante a migracao e se desliga sozinha (init_all.js).
    if (manifesto.short_name === "SPro") return;
    const firefox = typeof (runtime as { getBrowserInfo?: unknown }).getBrowserInfo === "function" && /^moz-extension:/.test(url);
    const host = url.split("/")[2] ?? "";
    const copias = copiasRegistradas(doc);
    if (!copias.some((c) => c.host === host)) {
      // update_url so existe no manifest de quem veio de uma loja (o Chrome acrescenta ao instalar).
      copias.push({
        host,
        id: runtime.id,
        nome: manifesto.name,
        versao: manifesto.version,
        origem: manifesto.update_url || (firefox ? "" : "descompactada"),
      });
      doc.documentElement.setAttribute("data-spro-copias", JSON.stringify(copias));
    }
    const verificar = criarVerificacao(doc, win, sondar, firefox);
    // As outras copias podem terminar de carregar depois desta.
    for (const espera of [0, 3000, 10000]) win.setTimeout(() => verificar(espera > 0), espera);
  } catch {
    /* O aviso nunca atrapalha a pagina. */
  }
}

function copiasRegistradas(doc: Document): Copia[] {
  try {
    const lista = JSON.parse(doc.documentElement.getAttribute("data-spro-copias") || "[]") as unknown;
    return Array.isArray(lista) ? (lista as Copia[]).filter((c) => !!c && typeof c.host === "string" && c.host !== "") : [];
  } catch {
    return [];
  }
}

/**
 * Versoes anteriores deixam o css/jquery-ui.css e as fontes. Nenhum desses rastros e exclusivo do SEI Pro (extensoes
 * derivadas do codigo dele injetam os mesmos), por isso eles e o host gravado no sessionStorage (`new_extension`, lido
 * so a partir de 3 s) viram candidatos, confirmados pelo arquivo proprio do SEI Pro, acessivel pela web: o deste aviso
 * ou, nas versoes antigas, o `js/sei-functions-pro.js`. Uma sondagem por host e pagina.
 */
function criarVerificacao(doc: Document, win: Window, sondar: Sondar, firefox: boolean): (incluirSessao: boolean) => void {
  const hostsSondados = new Map<string, boolean | "pendente">();
  const confirmar = (base: string, incluirSessao: boolean): boolean => {
    const host = base.split("/")[2] ?? "";
    const estado = hostsSondados.get(host);
    if (estado !== undefined) return estado === true;
    hostsSondados.set(host, "pendente");
    sondar(`${base}js/aviso_copias.js`)
      .then((ok) => ok || sondar(`${base}js/sei-functions-pro.js`))
      .then(
        (ok) => {
          hostsSondados.set(host, ok);
          if (ok) verificar(incluirSessao);
        },
        () => hostsSondados.set(host, false),
      );
    return false;
  };
  const verificar = (incluirSessao: boolean): void => {
    try {
      const copias = copiasRegistradas(doc);
      const hosts = copias.map((c) => c.host);
      const candidatos: string[] = [];
      for (const l of doc.querySelectorAll('link[href*="-extension://"][href$="/css/jquery-ui.css"]'))
        candidatos.push(l.getAttribute("href") ?? "");
      if (incluirSessao) {
        try {
          const ns = JSON.parse(win.sessionStorage.getItem("new_extension") ?? "null") as { URL_SPRO?: unknown } | null;
          if (ns?.URL_SPRO) candidatos.push(String(ns.URL_SPRO));
        } catch {
          /* Sem sessionStorage legivel, ficam os outros rastros. */
        }
      }
      const rastros: string[] = [];
      for (const l of doc.querySelectorAll('link[href*="fontawesome.pro.min.css"]')) rastros.push(l.getAttribute("href") ?? "");
      for (const s of doc.querySelectorAll("style")) if (s.textContent?.includes("/webfonts/")) rastros.push(s.textContent);
      const reFontes = /(?:chrome|moz)-extension:\/\/[^/"'\s)]+\/(?=webfonts\/|css\/fontawesome\.pro\.min\.css)/g;
      candidatos.push(...(rastros.join(" ").match(reFontes) ?? []));
      for (const candidato of candidatos) {
        const m = /^((?:chrome|moz)-extension:\/\/[^/"'\s)]+\/)/.exec(candidato);
        if (!m?.[1]) continue;
        const host = m[1].split("/")[2] ?? "";
        if (!hosts.includes(host) && confirmar(m[1], incluirSessao)) {
          hosts.push(host);
          copias.push({ host });
        }
      }
      if (copias.length > 1) mostrar(doc, win, copias, firefox);
    } catch {
      /* O aviso nunca atrapalha a pagina. */
    }
  };
  return verificar;
}

function descricao(c: Copia): string {
  if (!c.nome) {
    return IDS_LOJA[c.host] ? `${IDS_LOJA[c.host]} da Chrome Web Store (versão antiga)` : `outra cópia (ID ${c.host.slice(0, 8)}…)`;
  }
  const origem =
    c.origem === "descompactada"
      ? "sem compactação"
      : /google\.com/.test(c.origem || "")
        ? "Chrome Web Store"
        : /microsoft\.com/.test(c.origem || "")
          ? "Microsoft Edge Add-ons"
          : "";
  return `${String(c.nome)} ${String(c.versao || "")}${origem ? ` (${origem})` : ""}`;
}

/**
 * A barra e fixa: no fluxo ela criava rolagem na pagina, que o SEI chegava a rolar sozinho, escondendo-a. A instrucao
 * vem antes da lista de copias, que e cortada em telas estreitas (o texto completo fica no title).
 */
function mostrar(doc: Document, win: Window, copias: Copia[], firefox: boolean): void {
  const chave = copias
    .map((c) => c.host)
    .sort()
    .join(",");
  try {
    if (win.sessionStorage.getItem("sproAlertaCopiasFechado") === chave) return;
  } catch {
    /* Sem sessionStorage o aviso aparece. */
  }
  if (!doc.body) return;
  let barra = doc.getElementById("sproAlertaCopias");
  if (!barra) {
    barra = doc.createElement("div");
    barra.id = "sproAlertaCopias";
    barra.setAttribute("role", "alert");
    barra.style.cssText =
      "position:fixed;top:0;left:0;right:0;z-index:2147483000;box-sizing:border-box;margin:0;padding:3px 36px 3px 12px;" +
      "background:#FFD700;color:#1f1f1f;border-bottom:1px solid #c9a400;box-shadow:0 1px 4px rgba(0,0,0,.25);" +
      "font:12px/1.4 Arial,Helvetica,sans-serif;text-align:center;text-shadow:none;letter-spacing:normal;" +
      "white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
    doc.body.insertBefore(barra, doc.body.firstChild);
  }
  const nomes = copias.map(descricao);
  const lista = `${nomes.slice(0, -1).join(", ")} e ${nomes[nomes.length - 1]}`;
  const titulo = `⚠ ${copias.length} cópias do SEI Pro ativas neste navegador`;
  const texto = `: elas conflitam e causam falhas, como ícones que não carregam. Deixe só uma ativa em ${firefox ? "about:addons" : "chrome://extensions"}. Cópias: ${lista}.`;
  barra.textContent = "";
  barra.title = titulo + texto;
  const forte = doc.createElement("strong");
  forte.style.cssText = "font-weight:bold;";
  forte.textContent = titulo;
  barra.appendChild(forte);
  barra.appendChild(doc.createTextNode(texto));
  const fechar = doc.createElement("button");
  fechar.type = "button";
  fechar.title = "Fechar aviso";
  fechar.setAttribute("aria-label", "Fechar aviso");
  fechar.textContent = "×";
  fechar.style.cssText =
    "position:absolute;right:8px;top:50%;transform:translateY(-50%);margin:0;padding:0 6px;border:0;background:transparent;" +
    "color:#1f1f1f;font:bold 16px/1 Arial,Helvetica,sans-serif;cursor:pointer;min-width:0;width:auto;height:auto;box-shadow:none;";
  const elemento = barra;
  fechar.addEventListener("click", () => {
    try {
      win.sessionStorage.setItem("sproAlertaCopiasFechado", chave);
    } catch {
      /* Fecha so nesta pagina. */
    }
    elemento.remove();
  });
  barra.appendChild(fechar);
}
