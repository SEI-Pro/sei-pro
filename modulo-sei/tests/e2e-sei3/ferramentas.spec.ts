import { type Frame, type Page, expect, test } from "@playwright/test";
import { type Ambiente, abrirAmbiente, criarDocumento, entrar, linkDoMenu, esperarQuadro, espera, opcoes, quadro, responderDialogos, abrirEditorNovoDocumento, irParaProcesso } from "./apoio";
import { PDF_MINIMO } from "./apoio-arvore";
import { definirHtml, prepararEditor } from "./apoio-editor";

/**
 * Ferramentas do processo no SEI 3 (3.1.7 local): Acoes em Lote, Documentos em Lote, Comparador, Ferramentas de PDF,
 * Agente de IA (so a interface), Estudio de Fluxo, Documento de abertura (oferta), Certidao com sigilo.
 * Os botoes ficam na barra do processo (ifrVisualizacao); os modais sao iframes da extensao (acoes-lote.html etc.) na
 * pagina de topo. O click() do Playwright nao dispara os tratadores desses botoes: clica-se por evaluate+setTimeout.
 */
// Sem mode "serial": uma falha (bug real do SEI Pro no SEI 3) nao pode pular os testes seguintes; cada teste cria o seu processo.
test.describe.configure({ mode: "default" });

let a: Ambiente;
let extId = "";
test.beforeAll(async () => {
  a = await abrirAmbiente({ largura: 1920, altura: 1000 });
  await opcoes(a.sw, {});
  extId = new URL(a.sw.url()).host;
  await entrar(a.page);
});
test.afterAll(async () => {
  await a?.fechar();
});

/**
 * Processo publico novo (Iniciar Processo > tipo Acesso a Sistemas > Salvar). Como criarProcesso do apoio, mas o Salvar vai
 * por evaluate+setTimeout (o page.click do apoio as vezes nao dispara o submit no formulario de processo) e com uma 2a tentativa.
 */
async function novoProcesso(espec: string): Promise<string> {
  await a.page.bringToFront();
  for (let tentativa = 1; ; tentativa++) {
    try {
      await a.page.goto(await linkDoMenu(a.page, "Iniciar Processo"));
      const link = async () =>
        a.page.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='procedimento_gerar']")).find((x) => /^Acesso a Sistemas$/.test((x.textContent ?? "").trim()))?.href ?? null);
      let href = await link();
      if (!href && (await a.page.locator("#imgExibirTiposProcedimento").count())) {
        await Promise.all([a.page.waitForLoadState("load"), a.page.click("#imgExibirTiposProcedimento")]);
        href = await link();
      }
      if (!href) throw new Error("tipo de processo Acesso a Sistemas nao encontrado");
      await a.page.goto(href);
      await a.page.fill("#txtDescricao", espec.slice(0, 100));
      await a.page.evaluate(() => {
        const r = document.querySelector<HTMLInputElement>("#optPublico")!;
        if (!r.checked) r.click();
      });
      await Promise.all([
        a.page.waitForURL(/acao=procedimento_trabalhar/, { timeout: 30_000 }),
        a.page.evaluate(() => void setTimeout(() => (document.querySelector("#btnSalvar") as HTMLElement).click(), 0)),
      ]);
      const arvore = await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
      const protocolo = await arvore.evaluate(() => /\d{2}\.\d\.\d{9}-\d|\d{5}\.\d{6}\/\d{4}-\d{2}/.exec(document.body.innerText)?.[0] ?? "");
      if (!protocolo) throw new Error("protocolo do processo novo nao encontrado na arvore");
      return protocolo;
    } catch (e) {
      console.log(`[info] novoProcesso tentativa ${tentativa} falhou:`, String(e).slice(0, 120), "| url:", a.page.url().slice(-100));
      if (tentativa >= 2) throw e;
    }
  }
}

/** Documentos da arvore (links com no SEI de 7 digitos), na ordem; o no do processo fica de fora. */
async function itensDaArvore(page: Page): Promise<{ id: string; texto: string }[]> {
  const arv = await esperarQuadro(page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  return arv.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLAnchorElement>("#divArvore a[id^=anchor]:not([id^=anchorImg])"))
      .map((x) => ({ id: x.id.replace("anchor", ""), texto: (x.textContent ?? "").trim() }))
      .filter((i) => /\b\d{7}\)?$/.test(i.texto)),
  );
}

/** Processo novo com `n` Despachos; devolve o protocolo. */
async function processoComDespachos(espec: string, n: number): Promise<string> {
  const p = await novoProcesso(espec);
  for (let i = 0; i < n; i++) await criarDocumento(a.page);
  await recarregarProcesso();
  return p;
}

/** Clica por evaluate+setTimeout num elemento de um quadro (o tratador do SEI Pro nao reage ao click do Playwright). */
const clicar = (f: Frame, sel: string, texto?: string) =>
  f.evaluate(
    ({ sel, texto }) => {
      const lista = Array.from(document.querySelectorAll<HTMLElement>(sel));
      const el = texto ? lista.find((x) => new RegExp(texto).test((x.textContent ?? "").trim())) : lista[0];
      if (!el) throw new Error(`elemento ${sel}${texto ? ` /${texto}/` : ""} nao encontrado; tela: ${document.body.innerText.slice(0, 400)}`);
      setTimeout(() => el.click(), 0);
    },
    { sel, texto },
  );

