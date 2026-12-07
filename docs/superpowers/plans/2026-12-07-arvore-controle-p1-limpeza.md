# Árvore/Controle — Plano 1: limpeza sem porte — Plano de implementação

> **Para agentes:** SUB-SKILL OBRIGATÓRIA: superpowers:subagent-driven-development (recomendada) ou
> superpowers:executing-plans, tarefa por tarefa. Passos em caixas (`- [ ]`) para acompanhar.
>
> Os títulos `### Task N` ficam em inglês de propósito: as ferramentas de execução do plano os exigem.

**Objetivo:** apagar do legado o que já não tem uso (funções mortas e as cobertas da árvore) e, com isso, cortar duas
requisições automáticas ao SEI sem consumidor: o POST `procedimento_paginar` a cada pasta aberta e o GET
`andamento_marcador_gerenciar` a cada carga da árvore.

**Arquitetura:** só remoção em `dist/js` escrito à mão, guiada por uma ferramenta nova de referências (acorn) que prova que
nada restou chamando o que saiu. Cada grupo removido entra numa lista de teste (`tests/legado/limpeza-arvore-controle.test.mjs`)
que reprova se a função voltar ou se sobrar chamador. Nenhum código novo de funcionalidade.

**Stack:** JavaScript legado (jQuery, mundo da página), Node `node:test`, acorn (já em `tests/node_modules`).

**Spec:** `docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md` (frente A, plano 1 da seção 10).
Inventário função a função: `docs/superpowers/specs/2026-12-07-arvore-controle-inventario.md` (anexos A, B, C e D).

## Restrições globais

- "Use o DOM do SEI, sem requisições extras."
- "Em dist/js escrito à mão, acento só como \uXXXX." Conferir com `node tools/escape-nonascii.mjs --check <arquivo>`.
- "Nada de innerHTML com dado do SEI."
- "Nunca git add -A." Adicionar só os arquivos da tarefa, pelo nome.
- "Português do Brasil" em comentários, mensagens de commit e documentos.
- Um commit por tarefa concluída; sem push. Rodapé do commit: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Trabalhar só na worktree deste plano (`.claude/worktrees/feat+arvore-controle-limpeza`, branch
  `feat/arvore-controle-limpeza`, a partir da `master`). Nunca entrar em `.claude/worktrees/feat+legado-legis-zip` (outra
  sessão; ela mexe em `init.js`, `dist/manifest.json`, `sei-functions-pro.js` e no mapa: tocar o mínimo nesses arquivos).
- `tests/` e `tools/` são ignorados pelo git (repositório público): existem só no clone principal. Na worktree são links
  simbólicos para lá. Testes e ferramentas novos ficam locais e **não entram em commit**; os commits levam só `dist/js` e
  `docs`. A Tarefa 1 não tem commit.
- Remover função = apagar a declaração inteira pelo intervalo do acorn (`start`/`end`), mais a linha em branco que a
  segue. Nunca por regex de chaves. `tools/strip-monolith-fns.mjs` não serve (deixa comentário-ponteiro).
- Não apagar o que o Atividades/Prescrições/Projetos ainda chamam (seção 7 da spec): `togglePanelDadosArvore`,
  `sticknoteEdit`, `sticknoteUpdate` e o que eles alcançam, `initAtividadesProcesso`, `initPanelPrescricaoProcesso`,
  jquery.toolbar no `init_arvore.js`.
- Não apagar `htmlCruPro` nem `literalInlinePro` do `sei-functions-pro.js` (ficam órfãs, mas são vocabulário das
  ferramentas do DOM seguro: `tests/ferramentas/fora-do-escopo.test.mjs` usa `literalInlinePro`).
- "COBERTA" vale para todo pacote futuro (regra 4.1 do mapa; os manifests de marca são congelados e ignorados pelo git).

## Foco da revisão

1. **Árvore dentro do iframe oculto `#frmCheckerProcessoPro`**: o boot da árvore roda lá também; depois da limpeza, nada
   pode lançar erro nesse quadro (conferido no console do quadro oculto, Tarefa 6).
