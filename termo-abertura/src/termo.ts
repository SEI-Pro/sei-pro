/**
 * Documento de abertura do processo (ex.: Termo de Abertura): oferecido com 1 clique em todo processo novo
 * e/ou criado por um botão na barra do processo, que o cria num processo já existente e o põe em primeiro na
 * árvore.
 *
 * Função ativável no painel de configurações (desligada por padrão): a pessoa escolhe o tipo de documento,
 * liga a oferta no processo novo (com os tipos de processo; padrão: todos) e/ou o botão.
 *
 * Premissa: nenhuma requisição automática ao SEI. Tudo o que é decidido sozinho sai do DOM que já está na tela
 * (a árvore do `#ifrArvore`); o SEI só é chamado depois do clique da pessoa ("Criar" no aviso ou o botão), e o
 * mínimo possível: a tela de tipos é aberta uma vez só (id e nome conferidos nela mesma), e a árvore é a da tela
 * sempre que ela está completa.
 *
 * Depois do "Salvar" da tela "Iniciar Processo" (`acao=procedimento_gerar`), o SEI abre o processo novo em
 * `acao=procedimento_trabalhar&acao_origem=procedimento_gerar&id_procedimento=...`. Nessa chegada aparece um
 * aviso discreto "Criar <tipo> neste processo?" com o botão Criar; sem o clique, nada vai ao SEI.
 *
 * Travas contra documento em dobro ou no lugar errado:
 * - só a chegada de processo NOVO (`acao_origem=procedimento_gerar`), na janela de topo;
 * - processo de tipo fora da lista escolhida, sigiloso, ou com um documento do tipo na árvore: sem oferta;
 * - o processo fica marcado como feito (por SEI: `host:id`) só depois do resultado: criado, talvez criado, ou
 *   oferta dispensada pelo X. Erro antes do envio deixa tentar de novo;
 * - uma criação por página de cada vez (a oferta e o botão dividem a mesma trava), e a árvore é relida depois da
 *   confirmação;
 * - o id gravado tem de ter, na unidade, o nome escolhido (as configurações sincronizam entre SEIs, e o mesmo
 *   id é outro tipo em outro órgão).
 */

/** Opções do painel (`dataValues`, configGeral). */
export const OPCAO = 'docprocessonovo';
export const OPCAO_TIPO = 'docprocessonovo_tipo';
export const OPCAO_PROCESSOS = 'docprocessonovo_processos';
/** Sub-chaves, ligadas por padrão (só `false` desliga): oferta no processo novo e botão na barra do processo. */
export const OPCAO_AUTO = 'docprocessonovo_auto';
export const OPCAO_BOTAO = 'docprocessonovo_botao';

export const CHAVE_FEITOS = 'spro-termo-abertura-feitos';
/** Nomes dos tipos de documento vistos na tela de tipos, por SEI (para preferir o tipo mais longo). */
export const CHAVE_TIPOS = 'spro-termo-abertura-tipos';
/** Quantos processos lembrar como feitos (o suficiente para F5 e abas repetidas). */
export const MAX_FEITOS = 200;

export interface Config {
  tipoId: string;
  tipoNome: string;
  /** Nomes dos tipos de processo da oferta no processo novo; vazio = todos. */
  processos: string[];
  /** Oferecer a criação ao abrir um processo novo. */
  auto: boolean;
  /** Botão na barra do processo. */
  botao: boolean;
}

/** Sem acento, sem caixa e com espaços simples, para comparar nomes do SEI. */
export function normalizar(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036F]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** Desligada por padrão: só `true` liga (a regra `verifyConfigValue` do legado). */
export function opcaoLigada(valor: unknown): boolean {
  return valor === true || valor === 1 || valor === '1';
}

/** Sub-chave ligada por padrão: ausente conta como ligada (a regra `checkConfigValue` do legado). */
export function subOpcaoLigada(valor: unknown): boolean {
  return !(valor === false || valor === 0 || valor === '');
}