const textoDe = (f: Frame): Promise<string> => f.evaluate(() => document.body.innerText);

/** Clica o botao da barra do processo (img com alt/title). */
async function clicarBarra(titulo: string): Promise<void> {
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=/);
  await vis.waitForSelector("#divArvoreAcoes img[alt='" + titulo + "'], #divArvoreAcoes img[title='" + titulo + "']", { timeout: 30_000 });
  await espera(1500);
  await vis.evaluate((t) => {
    const img = Array.from(document.querySelectorAll<HTMLElement>("#divArvoreAcoes img")).find((e) => (e.getAttribute("alt") || e.getAttribute("title")) === t);
    setTimeout(() => (img!.closest("a") ?? img!).click(), 0);
  }, titulo);
}

async function esperarModal(re: RegExp, ms = 30_000): Promise<Frame> {
  const fim = Date.now() + ms;
  for (;;) {
    const f = a.page.frames().find((x) => re.test(x.url()));
    if (f) {
      await f.waitForLoadState("load").catch(() => {});
      await espera(2000);
      return f;
    }
    if (Date.now() > fim) throw new Error(`modal ${re} nao abriu; quadros: ${a.page.frames().map((x) => x.url().slice(-50)).join(" | ")}`);
    await espera(300);
  }
}

async function abrirAcoesLote(): Promise<Frame> {
  await responderDialogos(a.page, true);
  await clicarBarra("Ações em Lote");
  const f = await esperarModal(/acoes-lote\.html/);
  await f.waitForFunction(() => /\d+ de \d+ documentos/.test(document.body.innerText), null, { timeout: 60_000 });
  return f;
}

/** Fecha o modal da extensao (botao Fechar do cabecalho do app, ou Esc). */
async function fecharModal(f: Frame): Promise<void> {
  await clicar(f, "button[aria-label='Fechar'], button", "^Fechar$").catch(() => {});
  await espera(800);
}

/** Abre um combobox do app pelo aria-label e devolve os rotulos das opcoes (espera o "carregando..." ate 20 s). */
async function opcoesDoCombo(f: Frame, rotulo: string): Promise<string[]> {
  await clicar(f, `button[aria-label='${rotulo}']`);
  const fim = Date.now() + 20_000;
  for (;;) {
    await espera(700);
    const ops = await f.evaluate(() => Array.from(document.querySelectorAll("[role=option]")).map((o) => (o.textContent ?? "").trim()));
    if (ops.length || Date.now() > fim) return ops;
  }
}

async function recarregarProcesso(): Promise<void> {
  await a.page.reload();
  await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  await esperarQuadro(a.page, "ifrVisualizacao", /acao=/);
  await espera(2500);
}

/** Abre o modal de Documentos em Lote; se ele mostrar o lote anterior (concluido, guardado no navegador), conclui-o para comecar do zero. */
async function abrirDocsLote(): Promise<Frame> {
  await clicarBarra("Iniciar Documentos em Lote");
  const f = await esperarModal(/documentos-lote\.html/);
  await espera(2000);
  if (/Concluir apaga o registro/.test(await textoDe(f))) {
    await clicar(f, "button", "^Concluir$");
    await espera(3000); // concluir fecha o modal: abre de novo, agora sem lote guardado
    await clicarBarra("Iniciar Documentos em Lote");
    return esperarModal(/documentos-lote\.html/);
  }
  return f;
}

/** Linhas da tabela do modal de Acoes em Lote: numero SEI -> texto da linha. */
async function linhasAcoes(f: Frame): Promise<Record<string, string>> {
  await f.waitForFunction(() => /\d+ de \d+ documentos/.test(document.body.innerText), null, { timeout: 40_000 }).catch(() => {});
  const t = await textoDe(f);
  const out: Record<string, string> = {};
  for (const l of t.split("\n")) {
    const m = /^\s*(\d{7})\t(.*)$/.exec(l);
    if (m) out[m[1]!] = m[2]!;
  }
  return out;
}

async function marcarTodos(f: Frame): Promise<void> {
  await clicar(f, "button.spro-lista-sel-todos");
  await espera(600);
  expect(await textoDe(f)).toMatch(/[1-9]\d* selecionados?/);
}

/** Percorre prévia -> executar (e confirma, se o app pedir) ate o fim; devolve o texto final. */
async function executarFila(f: Frame, confirmar = false): Promise<string> {
  await clicar(f, "button", "^Ver prévia$");
  await f.waitForFunction(() => /Prévia/.test(document.body.innerText) && Array.from(document.querySelectorAll("button")).some((b) => /^Executar/.test(b.textContent ?? "")), null, { timeout: 60_000 });
  await espera(500);
  await clicar(f, "button", "^Executar");
  if (confirmar) {
    await f.waitForFunction(() => /Confirmar/.test(document.body.innerText), null, { timeout: 15_000 });
    await espera(500);
    // a confirmacao e um dialogo com seus proprios Voltar/Executar: o ultimo "Executar" da tela
    await f.evaluate(() => {
      const bs = Array.from(document.querySelectorAll<HTMLElement>("button")).filter((b) => /^Executar/.test((b.textContent ?? "").trim()));
      const b = bs[bs.length - 1]!;
      setTimeout(() => b.click(), 0);
    });
  }
  const fim = Date.now() + 120_000;
  for (;;) {
    await espera(1500);
    const t = await textoDe(f);
    if (/Conclu[ií]d|Resultado|Voltar à lista|Nova fila|Fechar/i.test(t) && !/Executando|Em andamento/.test(t) && !/^\s*Prévia/m.test(t)) return t;
    if (Date.now() > fim) throw new Error("fila nao terminou: " + t.slice(0, 600));
  }
}

