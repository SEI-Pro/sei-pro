# controle-processos

A tela de Controle de Processos (`acao=procedimento_controlar`) do SEI Pro em TypeScript, no lugar do `sei-pro.js` legado.
Plano: `docs/superpowers/plans/2026-12-09-arvore-controle-p6-controle-processos.md` (item 4, frente D, decisões 9.1 e 9.2).

Content script `js/init_controle_processos.js`, só na janela de topo e só quando a tela tem as tabelas de processos. Com o
Módulo SEI Pro instalado no servidor, esta cópia cede (`extensaoDeveCeder`); a marca no documento é `data-seipro-controle-processos`.

## O que faz

- **Marcas da lista** (só atributos e classes, sem requisição): especificação acima do número (`especificaprocesso`), nome do
  usuário atribuído no lugar do login (`nomesusuarios`), urgente e, no produto "SEI Pro Lab", trancado. As classes
  (`.especifProc`, `.urgentePro`, `.trancadoPro`) são as do legado, então o CSS antigo vale.
- **Contador da aba** (`contadoricone`): número de processos não visualizados desenhado em canvas no ícone da aba, sem a lib Favico.
- **Barra de ações** (por clique): abrir em nova aba, prazo (abre o `prazos/`), alterar o tipo do processo em lote, marcar como
  não visualizado (andamento + envio à própria unidade), reabertura programada, Ferramentas de PDF, Agente de IA, Estúdio de
  Fluxo e histórico de visitados (os três últimos por eventos/mensagens para os pacotes donos).
- **Acompanhamento especial**: ícone `.acompanhamentoesp_icon` com `data-spro-grupo` (a grade lê o grupo dali). A lista vem do
  cache `dadosAcompanhamentoEspProcessoPro`; sem cache, ninguém busca sozinho.
- **Reabertura programada** (`reaberturaprogramada`, desligada por padrão): a checagem periódica é a única leitura automática
  (uma requisição a `acompanhamento_listar` por período, só com a opção ligada) e só reabre depois de o usuário confirmar.
- `optionsPro.usuarioSistema` (nome do usuário do topo), lido pela revisão do editor.

Fora daqui: coluna Prazos (`prazos/src/pagina/esqueleto.ts`), contentor `#processosSEIPro` (`ordem-paineis/src/container.ts`),
grupo de acompanhamento e `configDataRecebimentoPro` na grade (`grade-controle/`), Shift na lista (`telas-sei/`).

## Apagado do legado

Agrupar, filtro, quadro (Kanban), CSV, remover paginação, tablesorter, a cadeia do iframe oculto e as 66 funções do
`sei-functions-pro.js` que só o Controle chamava. O `sei-pro.js` ficou com 96 linhas (seletor das caixas, cronômetro de
depuração, seleção em lote da tabela de Ações em Lote e `initReloadModalLink`); o `init.js` ainda o carrega porque deriva dele o
endereço da extensão.

## Comandos

```sh
npm run verificar   # testes (linkedom)
npm run tipos
npm run build       # verificar + gera dist/js/init_controle_processos.js (só ASCII)
```