/** `"id|nome"` do tipo de documento escolhido no painel. */
export function lerTipo(valor: unknown): { id: string; nome: string } | null {
  if (typeof valor !== 'string') return null;
  const i = valor.indexOf('|');
  if (i < 1) return null;
  const id = valor.slice(0, i).trim();
  const nome = valor.slice(i + 1).trim();
  return /^\d+$/.test(id) && nome ? { id, nome } : null;
}

/** Lista de nomes (JSON) dos tipos de processo; vazio ou ausente = todos. `null` = valor ilegível. */
export function lerProcessos(valor: unknown): string[] | null {
  if (valor === undefined || valor === null || valor === '') return [];
  if (typeof valor !== 'string') return null;
  try {
    const lista = JSON.parse(valor);
    if (!Array.isArray(lista)) return null;
    return lista.filter((n): n is string => typeof n === 'string' && n.trim() !== '');
  } catch {
    return null;
  }
}

/**
 * Configuração em vigor, a partir de um leitor das opções; `null` = nada a fazer (desligada ou sem tipo
 * escolhido). Lista de processos ilegível desliga só a oferta no processo novo (nunca vira "todos").
 */
export function lerConfig(valor: (nome: string) => unknown): Config | null {
  if (!opcaoLigada(valor(OPCAO))) return null;
  const tipo = lerTipo(valor(OPCAO_TIPO));
  if (!tipo) return null;
  const processos = lerProcessos(valor(OPCAO_PROCESSOS));
  return {
    tipoId: tipo.id,
    tipoNome: tipo.nome,
    processos: processos ?? [],
    auto: !!processos && subOpcaoLigada(valor(OPCAO_AUTO)),
    botao: subOpcaoLigada(valor(OPCAO_BOTAO)),
  };
}

export function processoNaLista(cfg: Config, tipoProcesso: string): boolean {
  if (!cfg.processos.length) return true;
  const alvo = normalizar(tipoProcesso);
  return cfg.processos.some((p) => normalizar(p) === alvo);
}

/** Id do processo recém-criado, lido do endereço da chegada; `null` fora dela. */
export function idDoProcessoNovo(url: string): string | null {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  const p = u.searchParams;
  if (p.get('acao') !== 'procedimento_trabalhar' || p.get('acao_origem') !== 'procedimento_gerar') return null;
  const id = p.get('id_procedimento') ?? '';
  return /^\d+$/.test(id) ? id : null;
}

/**
 * O título na árvore é do tipo `nome`: começa pelo nome e, logo depois, vem o fim, um número (colado ou depois
 * de espaço) ou "(": "Ofício 12/2026", "Ofício (0001234)", "Ofício". "Ofício Circular 12" não é "Ofício".
 */
