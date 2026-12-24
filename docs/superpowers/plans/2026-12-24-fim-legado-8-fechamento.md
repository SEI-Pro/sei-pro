# Fim do legado, plano 8: fechamento

**Goal:** documentos, ferramentas e pacotes passam a descrever o que existe depois do corte, e os três pacotes de
distribuição (Firefox, fontes da AMO, módulo) são gerados e conferidos.

**Spec:** `docs/superpowers/specs/2026-12-22-fim-do-legado-design.md` (6.1, linha 8; 4, meta 3).

**Base:** `063290c1`. Levantamento com arquivo e linha: relatório do mapeamento (itens B1-B7, C1, C2, seções 2 a 6).

## Restrições

- Trabalhar só na worktree `~/worktrees/sei-pro-legado-8`, branch `feat/fim-legado-8`. Outra sessão tem trabalho sem
  commit em `editor/` e `dist/js/editor/pagina.js` no clone principal: não ler de lá, não tocar.
- Não mudar comportamento da extensão. Comentário de código pode mudar; se o bundle gerado mudar além de comentário
  ou de hash de chunk, parar e relatar.
- Nada de `package-lock.json` em commit. Sem push.
- `release/` do clone principal tem os zips publicados da 3.9.8: **não sobrescrever**. Pacotes de teste saem na
  worktree ou no scratchpad.
- `tools/` e `tests/` são locais (ignorados pelo git). Nada se apaga: o obsoleto é **movido** para
  `~/worktrees/arquivo-fim-do-legado/{tools,tests}/`, mantendo os caminhos. A mudança só é repetida no clone principal
  depois da integração.
- `carregadores/src/aviso-copias` continua sondando `js/sei-functions-pro.js` (achar instalações antigas).

## Tarefa 1: fontes da AMO

- `tools/pacote-fontes-amo/gerar.sh` e `build.sh`: incluir `barra-documento`, `controle-processos`,
  `envio-documentos`, `ponte-config`, `telas-sei`.
- Guarda nova em `gerar.sh`: falha, citando o nome, se um arquivo de `dist/` com marcador "GERADO por" vier de um
  pacote fora da lista (ou se um diretório com `build.mjs` que escreve em `dist/` estiver fora; `modulo-sei` e
  `sei-nucleo` são exceções). Provar: tirar um nome da lista faz falhar.
- Tirar o que só servia ao `--sem-fora-do-escopo`: flags no `package-firefox.sh`, `npm ci` de `tests/`,
  `tests-package.json`, o `cp` de `fora-do-escopo.json` (`gerar.sh:51`) e os blocos ligados a ele.
- Reescrever `README-AMO.txt` (em inglês) para o estado atual: nenhum JavaScript escrito à mão no pacote; lista das
  bibliotecas de terceiros aponta para `docs/bibliotecas-terceiros.md`.
- Rodar `bash tools/pacote-fontes-amo/gerar.sh` (com `--docker` se o Docker estiver ativo). A conferência do `dist/`
  precisa passar; se `pdf.worker` ou outro terceiro divergir, relatar o arquivo e o motivo, sem mascarar.

## Tarefa 2: ferramentas e testes obsoletos

- Arquivar os codemods e portões do `dist/js` escrito à mão: `tools/{args-vazios,chamadores-fora,conferir-modos,
  converter-handlers,converter-insercoes,inventario-acoes,paridade-acoes,produtores-pendentes,strip-monolith-fns,
  escape-nonascii,check-dom-injection,referencias-legado}.mjs`, `trocar-linha.py`, `trocar-parses.py`, `linhas.sh`,
  `fora-do-escopo.json` e os `lib/` que só eles importam. Antes de mover cada um, `grep` por quem o importa ou chama;
  quem tiver chamador vivo fica.
- `tests/legado`, `tests/dom-seguro`, `tests/ferramentas`: rodar cada arquivo; o que falha por arquivo apagado ou
  testa ferramenta arquivada vai para o arquivo; o que passa e ainda testa algo vivo fica.
- `tools/conferir-bibliotecas/{conferir,sem-cabecalho,restantes}.mjs`: tirar as entradas de arquivos inexistentes.
  `node tools/conferir-bibliotecas/conferir.mjs` termina sem "erro" de arquivo ausente.
- `dist/jsconfig.json`: apagar se nada o referencia.

## Tarefa 3: documentos

- `docs/mapa-do-legado.md`: reescrever curto. Encerrado; onde mora cada coisa (tabela de todos os pacotes); o que
  resta de terceiros; regras de empacotamento que continuam valendo; pendências reais (as que este plano relatar).
- `docs/bibliotecas-terceiros.md`: reescrever só com o que existe em `dist/` (11 arquivos `.js`/`.mjs`, CSS e fontes
  conferidos no disco), com versão e origem de cada um.
- `processo/README.md`: seções "Cessão do legado" e "O que sobra no legado" e as demais frases no presente sobre
  arquivos apagados. Relatos datados ficam.
- `CREDITOS.md:28` (apontar para o módulo TS que tem a função hoje), `modulo-sei/README.md` (`npm install`, l.28,
  36, 76), `telas-sei/README.md:30`, `controle-processos/README.md:47`, `editor/README.md:5-6,85-86`.
- Comentários no presente sobre o legado (seção C2 do levantamento): corrigir a frase. Não apagar atributos `data-*`
  nem código; se algum atributo ficou sem leitor, listar no relatório.
- Ajuda: `pages/REMOVEPAGINACAO.md` cita o histórico do processo. `pages/DEBUGPAGE.md`: conferir no código se a opção
  `debugpage` ainda é lida e faz o que o texto diz; corrigir o texto se o comportamento for outro e claro, e relatar
  se a opção ficou morta (remover é decisão do Pedro).

## Tarefa 4: pacotes

- Firefox: `node tools/gerar-pacote-firefox.mjs 3.9.8 --oficial --saida <scratchpad>/firefox --zip`, conferindo antes
  no código onde o `--zip` grava; o zip não pode cair sobre o publicado. Sai com 0.
- Módulo: `cd modulo-sei && npm install && npm run verificar && npm run build`, com a árvore limpa (depois do commit).
- Conferir no zip do módulo que os scripts injetados levam `?v<versão>`.

## Verificação

- `npm run verificar` nos pacotes cujo fonte mudou; `modulo-sei`: `verificar-legados.ts` e `verificar-pacote.ts`.
- `git diff 063290c1 --stat` sem arquivo de `dist/` alterado além de `jsconfig.json` e de bundles com mudança só de
  comentário.
- Ao vivo (agente separado): zip Firefox carregado pelo `geckodriver` contra SEI 5 e 3 locais; pacote do módulo
  instalado num SEI local livre, se houver um contêiner que não esteja em uso por outra sessão.
- Um commit (ou dois: ferramentas/pacotes e documentos), só com arquivos versionados.
