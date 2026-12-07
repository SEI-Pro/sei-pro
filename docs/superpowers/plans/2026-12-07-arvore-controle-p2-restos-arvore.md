# Árvore/Controle — Plano 2: restos da árvore e da página do processo — Plano de implementação

> **Para agentes:** SUB-SKILL OBRIGATÓRIA: superpowers:subagent-driven-development (recomendada) ou
> superpowers:executing-plans, tarefa por tarefa. Passos em caixas (`- [ ]`) para acompanhar.
>
> Os títulos `### Task N` ficam em inglês de propósito: as ferramentas de execução do plano os exigem.

**Objetivo:** portar para o pacote `processo/` (e um ponto para `pesquisa-rapida/`) o que sobra da árvore legada que só lê
e decora a tela: numeração (corrigindo o defeito do SEI 3/4), duas linhas, destaque de não assinados, cores de marcadores,
dica de assinatura, estilo do Consultar Andamento e dos Relacionados, aviso de consultas bloqueadas, classe `newSEI`, URL
amigável e a lista de hipóteses legais da página de opções. No mesmo passo, apagar o legado substituído.

**Divisão (decisão deste plano, prevista na spec, seção 6, linha B):** a frente B ficou grande demais para um plano.
Este é o **plano 2** (leitura e decoração, cerca de 450 linhas legadas). Os escritores ficam para o **plano 2b**, que
será escrito depois deste: Enviar Processo (remover marcadores e atribuição, reabrir em data certa, unidades do `@`),
urgência e trancado nos formulários (`setNewDocDefault`, `setNewProcDefault`, `setHtmlProtocoloAlterar` e afins) e
"Copiar para outro processo". São cerca de 1.250 linhas, com gravações reais no SEI. Levantamento: relatórios
`recon-legado.md` e `recon-processo.md` da sessão de 07/12/2026 (resumidos nas tarefas abaixo).

**Arquitetura:** cada peça é uma função idempotente que lê o DOM da árvore (quadro `procedimento_visualizar`) ou da janela
de topo e decora com `h()`/`setAttribute`/`textContent`. As peças da árvore são ligadas por um orquestrador novo,
`processo/src/pagina/decoracao/ligar.ts`. Ele roda cada decorador uma vez quando a árvore fica pronta, de novo quando uma
pasta carrega no `#ifrPasta` e em mutações de `#divArvore`, com espera curta. O legado de cada peça é apagado na mesma
tarefa. Não há marca de cessão nova: com o legado apagado, não sobra ninguém para ceder.

**Stack:** TypeScript (esbuild, `charset: "ascii"`), testes por `processo/tests/verificar.ts` (linkedom, `checar`/`secao`)
com as fixtures reais `sei-nucleo/tests/fixtures/sei41/` e a árvore sintética do SEI 5. JavaScript legado em `dist/js`.

**Spec:** `docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md` (frente B, plano 2 da seção 10; decisões 9.6
e seção 8.1, hipóteses legais). Inventário: `docs/superpowers/specs/2026-12-07-arvore-controle-inventario.md` (anexo A,
1.2, 1.8 e 1.9; anexo D, G9).

## Restrições globais

- "Use o DOM do SEI, sem requisições extras." O porte nunca faz mais requisições do que o legado. As únicas permitidas
  neste plano são os 2 POST de hipóteses legais a cada 12 h (Tarefa 6), que o legado já fazia.
- "Montar link do SEI à mão é proibido (o infra_hash derruba a sessão)." A URL amigável não é link do SEI: é o caminho
  da instalação mais `#protocolo@número`, sem `acao=`. Ela só é aberta pela pesquisa rápida nativa.
- "Nada de innerHTML com dado do SEI." Em `processo/src/pagina|capa|ui|gantt` o build já reprova
  `innerHTML|outerHTML|insertAdjacentHTML`. Usar `h()` e `icone()` de `@comum/ui/dom`.
- `processo/build.mjs` reprova `procedimento_visualizar|arvore_montar|procedimento_atribuicao_cadastrar` em código dessas
  pastas, salvo `marca.ts` e `menuDoc/catalogo.ts`. Não citar esses nomes fora de comentário.
- "Em dist/js escrito à mão, acento só como \uXXXX." Conferir com `node tools/escape-nonascii.mjs --check <arquivo>` só nas
  linhas tocadas. O arquivo inteiro já falha na master (56 linhas no `sei-functions-pro.js`), e a barra é não piorar.
