/**
 * Escritas que precisam rodar ANTES do envio nativo de um formulário do quadro do visualizador (Enviar Processo,
 * Alterar Processo). Esse quadro navega ao enviar e o content script dele morre junto: por isso o `submit` é segurado, as
 * escritas correm pelo núcleo e o envio nativo é refeito com o mesmo botão.
 */
import { mostrarAviso } from "@comum/ui/aviso";
import { h } from "@comum/ui/dom";
import type { Arvore } from "@nucleo/dominio/arvore";
import { paginaDe } from "@nucleo/sessao/pagina";
import { quadroDaArvoreDoTopo } from "../aviso/ligar";
import { mensagemDeErro } from "../comum";
import { SeiDaPagina } from "../contexto";
import { aguardarArvore, tentarLerArvore } from "../leituraArvore";
import { abrirDialogo, botaoPrimario, rodape } from "../modais/comum";

/** A janela de topo, ou a própria janela se o topo é de outra origem. */
export function topoDe(janela: Window): Window {
  try {
    const t = janela.top;
    if (t?.document) return t;
  } catch {
    // topo de outra origem
  }
  return janela;
}

/**
 * O `SeiDaPagina` ancorado na árvore que o `#ifrArvore` da janela de topo já tem (mesma origem), com a página viva do
 * topo. Zero requisição. Sem árvore (quadro ausente, de outra origem ou que não chegou no prazo), `null`.
 */
export async function seiDaArvoreDoTopo(janela: Window, prazoMs?: number): Promise<{ sei: SeiDaPagina; arv: Arvore } | null> {
  const topo = topoDe(janela).document;
  const quadro = quadroDaArvoreDoTopo(topo);
  if (!quadro) return null;
  const arv = tentarLerArvore(quadro) ?? (await aguardarArvore(quadro, prazoMs));
  if (!arv) return null;
  const sei = new SeiDaPagina(
    janela.location?.href ?? "https://sei.invalido/sei/controlador.php",
    () => arv,
    () => paginaDe(topo),
  );
  return { sei, arv };
}

export interface OpcoesSegurar {
  /** O que o usuário pediu exige escrita antes do envio? Lido a cada `submit`. */
  precisa(): boolean;
  /** Faz as escritas e devolve as falhas, cada uma uma frase. Lista vazia: tudo certo. */
  antes(sinal: AbortSignal): Promise<string[]>;
  /** Texto do aviso enquanto as escritas correm. */
  aguarde: string;
  /** Título da pergunta quando alguma escrita falha. */
  tituloFalha: string;
  /** Rótulo do botão que segue com o envio apesar da falha. */
  rotuloSeguir: string;
  /** Refaz o envio nativo com o botão do `submit` original. O padrão é `form.requestSubmit(botao)`. */
  reenviar?: (form: HTMLFormElement, botao: HTMLElement | null) => void;
  /** Mostra o aviso de espera e devolve quem o tira. O padrão é um aviso no topo. */
  mostrarAguarde?: (texto: string) => () => void;
  /** Pergunta ao usuário diante das falhas; `true` segue com o envio. O padrão é um diálogo no topo. */
  perguntar?: (titulo: string, falhas: string[], rotuloSeguir: string) => Promise<boolean>;
}

function ctxDeDialogo(form: HTMLFormElement): { topo: Document; doc: Document } {
  const doc = form.ownerDocument;
  const janela = doc.defaultView;
  return { topo: janela ? topoDe(janela).document : doc, doc };
}

function aguardeNoTopo(form: HTMLFormElement, texto: string): () => void {
  try {
    const el = mostrarAviso(ctxDeDialogo(form).topo, texto, undefined, 120_000);
    return () => el.remove();
  } catch {
    return () => {};
  }
}

