/**
 * Congela a barra de botoes do monolito legado em `legado-barra.json`.
 * Le `dist/js/sei-pro-editor.js` com o acorn (os literais saem com os `\uXXXX` ja decodificados):
 *   - `botoes`: cada chamada `htmlButtonPro(...)` de `htmlButton`, na ordem do codigo, com a variavel que a
 *     contem (o grupo), a condicao que a envolve (`cond ? botao : ''`), os tres literais e os icones (o ramo
 *     `isNewEditor ? <ck5> : <ck4>`; `URL_SPRO + 'x'` e `window.location.origin + 'x'` viram so o `'x'`);
 *   - `ordemNovoBloco`: as variaveis que formam o bloco novo do CK5 (a ordem em que os botoes aparecem);
 *   - `cliques`: de `setClickButtons`, a classe, a funcao chamada no clique e o argumento extra literal;
 *   - `tarja`: o botao de `addButtonTarjaSigilo` (titulo, icone e funcao do clique).
 * O monolito foi apagado: a fonte vem do commit `REF_LEGADO` da master (`fonte-legado.ts`).
 * Uso: `npx tsx tests/gerar-legado-barra.ts`.
 * O teste (`tests/nucleo/barra.ts`) le so o JSON.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as acorn from "acorn";
import { fonteLegada } from "./fonte-legado";

interface No {
  type: string;
  start: number;
  end: number;
  [k: string]: unknown;
}

const aqui = dirname(fileURLToPath(import.meta.url));
const fonte = fonteLegada("sei-pro-editor.js");
const arvore = acorn.parse(fonte, { ecmaVersion: "latest", allowReturnOutsideFunction: true }) as unknown as No;
const texto = (n: No) => fonte.slice(n.start, n.end);

/** Percorre a arvore chamando `fn(no, ancestrais)` em ordem de codigo. */
function andar(n: No, fn: (n: No, pais: No[]) => void, pais: No[] = []): void {
  fn(n, pais);
  for (const v of Object.values(n)) {
    const filhos = Array.isArray(v) ? v : [v];
    for (const f of filhos) if (f && typeof f === "object" && typeof (f as No).type === "string") andar(f as No, fn, [...pais, n]);
  }
}

function achar(raiz: No, teste: (n: No) => boolean): No {
  let achado: No | null = null;
  andar(raiz, (n) => {
    if (!achado && teste(n)) achado = n;
  });
  if (!achado) throw new Error("no nao encontrado no monolito");
  return achado;
}

const htmlButton = achar(arvore, (n) => n.type === "FunctionDeclaration" && (n.id as No & { name: string })?.name === "htmlButton");

/** `var icon16baseX = URL_SPRO + 'icons/menu/x.png'` => { icon16baseX: "icons/menu/x.png" }. */
const icones: Record<string, string> = {};
andar(htmlButton, (n) => {
  if (n.type !== "VariableDeclarator") return;
  const nome = (n.id as { name: string }).name;
  const init = n.init as No | null;
  if (nome.startsWith("icon16base") && init?.type === "BinaryExpression") icones[nome] = (init.right as unknown as { value: string }).value;
});

/** Valor de um argumento de icone: literal, variavel `icon16base*` ou `<prefixo> + 'literal'` (fica so o literal). */
function valor(n: No): string {
  if (n.type === "Literal") return (n as unknown as { value: string }).value;
  if (n.type === "Identifier") {
    const nome = (n as unknown as { name: string }).name;
    if (!(nome in icones)) throw new Error(`icone sem var: ${nome}`);
    return icones[nome] as string;
  }
  if (n.type === "BinaryExpression" && (n.right as No).type === "Literal") return valor(n.right as No);
  // so o titulo do salvamento automatico (codigo morto, D7) e um template: fica o fonte
  if (n.type === "TemplateLiteral") return texto(n);
  throw new Error(`argumento inesperado: ${texto(n)}`);
}

const ehIsNewEditor = (n: No) => n.type === "ConditionalExpression" && texto(n.test as No) === "isNewEditor";

interface BotaoLegado {
  variavel: string;
  condicao: string | null;
  classe: string;
  cke: string;
  titulo: string;
  icone: { ck5: string; ck4: string } | { unico: string };
  estiloExtraCk4?: string;
  sexto?: string;
}

const botoes: BotaoLegado[] = [];
andar(htmlButton, (n, pais) => {
  if (n.type !== "CallExpression" || texto(n.callee as No) !== "htmlButtonPro") return;
  const args = n.arguments as No[];
  const declarador = [...pais].reverse().find((p) => p.type === "VariableDeclarator") as No;
  // a condicao que escolhe entre o botao e '' (o icone tambem e um ternario, mas fica DENTRO da chamada)
  let condicao: string | null = null;
  for (let i = pais.length - 1; i >= 0; i--) {
    const p = pais[i] as No;
    if (p.type !== "ConditionalExpression") continue;
    const filho = pais[i + 1] ?? n;
    if (p.consequent === filho) condicao = texto(p.test as No);
    else if (p.alternate === filho) condicao = `!(${texto(p.test as No)})`;
    break;
  }
  const [classe, cke, titulo, icone, extra, sexto] = args as [No, No, No, No, No | undefined, No | undefined];
  const b: BotaoLegado = {
    variavel: (declarador.id as unknown as { name: string }).name,
    condicao,
    classe: valor(classe),
    cke: valor(cke),
    titulo: valor(titulo),
    icone: ehIsNewEditor(icone) ? { ck5: valor(icone.consequent as No), ck4: valor(icone.alternate as No) } : { unico: valor(icone) },
  };
  if (extra) b.estiloExtraCk4 = ehIsNewEditor(extra) ? valor(extra.alternate as No) : valor(extra);
  if (sexto) b.sexto = texto(sexto);
  botoes.push(b);
});