2. **Pasta fechada aberta depois** (SEI 4.1, `#ifrPasta`): numeração, duas linhas e não assinados continuam reaplicados
   nos documentos que chegam (Tarefa 6, comparando com a linha de base).
3. **Colisão de nomes no quadro da árvore**: sem as cópias de `sei-pro-arvore.js`, `encodeUrlUploadArvore` e
   `loadStyleDesign` passam a vir sempre do `sei-functions-pro.js` carregado no mesmo quadro (Tarefa 4 compara os corpos).
4. **Servidor do Atividades configurado**: `togglePanelDadosArvore`, `sticknoteEdit` e `sticknoteUpdate` continuam
   declaradas (teste da Tarefa 3).
5. **Menu cedido**: o tooltip de assinatura (`getTooltipOnSign`), o CSS do `#divMsgClipboard` (`initCSSArvore`) e a carga de
   `selectedItensPanelArvore` (`loadSelectedItensPanelArvorePro`) continuam rodando com `menurapido`, agora chamados
   direto pelo boot (teste da Tarefa 2 e Tarefa 6).

---

### Task 1: ferramenta de referências no legado

Serve a este plano e aos 8 seguintes (seção 11 da spec: "nenhum chamador restante").

**Arquivos:**
- Criar: `tools/lib/referencias-legado.mjs`
- Criar: `tools/referencias-legado.mjs` (linha de comando)
- Criar: `tests/ferramentas/referencias-legado.test.mjs`

**Interfaces (produz):**
- `ARQUIVOS_LEGADO(raiz: URL|string): string[]` — caminhos relativos a `dist/` dos arquivos escritos à mão:
  `js/sei-*.js` de primeiro nível, `js/init.js`, `js/init_all.js`, `js/init_arvore.js`, `js/init_visualizacao.js`,
  `js/init_visualizacao_html.js`.
- `declaradas(fonte: string): Map<string, number>` — nome → linha de cada declaração de função de topo
  (`function x(){}` e `var x = function(){}`).
- `referencias(fonte: string, nome: string): number[]` — linhas em que `nome` aparece como identificador (inclusive
  `parent.nome`, `contentWindow.nome`, `window.nome`), ou dentro de string/template como palavra inteira (pega
  `data-spro-click="nome"` e `'nome('`). Não conta comentários nem o próprio nome da declaração.
- `restantes(raiz, apagadas: Array<{arquivo: string, nome: string}>): { declaradas: Array<{arquivo, nome, linha}>,
  chamadores: Array<{arquivo, nome, linha}> }` — `declaradas`: a função ainda existe no arquivo de onde saiu;
  `chamadores`: referências em qualquer arquivo legado a um nome que já não está declarado em nenhum arquivo legado.
- CLI: `node tools/referencias-legado.mjs js/sei-pro-arvore.js:nomeA js/sei-pro.js:nomeB` imprime as duas listas; sai
  com código 1 se alguma não estiver vazia.

- [ ] **Passo 1: escrever os testes que falham** em `tests/ferramentas/referencias-legado.test.mjs`, com fontes
  inline:
  - `referencias` acha `foo()`, `parent.foo()`, `$('#x')[0].contentWindow.foo`, `'<a data-spro-click="foo">'`,
    `` `foo(${a})` `` e `"foo"` sozinho na string; não acha `// foo()`, `/* foo */`, `foobar()` nem a declaração
    `function foo(){}`.
  - `declaradas` devolve `foo` e `bar` para `function foo(){}\nvar bar = function(){};` e não devolve funções internas.
  - `restantes` com dois arquivos temporários: nome apagado de A e ainda declarado em B → nenhum chamador reportado;
    nome apagado de todos e citado em B → chamador reportado com arquivo e linha.
- [ ] **Passo 2:** `cd tests && node --test ferramentas/referencias-legado.test.mjs` → FALHA (módulo inexistente).
- [ ] **Passo 3:** implementar `tools/lib/referencias-legado.mjs` (acorn como em `tools/lib/fora-do-escopo.mjs`:
  `createRequire(new URL('../../tests/package.json', import.meta.url))`) e o CLI.