test.describe("Ações em Lote", () => {
  test("excluir em lote: 2 Despachos somem da arvore", async () => {
    test.setTimeout(240_000);
    await processoComDespachos("e2e ferr acoes excluir", 2);
    const antes = await itensDaArvore(a.page);
    console.log("[info] itens da arvore:", JSON.stringify(antes), await quadro(a.page, "ifrArvore")!.evaluate(() => document.querySelector("#divArvore")!.textContent!.replace(/\s+/g, " ").slice(0, 300)));
    expect(antes.length).toBe(2);
    const f = await abrirAcoesLote();
    const linhas = await linhasAcoes(f);
    expect(Object.keys(linhas).length, "o modal lista os 2 documentos do processo").toBe(2);
    await marcarTodos(f);
    await clicar(f, "button", "^Excluir \\(2\\)");
    const fim = await executarFila(f, true);
    console.log("[info] fim da fila Excluir:", fim.replace(/\s+/g, " ").slice(0, 300));
    await recarregarProcesso();
    expect((await itensDaArvore(a.page)).map((i) => i.texto), "arvore depois do Excluir em lote").toEqual([]);
  });

  test("alterar nivel de acesso em lote: 2 Despachos Publico -> Restrito", async () => {
    test.setTimeout(240_000);
    await processoComDespachos("e2e ferr acoes nivel", 2);
    const f = await abrirAcoesLote();
    await marcarTodos(f);
    await clicar(f, "button", "^Alterar nível de acesso \\(2\\)");
    await espera(800);
    await clicar(f, "input[type=radio][value=restrito]");
    await espera(500);
    // A base do sei3-local nao tem hipoteses legais (#selHipoteseLegal vazio no formulario do documento): o SEI 3 aceita
    // restrito sem hipotese quando o orgao nao a usa. O app diz "Nivel restrito exige hipotese legal."
    const hip = await opcoesDoCombo(f, "Hipótese legal");
    console.log("[info] hipoteses legais oferecidas:", hip);
    if (hip.length) {
      await clicar(f, "[role=option]");
      await espera(500);
    } else await clicar(f, "button[aria-label='Hipótese legal']"); // fecha a lista
    const previa = await f.evaluate(() => Array.from(document.querySelectorAll("button")).find((b) => /^Ver prévia/.test((b.textContent ?? "").trim()))?.disabled);
    expect(previa, "com o SEI 3 sem hipoteses legais, Restrito deveria poder seguir para a previa (o app a exige mesmo assim)").toBe(false);
    const fim = await executarFila(f, false);
    console.log("[info] fim da fila Nivel:", fim.replace(/\s+/g, " ").slice(0, 300));
    expect(fim).not.toMatch(/erro|falha|n[ãa]o foi poss/i);
    await recarregarProcesso();
    const f2 = await abrirAcoesLote();
    const linhas = await linhasAcoes(f2);
    expect(Object.values(linhas).length).toBe(2);
    for (const [n, l] of Object.entries(linhas)) expect(l, `documento ${n} depois da alteracao`).toMatch(/Restrito/);
  });

  test("assinar em lote (senha teste) e dar ciencia", async () => {
    test.setTimeout(300_000);
    await processoComDespachos("e2e ferr acoes assinar", 2);
    const f = await abrirAcoesLote();
    await marcarTodos(f);
    await clicar(f, "button", "^Assinar \\(2\\)");
    await espera(1000);
    const tela = await textoDe(f);
    console.log("[info] etapa Assinar:", tela.replace(/\s+/g, " ").slice(0, 300));
    const campos = await f.evaluate(() => Array.from(document.querySelectorAll("input,select,button[role=combobox]")).map((e) => `${e.tagName}|${(e as HTMLInputElement).type}|${e.getAttribute("aria-label") || e.id || e.getAttribute("name") || ""}`));
    console.log("[info] campos da etapa Assinar:", campos.join(" ; "));
    // cargo (1a opcao) e senha
    const cargos = await opcoesDoCombo(f, "Cargo");
    console.log("[info] cargos:", cargos);
    expect(cargos.length, "o SEI 3 oferece cargo/funcao para assinar").toBeGreaterThan(0);
    await clicar(f, "[role=option]");
    await espera(500);
    await f.fill("input[type=password]", "teste");
    const posts: string[] = [];
    const ouvir = (r: import("@playwright/test").Request) => {
      if (r.method() === "POST" && /acao=documento_assinar/.test(r.url())) posts.push((r.postData() ?? "").replace(/pwdSenha=([^&]*)/, (_m, v) => `pwdSenha=<${decodeURIComponent(v).length} chars, ${decodeURIComponent(v) === "teste" ? "igual a teste" : "DIFERENTE de teste"}>`).slice(0, 600));
    };
    a.ctx.on("request", ouvir);
    const resp = async (r: import("@playwright/test").Response) => {
      if (r.request().method() === "POST" && /acao=documento_assinar/.test(r.url())) {
        const t = (await r.text().catch(() => "")).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
        posts.push(`RESPOSTA ${r.status()}: ${t.match(/.{0,80}(?:Senha|senha|inv[aá]lid|erro).{0,160}/)?.[0] ?? t.slice(0, 200)}`);
      }
    };
    a.ctx.on("response", resp);
    const fim = await executarFila(f, false);
    a.ctx.off("request", ouvir);
    a.ctx.off("response", resp);
    console.log("[info] POST(s) de assinatura enviados pelo app:", posts);
    console.log("[info] fim da fila Assinar:", fim.replace(/\s+/g, " ").slice(0, 400));
    expect(fim, "Assinar em lote com a senha correta (teste) nao deveria pausar por senha incorreta; o POST de documento_assinar retornou 200 e o app nao reconheceu a assinatura").not.toMatch(/Senha incorreta|Pausado/);
    await recarregarProcesso();
    const f2 = await abrirAcoesLote();
    const linhas = await linhasAcoes(f2);
    for (const [n, l] of Object.entries(linhas)) expect(l, `documento ${n} depois de assinar em lote`).not.toMatch(/Sem assinatura/);
    // ciencia nos documentos assinados
    await marcarTodos(f2);
    await clicar(f2, "button", "^Dar ciência \\(2\\)");
    const fim2 = await executarFila(f2, false);
    console.log("[info] fim da fila Ciencia:", fim2.replace(/\s+/g, " ").slice(0, 300));
    expect(fim2).not.toMatch(/erro|falha/i);
  });
});

