/**
 * O `configGeral` da pagina de opcoes: coletar o que o DOM mostra e aplicar o que
 * estava gravado. Os mesmos nomes, a mesma ordem e os mesmos tipos do options.js
 * legado (changeConfigGeral / restore_options), sem jQuery.
 *
 * Contrato de DOM (produzido por render.ts): ver o cabecalho daquele arquivo.
 */
import { h } from "@comum/ui/dom";

export const PREFIXO_ID = "itemConfigGeral_";

export interface ItemConfig {
  name: string;
  value: boolean | string | number;
}
export type Controle = HTMLInputElement | HTMLSelectElement;

/** Compara o atributo em vez de interpolar o nome num seletor: um `name` gravado com aspas ou colchete nao pode quebrar a busca. */
export const controleDe = (raiz: ParentNode, nome: string): Controle | null =>
  [...raiz.querySelectorAll<Controle>("[data-name]")].find((c) => c.getAttribute("data-name") === nome) ?? null;

const tipoDe = (c: Element): string => c.getAttribute("data-tipo") ?? "";
const nomeDe = (c: Element): string => c.getAttribute("data-name") ?? "";
const controlesDa = (raiz: ParentNode, aba: string): Controle[] => [...raiz.querySelectorAll<Controle>(`[data-aba="${aba}"] [data-name]`)];

/**
 * Opcoes de um combo que dependem de dados do SEI do orgao (hoje so a hipotese legal). Quem le o chrome.storage.local entrega a
 * lista pronta; aqui ela fica guardada para o combo poder ser reconstruido depois de esvaziado por uma dependencia.
 */
export interface EscolhaDinamica {
  valor: string;
  rotulo: string;
  /** Rotulo do <optgroup>; so aparece quando ha mais de um grupo (varios enderecos de SEI). */
  grupo?: string;
}
const dinamicas = new Map<string, { escolhas: EscolhaDinamica[]; aviso: string }>();

function montarEscolhas(sel: HTMLSelectElement, nome: string, salvo = ""): void {
  const d = dinamicas.get(nome);
  const filhos: Node[] = [h("option", { value: "" }, d && d.escolhas.length === 0 && salvo === "" ? d.aviso : "")];
  const escolhas = d?.escolhas ?? [];
  const grupos = [...new Set(escolhas.map((e) => e.grupo ?? ""))];
  for (const g of grupos) {
    const opcoes = escolhas.filter((e) => (e.grupo ?? "") === g).map((e) => h("option", { value: e.valor }, e.rotulo));
    filhos.push(...(grupos.length > 1 ? [h("optgroup", { label: g }, ...opcoes)] : opcoes));
  }
  sel.replaceChildren(...filhos);
  if (salvo === "") return;
  const igual = [...sel.querySelectorAll("option")].find((o) => o.value === salvo);
  if (igual) igual.selected = true;
  else {
    // Valor gravado que a lista atual nao traz (outro SEI, lista ainda nao lida): mantem a escolha em vez de perde-la ao salvar de novo.
    const partes = salvo.split("|");
    sel.insertBefore(h("option", { value: salvo, selected: true }, partes[2] ?? salvo), sel.firstChild?.nextSibling ?? null);
  }
}

// ---------------------------------------------------------------- "identificar": tipo lido do SEI pelo numero

/**
 * A pessoa digita o numero de um processo (ou o nº SEI de um documento) do tipo que quer e clica em "Identificar
 * tipo". A consulta e feita por uma aba aberta do SEI (ver identificar.ts); aqui so a tela e o valor gravado:
 * - documento: `"id|nome"` do tipo (o id cria; o nome confere, na hora, que e o mesmo tipo);
 * - processo (varios): JSON com os nomes (`["A","B"]`); nenhum = todos, e nada e gravado.
 */
export type AlvoIdentificar = "documento" | "processo";
export interface TipoIdentificado {
  nome: string;
  /** Id do tipo (so documento). */
  id?: string;
  /** De qual SEI veio (host da aba consultada). */
  host?: string;
}
export type Identificador = (alvo: AlvoIdentificar, numero: string) => Promise<TipoIdentificado>;

