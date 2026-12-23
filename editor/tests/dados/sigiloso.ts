import { parseHTML } from "linkedom";
import { processoSigiloso } from "../../src/dados/sigiloso";
import { igual, secao } from "../util";

const pagina = (corpo: string): Document =>
  parseHTML(`<!doctype html><html><head></head><body>${corpo}</body></html>`).document as unknown as Document;

function janela(sessao: Record<string, string> = {}, query = "?acao=editor_montar&id_procedimento=77"): Window {
  return {
    location: { href: `https://sei.exemplo/sei/controlador.php${query}`, search: query },
    sessionStorage: { getItem: (k: string) => sessao[k] ?? null },
    DOMParser: class {
      parseFromString(html: string): Document {
        return parseHTML(html).document as unknown as Document;
      }
    },
  } as unknown as Window;
}

export function verificarSigiloso(): void {
  secao("dados: processo sigiloso (o `checkProcessoSigiloso`)");
  const sig = "<script>var a = 'controlador.php?acao=usuario_validar_acesso&acao_destino=procedimento_trabalhar';</script>";
  const credencial =
    "<script>var a = 'controlador.php?acao=usuario_validar_acesso&id=1&acao_destino=procedimento_credencial_listar';</script>";
  igual("<script> com usuario_validar_acesso", processoSigiloso(pagina(sig), janela()), true);
  igual("so o botao de Processos com Credencial nao conta", processoSigiloso(pagina(credencial), janela()), false);
  igual("os dois juntos contam", processoSigiloso(pagina(credencial + sig), janela()), true);
  igual(
    "<script src> e texto fora de script nao contam",
    processoSigiloso(pagina('<script src="usuario_validar_acesso.js"></script><p>usuario_validar_acesso</p>'), janela()),
    false,
  );
  igual("pagina como string", processoSigiloso(`<html><body>${sig}</body></html>`, janela()), true);
  igual("marca do processo/ na sessao", processoSigiloso(pagina(""), janela({ processo_sigiloso_77: "true" })), true);
  igual("marca de outro processo", processoSigiloso(pagina(""), janela({ processo_sigiloso_88: "true" })), false);
  igual("sem id_procedimento na URL", processoSigiloso(pagina(""), janela({ processo_sigiloso_77: "true" }, "?acao=x")), false);
  const semSessao = {
    location: { href: "https://sei.exemplo/?id_procedimento=1" },
    get sessionStorage(): Storage {
      throw new Error("bloqueado");
    },
  } as unknown as Window;
  igual("sessionStorage bloqueado nao lanca", processoSigiloso(pagina(""), semSessao), false);
}
