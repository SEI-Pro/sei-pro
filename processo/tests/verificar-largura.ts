/**
 * Largura da árvore (`largura.ts`): aplica a largura salva, a opção `resizearvore`, o arrasto pelas bordas e o duplo
 * clique. As larguras são simuladas por propriedades: o linkedom não faz layout.
 */
import { acompanharLargura, ligarLargura } from "../src/pagina/largura";
import { checar, disparar, instalarDom, secao, tique } from "./util";

const prop = (el: object, nome: string, get: () => unknown) => Object.defineProperty(el, nome, { configurable: true, get });
const px = (el: HTMLElement) => Number.parseFloat(el.style.width || "0");

function armazemFalso(inicial?: number): Storage & { dados: Map<string, string>; largura(): number | undefined } {
  const dados = new Map<string, string>();
  if (inicial) dados.set("optionsPro", JSON.stringify({ outra: 1, iframeSizeSlimPro: inicial }));
  return {
    dados,
    getItem: (k: string) => dados.get(k) ?? null,
    setItem: (k: string, v: string) => void dados.set(k, v),
    removeItem: (k: string) => void dados.delete(k),
    largura: () => JSON.parse(dados.get("optionsPro") ?? "{}").iframeSizeSlimPro,
  } as never;
}

/** SEI 4.1+: o iframe ocupa o contêiner; a árvore mede o maior entre o conteúdo e o iframe. */
function tela41(conteudo: number, larguraInicial = 300, larguraDaJanela = 1400) {
  const topo = instalarDom(
    '<html><body><div id="divIframeArvore"><iframe id="ifrArvore"></iframe></div><iframe id="ifrVisualizacao"></iframe></body></html>',
  );
  const caixa = topo.getElementById("divIframeArvore") as HTMLElement;
  const ifr = topo.getElementById("ifrArvore") as HTMLElement;
  const largura = () => px(caixa) || larguraInicial;
  prop(ifr, "clientWidth", largura);
  prop(caixa, "offsetWidth", largura);
  prop(topo.documentElement, "scrollWidth", () => larguraDaJanela);
  const arvore = instalarDom('<html><body><div id="divArvore"></div></body></html>');
  prop(arvore.getElementById("divArvore") as HTMLElement, "scrollWidth", () => Math.max(conteudo, largura()));
  return { topo, caixa, ifr, arvore, obter: () => arvore };
}

function classico(conteudo: number, arv = 250, vis = 750) {
  const topo = instalarDom('<html><body><iframe id="ifrArvore"></iframe><iframe id="ifrVisualizacao"></iframe></body></html>');
  const a = topo.getElementById("ifrArvore") as HTMLElement;
  const v = topo.getElementById("ifrVisualizacao") as HTMLElement;
  const la = () => px(a) || arv;
  prop(a, "clientWidth", la);
  prop(a, "offsetWidth", la);
  prop(v, "offsetWidth", () => px(v) || vis);
  const arvore = instalarDom('<html><body><div id="divArvore"></div></body></html>');
  prop(arvore.getElementById("divArvore") as HTMLElement, "scrollWidth", () => Math.max(conteudo, la()));
  return { topo, a, v, obter: () => arvore };
}

function ponteiro(el: Element | Document, tipo: string, clientX: number, extra: Record<string, unknown> = {}): void {
  const doc = (el as Element).ownerDocument ?? (el as Document);
  const Ev = (doc.defaultView as unknown as { Event: typeof Event }).Event;
  const ev = new Ev(tipo, { bubbles: true, cancelable: true });
  for (const [k, v] of Object.entries({ clientX, button: 0, buttons: 1, pointerId: 1, ...extra })) prop(ev, k, () => v);
  el.dispatchEvent(ev);
}

const alcas = (caixa: Element) => [...caixa.querySelectorAll<HTMLElement>("[data-spro-alca]")];
const camada = (topo: Document) => topo.querySelector("[data-spro-camada-largura]");