- [ ] **Passo 4:** o mesmo comando → PASSA. E `node tools/referencias-legado.mjs js/sei-pro.js:getTableDistribAutomatica`
  na `master` atual → código 0 (já sem chamador; é a linha de base da Tarefa 5).
- [ ] **Passo 5: commit** — `git add tools/lib/referencias-legado.mjs tools/referencias-legado.mjs
  tests/ferramentas/referencias-legado.test.mjs` — `feat(ferramentas): referencias no legado para provar remocoes`.

---

### Task 2: árvore — menu rápido legado e o POST por pasta

O menu da árvore é do `processo/` (marca `data-seipro-processo-menu`); o legado só roda o ramo cedido. Corta o POST
`procedimento_paginar` automático a cada pasta aberta.

**Arquivos:**
- Modificar: `dist/js/sei-pro-arvore.js`, `dist/js/sei-functions-pro.js`
- Criar: `tests/legado/limpeza-arvore-controle.test.mjs`

**Interfaces:** consome `restantes` da Tarefa 1. Produz a constante `APAGADAS` (array de `{arquivo, nomes[]}`) no teste,
que as Tarefas 3 a 5 acrescentam.

**Apagar de `js/sei-pro-arvore.js`:** `initToolbarDocs`, `setToolbarDocs`, `getToolbarPro`, `actionToolbarDocs`,
`actionToolbarPro`, `getElemProcessoArvorePro`, `closeToolbarPro`, `checkToolbarToClose`, `updateLinksToolbar`,
`addIconActionsArvore`, `getActionsArvore`, `callActionsArvore`, `setLoadingActionDoc`, `getLinksArvorePasta`,
`menuCedidoPro`. **De `js/sei-functions-pro.js`:** `execIncluirEmBlocoPro` (só `actionToolbarPro` chamava).

- [ ] **Passo 1: testes que falham** em `tests/legado/limpeza-arvore-controle.test.mjs`:
  - `'nada do grupo sobra declarado nem chamado'`: `restantes(RAIZ, APAGADAS)` devolve as duas listas vazias.
  - `'o boot chama o que o ramo cedido do menu fazia'`: no corpo de `initSeiProArvore` (recorte pelo acorn), o bloco de
    `menurapido` contém `loadSelectedItensPanelArvorePro()`, `getTooltipOnSign()` e `initCSSArvore()`, e não contém
    `initToolbarDocs`.
  - `'a ponte do menu continua'`: `sei-pro-arvore.js` ainda escuta `seipro-processo-menu` com os quatro pedidos
    (`copiar-para`, `enviar-externo`, `acoes-em-lote`, `personalizar`).
- [ ] **Passo 2:** `cd tests && node --test legado/limpeza-arvore-controle.test.mjs` → FALHA nos dois primeiros.
- [ ] **Passo 3:** apagar as 16 funções; no boot, trocar `initToolbarDocs()` por `loadSelectedItensPanelArvorePro();
  getTooltipOnSign();` (mantendo `initCSSArvore()`); em `initLoadPastaArvorePro`, tirar `getLinksArvorePasta(idPasta)`;
  no SFP, tirar a chamada `contentWindow.getLinksArvorePasta(idPasta)` de `execArvorePro` e o laço das pastas de
  `getAllLinksFolder` (fica só `contentWindow.getLinksArvore()`).
- [ ] **Passo 4:** o teste do passo 2 → PASSA. Depois: `node --check dist/js/sei-pro-arvore.js && node --check
  dist/js/sei-functions-pro.js`; `node tools/escape-nonascii.mjs --check dist/js/sei-pro-arvore.js
  dist/js/sei-functions-pro.js`; `node tools/check-dom-injection.mjs` (sem reprovação nova);
  `cd tests && node --test legado/ ferramentas/ dom-seguro/` → tudo PASSA.
- [ ] **Passo 5: commit** — `git add dist/js/sei-pro-arvore.js dist/js/sei-functions-pro.js
  tests/legado/limpeza-arvore-controle.test.mjs` — `refactor(arvore): sai o menu rapido legado e o POST por pasta aberta`.

