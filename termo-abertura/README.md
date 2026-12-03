# Documento de abertura do processo (ex.: Termo de Abertura)

Contribuição do IPPLAM (Instituto de Pesquisa e Planejamento Urbano de Maringá, Município de Maringá/PR),
por Bruno Albuquerque. Ver [CREDITOS.md](../CREDITOS.md). Manual do usuário: [pages/TERMOABERTURA.md](../pages/TERMOABERTURA.md).

Nasceu como o Termo de Abertura do SEI de Maringá (tipo 289, sempre ligado e criado sozinho) e foi
generalizada: qualquer órgão liga a função no painel e escolhe o tipo de documento, a oferta no processo novo (com
os tipos de processo) e/ou um botão na barra do processo, que cria o documento num processo já existente e o põe
em primeiro na árvore. Nada fica fixo no código.

Premissa do SEI Pro: **nenhuma requisição automática ao SEI**. A criação sozinha virou uma oferta de 1 clique; tudo
o que é decidido antes do clique sai do DOM que já está na tela, e depois do clique vai o mínimo ao SEI.

## Opções (painel de configurações, `dataValues`)

| Nome | Controle | Valor |
|---|---|---|
| `docprocessonovo` | chave, **desligada** por padrão | `true` liga |
| `docprocessonovo_tipo` | "Identificar tipo" pelo nº SEI de um documento | `"id\|nome"` do tipo de documento |
| `docprocessonovo_auto` | chave, ligada por padrão (só `false` desliga) | oferta de 1 clique no processo novo |
| `docprocessonovo_processos` | "Identificar tipo" pelo número de um processo, vários | JSON com os nomes dos tipos de processo; ausente = todos |
| `docprocessonovo_botao` | chave, ligada por padrão (só `false` desliga) | botão na barra do processo |

O id cria o documento e o nome confere, na própria tela de tipos da criação, que o id é o mesmo tipo: as
configurações sincronizam entre computadores, e o mesmo id é outro tipo no SEI de outro órgão.

## Como funciona

Content script isolado `dist/js/init_termo_abertura.js`, só na janela de topo. Oferta e botão só com a opção
ligada; a resposta ao "Identificar tipo" do painel, sempre:

- **Árvore da tela** (`src/arvoreTela.ts`). A árvore é lida do DOM do `#ifrArvore` com o `lerArvore` do núcleo
  (como o `arvoreNaTela` do agente), sem requisição. Com pastas fechadas ela não traz todos os documentos
  (`completa: false`); quem precisa de todos pede o `abrir_pastas=1` da própria árvore (1 requisição).
- **Oferta no processo novo** (`oferecerNoProcessoNovo` e `criarNoProcessoNovo` em `src/termo.ts`). O SEI, depois do
  Salvar de `acao=procedimento_gerar`, abre o processo em `acao=procedimento_trabalhar&acao_origem=procedimento_gerar`.
  Nessa chegada, sem requisição, são conferidos: processo já feito (memória local), árvore do processo na tela,
  tipo do processo na lista, documento do tipo já na árvore, sigilo. Passando, um aviso discreto (não bloqueia como
  `confirm`) pergunta "Criar <tipo> neste processo?" com o botão Criar e o X. O Criar relê a árvore da tela e cria.
- **Criação** (`src/criacao.ts`). `criarDocumento` do núcleo (tipo pelo id exato), público, sem texto inicial, com
  a árvore da tela no lugar da pesquisa rápida (`SeiDaTela`). A tela de tipos abre uma vez só: o gancho
  `conferirTipos` do núcleo recebe a lista dela e confere id e nome antes de escolher. O nº SEI do documento novo
  vem do recarregamento da árvore da tela. A fase `enviando` do núcleo (o cadastro saiu e a resposta falhou) vira
  "pode ter sido criado, confira a árvore"; recusa clara do SEI (validação, sessão) é "não foi criado".