- "Nunca git add -A." Adicionar só os arquivos da tarefa, pelo nome.
- "Português do Brasil" em comentários, textos de tela, mensagens de commit e documentos.
- Um commit por tarefa concluída; sem push. Rodapé: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Worktree deste plano: `.claude/worktrees/feat+arvore-controle-restos`, branch `feat/arvore-controle-restos`, criada da
  `master`. `tests/` e `tools/` da raiz são ignorados pelo git e, na worktree, são links simbólicos para o clone principal.
  Testes e ferramentas da raiz ficam locais e não entram em commit. `processo/tests/` é versionado e entra.
- Todo comando `node` na worktree que leia `tests/` ou `tools/` da raiz usa
  `node --preserve-symlinks --preserve-symlinks-main`. Sem isso, o Node resolve o link e lê o `dist` da master.
- Remover função legada = apagar a declaração inteira pelo intervalo do acorn (`start`/`end`) e conferir com
  `node --preserve-symlinks --preserve-symlinks-main tools/referencias-legado.mjs js/<arq>:<nome>` (sai 0 quando não sobra
  declaração nem chamador). Cada nome apagado entra em `APAGADAS` de `tests/legado/limpeza-arvore-controle.test.mjs`.
  O mesmo vale para `tools/fora-do-escopo.json`, `tools/gerar-pacote-firefox.mjs` e `tools/check-dom-injection.mjs`
  (`REDUCOES_ESPERADAS`) se citarem o nome. Esses três ficam no clone principal e são ajustados à mão, como no plano 1.
- Opções: as que o legado lia com `verifyConfigValue` (desligadas de fábrica: `numerar_documentos`, `duaslinhas`,
  `destacarnaoassinados`, `urlamigavel`, `disablequery`) usam `opcaoLegadaMarcada`. As que lia com `checkConfigValue`
  (ligadas de fábrica: `coresmarcadores`, `menurapido`, `infoarvore`) usam `opcaoLegadaLigada`. Ambas vêm de
  `sei-comum/src/opcoes/legadas.ts`, lendo `chrome.storage.sync.get("dataValues")` como `processo/src/pagina/main.ts:155-177`.
- Com o Módulo SEI Pro no servidor, a cópia da extensão cede e quem decora é a cópia do `processo/` dentro do módulo. O
  legado apagado não volta, porque os pacotes de marca são congelados (regra 4.1 do mapa). Os SEIs com módulo antigo
  ficam sem estas peças até o pacote do módulo ser refeito. Registrar isso no README (Tarefa 8).
- Não mexer no que o Atividades/Prescrições ainda usam (spec, seção 7): `initAtividadesProcesso`, o `progressbar` do
  `.kanban-item`, `sticknote*`, `togglePanelDadosArvore`, `initPanelPrescricaoProcesso`. Também ficam `checkHostLimit`
  (o editor TS a lê do mundo da página: `editor/src/nucleo/barra/montar.ts:339`, `boot.ts:78`), `extractTooltip` (5
  outros chamadores), `replaceColorsIcons` (outras telas) e `getUrlHipoteseLegal` (o "Copiar para" do plano 2b).
- Nada de `new Function` nem `eval`.

## Foco da revisão

1. **Pasta fechada aberta depois** (SEI 4.1, `#ifrPasta`, um quadro só): numeração, duas linhas e não assinados aparecem
   nos documentos que chegam, com a numeração seguindo a pasta, sem duplicar o que já estava decorado (Tarefas 1 e 2:
   teste com a árvore falsa `processo/tests/arvore-sei-falsa.ts`, que tem `#ifrPasta` e fila).
2. **Decoração repetida**: o boot legado ainda roda a árvore de 3 a 5 vezes e os ícones fixos do módulo regravam linhas.
   Rodar o decorador duas vezes deixa o DOM igual ao de uma vez (teste de idempotência em cada decorador).
3. **SEI 5 e SEI 3**: a numeração usa um seletor que vale nas três versões (âncora de documento por `id`, nunca
   `a.clipboard`). Não há fixture de árvore do SEI 3: a Tarefa 7 confere ao vivo no `sei3-local`.
4. **Árvore dentro do iframe oculto `#frmCheckerProcessoPro`**: o `processo/` não decora lá (`dentroDoVerificadorOculto`,
   `marca.ts:63-70`). Nenhum erro de console nesse quadro (Tarefa 7).
5. **URL amigável com a opção desligada**: quem recebe um endereço amigável abre o processo mesmo com `urlamigavel`
   desligada (a ajuda promete). A pesquisa rápida é submetida uma vez, sem POST por fora (Tarefa 5).

---

### Task 1: orquestrador de decoração e numeração (corrige SEI 3/4)

