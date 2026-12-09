import type { CacheDoEditor, DadosProcessoLegado, LidoDaOrigem, UsuarioLegado } from "./tipos";

type Tag = { name: string; value: string };

// o intervalo fica em escape \u (no literal) para o bundle sair so com ASCII
const MARCAS_DE_ACENTO = /[\u0300-\u036f]/g;
const semAcentos = (t: string): string => t.normalize("NFD").replace(MARCAS_DE_ACENTO, "");

/** Observacao sem as linhas de tag (`#nome: valor`). Regra do legado: as demais linhas sao aparadas e unidas por espaco. */
export function observacaoSemTags(texto: string): string {
  if (!texto.includes("\n")) return texto.startsWith("#") ? "" : texto;
  return texto
    .split("\n")
    .filter((l) => !l.startsWith("#"))
    .map((l) => l.trim())
    .join(" ");
}

export function tagDaLinha(linha: string): Tag | null {
  const i = linha.indexOf(":");
  if (i === -1) return null;
  const name = semAcentos(linha.slice(0, i).replace("#", "")).replace(/ /g, "").toLowerCase().trim();
  return { name, value: linha.slice(i + 1).trim() };
}

/** Tags `#nome: valor` da observacao. `null` quando a observacao de uma linha so nao traz tag (regra do legado). */
export function tagsDaObservacao(texto: string): Tag[] | null {
  if (!texto.includes("\n")) {
    const t = texto.startsWith("#") ? tagDaLinha(texto) : null;
    return t ? [t] : null;
  }
  const tags: Tag[] = [];
  for (const linha of texto.split("\n")) {
    if (!linha.startsWith("#")) continue;
    const t = tagDaLinha(linha);
    if (t) tags.push(t);
  }
  return tags;
}

/** Usuarios `login - Nome` no formato do legado; sem " - ", o texto inteiro e o nome. */
export function usuariosLegados(lista: Array<{ name: string; value: string }>): UsuarioLegado[] {
  return lista.map((u) => {
    const i = u.name.indexOf(" - ");
    return i === -1
      ? { value: u.name, username: "", name: u.name.trim() }
      : { value: u.name, username: u.name.slice(0, i).trim(), name: u.name.slice(i + 3).trim() };
  });
}

const NIVEL: Record<string, string> = { publico: "0", restrito: "1", sigiloso: "2" };

export interface EntradaParaLegado {
  idProcedimento: string;
  cache: CacheDoEditor | null;
  origem: LidoDaOrigem | null;
  usuarios: Array<{ name: string; value: string }>;
  siglaDaJanela: string;
  unidadeAtual: string;
}

/** Monta o `dadosProcessoPro` antigo a partir do cache e da arvore de origem; `null` sem dados ou se o processo e sigiloso. */
export function paraLegado(e: EntradaParaLegado): DadosProcessoLegado | null {
  const meta = e.cache?.meta ?? null;
  const origem = e.origem && e.origem.idProcedimento === e.idProcedimento ? e.origem : null;
  const protocolo = e.cache?.protocolo ?? origem?.protocolo;
  if (!meta && !origem && !protocolo) return null;
  const nivel = meta?.nivel ?? origem?.nivel;
  if (nivel === "sigiloso" || origem?.nivel === "sigiloso") return null;

  const prop: DadosProcessoLegado["propProcesso"] = { hdnIdProcedimento: e.idProcedimento };
  if (protocolo) {
    prop.txtProtocoloExibir = protocolo;
    prop.hdnProtocoloFormatado = protocolo;
  }
  const tipo = meta?.tipo || origem?.tipo;
  if (tipo) prop.hdnNomeTipoProcedimento = tipo;
  if (nivel) prop.rdoNivelAcesso = NIVEL[nivel];

  if (meta) {
    if (meta.idTipo) prop.hdnIdTipoProcedimento = meta.idTipo;
    prop.txtDescricao = meta.especificacao;
    prop.selInteressadosProcedimento = meta.interessados;
    prop.selAssuntos_select = meta.assuntos;
    prop.selAssuntos = meta.assuntos;
    if (meta.autuacao) {
      prop.txtDtaGeracaoExibir = meta.autuacao;
      prop.hdnDtaGeracao = meta.autuacao;
    }

    // so ha troca quando as duas unidades sao conhecidas e diferem
    const antiga = e.cache?.unidade ?? "";
    const trocou = e.unidadeAtual !== "" && antiga !== "" && e.unidadeAtual.toLowerCase() !== antiga.toLowerCase();
    let propria = meta.observacoes;
    let outras = meta.observacoesOutras ?? [];
    if (trocou) {
      const daAtual = outras.find((o) => o.unidade.toLowerCase() === e.unidadeAtual.toLowerCase());
      propria = daAtual?.observacao ?? "";
      outras = [...outras.filter((o) => o !== daAtual), { unidade: antiga, observacao: meta.observacoes }];
    }
    outras = outras.filter((o) => o.unidade !== "");

    prop.txaObservacoes = [
      { unidade: e.siglaDaJanela, observacao: observacaoSemTags(propria) },
      ...outras.map((o) => ({ unidade: o.unidade, observacao: observacaoSemTags(o.observacao) })),
    ];
    const tagsPropria = tagsDaObservacao(propria);
    prop.txaTagsObservacoes = tagsPropria
      ? [
          { unidade: e.siglaDaJanela, tags: tagsPropria },
          ...outras.flatMap((o) => {
            const t = tagsDaObservacao(o.observacao);
            return t ? [{ unidade: o.unidade, tags: t }] : [];
          }),
        ]
      : null;
  }

  return {
    propProcesso: prop,
    listDocumentos: origem?.documentos ?? [],
    listAtribuicaoProcesso: usuariosLegados(e.usuarios),
    listAndamento: { processo: protocolo ?? "", id_procedimento: e.idProcedimento, andamento: [] },
    seiPro: {
      origem: origem !== null,
      listaParcial: origem?.listaParcial ?? false,
      ...(meta && e.cache?.em !== undefined ? { emCache: e.cache.em } : {}),
    },
  };
}