- **Botão** (`src/barra.ts`). A barra de ações do processo (`#divArvoreAcoes`) fica num iframe da mesma origem
  (`#ifrConteudoVisualizacao` no SEI 4.1+, `#ifrVisualizacao` antes); o script a alcança pelo `contentDocument` e
  põe o botão logo depois do "Incluir Documento" (`acao=documento_escolher_tipo`), que só a barra do processo tem.
  O ícone é o do próprio "Incluir Documento" com um selo "1". O clique (`criarPeloBotao` em `src/termo.ts`)
  confirma ANTES de qualquer requisição (a decisão sai da árvore da tela; com pastas fechadas, a pergunta cobre os
  dois casos), relê a árvore, cria e põe em primeiro; se o processo já tem um documento do tipo, oferece mover esse
  em vez de criar outro.
- **Ordem da árvore** (`src/ordenar.ts`). Tela "Ordenar Árvore do Processo" (`acao=arvore_ordenar`,
  `#frmArvoreOrdenar`): a lupa `selRelProtocoloProtocolo` recebe a lista com o documento em primeiro e o
  `sbmSalvar` grava. O documento é achado pelo **nº SEI** no texto da opção: o `value` dessa tela é o
  `id_rel_protocolo_protocolo`, não o `id_documento` da árvore. A árvore é relida (recarregamento da tela) para
  conferir, porque a resposta do SEI não diz se gravou. Testado sobre as capturas reais
  `sei-nucleo/tests/fixtures/sei41/p_arvore_ordenar.html` e `arvore_completa.html` (`tests/t-real.ts`).
- **"Identificar tipo" do painel** (`src/identificar.ts`; o lado do painel em `opcoes-pagina/src/identificar.ts`).
  O painel roda isolado do SEI e sem permissão de acessá-lo: ele manda `{ sproIdentificarTipo: { alvo, numero } }`
  às abas (janela de topo), e a aba do SEI responde com a sessão da pessoa e o `host`. Documento: `tipoDoDocumento`
  do núcleo (tela "Alterar Documento", só leitura), que dá id e nome do tipo. Processo: a árvore dá o nome do tipo;
  nº de documento no lugar do número do processo é recusado. Aba numa tela sem a pesquisa rápida responde
  `semBase` e o painel tenta a próxima. Só atende o painel de opções da própria extensão, pela URL do remetente
  (`chrome.runtime.getURL('html/options.html')`; no Firefox o painel numa aba traz `sender.tab`). O controle do
  painel é o tipo `identificar` (`opcoes-pagina/src/config.ts`).

Travas: só a chegada de processo novo; o processo é lembrado como feito (`chrome.storage.local`,
`spro-termo-abertura-feitos`, chave `host:id_procedimento`, últimos 200) só com o resultado: criado, talvez criado
ou oferta dispensada no X; erro antes do envio deixa tentar de novo. Uma criação por página de cada vez (a oferta e
o botão dividem a mesma trava). Tipo de processo fora da lista escolhida não recebe a oferta; árvore que já tem um
documento do tipo não ganha outro (título = nome do tipo seguido de fim, número ou "("; com a lista de tipos da
unidade vista da última vez, `spro-termo-abertura-tipos`, vale o tipo mais longo); o id escolhido tem de ter, na
unidade, o nome gravado (senão nada é criado e a pessoa é avisada); processo sigiloso só recebe um aviso.

## Requisições ao SEI (só depois do clique)

| Fluxo | Requisições |
|---|---|
| Chegada do processo novo (oferta) | 0 |
| Criar da oferta | 4: tela de tipos, "todos os tipos", escolha do tipo, cadastro; mais o recarregamento da árvore da tela |
| Botão, criar | as 4 da criação + tela de ordenar + Salvar = 6; mais 2 recarregamentos da árvore da tela |
| Botão, mover o que já existe | tela de ordenar + Salvar = 2; mais 1 recarregamento da árvore da tela |
| Árvore da tela com pastas fechadas | +1 (`abrir_pastas=1`) a cada leitura completa |

```
npm install
npm run build    # testes + dist/js/init_termo_abertura.js
npm run tipos
```