**Files:**
- Create: `processo/src/pagina/decoracao/ligar.ts`, `processo/src/pagina/decoracao/numeracao.ts`
- Create: `processo/tests/verificar-decoracao.ts` (registrar em `processo/tests/verificar.ts`)
- Modify: `processo/src/pagina/main.ts` (ligar depois de `aguardarArvore`, junto dos outros, fora do verificador oculto)
- Modify: `processo/src/estatico/processo.css` (regra do número)
- Modify: `dist/js/sei-pro-arvore.js` (apagar `initNumericDocsPro`, `getSumDocsPasta`, `getAnchorDocPro` e a chamada em
  `initSeiProArvore`, ~1746-1747); `dist/css/sei-slim.css` (apagar as regras `span.numericDocsPro`, ~4575-4590)

**Interfaces:**
- Produz `type Decorador = (doc: Document) => void` e
  `ligarDecoracao(doc: Document, decoradores: Decorador[]): () => void` (devolve o desligador). Roda todos uma vez,
  depois em `DocumentosDaTela.acompanharPastas` (`menuDoc/documentos.ts:63`, com o `setTimeout(…, 80)` que `ligar.ts` já
  usa) e em `MutationObserver` de `#divArvore` com espera de 150 ms (modelo: `manterIcones`, `menuDoc/icones.ts:101-154`).
  O observador ignora as mutações que os próprios decoradores fazem (desligar durante a passada, ou só reagir a nós
  `a[id^="anchor"]` novos).
- Produz `ancorasDeDocumento(doc: Document): HTMLAnchorElement[]`: âncoras de nome dos documentos, em ordem de tela,
  pelo mesmo critério de `colocarIcones` (`a[id^="anchor"]:not([id^="anchorImg"])`, id por `idDoNo`, com
  `anchorImg<id>` existente, sem o nó do processo e sem as pastas `PASTA`). As Tarefas 2 e 3 usam.
- Produz `numerarDocumentos(doc: Document, tamanhoPasta: number): void`. Classe `spro-num-doc` num
  `span` antes da âncora, com o número em `data-spro-num` e mostrado por CSS
  (`content: attr(data-spro-num)`). Regra de contagem do legado: documento `i` (0-based) da pasta `PASTAn` recebe
  `(n - 1) * tamanhoPasta + i + 1`; sem pastas, `i + 1`. `tamanhoPasta` vem de `tamanhoDasPastas`
  (`modelo/tamanhoPasta.ts:62`, ordem de confiança medido > aprendido > legado > 20). O porte não grava
  `optionsPro.sumDocsPasta`.

- [ ] **Step 1:** teste `verificarDecoracao()` com a árvore real `sei-nucleo/tests/fixtures/sei41/arvore.html` (sem
  `a.clipboard`): `numerarDocumentos` põe `span.spro-num-doc` antes de cada documento, com `1..N` em ordem; na
  `arvore_completa.html` (com pastas), o 1º documento de `PASTA2` recebe `tamanho + 1`; segunda chamada não duplica
  (mesma contagem de `span.spro-num-doc`); na árvore sintética do SEI 5 (`data-serialtip`, como
  `verificar-filtro.ts:245`), numera igual. Teste de `ligarDecoracao` com `processo/tests/arvore-sei-falsa.ts`: abrir
  pasta, disparar `load` do `#ifrPasta` e conferir que os documentos novos foram numerados.
- [ ] **Step 2:** `cd processo && npm run verificar` e ver falhar (módulos não existem).
- [ ] **Step 3:** implementar `ligar.ts` e `numeracao.ts`. Ligar em `main.ts` só no quadro da árvore, com
  `opcaoLegadaMarcada(dataValues, "numerar_documentos")`. CSS no `processo.css` com o mesmo visual da regra apagada do
  `sei-slim.css` (copiar cor, tamanho e margem de lá).
- [ ] **Step 4:** apagar o legado e a regra CSS. Conferir com `tools/referencias-legado.mjs`, acrescentar os 3 nomes a
  `APAGADAS` e ajustar `fora-do-escopo.json`/gerador do Firefox se citarem.
- [ ] **Step 5:** `npm run tipos && npm run checar && npm run build` em `processo/` (o `build` roda o `verificar`);
  `node --preserve-symlinks --preserve-symlinks-main --test tests/legado/limpeza-arvore-controle.test.mjs`;
  `node --check dist/js/sei-pro-arvore.js`; `node --preserve-symlinks --preserve-symlinks-main tools/check-dom-injection.mjs`.
- [ ] **Step 6:** commit (`processo/src`, `processo/tests`, `dist/js/sei-pro-arvore.js`, `dist/css/sei-slim.css`,
  `dist/js/init_processo_arvore.js`).

### Task 2: duas linhas e destaque de não assinados

**Files:**
- Create: `processo/src/pagina/decoracao/duasLinhas.ts`, `processo/src/pagina/decoracao/naoAssinados.ts`
- Modify: `processo/src/pagina/main.ts`, `processo/src/estatico/processo.css`, `processo/tests/verificar-decoracao.ts`
- Modify: `dist/js/sei-pro-arvore.js` (apagar `breakDocTwoLines`, `initBreakDocTwoLines`, `initDestacarNaoAssinadosPro`
  e as chamadas em `initSeiProArvore`, ~1740-1750)