export async function verificarLargura(): Promise<void> {
  secao("largura: ao abrir");
  {
    const t = tela41(100);
    ligarLargura(t.topo, t.obter, { auto: false, armazem: armazemFalso(420) });
    checar("aplica a largura salva em #divIframeArvore", t.caixa.style.width === "420px", t.caixa.style.width);
    const u = tela41(900);
    const a = armazemFalso();
    ligarLargura(u.topo, u.obter, { auto: false, armazem: a });
    checar("sem nada salvo e sem a opcao: nao mexe", !u.caixa.style.width && a.dados.size === 0);
  }
  {
    const t = tela41(500);
    const a = armazemFalso(350);
    ligarLargura(t.topo, t.obter, { auto: true, armazem: a });
    checar("resizearvore, arvore mais larga: scrollWidth + 60", t.caixa.style.width === "560px", t.caixa.style.width);
    checar("e apaga a largura salva, sem gravar outra", a.largura() === undefined && a.dados.get("optionsPro") === '{"outra":1}');
  }
  {
    const t = tela41(280, 600);
    const a = armazemFalso(600);
    ligarLargura(t.topo, t.obter, { auto: true, armazem: a });
    checar(
      "resizearvore, arvore mais estreita que o iframe: encolhe, remede e ajusta",
      t.caixa.style.width === "340px",
      t.caixa.style.width,
    );
  }
  {
    const t = tela41(150, 300);
    const a = armazemFalso(400);
    let medidas = 0;
    const div = t.arvore.getElementById("divArvore") as HTMLElement;
    prop(div, "scrollWidth", () => {
      medidas++;
      return Math.max(150, px(t.caixa) || 300);
    });
    ligarLargura(t.topo, t.obter, { auto: true, armazem: a });
    checar("arvore estreita (< 200): para em 200, sem laco", t.caixa.style.width === "200px" && medidas <= 3, [
      t.caixa.style.width,
      medidas,
    ]);
    checar("e a largura salva fica", a.largura() === 400);
  }
  {
    const t = tela41(900);
    const div = t.arvore.getElementById("divArvore") as HTMLElement;
    prop(div, "scrollWidth", () => 250);
    ligarLargura(t.topo, t.obter, { auto: true, armazem: armazemFalso() });
    checar("medida que nunca muda (fora do layout): encolhe uma vez so e termina", t.caixa.style.width === "310px", t.caixa.style.width);
    const vazio = tela41(900);
    ligarLargura(vazio.topo, () => null, { auto: true, armazem: armazemFalso() });
    checar("sem arvore no quadro: nao ajusta e nao quebra", !vazio.caixa.style.width);
  }

  secao("largura: SEI 3/4.0 (dois iframes em px)");
  {
    const t = classico(100);
    ligarLargura(t.topo, t.obter, { auto: false, armazem: armazemFalso(400) });
    checar("troca as duas larguras mantendo a soma", t.a.style.width === "400px" && t.v.style.width === "600px", [
      t.a.style.width,
      t.v.style.width,
    ]);
    checar("sem alcas no layout classico", t.topo.querySelectorAll("[data-spro-alca]").length === 0);
    const u = classico(100);
    ligarLargura(u.topo, u.obter, { auto: false, armazem: armazemFalso(950) });
    checar("a visualizacao fica com pelo menos 300px", u.a.style.width === "700px" && u.v.style.width === "300px", [
      u.a.style.width,
      u.v.style.width,
    ]);
    const w = classico(500);
    ligarLargura(w.topo, w.obter, { auto: true, armazem: armazemFalso() });
    checar("resizearvore no classico: scrollWidth + 60", w.a.style.width === "560px" && w.v.style.width === "440px", [
      w.a.style.width,
      w.v.style.width,
    ]);
  }

  secao("largura: arrasto e duplo clique");
  {
    const t = tela41(100);
    const a = armazemFalso();
    const ligar = () => ligarLargura(t.topo, t.obter, { auto: false, armazem: a });
    ligar();
    ligar();
    const [esq, dir] = alcas(t.caixa);
    checar("ligar duas vezes: uma alca de cada lado", alcas(t.caixa).length === 2);
    checar(
      "cursor de redimensionar nas duas",
      [esq, dir].every((h) => h?.style.cursor === "ew-resize"),
    );
    checar(
      "dica pelo infraTooltipMostrar nativo",
      t.caixa.getAttribute("onmouseover") ===
        "return infraTooltipMostrar('Duplo clique para redimensionar pela largura total da árvore')" &&
        t.caixa.getAttribute("onmouseout") === "return infraTooltipOcultar();",
    );

    ponteiro(dir!, "pointerdown", 300);
    ponteiro(t.topo, "pointermove", 450);
    checar("durante o arrasto ha a camada sobre os iframes", camada(t.topo) !== null);
    checar("a borda direita alarga", t.caixa.style.width === "450px", t.caixa.style.width);
    checar("e so grava ao soltar", a.largura() === undefined);
    ponteiro(t.topo, "pointerup", 450, { buttons: 0 });
    checar("ao soltar grava e tira a camada", a.largura() === 450 && camada(t.topo) === null, [a.largura()]);
    ponteiro(t.topo, "pointermove", 900);
    checar("depois de soltar nao acompanha mais o mouse", t.caixa.style.width === "450px");

    ponteiro(esq!, "pointerdown", 100);
    ponteiro(t.topo, "pointermove", 150);
    checar("a borda esquerda: para a direita estreita", t.caixa.style.width === "400px", t.caixa.style.width);
    ponteiro(t.topo, "pointermove", 900);
    checar("minimo 200", t.caixa.style.width === "200px", t.caixa.style.width);
    ponteiro(t.topo, "pointermove", -2000);
    checar("maximo: largura do documento - 600", t.caixa.style.width === "800px", t.caixa.style.width);
    ponteiro(t.topo, "pointercancel", -2000);
    checar("cancelado tambem encerra e grava", a.largura() === 800 && camada(t.topo) === null);

    ponteiro(dir!, "pointerdown", 300);
    ponteiro(t.topo, "pointerup", 300, { buttons: 0 });
    checar("clique sem arrastar nao grava nem poe camada", a.largura() === 800 && camada(t.topo) === null);
  }
  {
    const t = tela41(500, 300);
    const a = armazemFalso();
    ligarLargura(t.topo, t.obter, { auto: false, armazem: a });
    disparar(t.caixa, "dblclick");
    checar("duplo clique: largura total da arvore, gravada (mesmo sem a opcao)", t.caixa.style.width === "560px" && a.largura() === 560, [
      t.caixa.style.width,
      a.largura(),
    ]);
  }
  {
    const t = tela41(300, 700);
    const a = armazemFalso(700);
    ligarLargura(t.topo, t.obter, { auto: false, armazem: a });
    disparar(t.caixa, "dblclick");
    checar("duplo clique com o quadro largo demais: encolhe e ajusta", t.caixa.style.width === "360px" && a.largura() === 360, [
      t.caixa.style.width,
      a.largura(),
    ]);
  }
  {
    // O quadro da arvore recarrega: o obter passa a devolver o documento novo, e as alcas seguem valendo.
    const t = tela41(100);
    let atual: Document | null = t.arvore;
    ligarLargura(t.topo, () => atual, { auto: false, armazem: armazemFalso() });
    const nova = instalarDom('<html><body><div id="divArvore"></div></body></html>');
    prop(nova.getElementById("divArvore") as HTMLElement, "scrollWidth", () => 640);
    atual = nova;
    const a = armazemFalso();
    ligarLargura(t.topo, () => atual, { auto: false, armazem: a });
    disparar(t.caixa, "dblclick");
    checar("depois de recarregar: duplo clique mede a arvore nova", t.caixa.style.width === "700px", t.caixa.style.width);
  }

  secao("largura: acompanha o quadro da arvore");
  {
    const t = tela41(500);
    const quadro = t.ifr as HTMLIFrameElement;
    let atual = instalarDom('<html><body><div id="divArvore"></div><iframe id="ifrPasta"></iframe></body></html>');
    prop(atual.getElementById("divArvore") as HTMLElement, "scrollWidth", () => 500);
    prop(quadro, "contentDocument", () => atual);
    const a = armazemFalso();
    const esperar = async (doc: Document) => (doc.getElementById("divArvore") ? ({} as never) : null);
    acompanharLargura(t.topo, quadro, { auto: true, armazem: a }, esperar);
    await tique();
    checar("aplica ja na primeira carga", t.caixa.style.width === "560px", t.caixa.style.width);

    prop(atual.getElementById("divArvore") as HTMLElement, "scrollWidth", () => 700);
    disparar(atual.getElementById("ifrPasta")!, "load");
    await tique(150);
    checar("pasta aberta depois: ajusta de novo", t.caixa.style.width === "760px", t.caixa.style.width);

    atual = instalarDom('<html><body><div id="divArvore"></div></body></html>');
    prop(atual.getElementById("divArvore") as HTMLElement, "scrollWidth", () => 800);
    disparar(quadro, "load");
    await tique();
    checar("quadro recarregado: ajusta pela arvore nova", t.caixa.style.width === "860px", t.caixa.style.width);
    checar("sem duplicar as alcas", alcas(t.caixa).length === 2);
  }

  secao("largura: a alca do proprio SEI (.ui-resizable-e)");
  {
    const t = tela41(100);
    const a = armazemFalso(300);
    let gravacoes = 0;
    const gravar = a.setItem.bind(a);
    a.setItem = (k: string, v: string) => {
      gravacoes++;
      gravar(k, v);
    };
    const escutas: Array<[string, unknown]> = [];
    const escutar = t.topo.addEventListener.bind(t.topo);
    t.topo.addEventListener = (tipo: string, fn: never, captura?: never) => {
      escutas.push([tipo, captura]);
      escutar(tipo, fn, captura);
    };
    ligarLargura(t.topo, t.obter, { auto: false, armazem: a });
    ligarLargura(t.topo, t.obter, { auto: false, armazem: a });
    // O SEI cria a alca dele no onload, depois das nossas (e a recria a cada destroy/resizable).
    const nativa = t.topo.createElement("div");
    nativa.className = "ui-resizable-handle ui-resizable-e";
    t.caixa.append(nativa);
    // Na captura: quem parar a propagacao na alca nao impede a escuta (o linkedom nao simula a captura: confere o registro).
    checar(
      "escuta o mousedown uma vez so, no documento, na captura",
      escutas.filter(([tipo, captura]) => tipo === "mousedown" && captura === true).length === 1,
      escutas,
    );

    ponteiro(nativa, "mousedown", 300);
    t.caixa.style.width = "480px";
    ponteiro(t.topo, "mouseup", 480);
    checar("arrasto pela alca do SEI grava a largura final ao soltar", a.largura() === 480, a.largura());
    checar("uma gravacao so, mesmo ligando duas vezes", gravacoes === 1, gravacoes);
    t.caixa.style.width = "500px";
    ponteiro(t.topo, "mouseup", 500);
    checar("mouseup solto depois nao grava", gravacoes === 1);
    ponteiro(nativa, "mousedown", 500);
    ponteiro(t.topo, "mouseup", 500);
    checar("clique sem mudar a largura nao grava", gravacoes === 1 && a.largura() === 480);
    ponteiro(t.caixa, "mousedown", 500);
    t.caixa.style.width = "520px";
    ponteiro(t.topo, "mouseup", 520);
    checar("mousedown fora da alca do SEI nao grava", gravacoes === 1);

    const dir = alcas(t.caixa)[1]!;
    ponteiro(dir, "pointerdown", 500);
    ponteiro(dir, "mousedown", 500);
    ponteiro(t.topo, "pointermove", 550);
    ponteiro(t.topo, "pointerup", 550, { buttons: 0 });
    ponteiro(t.topo, "mouseup", 550);
    checar("a nossa alca grava uma vez so", gravacoes === 2 && a.largura() === 570, [gravacoes, a.largura()]);

    const estilo = t.topo.querySelector("style[data-spro-estilo-largura]")?.textContent ?? "";
    checar(
      "com a alca do SEI presente a nossa da direita some, em qualquer ordem",
      estilo.includes('#divIframeArvore:has(> .ui-resizable-e) > [data-spro-alca="direita"]') &&
        estilo.includes("display: none") &&
        t.topo.querySelectorAll("style[data-spro-estilo-largura]").length === 1,
      estilo,
    );
    checar(
      "as nossas alcas nao se passam por alcas do jQuery UI",
      alcas(t.caixa).every((h) => !/ui-resizable/.test(h.className)),
    );
  }

  secao("largura: SEI 3/4.0, o onload da janela refaz as larguras");
  for (const mexeu of [false, true]) {
    const t = classico(100);
    const quadro = t.a as HTMLIFrameElement;
    prop(quadro, "contentDocument", t.obter);
    prop(t.topo, "readyState", () => "interactive");
    const ouvintes: Array<() => void> = [];
    const janela = { addEventListener: (_t: string, fn: () => void) => void ouvintes.push(fn) } as unknown as Window;
    acompanharLargura(t.topo, quadro, { auto: false, armazem: armazemFalso(400) }, async () => true, janela);
    await tique();
    // o redimensionar() do SEI, no onload da janela
    t.a.style.width = "250px";
    t.v.style.width = "750px";
    if (mexeu) ponteiro(t.topo, "mousedown", 250);
    for (const fn of ouvintes.splice(0)) fn();
    await tique();
    if (mexeu) checar("se o usuario ja mexeu na tela, nao passa por cima", t.a.style.width === "250px", t.a.style.width);
    else
      checar("depois do load da janela reaplica a largura salva", t.a.style.width === "400px" && t.v.style.width === "600px", [
        t.a.style.width,
        t.v.style.width,
      ]);
  }

  secao("largura: cargas seguidas do quadro nao acumulam ouvintes de pasta");
  {
    const t = tela41(100);
    const quadro = t.ifr as HTMLIFrameElement;
    const arvore = instalarDom('<html><body><div id="divArvore"></div><iframe id="ifrPasta"></iframe></body></html>');
    prop(quadro, "contentDocument", () => arvore);
    const pasta = arvore.getElementById("ifrPasta")!;
    const vivos = new Set<unknown>();
    const somar = pasta.addEventListener.bind(pasta);
    const tirar = pasta.removeEventListener.bind(pasta);
    pasta.addEventListener = (tipo: string, fn: never) => {
      vivos.add(fn);
      somar(tipo, fn);
    };
    pasta.removeEventListener = (tipo: string, fn: never) => {
      vivos.delete(fn);
      tirar(tipo, fn);
    };
    const esperas: Array<(v: unknown) => void> = [];
    acompanharLargura(t.topo, quadro, { auto: false, armazem: armazemFalso() }, () => new Promise((r) => esperas.push(r)));
    disparar(quadro, "load");
    for (const resolver of esperas) resolver(true);
    await tique();
    checar("a carga inicial e o load antes da arvore chegar deixam um ouvinte so", esperas.length === 2 && vivos.size === 1, vivos.size);
    disparar(quadro, "load");
    esperas[2]!(true);
    await tique();
    checar("a recarga seguinte troca o ouvinte", vivos.size === 1, vivos.size);
  }

  secao("largura: resizearvore reajusta quando o conteudo cresce depois da carga");
  {
    const ritmo = { passo: 5, vezes: 20 };
    const depois = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const montar = async (auto = true) => {
      const t = tela41(0);
      const estado = { conteudo: 281 };
      let medidas = 0;
      prop(t.arvore.getElementById("divArvore")!, "scrollWidth", () => (medidas++, Math.max(estado.conteudo, t.ifr.clientWidth)));
      const quadro = t.ifr as HTMLIFrameElement;
      prop(quadro, "contentDocument", t.obter);
      const armazem = armazemFalso();
      acompanharLargura(t.topo, quadro, { auto, armazem }, async () => true, null, ritmo);
      await tique();
      return { ...t, estado, armazem, medidas: () => medidas };
    };

    const t = await montar();
    checar("na carga ajusta ao que ha", px(t.caixa) === 341, px(t.caixa));
    t.estado.conteudo = 368;
    await depois(30);
    checar("conteudo que cresce pouco depois e medido de novo", px(t.caixa) === 428, px(t.caixa));
    t.estado.conteudo = 494;
    await depois(30);
    checar("e de novo a cada crescimento", px(t.caixa) === 554, px(t.caixa));
    checar("o ajuste automatico nao grava largura", t.armazem.largura() === undefined, t.armazem.largura());
    t.estado.conteudo = 100;
    await depois(30);
    checar("so cresce: nao encolhe de novo", px(t.caixa) === 554, px(t.caixa));
    await depois(200);
    const paradas = t.medidas();
    t.estado.conteudo = 900;
    await depois(30);
    checar("o acompanhamento tem fim", t.medidas() === paradas && px(t.caixa) === 554, [paradas, t.medidas(), px(t.caixa)]);

    for (const tipo of ["pointerdown", "mousedown", "dblclick"]) {
      const g = await montar();
      ponteiro(g.topo, tipo, 0);
      g.caixa.style.width = "320px"; // a largura que o usuario escolheu
      g.estado.conteudo = 494;
      await depois(30);
      checar(`depois de ${tipo} do usuario nao passa por cima`, px(g.caixa) === 320, px(g.caixa));
    }

    const off = await montar(false);
    off.estado.conteudo = 494;
    await depois(30);
    checar("sem resizearvore nao acompanha", px(off.caixa) === 0, px(off.caixa));
  }
}