test("Duplicar documento (icone rapido da arvore): o Despacho ganha uma copia", async () => {
  test.setTimeout(240_000);
  await processoComDespachos("e2e ferr duplicar doc", 1);
  const antes = (await itensDaArvore(a.page)).length;
  expect(antes).toBe(1);
  const arv = quadro(a.page, "ifrArvore")!;
  const achou = await arv.evaluate(() => {
    const el = document.querySelector<HTMLElement>(".spro-pm-icone[data-action='clone']");
    if (el) setTimeout(() => el.click(), 0);
    return !!el;
  });
  expect(achou, "icone Duplicar documento ao lado do documento na arvore").toBe(true);
  // MINUTA/pergunta: se o SEI Pro perguntar, mantem
  await espera(1500);
  await arv.evaluate(() => {
    const b = Array.from(document.querySelectorAll<HTMLElement>("dialog button, [role=dialog] button")).find((x) => /Mantenha MINUTA|Remova/.test(x.textContent ?? ""));
    if (b) setTimeout(() => b.click(), 0);
  });
  let depois = antes;
  for (let i = 0; i < 20 && depois <= antes; i++) {
    await espera(1500);
    depois = (await itensDaArvore(a.page).catch(() => [])).length;
  }
  if (depois <= antes) {
    await recarregarProcesso();
    depois = (await itensDaArvore(a.page)).length;
  }
  expect(depois, "a arvore passa a ter 2 documentos depois de duplicar").toBe(2);
});

test("Copiar para outro processo (menu do documento): copia o Despacho para o processo de destino", async () => {
  test.setTimeout(300_000);
  const destino = await novoProcesso("e2e ferr copiar destino");
  await processoComDespachos("e2e ferr copiar origem", 1);
  // coloca "Copiar para..." entre os icones rapidos da arvore (o padrao traz so Copiar numero, Copiar link e Duplicar)
  await a.page.evaluate(() => localStorage.setItem("configViewFlashDocArvorePro", JSON.stringify([["Copiar para..."], ["Duplicar documento"]])));
  await recarregarProcesso();
  const arv = quadro(a.page, "ifrArvore")!;
  const achou = await arv.evaluate(() => {
    const el = document.querySelector<HTMLElement>(".spro-pm-icone[data-action='copyto']");
    if (el) setTimeout(() => el.click(), 0);
    return !!el;
  });
  expect(achou, "icone Copiar para... ao lado do documento na arvore").toBe(true);
  // o dialogo abre no quadro do SEI Pro que o criou (arvore ou topo): procura em todos
  let dlgF: Frame | null = null;
  for (let i = 0; i < 30 && !dlgF; i++) {
    await espera(500);
    for (const fr of a.page.frames()) if (await fr.locator("input[aria-label='Processo de destino']").count().catch(() => 0)) dlgF = fr;
  }
  expect(dlgF, "dialogo Copiar documento para outro processo abriu").not.toBeNull();
  await dlgF!.fill("input[aria-label='Processo de destino']", destino);
  await dlgF!.evaluate(() => {
    const b = Array.from(document.querySelectorAll<HTMLElement>("button")).find((x) => /^Copiar$/.test((x.textContent ?? "").trim()));
    setTimeout(() => b!.click(), 0);
  });
  await dlgF!.waitForFunction(() => /Documento copiado para o processo/.test(document.body.innerText) || !!document.querySelector("[role=alert]:not(:empty)"), null, { timeout: 60_000 }).catch(() => {});
  const msg = await dlgF!.evaluate(() => (document.body.innerText.match(/Documento copiado[^\n]*/) ?? [document.querySelector("dialog,[role=dialog]")?.textContent?.replace(/\s+/g, " ").slice(0, 300) ?? "sem dialogo"])[0]!);
  console.log("[info] resultado Copiar para:", msg);
  expect(msg, "mensagem de sucesso da copia").toMatch(/Documento copiado para o processo/);
  // confere no destino
  await irParaProcesso(a.page, destino);
  await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  await espera(2500);
  expect((await itensDaArvore(a.page)).length, "o processo de destino ganhou o documento copiado").toBe(1);
  await a.page.evaluate(() => localStorage.removeItem("configViewFlashDocArvorePro"));
});

