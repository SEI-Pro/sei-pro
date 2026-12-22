/**
 * Protecao contra abas de sessoes anteriores ("Hash invalido")
 *
 * PROBLEMA
 * --------
 * Todo link do SEI leva um infra_hash assinado com a sessao em que foi gerado.
 * Se uma aba ou janela aberta ANTES de um novo login (aba do dia anterior,
 * segunda aba do SEI, janela do editor) manda qualquer requisicao com o hash
 * antigo, o SEI responde 302 para o login do SIP com msg="Hash invalido" e a
 * sessao NOVA cai junto. Depois da primeira queda vira efeito domino: cada
 * janela antiga ainda aberta derruba o login seguinte.
 *
 * O QUE ESTE MODULO FAZ
 * ---------------------
 * 1. Marca o inicio de cada sessao. A primeira pagina do SEI carregada logo
 *    apos o login (referrer vindo do SIP) grava o horario em localStorage
 *    (chave CHAVE_INICIO). O localStorage e compartilhado por todas as abas
 *    da mesma origem, entao todas ficam sabendo.
 * 2. Cada pagina (janela de topo) guarda o horario em que foi aberta
 *    (performance.timeOrigin). Se ela foi aberta ANTES do ultimo login, e de
 *    uma sessao anterior: os links dela carregam hash velho.
 * 3. Essas abas recebem um aviso em tela cheia que bloqueia cliques, e os
 *    quadros (iframes) dela param de navegar. O aviso oferece:
 *      - "Abrir SEI atualizado": vai para a raiz do SEI, sem hash, na sessao nova;
 *      - "Fechar janela" (quando a janela foi aberta por script, ex.: editor);
 *      - "Ver conteudo mesmo assim": pede uma segunda confirmacao no proprio
 *        aviso (sem o confirm() do navegador) e entao o esconde, para copiar
 *        um texto nao salvo.
 * 4. O evento "storage" avisa as abas ja abertas no momento em que alguem faz
 *    login em outra aba, sem precisar recarregar nada.
 *
 * Liga/desliga: opcao "protegersessao" nas Configuracoes do SEI Pro (padrao:
 * desligada). O modulo le a configuracao direto de localStorage.configBasePro,
 * no mesmo formato de verifyConfigValue (sei-functions-pro.js): sem valor
 * salvo, ou com erro na leitura, fica desligado.
 *
 * LIMITES
 * -------
 * - A extensao nao le o cookie da sessao (HttpOnly). A "sessao" e identificada
 *   pelo momento do login neste navegador. Login feito em outro navegador nao
 *   e percebido (e nem precisa: la o cookie e outro).
 * - Requisicoes AJAX disparadas por scripts da aba antiga nao sao bloqueadas,
 *   so a navegacao dos quadros e os cliques. Na pratica as quedas observadas
 *   vieram de navegacao de quadro (Iniciador "Outros" no DevTools).
 */
import { aguardarDecisaoModulo } from "@comum/pagina/moduloSei";

const CHAVE_INICIO = "seipro_sessaoInicio";
const NOME_OPCAO = "protegersessao";
const ID_AVISO = "seiproAvisoSessao";

const BOTAO = "border:0;border-radius:6px;cursor:pointer;";

type Filho = Node | string | null;

