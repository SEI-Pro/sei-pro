# Mapa do legado do SEI Pro: encerrado

Atualizado em 24/12/2026 (fim do legado, plano 8). **Não há mais código legado na extensão:** todo `.js`/`.mjs` de `dist/`
é gerado de um pacote TypeScript ou é biblioteca de terceiros. Desenho e planos:
`docs/superpowers/specs/2026-12-22-fim-do-legado-design.md` e `docs/superpowers/plans/`. A história anterior deste mapa
está no git.

## Onde mora cada coisa

| Pacote | O que faz | Sai em `dist/` |
|---|---|---|
| `acoes-lote` | Ações em lote | `js/init_acoes_lote.js`, `js/acoes-lote/` |
| `agente-ia` | Agente de IA e Estúdio de fluxos | `js/init_agente.js`, `js/sei-pro-agente-editor.js`, `js/agente/`, `js/estudio/` |
| `anotacoes-controle` | anotações no Controle de Processos | `js/init_anotacoes_controle.js` |
| `aviso-atribuicao` | aviso de processo atribuído | `js/init_aviso_atribuicao.js`, `js/aviso-atribuicao-bg.js` |
| `barra-documento` | barra de ações da visualização do documento | `js/init_barra_documento*.js` |
| `base-conhecimento` | Base de Conhecimento em pastas (só Lab) | `js/init_base_conhecimento.js`, `js/base-conhecimento/` |
| `blocos-assinatura` | retorno de blocos na inclusão | `js/init_blocos_assinatura.js` |
| `carregadores` | proteção de sessão, senha no login, aviso de cópias, service worker | `background.js`, `js/protecao-sessao.js`, `js/init_pwd.js`, `js/aviso_copias.js` |
| `comparador-documentos` | Comparador de documentos | `js/init_comparador.js`, `js/comparador/` |
| `controle-processos` | tela de Controle de Processos | `js/init_controle_processos.js` |
| `demandas` | Gestor de demandas | `js/init_demandas.js`, `js/demandas/` |
| `documentos-lote` | Documentos em lote | `js/init_documentos_lote.js`, `js/documentos-lote/` |
| `editor` | editor de documentos | `js/init_editor.js`, `js/editor/` |
| `envio-documentos` | envio de documentos externos | `js/init_envio_documentos.js` |
| `estilo-avancado` | tema do SEI e da tela de login | `js/init_estilo*.js`, `js/estilo-avancado/` |
| `exportar-documento` | exportação para DOCX e Google Docs | `js/lib/sei-pro-exportar-doc.js` |
| `favoritos` | Monitorados (favoritos) | `js/init_favoritos.js`, `js/favoritos/` |
| `ferramentas-pdf` | Ferramentas de PDF | `js/init_ferramentaspdf.js`, `js/sei-pro-ferramentaspdf.js`, `js/ferramentas-pdf/`, `vendor/ferramentas-pdf/` |
| `grade-controle` | Novo Controle de Processos (grade e quadro) | `js/init_grade_controle.js` |
| `historico` | histórico de processos visitados | `js/init_historico.js`, `js/historico/` |
| `link-permanente` | link permanente | `js/init_link_permanente.js`, `js/link-permanente/` |
| `menu-suspenso` | menu lateral suspenso | `js/init_menu_suspenso.js` |
| `modelo-limpo` | documento a partir de modelo no SEI 5 | `js/init_modelo_limpo.js`, `js/modelo-limpo-pagina.js` |
| `opcoes-pagina` | página de opções | `html/options.js` |
| `ordem-paineis` | ordem dos painéis do Controle | `js/init_ordem_paineis.js` |
| `pesquisa-rapida` | filtro nas tabelas e na árvore | `js/init_pesquisa_rapida.js` |
| `ponte-config` | versão do SEI, configuração e scripts de página | `js/ponte-config*.js` |
| `prazos` | controle de prazos | `js/init_prazos.js` |
| `processo` | árvore do processo: painéis, menu, capa, histórico | `js/init_processo_arvore.js`, `js/init_processo_capa.js` |
| `processos-lote` | Processos em lote | `js/init_processos_lote.js`, `js/processos-lote/` |
| `projetos` | Gestor de projetos (Gantt) | `js/init_projetos.js`, `js/projetos/` |
| `sei-comum` | peças comuns; relés do Firefox | `js/ponte-firefox.js`, `js/escolher-arquivo.js` (`build-rele.mjs`) |
| `sei-nucleo` | biblioteca de leitura e escrita no SEI | nada: é importado pelos outros |
| `tabela-colunas` | tabela com colunas em % no editor | `js/modules/editor/tabela-colunas.js` |
| `telas-sei` | ajustes nas telas do SEI e menu | `js/init_telas_sei.js` |
| `termo-abertura` | documento de abertura do processo | `js/init_termo_abertura.js` |
| `visualizacao-zip` | pré-visualizador de ZIP | `js/init_visualizacao_zip.js` |
| `modulo-sei` | Módulo SEI Pro (PHP): empacota o `dist/` para o servidor do SEI | nada em `dist/` (`modulo-sei/saida/`) |

## O que resta de terceiros

Ver `docs/bibliotecas-terceiros.md`. O jQuery e o jQuery UI que o código ainda encontra são os **da página do SEI**; a
extensão não leva os dela.

## Regras de empacotamento que continuam valendo

- A fonte da verdade é o `dist/manifest.json` (Lab, MV3): todo pacote sai dele inteiro, sem escolher content scripts à mão.
- Módulo só do Lab: Base de Conhecimento. A receita do oficial tira o `js/init_base_conhecimento.js` e o
  `js/base-conhecimento/` (no Firefox, `SO_LAB` em `tools/gerar-pacote-firefox.mjs`).
- Firefox: `node tools/gerar-pacote-firefox.mjs <versão> [--oficial] [--saida <pasta>] [--zip]`. Copia o `dist/` da árvore de
  trabalho: gerar no mesmo commit das fontes, com a árvore limpa.
- Fontes da AMO: `bash tools/pacote-fontes-amo/gerar.sh [--docker]`, sempre a partir do HEAD. Pacote TypeScript novo que
  gere para `dist/` tem de entrar na lista do `gerar.sh` e do `build.sh` (o `gerar.sh` falha se faltar).
- Módulo: `cd modulo-sei && npm install && npm run verificar && npm run build`, com a árvore limpa.
- `release/` guarda os zips publicados: não sobrescrever com pacote de teste.
- `tools/` e `tests/` são locais (fora do git): cada máquina tem a sua cópia.
- A sondagem `js/sei-functions-pro.js` em `carregadores/src/aviso-copias` é intencional (acha instalações antigas).

## Pendências conhecidas (24/12/2026)

- A opção **Ativar debug** (`debugpage`) continua na página de opções, mas nenhum código a lê. Remover ou religar.
- Marcas no `<html>` sem leitor: `data-seipro-processo-menu`, `-gantt` e `-aviso`, `data-seipro-favoritos`,
  `data-seipro-demandas` e `data-seipro-projetos`.
- O evento `spro-processo-personalizar-abrir` (`processo/`) tem ouvinte e não tem quem o dispare.
- Sobras de compatibilidade a auditar: `STUBS_INFRA` e o global `idEditor` no `editor/`, e os seletores `.ui-*` do
  `dist/css/sei-pro.css` e do `estilo-avancado/`.
- GIFs de `pages/MENURAPIDO.md` e `pages/INFOARVORE.md` ainda mostram o modal antigo de personalização.