test("Retornar bloco de assinatura disponibilizado: botao na tela Incluir em Bloco de Assinatura (liga/desliga e abre a janela)", async () => {
  test.setTimeout(300_000);
  await processoComDespachos("e2e ferr retornar bloco", 1);
  const itens = await itensDaArvore(a.page);
  await quadro(a.page, "ifrArvore")!.evaluate((id) => (document.querySelector(`#anchor${id}`) as HTMLElement).click(), itens[0]!.id);
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /id_documento=/);
  await espera(2500);
  const link = await vis.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='acao=bloco_escolher']"))[0]?.href ?? "");
  expect(link, "link Incluir em Bloco de Assinatura na barra do documento").toBeTruthy();
  const botoes = async () => {
    await vis.goto(link);
    await espera(3500);
    const f = quadro(a.page, "ifrVisualizacao")!;
    return f.evaluate(() => Array.from(document.querySelectorAll("button, a, input[type=button]")).map((e) => ((e as HTMLInputElement).value || e.textContent || "").trim()).filter(Boolean));
  };
  expect(await botoes(), "ligada por padrao: botao Retornar bloco disponibilizado").toContain("Retornar bloco disponibilizado");
  // abre a janela do SEI Pro (sem bloco disponibilizado na base, a lista vem vazia ou com aviso)
  const f = quadro(a.page, "ifrVisualizacao")!;
  await f.evaluate(() => {
    const b = Array.from(document.querySelectorAll<HTMLElement>("button, a, input[type=button]")).find((e) => /Retornar bloco disponibilizado/.test((e as HTMLInputElement).value || e.textContent || ""));
    setTimeout(() => b!.click(), 0);
  });
  await espera(3000);
  const aberto = await a.page.evaluate(() => document.body.innerText).catch(() => "");
  const doFrame = await quadro(a.page, "ifrVisualizacao")!.evaluate(() => document.body.innerText + " | " + Array.from(document.querySelectorAll("dialog, [role=dialog]")).map((d) => d.textContent).join(" ")).catch(() => "");
  console.log("[info] depois de clicar em Retornar bloco:", (doFrame + aberto).replace(/\s+/g, " ").slice(0, 400));
  expect(doFrame + aberto, "a janela Retornar bloco abre").toMatch(/Retornar bloco|bloco disponibilizado|nenhum bloco/i);
  // desligada: o botao some
  await opcoes(a.sw, { retornarblocodisponibilizado: false });
  await recarregarProcesso();
  const itens2 = await itensDaArvore(a.page);
  await quadro(a.page, "ifrArvore")!.evaluate((id) => (document.querySelector(`#anchor${id}`) as HTMLElement).click(), itens2[0]!.id);
  await esperarQuadro(a.page, "ifrVisualizacao", /id_documento=/);
  await espera(2500);
  const link2 = await quadro(a.page, "ifrVisualizacao")!.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='acao=bloco_escolher']"))[0]?.href ?? "");
  await quadro(a.page, "ifrVisualizacao")!.goto(link2);
  await espera(3500);
  const sem = await quadro(a.page, "ifrVisualizacao")!.evaluate(() => Array.from(document.querySelectorAll("button, a, input[type=button]")).map((e) => ((e as HTMLInputElement).value || e.textContent || "").trim()));
  await opcoes(a.sw, {});
  expect(sem, "desligada: o botao some").not.toContain("Retornar bloco disponibilizado");
});