**Interfaces:**
- Consome `ancorasDeDocumento` e `ligarDecoracao` (Tarefa 1).
- Produz `quebrarEmDuasLinhas(doc: Document): void`. Depois de cada âncora, `span.breackline_doc` (o nome fica: `menuDoc/icones.ts:15`
  conta com ele) com `<br>`, o recuo da árvore e o número SEI do documento. Imagens de linha
  (`line.gif`, `joinbottom.gif`): o caminho é o diretório da primeira `#divArvore img[src*="infra_js/arvore"]`, e não um
  caminho fixo, para valer no SEI 3 (`/infra_js/arvore/`) e no 4/5 (`/infra_js/arvore/24/`). O número vem de
  `DocumentoArvore.numero` (núcleo; `lerDocumentoDoDom`/`ctx.documentos`), não do último pedaço do texto. Isso corrige o
  número entre parênteses do SEI 5. Idempotente: remove os `span.breackline_doc` antes de recolocar.
- Produz `destacarNaoAssinados(doc: Document, siglaUnidade: string): void`. Documento interno (ícone
  `documento_(interno|circular)`), sem `#anchorA<id>`, com `#anchorUG<id>` igual à sigla, recebe a classe `naoAssinadoPro`
  e o `title` original mais ` — Pendente de assinatura na unidade <SIGLA>`. O `title` original fica em
  `data-spro-title-original` e é restaurado quando o documento deixa de casar. No SEI 3 não há `anchorUG`: nada é marcado,
  como no legado. A sigla vem de `lerContexto(paginaDe(top.document)).unidade` (`sei-nucleo/src/sei.ts:51`) ou, se o
  contexto já a tiver, de lá. Estilo do âmbar (fundo, filete `inset 2px`, modo escuro) copiado de
  `<style data-style="seipro-naoassinados">` do legado para o `processo.css`, usando `aoMudarTema`/`temaEscuro` de
  `@comum/pagina/tema` no lugar de `body.dark-mode`.

- [ ] **Step 1:** testes em `verificar-decoracao.ts`.
  - Duas linhas, na `arvore.html` do 4.1: cada documento ganha um `span.breackline_doc` com o número igual a
    `DocumentoArvore.numero`, e as imagens começam pelo diretório da árvore da fixture. Duas chamadas deixam um span por
    documento.
  - Não assinados, numa árvore com documento interno sem `anchorA` e com `anchorUG` da unidade: a classe e o título
    mudam. Com `anchorA` (assinado), o documento não é marcado. Com outra sigla também não. Uma segunda passada, depois
    de pôr o `anchorA`, restaura o título.
  - Ícones fixos: com duas linhas ligadas, `colocarIcones` continua pondo o ícone depois do `span.breackline_doc`
    (reusar o caso de `verificar-icones` se houver).
- [ ] **Step 2:** rodar e ver falhar.
- [ ] **Step 3:** implementar e ligar em `main.ts` com `opcaoLegadaMarcada(dataValues, "duaslinhas" | "destacarnaoassinados")`.
- [ ] **Step 4:** apagar o legado (3 funções e chamadas). Se `.breackline_doc` tiver CSS no `sei-slim.css`/`sei-pro.css`,
  mantê-lo (a classe continua) ou movê-lo para o `processo.css`, uma das duas coisas. `APAGADAS`, `referencias-legado`.
- [ ] **Step 5:** os mesmos comandos de verificação da Tarefa 1.
- [ ] **Step 6:** commit.

### Task 3: cores de marcadores, dica de assinatura, `newSEI` na árvore e o CSS do `#divMsgClipboard`

**Files:**
- Create: `processo/src/pagina/decoracao/coresMarcadores.ts`, `processo/src/pagina/decoracao/dicaAssinatura.ts`
- Modify: `processo/src/pagina/main.ts`, `processo/src/estatico/processo.css`, `processo/tests/verificar-decoracao.ts`
- Modify: `dist/js/sei-pro-arvore.js` (apagar `getTooltipOnSign`, `initCSSArvore` e as chamadas em `initSeiProArvore`
  ~1735-1739 e ~1771-1772); `dist/js/init_arvore.js` (apagar o `body.classList.add("newSEI")` do quadro da árvore, ~101)