let identificador: Identificador | null = null;
export function definirIdentificador(fn: Identificador | null): void {
  identificador = fn;
}

export const ROTULO_TODOS_PROCESSOS = "Todos os tipos de processo";
export const ROTULO_SEM_TIPO = "Nenhum tipo identificado";

/** Nomes gravados (JSON); vazio ou ilegivel = nenhum. */
export function lerNomes(valor: string): string[] {
  if (!valor) return [];
  try {
    const lista = JSON.parse(valor) as unknown;
    return Array.isArray(lista) ? [...new Set(lista.filter((n): n is string => typeof n === "string" && n.trim() !== ""))] : [];
  } catch {
    return [];
  }
}

/** `"id|nome"` gravado para o tipo de documento. */
export function lerTipoGravado(valor: string): { id: string; nome: string } | null {
  const i = valor.indexOf("|");
  if (i < 1) return null;
  const id = valor.slice(0, i);
  const nome = valor.slice(i + 1);
  return /^\d+$/.test(id) && nome ? { id, nome } : null;
}

const ehIdentificar = (c: Element | null): c is HTMLInputElement => !!c && c.tagName === "INPUT" && tipoDe(c) === "identificar";
const multiplo = (c: Element): boolean => c.getAttribute("data-multiplo") === "1";

function disparar(input: HTMLInputElement): void {
  const Ev = input.ownerDocument.defaultView?.Event ?? Event;
  input.dispatchEvent(new Ev("change", { bubbles: true }));
}

function mostrarStatus(caixa: Element, texto: string, erro = false): void {
  const st = caixa.querySelector(".identificar-status");
  if (!st) return;
  st.textContent = texto;
  st.classList.toggle("erro", erro);
}

/** Remonta o que esta escolhido (lista com "x" para tirar) a partir do input oculto. */
function montarIdentificar(input: HTMLInputElement): void {
  const caixa = input.closest(".identificar");
  const res = caixa?.querySelector(".identificar-resultado");
  if (!caixa || !res) return;
  const item = (nome: string) =>
    h(
      "span",
      { class: "identificar-item" },
      h("span", {}, nome),
      h(
        "button",
        { type: "button", class: "identificar-tirar", "data-nome": nome, title: "Tirar", "aria-label": `Tirar ${nome}` },
        "\u00D7",
      ),
    );
  if (multiplo(input)) {
    const nomes = lerNomes(input.value);
    res.replaceChildren(...(nomes.length ? nomes.map(item) : [h("span", { class: "identificar-vazio" }, ROTULO_TODOS_PROCESSOS)]));
  } else {
    const t = lerTipoGravado(input.value);
    res.replaceChildren(t ? item(t.nome) : h("span", { class: "identificar-vazio" }, ROTULO_SEM_TIPO));
  }
  if (caixa.hasAttribute("data-ligada")) return;
  caixa.setAttribute("data-ligada", "");
  caixa.addEventListener("click", (ev) => {
    const alvo = (ev.target as Element | null)?.closest?.("button");
    if (!alvo) return;
    if (alvo.classList.contains("identificar-botao")) void identificar(input, caixa);
    else if (alvo.classList.contains("identificar-tirar")) {
      const nome = alvo.getAttribute("data-nome") ?? "";
      const resto = multiplo(input) ? lerNomes(input.value).filter((n) => n !== nome) : [];
      input.value = resto.length ? JSON.stringify(resto) : "";
      mostrarStatus(caixa, "");
      montarIdentificar(input);
      disparar(input);
    }
  });
  caixa.addEventListener("keydown", (ev) => {
    const k = ev as KeyboardEvent;
    if (k.key !== "Enter" || !(k.target as Element | null)?.classList?.contains("identificar-numero")) return;
    k.preventDefault();
    void identificar(input, caixa);
  });
}