export function iniciarProtecaoSessao(doc: Document, win: Window): void {
  // So a janela de topo decide e mostra o aviso. Os quadros da mesma aba
  // herdam a situacao da janela de topo.
  if (win.top !== win) return;

  // Horario em que ESTE documento comecou a carregar.
  const abertaEm = Math.floor(win.performance.timeOrigin || Date.now());

  function opcaoLigada(): boolean {
    try {
      const base = JSON.parse(win.localStorage.getItem("configBasePro") || "[]");
      let geral = null;
      for (let i = 0; i < base.length; i++) {
        if (base[i]?.configGeral) {
          geral = base[i].configGeral;
          break;
        }
      }
      if (!geral) return false;
      for (let j = 0; j < geral.length; j++) {
        if (geral[j] && geral[j].name === NOME_OPCAO) return geral[j].value === true;
      }
      return false;
    } catch {
      return false;
    }
  }

  // A pagina chegou direto do login? Com a Referrer-Policy padrao
  // (strict-origin-when-cross-origin) o referrer vem so com a origem, ex.:
  // "https://sip.portoalegre.rs.gov.br/". Aceita host comecando com "sip" ou
  // caminho com /sip/ (instalacoes em que o SIP fica no mesmo host).
  function vemDoLogin(): boolean {
    const ref = doc.referrer || "";
    if (!ref) return false;
    try {
      const u = new URL(ref);
      if (u.origin === win.location.origin) return /\/sip\//i.test(u.pathname) || /login\.php/i.test(u.pathname);
      return /^sip[.-]/i.test(u.hostname) || /\/sip\//i.test(u.pathname);
    } catch {
      return false;
    }
  }

  function inicioDaSessao(): number {
    const v = Number.parseInt(win.localStorage.getItem(CHAVE_INICIO) || "0", 10);
    return Number.isNaN(v) ? 0 : v;
  }

  function raizDoSei(): string {
    // ".../sei/controlador.php?..." -> ".../sei/"
    const m = win.location.pathname.match(/^(.*?\/sei\/)/i);
    return win.location.origin + (m ? m[1] : "/");
  }

  function pararQuadros(): void {
    for (const quadro of Array.from(doc.querySelectorAll("iframe"))) {
      try {
        quadro.contentWindow!.stop();
      } catch {
        /* cross-origin */
      }
      try {
        quadro.removeAttribute("src");
      } catch {
        /* segue */
      }
    }
  }

  // Montado com createElement (sem innerHTML): o texto e fixo, mas a loja do Firefox pede DOM sem HTML em string.
  function el(tag: string, estilo: string | null, attrs: Record<string, string> | null, filhos: Filho[]): HTMLElement {
    const n = doc.createElement(tag);
    if (estilo) n.style.cssText = estilo;
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    for (const filho of filhos) {
      if (filho) n.appendChild(typeof filho === "string" ? doc.createTextNode(filho) : filho);
    }
    return n;
  }
  const botao = (acao: string, estilo: string, texto: string) => el("button", estilo, { type: "button", "data-acao": acao }, [texto]);

  function mostrarAviso(): void {
    if (doc.getElementById(ID_AVISO)) return;
    if (!doc.body) {
      doc.addEventListener("DOMContentLoaded", mostrarAviso, { once: true });
      return;
    }
    pararQuadros();

    const aviso = doc.createElement("div");
    aviso.id = ID_AVISO;
    aviso.setAttribute("role", "alertdialog");
    aviso.setAttribute("aria-modal", "true");
    aviso.style.cssText = [
      "position:fixed",
      "inset:0",
      "z-index:2147483647",
      "background:rgba(20,24,28,.82)",
      "display:flex",
      "align-items:center",
      "justify-content:center",
      "font-family:Arial,Helvetica,sans-serif",
    ].join(";");

    const caixa = doc.createElement("div");
    caixa.style.cssText = [
      "background:#fff",
      "color:#222",
      "max-width:460px",
      "width:90%",
      "border-radius:10px",
      "padding:22px 24px",
      "box-shadow:0 10px 40px rgba(0,0,0,.4)",
      "font-size:14px",
      "line-height:1.45",
    ].join(";");

    const podeFechar = !!win.opener;
    const confirmarParte = el(
      "div",
      "margin-top:14px;padding:12px;border-radius:6px;background:#fff4e5;color:#5c3b00",
      { "data-parte": "confirmar" },
      [
        el("div", "margin-bottom:10px", null, [
          "Só use esta aba para copiar algum texto que não foi salvo. Clicar em links, salvar ou navegar aqui pode derrubar o seu login atual.",
        ]),
        el("div", "display:flex;gap:8px;flex-wrap:wrap", null, [
          botao("mostrar", `background:#8a5300;color:#fff;${BOTAO}padding:6px 12px;font-size:13px`, "Mostrar o conteúdo"),
          botao(
            "voltar",
            "background:none;color:#5c3b00;border:0;padding:6px 4px;cursor:pointer;font-size:13px;text-decoration:underline",
            "Voltar",
          ),
        ]),
      ],
    );
    confirmarParte.hidden = true;
    for (const n of [
      el("div", "font-size:16px;font-weight:bold;margin-bottom:8px", null, ["Esta aba é de uma sessão anterior do SEI"]),
      el("div", "margin-bottom:16px", null, [
        "Você entrou no SEI de novo depois que esta aba foi aberta. " +
          "Os links daqui são da sessão antiga, e usar esta aba faria o SEI derrubar o seu login atual (",
        el("i", null, null, ["Hash inválido"]),
        ").",
      ]),
      el("div", "display:flex;gap:8px;flex-wrap:wrap", null, [
        botao("abrir", `background:#155f7a;color:#fff;${BOTAO}padding:8px 14px;font-size:14px`, "Abrir SEI atualizado"),
        podeFechar ? botao("fechar", `background:#e9ecef;color:#222;${BOTAO}padding:8px 14px;font-size:14px`, "Fechar janela") : null,
        botao(
          "ver",
          "background:none;color:#555;border:0;padding:8px 4px;cursor:pointer;font-size:13px;text-decoration:underline",
          "Ver conteúdo mesmo assim",
        ),
      ]),
      confirmarParte,
      el("div", "margin-top:12px;font-size:12px;color:#777", null, ["SEI Pro: proteção de sessão. Pode ser desligada nas Configurações."]),
    ]) {
      caixa.appendChild(n);
    }

    const parte = () => caixa.querySelector<HTMLElement>('[data-parte="confirmar"]')!;
    caixa.addEventListener("click", (ev) => {
      const alvo = (ev.target as Element).closest("button[data-acao]");
      if (!alvo) return;
      const acao = alvo.getAttribute("data-acao");
      if (acao === "abrir") {
        win.location.replace(raizDoSei());
      } else if (acao === "fechar") {
        win.close();
      } else if (acao === "ver") {
        parte().hidden = false;
        parte().querySelector("button")!.focus();
      } else if (acao === "voltar") {
        parte().hidden = true;
        caixa.querySelector<HTMLElement>('button[data-acao="ver"]')!.focus();
      } else if (acao === "mostrar") {
        aviso.remove();
        doc.documentElement.setAttribute("data-seipro-sessao-antiga", "1");
      }
    });

    aviso.appendChild(caixa);
    doc.body.appendChild(aviso);
    try {
      aviso.querySelector("button")!.focus();
    } catch {
      /* sem foco */
    }
  }

  function verificar(): void {
    if (!opcaoLigada()) return;
    const inicio = inicioDaSessao();
    if (inicio && abertaEm < inicio) mostrarAviso();
  }

  // O SEI abre em branco quando se chega na raiz (/sei/), em index.php,
  // inicializar.php ou em acao=principal -- a area de conteudo vem vazia do proprio servidor.
  // Acontece, por exemplo, depois do botao "Abrir SEI atualizado" deste modulo ou de entrar de novo
  // no SEI apos uma queda de sessao. Nesses casos a pagina vai sozinha para o Controle de Processos,
  // pelo link do proprio menu (que ja traz o hash da sessao atual).
  function paginaInicialVazia(): boolean {
    const p = win.location.pathname;
    const acao = new URLSearchParams(win.location.search).get("acao");
    const ehInicio = /\/sei\/?$/i.test(p) || /\/sei\/(index|inicializar)\.php$/i.test(p) || acao === "principal";
    if (!ehInicio) return false;
    const dados = doc.getElementById("divInfraAreaDados");
    return !!dados && dados.children.length === 0 && !dados.textContent!.trim();
  }

  function irParaControleSeVazio(): void {
    if (!opcaoLigada() || !paginaInicialVazia()) return;
    // Aba de sessao anterior: os links dela tem hash velho, entao fica o aviso.
    const inicio = inicioDaSessao();
    if (inicio && abertaEm < inicio) return;
    try {
      const ultima = Number.parseInt(win.sessionStorage.getItem("seipro_irControle") || "0", 10) || 0;
      if (Date.now() - ultima < 15000) return; // nunca entra em laco
      win.sessionStorage.setItem("seipro_irControle", String(Date.now()));
    } catch {
      /* sem sessionStorage: segue */
    }
    const link =
      doc.querySelector<HTMLAnchorElement>('#infraMenu a[href*="acao=procedimento_controlar"]') ||
      doc.querySelector<HTMLAnchorElement>('a[href*="acao=procedimento_controlar"]');
    if (link?.href) win.location.replace(link.href);
  }

  function iniciar(): void {
    // 1. Esta pagina e a primeira depois do login? Marca o inicio da sessao.
    if (opcaoLigada() && vemDoLogin()) {
      // Grava o horario de abertura DESTA pagina (nao Date.now()), para ela mesma
      // nunca se considerar anterior ao login, por mais que demore para carregar.
      try {
        win.localStorage.setItem(CHAVE_INICIO, String(abertaEm));
      } catch {
        /* sem localStorage */
      }
    }

    // 2. Esta pagina ja nasceu velha (ex.: aba restaurada do dia anterior)?
    verificar();

    // 3. Login feito em OUTRA aba depois desta abrir.
    win.addEventListener("storage", (ev) => {
      if (ev.key === CHAVE_INICIO) verificar();
    });

    // 5. Pagina inicial em branco: vai para o Controle de Processos.
    if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", irParaControleSeVazio, { once: true });
    else irParaControleSeVazio();

    // 4. Aba que ficou em segundo plano: confere de novo ao voltar a ela.
    doc.addEventListener("visibilitychange", () => {
      if (doc.visibilityState === "visible") verificar();
    });
  }

  // Este arquivo roda em document_start, quando o <head> ainda pode estar vazio e a marca do modulo SEI Pro ainda
  // nao existe. Nada aqui precisa acontecer antes da decisao: o aviso so aparece com o <body> e a marca de inicio
  // usa abertaEm, ja lido acima.
  void aguardarDecisaoModulo(doc, win).then((ceder) => {
    if (!ceder) iniciar();
  });
}
