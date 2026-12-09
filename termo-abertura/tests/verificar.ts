import assert from 'node:assert/strict';
import { lerPedido, remetenteDoPainel, responder, SEM_BASE } from '../src/identificar';
import { verificarReal } from './t-real';
import {
  type ArvoreResumo,
  chaveFeito,
  comFeito,
  comPrimeiro,
  type Config,
  conferirTipos,
  criarNoProcessoNovo,
  criarPeloBotao,
  criarTrava,
  type Dependencias,
  type DependenciasBotao,
  type DependenciasOferta,
  type DocumentoResumo,
  doTipo,
  ErroTermo,
  idDoProcessoNovo,
  jaFeito,
  jaTemDocumento,
  lerConfig,
  lerProcessos,
  lerTipo,
  MAX_FEITOS,
  type NaTela,
  OCUPADA,
  oferecerNoProcessoNovo,
  processoNaLista,
} from '../src/termo';

let n = 0;
async function teste(nome: string, fn: () => void | Promise<void>) {
  await fn();
  console.log(`OK ${++n}: ${nome}`);
}

const BASE = 'https://sei.exemplo.gov.br/sei/controlador.php';
const HOST = 'sei.exemplo.gov.br';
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
await teste('nome do tipo no título: depois do nome, só fim, número ou "("', () => {
  assert.equal(doTipo('Ofício 12/2026/SEI-X', 'Ofício'), true, 'espaço + número');
  assert.equal(doTipo('Ofício', 'Ofício'), true, 'fim');
  assert.equal(doTipo('Ofício12', 'Ofício'), true, 'número colado');
  assert.equal(doTipo('Ofício (0001234)', 'Ofício'), true, 'parêntese');
  assert.equal(doTipo('Ofício Circular 12 (0001234)', 'Ofício'), false, 'Ofício Circular não é Ofício');
  assert.equal(doTipo('Ofício Circular 12', 'Ofício Circular'), true);
  assert.equal(doTipo('Oficios 3', 'Ofício'), false);
  assert.equal(doTipo('Termo de Abertura de Processo Eletrônico', TERMO), true, 'tipo sem número');
});
await teste('nome do tipo no título: SEI 3 põe a sigla da unidade antes do nº SEI ("Termo de Abertura TESTE 0000025")', () => {
  assert.equal(doTipo('Termo de Abertura TESTE 0000025', 'Termo de Abertura'), true, 'sigla simples');
  assert.equal(doTipo('Termo de Abertura JIPA-DPLAD 0012345', 'Termo de Abertura'), true, 'sigla com hífen');
  assert.equal(doTipo('Despacho SFC/ANTAQ 1234567', 'Despacho'), true, 'sigla com barra');
  assert.equal(doTipo('Ofício Circular 0000025', 'Ofício'), false, 'palavra comum não é sigla');
  assert.equal(doTipo('Ofício CIRCULAR', 'Ofício'), false, 'sem o nº SEI no fim, nada muda');
  assert.equal(jaTemDocumento([{ titulo: 'Despacho TESTE 0000014' }, { titulo: 'Termo de Abertura TESTE 0000025' }], 'Termo de Abertura'), true);
});
await teste('nome do tipo no título: com a lista da unidade, vale o tipo mais longo', () => {
  const tipos = ['Ofício', 'Ofício 2ª Via', 'Despacho'];
  assert.equal(doTipo('Ofício 2ª Via 3', 'Ofício'), true, 'sem a lista, só a regra do número');
  assert.equal(doTipo('Ofício 2ª Via 3', 'Ofício', tipos), false, 'com a lista, é do tipo mais longo');
  assert.equal(doTipo('Ofício 2ª Via 3', 'Ofício 2ª Via', tipos), true);
  assert.equal(doTipo('Ofício 12', 'Ofício', tipos), true);
});
await teste('configuração do painel', () => {
  const op = (o: Record<string, unknown>) => (n: string) => o[n];
  assert.equal(lerConfig(op({})), null, 'desligada por padrão');
  assert.equal(lerConfig(op({ docprocessonovo: true })), null, 'ligada sem tipo escolhido');
  assert.equal(lerConfig(op({ docprocessonovo: false, docprocessonovo_tipo: '289|Termo' })), null);
  assert.deepEqual(
    lerConfig(op({ docprocessonovo: true, docprocessonovo_tipo: '289|Termo de Abertura' })),
    {
      tipoId: '289',
      tipoNome: 'Termo de Abertura',
      processos: [],
      auto: true,
      botao: true,
    },
    'sub-chaves ausentes contam como ligadas',
  );
  const soBotao = lerConfig(op({ docprocessonovo: true, docprocessonovo_tipo: '1|A', docprocessonovo_auto: false }));
  assert.equal(soBotao?.auto, false);
  assert.equal(soBotao?.botao, true);
  assert.equal(lerConfig(op({ docprocessonovo: true, docprocessonovo_tipo: '1|A', docprocessonovo_botao: false }))?.botao, false);
  assert.deepEqual(
    lerConfig(op({ docprocessonovo: true, docprocessonovo_tipo: '12|Ofício', docprocessonovo_processos: '["Licitação","Contrato"]' }))?.processos,
    ['Licitação', 'Contrato'],
  );
  const ilegivel = lerConfig(op({ docprocessonovo: true, docprocessonovo_tipo: '12|Ofício', docprocessonovo_processos: '{x' }));
  assert.equal(ilegivel?.auto, false, 'lista ilegível: não oferece em todos');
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
await teste('lista de feitos: chave com o SEI, sem repetir e com teto', () => {
  assert.equal(chaveFeito(HOST, '7000001'), 'sei.exemplo.gov.br:7000001');
  assert.deepEqual(comFeito(['a:1', 'a:2'], 'a:1'), ['a:2', 'a:1']);
  assert.deepEqual(comFeito('lixo', 'a:3'), ['a:3']);
  const cheia = Array.from({ length: MAX_FEITOS }, (_, i) => `a:${i}`);
  const nova = comFeito(cheia, 'x');
  assert.equal(nova.length, MAX_FEITOS);
  assert.equal(nova.at(-1), 'x');
  assert.equal(nova[0], 'a:1');
  assert.equal(jaFeito([chaveFeito(HOST, '7000001')], chaveFeito(HOST, '7000001')), true);
  assert.equal(jaFeito([chaveFeito('outro.sei.gov.br', '7000001')], chaveFeito(HOST, '7000001')), false, 'mesmo id em outro SEI');
  assert.equal(jaFeito(undefined, 'x'), false);
});
await teste('tipo conferido na própria tela de tipos', () => {
  const tipos = [
    { id: '12', nome: 'Despacho' },
    { id: '289', nome: 'Termo de Abertura de Processo Eletronico' },
  ];
  assert.equal(conferirTipos(CFG, tipos), 'Termo de Abertura de Processo Eletronico');
  assert.throws(() => conferirTipos({ ...CFG, tipoId: '1' }, tipos), (e) => e instanceof ErroTermo && e.motivo === 'sem-tipo');
  assert.throws(() => conferirTipos({ ...CFG, tipoId: '12' }, tipos), (e) => e instanceof ErroTermo && e.motivo === 'tipo-diferente' && /"Despacho"/.test(e.message));
});
await teste('trava única: a segunda criação na mesma página espera a primeira', async () => {
  const trava = criarTrava();
  let soltar = () => {};
  const primeira = trava.executar(() => new Promise<string>((ok) => (soltar = () => ok('feito'))));
  assert.equal(trava.ocupada, true);
  assert.equal(await trava.executar(async () => 'outra'), OCUPADA);
  soltar();
  assert.equal(await primeira, 'feito');
  assert.equal(await trava.executar(async () => 'depois'), 'depois');
});

// ---------------------------------------------------------------- dependências falsas

const PROTOCOLO = '00.00.00000001/2026.00';
type Arv = ArvoreResumo;

function arvore(o: { id?: string; tipo?: string; nivel?: string; documentos?: DocumentoResumo[] } = {}): Arv {
  return { idProcedimento: o.id ?? '7000001', protocolo: PROTOCOLO, tipo: o.tipo ?? 'Administração: Geral', nivel: o.nivel ?? 'publico', documentos: o.documentos ?? [] };
}

const NOVO = { titulo: TERMO, id: '500', numero: '1000123' };

interface Falsas {
  /** Árvore da tela (DOM). `null` = não carregou. */
  tela?: NaTela<Arv> | null;
  /** Árvores devolvidas por `arvore()`, em ordem (a última se repete). */
  arvores?: Arv[];
  /** Árvore depois de recarregar. */
  recarregada?: NaTela<Arv> | null;
  criar?: Dependencias['criar'];
  tipos?: string[];
}

function base(o: Falsas, log: string[]): Dependencias {
  const arvores = o.arvores ?? [o.tela ?? arvore()];
  let i = 0;
  return {
    arvoreNaTela: () => {
      log.push('tela');
      return o.tela === undefined ? { ...arvore(), completa: true } : o.tela;
    },
    arvore: async () => {
      log.push('arvore');
      return arvores[Math.min(i++, arvores.length - 1)];
    },
    tiposConhecidos: async () => o.tipos ?? [],
    criar:
      o.criar ??
      (async (cfg, arv) => {
        log.push(`criar ${arv.protocolo} ${cfg.tipoId}`);
        return { id: '500', nome: cfg.tipoNome };
      }),
    recarregarArvore: async () => {
      log.push('recarregar');
      return o.recarregada === undefined ? { ...arvore({ documentos: [NOVO] }), completa: true } : o.recarregada;
    },
    avisar: (tipo, texto, acoes) => log.push(`${tipo}: ${texto}${acoes?.length ? ` [${acoes.map((a) => a.rotulo).join('|')}]` : ''}`),
  };
}

function oferta(o: Falsas & { lista?: unknown; esperada?: NaTela<Arv> | null } = {}) {
  const log: string[] = [];
  let lista: unknown = o.lista;
  const ofertas: Array<{ texto: string; criar: () => void; dispensar: () => void }> = [];
  const d: DependenciasOferta = {
    ...base(o, log),
    host: HOST,
    feitos: {
      ler: async () => lista,
      gravar: async (l) => {
        log.push(`gravar ${l.join(',')}`);
        lista = l;
      },
    },
    esperarArvore: async () => (o.esperada === undefined ? { ...arvore(), completa: true } : o.esperada),
    oferecer: (texto, criar, dispensar) => {
      log.push(`oferta: ${texto}`);
      ofertas.push({ texto, criar, dispensar });
    },
  };
  return { d, log, ofertas, lista: () => lista };
}

// ---------------------------------------------------------------- oferta no processo novo

await teste('processo novo: oferece com 1 clique, sem criar nem marcar antes do clique', async () => {
  const t = oferta();
  const cliques: string[] = [];
  assert.equal(await oferecerNoProcessoNovo(CHEGADA, CFG, t.d, (id) => cliques.push(id)), 'oferecido');
  assert.deepEqual(t.log, [`oferta: Criar "${TERMO}" neste processo?`]);
  assert.equal(t.lista(), undefined, 'nada marcado');
  t.ofertas[0].criar();
  assert.deepEqual(cliques, ['7000001']);
});
await teste('processo novo: o X dispensa e marca (F5 não oferece de novo)', async () => {
  const t = oferta();
  await oferecerNoProcessoNovo(CHEGADA, CFG, t.d, () => {});
  t.ofertas[0].dispensar();
  await new Promise((r) => setTimeout(r, 0));
  assert.deepEqual(t.lista(), [chaveFeito(HOST, '7000001')]);
  const t2 = oferta({ lista: t.lista() });
  assert.equal(await oferecerNoProcessoNovo(CHEGADA, CFG, t2.d, () => {}), 'ja-feito');
  assert.equal(t2.ofertas.length, 0);
});
await teste('processo novo: fora da chegada, desligada, sem árvore na tela: nada', async () => {
  const t = oferta();
  assert.equal(await oferecerNoProcessoNovo(`${BASE}?acao=procedimento_trabalhar&id_procedimento=7000001`, CFG, t.d, () => {}), 'fora');
  assert.equal(await oferecerNoProcessoNovo(CHEGADA, null, t.d, () => {}), 'desligada');
  assert.equal(await oferecerNoProcessoNovo(CHEGADA, { ...CFG, auto: false }, t.d, () => {}), 'desligada', 'só o botão ligado');
  assert.equal(await oferecerNoProcessoNovo(CHEGADA, CFG, oferta({ esperada: null }).d, () => {}), 'sem-arvore');
  assert.equal(await oferecerNoProcessoNovo(CHEGADA, CFG, oferta({ esperada: { ...arvore({ id: '9' }), completa: true } }).d, () => {}), 'sem-arvore', 'árvore de outro processo');
  assert.deepEqual(t.log, []);
});
await teste('processo novo: outro tipo de processo, já tem o documento, sigiloso: sem oferta', async () => {
  const fora = oferta({ esperada: { ...arvore({ tipo: 'Licitação: Dispensa' }), completa: true } });
  assert.equal(await oferecerNoProcessoNovo(CHEGADA, { ...CFG, processos: ['Licitação: Pregão'] }, fora.d, () => {}), 'outro-processo');
  const tem = oferta({ esperada: { ...arvore({ documentos: [{ titulo: `${TERMO} 99` }] }), completa: true } });
  assert.equal(await oferecerNoProcessoNovo(CHEGADA, CFG, tem.d, () => {}), 'ja-tinha');
  const sig = oferta({ esperada: { ...arvore({ nivel: 'sigiloso' }), completa: true } });
  assert.equal(await oferecerNoProcessoNovo(CHEGADA, CFG, sig.d, () => {}), 'sigiloso');
  assert.ok(sig.log.some((l) => /^info: Processo sigiloso/.test(l)));
  for (const t of [fora, tem, sig]) assert.equal(t.ofertas.length, 0);
});
await teste('clique em Criar: relê a árvore, cria, marca, recarrega e avisa com o nº SEI', async () => {
  const t = oferta();
  assert.equal(await criarNoProcessoNovo('7000001', CFG, t.d), 'criado');
  assert.deepEqual(t.log.slice(0, 4), ['arvore', `criar ${PROTOCOLO} 289`, `gravar ${chaveFeito(HOST, '7000001')}`, 'recarregar']);
  assert.match(t.log[4], /^ok: Termo de Abertura de Processo Eletrônico 1000123 criado no processo 00\.00\.00000001\/2026\.00\.$/);
});
await teste('clique em Criar: a árvore relida já tem o documento: não cria', async () => {
  const t = oferta({ arvores: [arvore({ documentos: [{ titulo: `${TERMO} 7` }] })] });
  assert.equal(await criarNoProcessoNovo('7000001', CFG, t.d), 'ja-tinha');
  assert.ok(!t.log.some((l) => l.startsWith('criar')));
});
await teste('clique em Criar: unidade sem o tipo ou tipo de outro SEI: avisa, nada marcado', async () => {
  for (const motivo of ['sem-tipo', 'tipo-diferente'] as const) {
    const t = oferta({
      criar: async () => {
        throw new ErroTermo(motivo, motivo === 'sem-tipo' ? 'O tipo (id 289) não está disponível nesta unidade.' : 'O id 289 é "Ofício" neste SEI.');
      },
    });
    assert.equal(await criarNoProcessoNovo('7000001', CFG, t.d), motivo);
    assert.ok(t.log.some((l) => l.startsWith('erro: ')), 'a pessoa clicou: avisa');
    assert.equal(t.lista(), undefined, 'pode tentar de novo');
  }
});
await teste('clique em Criar: cadastro enviado sem resposta: "pode ter sido criado", marca e recarrega', async () => {
  const t = oferta({
    criar: async () => {
      throw new ErroTermo('talvez-criado', 'Tempo esgotado.');
    },
  });
  assert.equal(await criarNoProcessoNovo('7000001', CFG, t.d), 'talvez-criado');
  assert.ok(t.log.includes('recarregar'));
  assert.ok(t.log.some((l) => /^erro: .*pode ter sido criado.*Confira a árvore/.test(l)));
  assert.ok(!t.log.some((l) => /não foi criado/.test(l)));
  assert.deepEqual(t.lista(), [chaveFeito(HOST, '7000001')], 'não oferece de novo');
});
await teste('clique em Criar: erro antes do envio: avisa com "Tentar de novo" e não marca', async () => {
  const t = oferta({
    criar: async () => {
      throw new Error('O SEI recusou o cadastro.');
    },
  });
  let repetiu = 0;
  assert.equal(await criarNoProcessoNovo('7000001', CFG, t.d, () => repetiu++), 'erro');
  const erro = t.log.find((l) => l.startsWith('erro')) ?? '';
  assert.match(erro, /"Termo de Abertura de Processo Eletrônico" não foi criado no processo 00\.00\.00000001\/2026\.00: O SEI recusou o cadastro\. Tente de novo/);
  assert.match(erro, /\[Tentar de novo\]$/);
  assert.ok(!t.log.includes('recarregar'));
  assert.equal(t.lista(), undefined, 'não marcado: a nova tentativa vale');
});

// ---------------------------------------------------------------- botão na barra do processo

await teste('lista da tela de ordenar: o alvo vai para o topo pelo nº SEI', () => {
  const itens = [
    { id: '1', texto: 'Despacho (0000001)' },
    { id: '2', texto: '99906.713-630.000020/2025-58 (anexado)' },
    { id: '3', texto: 'Termo de Abertura (0000003)' },
    { id: '4', texto: 'Despacho 0000004' },
  ];
  assert.deepEqual(comPrimeiro(itens, '0000003')?.map((i) => i.id), ['3', '1', '2', '4']);
  assert.deepEqual(comPrimeiro(itens, '0000004')?.map((i) => i.id), ['4', '1', '2', '3'], 'número sem parênteses');
  assert.deepEqual(comPrimeiro(itens, '0000001')?.map((i) => i.id), ['1', '2', '3', '4'], 'já em primeiro');
  assert.equal(comPrimeiro(itens, '9999999'), null);
  assert.equal(comPrimeiro(itens, ''), null);
});

function botao(o: Falsas & { confirma?: boolean; ordenar?: DependenciasBotao['porEmPrimeiro'] } = {}) {
  const log: string[] = [];
  const d: DependenciasBotao = {
    ...base(o, log),
    porEmPrimeiro:
      o.ordenar ??
      (async (_arv, numero) => {
        log.push(`primeiro ${numero}`);
      }),
    confirmar: (texto) => {
      log.push(`confirmar ${texto}`);
      return o.confirma ?? true;
    },
  };
  return { d, log };
}

const DESPACHO = { titulo: 'Despacho 1', id: '10', numero: '0000010' };
const TELA: NaTela<Arv> = { ...arvore({ documentos: [DESPACHO] }), completa: true };
const DEPOIS = arvore({ documentos: [DESPACHO, NOVO] });

await teste('botão: confirma antes de qualquer requisição, cria, põe em primeiro e avisa', async () => {
  const t = botao({ tela: TELA, arvores: [TELA, DEPOIS] });
  assert.equal(await criarPeloBotao(CFG, t.d), 'criado');
  assert.equal(t.log[0], 'tela');
  assert.match(t.log[1], /^confirmar Criar "Termo de Abertura de Processo Eletrônico" no processo 00\.00/);
  assert.deepEqual(t.log.slice(2, 7), ['arvore', `criar ${PROTOCOLO} 289`, 'recarregar', 'arvore', 'primeiro 1000123']);
  assert.match(t.log[7], /^ok: Termo de Abertura de Processo Eletrônico 1000123 criado e posto em primeiro no processo/);
});
await teste('botão: cancelar na confirmação: nenhuma requisição', async () => {
  const t = botao({ tela: TELA, confirma: false });
  assert.equal(await criarPeloBotao(CFG, t.d), 'cancelado');
  assert.deepEqual(t.log.map((l) => l.split(' ')[0]), ['tela', 'confirmar']);
});
await teste('botão: árvore da tela com pastas fechadas: pergunta antes, depois lê a árvore completa', async () => {
  const t = botao({ tela: { ...TELA, completa: false }, arvores: [arvore({ documentos: [DESPACHO, { titulo: `${TERMO} 7`, id: '11', numero: '0000007' }] })] });
  assert.equal(await criarPeloBotao(CFG, t.d), 'movido');
  assert.match(t.log[1], /^confirmar Criar .* no processo .*já tiver um documento desse tipo, ele é que vai para o primeiro lugar/s);
  assert.deepEqual(t.log.slice(2, 4), ['arvore', 'primeiro 0000007']);
  assert.ok(!t.log.some((l) => l.startsWith('criar')));
  const semTela = botao({ tela: null, confirma: false });
  assert.equal(await criarPeloBotao(CFG, semTela.d), 'cancelado');
  assert.match(semTela.log[1], /^confirmar Criar .* neste processo/);
  assert.ok(!semTela.log.includes('arvore'));
});
await teste('botão: documento do tipo já existe fora do topo: oferece mover, sem criar outro', async () => {
  const com = arvore({ documentos: [DESPACHO, { titulo: `${TERMO} 7`, id: '11', numero: '0000007' }] });
  const t = botao({ tela: { ...com, completa: true }, arvores: [com] });
  assert.equal(await criarPeloBotao(CFG, t.d), 'movido');
  assert.match(t.log[1], /^confirmar O processo .* já tem "Termo de Abertura de Processo Eletrônico 7"/);
  assert.ok(t.log.includes('primeiro 0000007'));
  assert.ok(!t.log.some((l) => l.startsWith('criar')));
  const t2 = botao({ tela: { ...com, completa: true }, confirma: false });
  assert.equal(await criarPeloBotao(CFG, t2.d), 'cancelado');
  assert.ok(!t2.log.some((l) => l.startsWith('primeiro') || l === 'arvore'));
});
await teste('botão: documento do tipo já é o primeiro: só avisa, sem perguntar', async () => {
  const t = botao({ tela: { ...arvore({ documentos: [{ titulo: `${TERMO} 7`, id: '11', numero: '7' }, DESPACHO] }), completa: true } });
  assert.equal(await criarPeloBotao(CFG, t.d), 'ja-primeiro');
  assert.ok(!t.log.some((l) => l.startsWith('criar') || l.startsWith('confirmar') || l.startsWith('primeiro') || l === 'arvore'));
});
await teste('botão: confirmou criar, mas a árvore relida já tem o documento: não cria outro', async () => {
  const t = botao({ tela: TELA, arvores: [arvore({ documentos: [DESPACHO, { titulo: `${TERMO} 7`, id: '11', numero: '7' }] })] });
  assert.equal(await criarPeloBotao(CFG, t.d), 'ja-tinha');
  assert.ok(!t.log.some((l) => l.startsWith('criar') || l.startsWith('primeiro')));
});
await teste('botão: criado mas a ordem falhou: avisa que existe e como ordenar', async () => {
  const t = botao({
    tela: TELA,
    arvores: [TELA, DEPOIS],
    ordenar: async () => {
      throw new Error('o SEI não confirmou a nova ordem da árvore.');
    },
  });
  assert.equal(await criarPeloBotao(CFG, t.d), 'criado-fora-de-ordem');
  const erro = t.log.find((l) => l.startsWith('erro')) ?? '';
  assert.match(erro, /1000123 foi criado no processo .*, mas não foi posto em primeiro: o SEI não confirmou/);
  assert.match(erro, /Ordenar Árvore do Processo/);
  assert.ok(t.log.includes('recarregar'), 'a árvore mostra o documento criado');
});
await teste('botão: o documento novo não aparece na árvore relida: avisa sem tentar ordenar', async () => {
  const t = botao({ tela: TELA, arvores: [TELA, TELA] });
  assert.equal(await criarPeloBotao(CFG, t.d), 'criado-fora-de-ordem');
  assert.ok(!t.log.some((l) => l.startsWith('primeiro')));
});
await teste('botão: cadastro enviado sem resposta: "pode ter sido criado", sem ordenar', async () => {
  const t = botao({
    tela: TELA,
    criar: async () => {
      throw new ErroTermo('talvez-criado', 'Falha de rede.');
    },
  });
  assert.equal(await criarPeloBotao(CFG, t.d), 'talvez-criado');
  assert.ok(t.log.some((l) => /pode ter sido criado/.test(l)));
  assert.ok(t.log.includes('recarregar'));
  assert.ok(!t.log.some((l) => l.startsWith('primeiro')));
});
await teste('botão: sem configuração, sigiloso, tipo de outro SEI, unidade sem o tipo', async () => {
  const semCfg = botao();
  assert.equal(await criarPeloBotao(null, semCfg.d), 'sem-config');
  assert.match(semCfg.log[0], /^erro: Escolha o tipo de documento nas Configurações/);
  const sig = botao({ tela: { ...arvore({ nivel: 'sigiloso' }), completa: true } });
  assert.equal(await criarPeloBotao(CFG, sig.d), 'sigiloso');
  assert.ok(!sig.log.some((l) => l.startsWith('confirmar')), 'sigiloso: nem pergunta');
  const outro = botao({
    tela: TELA,
    criar: async () => {
      throw new ErroTermo('tipo-diferente', 'O id 289 é "Ofício" neste SEI, não "Termo".');
    },
  });
  assert.equal(await criarPeloBotao(CFG, outro.d), 'tipo-diferente');
  assert.ok(outro.log.some((l) => /Escolha o tipo de novo/.test(l)));
  const semTipo = botao({
    tela: TELA,
    criar: async () => {
      throw new ErroTermo('sem-tipo', 'O tipo (id 289) não está disponível nesta unidade.');
    },
  });
  assert.equal(await criarPeloBotao(CFG, semTipo.d), 'sem-tipo');
  assert.ok(semTipo.log.some((l) => /^erro: A sua unidade não pode criar/.test(l)));
  for (const t of [sig, outro, semTipo]) assert.ok(!t.log.some((l) => l.startsWith('primeiro')));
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
await teste('identificar: documento e processo, com o SEI de onde veio', async () => {
  const d = {
    host: HOST,
    temBase: () => true,
    tipoDoDocumento: async () => ({ id: '289', nome: TERMO }),
    processo: async (n: string) => ({ protocolo: n === '0001234' ? '00.00.00000001/2026.00' : '00.00.00000099/2026.11', tipo: 'Licitação: Pregão' }),
  };
  assert.deepEqual(await responder({ alvo: 'documento', numero: '0001234' }, d), { sproIdentificarTipo: true, host: HOST, ok: true, nome: TERMO, id: '289' });
  assert.deepEqual(await responder({ alvo: 'processo', numero: '00.00.00000099/2026-11' }, d), { sproIdentificarTipo: true, host: HOST, ok: true, nome: 'Licitação: Pregão' });
  const doc = await responder({ alvo: 'processo', numero: '0001234' }, d);
  assert.equal(doc.ok, false);
  assert.match(doc.ok ? '' : doc.erro, /0001234 é um documento \(do processo 00\.00\.00000001\/2026\.00\)\. Informe o número de um processo\./);
  const falha = await responder(
    { alvo: 'documento', numero: '9' },
    {
      ...d,
      tipoDoDocumento: async () => {
        throw new Error('Nada encontrado no SEI para "9".');
      },
    },
  );
  assert.deepEqual(falha, { sproIdentificarTipo: true, host: HOST, ok: false, erro: 'Nada encontrado no SEI para "9".' });
});
await teste('identificar: aba sem a pesquisa rápida responde semBase, sem consultar', async () => {
  let consultas = 0;
  const r = await responder(
    { alvo: 'documento', numero: '1' },
    {
      host: HOST,
      temBase: () => false,
      tipoDoDocumento: async () => {
        consultas++;
        return { id: '1', nome: 'x' };
      },
      processo: async () => ({ protocolo: '', tipo: '' }),
    },
  );
  assert.deepEqual(r, { sproIdentificarTipo: true, host: HOST, ok: false, erro: SEM_BASE, semBase: true });
  assert.equal(consultas, 0);
});
await teste('identificar: só o painel de opções da extensão (pela URL, também no Firefox)', () => {
  const painel = 'moz-extension://abc/html/options.html';
  assert.equal(remetenteDoPainel({ id: 'ext', url: painel }, 'ext', painel), true);
  assert.equal(remetenteDoPainel({ id: 'ext', url: `${painel}#geral` }, 'ext', painel), true, 'com âncora');
  assert.equal(remetenteDoPainel({ id: 'ext', url: 'moz-extension://abc/html/outra.html' }, 'ext', painel), false);
  assert.equal(remetenteDoPainel({ id: 'outra', url: painel }, 'ext', painel), false);
  assert.equal(remetenteDoPainel({ id: 'ext', url: 'https://sei.exemplo.gov.br/sei/' }, 'ext', painel), false, 'content script de outra aba');
  assert.equal(remetenteDoPainel({ id: 'ext' }, 'ext', painel), false);
});

console.log(`${n} verificações ok`);
