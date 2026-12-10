// Apoio dos testes do EDITOR (CKEditor 4.5.6 do SEI 3). So deste arquivo: o apoio.ts e compartilhado com os outros specs.
import type { BrowserContext, Page } from "@playwright/test";
import { espera } from "./apoio";

/** Helpers dentro da pagina do editor: `window.__ed` (corpo editavel = instancia CK4 gravavel). */
function definir(): void {
  const C = (window as any).CKEDITOR;
  const nomes = Object.keys(C.instances);
  const nome = nomes.filter((k) => !C.instances[k].readOnly).pop() ?? nomes[0];
  const ed = C.instances[nome];
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const S: any = { nome, ed };
  S.corpo = () => ed.document.getBody().$;
  S.html = () => ed.getData();
  S.definirHtml = async (h: string) => {
    ed.focus();
    ed.editable().setHtml(h);
    await sleep(400);
  };
  S.selecionar = async (sel: string) => {
    ed.focus();
    const el = new C.dom.element(S.corpo().querySelector(sel));
    const r = ed.createRange();
    r.selectNodeContents(el);
    ed.getSelection().selectRanges([r]);
    await sleep(300);
  };
  S.cursorEm = async (sel: string, fim = false) => {
    ed.focus();
    const el = new C.dom.element(S.corpo().querySelector(sel));
    const r = ed.createRange();
    if (fim) r.moveToElementEditEnd(el);
    else r.moveToElementEditStart(el);
    ed.getSelection().selectRanges([r]);
    await sleep(300);
  };
  (window as any).__ed = S;
}

/** Instala `window.__ed` e devolve o nome da instancia do corpo. */
export async function prepararEditor(ed: Page): Promise<string> {
  // headless: sem foco emulado o CK4 perde a selecao ao clicar na barra (a janela nunca tem o foco do sistema)
  const cdp = await ed.context().newCDPSession(ed);
  await cdp.send("Emulation.setFocusEmulationEnabled", { enabled: true });
  return ed.evaluate(`(${definir.toString()})(), window.__ed.nome`);
}

export const html = (ed: Page): Promise<string> => ed.evaluate(() => (window as any).__ed.html());
export const definirHtml = (ed: Page, h: string): Promise<void> => ed.evaluate((x) => (window as any).__ed.definirHtml(x), h);
export const selecionar = (ed: Page, sel: string): Promise<void> => ed.evaluate((s) => (window as any).__ed.selecionar(s), sel);
export const cursorEm = (ed: Page, sel: string, fim = false): Promise<void> => ed.evaluate(([s, f]) => (window as any).__ed.cursorEm(s, f), [sel, fim] as [string, boolean]);

/** Clica (clique real) o botao do SEI Pro `classe` da barra da instancia do corpo. */
export async function clicarBotao(ed: Page, classe: string): Promise<void> {
  const nome = await ed.evaluate(() => (window as any).__ed.nome);
  const alvo = ed.locator(`#cke_${nome} .cke_buttonPro.${classe}`).first();
  await alvo.scrollIntoViewIfNeeded().catch(() => {});
  await alvo.click({ timeout: 8000 });
  await espera(500);
}

/** Dialogo do SEI Pro aberto (`dialog[open]`) ou, na falta, um dialogo do CK/jQuery UI visivel. */
export function dialogo(ed: Page) {
  return ed.locator("dialog[open], .ui-dialog:visible, .cke_dialog:visible").first();
}

/** Texto e campos do dialogo aberto (para investigar/registrar). */
export async function descreverDialogo(ed: Page): Promise<string> {
  return ed.evaluate(() => {
    const d = document.querySelector("dialog[open], .ui-dialog, .cke_dialog") as HTMLElement | null;
    if (!d) return "(sem dialogo)";
    const campos = Array.from(d.querySelectorAll("input,select,textarea,button")).map((e: any) => `${e.tagName.toLowerCase()}${e.type ? ":" + e.type : ""}#${e.id}.${String(e.className).slice(0, 30)}[${(e.name || e.value || e.textContent || e.title || "").toString().trim().slice(0, 30)}]`);
    return `${(d.innerText || "").replace(/\s+/g, " ").slice(0, 400)}\n  campos: ${campos.join(" ")}`;
  });
}

export async function fecharDialogos(ed: Page): Promise<void> {
  await ed.keyboard.press("Escape").catch(() => {});
  await espera(200);
  await ed
    .evaluate(() => {
      for (const d of Array.from(document.querySelectorAll("dialog[open]"))) (d as HTMLDialogElement).close();
      for (const x of Array.from(document.querySelectorAll<HTMLElement>(".ui-dialog-titlebar-close, .cke_dialog_close_button"))) if (x.getClientRects().length) x.click();
      for (const d of Array.from(document.querySelectorAll<HTMLElement>(".divQuickTable, .divAlignText"))) d.style.display = "none";
    })
    .catch(() => {});
  await espera(200);
}

/** Mensagens `[SEIPro]` do console de toda janela nova do contexto (a janela do editor nasce depois do beforeAll). */
export function escutarConsole(ctx: BrowserContext): string[] {
  const msgs: string[] = [];
  const ouvir = (p: Page) => p.on("console", (m) => /SEIPro/.test(m.text()) && msgs.push(`${m.type()}: ${m.text().slice(0, 300)}`));
  ctx.on("page", ouvir);
  for (const p of ctx.pages()) ouvir(p);
  return msgs;
}
