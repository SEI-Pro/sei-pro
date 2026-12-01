import assert from "node:assert/strict";
import { compararBase, RETENCAO_MS } from "@aviso/modelo/base";
import { podeRecarregarAgora } from "@aviso/modelo/janela";
import { montarNotificacao } from "@aviso/modelo/mensagem";
import type { ProcessoNaCaixa } from "@nucleo/dominio/caixa";

const cfg = { ligado: true, intervaloMin: 30, inicio: 8, fim: 18 } as const;
const seg = (h: number, m = 0) => new Date(2026, 10, 30, h, m); // 30/11/2026 é segunda
assert.equal(podeRecarregarAgora(cfg, seg(10), undefined), true);
assert.equal(podeRecarregarAgora({ ...cfg, ligado: false }, seg(10), undefined), false);
assert.equal(podeRecarregarAgora(cfg, seg(7, 59), undefined), false);
assert.equal(podeRecarregarAgora(cfg, seg(18), undefined), false, "18:00 já é fora da faixa 8–18");
assert.equal(podeRecarregarAgora(cfg, new Date(2026, 10, 28, 10), undefined), false, "sábado");
assert.equal(podeRecarregarAgora(cfg, seg(10), seg(9, 31).getTime()), false, "29 min < 30");
assert.equal(podeRecarregarAgora(cfg, seg(10), seg(9, 30).getTime()), true);

const t0 = 1_000_000_000_000;
assert.deepEqual(compararBase(undefined, ["1", "2"], false, t0).novos, [], "primeira leitura só grava a base");
const b1 = compararBase(undefined, ["1", "2"], false, t0).base;
assert.deepEqual(compararBase(b1, ["1", "2", "3"], false, t0 + 1).novos, ["3"]);
// Paginada: "2" fora da tela continua na base e não volta como novo
const b2 = compararBase(b1, ["1"], false, t0 + 1).base;
assert.ok("2" in b2.ids);
assert.deepEqual(compararBase(b2, ["1", "2"], false, t0 + 2).novos, []);
// Inteira: ausente sai da base; voltar a ser atribuído é novo de novo
const b3 = compararBase(b1, ["1"], true, t0 + 1).base;
assert.ok(!("2" in b3.ids));
assert.deepEqual(compararBase(b3, ["1", "2"], true, t0 + 2).novos, ["2"]);
// Retenção: parcial, sem aparecer há mais de 14 dias, sai
assert.ok(!("2" in compararBase(b1, ["1"], false, t0 + RETENCAO_MS + 1).base.ids));

const p = (protocolo: string, tipo: string, sigiloso = false) => ({ protocolo, tipo, sigiloso }) as unknown as ProcessoNaCaixa;
assert.deepEqual(montarNotificacao([p("50300.000123/2026-11", "Fiscalização")]), {
  titulo: "Processo atribuído a você",
  mensagem: "50300.000123/2026-11 – Fiscalização",
});
assert.deepEqual(montarNotificacao([p("50300.000124/2026-11", "Sigiloso X", true)]).mensagem, "50300.000124/2026-11");
assert.deepEqual(montarNotificacao([p("A", "t"), p("B", "t"), p("C", "t"), p("D", "t"), p("E", "t")]), {
  titulo: "5 processos atribuídos a você",
  mensagem: "A, B, C e mais 2",
});
assert.equal(montarNotificacao([p("A", "t"), p("B", "t")]).mensagem, "A, B");
