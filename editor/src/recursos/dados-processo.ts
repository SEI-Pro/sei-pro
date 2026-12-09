import { h, icone } from "@comum/ui/dom";
import { carregarTodasAsPastas, gravarPersonalizados, type OperacaoTag } from "../dados/escritas";
import {
  type DadosProcesso,
  htmlLinksProtocolo,
  listaDadosEditor,
  qrDoProcesso,
  substituirCampos,
  textoDosCampos,
} from "../nucleo/campos-dinamicos";
import { dadosDoProcesso, proximaEntrega, registrarGravacao, SEM_DADOS, SEM_ORIGEM } from "../pagina/dados";
import { abrirDialogo } from "../ui/abrir";
import { avisarEditor } from "../ui/avisar";
import { campoComPrefixo, criarAbas, dica, formulario, grupo } from "../ui/formulario";
import type { Contexto, Recurso } from "./tipos";

/**
 * Dados do processo (porte de `dados-processo.js`): o dialogo tem quatro abas. "Inserir dados" poe no cursor o dado
 * escolhido (numero, autuacao, tipo, interessados, assuntos, QR Code, campos personalizados...); "Substituir" troca as
 * #hashtags ja digitadas pelos valores; "Personalizados" cria, edita e remove os campos da unidade (salvos nas
 * observacoes do processo); "Lista" e a referencia das hashtags. A montagem dos dados e a troca das hashtags vem do
 * nucleo (`nucleo/campos-dinamicos`); aqui moram o dialogo, a mensagem do resultado e o CRUD.
 */

type Par = readonly [tag: string, descricao: string, nota?: string];

const CAMPOS: readonly Par[] = [
  ["processo", "Número do processo", "com link"],
  ["processo_texto", "Número do processo", "sem link"],
  ["autuacao", "Data de autuação do processo", "formato DD/MM/AAAA"],
  ["tipo", "Tipo do processo"],
  ["especificacao", "Especificação do processo"],
  ["assuntos", "Classificação por assuntos do processo", "separados por vírgula"],
  ["assuntos_lista", "Classificação por assuntos do processo", "em formato de lista"],
  ["interessados", "Interessados do processo", "separados por vírgula"],
  ["interessados_lista", "Interessados do processo", "em formato de lista"],
  ["observacoes", "Observações do processo", "separadas por vírgula"],
  ["observacoes_lista", "Observações do processo", "em formato de lista"],
  ["observacao", "Observação da unidade atual"],
  ["acesso", "Nível de acesso do processo"],
  ["acesso_texto", "Nível de acesso do processo", "sem ícone"],
  ["documentos", "Lista de todos os documentos do processo", "separados por vírgula"],
  ["totaldocumentos", "Número de documentos do processo"],
  ["documentos_lista", "Lista de todos os documentos do processo", "em formato de lista"],
  ["hoje", "Data de hoje", "formato [dia] de [mês] de [ano]"],
  ["ano", "Ano corrente", "4 dígitos [YYYY]"],
  ["qrcode", "QR Code do link para acesso ao processo (SEI interno)"],
];

const CAMPOS_AVANCADOS: readonly Par[] = [
  ["assunto1", "Primeiro assunto do processo"],
  ["assunto3", "Terceiro assunto do processo"],
  ["interessado1", "Primeiro interessado do processo"],
  ["interessado4", "Quarto interessado do processo"],
  ["observacao1", "Primeira observação do processo"],
  ["observacao2", "Segunda observação do processo"],
  ["documento1", "Primeiro documento do processo"],
  ["documento5", "Quinto documento do processo"],
  ["documento+1", "Próximo documento do processo em relação ao atual"],
  ["documento+3", "Terceiro documento do processo em relação ao atual"],
  ["documento-1", "Primeiro documento do processo anterior ao atual"],
  ["documento-6", "Sexto documento do processo anterior ao atual"],
  ["hoje+1", "Amanhã", "formato [dia] de [mês] de [ano]"],
  ["hoje-1", "Ontem", "formato [dia] de [mês] de [ano]"],
  ["hoje+7", "Data daqui a 7 dias", "formato [dia] de [mês] de [ano]"],
  ["hoje-5", "Data de 5 dias atrás", "formato [dia] de [mês] de [ano]"],
];