async function identificar(input: HTMLInputElement, caixa: Element): Promise<void> {
  const campo = caixa.querySelector<HTMLInputElement>(".identificar-numero");
  const botao = caixa.querySelector<HTMLButtonElement>(".identificar-botao");
  const numero = campo?.value.trim() ?? "";
  const alvo = (input.getAttribute("data-alvo") ?? "documento") as AlvoIdentificar;
  if (!numero) {
    mostrarStatus(caixa, alvo === "processo" ? "Digite o número de um processo." : "Digite o nº SEI de um documento.", true);
    campo?.focus();
    return;
  }
  if (!identificador) {
    mostrarStatus(caixa, "Não foi possível consultar o SEI nesta página.", true);
    return;
  }
  if (botao) botao.disabled = true;
  mostrarStatus(caixa, "Consultando o SEI...");
  try {
    const t = await identificador(alvo, numero);
    const nome = t.nome.replace(/\|/g, "/").replace(/\s+/g, " ").trim();
    if (!nome) throw new Error("O SEI não informou o tipo.");
    if (multiplo(input)) {
      const nomes = lerNomes(input.value);
      if (!nomes.includes(nome)) nomes.push(nome);
      input.value = JSON.stringify(nomes);
    } else {
      if (!t.id || !/^\d+$/.test(t.id)) throw new Error("O SEI não informou o código do tipo.");
      input.value = `${t.id}|${nome}`;
    }
    if (campo) campo.value = "";
    mostrarStatus(caixa, t.host ? `Identificado: ${nome} (no SEI ${t.host})` : `Identificado: ${nome}`);
    montarIdentificar(input);
    disparar(input);
  } catch (e) {
    mostrarStatus(caixa, e instanceof Error ? e.message : String(e), true);
  } finally {
    if (botao) botao.disabled = false;
  }
}

/** Define as opcoes dinamicas de um combo e o aviso do item vazio (mostrado so enquanto nao ha lista nem valor gravado). */
export function definirEscolhasDinamicas(raiz: ParentNode, nome: string, escolhas: EscolhaDinamica[], aviso: string): void {
  dinamicas.set(nome, { escolhas, aviso });
  const c = controleDe(raiz, nome);
  if (c && c.tagName === "SELECT") montarEscolhas(c as HTMLSelectElement, nome);
}

/** Esvazia um controle como o legado fazia ao esconder uma linha dependente. */
function limpar(c: Controle): void {
  if (tipoDe(c) === "chave") (c as HTMLInputElement).checked = false;
  else if (ehIdentificar(c)) {
    c.value = "";
    montarIdentificar(c);
  } else if (c.tagName === "SELECT") {
    if (dinamicas.has(nomeDe(c))) montarEscolhas(c as HTMLSelectElement, nomeDe(c));
    else c.replaceChildren(h("option", { value: "" }));
  } else c.value = "";
}

interface Regra {
  de: string;
  quando: boolean;
  limpar: boolean;
}
const lerRegras = (v: string): Regra[] =>
  v
    .split(",")
    .filter(Boolean)
    .map((p) => {
      const [de, quando, lim] = p.split(":");
      return { de, quando: quando === "1", limpar: lim === "1" };
    });

/** Mostra/esconde as linhas que dependem de outra chave (atributo data-dep-oculta). */
export function atualizarDependencias(raiz: ParentNode): void {
  for (const linha of raiz.querySelectorAll<HTMLElement>("[data-depende]")) {
    const proprio = controleDe(linha, linha.getAttribute("data-opcao") ?? "");
    let visivel = true;
    for (const r of lerRegras(linha.getAttribute("data-depende") ?? "")) {
      const pai = controleDe(raiz, r.de) as HTMLInputElement | null;
      if ((pai?.checked ?? false) !== r.quando) {
        visivel = false;
        if (r.limpar && proprio) limpar(proprio);
      }
    }
    if (visivel) linha.removeAttribute("data-dep-oculta");
    else linha.setAttribute("data-dep-oculta", "");
  }
}

/** Icone azul (ligado) ou cinza (desligado) conforme o estado do controle. */
export function atualizarCores(raiz: ParentNode): void {
  for (const linha of raiz.querySelectorAll<HTMLElement>("[data-opcao]")) {
    const c = controleDe(linha, linha.getAttribute("data-opcao") ?? "");
    const ico = linha.querySelector(".ico");
    if (!c || !ico) continue;
    // Lista de tipos de processo vazia e "todos": uma escolha valida, nao a falta dela.
    const ligado = tipoDe(c) === "chave" ? (c as HTMLInputElement).checked : (ehIdentificar(c) && multiplo(c)) || c.value !== "";
    ico.classList.toggle("ligado", ligado);
    ico.classList.toggle("desligado", !ligado);
  }
}