test.describe("Documentos em Lote", () => {
  let modelo = "";
  test("a partir de documento modelo (texto com ##nome##): cria 2 documentos com o texto trocado", async () => {
    test.setTimeout(300_000);
    await novoProcesso("e2e ferr doclote modelo");
    // modelo: Despacho com campos ##nome## e ##municipio##
    const ed = await abrirEditorNovoDocumento(a.page);
    await prepararEditor(ed);
    await definirHtml(ed, "<p>Ao senhor ##nome##, prefeito de ##municipio##.</p>");
    const nome = await ed.evaluate(() => (window as any).__ed.nome);
    await ed.locator(`#cke_${nome} a.cke_button__save`).first().click();
    await espera(3000);
    await ed.close().catch(() => {});
    await recarregarProcesso();
    const itens = await itensDaArvore(a.page);
    expect(itens.length).toBe(1);
    modelo = itens[0]!.texto;
    await responderDialogos(a.page, true);
    const f = await abrirDocsLote();
    // etapa Modelo
    await clicar(f, "button[role=combobox][aria-label='Modelo']");
    await espera(800);
    await clicar(f, "[role=option]");
    await espera(2500);
    let t = await textoDe(f);
    expect(t, "o modelo foi lido").toMatch(/Documento .* \(nº \d{7}\)/);
    expect(t, "campos ##...## encontrados").toMatch(/nome/);
    expect(t).toMatch(/municipio/);
    await clicar(f, "button", "^Avançar$");
    await espera(800);
    await f.setInputFiles("input[type=file]", { name: "dados.csv", mimeType: "text/csv", buffer: Buffer.from("nome;municipio\nMaria Souza;Campinas\nJoao Lima;Santos\n") });
    await espera(1500);
    expect(await textoDe(f)).toMatch(/2 linhas/);
    await clicar(f, "button", "^Avançar$");
    await espera(1500);
    // Cruzamento: coluna do nome na arvore = nome
    await clicar(f, "button[aria-label='Coluna do nome na árvore']");
    await espera(600);
    await clicar(f, "[role=option]", "^nome");
    await espera(600);
    await clicar(f, "button", "^Revisar$");
    await espera(2500);
    t = await textoDe(f);
    expect(t).toMatch(/2 linhas a gravar/);
    expect(t, "a previa mostra o texto do modelo com o campo trocado").toMatch(/Maria Souza/);
    await clicar(f, "button", "^Iniciar$");
    const fim = Date.now() + 120_000;
    for (;;) {
      await espera(2000);
      t = await textoDe(f);
      if (/Lote concluído/.test(t)) break;
      if (Date.now() > fim) throw new Error("lote nao terminou: " + t.slice(0, 500));
    }
    console.log("[info] resultado:", t.replace(/\s+/g, " ").slice(0, 400));
    expect(t).toMatch(/2 criadas, nenhuma com erro/);
    await recarregarProcesso();
    const depois = await itensDaArvore(a.page);
    expect(depois.length, "modelo + 2 documentos gerados").toBe(3);
    // o texto dos documentos gerados traz os valores da planilha
    const gerados = depois.filter((i) => i.texto !== modelo);
    const arv = quadro(a.page, "ifrArvore")!;
    const conteudos: string[] = [];
    for (const g of gerados) {
      await arv.evaluate((id) => (document.querySelector(`#anchor${id}`) as HTMLElement).click(), g.id);
      await esperarQuadro(a.page, "ifrVisualizacao", new RegExp(`id_documento=${g.id}\\b`));
      await espera(3000);
      let corpo = "";
      for (const fr of a.page.frames()) if (/acao=documento_visualizar/.test(fr.url()) && !/frmCheckerProcessoPro/.test(fr.parentFrame()?.name() ?? "")) corpo += " " + (await fr.evaluate(() => document.body.innerText).catch(() => ""));
      conteudos.push(corpo.replace(/\s+/g, " "));
    }
    console.log("[info] conteudos gerados:", conteudos.map((c) => c.slice(0, 160)));
    expect(conteudos.join(" | "), "documento gerado traz o valor da planilha no lugar de ##nome##").toMatch(/Maria Souza/);
    expect(conteudos.join(" | ")).toMatch(/Joao Lima/);
    expect(conteudos.join(" | ")).not.toMatch(/##nome##/);
  });

  test("Texto Padrao como modelo: a lista de modelos da unidade e consultada (sem Texto Padrao na base, so documentos)", async () => {
    test.setTimeout(200_000);
    await processoComDespachos("e2e ferr doclote textopadrao", 1);
    await responderDialogos(a.page, true);
    const f = await abrirDocsLote();
    await f.waitForSelector("button[role=combobox][aria-label='Modelo']", { timeout: 30_000 });
    await clicar(f, "button[role=combobox][aria-label='Modelo']");
    await espera(1000);
    const ops = await f.evaluate(() => Array.from(document.querySelectorAll("[role=option]")).map((o) => (o.textContent ?? "").trim()));
    console.log("[info] opcoes de modelo:", ops);
    const tp = ops.filter((o) => /Texto Padrão da unidade/.test(o));
    test.skip(tp.length === 0, "a unidade TESTE do sei3-local nao tem Texto Padrao: so documentos do processo aparecem como modelo");
    await clicar(f, "[role=option]", "Texto Padrão da unidade");
    await espera(2500);
    expect(await textoDe(f)).toMatch(/Tipo do documento a criar/);
  });

  test("destino: um processo novo por linha, a partir de modelo (cria processo e documento em cada linha)", async () => {
    test.setTimeout(300_000);
    await processoComDespachos("e2e ferr doclote novo processo", 1);
    await responderDialogos(a.page, true);
    const f = await abrirDocsLote();
    await clicar(f, "button[role=combobox][aria-label='Modelo']");
    await espera(800);
    await clicar(f, "[role=option]");
    await espera(2500);
    await clicar(f, "button", "^Avançar$");
    await espera(800);
    await f.setInputFiles("input[type=file]", { name: "dados.csv", mimeType: "text/csv", buffer: Buffer.from("nome\nAna Lima\nBeto Rocha\n") });
    await espera(1500);
    await clicar(f, "button", "^Avançar$");
    await espera(1500);
    await clicar(f, "button[aria-label='Coluna do nome na árvore']");
    await espera(600);
    await clicar(f, "[role=option]");
    await espera(600);
    await clicar(f, "input[type=radio][value=novo-processo]");
    await espera(2500);
    // tipo do processo
    await clicar(f, "button[role=combobox][aria-label='Tipo do processo']");
    await espera(1000);
    const tipos = await f.evaluate(() => Array.from(document.querySelectorAll("[role=option]")).map((o) => (o.textContent ?? "").trim()));
    console.log("[info] tipos de processo:", tipos.slice(0, 5));
    expect(tipos.length, "o SEI 3 lista tipos de processo").toBeGreaterThan(0);
    await clicar(f, "[role=option]", "Acesso a Sistemas");
    await espera(800);
    await clicar(f, "button", "^Revisar$");
    await espera(3000);
    const prev = await textoDe(f);
    expect(prev).toMatch(/Prévia/);
    await clicar(f, "button", "^Iniciar$");
    const fim = Date.now() + 180_000;
    let t = "";
    for (;;) {
      await espera(2500);
      t = await textoDe(f);
      if (/Lote concluído/.test(t)) break;
      if (Date.now() > fim) throw new Error("lote nao terminou: " + t.slice(0, 600));
    }
    console.log("[info] resultado novo processo:", t.replace(/\s+/g, " ").slice(0, 500));
    expect(t, "novo processo por linha: o SEI 3 criou o processo, mas o SEI Pro nao leu o numero (linha incerta)").toMatch(/2 criadas, nenhuma com erro/);
  });
});

test("Comparador de Documentos: dois Despachos, A x B", async () => {
  test.setTimeout(200_000);
  await processoComDespachos("e2e ferr comparador", 2);
  const docs = await itensDaArvore(a.page);
  await quadro(a.page, "ifrArvore")!.evaluate((id) => (document.querySelector(`#anchor${id}`) as HTMLElement).click(), docs[docs.length - 1]!.id);
  await esperarQuadro(a.page, "ifrVisualizacao", new RegExp(`id_documento=${docs[docs.length - 1]!.id}\\b`));
  await espera(3000);
  await responderDialogos(a.page, true);
  await clicarBarra("Iniciar Comparador de Documentos");
  const f = await esperarModal(/comparador-documentos\.html/);
  expect(await textoDe(f)).toMatch(/Comparar Documentos[\s\S]*A\s*\nDespacho/);
  await clicar(f, "button", "Selecione o documento");
  await espera(1200);
  await clicar(f, "[role=option]");
  await espera(3500);
  const t = await textoDe(f);
  expect(t, "resultado da comparacao").toMatch(/\(A → B\)|Sem diferen|idêntic|iguais/i);
  expect(await f.locator("button", { hasText: "Baixar" }).first().isEnabled(), "Baixar habilitado depois da comparacao").toBe(true);
});

test("Ferramentas de PDF: abre a pagina e junta 2 PDFs", async () => {
  test.setTimeout(200_000);
  const pp = await a.ctx.newPage();
  await pp.goto(`chrome-extension://${extId}/html/ferramentas-pdf.html`);
  await pp.waitForSelector("text=Juntar PDF");
  await pp.getByRole("button", { name: /Juntar PDF/ }).click();
  await pp.setInputFiles("input[type=file]", [
    { name: "a.pdf", mimeType: "application/pdf", buffer: PDF_MINIMO },
    { name: "b.pdf", mimeType: "application/pdf", buffer: PDF_MINIMO },
  ]);
  await pp.waitForSelector("text=2 documentos · 2 páginas");
  await pp.getByRole("button", { name: "Juntar documentos" }).click();
  await pp.waitForFunction(() => /Baixar/.test(document.body.innerText) && Array.from(document.querySelectorAll("button")).some((b) => b.textContent?.trim() === "Baixar" && !(b as HTMLButtonElement).disabled && (b as HTMLElement).offsetParent !== null), null, { timeout: 60_000 });
  const txt = await pp.evaluate(() => document.body.innerText);
  expect(txt, "resultado da juncao").toMatch(/2 p[áa]ginas|Pronto|conclu/i);
  const [dl] = await Promise.all([pp.waitForEvent("download", { timeout: 30_000 }), pp.getByRole("button", { name: "Baixar", exact: true }).click()]);
  expect(dl.suggestedFilename()).toMatch(/\.pdf$/i);
  await pp.close();
  await a.page.bringToFront();
});

test("Ferramentas de PDF: o botao da barra do processo aponta para a pagina da extensao", async () => {
  await novoProcesso("e2e ferr pdf barra");
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=/);
  await vis.waitForSelector("#divArvoreAcoes img[alt='Ferramentas de PDF']", { timeout: 30_000 });
  const href = await vis.evaluate(() => (document.querySelector("#divArvoreAcoes img[alt='Ferramentas de PDF']")!.closest("a") as HTMLAnchorElement).href);
  expect(href).toMatch(/\/html\/ferramentas-pdf\.html/);
});

