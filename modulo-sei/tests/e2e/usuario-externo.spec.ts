import { readFileSync } from "node:fs";
import { type BrowserContext, chromium, expect, type Page, test, type Worker } from "@playwright/test";
import { espera, perfilTemporario, prepararExtensaoLocalFiel, RAIZ_SEI } from "./helpers";

/**
 * Telas do usuario externo (controlador_externo.php) no SEI 5 local, com a EXTENSAO sozinha: o modulo so injeta em
 * controlador.php, entao aqui ele nunca aparece, nem montado no container.
 *  - Autopreencher senha no login externo (#104 e SEI/RO): o campo de senha verdadeiro aparece para o gerenciador de
 *    senhas, com a opcao ligada so no chrome.storage (o usuario externo nunca abre o Controle, que grava o espelho no
 *    localStorage);
 *  - Estilo Avancado: o login externo e do init_estilo_login.js (cartao, como o do SIP); o resto da area e tela comum
 *    do SEI e fica com o init_estilo.js, nos modos claro e escuro, sem texto ilegivel.
 *
 * Navegacao so de leitura (entra, percorre o menu e sai). Precisa dos dados da base de testes do sei5-local:
 *   SEIPRO_E2E_DADOS_SEI=<sei5-local>/testes/dados/dados-teste.json npx playwright test -c tests/e2e usuario-externo
 * Sem a variavel, o arquivo e pulado.
 */
const DADOS = process.env.SEIPRO_E2E_DADOS_SEI ?? "";
const LOGIN_EXTERNO = `${RAIZ_SEI}controlador_externo.php?acao=usuario_externo_logar&id_orgao_acesso_externo=0`;

interface Externo {
  chave: string;
  situacao: string;
  email: string;
  senha: string;
}
function usuarioLiberado(): Externo {
  const dados = JSON.parse(readFileSync(DADOS, "utf8")) as { externos: Externo[] };
  const u = dados.externos.find((x) => x.situacao === "liberado");
  if (!u) throw new Error(`nenhum usuario externo liberado em ${DADOS}`);
  return u;
}

test.skip(!DADOS, "SEIPRO_E2E_DADOS_SEI nao definido (dados-teste.json do sei5-local)");
test.describe.configure({ mode: "serial" });

let ctx: BrowserContext;
let sw: Worker;
let apagar: Array<() => Promise<void>> = [];

/** Grava as opcoes como a pagina de opcoes faria (autopreencher senha e Estilo Avancado). */
async function opcoes(senha: boolean, modo: "claro" | "escuro" | null): Promise<void> {
  await sw.evaluate(
    async ({ senha, modo }) => {
      const geral = [{ name: "autopreenchersenha", value: senha }];
      const tema = modo ? { versao: 1, ativo: true, modo } : { versao: 1, ativo: false, modo: "auto" };
      await chrome.storage.sync.set({ dataValues: JSON.stringify([{ configGeral: geral }]), spro_tema: tema });
    },
    { senha, modo },
  );
}

async function marcasDoHtml(page: Page): Promise<string[]> {
  return page.evaluate(() => Array.from(document.documentElement.attributes, (a) => a.name).filter((n) => n.startsWith("data-spro")));
}

interface Campos {
  real: { visivel: boolean; autocomplete: string | null; placeholder: string | null } | null;
  mascaradoVisivel: boolean | null;
  emailAutocomplete: string | null;
}
async function camposDoLogin(page: Page): Promise<Campos> {
  return page.evaluate(() => {
    const real = document.querySelector<HTMLInputElement>('input[type="password"][name="pwdSenha"]:not(#pwdSenha)');
    const mascarado = document.querySelector<HTMLInputElement>("#pwdSenha");
    const visivel = (e: Element) => (e as HTMLElement).offsetParent !== null;
    return {
      real: real
        ? { visivel: visivel(real), autocomplete: real.getAttribute("autocomplete"), placeholder: real.getAttribute("placeholder") }
        : null,
      mascaradoVisivel: mascarado ? visivel(mascarado) : null,
      emailAutocomplete: document.getElementById("txtEmail")?.getAttribute("autocomplete") ?? null,
    };
  });
}

/**
 * Textos visiveis da area de trabalho com contraste abaixo do limite contra o primeiro fundo opaco acima deles.
 * Ignora o que esta desabilitado (o SEI esmaece de proposito).
 */
async function textosIlegiveis(page: Page, limite: number): Promise<string[]> {
  return page.evaluate((limite) => {
    const rgb = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number);
    const lum = ([r, g, b]: number[]) => {
      const f = (v: number) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(r!) + 0.7152 * f(g!) + 0.0722 * f(b!);
    };
    const fundo = (el: Element | null): number[] => {
      for (let e = el; e; e = e.parentElement) {
        const c = rgb(getComputedStyle(e).backgroundColor);
        if (c.length >= 3 && (c[3] ?? 1) > 0.9) return c;
      }
      return rgb(getComputedStyle(document.body).backgroundColor);
    };
    const ruins: string[] = [];
    const area = document.querySelector("#divInfraAreaTelaD") ?? document.body;
    for (const el of Array.from(area.querySelectorAll<HTMLElement>("*"))) {
      const texto = Array.from(el.childNodes)
        .filter((n) => n.nodeType === 3)
        .map((n) => n.textContent?.trim())
        .join("")
        .trim();
      if (!texto || el.offsetParent === null || el.closest("[disabled], .infraTextoDesabilitado")) continue;
      const cor = rgb(getComputedStyle(el).color);
      const [a, b] = [lum(cor), lum(fundo(el))];
      const razao = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      if (razao < limite) ruins.push(`${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""} "${texto.slice(0, 30)}" ${razao.toFixed(2)}`);
    }
    return ruins;
  }, limite);
}

