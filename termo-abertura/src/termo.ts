/**
 * Documento de abertura do processo (ex.: Termo de Abertura): criado automaticamente em todo processo novo
 * e/ou por um botão na barra do processo, que o cria num processo já existente e o põe em primeiro na árvore.
 *
 * Função ativável no painel de configurações (desligada por padrão): a pessoa escolhe o tipo de documento,
 * liga a criação automática (com os tipos de processo; padrão: todos) e/ou o botão.
 *
 * Depois do "Salvar" da tela "Iniciar Processo" (`acao=procedimento_gerar`), o SEI abre o processo novo em
 * `acao=procedimento_trabalhar&acao_origem=procedimento_gerar&id_procedimento=...`. É nessa chegada que o
 * documento é criado: o tipo escolhido, público, sem texto inicial (o SEI usa o modelo do próprio tipo).
 *
 * Travas contra documento em dobro ou no lugar errado:
 * - só a chegada de processo NOVO (`acao_origem=procedimento_gerar`), na janela de topo;
 * - o processo fica marcado como feito ANTES de criar (F5 na mesma tela não repete, nem em outra aba);
 * - processo de tipo fora da lista escolhida: não cria;
 * - a árvore já tem um documento do tipo: não cria;
 * - o id gravado tem de ter, na unidade, o nome escolhido (as configurações sincronizam entre SEIs, e o
 *   mesmo id é outro tipo em outro órgão).
 */

/** Opções do painel (`dataValues`, configGeral). */
export const OPCAO = 'docprocessonovo';
export const OPCAO_TIPO = 'docprocessonovo_tipo';
export const OPCAO_PROCESSOS = 'docprocessonovo_processos';
/** Sub-chaves, ligadas por padrão (só `false` desliga): criação automática e botão na barra do processo. */
export const OPCAO_AUTO = 'docprocessonovo_auto';
export const OPCAO_BOTAO = 'docprocessonovo_botao';

export const CHAVE_FEITOS = 'spro-termo-abertura-feitos';
/** Quantos processos lembrar como feitos (o suficiente para F5 e abas repetidas). */
export const MAX_FEITOS = 200;

export interface Config {
  tipoId: string;
  tipoNome: string;
  /** Nomes dos tipos de processo da criação automática; vazio = todos. */
  processos: string[];
  /** Criar sozinho em todo processo novo. */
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
 * escolhido). Lista de processos ilegível desliga só a criação automática (nunca vira "todos").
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

/** O título na árvore começa pelo nome do tipo ("Termo de Abertura ... 1234567"). */
export function doTipo(titulo: string, tipoNome: string): boolean {
  const nome = normalizar(tipoNome);
  return !!nome && normalizar(titulo).startsWith(nome);
}

export function jaTemDocumento(documentos: ReadonlyArray<{ titulo: string }>, tipoNome: string): boolean {
  return documentos.some((d) => doTipo(d.titulo, tipoNome));
}

/** A lista com o item `alvo` em primeiro (pelo id; sem ele, pelo nº SEI entre parênteses); `null` se não está nela. */
export function comPrimeiro<T extends { id: string; texto: string }>(itens: readonly T[], alvo: { id: string; numero?: string }): T[] | null {
  let i = alvo.id ? itens.findIndex((it) => it.id === alvo.id) : -1;
  if (i < 0 && alvo.numero) i = itens.findIndex((it) => it.texto.includes(`(${alvo.numero})`) || it.texto.endsWith(` ${alvo.numero}`));
  if (i < 0) return null;
  return [itens[i], ...itens.slice(0, i), ...itens.slice(i + 1)];
}

export function comFeito(lista: unknown, id: string): string[] {
  const atual = Array.isArray(lista) ? lista.filter((x): x is string => typeof x === 'string' && x !== id) : [];
  return [...atual, id].slice(-MAX_FEITOS);
}

