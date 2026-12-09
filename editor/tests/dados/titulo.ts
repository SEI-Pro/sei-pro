import { partesDoTitulo, tituloDoEditor } from "../../src/dados/titulo";
import { igual, secao } from "../util";

export function verificarTitulo(): void {
  secao("dados: titulo do editor");
  igual(
    "tituloDoEditor: nome do documento e numero SEI",
    tituloDoEditor("SEI - 0000005 - Despacho", "Espec", "P-1"),
    "Editor: Despacho 0000005 - Espec | SEI - Processo P-1",
  );
  igual(
    "tituloDoEditor: sem numero usa o titulo inteiro",
    tituloDoEditor("Sem numero", "Espec", "P-1"),
    "Editor: Sem numero - Espec | SEI - Processo P-1",
  );
  igual("tituloDoEditor: especificacao ausente", tituloDoEditor("SEI - 0000005 - Despacho", undefined, "P-1"), null);
  igual(
    "tituloDoEditor: especificacao vazia ainda vale (como o legado)",
    tituloDoEditor("SEI - 0000005 - Despacho", "", "P-1"),
    "Editor: Despacho 0000005 -  | SEI - Processo P-1",
  );
  igual("partesDoTitulo: tipo com hifen", partesDoTitulo("SIGLA - 0000005 - Nota Técnica - Anexo"), {
    nr_sei: "0000005",
    nome_documento: "Nota Técnica - Anexo",
  });
  igual("partesDoTitulo: sigla do orgao com hifen", partesDoTitulo("SEI/GESP-TREINAMENTO - 0103948 - Despacho"), {
    nr_sei: "0103948",
    nome_documento: "Despacho",
  });
  igual("partesDoTitulo: sem numero", partesDoTitulo("Sem número"), null);
}