**Interfaces:**
- Produz `colorirMarcadores(doc: Document): void`. Só a parte da árvore de `replaceColorsIcons` (`sei-functions-pro.js:13155`,
  que fica para as outras telas): para cada `a[href*="andamento_marcador_gerenciar"]` da árvore, cor pelo nome do arquivo
  da `img` (`preto, branco, cinza, vermelho, amarelo, verde, azul, rosa, roxo, ciano`, com os mesmos hex do legado) ou
  pelo `#rrggbb` achado no texto do marcador (tooltip/`title`), que vence. Grava `data-color="true"`,
  `style.color` e `data-shadow="true"` (ícone branco ou amarelo). As regras de `[data-color]` do
  `sei-slim.css` (~1930-2234) que valem para `a[href*="andamento_marcador_gerenciar"]` são copiadas para o `processo.css`;
  as do legado ficam (outras telas as usam).
- Produz `ligarDicaAssinatura(doc: Document): () => void`. Nos `img[id*="iconA"], img[id*="iconCD"], img[id*="iconNA"]`, o
  `title` vai para `data-spro-dica`, e um balão próprio (`div.spro-dica`, `position: fixed`, `white-space: pre-line`,
  `textContent`) aparece em `mouseenter` e some em `mouseleave`. Não usa `infraTooltipMostrar` nem atributos `on*`.
- `newSEI`: no quadro da árvore, `document.body.classList.add("newSEI")` quando o topo tem `#divInfraSidebarMenu ul#infraMenu`
  (o mesmo critério de `menu-suspenso/src/layout.ts:5`; ler o topo por `window.top.document`, mesma origem).
- `#divMsgClipboard`: o `initCSSArvore` só estilizava a mensagem "copiado" que o menu legado (apagado no plano 1)
  mostrava. Antes de apagar, conferir com `grep -rn divMsgClipboard processo/src sei-nucleo/tests/fixtures`. Se nada a
  usar, apagar sem porte. Se o SEI nativo a usar, portar a regra para o `processo.css`.

- [ ] **Step 1:** testes.
  - Cores: marcador com `img` "vermelho" ganha a cor do mapa. Com `#00ff00` no tooltip, a cor é a do tooltip. Branco
    ganha `data-shadow`. Duas passadas dão o mesmo resultado.
  - Dica: o `title` sai e vai para `data-spro-dica`. `mouseenter` cria um `div.spro-dica` com o texto, as quebras de
    linha preservadas e nenhum HTML interpretado (um `title` com `<b>` aparece literal). `mouseleave` remove o balão.
  - `newSEI`: com `ul#infraMenu` no topo falso, a classe é posta; sem ele, não.
- [ ] **Step 2:** rodar e ver falhar.
- [ ] **Step 3:** implementar. Ligar `colorirMarcadores` com `opcaoLegadaLigada(dataValues, "coresmarcadores")` e a dica com
  `opcaoLegadaLigada(dataValues, "menurapido")` (a mesma opção do legado). `newSEI` sempre.
- [ ] **Step 4:** apagar o legado. `init_arvore.js` está em `modulo-sei/tests/verificar-legados.ts`: rodar
  `cd modulo-sei && npx tsx tests/verificar-legados.ts`. Se o registro de "classes no body" mudar, atualizar a lista
  esperada do teste no mesmo commit e explicar no relatório.
- [ ] **Step 5:** verificação da Tarefa 1, mais `verificar-legados`.
- [ ] **Step 6:** commit.

### Task 4: elementos nativos abaixo da árvore (Consultar Andamento, Relacionados, aviso de consultas bloqueadas)

**Files:**
- Create: `processo/src/pagina/nativos.ts`, `processo/tests/verificar-nativos.ts` (registrar em `verificar.ts`)
- Modify: `processo/src/pagina/main.ts`, `processo/src/estatico/processo.css`
- Modify: `dist/js/sei-pro-arvore.js` (apagar `stylePanelArvore`, `initStylePanelArvore` e a chamada de
  `forceOnLoadBodyPage` sem `infoarvore`, ~1727-1731); `dist/js/sei-functions-pro.js` (apagar `enableConsultasExtras`,
  ~12760, e `forceOnLoadBodyPage`, ~1881, se não sobrar chamador)

**Interfaces:**
- Produz `estilizarNativos(doc: Document): void`.
  - `#divConsultarAndamento`: filete superior, ícone de lupa do `processo/` (`ui/glifos.ts` ou `icone("search")`) no lugar
    do `<img>` nativo.
  - `#divRelacionados`: ícone de "relacionados" no rótulo.
  - Cada `.divRelacionadosParcial a`: ícone de pasta fechada (classe `protocoloFechado`) ou aberta, e o texto do tooltip
    nativo (primeiro argumento de `infraTooltipMostrar` no `onmouseover`) anexado entre parênteses. O texto é lido como
    texto puro, por `textContent` de um parse inerte (`DOMParser`), e **mantém os acentos**. O legado os tirava; a
    mudança é deliberada e vai para o relatório.
  - `#divRelacionados` sem texto fica escondido. Idempotente por `data-spro-nativo="1"`.
  - Visual com as mesmas cores e espaçamentos que o `stylePanelArvore` dava (os cabeçalhos do módulo foram medidos
    contra ele; README do `processo/`).