export function jaFeito(lista: unknown, id: string): boolean {
  return Array.isArray(lista) && lista.includes(id);
}

export interface DocumentoResumo {
  titulo: string;
  id?: string;
  numero?: string;
}

export interface ArvoreResumo {
  protocolo: string;
  /** Tipo do processo. */
  tipo: string;
  nivel: string;
  /** Na ordem da árvore. */
  documentos: ReadonlyArray<DocumentoResumo>;
}

export interface Criado {
  /** id_documento (vazio se o SEI não o devolveu). */
  id: string;
  /** Nº SEI (vazio se a releitura falhou depois de o SEI confirmar). */
  numero: string;
}

export interface Dependencias {
  /** Árvore do processo que está na tela. */
  arvore(): Promise<ArvoreResumo>;
  /** Nome do tipo na unidade, sem criar nada (lança se o tipo não existe nela). */
  nomeDoTipo(protocolo: string, tipoId: string): Promise<string>;
  /** Cria o documento. */
  criar(protocolo: string, tipoId: string): Promise<Criado>;
  feitos: { ler(): Promise<unknown>; gravar(lista: string[]): Promise<void> };
  recarregarArvore(): void;
  avisar(tipo: 'ok' | 'erro', texto: string): void;
}

export type Desfecho =
  | 'fora'
  | 'desligada'
  | 'ja-feito'
  | 'outro-processo'
  | 'ja-tinha'
  | 'sigiloso'
  | 'tipo-diferente'
  | 'sem-tipo'
  | 'criado'
  | 'erro';

export async function criarDocumentoSeNovo(url: string, cfg: Config | null, d: Dependencias): Promise<Desfecho> {
  const id = idDoProcessoNovo(url);
  if (!id) return 'fora';
  if (!cfg?.auto) return 'desligada';
  const lista = await d.feitos.ler();
  if (jaFeito(lista, id)) return 'ja-feito';
  // Marcado antes de tudo: duas abas ou um F5 no meio do caminho não criam outro documento.
  await d.feitos.gravar(comFeito(lista, id));

  let protocolo = '';
  try {
    const arv = await d.arvore();
    protocolo = arv.protocolo;
    if (!processoNaLista(cfg, arv.tipo)) return 'outro-processo';
    if (jaTemDocumento(arv.documentos, cfg.tipoNome)) return 'ja-tinha';
    if (arv.nivel === 'sigiloso') {
      d.avisar('erro', `Processo sigiloso: o documento "${cfg.tipoNome}" não foi criado automaticamente. Inclua-o pelo "Incluir Documento".`);
      return 'sigiloso';
    }
    let nome: string;
    try {
      nome = await d.nomeDoTipo(protocolo, cfg.tipoId);
    } catch {
      // Unidade sem o tipo: tipo não liberado nela ou outro órgão. Não é erro do usuário.
      return 'sem-tipo';
    }
    if (normalizar(nome) !== normalizar(cfg.tipoNome)) return 'tipo-diferente';
    const { numero } = await d.criar(protocolo, cfg.tipoId);
    d.recarregarArvore();
    d.avisar('ok', `${nome}${numero ? ` ${numero}` : ''} criado no processo ${protocolo}.`);
    return 'criado';
  } catch (e) {
    d.avisar(
      'erro',
      `O documento "${cfg.tipoNome}" não foi criado${protocolo ? ` no processo ${protocolo}` : ''}: ${e instanceof Error ? e.message : String(e)} Inclua-o pelo "Incluir Documento".`,
    );
    return 'erro';
  }
}

// ---------------------------------------------------------------- botão na barra do processo

export interface DependenciasBotao extends Omit<Dependencias, 'feitos'> {
  /** Põe o documento em primeiro na árvore (tela "Ordenar Árvore do Processo") e confere. */
  porEmPrimeiro(protocolo: string, alvo: { id: string; numero?: string }): Promise<void>;
  confirmar(texto: string): boolean;
}