---

### Task 3: árvore — painéis, efeitos e anotação legados

Os painéis são do `processo/` (marca `data-seipro-processo-paineis`). Corta o GET automático `andamento_marcador_gerenciar`
(às vezes 2 por carga) e o GET de `getLisDocsProcessoPro` (ramo morto).

**Arquivos:** modificar `dist/js/sei-pro-arvore.js`, `dist/js/sei-functions-pro.js`,
`tests/legado/limpeza-arvore-controle.test.mjs`.

**Apagar de `js/sei-pro-arvore.js`:** `setDadosProcessoArvore`, `setDadosProcessoArvoreEfeitosPro`,
`getDataMarcadorProcesso`, `checkReleituraAcompEspUnidadeArvorePro`, `getDadosInteressadosArvore`,
`optionSearchInteressado`, `getHtmlPrazoNativoArvore`, `initDadosProcessoArvore`, `initDadosProcessoArvoreSession`,
`getDadosAnotacao`, `setDadosAnotacao`, `sticknoteCheck`, `sticknoteToggleCheck`, `sticknotePriority`, `sticknoteSetDate`,
`sticknoteSetDateKey`, `sticknoteSaveDate`, `removeFormatting`, `checkLimitTextArvore`.
**De `js/sei-functions-pro.js`:** `getLisDocsProcessoPro`, `addTrancadoProcessoPro`.

Se `restantes` acusar mais algum chamador de uma dessas funções além dos tratados abaixo, parar e reportar (não apagar
quem o Atividades ainda alcança).

- [ ] **Passo 1: testes que falham** (acrescentar a `APAGADAS` e ao arquivo):
  - o teste de restos da Tarefa 2 passa a cobrir este grupo;
  - `'o Atividades continua achando o que chama'`: `togglePanelDadosArvore`, `sticknoteEdit` e `sticknoteUpdate`
    seguem declaradas em `sei-pro-arvore.js`;
  - `'stylePanelArvore guarda só o estilo nativo e o aviso'`: o corpo contém `#divConsultarAndamento`, `#divRelacionados`,
    `divConsultaExtras` e `initAtividadesProcesso()`, e não contém `getDadosAnotacao`, `initDadosProcessoArvore` nem
    `htmlResponsaveis`.
- [ ] **Passo 2:** rodar → FALHA.
- [ ] **Passo 3:** em `stylePanelArvore`, tirar o painel legado "Atribuição" (`infoResponsaveis`/`htmlResponsaveis`), a
  condição `moduloPaineisPro` (passa a anexar só `disableQuery`), as chamadas `initDadosProcessoArvore()`,
  `initDadosProcessoArvoreSession()` e `getDadosAnotacao()` e o ramo `else` inteiro; manter o estilo do Consultar
  Andamento e dos Relacionados, o aviso de consultas bloqueadas, `initAtividadesProcesso()`, o bloco de `progressbar` das
  atividades, `parent.forceOnLoadBodyPage()` e o `hide` do `#divRelacionados` vazio. No SFP, tirar de
  `initBlocoProcessoHistorico` a chamada `contentWindow.setDadosProcessoArvore()`. Apagar as 21 funções.
- [ ] **Passo 4:** os mesmos comandos de verificação do passo 4 da Tarefa 2 → tudo PASSA.
- [ ] **Passo 5: commit** — `refactor(arvore): saem os paineis, os efeitos e a anotacao legados (GET de marcador a menos)`.

---

### Task 4: árvore — estilo antigo e funções sem chamador

**Arquivos:** modificar `dist/js/sei-pro-arvore.js`, `tools/fora-do-escopo.json`,
`tests/legado/limpeza-arvore-controle.test.mjs`.

**Apagar de `js/sei-pro-arvore.js`:** `initAnchorImg`, `loadStyleDesign` (a cópia da árvore; a do SFP e as dos
`init_*.js` ficam), `htmlCruArvorePro`, `literalArvorePro`, `initChangeUrl`, `encodeUrlUploadArvore` (a cópia da árvore).