function comecaCom(titulo: string, nome: string): boolean {
  if (!nome || !titulo.startsWith(nome)) return false;
  return /^(?:$|\s*\d|\s*\()/.test(titulo.slice(nome.length));
}

/**
 * O SEI 3 mostra o documento sem número como "tipo SIGLA nº SEI" ("Termo de Abertura TESTE 0000025",
 * "Despacho JIPA-DPLAD 0012345"): tira a sigla da unidade (só maiúsculas, dígitos e - / . _) que fica entre o nome
 * e o nº SEI do fim. Palavra comum ("Ofício Circular 0000025") não é sigla e fica.
 */
function semSiglaDoSei3(titulo: string): string {
  return titulo.trim().replace(/\s+[A-Z][A-Z0-9/._-]*\s+(\d{6,})$/, ' $1');
}

/**
 * O título na árvore é de um documento do tipo `tipoNome`. Com a lista de tipos da unidade (`tipos`), vale o
 * tipo MAIS LONGO que casa: se a unidade tem "Ofício" e "Ofício 2ª Via", "Ofício 2ª Via 3" é do segundo.
 */
export function doTipo(titulo: string, tipoNome: string, tipos: readonly string[] = []): boolean {
  const nome = normalizar(tipoNome);
  const t = normalizar(semSiglaDoSei3(titulo));
  if (!comecaCom(t, nome)) return false;
  return !tipos.some((outro) => {
    const n = normalizar(outro);
    return n.length > nome.length && n.startsWith(nome) && comecaCom(t, n);
  });
}

export function documentoDoTipo<D extends { titulo: string }>(documentos: readonly D[], tipoNome: string, tipos: readonly string[] = []): D | undefined {
  return documentos.find((d) => doTipo(d.titulo, tipoNome, tipos));
}

export function jaTemDocumento(documentos: ReadonlyArray<{ titulo: string }>, tipoNome: string, tipos: readonly string[] = []): boolean {
  return !!documentoDoTipo(documentos, tipoNome, tipos);
}

/**
 * A lista da tela "Ordenar Árvore do Processo" com o documento de nº SEI `numero` em primeiro; `null` se ele
 * não está nela. Só pelo nº SEI no texto: o `value` das opções é o `id_rel_protocolo_protocolo`, que NÃO é o
 * `id_documento` da árvore.
 */
export function comPrimeiro<T extends { texto: string }>(itens: readonly T[], numero: string): T[] | null {
  const n = numero.trim();
  if (!n) return null;
  const i = itens.findIndex((it) => it.texto.includes(`(${n})`) || it.texto.trim().endsWith(` ${n}`));
  if (i < 0) return null;
  return [itens[i], ...itens.slice(0, i), ...itens.slice(i + 1)];
}

/** Chave do processo na lista de feitos: o id do processo só vale dentro de um SEI. */
export function chaveFeito(host: string, id: string): string {
  return `${host}:${id}`;
}

export function comFeito(lista: unknown, chave: string): string[] {
  const atual = Array.isArray(lista) ? lista.filter((x): x is string => typeof x === 'string' && x !== chave) : [];
  return [...atual, chave].slice(-MAX_FEITOS);
}

export function jaFeito(lista: unknown, chave: string): boolean {
  return Array.isArray(lista) && lista.includes(chave);
}

// ---------------------------------------------------------------- erros e trava

export type MotivoTermo = 'sem-tipo' | 'tipo-diferente' | 'talvez-criado';

/**
 * Desfecho conhecido de uma criação que não deu certo:
 * - `sem-tipo`: o id escolhido não está na lista de tipos da unidade (nada foi enviado);
 * - `tipo-diferente`: o id existe, com outro nome (outro SEI; nada foi enviado);
 * - `talvez-criado`: o cadastro saiu e a resposta falhou: o documento pode existir.
 */
export class ErroTermo extends Error {
  constructor(
    readonly motivo: MotivoTermo,
    mensagem: string,
  ) {
    super(mensagem);
  }
}

/**
 * Confere, na lista da tela de tipos que vai criar, que o id escolhido está lá e com o nome gravado. Devolve o
 * nome como a unidade o mostra.
 */
export function conferirTipos(cfg: Pick<Config, 'tipoId' | 'tipoNome'>, tipos: ReadonlyArray<{ id: string; nome: string }>): string {
  const tipo = tipos.find((t) => t.id === cfg.tipoId);
  if (!tipo) throw new ErroTermo('sem-tipo', `O tipo (id ${cfg.tipoId}) não está disponível nesta unidade.`);
  if (normalizar(tipo.nome) !== normalizar(cfg.tipoNome)) {
    throw new ErroTermo('tipo-diferente', `O id ${cfg.tipoId} é "${tipo.nome}" neste SEI, não "${cfg.tipoNome}".`);
  }
  return tipo.nome;
}

export const OCUPADA = Symbol('ocupada');

/** Uma criação por página de cada vez: a oferta no processo novo e o botão da barra dividem a mesma trava. */
export function criarTrava() {
  let ocupada = false;
  return {
    get ocupada() {
      return ocupada;
    },
    async executar<T>(fn: () => Promise<T>): Promise<T | typeof OCUPADA> {
      if (ocupada) return OCUPADA;
      ocupada = true;
      try {
        return await fn();
      } finally {
        ocupada = false;
      }
    },
  };
}

// ---------------------------------------------------------------- dependências

export interface DocumentoResumo {
  titulo: string;
  id?: string;
  numero?: string;
}

export interface ArvoreResumo {
  idProcedimento: string;
  protocolo: string;
  /** Tipo do processo. */
  tipo: string;
  nivel: string;
  /** Na ordem da árvore. */
  documentos: ReadonlyArray<DocumentoResumo>;
}

/** A árvore lida do DOM; `completa` = false com pastas fechadas (documentos que a tela ainda não carregou). */
export type NaTela<A extends ArvoreResumo> = A & { completa: boolean };

export interface AcaoAviso {
  rotulo: string;
  fazer(): void;
}

export interface Dependencias<A extends ArvoreResumo = ArvoreResumo> {
  /** A árvore que está na tela (DOM do `#ifrArvore`), sem requisição; `null` se não carregou. */
  arvoreNaTela(): NaTela<A> | null;
  /** A árvore completa: a da tela, se completa; senão pedida ao SEI (pastas fechadas ou árvore ausente). */
  arvore(): Promise<A>;
  /** Nomes dos tipos da unidade vistos da última vez (memória local, sem requisição). */
  tiposConhecidos(): Promise<string[]>;
  /**
   * Cria o documento (tela de tipos uma vez só: `conferirTipos` nela). Lança `ErroTermo` nos desfechos
   * conhecidos. Devolve o id do documento novo e o nome do tipo como a unidade o mostra.
   */
  criar(cfg: Config, arvore: A): Promise<{ id: string; nome: string }>;
  /** Recarrega a árvore da tela e devolve a nova, lida do DOM (sem requisição a mais); `null` se não deu. */
  recarregarArvore(): Promise<NaTela<A> | null>;
  avisar(tipo: 'ok' | 'erro' | 'info', texto: string, acoes?: AcaoAviso[]): void;
}

const motivo = (e: unknown) => (e instanceof Error ? e.message : String(e));
const comPonto = (s: string) => (/[.!?]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`);

/** Avisos dos desfechos conhecidos de `criar`. `null` = erro genérico (quem chama decide). */
function avisoDoErro<A extends ArvoreResumo>(e: unknown, cfg: Config, protocolo: string, d: Dependencias<A>): MotivoTermo | null {
  if (!(e instanceof ErroTermo)) return null;
  if (e.motivo === 'sem-tipo') {
    d.avisar('erro', `A sua unidade não pode criar "${cfg.tipoNome}" no processo ${protocolo}: ${comPonto(e.message)} Inclua-o pelo "Incluir Documento".`);
  } else if (e.motivo === 'tipo-diferente') {
    d.avisar('erro', `${comPonto(e.message)} Escolha o tipo de novo nas Configurações do SEI Pro ("Documento de abertura do processo").`);
  } else {
    void d.recarregarArvore();
    d.avisar(
      'erro',
      `"${cfg.tipoNome}" pode ter sido criado no processo ${protocolo}: o SEI recebeu o pedido, mas a resposta falhou (${motivo(e).replace(/\.$/, '')}). Confira a árvore antes de tentar de novo.`,
    );
  }
  return e.motivo;
}

// ---------------------------------------------------------------- oferta no processo novo

export interface DependenciasOferta<A extends ArvoreResumo = ArvoreResumo> extends Dependencias<A> {
  host: string;
  feitos: { ler(): Promise<unknown>; gravar(lista: string[]): Promise<void> };
  /** Espera a árvore aparecer na tela (DOM, sem requisição); `null` se não apareceu. */
  esperarArvore(): Promise<NaTela<A> | null>;
  /** Mostra a oferta (aviso discreto, sem bloquear a tela) com "Criar" e o X. */
  oferecer(texto: string, criar: () => void, dispensar: () => void): void;
}

export type DesfechoOferta = 'fora' | 'desligada' | 'ja-feito' | 'sem-arvore' | 'outro-processo' | 'ja-tinha' | 'sigiloso' | 'oferecido';

async function marcarFeito(d: Pick<DependenciasOferta, 'host' | 'feitos'>, id: string): Promise<void> {
  const chave = chaveFeito(d.host, id);
  try {
    await d.feitos.gravar(comFeito(await d.feitos.ler(), chave));
  } catch (e) {
    console.warn('[SEI Pro] documento de abertura: não foi possível lembrar o processo como feito.', e);
  }
}

/**
 * Chegada de um processo novo: decide, SEM requisição (árvore do DOM e memória local), se oferece criar o
 * documento. `criar` é chamado no clique do "Criar" da oferta.
 */
export async function oferecerNoProcessoNovo<A extends ArvoreResumo>(
  url: string,
  cfg: Config | null,
  d: DependenciasOferta<A>,
  criar: (id: string) => void,
): Promise<DesfechoOferta> {
  const id = idDoProcessoNovo(url);
  if (!id) return 'fora';
  if (!cfg?.auto) return 'desligada';
  if (jaFeito(await d.feitos.ler(), chaveFeito(d.host, id))) return 'ja-feito';
  const arv = await d.esperarArvore();
  if (!arv || arv.idProcedimento !== id) return 'sem-arvore';
  if (!processoNaLista(cfg, arv.tipo)) return 'outro-processo';
  if (jaTemDocumento(arv.documentos, cfg.tipoNome, await d.tiposConhecidos())) return 'ja-tinha';
  if (arv.nivel === 'sigiloso') {
    d.avisar('info', `Processo sigiloso: o SEI Pro não oferece criar "${cfg.tipoNome}" (ele cria documento público). Se precisar, inclua-o pelo "Incluir Documento".`);
    return 'sigiloso';
  }
  d.oferecer(
    `Criar "${cfg.tipoNome}" neste processo?`,
    () => criar(id),
    () => void marcarFeito(d, id),
  );
  return 'oferecido';
}

export type Desfecho = 'outro-processo' | 'ja-tinha' | 'sigiloso' | 'sem-tipo' | 'tipo-diferente' | 'talvez-criado' | 'criado' | 'erro';

/**
 * O "Criar" da oferta. Relê a árvore (a da tela; só pede ao SEI se estiver incompleta), cria, recarrega a árvore
 * e avisa. Marca o processo como feito só com o resultado: criado ou talvez criado. Erro antes do envio deixa
 * tentar de novo (`repetir`).
 */
export async function criarNoProcessoNovo<A extends ArvoreResumo>(id: string, cfg: Config, d: DependenciasOferta<A>, repetir?: () => void): Promise<Desfecho> {
  let protocolo = '';
  try {
    const arv = await d.arvore();
    protocolo = arv.protocolo;
    if (arv.idProcedimento !== id) {
      d.avisar('erro', `A árvore na tela é de outro processo (${protocolo}): nada foi criado.`);
      return 'outro-processo';
    }
    const existente = documentoDoTipo(arv.documentos, cfg.tipoNome, await d.tiposConhecidos());
    if (existente) {
      await marcarFeito(d, id);
      d.avisar('ok', `O processo ${protocolo} já tem "${existente.titulo}": nada foi criado.`);
      return 'ja-tinha';
    }
    if (arv.nivel === 'sigiloso') {
      d.avisar('erro', `Processo sigiloso: "${cfg.tipoNome}" não é criado pelo SEI Pro (ele cria documento público). Inclua-o pelo "Incluir Documento".`);
      return 'sigiloso';
    }
    let novo: { id: string; nome: string };
    try {
      novo = await d.criar(cfg, arv);
    } catch (e) {
      const conhecido = avisoDoErro(e, cfg, protocolo, d);
      if (conhecido === 'talvez-criado') await marcarFeito(d, id);
      if (conhecido) return conhecido;
      throw e;
    }
    await marcarFeito(d, id);
    const depois = await d.recarregarArvore();
    const numero = depois?.documentos.find((doc) => doc.id === novo.id)?.numero ?? '';
    d.avisar('ok', `${novo.nome}${numero ? ` ${numero}` : ''} criado no processo ${protocolo}.`);
    return 'criado';
  } catch (e) {
    d.avisar(
      'erro',
      `O documento "${cfg.tipoNome}" não foi criado${protocolo ? ` no processo ${protocolo}` : ''}: ${comPonto(motivo(e))} Tente de novo ou inclua-o pelo "Incluir Documento".`,
      repetir ? [{ rotulo: 'Tentar de novo', fazer: repetir }] : undefined,
    );
    return 'erro';
  }
}

// ---------------------------------------------------------------- botão na barra do processo

export interface DependenciasBotao<A extends ArvoreResumo = ArvoreResumo> extends Dependencias<A> {
  /**
   * Põe o documento de nº SEI `numero` em primeiro (tela "Ordenar Árvore do Processo"), a partir da árvore
   * `arvore` (completa), e confere relendo a árvore.
   */
  porEmPrimeiro(arvore: A, numero: string): Promise<void>;
  confirmar(texto: string): boolean;
}

export type DesfechoBotao =
  | 'sem-config'
  | 'cancelado'
  | 'ja-primeiro'
  | 'ja-tinha'
  | 'movido'
  | 'sigiloso'
  | 'sem-tipo'
  | 'tipo-diferente'
  | 'talvez-criado'
  | 'criado'
  | 'criado-fora-de-ordem'
  | 'erro';

type Plano = 'criar' | 'mover' | 'qualquer';

/**
 * O clique no botão: cria o documento escolhido no processo da tela e o põe em primeiro na árvore. Se o
 * processo já tem um documento do tipo, oferece mover esse para o primeiro lugar em vez de criar outro.
 *
 * A confirmação vem ANTES de qualquer requisição: a decisão sai da árvore da tela. Com pastas fechadas (a tela
 * não mostra todos os documentos), a pergunta cobre os dois casos e só depois a árvore completa é pedida.
 */
export async function criarPeloBotao<A extends ArvoreResumo>(cfg: Config | null, d: DependenciasBotao<A>): Promise<DesfechoBotao> {
  if (!cfg) {
    d.avisar('erro', 'Escolha o tipo de documento nas Configurações do SEI Pro ("Documento de abertura do processo").');
    return 'sem-config';
  }
  const tipos = await d.tiposConhecidos();
  const tela = d.arvoreNaTela();
  let plano: Plano = 'qualquer';
  if (tela?.completa) {
    const existente = documentoDoTipo(tela.documentos, cfg.tipoNome, tipos);
    if (existente && tela.documentos[0] === existente) {
      d.avisar('ok', `"${existente.titulo}" já é o primeiro documento do processo ${tela.protocolo}.`);
      return 'ja-primeiro';
    }
    if (existente) {
      if (!d.confirmar(`O processo ${tela.protocolo} já tem "${existente.titulo}".\n\nMover esse documento para o primeiro lugar da árvore?`)) return 'cancelado';
      plano = 'mover';
    } else {
      if (tela.nivel === 'sigiloso') {
        d.avisar('erro', `Processo sigiloso: "${cfg.tipoNome}" não é criado pelo SEI Pro (ele cria documento público). Inclua-o pelo "Incluir Documento".`);
        return 'sigiloso';
      }
      if (!d.confirmar(`Criar "${cfg.tipoNome}" no processo ${tela.protocolo} e pô-lo em primeiro na árvore?`)) return 'cancelado';
      plano = 'criar';
    }
  } else {
    const onde = tela?.protocolo ? `no processo ${tela.protocolo}` : 'neste processo';
    const texto = `Criar "${cfg.tipoNome}" ${onde} e pô-lo em primeiro na árvore?\n\nSe o processo já tiver um documento desse tipo, ele é que vai para o primeiro lugar (nenhum outro é criado).`;
    if (!d.confirmar(texto)) return 'cancelado';
  }

  let protocolo = tela?.protocolo ?? '';
  try {
    // Relida depois da confirmação: a árvore pode ter mudado enquanto a pergunta estava na tela.
    const arv = await d.arvore();
    protocolo = arv.protocolo;
    const existente = documentoDoTipo(arv.documentos, cfg.tipoNome, tipos);
    if (existente) {
      if (arv.documentos[0] === existente) {
        d.avisar('ok', `"${existente.titulo}" já é o primeiro documento do processo ${protocolo}.`);
        return 'ja-primeiro';
      }
      if (plano === 'criar') {
        d.avisar('ok', `O processo ${protocolo} já tem "${existente.titulo}": nada foi criado. Clique de novo para pô-lo em primeiro.`);
        return 'ja-tinha';
      }
      try {
        if (!existente.numero) throw new Error(`a árvore não mostra o nº SEI de "${existente.titulo}".`);
        await d.porEmPrimeiro(arv, existente.numero);
      } catch (e) {
        void d.recarregarArvore();
        d.avisar('erro', `"${existente.titulo}" não foi posto em primeiro no processo ${protocolo}: ${comPonto(motivo(e))} Use "Ordenar Árvore do Processo".`);
        return 'erro';
      }
      d.avisar('ok', `"${existente.titulo}" agora é o primeiro documento do processo ${protocolo}.`);
      return 'movido';
    }
    if (plano === 'mover') {
      d.avisar('erro', `O documento do tipo "${cfg.tipoNome}" não está mais na árvore do processo ${protocolo}: nada foi feito.`);
      return 'erro';
    }
    if (arv.nivel === 'sigiloso') {
      d.avisar('erro', `Processo sigiloso: "${cfg.tipoNome}" não é criado pelo SEI Pro (ele cria documento público). Inclua-o pelo "Incluir Documento".`);
      return 'sigiloso';
    }
    let novo: { id: string; nome: string };
    try {
      novo = await d.criar(cfg, arv);
    } catch (e) {
      const conhecido = avisoDoErro(e, cfg, protocolo, d);
      if (conhecido) return conhecido;
      throw e;
    }
    let rotulo = novo.nome;
    try {
      await d.recarregarArvore();
      const depois = await d.arvore();
      const doc = depois.documentos.find((x) => x.id === novo.id);
      if (doc?.numero) rotulo = `${novo.nome} ${doc.numero}`;
      if (!doc?.numero) throw new Error('o documento novo não apareceu na árvore com o nº SEI.');
      await d.porEmPrimeiro(depois, doc.numero);
    } catch (e) {
      void d.recarregarArvore();
      d.avisar('erro', `${rotulo} foi criado no processo ${protocolo}, mas não foi posto em primeiro: ${comPonto(motivo(e))} Use "Ordenar Árvore do Processo".`);
      return 'criado-fora-de-ordem';
    }
    d.avisar('ok', `${rotulo} criado e posto em primeiro no processo ${protocolo}.`);
    return 'criado';
  } catch (e) {
    d.avisar(
      'erro',
      `O documento "${cfg.tipoNome}" não foi criado${protocolo ? ` no processo ${protocolo}` : ''}: ${comPonto(motivo(e))} Inclua-o pelo "Incluir Documento".`,
    );
    return 'erro';
  }
}