- Produz `consultasBloqueadas(dataValues: unknown, host: string, namespace: string): boolean`. Porte puro de
  `checkHostLimit` (`sei-functions-pro.js:7202`). Fica `true` se `disablequery` estiver marcada; senão, no namespace
  `SEI Pro` (`chrome.runtime.getManifest().short_name`), `true` só se o host terminar em `.sp.gov.br` ou `.antt.gov.br`
  (`CONFIG_HOSTS_PRO`, `dist/js/init_db.js:38`) e a opção `disablequery` não estiver gravada como desligada (é a regra
  "SP/ANTT de fábrica"; reproduzir exatamente a combinação `checkConfigValue || verifyConfigValue` do legado e
  documentar a tabela verdade no teste). Fora disso, `false`.
- Produz `mostrarAvisoConsultas(doc: Document, aoAtivar: () => Promise<void>): void`. Põe
  `div#divConsultaExtras` com cadeado e "Bloqueada consultas adicionais" e a dica "Clique para ativar as consultas
  adicionais" (o legado dizia "desativar", que é o contrário do efeito). O clique chama `aoAtivar`. Em `main.ts`, isso é
  `definirOpcaoLegada("disablequery", false)` (`sei-comum/src/opcoes/legadas.ts`), depois `location.reload()`. Sem
  iframe e sem URL `?#&acao_pro=`.
- `forceOnLoadBodyPage` (reexecuta o `onload` do `<body>` do topo por `new Function`): não é portado. A estilização acima
  não muda a altura de nenhum quadro do topo. A Tarefa 7 confere ao vivo, no 4.1 e no 5, que o layout não quebra com
  `infoarvore` ligada e desligada.
- No `initSeiProArvore`, o que `stylePanelArvore` fazia para o Atividades (`initAtividadesProcesso()`, `progressbar` do
  `.kanban-item`) passa a ser chamado direto pelo boot, nas mesmas condições (`infoarvore` e
  `optionsFlashMenu_panelinfo`). A função não pode sumir para o Atividades.

- [ ] **Step 1:** testes em `verificar-nativos.ts`.
  - Com `sei-nucleo/tests/fixtures/sei41/arvore_relacionados.html`, os ícones são postos, o texto do tooltip é anexado com
    acento e um tooltip com `<b>` aparece literal. A segunda passada não duplica ícones.
  - `#divRelacionados` vazio fica escondido.
  - Tabela verdade de `consultasBloqueadas`: (marcada, qualquer host), (não gravada, `x.sp.gov.br`, `SEI Pro`),
    (gravada `false`, `x.sp.gov.br`), (não gravada, `x.antaq.gov.br`), (namespace `SEI Pro ANTAQ`, `x.sp.gov.br`).
  - O aviso é posto uma vez; o clique chama `aoAtivar`.
- [ ] **Step 2:** rodar e ver falhar.
- [ ] **Step 3:** implementar. Ligar `estilizarNativos` com `opcaoLegadaLigada(dataValues, "infoarvore")` e o aviso com
  `consultasBloqueadas(...)`, ambos uma vez com a árvore pronta (não dependem de pastas).
- [ ] **Step 4:** apagar o legado e mover as chamadas do Atividades para o boot. `checkHostLimit` e `extractTooltip` ficam.
- [ ] **Step 5:** verificação da Tarefa 1.
- [ ] **Step 6:** commit.

### Task 5: URL amigável

**Files:**
- Create: `processo/src/pagina/urlAmigavel.ts` (janela de topo do processo); `pesquisa-rapida/src/amigavel.ts`
- Create: `processo/tests/verificar-url-amigavel.ts`; teste no padrão do `pesquisa-rapida/` (seguir o que o pacote usa)
- Modify: `processo/src/pagina/main.ts` (ramo do topo, junto de `titulo.ts`); `pesquisa-rapida/src/main.ts`
- Modify: `dist/js/sei-functions-pro.js` (apagar `setClickUrlAmigavel` ~5202, `updateUrlPage` ~10790 e a chamada dela em
  `updateTitlePage` ~10779, e as globais `iHistory`/`iHistoryArray` se ninguém mais as ler);
  `dist/js/sei-pro.js` (apagar `initObserveUrlChange`, `setObserveUrlChange` ~1932-1976 e a chamada ~3360);
  `dist/js/sei-pro-all.js` (apagar `initObserveUrlPage`, `observeUrlPage` ~680-720 e a chamada);
  `dist/js/sei-pro-arvore.js` (chamada ~1765-1766)

