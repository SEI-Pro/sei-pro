/**
 * Content script base (`js/ponte-config.js`). Com o Modulo SEI Pro, a copia da extensao cede a do modulo (que roda no
 * mundo da pagina). Uma vez por documento: o manifest o lista em mais de um bloco.
 */
import { carregarFonteIcones, FACES_BASICAS, type FaceDaFonte } from "@comum/icones/fonte";
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { ehEditor } from "../editor";
import { injetarScript } from "../injetar";
import { carregarAtividades, guardarConfigNaPagina } from "./config";
import { classesDoBody, gravarVersao, marcarSeiNovo } from "./versao";
import { observarVisualizacao } from "./visualizacao";

export const MARCA = "data-seipro-ponte-config";

export interface Deps {
  lerDataValues(): Promise<unknown>;
  /** Mudanca do `dataValues` na area `sync` (outro computador, a pagina de opcoes). */
  aoMudarDataValues(receber: (novo: unknown) => void): void;
  url(caminho: string): string;
}

/** Com o Estilo antigo no editor (`seiSlim_editor`) entram tambem as faces light e duotone. */
const FACES_SLIM: readonly FaceDaFonte[] = [
  ...FACES_BASICAS,
  { familia: "Pro", peso: 300, nome: "fa-light-300" },
  { familia: "Duotone", peso: 900, nome: "fa-duotone-900" },
];

/** Um passo que falha (armazenamento bloqueado, quadro estranho) nao leva os outros junto. */
function passo(fazer: () => void): void {
  try {
    fazer();
  } catch (e) {
    console.warn("[SEI Pro]", e);
  }
}

export function iniciar(doc: Document, win: Window, deps: Deps): void {
  if (extensaoDeveCeder(doc, win)) return;
  if (!doc.documentElement || doc.documentElement.hasAttribute(MARCA)) return;
  doc.documentElement.setAttribute(MARCA, "1");

  passo(() => gravarVersao(doc, win.sessionStorage));
  passo(() => classesDoBody(doc, marcarSeiNovo(doc, win.localStorage), win.sessionStorage.getItem("versaoSei")));

  passo(() => deps.aoMudarDataValues((novo) => passo(() => guardarConfigNaPagina(win.localStorage, novo))));
  void (async () => {
    let dataValues: unknown;
    try {
      dataValues = await deps.lerDataValues();
    } catch (e) {
      return console.warn("[SEI Pro]", e); // sem acesso as opcoes (extensao recarregada): o cache fica como esta
    }
    passo(() => guardarConfigNaPagina(win.localStorage, dataValues));
    passo(() => carregarAtividades(win.localStorage, dataValues, win.location.search));
  })();

  passo(() => {
    if (ehEditor(doc)) return; // o editor carrega as proprias fontes
    let faces = FACES_BASICAS;
    passo(() => {
      if (win.localStorage.getItem("seiSlim_editor")) faces = FACES_SLIM;
    });
    const fontes = (d: Document) => passo(() => carregarFonteIcones(d, deps.url, faces));
    fontes(doc);
    observarVisualizacao(doc, fontes);
  });

  passo(() =>
    injetarScript(doc, win, deps.url("js/ponte-config-pagina.js"), "js/ponte-config-pagina.js", "data-seipro-ponte-config-pagina"),
  );
}