function perguntarNoTopo(form: HTMLFormElement, titulo: string, falhas: string[], rotuloSeguir: string): Promise<boolean> {
  return new Promise((resolver) => {
    let seguir = false;
    const d = abrirDialogo(ctxDeDialogo(form), {
      titulo,
      icone: "alerta",
      largura: 440,
      conteudo: [
        h("ul", { class: "spro-p-falhas" }, ...falhas.map((f) => h("li", {}, f))),
        rodape(
          h("button", { type: "button", class: "spro-botao", onclick: () => d.fechar() }, "Voltar"),
          botaoPrimario(rotuloSeguir, () => {
            seguir = true;
            d.fechar();
          }),
        ),
      ],
      aoFechar: () => resolver(seguir),
    });
  });
}

/** O botão que enviou o formulário: o `submitter` do evento, ou o botão de envio conhecido da tela. */
function botaoDoEnvio(form: HTMLFormElement, e: Event): HTMLElement | null {
  const s = (e as Event & { submitter?: HTMLElement | null }).submitter;
  return s ?? form.querySelector<HTMLElement>("#sbmEnviar, [name=btnSalvar]");
}

/**
 * Segura o `submit` de `form` quando há escrita a fazer antes. Não segura se a validação do SEI já recusou o envio
 * (`defaultPrevented`) ou se `precisa()` é falso. Uma rodada por vez; o reenvio passa sem ser segurado de novo.
 * Devolve quem desliga a escuta.
 */
export function segurarEnvio(form: HTMLFormElement, o: OpcoesSegurar): () => void {
  let emCurso = false;
  let liberado = false;
  const reenviar =
    o.reenviar ??
    ((f: HTMLFormElement, botao: HTMLElement | null) => {
      if (botao) f.requestSubmit(botao);
      else f.requestSubmit();
    });
  const aguardar = o.mostrarAguarde ?? ((t: string) => aguardeNoTopo(form, t));
  const perguntar = o.perguntar ?? ((t, f, r) => perguntarNoTopo(form, t, f, r));

  const aoEnviar = (e: Event) => {
    if (liberado) {
      // O reenvio: passa. Se o SEI recusou de novo (validação), a trava solta e o usuário pode corrigir e tentar outra vez.
      liberado = false;
      if (e.defaultPrevented) emCurso = false;
      return;
    }
    if (emCurso) {
      e.preventDefault();
      return;
    }
    if (e.defaultPrevented) return;
    let quer = false;
    try {
      quer = o.precisa();
    } catch {
      quer = false;
    }
    if (!quer) return;

    e.preventDefault();
    emCurso = true;
    const botao = botaoDoEnvio(form, e);
    const desabilitavel = botao as (HTMLElement & { disabled?: boolean }) | null;
    if (desabilitavel) desabilitavel.disabled = true;
    const tirarAguarde = aguardar(o.aguarde);
    const reabilitar = () => {
      if (desabilitavel) desabilitavel.disabled = false;
    };
    const seguir = () => {
      // O botão volta antes do reenvio: desabilitado, ele não iria no POST (`sbmEnviar`/`btnSalvar` decidem a ação do SEI).
      reabilitar();
      liberado = true;
      try {
        reenviar(form, botao);
      } catch (erro) {
        liberado = false;
        emCurso = false;
        throw erro;
      }
      // Sem navegação (o submit não aconteceu), nada mais a esperar.
      if (liberado) {
        liberado = false;
        emCurso = false;
      }
    };
    void (async () => {
      let falhas: string[];
      try {
        falhas = await o.antes(new AbortController().signal);
      } catch (erro) {
        falhas = [mensagemDeErro(erro)];
      }
      tirarAguarde();
      if (!falhas.length) return seguir();
      const vai = await perguntar(o.tituloFalha, falhas, o.rotuloSeguir);
      if (vai) return seguir();
      reabilitar();
      emCurso = false;
    })().catch((erro) => {
      tirarAguarde();
      reabilitar();
      emCurso = false;
      console.warn("[SEI Pro] envio:", erro);
    });
  };
  form.addEventListener("submit", aoEnviar);
  return () => form.removeEventListener("submit", aoEnviar);
}
