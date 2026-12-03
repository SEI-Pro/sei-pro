import assert from 'node:assert/strict';
import { lerPedido, responder } from '../src/identificar';
import { verificarReal } from './t-real';
import {
  comFeito,
  comPrimeiro,
  type Config,
  criarDocumentoSeNovo,
  criarPeloBotao,
  type Dependencias,
  type DependenciasBotao,
  type DocumentoResumo,
  idDoProcessoNovo,
  jaFeito,
  jaTemDocumento,
  lerConfig,
  lerProcessos,
  lerTipo,
  MAX_FEITOS,
  processoNaLista,
} from '../src/termo';

let n = 0;
async function teste(nome: string, fn: () => void | Promise<void>) {
  await fn();
  console.log(`OK ${++n}: ${nome}`);
}

const BASE = 'https://sei.exemplo.gov.br/sei/controlador.php';
const CHEGADA = `${BASE}?acao=procedimento_trabalhar&acao_origem=procedimento_gerar&id_procedimento=7000001&infra_sistema=1&infra_hash=00`;

await teste('chegada de processo novo: id do endereço', () => {
  assert.equal(idDoProcessoNovo(CHEGADA), '7000001');
});
await teste('outras telas não contam', () => {
  assert.equal(idDoProcessoNovo(`${BASE}?acao=procedimento_trabalhar&id_procedimento=7000001`), null, 'processo aberto pela pesquisa');
  assert.equal(idDoProcessoNovo(`${BASE}?acao=procedimento_trabalhar&acao_origem=procedimento_visualizar&id_procedimento=7000001`), null);
  assert.equal(idDoProcessoNovo(`${BASE}?acao=procedimento_gerar&acao_origem=procedimento_gerar`), null, 'a própria tela de Iniciar Processo');
  assert.equal(idDoProcessoNovo(`${BASE}?acao=procedimento_trabalhar&acao_origem=procedimento_gerar&id_procedimento=abc`), null);
  assert.equal(idDoProcessoNovo('não é url'), null);
});
const TERMO = 'Termo de Abertura de Processo Eletrônico';
const CFG: Config = { tipoId: '289', tipoNome: TERMO, processos: [], auto: true, botao: true };

await teste('árvore com documento do tipo', () => {
  assert.equal(jaTemDocumento([{ titulo: 'Despacho 1' }, { titulo: 'Termo de Abertura de Processo Eletronico 100' }], TERMO), true, 'sem acento');
  assert.equal(jaTemDocumento([{ titulo: 'Despacho 1' }], TERMO), false);
  assert.equal(jaTemDocumento([{ titulo: 'Despacho 1' }], ''), false, 'nome vazio nunca casa');
});
await teste('configuração do painel', () => {
  const op = (o: Record<string, unknown>) => (n: string) => o[n];
  assert.equal(lerConfig(op({})), null, 'desligada por padrão');
  assert.equal(lerConfig(op({ docprocessonovo: true })), null, 'ligada sem tipo escolhido');
  assert.equal(lerConfig(op({ docprocessonovo: false, docprocessonovo_tipo: '289|Termo' })), null);
  assert.deepEqual(lerConfig(op({ docprocessonovo: true, docprocessonovo_tipo: '289|Termo de Abertura' })), {
    tipoId: '289',
    tipoNome: 'Termo de Abertura',
    processos: [],
    auto: true,
    botao: true,
  }, 'sub-chaves ausentes contam como ligadas');
  const soBotao = lerConfig(op({ docprocessonovo: true, docprocessonovo_tipo: '1|A', docprocessonovo_auto: false }));
  assert.equal(soBotao?.auto, false);
  assert.equal(soBotao?.botao, true);
  assert.equal(lerConfig(op({ docprocessonovo: true, docprocessonovo_tipo: '1|A', docprocessonovo_botao: false }))?.botao, false);
  assert.deepEqual(
    lerConfig(op({ docprocessonovo: true, docprocessonovo_tipo: '12|Ofício', docprocessonovo_processos: '["Licitação","Contrato"]' }))?.processos,
    ['Licitação', 'Contrato'],
  );
  const ilegivel = lerConfig(op({ docprocessonovo: true, docprocessonovo_tipo: '12|Ofício', docprocessonovo_processos: '{x' }));
  assert.equal(ilegivel?.auto, false, 'lista ilegível: não cria em todos');
  assert.equal(ilegivel?.botao, true, 'mas o botão continua');
  assert.equal(lerTipo('abc|Ofício'), null);
  assert.equal(lerTipo('12|'), null);
  assert.deepEqual(lerTipo('12|Nome|com barra'), { id: '12', nome: 'Nome|com barra' });
  assert.deepEqual(lerProcessos(''), []);
  assert.deepEqual(lerProcessos('[1,"A"," "]'), ['A']);
});
await teste('filtro por tipo de processo', () => {
  assert.equal(processoNaLista(CFG, 'Qualquer'), true, 'vazio = todos');
  const so = { ...CFG, processos: ['Licitação: Pregão Eletrônico'] };
  assert.equal(processoNaLista(so, 'licitacao:  pregao eletronico'), true);
  assert.equal(processoNaLista(so, 'Licitação: Dispensa'), false);
});
await teste('lista de feitos: sem repetir e com teto', () => {
  assert.deepEqual(comFeito(['1', '2'], '1'), ['2', '1']);
  assert.deepEqual(comFeito('lixo', '3'), ['3']);
  const cheia = Array.from({ length: MAX_FEITOS }, (_, i) => String(i));
  const nova = comFeito(cheia, 'x');
  assert.equal(nova.length, MAX_FEITOS);
  assert.equal(nova.at(-1), 'x');
  assert.equal(nova[0], '1');
  assert.equal(jaFeito(['7000001'], '7000001'), true);
  assert.equal(jaFeito(undefined, '7000001'), false);
});

