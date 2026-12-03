/**
 * Criação do documento pelo `criarDocumento` do núcleo, com o mínimo de requisições:
 * - a árvore é a da tela (nada de pesquisa rápida nem `procedimento_visualizar`): `SeiDaTela`;
 * - a tela de tipos abre uma vez só, e id e nome são conferidos nela mesma (`conferirTipos`) antes de escolher;
 * - o nº SEI do documento novo não é relido aqui: vem do recarregamento da árvore da tela, que acontece de
 *   qualquer forma depois de criar.
 *
 * Requisições: tela de tipos (GET), "todos os tipos" (POST, quando a tela abre só com os mais usados), escolha do
 * tipo (POST) e cadastro (POST) = 4.
 */

import type { Arvore } from '../../sei-nucleo/src/dominio/arvore';
import { criarDocumento, type TipoDocumento } from '../../sei-nucleo/src/dominio/documento';
import { Sei } from '../../sei-nucleo/src/sei';
import { ErroSei } from '../../sei-nucleo/src/sessao/erros';
import type { DependenciasHttp, Pagina } from '../../sei-nucleo/src/sessao/http';
import { type Config, conferirTipos, ErroTermo } from './termo';

/**
 * O núcleo com a árvore da tela no lugar da pesquisa rápida + `procedimento_visualizar`: o `criarDocumento` pede
 * a árvore (para o link de "Incluir Documento") e, depois do cadastro, relê a árvore só para achar o nº SEI. As
 * duas vezes recebem a árvore que já está na tela.
 */
export class SeiDaTela extends Sei {
  constructor(
    base: string,
    viva: (() => Pagina | null) | null,
    private readonly naTela: Arvore,
    deps?: DependenciasHttp,
  ) {
    super(base, viva, deps);
  }

  override async arvore(): Promise<Arvore> {
    return this.naTela;
  }
}

const recusado = (e: unknown) => e instanceof ErroSei && (e.codigo === 'SEI_VALIDACAO' || e.codigo === 'SEI_SESSAO_EXPIRADA');

export interface OpcoesCriacao {
  base: string;
  viva: (() => Pagina | null) | null;
  /** Recebe os tipos da unidade vistos na tela de tipos (para a memória local). */
  aoVerTipos?: (tipos: TipoDocumento[]) => void;
  deps?: DependenciasHttp;
}

/**
 * Cria o documento do tipo escolhido no processo da árvore `arv` (a da tela). Lança `ErroTermo` nos desfechos
 * conhecidos: `sem-tipo`, `tipo-diferente` (nada foi enviado) e `talvez-criado` (o cadastro saiu e a resposta
 * falhou).
 */
export async function criarNaTela(cfg: Config, arv: Arvore, o: OpcoesCriacao): Promise<{ id: string; nome: string }> {
  const sei = new SeiDaTela(o.base, o.viva, arv, o.deps);
  const cadastro: { fase: 'antes' | 'enviando' | 'enviado'; id: string } = { fase: 'antes', id: '' };
  let nome = cfg.tipoNome;
  try {
    await criarDocumento(
      sei,
      arv.protocolo,
      {
        tipo: cfg.tipoId,
        tipoId: cfg.tipoId,
        nivel: 'publico',
        conferirTipos: (tipos) => {
          o.aoVerTipos?.(tipos);
          nome = conferirTipos(cfg, tipos);
        },
        acompanharCadastro: (f) => {
          cadastro.fase = f.fase;
          if (f.fase === 'enviado') cadastro.id = f.idDocumento;
        },
      },
      { aplicar: true },
    );
    return { id: cadastro.id, nome };
  } catch (e) {
    // O SEI confirmou a criação e só o que veio depois falhou: o documento existe.
    if (cadastro.fase === 'enviado') return { id: cadastro.id, nome };
    // O cadastro saiu e a resposta não veio (ou não provou o sucesso): o documento pode existir. Recusa clara do
    // SEI (validação da tela, sessão encerrada) quer dizer que nada foi gravado.
    if (cadastro.fase === 'enviando' && !recusado(e)) throw new ErroTermo('talvez-criado', e instanceof Error ? e.message : String(e));
    throw e;
  }
}
