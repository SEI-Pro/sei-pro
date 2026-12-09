import type { MetadadosProcesso } from "@nucleo/dominio/processo";
import { observacaoSemTags, paraLegado, tagsDaObservacao, usuariosLegados } from "../../src/dados/converter";
import type { CacheDoEditor, LidoDaOrigem } from "../../src/dados/tipos";
import { igual, secao } from "../util";

const meta = (extra: Partial<MetadadosProcesso> = {}): MetadadosProcesso => ({
  tipo: "Fiscalização",
  idTipo: "77",
  especificacao: "Espec",
  assuntos: ["A1"],
  interessados: ["Int 1"],
  observacoes: "Obs própria\n#prazo: 10",
  observacoesOutras: [{ unidade: "GAB", observacao: "#fase: 2" }],
  editavel: true,
  nivel: "restrito",
  autuacao: "01/02/2026",
  ...extra,
});
const origem = (extra: Partial<LidoDaOrigem> = {}): LidoDaOrigem => ({
  idProcedimento: "99",
  protocolo: "P-1",
  tipo: "Tipo da árvore",
  nivel: "publico",
  documentos: [{ id_protocolo: "5", nr_sei: "0000005", documento: "Despacho" }],
  listaParcial: false,
  ...extra,
});
const cache = (m: MetadadosProcesso | null = meta(), extra: Partial<CacheDoEditor> = {}): CacheDoEditor => ({
  meta: m,
  protocolo: "P-1",
  unidade: "SEAD",
  ...extra,
});
const base = { idProcedimento: "99", usuarios: [], siglaDaJanela: "", unidadeAtual: "SEAD" };

export function verificarConversor(): void {
  secao("dados: conversor para o formato antigo");
  igual("observacaoSemTags: linha unica", observacaoSemTags("abc"), "abc");
  igual("observacaoSemTags: linha unica com #", observacaoSemTags("#x: 1"), "");
  igual("observacaoSemTags: varias linhas", observacaoSemTags("#prazo: 10\nTexto A\n  Texto B "), "Texto A Texto B");
  igual("tags: varias linhas", tagsDaObservacao("#Data Limite: 10/12\ntexto\n#sem dois pontos"), [{ name: "datalimite", value: "10/12" }]);
  igual("tags: linha unica com tag", tagsDaObservacao("#Órgão: ANTAQ"), [{ name: "orgao", value: "ANTAQ" }]);
  igual("tags: linha unica sem tag", tagsDaObservacao("abc"), null);
  igual("tags: varias linhas sem tag", tagsDaObservacao("a\nb"), []);
  igual("tags: valor com dois pontos", tagsDaObservacao("#link: http://x.y/z"), [{ name: "link", value: "http://x.y/z" }]);
  igual(
    "usuariosLegados",
    usuariosLegados([
      { name: "joao - João Silva", value: "101" },
      { name: "maria", value: "102" },
    ]),
    [
      { value: "joao - João Silva", username: "joao", name: "João Silva" },
      { value: "maria", username: "", name: "maria" },
    ],
  );

  const completo = paraLegado({ ...base, cache: cache(), origem: origem({ idProcedimento: "99" }) });
  igual("paraLegado completo", completo, {
    propProcesso: {
      hdnIdProcedimento: "99",
      txtProtocoloExibir: "P-1",
      hdnProtocoloFormatado: "P-1",
      hdnNomeTipoProcedimento: "Fiscalização",
      rdoNivelAcesso: "1",
      hdnIdTipoProcedimento: "77",
      txtDescricao: "Espec",
      selInteressadosProcedimento: ["Int 1"],
      selAssuntos_select: ["A1"],
      selAssuntos: ["A1"],
      txtDtaGeracaoExibir: "01/02/2026",
      hdnDtaGeracao: "01/02/2026",
      txaObservacoes: [
        { unidade: "", observacao: "Obs própria" },
        { unidade: "GAB", observacao: "" },
      ],
      txaTagsObservacoes: [
        { unidade: "", tags: [{ name: "prazo", value: "10" }] },
        { unidade: "GAB", tags: [{ name: "fase", value: "2" }] },
      ],
    },
    listDocumentos: [{ id_protocolo: "5", nr_sei: "0000005", documento: "Despacho" }],
    listAtribuicaoProcesso: [],
    listAndamento: { processo: "P-1", id_procedimento: "99", andamento: [] },
    seiPro: { origem: true, listaParcial: false },
  });

  igual(
    "propria sem tags anula a lista (paridade)",
    paraLegado({ ...base, cache: cache(meta({ observacoes: "abc" })), origem: null })?.propProcesso.txaTagsObservacoes,
    null,
  );

  const troca = paraLegado({
    ...base,
    unidadeAtual: "GAB",
    cache: cache(meta({ observacoes: "Da SEAD", observacoesOutras: [{ unidade: "GAB", observacao: "Da GAB" }] })),
    origem: null,
  });
  igual("troca de unidade", troca?.propProcesso.txaObservacoes, [
    { unidade: "", observacao: "Da GAB" },
    { unidade: "SEAD", observacao: "Da SEAD" },
  ]);
  const semUnidade = (c: Partial<CacheDoEditor>, unidadeAtual: string) =>
    paraLegado({ ...base, unidadeAtual, cache: { ...cache(), ...c }, origem: null })?.propProcesso.txaObservacoes?.[0]?.observacao;
  igual("sem troca: unidadeAtual vazia", semUnidade({}, ""), "Obs própria");
  igual("sem troca: cache sem unidade", semUnidade({ unidade: undefined }, "GAB"), "Obs própria");
  igual("sem troca: caixa diferente", semUnidade({}, "sead"), "Obs própria");

  const soOrigem = paraLegado({ ...base, cache: null, origem: origem() });
  igual("so origem (sem cache)", soOrigem?.propProcesso, {
    hdnIdProcedimento: "99",
    txtProtocoloExibir: "P-1",
    hdnProtocoloFormatado: "P-1",
    hdnNomeTipoProcedimento: "Tipo da árvore",
    rdoNivelAcesso: "0",
  });
  igual("so origem: seiPro.origem", soOrigem?.seiPro.origem, true);

  const soCache = paraLegado({ ...base, cache: cache(), origem: null });
  igual(
    "so cache: documentos e seiPro",
    [soCache?.listDocumentos, soCache?.seiPro, soCache?.propProcesso.txtProtocoloExibir],
    [[], { origem: false, listaParcial: false }, "P-1"],
  );
  igual("sem cache e sem origem", paraLegado({ ...base, cache: null, origem: null }), null);
  igual("origem sigilosa", paraLegado({ ...base, cache: cache(), origem: origem({ nivel: "sigiloso" }) }), null);
  igual("origem de outro processo e ignorada", paraLegado({ ...base, cache: cache(), origem: origem({ idProcedimento: "1" }) }), soCache);
}