async function entrar(page: Page, u: Externo): Promise<void> {
  await page.goto(LOGIN_EXTERNO);
  await page.fill("#txtEmail", u.email);
  // digita no campo que estiver visivel (o verdadeiro, com a opcao ligada; o mascarado, sem ela)
  const senha = page.locator('#frmLogin input[name="pwdSenha"]:visible, #frmLogin #pwdSenha:visible').first();
  await senha.click();
  await senha.pressSequentially(u.senha, { delay: 5 });
  await Promise.all([page.waitForURL(/acao=usuario_externo_controle_acessos/, { timeout: 30_000 }), page.click("#sbmLogin")]);
}

/** Itens do menu da area externa (sem o de sair, que encerraria a sessao). */
async function linksDoMenu(page: Page): Promise<{ texto: string; href: string }[]> {
  return page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLAnchorElement>("#infraMenu a[href]"))
      .map((a) => ({ texto: (a.textContent ?? "").trim().replace(/\s+/g, " "), href: a.href }))
      .filter((l) => l.texto && /controlador_externo\.php\?acao=/.test(l.href) && !/logar|sair/i.test(l.href)),
  );
}

test.beforeAll(async () => {
  const ext = await prepararExtensaoLocalFiel();
  const perfil = await perfilTemporario();
  apagar = [ext.apagar, perfil.apagar];
  ctx = await chromium.launchPersistentContext(perfil.dir, {
    headless: true,
    channel: "chromium",
    viewport: { width: 1400, height: 900 },
    args: [`--disable-extensions-except=${ext.dir}`, `--load-extension=${ext.dir}`],
  });
  ctx.setDefaultTimeout(30_000);
  sw = ctx.serviceWorkers()[0] ?? (await ctx.waitForEvent("serviceworker"));
});

test.afterAll(async () => {
  await ctx?.close();
  for (const f of apagar) await f();
});

test("login externo: opcao ligada so no chrome.storage mostra o campo de senha verdadeiro e o tema do login", async () => {
  await opcoes(true, "claro");
  const page = await ctx.newPage();
  await page.goto(LOGIN_EXTERNO);
  await espera(1500);
  expect(await page.evaluate(() => localStorage.getItem("configBasePro")), "sem o espelho do Controle").toBeNull();
  const c = await camposDoLogin(page);
  expect(c.real, "campo de senha verdadeiro visivel, para o gerenciador de senhas").toEqual({
    visivel: true,
    autocomplete: "current-password",
    placeholder: "Senha",
  });
  expect(c.mascaradoVisivel, "o mascarado sai de cena").toBe(false);
  expect(c.emailAutocomplete).toBe("username");
  const marcas = await marcasDoHtml(page);
  expect(marcas, "init_estilo_login.js").toEqual(expect.arrayContaining(["data-spro-login", "data-spro-tema-ativo"]));
  expect(marcas, "o init_estilo.js nao roda no login").not.toContain("data-spro-estilo2");
  // os campos viram a peca "icone + caixa" do login.css
  const borda = await page.evaluate(() => getComputedStyle(document.getElementById("frmSenha")!).borderTopStyle);
  expect(borda).toBe("solid");
  await page.close();
});

test("login externo com a opcao e o tema desligados: a tela fica como o SEI a entrega", async () => {
  await opcoes(false, null);
  const page = await ctx.newPage();
  await page.goto(LOGIN_EXTERNO);
  await espera(1500);
  const c = await camposDoLogin(page);
  expect(c.real?.visivel).toBe(false);
  expect(c.mascaradoVisivel).toBe(true);
  expect(await marcasDoHtml(page)).not.toContain("data-spro-login");
  await page.close();
});

for (const modo of ["claro", "escuro"] as const) {
  test(`area do usuario externo, tema ${modo}: entra pela senha verdadeira e o tema vale em todo o menu, legivel`, async () => {
    test.setTimeout(180_000);
    await opcoes(true, modo);
    const page = await ctx.newPage();
    const erros: string[] = [];
    page.on("pageerror", (e) => erros.push(e.message));
    await entrar(page, usuarioLiberado());
    const links = await linksDoMenu(page);
    expect(links.length, "menu da area externa").toBeGreaterThan(3);
    const semTema: string[] = [];
    const ilegiveis: Record<string, string[]> = {};
    for (const l of links) {
      await page.goto(l.href);
      await espera(1200);
      const marcas = await marcasDoHtml(page);
      if (!marcas.includes("data-spro-tema-ativo") || marcas.includes("data-spro-login")) semTema.push(`${l.texto}: ${marcas.join(" ")}`);
      expect(await page.locator('meta[name="seipro-modulo"]').count(), `${l.texto}: o modulo nao injeta em controlador_externo.php`).toBe(
        0,
      );
      const ruins = await textosIlegiveis(page, 3);
      if (ruins.length) ilegiveis[l.texto] = ruins;
    }
    expect(semTema, "telas da area externa sem o Estilo Avancado").toEqual([]);
    expect(ilegiveis, "textos com contraste abaixo de 3:1").toEqual({});
    expect(erros, "erros de script na pagina").toEqual([]);
    await page.close();
  });
}