function deps(
  o: Partial<Dependencias> & { lista?: unknown; documentos?: Array<{ titulo: string }>; nivel?: string; nome?: string; tipoProcesso?: string } = {},
) {
  const log: string[] = [];
  let lista: unknown = o.lista;
  const d: Dependencias = {
    arvore:
      o.arvore ??
      (async () => ({
        protocolo: '00.00.00000001/2026.00',
        tipo: o.tipoProcesso ?? 'Administração: Geral',
        nivel: o.nivel ?? 'publico',
        documentos: o.documentos ?? [],
      })),
    nomeDoTipo: o.nomeDoTipo ?? (async () => o.nome ?? TERMO),
    criar:
      o.criar ??
      (async (p, tipo) => {
        log.push(`criar ${p} ${tipo}`);
        return { id: '500', numero: '1000123' };
      }),
    feitos: {
      ler: async () => lista,
      gravar: async (l) => {
        log.push(`gravar ${l.join(',')}`);
        lista = l;
      },
    },
    recarregarArvore: () => log.push('recarregar'),
    avisar: (tipo, texto) => log.push(`${tipo}: ${texto}`),
  };
  return { d, log, lista: () => lista };
}

await teste('cria o documento no processo novo, recarrega a árvore e avisa', async () => {
  const t = deps();
  assert.equal(await criarDocumentoSeNovo(CHEGADA, CFG, t.d), 'criado');
  assert.deepEqual(t.log.slice(0, 3), ['gravar 7000001', 'criar 00.00.00000001/2026.00 289', 'recarregar']);
  assert.match(t.log[3], /^ok: Termo de Abertura de Processo Eletrônico 1000123 criado no processo 00\.00\.00000001\/2026\.00\.$/);
});
await teste('F5 na mesma chegada: não cria de novo', async () => {
  const t = deps();
  await criarDocumentoSeNovo(CHEGADA, CFG, t.d);
  const t2 = deps({ lista: t.lista() });
  assert.equal(await criarDocumentoSeNovo(CHEGADA, CFG, t2.d), 'ja-feito');
  assert.ok(!t2.log.some((l) => l.startsWith('criar')));
});
await teste('fora da chegada: nada acontece (nem marca)', async () => {
  const t = deps();
  assert.equal(await criarDocumentoSeNovo(`${BASE}?acao=procedimento_trabalhar&id_procedimento=7000001`, CFG, t.d), 'fora');
  assert.deepEqual(t.log, []);
});
await teste('desligada ou sem tipo: nada acontece (nem marca)', async () => {
  const t = deps();
  assert.equal(await criarDocumentoSeNovo(CHEGADA, null, t.d), 'desligada');
  assert.equal(await criarDocumentoSeNovo(CHEGADA, { ...CFG, auto: false }, t.d), 'desligada', 'só o botão ligado');
  assert.deepEqual(t.log, []);
});
await teste('processo de tipo fora da lista: não cria', async () => {
  const t = deps({ tipoProcesso: 'Licitação: Dispensa' });
  assert.equal(await criarDocumentoSeNovo(CHEGADA, { ...CFG, processos: ['Licitação: Pregão'] }, t.d), 'outro-processo');
  assert.ok(!t.log.some((l) => l.startsWith('criar') || l.startsWith('erro')));
  const t2 = deps({ tipoProcesso: 'Licitação: Pregão' });
  assert.equal(await criarDocumentoSeNovo(CHEGADA, { ...CFG, processos: ['Licitação: Pregão'] }, t2.d), 'criado');
});
await teste('outro tipo de documento escolhido', async () => {
  const t = deps({ nome: 'Despacho' });
  assert.equal(await criarDocumentoSeNovo(CHEGADA, { ...CFG, tipoId: '12', tipoNome: 'Despacho' }, t.d), 'criado');
  assert.ok(t.log.includes('criar 00.00.00000001/2026.00 12'));
  assert.match(t.log.at(-1) ?? '', /^ok: Despacho 1000123 criado/);
});
await teste('árvore já tem termo: não cria', async () => {
  const t = deps({ documentos: [{ titulo: 'Termo de Abertura de Processo Eletrônico 99' }] });
  assert.equal(await criarDocumentoSeNovo(CHEGADA, CFG, t.d), 'ja-tinha');
  assert.ok(!t.log.some((l) => l.startsWith('criar')));
});
await teste('id escolhido com outro nome (outro SEI): não cria, sem aviso', async () => {
  const t = deps({ nome: 'Ofício' });
  assert.equal(await criarDocumentoSeNovo(CHEGADA, CFG, t.d), 'tipo-diferente');
  assert.ok(!t.log.some((l) => l.startsWith('criar') || l.startsWith('erro')));
});
await teste('unidade sem o tipo: não cria, sem aviso', async () => {
  const t = deps({
    nomeDoTipo: async () => {
      throw new Error('O tipo (id 289) não está disponível nesta unidade.');
    },
  });
  assert.equal(await criarDocumentoSeNovo(CHEGADA, CFG, t.d), 'sem-tipo');
  assert.ok(!t.log.some((l) => l.startsWith('criar') || l.startsWith('erro')));
});
await teste('processo sigiloso: avisa e não cria', async () => {
  const t = deps({ nivel: 'sigiloso' });
  assert.equal(await criarDocumentoSeNovo(CHEGADA, CFG, t.d), 'sigiloso');
  assert.ok(t.log.some((l) => /^erro: Processo sigiloso/.test(l)));
  assert.ok(!t.log.some((l) => l.startsWith('criar')));
});
await teste('erro do SEI ao criar: avisa com o motivo, sem tentar de novo', async () => {
  const t = deps({
    criar: async () => {
      throw new Error('O SEI recusou o cadastro.');
    },
  });
  assert.equal(await criarDocumentoSeNovo(CHEGADA, CFG, t.d), 'erro');
  const erro = t.log.find((l) => l.startsWith('erro'));
  assert.match(erro ?? '', /"Termo de Abertura de Processo Eletrônico" não foi criado no processo 00\.00\.00000001\/2026\.00: O SEI recusou o cadastro\. Inclua-o/);
  assert.ok(!t.log.includes('recarregar'));
  const t2 = deps({ lista: t.lista() });
  assert.equal(await criarDocumentoSeNovo(CHEGADA, CFG, t2.d), 'ja-feito', 'marcado: não repete sozinho');
});

