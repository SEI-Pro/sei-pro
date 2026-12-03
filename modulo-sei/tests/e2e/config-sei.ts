// Liga e desliga a IA do modulo no ConfiguracaoSEI.php do sei5-local SO durante os testes, e o devolve byte a byte.
//
// O caminho vem de SEIPRO_E2E_CONFIG_SEI (o config/ConfiguracaoSEI.php do sei5-local, montado no container como
// arquivo unico). Sem a variavel, os testes que precisam de IA sao pulados.
//
// Cuidados:
//  - copia de seguranca byte a byte ao lado do arquivo (<arquivo>.bak-seipro-e2e-<data>), com as datas originais; so e
//    apagada depois de a restauracao ser conferida byte a byte;
//  - escreve sempre NO MESMO arquivo (mesmo inode): o bind mount de arquivo unico do Docker segue o inode;
//  - o trecho provisorio fica entre marcas; arquivo que ja as tem (restauracao interrompida) e recusado;
//  - depois de cada escrita espera o opcache revalidar (opcache.revalidate_freq=2 no sei5-local).
import { copyFile, readFile, rm, stat, utimes, writeFile } from "node:fs/promises";

export const CONFIG_SEI = process.env.SEIPRO_E2E_CONFIG_SEI ?? "";
const MARCA_INICIO = "// seipro-e2e-inicio";
const MARCA_FIM = "// seipro-e2e-fim";
const ANCORA = /(public function getArrConfiguracoes\(\)\s*\{[\s\S]*?return array\(\s*\n)/;
const ESPERA_OPCACHE = 3500;

export interface VarianteIA {
  /** Url do provedor (vista de dentro do container). */
  url: string;
  chave: string;
  /** MdSeiPro/Ativo (padrao: ausente = ativo). */
  ativo?: boolean;
  /** Arquivo do registro de uso, dentro do container. */
  logUso?: string;
  maxPorUsuario?: number;
  /** Modelos do orgao (padrao: MODELOS, os do provedor falso). */
  modelos?: { padrao: ModeloIA; auxiliar: ModeloIA };
}

export interface ModeloIA {
  id: string;
  nome: string;
  imagem?: boolean;
}

export const MODELOS: { padrao: ModeloIA; auxiliar: ModeloIA } = {
  padrao: { id: "modelo-falso", nome: "Modelo falso do e2e", imagem: true },
  auxiliar: { id: "modelo-aux", nome: "Modelo auxiliar do e2e" },
};

const php = (s: string) => `'${s.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;

/** O trecho provisorio (ASCII; o arquivo do SEI e ISO-8859-1). */
export function trechoIA(v: VarianteIA | null, ativo?: boolean): string {
  const linhas = [`        ${MARCA_INICIO} (provisorio: o teste restaura o arquivo)`, "        'MdSeiPro' => array("];
  if (ativo === false || v?.ativo === false) linhas.push("            'Ativo' => false,");
  if (v) {
    const { padrao, auxiliar } = v.modelos ?? MODELOS;
    const modelo = (m: ModeloIA) =>
      `                    ${php(m.id)} => array('nome' => ${php(m.nome)}${m.imagem ? ", 'imagem' => true" : ""}),`;
    linhas.push(
      "            'IA' => array(",
      `                'Url' => ${php(v.url)},`,
      `                'Chave' => ${php(v.chave)},`,
      "                'Modelos' => array(",
      modelo(padrao),
      modelo(auxiliar),
      "                ),",
      `                'ModeloPadrao' => ${php(padrao.id)},`,
      `                'ModeloAuxiliar' => ${php(auxiliar.id)},`,
      ...(v.logUso ? [`                'LogUso' => ${php(v.logUso)},`] : []),
      ...(v.maxPorUsuario ? [`                'MaxSimultaneasPorUsuario' => ${v.maxPorUsuario},`] : []),
      "            ),",
    );
  }
  linhas.push("        ),", `        ${MARCA_FIM}`, "");
  return linhas.join("\n");
}

export class ConfiguracaoProvisoria {
  private original: Buffer | null = null;
  private datas: { atime: Date; mtime: Date } | null = null;
  copia = "";

  constructor(readonly caminho = CONFIG_SEI) {}

  /** Le o original e grava a copia de seguranca. */
  async preparar(): Promise<void> {
    if (!this.caminho) throw new Error("SEIPRO_E2E_CONFIG_SEI nao definido");
    const bytes = await readFile(this.caminho);
    if (bytes.includes(MARCA_INICIO)) {
      throw new Error(
        `${this.caminho} ja tem o trecho provisorio de um teste interrompido: restaure a copia *.bak-seipro-e2e-* antes de rodar`,
      );
    }
    if (!ANCORA.test(bytes.toString("latin1"))) throw new Error(`${this.caminho}: nao achei "return array(" em getArrConfiguracoes`);
    const s = await stat(this.caminho);
    this.original = bytes;
    this.datas = { atime: s.atime, mtime: s.mtime };
    this.copia = `${this.caminho}.bak-seipro-e2e-${new Date().toISOString().replace(/[:.]/g, "-")}`;
    await copyFile(this.caminho, this.copia);
    await utimes(this.copia, s.atime, s.mtime);
  }

  /** Escreve o original com o trecho (null = o original sem nada). */
  async aplicar(v: VarianteIA | null, opcoes: { ativo?: boolean } = {}): Promise<void> {
    if (!this.original) throw new Error("preparar() antes de aplicar()");
    const texto = this.original.toString("latin1");
    const novo = v || opcoes.ativo === false ? texto.replace(ANCORA, (m) => m + trechoIA(v, opcoes.ativo)) : texto;
    await writeFile(this.caminho, Buffer.from(novo, "latin1"));
    await new Promise((r) => setTimeout(r, ESPERA_OPCACHE));
  }

  /** Devolve o original (mesmo inode, mesmas datas) e confere byte a byte; so entao apaga a copia. */
  async restaurar(): Promise<void> {
    if (!this.original || !this.datas) return;
    await writeFile(this.caminho, this.original);
    await utimes(this.caminho, this.datas.atime, this.datas.mtime);
    const agora = await readFile(this.caminho);
    const copia = await readFile(this.copia);
    if (!agora.equals(this.original) || !copia.equals(this.original)) {
      throw new Error(`restauracao de ${this.caminho} nao confere: a copia ficou em ${this.copia}`);
    }
    await rm(this.copia);
    this.original = null;
    await new Promise((r) => setTimeout(r, ESPERA_OPCACHE));
  }
}