test("Agente de IA: botao na barra e interface (agente.html) sem provedor configurado", async () => {
  test.setTimeout(150_000);
  await novoProcesso("e2e ferr agente");
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=/);
  await vis.waitForSelector("#divArvoreAcoes img[alt='Agente de IA']", { timeout: 30_000 });
  const antes = a.erros.filter((e) => /^pageerror/.test(e)).length;
  await clicarBarra("Agente de IA"); // pede ao service worker o painel lateral (sidePanel nao abre no headless)
  await espera(2500);
  expect(a.erros.filter((e) => /^pageerror/.test(e)).length, "clicar no botao do Agente nao gera pageerror").toBe(antes);
  const pg = await a.ctx.newPage();
  await pg.goto(`chrome-extension://${extId}/html/agente.html`);
  await pg.waitForSelector("text=O que faço no SEI por você?", { timeout: 30_000 });
  const t = await pg.evaluate(() => document.body.innerText);
  expect(t).toMatch(/Configurar a chave/);
  expect(await pg.locator("textarea[aria-label='Mensagem']").count()).toBe(1);
  await pg.close();
  await a.page.bringToFront();
});

test("Estúdio de Fluxo: abre, cria um fluxo simples, salva e ele reaparece na lista", async () => {
  test.setTimeout(150_000);
  const pf = await a.ctx.newPage();
  await pf.goto(`chrome-extension://${extId}/html/fluxos.html`);
  await pf.getByRole("button", { name: /Novo fluxo/ }).click();
  await pf.fill("input[placeholder='Contrato de transição']", "Fluxo e2e SEI3");
  await pf.getByRole("button", { name: /Acrescentar etapa/ }).click();
  await espera(800);
  const salvar = pf.getByRole("button", { name: /Salvar fluxo/ });
  if (await salvar.isDisabled()) {
    const t = await pf.evaluate(() => document.body.innerText);
    throw new Error("Salvar fluxo continua desabilitado; tela: " + t.slice(0, 700));
  }
  await salvar.click();
  await espera(1500);
  await pf.reload();
  await pf.waitForSelector("text=Fluxo e2e SEI3", { timeout: 15_000 });
  await pf.close();
  await a.page.bringToFront();
});