/** `isNewEditor ? htmlButtonSigilo+htmlButtonReview+... : <CK4>`: as variaveis do bloco novo, na ordem. */
const blocoNovo = achar(
  htmlButton,
  (n) => n.type === "VariableDeclarator" && (n.id as unknown as { name: string }).name === "htmlNewBlock",
);
const ordemNovoBloco: string[] = [];
andar((blocoNovo.init as No).consequent as No, (n) => {
  if (n.type === "Identifier") ordemNovoBloco.push((n as unknown as { name: string }).name);
});

interface Clique {
  classe: string;
  funcao: string;
  argumento?: string;
}

/** Cada `$('.X').on('click', function(){ ... f(this, 'arg') ... })` de um no: a classe, a funcao e o argumento extra. */
function cliquesDe(raiz: No): Clique[] {
  const saida: Clique[] = [];
  andar(raiz, (n) => {
    if (n.type !== "CallExpression") return;
    const callee = n.callee as No;
    const args = n.arguments as No[];
    if (callee.type !== "MemberExpression" || texto(callee.property as No) !== "on" || (args[0] as No)?.type !== "Literal") return;
    if ((args[0] as unknown as { value: string }).value !== "click") return;
    const seletor = valor(((callee.object as No).arguments as No[])[0] as No);
    const chamadas: No[] = [];
    andar(args[1] as No, (m) => {
      if (m.type === "CallExpression") chamadas.push(m);
    });
    const porNome = chamadas.find((c) => (c.callee as No).type === "Identifier" && texto(c.callee as No) !== "$");
    const daJanela = chamadas.find((c) => texto(c.callee as No).startsWith("window."));
    const alvo = porNome ?? daJanela;
    if (!alvo) throw new Error(`clique sem acao: ${seletor}`);
    const c: Clique = { classe: seletor.replace(/^\./, ""), funcao: texto(alvo.callee as No) };
    const extras = alvo.arguments as No[];
    if (porNome && extras[1]?.type === "Literal") c.argumento = valor(extras[1]);
    if (!porNome && extras[0]) c.argumento = texto(extras[0]);
    saida.push(c);
  });
  return saida;
}

const setClick = achar(arvore, (n) => n.type === "VariableDeclarator" && (n.id as unknown as { name: string }).name === "setClickButtons");
const cliques = cliquesDe(setClick.init as No);

const fnTarja = achar(
  arvore,
  (n) => n.type === "FunctionDeclaration" && (n.id as unknown as { name: string })?.name === "addButtonTarjaSigilo",
);
const literais: string[] = [];
let iconeTarja = "";
andar(fnTarja, (n) => {
  if (n.type === "VariableDeclarator" && (n.id as unknown as { name: string }).name === "icon16baseTarjaSigilo")
    iconeTarja = valor(n.init as No);
  if (n.type === "Literal" && typeof (n as unknown as { value: unknown }).value === "string")
    literais.push((n as unknown as { value: string }).value);
});
const tituloTarja = /title="([^"]+)"/.exec(literais.join(""))?.[1] ?? "";
const [cliqueTarja] = cliquesDe(fnTarja);

/** O CSS (concatenacao de literais) da chamada `estiloPro(..., '<chave>', css)` dentro da funcao `nome`. */
function cssDe(nome: string, chave: string): string {
  const fn = achar(arvore, (n) => n.type === "FunctionDeclaration" && (n.id as unknown as { name: string })?.name === nome);
  const chamada = achar(
    fn,
    (n) =>
      n.type === "CallExpression" &&
      texto(n.callee as No) === "estiloPro" &&
      ((n.arguments as No[])[1] as unknown as { value?: string }).value === chave,
  );
  const partes: string[] = [];
  andar((chamada.arguments as No[])[2] as No, (n) => {
    if (n.type === "Literal") partes.push((n as unknown as { value: string }).value);
  });
  return partes.join("");
}

const css = {
  // CK4: os dropdowns de alinhamento e da Tabela Rapida (addStyleIframes, posto no documento da barra)
  ck4: cssDe("addStyleIframes", "seipro"),
  // CK5: o grupo de tabela proprio (inserirGrupoTabelaCK5)
  ck5: cssDe("inserirGrupoTabelaCK5", "seipro-grupo-tabela"),
};

const saida = { botoes, ordemNovoBloco, cliques, tarja: { titulo: tituloTarja, icone: iconeTarja, clique: cliqueTarja }, css };
writeFileSync(join(aqui, "legado-barra.json"), `${JSON.stringify(saida, null, 2)}\n`);
console.log(`legado-barra.json: ${botoes.length} botoes, ${cliques.length} cliques, tarja "${tituloTarja}"`);