/** Nomes que o usuario nao pode tomar para um campo personalizado (so letras e `_`, como o legado comparava). */
export const NOMES_RESERVADOS: ReadonlySet<string> = new Set(
  [...CAMPOS, ...CAMPOS_AVANCADOS].map(([tag]) => tag.replace(/[^a-zA-Z_]+/g, "")),
);

interface TagPersonalizada {
  name: string;
  value: string;
}
interface TagsDaUnidade {
  unidade: string;
  tags: TagPersonalizada[];
}
interface ObservacaoDaUnidade {
  unidade: string;
  observacao: string;
}
interface DadosDoProcesso {
  propProcesso?: { txaTagsObservacoes?: TagsDaUnidade[] | null; txaObservacoes?: ObservacaoDaUnidade[] };
  listDocumentos?: unknown;
  seiPro?: { origem: boolean; listaParcial: boolean };
}

/** O que o legado deixa em `window` e este recurso usa (todos opcionais: a ausencia nunca derruba o dialogo). */
interface Monolito {
  dadosProcessoPro?: DadosDoProcesso;
  siglaUnidadeAtual?: string;
  checkProcessoSigiloso?(): boolean;
  getHashTagsPro?(texto: string): unknown[];
  DOMParser?: typeof DOMParser;
  removeAcentos?(texto: string): string;
  textoParaHtmlPro?(texto: string): string;
}

const ENTIDADES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

/** Rotulos da lista de dados do processo (nucleo) vem com entidades (`&amp;`): vira texto simples para o `<option>`. Nunca interpreta tags. */
export function entidadesParaTexto(html: string): string {
  return html.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi, (todo, hex?: string, dec?: string, nome?: string) => {
    if (hex) return String.fromCodePoint(Number.parseInt(hex, 16));
    if (dec) return String.fromCodePoint(Number(dec));
    return (nome && ENTIDADES[nome.toLowerCase()]) || todo;
  });
}

// por RegExp(string): o esbuild expande o intervalo literal e o bundle sairia com byte nao-ASCII
const MARCAS_DE_ACENTO = /[\u0300-\u036f]/g;
const semAcentos = (t: string): string => t.normalize("NFD").replace(MARCAS_DE_ACENTO, "");

/** Resultado da troca no `#tabReplaceTag_result`, com os textos do `replaceDadosEditor` do monolito (montado por DOM). */
export function mostrarResultado(alvo: HTMLElement, r: { substituidos: number; naoSubstituidos: number }): void {
  const n = r.substituidos;
  const rotulo = h(
    "label",
    { class: "cke_dialog_ui_labeled_label" },
    h("i", { class: "fas fa-check-circle verdeColor" }),
    ` ${n} ${n === 1 ? "campo dinâmico substituído" : "campos dinâmicos substituídos"} com sucesso!`,
    h("br"),
  );
  const e = r.naoSubstituidos;
  if (e > 0)
    rotulo.append(
      "  ",
      h("i", { class: "fas fa-exclamation-triangle laranjaColor" }),
      ` ${e} ${e === 1 ? "campo dinâmico não substituído" : "campos não dinâmicos substituídos"}.`,
    );
  alvo.replaceChildren(rotulo);
  alvo.removeAttribute("hidden");
}