- [ ] **Passo 1: testes que falham**:
  - restos do grupo (via `APAGADAS`; `loadStyleDesign` e `encodeUrlUploadArvore` continuam declaradas em outros
    arquivos, então só a checagem "não declarada em `sei-pro-arvore.js`" se aplica a elas);
  - `'o boot não chama mais o estilo antigo'`: o corpo de `initSeiProArvore` não contém `initAnchorImg` nem
    `loadStyleDesign`;
  - `'fora-do-escopo sem a cópia apagada'`: a lista de `dist/js/sei-pro-arvore.js` em `tools/fora-do-escopo.json` não
    tem `loadStyleDesign`, e `validarForaDoEscopo` passa para os quatro arquivos da lista.
- [ ] **Passo 2:** rodar → FALHA.
- [ ] **Passo 3:** antes de apagar `encodeUrlUploadArvore` da árvore, comparar o corpo com o do `sei-functions-pro.js`:
  se diferirem em algo além do `console.log`, parar e reportar a diferença. Apagar as 6 funções e as duas chamadas do
  boot; tirar `loadStyleDesign` da lista da árvore no `fora-do-escopo.json` (a entrada do SFP fica).
- [ ] **Passo 4:** verificações da Tarefa 2 → PASSA. Mais: `node tools/chamadores-fora.mjs` sem erro.
- [ ] **Passo 5: commit** — `git add dist/js/sei-pro-arvore.js tools/fora-do-escopo.json
  tests/legado/limpeza-arvore-controle.test.mjs` — `refactor(arvore): sai o estilo antigo e o que nao tinha chamador`.

---

### Task 5: Controle, todas as telas e funções do SFP sem chamador

**Arquivos:** modificar `dist/js/sei-pro.js`, `dist/js/sei-pro-all.js`, `dist/js/sei-functions-pro.js`,
`tests/legado/limpeza-arvore-controle.test.mjs`.

**Apagar:**
- `js/sei-pro.js` (protótipo da distribuição automática): `getMapaControleProcesso`, `updateCountIconDist`,
  `txtPadrao_getList`, `txtPadrao_newLink`, `txtPadrao_getConfig`, `txtPadrao_setConfig`, `txtPadrao_createConfig`,
  `getTableDistribAutomatica`, `setAtribuicaoAutomatica`; e o bloco comentado `observeHistoryBrowserPro` (achar pelo
  nome, não pela linha).
- `js/sei-pro-all.js`: `loadScriptEntidade`, `appendIconEntidade`, `initGetConfigHost`, `checkBlankPageSEI` (e a chamada
  comentada dela).
- `js/sei-functions-pro.js`: `getTypeSEI`, `getIsProcTrancado`, `initMergeAllAndamentosProcesso`,
  `setReplaceSelectAllVisualizacao`.

- [ ] **Passo 1: testes que falham** (grupo em `APAGADAS`), mais `'o bloco comentado da história sumiu'`:
  `sei-pro.js` não contém `observeHistoryBrowserPro`.
- [ ] **Passo 2:** rodar → FALHA.
- [ ] **Passo 3:** apagar. As citações em comentários de TS (`sei-nucleo/src/dominio/opcoes.ts`, `caixa.ts`,
  `documentos-lote/src/sei/modelo.ts`) ficam: dizem de onde o TS veio.
- [ ] **Passo 4:** verificações da Tarefa 2, incluindo `node --check` e `escape-nonascii --check` nos três arquivos → PASSA.
- [ ] **Passo 5: commit** — `refactor(legado): sai a distribuicao automatica e funcoes sem chamador`.

---

### Task 6: validação ao vivo

Sem código novo, salvo correção do que a validação achar (essa correção entra na tarefa de origem, com commit próprio
`fix(...)`).

**Ambiente:** harness `editor/vivo/` (ler o `README.md` de lá), Chrome for Testing com perfil próprio; se a porta 9444
estiver em uso por outra sessão, usar outra com `SPRO_PORTA`. Encerrar só o Chrome que esta tarefa subiu. Não chamar
`bringToFront` (sem `SPRO_FOCO`).