test.describe("Documento de abertura do processo: oferta ao abrir processo novo", () => {
  test("com docprocessonovo_auto ligada, o aviso oferece criar o Termo de Abertura e o botao Criar o cria", async () => {
    test.setTimeout(240_000);
    await opcoes(a.sw, { docprocessonovo: true, docprocessonovo_tipo: "298|Termo de Abertura", docprocessonovo_auto: true });
    await a.page.reload();
    await espera(2000);
    await novoProcesso("e2e ferr oferta termo");
    const aviso = await a.page.waitForSelector("[data-spro-termo-aviso]", { timeout: 40_000 });
    const texto = (await aviso.textContent()) ?? "";
    expect(texto).toMatch(/Criar .*Termo de Abertura.* neste processo\?/);
    await responderDialogos(a.page, true);
    await a.page.evaluate(() => {
      const b = Array.from(document.querySelectorAll<HTMLElement>("[data-spro-termo-aviso] button")).find((x) => /^Criar$/.test((x.textContent ?? "").trim()));
      setTimeout(() => b?.click(), 0);
    });
    await a.page.waitForFunction(() => /criado/i.test(document.querySelector("[data-spro-termo-aviso]")?.textContent ?? ""), null, { timeout: 60_000 });
    await espera(2500);
    const itens = await itensDaArvore(a.page);
    expect(itens.map((i) => i.texto).join("|")).toMatch(/Termo de Abertura/);
  });
});

/** Assina o documento aberto na visualizacao pela janela popup documento_assinar (cargo = 1o item, senha teste). */
async function assinarAberto(): Promise<void> {
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /id_documento=/);
  const pop = a.ctx.waitForEvent("page", { timeout: 30_000 });
  await vis.evaluate(() => setTimeout(() => (window as unknown as { assinarDocumento: () => void }).assinarDocumento(), 0));
  const pa = await pop;
  await pa.waitForLoadState("load");
  await pa.waitForSelector("#pwdSenha");
  await pa.evaluate(() => {
    const sel = document.querySelector<HTMLSelectElement>("#selCargoFuncao")!;
    const op = Array.from(sel.options).find((o) => o.value && o.value !== "null");
    if (op) sel.value = op.value;
  });
  await pa.fill("#pwdSenha", "teste");
  const fechou = pa.waitForEvent("close", { timeout: 30_000 }).catch(() => null);
  await pa.evaluate(() => setTimeout(() => (document.querySelector("#btnAssinar") as HTMLElement).click(), 0));
  await fechou;
  await espera(2500);
}

test("Gerar Certidao de Documento Oficial com Sigilo: botao so em documento assinado; cria a Certidao com copia do texto", async () => {
  test.setTimeout(300_000);
  await processoComDespachos("e2e ferr certidao", 1);
  const itens = await itensDaArvore(a.page);
  await quadro(a.page, "ifrArvore")!.evaluate((id) => (document.querySelector(`#anchor${id}`) as HTMLElement).click(), itens[0]!.id);
  await esperarQuadro(a.page, "ifrVisualizacao", /id_documento=/);
  await espera(4000);
  const temIcone = () => quadro(a.page, "ifrVisualizacao")!.evaluate(() => !!document.querySelector("#iconDocCertidao"));
  expect(await temIcone(), "nao assinado: sem o botao da Certidao").toBe(false);
  await assinarAberto();
  await recarregarProcesso();
  await quadro(a.page, "ifrArvore")!.evaluate((id) => (document.querySelector(`#anchor${id}`) as HTMLElement).click(), itens[0]!.id);
  await esperarQuadro(a.page, "ifrVisualizacao", /id_documento=/);
  await espera(6000);
  expect(await temIcone(), "assinado: o botao Gerar Certidao aparece").toBe(true);
  await responderDialogos(a.page, true);
  const popup = a.ctx.waitForEvent("page", { timeout: 90_000 }).catch(() => null);
  await quadro(a.page, "ifrVisualizacao")!.evaluate(() => setTimeout(() => (document.querySelector("#iconDocCertidao") as HTMLElement).click(), 0));
  const ed = await popup;
  await espera(4000);
  const arvoreDepois = await itensDaArvore(a.page);
  console.log("[info] arvore depois da certidao:", arvoreDepois.map((i) => i.texto), "| editor:", ed?.url().slice(0, 100));
  expect(arvoreDepois.length, "a Certidao foi criada (mais um documento na arvore)").toBeGreaterThan(1);
  if (ed) await ed.close().catch(() => {});
});

test("sem erros de pagina do SEI Pro", async () => {
  expect(a.erros.filter((e) => /^pageerror/.test(e))).toEqual([]);
});