// ---------------------------------------------------------------- botão na barra do processo

await teste('lista da tela de ordenar: o alvo vai para o topo', () => {
  const itens = [
    { id: '1', texto: 'Despacho (0000001)' },
    { id: '2', texto: '99906.713-630.000020/2025-58 (anexado)' },
    { id: '3', texto: 'Termo de Abertura (0000003)' },
  ];
  assert.deepEqual(comPrimeiro(itens, { id: '3' })?.map((i) => i.id), ['3', '1', '2']);
  assert.deepEqual(comPrimeiro(itens, { id: '', numero: '0000003' })?.map((i) => i.id), ['3', '1', '2'], 'pelo nº SEI');
  assert.deepEqual(comPrimeiro(itens, { id: '1' })?.map((i) => i.id), ['1', '2', '3'], 'já em primeiro');
  assert.equal(comPrimeiro(itens, { id: '9', numero: '9999999' }), null);
});

function depsBotao(
  o: { documentos?: DocumentoResumo[]; nivel?: string; nome?: string; confirma?: boolean; ordenar?: DependenciasBotao['porEmPrimeiro']; criado?: { id: string; numero: string } } = {},
) {
  const log: string[] = [];
  const d: DependenciasBotao = {
    arvore: async () => ({ protocolo: 'P1', tipo: 'Geral', nivel: o.nivel ?? 'publico', documentos: o.documentos ?? [] }),
    nomeDoTipo: async () => o.nome ?? TERMO,
    criar: async (p, tipo) => {
      log.push(`criar ${p} ${tipo}`);
      return o.criado ?? { id: '500', numero: '1000123' };
    },
    porEmPrimeiro:
      o.ordenar ??
      (async (p, alvo) => {
        log.push(`primeiro ${p} ${alvo.id}/${alvo.numero ?? ''}`);
      }),
    confirmar: (texto) => {
      log.push(`confirmar ${texto}`);
      return o.confirma ?? true;
    },
    recarregarArvore: () => log.push('recarregar'),
    avisar: (tipo, texto) => log.push(`${tipo}: ${texto}`),
  };
  return { d, log };
}