export type DesfechoBotao =
  | 'sem-config'
  | 'cancelado'
  | 'ja-primeiro'
  | 'movido'
  | 'sigiloso'
  | 'sem-tipo'
  | 'tipo-diferente'
  | 'criado'
  | 'criado-fora-de-ordem'
  | 'erro';

const motivo = (e: unknown) => (e instanceof Error ? e.message : String(e));

/**
 * O clique no botão: cria o documento escolhido no processo da tela e o põe em primeiro na árvore. Se o
 * processo já tem um documento do tipo, oferece mover esse para o primeiro lugar em vez de criar outro.
 */
export async function criarPeloBotao(cfg: Config | null, d: DependenciasBotao): Promise<DesfechoBotao> {
  if (!cfg) {
    d.avisar('erro', 'Escolha o tipo de documento nas Configurações do SEI Pro ("Documento de abertura do processo").');
    return 'sem-config';
  }
  let protocolo = '';
  try {
    const arv = await d.arvore();
    protocolo = arv.protocolo;
    const existente = arv.documentos.find((doc) => doTipo(doc.titulo, cfg.tipoNome));
    if (existente) {
      if (arv.documentos[0] === existente) {
        d.avisar('ok', `"${existente.titulo}" já é o primeiro documento do processo ${protocolo}.`);
        return 'ja-primeiro';
      }
      if (!d.confirmar(`O processo ${protocolo} já tem "${existente.titulo}".\n\nMover esse documento para o primeiro lugar da árvore?`)) {
        return 'cancelado';
      }
      await d.porEmPrimeiro(protocolo, { id: existente.id ?? '', numero: existente.numero });
      d.recarregarArvore();
      d.avisar('ok', `"${existente.titulo}" agora é o primeiro documento do processo ${protocolo}.`);
      return 'movido';
    }
    if (arv.nivel === 'sigiloso') {
      d.avisar('erro', `Processo sigiloso: "${cfg.tipoNome}" não é criado pelo SEI Pro (ele cria documento público). Inclua-o pelo "Incluir Documento".`);
      return 'sigiloso';
    }
    let nome: string;
    try {
      nome = await d.nomeDoTipo(protocolo, cfg.tipoId);
    } catch {
      d.avisar('erro', `A sua unidade não pode criar "${cfg.tipoNome}" neste processo.`);
      return 'sem-tipo';
    }
    if (normalizar(nome) !== normalizar(cfg.tipoNome)) {
      d.avisar('erro', `O tipo escolhido nas Configurações ("${cfg.tipoNome}") é outro neste SEI. Escolha o tipo de novo nas Configurações do SEI Pro.`);
      return 'tipo-diferente';
    }
    if (!d.confirmar(`Criar "${nome}" no processo ${protocolo} e pô-lo em primeiro na árvore?`)) return 'cancelado';
    const novo = await d.criar(protocolo, cfg.tipoId);
    const rotulo = `${nome}${novo.numero ? ` ${novo.numero}` : ''}`;
    try {
      if (!novo.id && !novo.numero) throw new Error('o SEI não devolveu o número do documento.');
      await d.porEmPrimeiro(protocolo, novo);
    } catch (e) {
      d.recarregarArvore();
      d.avisar(
        'erro',
        `${rotulo} foi criado no processo ${protocolo}, mas não foi posto em primeiro: ${motivo(e)} Use "Ordenar Árvore do Processo".`,
      );
      return 'criado-fora-de-ordem';
    }
    d.recarregarArvore();
    d.avisar('ok', `${rotulo} criado e posto em primeiro no processo ${protocolo}.`);
    return 'criado';
  } catch (e) {
    d.avisar(
      'erro',
      `O documento "${cfg.tipoNome}" não foi criado${protocolo ? ` no processo ${protocolo}` : ''}: ${motivo(e)} Inclua-o pelo "Incluir Documento".`,
    );
    return 'erro';
  }
}