export const recurso: Recurso = {
  id: "dados-processo",
  globais(c: Contexto) {
    const A = c.adaptador;
    const w = c.win as unknown as Monolito;
    const avisar = (t: string) => avisarEditor(c.doc, t);
    const sigla = () => String(w.siglaUnidadeAtual ?? "");
    const tagsDaUnidade = (): TagsDaUnidade | undefined => {
      const lista = w.dadosProcessoPro?.propProcesso?.txaTagsObservacoes ?? [];
      return lista.find((t) => t.unidade === sigla()) ?? lista.find((t) => t.unidade === "");
    };

    /** Clique do botao: espera a entrega dos dados do processo (ate `prazoMs`) e abre o dialogo; sem dados, avisa. */
    function getDadosEditor(this_: Element | null, prazoMs = 9000): Promise<void> {
      return abrirDadosEditor(this_, prazoMs).catch((e) => {
        console.warn("[SEI Pro] dados do processo:", e);
        avisar("Não foi possível abrir os dados do processo.");
      });
    }

    async function abrirDadosEditor(this_: Element | null, prazoMs: number): Promise<void> {
      if (w.checkProcessoSigiloso?.()) {
        A.getInstance(this_);
        avisar("Não disponível para processos sigilosos");
        return;
      }
      const d = w.dadosProcessoPro;
      if (d?.propProcesso !== undefined && d.listDocumentos !== undefined) {
        getDialogDadosEditor(this_);
        return;
      }
      if ((await dadosDoProcesso(c.win, prazoMs)) === null) {
        avisar(SEM_DADOS);
        return;
      }
      getDialogDadosEditor(this_);
    }

    function getDialogDadosEditor(this_?: Element | null): void {
      // chamada de boot do legado, sem elemento: nao ha o que abrir
      if (this_ === undefined) return;
      if (w.checkProcessoSigiloso?.()) return;
      const ed = A.getInstance(this_);
      if (!ed) return;

      // ---------- aba 1: inserir um dado ----------
      /** As opcoes da aba 1, a partir dos dados que estao em `window` agora. */
      const opcoesDeDados = (): HTMLElement[] => {
        const processo = w.dadosProcessoPro as DadosProcesso | undefined;
        const dados = processo?.propProcesso ? listaDadosEditor(processo, new Date(), qrDoProcesso(processo, c.win)) : [];
        return dados.map(([rotulo, valor]) =>
          h("option", { value: String(valor ?? "") }, entidadesParaTexto(String(rotulo ?? "")) || "Selecione um dado…"),
        );
      };
      const listaDados = h("select", { id: "listDados" }, ...opcoesDeDados());

      // aviso da lista de documentos (origem ausente ou pastas fechadas) e o botao que abre as pastas pelo `processo/`
      const avisoLista = h("div", { class: "spro-nota spro-aviso-lista", role: "status" });
      let falhaDaCarga = "";
      const atualizarAviso = (): void => {
        const sp = w.dadosProcessoPro?.seiPro;
        const filhos: Array<HTMLElement | string> = [];
        if (sp && !sp.origem) filhos.push(h("label", {}, SEM_ORIGEM));
        else if (sp?.listaParcial) {
          filhos.push(h("label", {}, "A lista de documentos está incompleta: há pastas fechadas na árvore."));
          if (falhaDaCarga) filhos.push(h("label", {}, falhaDaCarga));
          filhos.push(
            h("div", {}, h("button", { type: "button", class: "spro-botao", onclick: () => void carregarTodos() }, "Carregar todos")),
          );
        }
        avisoLista.replaceChildren(...filhos);
        if (filhos.length) avisoLista.removeAttribute("hidden");
        else avisoLista.setAttribute("hidden", "");
      };
      async function carregarTodos(): Promise<void> {
        const botao = avisoLista.querySelector("button");
        if (botao) {
          botao.setAttribute("disabled", "");
          botao.textContent = "Carregando pastas…";
        }
        const r = await carregarTodasAsPastas(c.win, (feito, total) => {
          if (botao) botao.textContent = `Carregando pastas (${feito}/${total})…`;
        });
        // o pedido de dados ja saiu (a mensagem chega depois deste ponto): espera a entrega nova e refaz as opcoes
        if (r !== "sem-arvore" && (await proximaEntrega(c.win, 5000)) !== null) listaDados.replaceChildren(...opcoesDeDados());
        falhaDaCarga =
          r === "parou"
            ? "A carga das pastas foi interrompida."
            : r === "erro"
              ? "Não foi possível carregar todas as pastas."
              : r === "sem-arvore"
                ? "A árvore do processo não está mais disponível."
                : "";
        atualizarAviso();
      }
      atualizarAviso();
      const aba1 = formulario(
        avisoLista,
        grupo(
          "Dado do processo",
          { para: "listDados", dica: "O valor escolhido entra no documento, no ponto do cursor." },
          listaDados,
        ),
      );

      // ---------- aba 2: substituir hashtags ----------
      const texto = textoDosCampos(A.findInBody(ed, "p"));
      const detectadas = w.getHashTagsPro?.(texto).length ?? 0;
      const resultado = h("div", { id: "tabReplaceTag_result", class: "spro-nota" });
      resultado.append(
        h("label", {}, `${detectadas} ${detectadas === 1 ? "campo dinâmico detectado" : "campos dinâmicos detectados"} no documento.`),
      );
      const substituir = h(
        "button",
        {
          type: "button",
          class: "spro-botao",
          onclick: () => {
            const r = substituirCampos(c, ed);
            if (!r.recusado) mostrarResultado(resultado, r);
            // a troca foca o editor (withEdit/focus); o foco volta ao diálogo para o Esc seguir fechando
            substituir.focus({ preventScroll: true });
          },
        },
        "Substituir campos dinâmicos",
      );
      const aba2 = formulario(
        dica("Troca as #hashtags já digitadas no documento (como #processo ou #hoje) pelos valores reais do processo."),
        h("div", {}, substituir),
        resultado,
      );

      // ---------- aba 3: campos personalizados ----------
      const nome = h("input", {
        type: "text",
        id: "dinNome",
        placeholder: "ex.: gestor ou prazo_resposta",
        autocomplete: "off",
        spellcheck: "false",
      });
      const valor = h("input", { type: "text", id: "dinValor", placeholder: "Texto que substitui o campo", autocomplete: "off" });
      const aviso = h("div", { id: "tabNewDynamicField_alert", class: "spro-nota", hidden: "" });
      const lista = h("div", {
        id: "tabNewDynamicField_result",
        class: "spro-lista-campos",
        "data-vazio": "Nenhum campo personalizado nesta unidade ainda",
      });
      const mostrar = (msg: string) => {
        aviso.replaceChildren(h("label", {}, msg));
        aviso.removeAttribute("hidden");
      };
      const linha = (nomeCampo: string, valorCampo: string): HTMLElement => {
        const l = h("div", { class: "spro-linha-campo", "data-tag": nomeCampo, "data-valor": valorCampo });
        l.append(
          h("b", { class: "spro-hash" }, `#${nomeCampo}`),
          h("span", { class: "spro-linha-valor" }, valorCampo),
          h(
            "div",
            { class: "spro-linha-acoes" },
            h(
              "button",
              {
                type: "button",
                class: "spro-botao-icone pequeno",
                title: "Editar",
                "aria-label": `Editar #${nomeCampo}`,
                onclick: () => editDynamicField(l),
              },
              icone("lapis", 15),
            ),
            h(
              "button",
              {
                type: "button",
                class: "spro-botao-icone pequeno",
                title: "Remover",
                "aria-label": `Remover #${nomeCampo}`,
                onclick: () => void removeDynamicField(l).catch(falhou),
              },
              icone("lixeira", 15),
            ),
          ),
        );
        return l;
      };
      for (const t of tagsDaUnidade()?.tags ?? []) lista.append(linha(t.name, t.value));

      const falhou = (e: unknown): void => {
        console.warn("[SEI Pro] campos personalizados:", e);
        mostrar("Não foi possível gravar o campo.");
      };
      let gravando = false;
      let editando: string | null = null; // o campo que o usuario abriu com "Editar" (a troca de nome remove o antigo)
      /** Enquanto grava, salvar e excluir ficam desligados (duas gravacoes em paralelo se atropelariam). */
      const ocupar = (sim: boolean): void => {
        gravando = sim;
        for (const b of aba3.querySelectorAll<HTMLButtonElement>("#buttonNewDynamicField, .spro-linha-acoes button[title='Remover']")) {
          if (sim) b.setAttribute("disabled", "");
          else b.removeAttribute("disabled");
        }
      };

      /** Reconstroi as opcoes "Personalizado" da aba 1 a partir das linhas do dialogo. */
      function atualizarOpcoes(): void {
        for (const o of [...listaDados.querySelectorAll("option")])
          if ((o.textContent ?? "").trim().startsWith("Personalizado")) o.remove();
        for (const l of lista.querySelectorAll<HTMLElement>(".spro-linha-campo")) {
          const name = l.getAttribute("data-tag") ?? "";
          const value = l.getAttribute("data-valor") ?? "";
          const html = w.textoParaHtmlPro ? w.textoParaHtmlPro(value) : value;
          listaDados.append(h("option", { value: html }, `Personalizado (${sigla()}) #${name}: ${value}`));
        }
      }

      /**
       * Grava as operacoes sobre as Observacoes lidas na hora (as tags que o dialogo nao conhece ficam como estao). So depois do
       * ok a memoria da pagina recebe as tags que ficaram no SEI. Mostra a falha no dialogo; devolve se gravou.
       */
      async function updateDynamicField(operacoes: OperacaoTag[]): Promise<boolean> {
        atualizarOpcoes();
        ocupar(true);
        try {
          const r = await gravarPersonalizados(c.win, operacoes, c.fetch).catch((e): { ok: false; mensagem: string } => ({
            ok: false,
            mensagem: e instanceof Error ? e.message : String(e),
          }));
          if (!r.ok) {
            mostrar(r.mensagem);
            return false;
          }
          registrarGravacao(c.win, sigla(), r.tags);
          return true;
        } finally {
          ocupar(false);
        }
      }

      async function removeDynamicField(l: HTMLElement): Promise<void> {
        if (gravando) return;
        const name = l.getAttribute("data-tag") ?? "";
        l.remove();
        if (await updateDynamicField([{ tipo: "remover", name }])) mostrar("Campo dinâmico excluído com sucesso.");
      }

      function editDynamicField(l: HTMLElement): void {
        editando = l.getAttribute("data-tag");
        nome.value = l.getAttribute("data-tag") ?? "";
        valor.value = l.getAttribute("data-valor") ?? "";
        valor.focus();
      }

      async function newDynamicField(): Promise<void> {
        if (gravando) return;
        aviso.setAttribute("hidden", "");
        const limpar = (t: string) => (w.removeAcentos ? w.removeAcentos(t) : semAcentos(t));
        const bruto = nome.value.trim();
        const campo =
          bruto === ""
            ? ""
            : limpar(bruto.split(":")[0]?.replace("#", "") ?? "")
                .replace(/ /g, "")
                .toLowerCase()
                .trim();
        const texto2 = valor.value.trim();
        if (campo === "" || texto2 === "") {
          mostrar("Informe o nome e o valor do campo.");
          return;
        }
        if (NOMES_RESERVADOS.has(campo)) {
          mostrar("Esse nome é reservado para uso interno (veja a aba Lista de campos). Escolha outro.");
          return;
        }
        const linhasAtuais = [...lista.querySelectorAll<HTMLElement>(".spro-linha-campo")];
        const existente = linhasAtuais.find((l) => l.getAttribute("data-tag") === campo);
        const operacoes: OperacaoTag[] = [];
        if (editando !== null && editando !== campo) {
          // troca de nome: sai o antigo e entra o novo na mesma gravacao (um POST so)
          linhasAtuais.find((l) => l.getAttribute("data-tag") === editando)?.remove();
          operacoes.push({ tipo: "remover", name: editando });
        }
        editando = null;
        operacoes.push({ tipo: "definir", name: campo, value: texto2 });
        if (existente) existente.replaceWith(linha(campo, texto2));
        else lista.prepend(linha(campo, texto2));
        nome.value = "";
        valor.value = "";
        if (await updateDynamicField(operacoes)) mostrar("Campo dinâmico salvo com sucesso.");
      }

      const salvar = h(
        "button",
        { type: "button", id: "buttonNewDynamicField", class: "spro-botao", onclick: () => void newDynamicField().catch(falhou) },
        "Salvar campo",
      );
      const aba3 = formulario(
        dica("Crie campos próprios, como #gestor, para usar nos documentos deste processo. Ficam salvos nas observações da unidade."),
        grupo("Nome do campo", { para: "dinNome", dica: "Sem acentos nem espaços." }, campoComPrefixo(nome, "#")),
        grupo("Valor do campo", { para: "dinValor" }, valor),
        h("div", {}, salvar),
        aviso,
        grupo("Campos salvos", {}, lista),
      );

      // ---------- aba 4: referencia das hashtags ----------
      const referencia = (titulo: string, itens: readonly Par[]) =>
        grupo(
          titulo,
          {},
          h(
            "div",
            { class: "spro-lista-campos spro-referencia" },
            ...itens.map(([tag, desc, nota]) =>
              h(
                "div",
                { class: "spro-linha-campo" },
                h("b", { class: "spro-hash" }, `#${tag}`),
                h("span", { class: "spro-linha-valor" }, desc, nota ? h("em", {}, ` (${nota})`) : null),
              ),
            ),
          ),
        );
      const aba4 = formulario(
        referencia("Campos disponíveis", CAMPOS),
        referencia("Campos avançados (posição ou data relativa)", CAMPOS_AVANCADOS),
      );

      // ---------- dialogo ----------
      let rodape: HTMLElement | null = null;
      const abas = criarAbas(
        "dados",
        [
          ["inserir", "Inserir dados"],
          ["substituir", "Substituir campos"],
          ["personalizados", "Personalizados"],
          ["lista", "Lista de campos"],
        ],
        { inserir: aba1, substituir: aba2, personalizados: aba3, lista: aba4 },
        (id) => {
          if (!rodape) return;
          if (id === "inserir") rodape.removeAttribute("hidden");
          else rodape.setAttribute("hidden", "");
        },
      );
      const inserir = h(
        "button",
        {
          type: "button",
          class: "spro-botao primario",
          onclick: () => {
            const v = listaDados.value;
            if (!v) {
              avisar("Escolha o dado a inserir.");
              return;
            }
            insertDadosEditor(v, ed);
            dialogo.fechar();
          },
        },
        "Inserir",
      );
      rodape = h("div", { class: "spro-dialogo-rodape" }, inserir);
      const dialogo = abrirDialogo(c.doc, {
        titulo: "Dados do processo",
        largura: 700,
        conteudo: h("div", { class: "spro-form" }, abas.barra, h("div", {}, ...abas.paineis), rodape),
      });
      abas.selecionar("inserir");
      listaDados.focus({ preventScroll: true });
    }

    /** Insere o valor escolhido no ponto do cursor (o link do processo vai no formato do plugin de links do SEI no CK5). */
    function insertDadosEditor(value: string, editor?: object): void {
      const ed = editor ?? A.getInstance();
      if (!ed) return;
      const html = htmlLinksProtocolo(value, A.versao === 5 ? 5 : 4, w.DOMParser);
      A.withEdit(ed, () => A.insertHtml(ed, html));
    }

    return { getDadosEditor, getDialogDadosEditor, insertDadosEditor };
  },
};
