# Documento de abertura do processo (ex.: Termo de Abertura)

Contribuição do IPPLAM (Instituto de Pesquisa e Planejamento Urbano de Maringá, Município de Maringá/PR),
por Bruno Albuquerque. Ver [CREDITOS.md](../CREDITOS.md). Manual do usuário: [pages/TERMOABERTURA.md](../pages/TERMOABERTURA.md).

Nasceu como o Termo de Abertura do SEI de Maringá (tipo 289, sempre ligado) e foi generalizada: qualquer
órgão liga a função no painel e escolhe o tipo de documento, a criação automática em todo processo novo (com os
tipos de processo) e/ou um botão na barra do processo, que cria o documento num processo já existente e o põe em
primeiro na árvore. Nada fica fixo no código.

## Opções (painel de configurações, `dataValues`)

| Nome | Controle | Valor |
|---|---|---|
| `docprocessonovo` | chave, **desligada** por padrão | `true` liga |
| `docprocessonovo_tipo` | "Identificar tipo" pelo nº SEI de um documento | `"id\|nome"` do tipo de documento |
| `docprocessonovo_auto` | chave, ligada por padrão (só `false` desliga) | criação automática |
| `docprocessonovo_processos` | "Identificar tipo" pelo número de um processo, vários | JSON com os nomes dos tipos de processo; ausente = todos |
| `docprocessonovo_botao` | chave, ligada por padrão (só `false` desliga) | botão na barra do processo |

O id cria o documento e o nome confere, na hora, que o id é o mesmo tipo: as configurações sincronizam entre
computadores, e o mesmo id é outro tipo no SEI de outro órgão.

## Como funciona

Content script isolado `dist/js/init_termo_abertura.js`, só na janela de topo. Criação e botão só com a opção
ligada; a resposta ao "Identificar tipo" do painel, sempre:

- **Criação.** O SEI, depois do Salvar de `acao=procedimento_gerar`, abre o processo em
  `acao=procedimento_trabalhar&acao_origem=procedimento_gerar`. Essa chegada dispara a criação
  (`src/termo.ts`), pelo `criarDocumento` do `sei-nucleo` (tipo pelo id exato), público, sem texto inicial.
  Depois a árvore da tela é recarregada e um aviso mostra o nº SEI.
- **Botão** (`src/barra.ts`). A barra de ações do processo (`#divArvoreAcoes`) fica num iframe da mesma origem
  (`#ifrConteudoVisualizacao` no SEI 4.1+, `#ifrVisualizacao` antes); o script a alcança pelo `contentDocument` e
  põe o botão logo depois do "Incluir Documento" (`acao=documento_escolher_tipo`), que só a barra do processo tem.
  O ícone é o do próprio "Incluir Documento" com um selo "1". O clique (`criarPeloBotao` em `src/termo.ts`)
  confirma, cria e põe em primeiro; se o processo já tem um documento do tipo, oferece mover esse em vez de criar
  outro.
- **Ordem da árvore** (`src/ordenar.ts`). Tela "Ordenar Árvore do Processo" (`acao=arvore_ordenar`,
  `#frmArvoreOrdenar`): a lupa `selRelProtocoloProtocolo` recebe a lista com o documento em primeiro e o
  `sbmSalvar` grava. A árvore é relida para conferir, porque a resposta do SEI não diz se gravou. Testado sobre a
  captura real `sei-nucleo/tests/fixtures/sei41/p_arvore_ordenar.html` (`tests/t-real.ts`).
- **"Identificar tipo" do painel** (`src/identificar.ts`; o lado do painel em `opcoes-pagina/src/identificar.ts`).
  O painel roda isolado do SEI e sem permissão de acessá-lo: ele manda `{ sproIdentificarTipo: { alvo, numero } }`
  às abas (janela de topo), e a aba do SEI responde com a sessão da pessoa. Documento: `tipoDoDocumento` do núcleo
  (tela "Alterar Documento", só leitura), que dá id e nome do tipo. Processo: a árvore dá o nome do tipo; nº de
  documento no lugar do número do processo é recusado. Só atende mensagem da própria extensão (sem `sender.tab`).
  O controle do painel é o tipo `identificar` (`opcoes-pagina/src/config.ts`).

Travas: só a chegada de processo novo; o processo é marcado como feito antes de criar
(`chrome.storage.local`, `spro-termo-abertura-feitos`, últimos 200), então F5 ou outra aba não repetem; tipo de
processo fora da lista escolhida não recebe o documento; árvore que já tem um documento do tipo não ganha
outro; o id escolhido tem de ter, na unidade, o nome gravado (senão nada é criado); processo sigiloso só
recebe um aviso.

```
npm install
npm run build    # testes + dist/js/init_termo_abertura.js
npm run tipos
```