**Interfaces:**
- Produz `enderecoAmigavel(caminho: string, protocolo: string, numeroDoc?: string): string`. O resultado é o diretório do
  caminho atual (tudo até a última `/`, que é `/sei/` na maioria das instalações), mais `#` e o protocolo, mais
  `@<número SEI>` quando houver documento. O legado fixava `/sei/`.
- Produz `ligarUrlAmigavel(top: Window, arvore: Document, protocolo: string): () => void`, só com
  `opcaoLegadaMarcada(dataValues, "urlamigavel")`.
  - Ao ligar, faz `history.replaceState` para o endereço do processo.
  - Num clique em documento da árvore (`a[target]` de documento, nos alvos `ifrVisualizacao` e
    `ifrConteudoVisualizacao`; conferir na fixture qual o 4.1 usa), faz `pushState` com `@<número>`. O número vem do
    núcleo, como na Tarefa 2.
  - No `popstate` cujo `@número` difere do documento selecionado, clica a âncora desse documento, se estiver na tela. Se
    estiver numa pasta fechada, não faz nada: abrir pasta é requisição.
  - O protocolo vem da árvore (`ctx.arv`/`lerArvore`), não de `dadosProcessoPro`.
- Produz, em `pesquisa-rapida/`, `abrirEnderecoAmigavel(doc: Document, hash: string): boolean`. Roda em qualquer tela
  do SEI com `#frmProtocoloPesquisaRapida`, **com a opção ligada ou não** (a ajuda promete). Com hash
  `#<protocolo>[@<número>]` (critério do legado: tem `/` ou `@`), põe o número do documento, ou o protocolo, em
  `#txtPesquisaRapida` e submete o formulário nativo uma vez (`requestSubmit`, ou `submit` se faltar). Limpa o hash
  antes, para não repetir na volta. Hoje são um POST por fora mais a navegação; passa a ser só a navegação.
- `capa/main.ts:~41` já contorna o endereço amigável na janela de topo; conferir que continua certo.

- [ ] **Step 1:** testes.
  - `enderecoAmigavel("/sei/controlador.php", "99906.713630/2025-82", "0094793")` é
    `"/sei/#99906.713630/2025-82@0094793"`.
  - Para `/sistemas/sei/controlador.php`, o diretório é `/sistemas/sei/`.
  - `ligarUrlAmigavel`: o clique em documento chama `pushState` com o número; o `popstate` para outro número clica a
    âncora dele; com o número fora da tela, nada é clicado.
  - `abrirEnderecoAmigavel`: o hash com `@` põe o número do documento; sem `@`, o protocolo. O formulário é submetido uma
    vez. O hash sem `/` nem `@` é ignorado.
- [ ] **Step 2:** rodar e ver falhar.
- [ ] **Step 3:** implementar e ligar.
- [ ] **Step 4:** apagar o legado. `ferramentas-pdf/src/ponte/processoAberto.ts` contorna o endereço amigável: conferir
  que não dependia de nada apagado.
- [ ] **Step 5:** verificação da Tarefa 1, mais `npm run tipos`/`verificar`/`build` do `pesquisa-rapida/`.
- [ ] **Step 6:** commit (inclui `dist/js/init_pesquisa_rapida.js`).

### Task 6: hipóteses legais da página de opções

**Files:**
- Create: `processo/src/pagina/hipoteses.ts`, `processo/tests/verificar-hipoteses.ts`
- Modify: `sei-nucleo/src/dominio/processo.ts` (`consultarDaArvore` com gancho opcional) e o teste dela em
  `sei-nucleo/tests/`
- Modify: `processo/src/pagina/leituras.ts:63` (passar o gancho)
- Modify: `dist/js/sei-functions-pro.js` (apagar `registrarHipotesesParaOpcoesPro` ~8703 e a chamada ~8592);
  `dist/js/init_db.js` (apagar `ouvirListasSeiPro` e a chamada; o único remetente sai)

**Interfaces:**
- `consultarDaArvore(http, arv, op?, aoLerFormulario?: (form: Formulario) => void)`: chama o gancho com o formulário
  `#frmProcedimentoCadastro` já lido. **Não faz requisição nova**: é a tela `procedimento_alterar` que o módulo já
  baixa.