/** "N de M ativas" no cabecalho de cada secao (so chaves visiveis no produto). */
export function atualizarContagens(raiz: ParentNode): void {
  for (const s of raiz.querySelectorAll<HTMLElement>("details.secao")) {
    const chaves = [...s.querySelectorAll<HTMLElement>('.opcao[data-tipo="chave"]')].filter((l) => !l.hasAttribute("hidden"));
    const ativas = chaves.filter((l) => (controleDe(l, l.getAttribute("data-opcao") ?? "") as HTMLInputElement | null)?.checked).length;
    const alvo = s.querySelector(".contagem");
    if (alvo) alvo.textContent = `${ativas} de ${chaves.length} ativas`;
  }
}

/** O mesmo array que o legado gravava em dataValues[].configGeral. */
export function coletarConfigGeral(raiz: ParentNode): ItemConfig[] {
  atualizarDependencias(raiz);
  const geral = controlesDa(raiz, "geral");
  const complementos = controlesDa(raiz, "complementos");
  const chaves = (cs: Controle[]): ItemConfig[] =>
    cs.filter((c) => tipoDe(c) === "chave").map((c) => ({ name: nomeDe(c), value: (c as HTMLInputElement).checked }));
  const preenchidos = (tipo: string) => geral.filter((c) => tipoDe(c) === tipo && c.value !== "");
  const numeros = preenchidos("numero")
    .map((c) => ({ name: nomeDe(c), value: Number.parseInt(c.value, 10) }))
    .filter((i) => !Number.isNaN(i.value));
  return [
    ...chaves(geral),
    ...chaves(complementos),
    ...preenchidos("texto").map((c) => ({ name: nomeDe(c), value: c.value })),
    ...numeros,
    ...preenchidos("selecao").map((c) => ({ name: nomeDe(c), value: c.value })),
    ...preenchidos("identificar").map((c) => ({ name: nomeDe(c), value: c.value })),
  ];
}

/**
 * newdocsigilo guarda "id|nivel|rotulo" (lido pelo sei-functions-pro.js). O legado
 * criava a <option> com so o `id` e, ao salvar de novo, perdia nivel e rotulo; aqui o
 * valor inteiro e o value da <option>, e o rotulo e o texto. O gravado e escolhido na
 * lista lida do SEI; se ela nao o traz, o valor fica como opcao extra.
 */
function definirSelecao(sel: HTMLSelectElement, nome: string, valor: unknown): void {
  if (typeof valor !== "string") return;
  if (nome === "newdocsigilo") {
    if (valor.split("|").length < 3) return;
    montarEscolhas(sel, nome, valor);
    return;
  }
  for (const o of sel.querySelectorAll("option")) o.selected = o.value === valor;
}

/** Aplica o que estava gravado. Item ausente fica no padrao; nome desconhecido e ignorado. */
export function aplicarConfigGeral(raiz: ParentNode, itens: ItemConfig[]): void {
  for (const { name, value } of itens) {
    const c = controleDe(raiz, name);
    if (!c) continue;
    const tipo = tipoDe(c);
    if (tipo === "chave") {
      if (typeof value === "boolean") (c as HTMLInputElement).checked = value;
    } else if (tipo === "selecao") definirSelecao(c as HTMLSelectElement, name, value);
    else if (ehIdentificar(c)) c.value = typeof value === "string" ? value : "";
    else if (value !== null && value !== undefined) c.value = String(value);
  }
  // Monta (e liga) toda caixa de identificar, com ou sem valor gravado.
  for (const c of raiz.querySelectorAll('[data-tipo="identificar"][data-name]')) if (ehIdentificar(c)) montarIdentificar(c);
  atualizarDependencias(raiz);
  atualizarCores(raiz);
  atualizarContagens(raiz);
}
