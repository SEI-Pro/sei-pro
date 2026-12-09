import { lerArvore } from "@nucleo/dominio/arvore";
import { estadoDaPasta, todasAsPastas } from "@nucleo/dominio/pastasArvore";
import { lerContexto } from "@nucleo/sei";
import { paginaDe } from "@nucleo/sessao/pagina";
import type { DocumentoLegado, LidoDaOrigem } from "./tipos";

/** A árvore viva da janela que abriu o editor: `opener.top` → `#ifrArvore`. Qualquer acesso que lance (origem cruzada) dá `null`. */
export function arvoreDaOrigem(win: Window): Document | null {
  try {
    const topo = win.opener?.top?.document;
    const quadro = topo?.getElementById("ifrArvore") as HTMLIFrameElement | null | undefined;
    return quadro?.contentDocument ?? null;
  } catch {
    return null;
  }
}

/** Os documentos da árvore na ordem do DOM, sem a raiz, as pastas e o "Aguarde". Não faz requisição. */
export function documentosDaArvoreViva(doc: Document, idProcedimento: string): DocumentoLegado[] {
  const saida: DocumentoLegado[] = [];
  for (const a of doc.querySelectorAll('#divArvore a[id^="anchor"]')) {
    const m = /^anchor(\d+)$/.exec(a.id);
    if (!m || m[1] === idProcedimento) continue;
    const texto = (a.textContent ?? "").trim();
    const corte = texto.lastIndexOf(" ");
    const nr = corte >= 0 ? texto.slice(corte + 1) : "";
    saida.push({
      id_protocolo: m[1] as string,
      nr_sei: nr.replace(/[()]/g, ""),
      documento: corte >= 0 ? texto.slice(0, corte).trim() : texto,
    });
  }
  return saida;
}

/** O que a árvore de origem entrega, ou `null` se não há árvore, se não dá para lê-la ou se é de outro processo. */
export function lerOrigem(win: Window, idProcedimento: string): LidoDaOrigem | null {
  const doc = arvoreDaOrigem(win);
  if (!doc) return null;
  try {
    const arv = lerArvore(paginaDe(doc));
    if (arv.idProcedimento !== idProcedimento) return null;
    const listaParcial = todasAsPastas(doc).some((p) => {
      const e = estadoDaPasta(doc, p);
      return e === "pendente" || e === "falhou";
    });
    return {
      idProcedimento: arv.idProcedimento,
      protocolo: arv.protocolo,
      tipo: arv.tipo,
      nivel: arv.nivel,
      documentos: documentosDaArvoreViva(doc, arv.idProcedimento),
      listaParcial,
    };
  } catch {
    return null;
  }
}

/** A sigla da unidade no cabeçalho: o link de troca (SEI 4/5) ou a opção marcada do seletor (SEI 3). */
export function siglaDaJanela(doc: Document): string {
  const link = (doc.querySelector("#lnkInfraUnidade")?.textContent ?? "").trim();
  if (link) return link;
  const opcao = doc.querySelector("#selInfraUnidades option[selected]") ?? doc.querySelector("#selInfraUnidades option:checked");
  return (opcao?.textContent ?? "").trim();
}

/** Login (minúsculo) e sigla da unidade: o cabeçalho do editor primeiro, senão o do topo da origem. `null` sem login. */
export function usuarioDaJanela(win: Window): { login: string; unidade: string } | null {
  const candidatos: Array<() => Document | undefined> = [() => win.document, () => win.opener?.top?.document];
  for (const obter of candidatos) {
    try {
      const doc = obter();
      if (!doc) continue;
      const login = lerContexto(paginaDe(doc)).usuario.login.toLowerCase();
      if (login) return { login, unidade: siglaDaJanela(doc) };
    } catch {
      /* origem cruzada ou tela sem cabeçalho: tenta o próximo */
    }
  }
  return null;
}

/** A chave do cache do `processo/` (`processo/<host>|<login>/<id>`). Sem login não há cache: quem chama não a monta. */
export function chaveDoProcesso(host: string, login: string, id: string): string {
  return `processo/${host}|${login}/${id}`;
}