- Produz `atualizarHipoteses(sei: Sei, form: Formulario, host: string, agora: number): Promise<void>`.
  - Sai se `chrome.storage.local.listasSei[host].atualizadoEm` tiver menos de 12 h.
  - Senão, chama `hipotesesDoFormulario(sei, form, "1")` e `(…, "2")` (`sei-nucleo/src/dominio/escrita.ts:50`), que são
    os mesmos 2 POST do legado.
  - Grava em `chrome.storage.local.listasSei[host] = { hipoteses: [{ id, nome, nivel }], atualizadoEm }` com as mesmas
    reduções do `ouvirListasSeiPro`: até 300, `id` até 20 caracteres, `nome` até 300, `nivel` 1 ou 2.
  - Lista vazia não grava, e não marca o horário, como no legado.
  - Não roda com consultas bloqueadas (`consultasBloqueadas`, Tarefa 4).
  - A página de opções (`opcoes-pagina/src/listas.ts`) não muda.

- [ ] **Step 1:** testes.
  - Gancho: `consultarDaArvore` chama `aoLerFormulario` uma vez, com o formulário. Contagem de requisições igual à de
    antes, no teste do núcleo.
  - `atualizarHipoteses` com `chrome.storage.local` falso:
    - menos de 12 h: zero chamadas;
    - mais de 12 h: 2 chamadas e gravação no formato acima;
    - 301 itens viram 300;
    - lista vazia não grava.
- [ ] **Step 2:** rodar e ver falhar.
- [ ] **Step 3:** implementar.
- [ ] **Step 4:** apagar o legado. `getUrlHipoteseLegal` fica (o `getDadosDoc` a usa, plano 2b). Rodar
  `verificar-legados` (`init_db.js` está lá; atualizar o registro esperado de ouvintes se mudar).
- [ ] **Step 5:** verificação da Tarefa 1, mais `npm run tipos`/`verificar` do `sei-nucleo/` e `verificar-legados`.
- [ ] **Step 6:** commit.

### Task 7: validação ao vivo nos três SEIs

Sem commit de código. Esta tarefa só reporta regressões; correções voltam à tarefa de origem.

- Linha de base: `dist` da master no início do plano. Alvo: `dist` da ponta da branch. As duas são cópias por
  `git archive` no scratchpad, como no plano 1.
- Harness: o de `editor/vivo/`, mais a receita "Ao vivo" de `processo/README.md`:
  - perfil próprio, com `SPRO_PORTA` próprio se a 9444 estiver em uso;
  - para ligar opções, gravar `dataValues` na página de opções;
  - nunca ligar `disablequery` junto com as outras;
  - encerrar só o Chrome que a tarefa subiu;
  - `bringToFront` o mínimo.
- SEIs: SEI SP de treinamento (4.1.5), `sei5-local` (:8800) e `sei3-local` (:8310); nos locais, tirar o módulo pelo
  `editorLocal`.
- Para cada SEI, com `numerar_documentos`, `duaslinhas`, `destacarnaoassinados` e `urlamigavel` ligadas:
  - Numeração, duas linhas e não assinados aparecem; no SP, de novo depois de abrir uma pasta fechada. **A numeração
    aparece no 4.1, onde a linha de base não numerava.**
  - As cores dos marcadores aparecem.
  - A dica de assinatura aparece ao passar o mouse.
  - Consultar Andamento e Relacionados ficam estilizados.
  - O endereço vira amigável ao abrir o processo e ao clicar documento. Voltar e Avançar mudam de documento. Colar o
    endereço noutra aba abre o processo, também com `urlamigavel` desligada.
- Repetir no SP com `disablequery` ligada: o aviso de consultas bloqueadas aparece, e clicar reativa e recarrega.
- Conferir pelo CDP `Network`:
  - nenhuma requisição nova em relação à linha de base;
  - as hipóteses fazem no máximo 2 POST, na primeira carga com o cache das 12 h vencido;
  - o endereço amigável faz um só envio da pesquisa rápida.
- Console sem erro em nenhum quadro, incluindo `#frmCheckerProcessoPro`.
- Com `infoarvore` desligada, o layout do topo não quebra (no SEI 4.1 e no 5).
- Relatório com números, capturas e a lista de diferenças da linha de base.

### Task 8: documentação

**Files:** `processo/README.md`, `docs/mapa-do-legado.md`, a spec (seção 10: plano 2 feito; linha "2b" nova com os
escritores) e as páginas de ajuda: `pages/NUMERARDOCSARVORE.md` (agora numera no SEI 3/4), `pages/URLAMIGAVEL.md` (o
caminho segue a instalação; Voltar não abre pasta fechada) e `pages/DESATIVACONSULTAS.md` (o texto do aviso).

- README: tirar da lista "O que sobra no legado" as peças portadas e registrar:
  - os números ao vivo;
  - a nota sobre os SEIs com o módulo antigo;
  - a mudança dos acentos nos Relacionados.
- Mapa: atualizar as contagens de linhas e funções de `sei-pro-arvore.js`, `sei-pro.js`, `sei-pro-all.js` e
  `sei-functions-pro.js`, e o item 4.
- Commit só de documentos.
