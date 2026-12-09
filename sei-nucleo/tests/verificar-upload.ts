/** `Http.enviarArquivo`: o POST multipart do upload de documento externo, por XHR (com progresso) ou injetado. */
import { criarHttp } from "../src/sessao/http";
import { checar, lanca, secao } from "./util";

interface Chamada {
  metodo: string;
  url: string;
  comCredenciais: boolean;
  campo?: string;
  nome?: string;
  tamanho?: number;
}

/** XHR mínimo: guarda o que recebeu e responde como o SEI responde ao upload. */
function instalarXhrFalso(roteiro: { status: number; texto: string; falha?: "error" | "timeout"; responseURL?: string }): Chamada {
  const chamada: Chamada = { metodo: "", url: "", comCredenciais: false };
  class XhrFalso {
    status = 0;
    responseText = "";
    responseURL = "";
    withCredentials = false;
    timeout = 0;
    upload = new EventTarget() as EventTarget & { addEventListener: EventTarget["addEventListener"] };
    private ouvintes = new Map<string, Array<() => void>>();
    addEventListener(tipo: string, fn: () => void) {
      this.ouvintes.set(tipo, [...(this.ouvintes.get(tipo) ?? []), fn]);
    }
    open(metodo: string, url: string) {
      chamada.metodo = metodo;
      chamada.url = url;
    }
    abort() {
      for (const f of this.ouvintes.get("abort") ?? []) f();
    }
    send(dados: FormData) {
      chamada.comCredenciais = this.withCredentials;
      const arquivo = dados.get("filArquivo") as File;
      chamada.campo = "filArquivo";
      chamada.nome = arquivo.name;
      chamada.tamanho = arquivo.size;
      queueMicrotask(() => {
        const ev = Object.assign(new Event("progress"), { lengthComputable: true, loaded: arquivo.size, total: arquivo.size });
        this.upload.dispatchEvent(ev);
        if (roteiro.falha) return void (this.ouvintes.get(roteiro.falha) ?? []).forEach((f) => f());
        this.status = roteiro.status;
        this.responseText = roteiro.texto;
        this.responseURL = roteiro.responseURL ?? "";
        for (const f of this.ouvintes.get("load") ?? []) f();
      });
    }
  }
  (globalThis as unknown as { XMLHttpRequest: unknown }).XMLHttpRequest = XhrFalso;
  return chamada;
}

export async function verificarUpload(): Promise<void> {
  secao("Http.enviarArquivo: upload multipart");
  const http = criarHttp("https://sei.exemplo.gov.br/sei/controlador.php?acao=x");
  const arquivo = new Blob(["%PDF-1.4 teste"], { type: "application/pdf" });

  const c1 = instalarXhrFalso({ status: 200, texto: "123_abc.pdf#Relatorio.pdf#x#14#09/12/2026 10:00:00" });
  const progresso: Array<[number, number]> = [];
  const resp = await http.enviarArquivo?.("controlador.php?acao=documento_upload&infra_hash=ab", arquivo, "Relatorio.pdf", {
    aoProgredir: (f, t) => progresso.push([f, t]),
  });
  checar("devolve o texto da resposta do SEI", (resp ?? "").startsWith("123_abc.pdf#"), resp);
  checar("POST na URL absoluta da raiz do SEI", c1.metodo === "POST" && c1.url === "https://sei.exemplo.gov.br/sei/controlador.php?acao=documento_upload&infra_hash=ab", c1.url);
  checar("campo filArquivo e nome informado", c1.campo === "filArquivo" && c1.nome === "Relatorio.pdf" && c1.tamanho === 14, c1);
  checar("com a sessao (cookies)", c1.comCredenciais);
  checar("informa o progresso do envio", progresso.length === 1 && progresso[0][0] === 14 && progresso[0][1] === 14, progresso);

  instalarXhrFalso({ status: 504, texto: "<html>Gateway</html>" });
  const e504 = await lanca(() => http.enviarArquivo?.("controlador.php?x", arquivo, "a.pdf"));
  checar("codigo HTTP de erro vira SEI_REDE com o numero", e504?.codigo === "SEI_REDE" && /504/.test(e504.message ?? ""), e504);

  instalarXhrFalso({ status: 200, texto: "<html>login</html>", responseURL: "https://sei.exemplo.gov.br/sip/login.php?x=1" });
  const eLogin = await lanca(() => http.enviarArquivo?.("controlador.php?x", arquivo, "a.pdf"));
  checar("redirecionado para o login: sessao expirada", eLogin?.codigo === "SEI_SESSAO_EXPIRADA", eLogin);

  instalarXhrFalso({ status: 0, texto: "", falha: "error" });
  const eRede = await lanca(() => http.enviarArquivo?.("controlador.php?x", arquivo, "a.pdf"));
  checar("falha de rede vira SEI_REDE", eRede?.codigo === "SEI_REDE", eRede);

  instalarXhrFalso({ status: 0, texto: "", falha: "timeout" });
  const eTempo = await lanca(() => http.enviarArquivo?.("controlador.php?x", arquivo, "a.pdf"));
  checar("tempo esgotado vira SEI_REDE", eTempo?.codigo === "SEI_REDE" && /demorou/.test(eTempo.message ?? ""), eTempo);

  const ctl = new AbortController();
  ctl.abort();
  const eCancel = await lanca(() => http.enviarArquivo?.("controlador.php?x", arquivo, "a.pdf", { sinal: ctl.signal }));
  checar("sinal ja abortado cancela sem enviar", eCancel?.codigo === "CANCELADO", eCancel);

  const injetado: string[] = [];
  const http2 = criarHttp("https://sei.exemplo.gov.br/sei/", {
    enviarArquivo: async (url, _a, nome) => {
      injetado.push(`${url}|${nome}`);
      return "ok";
    },
  });
  const r2 = await http2.enviarArquivo?.("controlador.php?acao=u", arquivo, "b.pdf");
  checar("o envio injetado recebe a URL absoluta", r2 === "ok" && injetado[0] === "https://sei.exemplo.gov.br/sei/controlador.php?acao=u|b.pdf", injetado);
}