await teste('botão: cria, põe em primeiro, recarrega e avisa', async () => {
  const t = depsBotao({ documentos: [{ titulo: 'Despacho 1', id: '10', numero: '1' }] });
  assert.equal(await criarPeloBotao(CFG, t.d), 'criado');
  assert.ok(t.log[0].startsWith('confirmar Criar "Termo de Abertura de Processo Eletrônico" no processo P1'));
  assert.deepEqual(t.log.slice(1, 4), ['criar P1 289', 'primeiro P1 500/1000123', 'recarregar']);
  assert.match(t.log[4], /^ok: Termo de Abertura de Processo Eletrônico 1000123 criado e posto em primeiro no processo P1\.$/);
});
await teste('botão: cancelar na confirmação não cria', async () => {
  const t = depsBotao({ confirma: false });
  assert.equal(await criarPeloBotao(CFG, t.d), 'cancelado');
  assert.ok(!t.log.some((l) => l.startsWith('criar')));
});
await teste('botão: documento do tipo já existe fora do topo: oferece mover, sem criar outro', async () => {
  const t = depsBotao({ documentos: [{ titulo: 'Despacho 1', id: '10' }, { titulo: 'Termo de Abertura de Processo Eletrônico 7', id: '11', numero: '7' }] });
  assert.equal(await criarPeloBotao(CFG, t.d), 'movido');
  assert.ok(t.log.includes('primeiro P1 11/7'));
  assert.ok(!t.log.some((l) => l.startsWith('criar')));
  const t2 = depsBotao({ confirma: false, documentos: [{ titulo: 'Despacho 1' }, { titulo: 'Termo de Abertura de Processo Eletrônico 7', id: '11' }] });
  assert.equal(await criarPeloBotao(CFG, t2.d), 'cancelado');
  assert.ok(!t2.log.some((l) => l.startsWith('primeiro')));
});
await teste('botão: documento do tipo já é o primeiro: só avisa', async () => {
  const t = depsBotao({ documentos: [{ titulo: 'Termo de Abertura de Processo Eletrônico 7', id: '11' }, { titulo: 'Despacho 1' }] });
  assert.equal(await criarPeloBotao(CFG, t.d), 'ja-primeiro');
  assert.ok(!t.log.some((l) => l.startsWith('criar') || l.startsWith('confirmar') || l.startsWith('primeiro')));
});
await teste('botão: criado mas a ordem falhou: avisa que existe e como ordenar', async () => {
  const t = depsBotao({
    ordenar: async () => {
      throw new Error('o SEI não confirmou a nova ordem da árvore.');
    },
  });
  assert.equal(await criarPeloBotao(CFG, t.d), 'criado-fora-de-ordem');
  const erro = t.log.find((l) => l.startsWith('erro')) ?? '';
  assert.match(erro, /1000123 foi criado no processo P1, mas não foi posto em primeiro: o SEI não confirmou/);
  assert.match(erro, /Ordenar Árvore do Processo/);
  assert.ok(t.log.includes('recarregar'), 'a árvore mostra o documento criado');
});
await teste('botão: sem configuração, sigiloso, tipo de outro SEI, unidade sem o tipo', async () => {
  const semCfg = depsBotao();
  assert.equal(await criarPeloBotao(null, semCfg.d), 'sem-config');
  assert.match(semCfg.log[0], /^erro: Escolha o tipo de documento nas Configurações/);
  const sig = depsBotao({ nivel: 'sigiloso' });
  assert.equal(await criarPeloBotao(CFG, sig.d), 'sigiloso');
  const outro = depsBotao({ nome: 'Ofício' });
  assert.equal(await criarPeloBotao(CFG, outro.d), 'tipo-diferente');
  const semTipo = depsBotao();
  semTipo.d.nomeDoTipo = async () => {
    throw new Error('indisponível');
  };
  assert.equal(await criarPeloBotao(CFG, semTipo.d), 'sem-tipo');
  for (const t of [sig, outro, semTipo]) assert.ok(!t.log.some((l) => l.startsWith('criar')));
});
await teste('botão: o SEI não devolveu id nem número: avisa sem tentar ordenar', async () => {
  const t = depsBotao({ criado: { id: '', numero: '' } });
  assert.equal(await criarPeloBotao(CFG, t.d), 'criado-fora-de-ordem');
  assert.ok(!t.log.some((l) => l.startsWith('primeiro')));
});

