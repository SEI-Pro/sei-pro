import { configTelas, consultasBloqueadas } from "../src/modelo/opcoes";
import { checar, secao } from "./util";

const perfil = (geral: Array<{ name: string; value: unknown }>) => JSON.stringify([{ configGeral: geral }]);

export function verificarModelo(): void {
  secao("opcoes legadas");
  const p = configTelas(undefined, "sei.exemplo.gov.br");
  checar("padrao: ordenar tabelas, cores, menu e historico ligados", p.ordenarTabelas && p.coresMarcadores && p.ordenarMenu && p.menuHistorico);
  checar("padrao: rolagem, paginacao, caixas e troca de unidade desligadas", !p.rolagemInfinita && !p.removerPaginacao && !p.caixasInteligentes && !p.trocaUnidade);
  checar("padrao: novo processo ligado, nivel publico, unidade interessada", p.novoProcesso.ligado && p.novoProcesso.publico && p.novoProcesso.unidadeInteressada);
  checar("padrao: consultas liberadas fora dos hosts de fabrica", !p.consultasBloqueadas);
  const l = configTelas(perfil([{ name: "rolageminfinita", value: true }, { name: "ordernartabela", value: false }]), "x.gov.br");
  checar("rolagem ligada e ordenar desligado", l.rolagemInfinita && !l.ordenarTabelas);
  const s = configTelas(perfil([{ name: "newdocsigilo", value: "13|1" }, { name: "newdocobs", value: " nota " }]), "x.gov.br");
  checar("sigilo hipotese|nivel e observacao aparada", s.novoProcesso.sigilo?.hipotese === "13" && s.novoProcesso.sigilo?.nivel === "1" && s.novoProcesso.observacoes === "nota");
  checar("sigilo sem barra vira nulo", configTelas(perfil([{ name: "newdocsigilo", value: "13" }]), "x").novoProcesso.sigilo === null);

  secao("consultas bloqueadas (checkHostLimit)");
  checar("disablequery marcada bloqueia em qualquer host", consultasBloqueadas(perfil([{ name: "disablequery", value: true }]), "sei.exemplo.gov.br"));
  checar("host de fabrica (SP) bloqueia sem configuracao", consultasBloqueadas(undefined, "sei.sp.gov.br"));
  checar("host de fabrica com a opcao gravada desligada libera", !consultasBloqueadas(perfil([{ name: "disablequery", value: false }]), "sei.sp.gov.br"));
  checar("host comum sem a opcao libera", !consultasBloqueadas(undefined, "sei.antaq.gov.br"));
}