**Cenários** (cada um duas vezes: linha de base com o `dist` da `master` no clone principal, depois com o `dist` da
worktree; mesmo perfil de opções):
1. **SEI SP de treinamento (4.1.5)**, credencial da memória `reference_sei_sp_treinamento`, logar sozinho. Um processo
   com pasta fechada (se não houver, procurar um com mais documentos que o tamanho da pasta).
2. **sei5-local** (`:8800`) e **sei3-local** (`:8310`), com a cópia `+localhost` do `dist` (README do harness, item 3) e
   o Módulo SEI Pro do servidor tirado da página pelo mesmo truque de `editorLocal()` (CDP Fetch, só na aba de teste),
   agora nas telas `procedimento_trabalhar` e `procedimento_visualizar`.

Opções ligadas nos dois lados: `infoarvore`, `menurapido`, `numerar_documentos`, `duaslinhas`, `destacarnaoassinados`,
`coresmarcadores`.

- [ ] **Passo 1:** pelo CDP `Network`, abrir o processo e depois abrir a pasta fechada; contar por `acao=` as
  requisições a `controlador.php`. Esperado na worktree: nenhum GET `andamento_marcador_gerenciar` sem clique; ao abrir
  a pasta, `procedimento_paginar` com uma requisição a menos que a linha de base (a do próprio SEI fica); o resto igual.
- [ ] **Passo 2:** console de todos os quadros, inclusive o da árvore dentro do `#frmCheckerProcessoPro`: nenhum
  `ReferenceError`/`TypeError` vindo de `sei-pro-arvore.js` ou `sei-functions-pro.js` que não exista na linha de base.
- [ ] **Passo 3:** comparar capturas da árvore (linha de base × worktree): menu e painéis do `processo/` iguais;
  numeração, duas linhas e destaque de não assinados iguais, inclusive nos documentos da pasta aberta depois; Consultar
  Andamento e Relacionados com o mesmo estilo; o tooltip dos ícones de assinatura continua o do `infraTooltipMostrar`.
- [ ] **Passo 4:** com `disablequery` ligado (consultas bloqueadas), o aviso "Bloqueada consultas adicionais" aparece
  embaixo da árvore como na linha de base.
- [ ] **Passo 5:** anotar o resultado (contagens por ambiente, antes e depois) para o relatório final. Nada a commitar se
  não houve correção.

---

### Task 7: documentação do plano 1

**Arquivos:** modificar `docs/mapa-do-legado.md` (seção 2.4 e a linha do item 4 na seção 4), `processo/README.md`
("O que sobra no legado"), `docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md` (seção 10: plano 1
feito, com a data).

- [ ] **Passo 1:** mapa: na 2.4, novas contagens de `sei-pro-arvore.js` (linhas e funções, medidas com `wc -l` e
  `declaradas`), o que saiu e as duas requisições cortadas; no item 4 da seção 4, "plano 1 feito em <data>".
  `processo/README.md`: tirar do "O que sobra no legado" o menu rápido legado, os painéis, os efeitos e a anotação
  legados; manter o que fica (numeração, duas linhas, não assinados, estilo do Consultar Andamento/Relacionados, aviso
  de consultas bloqueadas, upload, Copiar para). Páginas de ajuda: nenhuma muda (nada visível muda); confirmar com
  `grep -l` nos `pages/*.md` pelos nomes apagados.
- [ ] **Passo 2:** `git diff --stat` mostra só os três documentos.
- [ ] **Passo 3: commit** — `docs(arvore-controle): plano 1 (limpeza) feito; mapa e README do processo`.

---

## Fim do plano

Revisão final do ramo inteiro (subagent-driven-development). Sem merge e sem push: o relatório ao Pedro traz os commits,
as contagens da Tarefa 6 e o que ficou para o plano 2 (o que restou de `stylePanelArvore`, `getTooltipOnSign`,
`initCSSArvore`, numeração/duas linhas/não assinados, `togglePanelDadosArvore` e o bilhete até a remoção do Atividades).