await verificarReal(teste);

// ---------------------------------------------------------------- "Identificar tipo" do painel

await teste('identificar: pedido do painel', () => {
  assert.deepEqual(lerPedido({ sproIdentificarTipo: { alvo: 'documento', numero: ' 0001234 ' } }), { alvo: 'documento', numero: '0001234' });
  assert.equal(lerPedido({ sproIdentificarTipo: { alvo: 'outro', numero: '1' } }), null);
  assert.equal(lerPedido({ sproIdentificarTipo: { alvo: 'processo', numero: '  ' } }), null);
  assert.equal(lerPedido({ qualquer: 1 }), null);
  assert.equal(lerPedido(null), null);
});
await teste('identificar: documento e processo', async () => {
  const d = {
    tipoDoDocumento: async () => ({ id: '289', nome: TERMO }),
    processo: async (n: string) => ({ protocolo: n === '0001234' ? '00.00.00000001/2026.00' : '00.00.00000099/2026.11', tipo: 'Licitação: Pregão' }),
  };
  assert.deepEqual(await responder({ alvo: 'documento', numero: '0001234' }, d), { sproIdentificarTipo: true, ok: true, nome: TERMO, id: '289' });
  assert.deepEqual(await responder({ alvo: 'processo', numero: '00.00.00000099/2026-11' }, d), { sproIdentificarTipo: true, ok: true, nome: 'Licitação: Pregão' });
  const doc = await responder({ alvo: 'processo', numero: '0001234' }, d);
  assert.equal(doc.ok, false);
  assert.match(doc.ok ? '' : doc.erro, /0001234 é um documento \(do processo 00\.00\.00000001\/2026\.00\)\. Informe o número de um processo\./);
  const falha = await responder({ alvo: 'documento', numero: '9' }, { ...d, tipoDoDocumento: async () => { throw new Error('Nada encontrado no SEI para "9".'); } });
  assert.deepEqual(falha, { sproIdentificarTipo: true, ok: false, erro: 'Nada encontrado no SEI para "9".' });
});

console.log(`${n} verificações ok`);
