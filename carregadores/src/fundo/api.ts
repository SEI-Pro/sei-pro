/** `browser` (Firefox e Chrome recente, com promessas) quando existir; senao `chrome`. */
export type Api = typeof chrome & {
  runtime: { getBrowserInfo?: () => Promise<{ version: string }> };
  sidebarAction?: { open?: () => void };
};

declare const browser: Api | undefined;

/** true quando o navegador nao tem o global `browser` (Chrome). */
export const semBrowser = typeof browser === "undefined";
export const api: Api = typeof browser === "undefined" ? (chrome as Api) : browser;
