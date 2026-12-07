# Legística (SEI Legis) e Visualização de ZIP em TypeScript: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tirar do legado os dois últimos blocos pequenos e isolados do mapa (`docs/mapa-do-legado.md`, 2.6 e 2.8): a enumeração de normas do editor (`dist/js/sei-legis.js`) vira um recurso TS do pacote `editor/`, e o pré-visualizador de ZIP com o "mover ícone de excluir" vira o pacote TS novo `visualizacao-zip/`.

**Architecture:** A legística é um motor de funções puras sobre o DOM do corpo de uma seção (`editor/src/util/legistica/`), testado contra um "golden" gerado rodando o `sei-legis.js` real no jsdom, e um recurso fino (`editor/src/recursos/legistica.ts`) que liga o modo, ouve o Enter no CK4 e aplica o motor dentro de `withEdit`. O ZIP é um content script isolado (`js/init_visualizacao_zip.js`) no quadro `arvore_visualizar`: lê o diretório central do ZIP sem biblioteca, extrai o arquivo escolhido com `DecompressionStream('deflate-raw')` e monta a lista só com DOM (`textContent`).

**Tech Stack:** TypeScript, esbuild (`charset: 'ascii'`, IIFE), tsx + linkedom nos testes, biome; jsdom (já em `tests/`) só no gerador do golden.

**Spec:** não há documento de design separado: a especificação é o pedido do Pedro de 07/12/2026 (resumido em "Global Constraints") mais `docs/mapa-do-legado.md` (2.6, 2.8, 4, 4.1) e as páginas `pages/LEGISTICA.md`, `pages/VISUALIZARZIP.md`, `pages/MOVERICONE.md`.

---

## O que a investigação encontrou (fronteiras)

### Legística

- O recurso TS `legis` (`editor/src/recursos/legis.ts`) é **só** o diálogo "Adicionar link de legislação" (botão `getLinkLegisButtom`). Ele não enumera nada.
- O `sei-legis.js` é o modo **"Enumerar norma"** (botão `getLegisButtom` do núcleo, `acao: "initLegis"` em `editor/src/nucleo/barra/catalogo.ts:409`). O núcleo chama `window.initLegis`, que hoje só existe porque o `init.js:425` injeta o `sei-legis.js` no mundo da página. O botão de Ajuda (`helpLegisButtom`) é do núcleo e só abre `pages/LEGISTICA.html`.
- Cadeia viva: `initLegis` → `iframeLegis` (todo `<iframe>` da página) → `getLegis` + `observeKey` (Enter com o botão ligado roda `getLegis` de novo). `getLegis` = `getNotComment`, `removeEnum`, `cleanLegis`, `updateLegis`, `getParUnico`, `getRefsTags`, `updateRefsTags`, `getRefsLegis` (→ `resolverNormasLegisPro` do recurso `legis` → `updateRefsLegis`, `getDeclaraLegis`). Desligar = `disableAllLegis`.
- **Código morto** (ninguém chama): `undoRemoveEnum` (lê `data-old-text`, que nada grava), `removeAllLegis`, `getAnexoUnico` (o "ANEXO ÚNICO" da ajuda nunca acontece), `romanizeNum` só por dentro, `uniq(getRefLegis)` (resultado descartado). `removeAcentos`/`capitalizeFirstLetter` estão comentados.
- Depende do `sei-functions-pro.js` da página: `reescreverDocumentoPro`, `htmlPro`, `lerHtmlPro`, `textoParaHtmlPro`, `verifyConfigValue('estilolegistica')`, `removeAcentos`, `romanToInt`, `avisarPro`.
- **CK5:** o legado só percorre `<iframe>`; no CK5 o corpo não está em iframe e o botão é um liga/desliga que não faz nada (a sonda `editor/vivo/sondas/nucleo.cjs:117` já registra isso como N/A).
- Ninguém mais carrega o `sei-legis.js`: só o `init.js` (ramo do editor), o WAR do `dist/manifest.json:1401`, `modulo-sei/tests/verificar-legados.ts:405`, `editor/tests/verificar-cedencia.ts:48-49` e `tools/check-dom-injection.mjs:34`.

### "Visualização de ZIP" (o mapa estava errado aqui)

- `sei-pro-visualizacao.js` **não é o ZIP**: é o despachante da barra de ações do documento no quadro `arvore_visualizar`. Ele chama ~22 funções do `sei-functions-pro.js` (`parent.insertIconIntegrity`, `insertIconBatchDocs`, `insertIconCompareDocs`, `insertIconFerramentasPdf`, `setCapaProcesso`, …), e o ZIP é **uma linha** (15) e o "mover ícone" **outra** (32).
- `sei-pro-visualizacao-chosen.js` é a opção **Substituir seleção** (`substituiselecao`, Chosen nos `<select>`), carregado por `aplicarChosenNoIframePro` (`sei-functions-pro.js:12918`). Nada a ver com ZIP.
- `init_visualizacao.js` (quadro `arvore_visualizar`) põe as classes do Estilo antigo e as fontes e carrega o despachante; `init_visualizacao_html.js` (HTML do documento) faz modo escuro, cor de fundo de tabela e linha numerada.
- O ZIP de fato mora no `sei-functions-pro.js`: `initDocZipPro`, `checkDocZipPro`, `loadDocZipPro`, `abrirArquivoZipPro`, `openDocZipPro`, `openFileZip` (linhas 4693-4790), usa `js/lib/jszip.min.js` e `js/lib/jszip-utils.min.js` (ninguém mais usa: mammoth e html-to-docx trazem o próprio) e o CSS `#divZip` de `dist/css/sei-slim.css:4620-4665` (só estiliza com o Estilo antigo ligado).
- O ZIP **baixa o arquivo inteiro do SEI sozinho** (`JSZipUtils.getBinaryContent`) toda vez que um documento ZIP é aberto na árvore. Nomes de arquivo do ZIP (dado externo) entram por `htmlPro`.
- "Mover ícone": `initMoveIconDeleteToEnd`/`moveIconDeleteToEnd` (`sei-functions-pro.js:12832-12844`), só no SEI 3 (`!isNewSEI`): move `a[onclick*="excluirDocumento("]` para o fim de `#divArvoreAcoes`, e de novo 1,5 s depois.

## Decisões para o Pedro (o plano segue a recomendada; troque antes de aprovar)

1. **Escopo do ZIP.** Recomendado: portar o pré-visualizador de ZIP e o mover ícone (as duas opções pedidas) para `visualizacao-zip/`, e **manter** `sei-pro-visualizacao.js`, `sei-pro-visualizacao-chosen.js`, `init_visualizacao.js` e `init_visualizacao_html.js`, tirando deles só as duas linhas. Eles são a barra de ações da visualização e o Substituir seleção, que vão junto com a Árvore (item 4 do mapa). Portar o despachante inteiro agora seria portar a barra de ações (~20 funções do `sei-functions-pro.js`), um trabalho de outro tamanho.
2. **ZIP sob demanda.** Recomendado: em vez de baixar o ZIP sozinho, mostrar o botão **"Ver arquivos do ZIP"** abaixo das informações do documento; o download do pacote só acontece no clique (a premissa de não fazer requisições extras ao SEI). A alternativa é manter o automático do legado.
3. **Legística no CK5.** Recomendado: esconder os dois botões (Enumerar norma e Ajuda) no CK5 (`quando: versao === 4`), já que lá nunca funcionou, e deixar o suporte ao CK5 para um plano próprio (precisa escrever pelo modelo do CK5). A alternativa é manter o botão mudo.
4. **Correções de bugs do legado no porte.** Recomendado: corrigir, cada uma com teste próprio: `<strong>` não fechado em Seção e Subseção; "§ ." na referência cruzada a partir do § 10 (`getNameRef`: `ordPar` vira `'.'`); textos dos alertas ("dever ser" → "devem ser", "u00EDrgula" → "vírgula"); `console.log` no artigo; `&nbsp;` trocado por espaço também em parágrafos que a legística não altera (passa a mexer só nos que altera); seções somente leitura (cabeçalho) deixam de ser enumeradas.

## Global Constraints

- Usar o DOM do SEI; nenhuma requisição extra ao SEI além do download do ZIP pedido pelo usuário (decisão 2). A consulta de normas do `@` vai à API do SEI Pro (`URL_LEGIS_API`), como hoje.
- Nada de `innerHTML`/`insertAdjacentHTML`/`outerHTML` com dado do SEI, do documento ou do ZIP: montar com `createElement`/`textContent`. HTML constante da extensão pode passar pelo `htmlParaNos` do adaptador.
- JS de `dist/js` escrito à mão: acento só como `\uXXXX` (o Edit converte para o caractere cru: editar por script ou conferir os bytes > 127 nas linhas `+` do `git diff`). Bundles TS: `charset: 'ascii'` e portão de bytes no build.
- Nunca `git add -A`; commitar só os arquivos da tarefa; um commit por tarefa concluída; sem push. Mensagens com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Todo texto de interface, comentário e commit em português do Brasil.
- Atividades, Projetos antigo, Prescrições e login Google ficam como estão, mesmo nos arquivos tocados (o despachante chama `setTipoPrescricaoProcesso` e `insertIconAtividade`: não mexer).
- Pacote TS novo: espelhar `modelo-limpo/` (build, `tsconfig.json` com `@comum/*`, `tests/verificar.ts` com tsx + linkedom) e acrescentar o biome como no `link-permanente/`.
- Código da extensão cede ao Módulo SEI Pro: content script TS chama `extensaoDeveCeder(document, window)` (`sei-comum/src/pagina/moduloSei.ts`) antes de tudo. O módulo deriva as entradas do `dist/manifest.json` sozinho (`modulo-sei/build.mjs`); o que precisa de atualização é `modulo-sei/tests/verificar-legados.ts`.
- TS ativo marca o documento com `data-seipro-*` (aqui `data-seipro-visualizacao-zip`), e o legado que ainda existir confere a marca antes de agir.
- Validação ao vivo: CK4/SEI 4.1 no SP treinamento (credencial na memória `reference_sei_sp_treinamento`), SEI 5 em `sei5-local` (:8800) e SEI 3 em `sei3-local` (:8310), `teste`/`teste`. Chrome for Testing pelo `editor/vivo/daemon.cjs` (porta 9444, perfil próprio; um Chrome por SEI local com `SPRO_PORTA` próprio); encerrar **só** os Chrome que a tarefa subiu (pelo PID que ela anotou). `bringToFront` o mínimo possível.

## Review Focus

1. Enter no meio de um artigo já enumerado, com o cursor no parágrafo novo: o texto do usuário não pode sumir nem duplicar, e o cursor não pode pular para outro lugar (o motor só reescreve o que muda; parágrafo já certo fica intacto).
2. Documento com várias seções CK4 (cabeçalho somente leitura + corpo): numeração independente por seção, cabeçalho intocado.
3. Nome de arquivo do ZIP com `<img onerror=…>`, acentos em CP437 (ZIP do Windows sem a flag UTF-8) ou caminho com pastas: aparece como texto, com a pasta indentada, e baixa com o nome certo.
4. ZIP que o leitor não abre (ZIP64, criptografado, corrompido, outro formato com ícone de ZIP): mensagem "Não foi possível abrir este pacote…" no lugar da lista, nada de exceção no console.
5. Trocar de documento na árvore com o download do ZIP em andamento: a lista não aparece no documento errado (o quadro é recarregado pelo SEI; a resposta tardia é descartada).

---

## Arquivos

**Legística (pacote `editor/`)**
- Create `tests/legado/gerar-legado-legistica.mjs`: roda o `sei-legis.js` real no jsdom e congela `editor/tests/legado-legistica.json`.
- Create `editor/src/util/legistica/numeracao.ts`: romanos, letra de alínea, ordinal.
- Create `editor/src/util/legistica/enumerar.ts`: `enumerarNorma` (getNotComment + removeEnum + cleanLegis + updateLegis + getParUnico).
- Create `editor/src/util/legistica/referencias.ts`: referências cruzadas `#` e externas `@`.
- Create `editor/src/util/legistica/alertas.ts`: códigos e textos dos alertas.
- Create `editor/src/recursos/legistica.ts`; Modify `editor/src/recursos/indice.ts`, `editor/src/recursos/ids.ts`.
- Modify `editor/src/recursos/legis.ts` (sai o global `resolverNormasLegisPro`), `editor/tests/contrato-legado.json`, `editor/src/nucleo/barra/catalogo.ts` (decisão 3).
- Create `editor/tests/recursos/legistica.ts`; Modify `editor/tests/verificar.ts`, `editor/tests/verificar-cedencia.ts`.
- Delete `dist/js/sei-legis.js`; Modify `dist/js/init.js`, `dist/manifest.json`, `modulo-sei/tests/verificar-legados.ts`, `tools/check-dom-injection.mjs`, `editor/vivo/sondas/nucleo.cjs`.

**ZIP (pacote novo `visualizacao-zip/`)**
- Create `visualizacao-zip/{package.json,tsconfig.json,biome.json,build.mjs,README.md}`.
- Create `visualizacao-zip/src/zip/leitor.ts` (diretório central), `visualizacao-zip/src/zip/extrair.ts` (um arquivo), `visualizacao-zip/src/zip/cp437.ts`.
- Create `visualizacao-zip/src/pagina/{main.ts,quadro.ts,lista.ts,mover-icone.ts,estilo.css}`.
- Create `visualizacao-zip/tests/{verificar.ts,zip-de-teste.ts}`, `visualizacao-zip/tests/fixtures/*.html`.
- Generated `dist/js/init_visualizacao_zip.js`; Modify `dist/manifest.json`, `modulo-sei/tests/verificar-legados.ts`, `tools/pacote-fontes-amo/{gerar.sh,build.sh}`.
- Modify `dist/js/sei-pro-visualizacao.js` (linhas 15 e 32), `dist/js/sei-functions-pro.js` (sai o ZIP e o mover ícone), `dist/css/sei-slim.css` (sai `#divZip`); Delete `dist/js/lib/jszip.min.js`, `dist/js/lib/jszip-utils.min.js`.

**Documentação:** `docs/mapa-do-legado.md`, `pages/LEGISTICA.md`, `pages/VISUALIZARZIP.md`, `pages/MOVERICONE.md` (só se o texto mudar).

---

### Task 0: Worktree

- [ ] **Step 1:** Criar a worktree com a skill `superpowers:using-git-worktrees`: branch `feat/legado-legis-zip` a partir da `master`, pasta `.claude/worktrees/feat+legado-legis-zip`. Ligar `node_modules` como as outras worktrees (link para os do checkout principal) em `editor/`, `tests/`, `sei-comum/`, `modulo-sei/`.
- [ ] **Step 2:** Rodar a linha de base e anotar: `cd editor && npm run verificar` (PASS), `cd modulo-sei && npx tsx tests/verificar-legados.ts` (PASS).

---

### Task 1: Golden da legística a partir do legado

**Files:** Create `tests/legado/gerar-legado-legistica.mjs`, `editor/tests/legado-legistica.json`.

**Interfaces:**
- Produces: `editor/tests/legado-legistica.json` = `Array<{ nome: string; secao: string /* HTML de entrada do corpo */; manterEstilo: boolean; normas: Record<string, {titulo: string; apelido?: string; url: string}>; saida: string /* HTML normalizado */ }>`; e a função exportada `normalizarLegistica(html: string): string` copiada igual em `editor/tests/recursos/legistica.ts` (Task 2): troca todo `data-ref="…"` e `data-anchor="…"` por um contador na ordem de aparição (`r1`, `r2`…), ordena atributos, tira `contenteditable` dos `.tooltips`.

- [ ] **Step 1: Gerador.** jsdom (`tests/node_modules`) com `runScripts: 'outside-only'`; avaliar no `window` o `dist/js/lib/jquery-3.7.1.min.js` e o `dist/js/sei-legis.js` lidos por `git show 2e7b3e7c:<caminho>` (ref fixa na constante `REF`, a master de 07/12). Stubs no `window`: `reescreverDocumentoPro(alvo, html, modo)` = `$(alvo).html(html)` / `.prepend(html)` / `.after(html)` conforme `modo`, devolvendo `$(alvo)`; `htmlPro(alvo, html)` = `$(alvo).html(html)`; `lerHtmlPro = (h) => $(h)`; `textoParaHtmlPro` = escape de `& < > " '`; `verifyConfigValue = (n) => n === 'estilolegistica' && caso.manterEstilo`; `removeAcentos` e `romanToInt` extraídos com acorn de `dist/js/sei-functions-pro.js` no mesmo `REF`; `resolverNormasLegisPro = (refs, cb) => cb(caso.normas)` (síncrono); `avisarPro` que lança. Rodar `getLegis($(doc))` com o corpo do caso num `<iframe>`-sem-iframe: o `doc` é o próprio documento do jsdom (o `getLegis` recebe `iframe.contents()`, ou seja, um jQuery do documento).
- [ ] **Step 2: Correções deliberadas (decisão 4) como remendos textuais** no fonte antes de avaliar, cada um com `if (!fonte.includes(antes)) throw` e um comentário: `'<strong>'+resultSec+'<strong>'` → `…'</strong>'` (idem `resultSub`); `: '.';` de `ordPar` em `getNameRef` → `: par+'';`; `console.log(thisClassParag, classParag);` → vazio; os dois textos de `alertText`. O golden é "o legado com as correções".
- [ ] **Step 3: Casos** (no próprio gerador, ~14): uma linha por referência dinâmica da tabela da ajuda (`ANEXO.`, `TIT.`, `CAP.`, `Sec.`, `Sub.`, `Art.`, `§`, `Inc.`, `Alin.`, `Item.`); norma completa com dois capítulos, artigos com parágrafos, incisos e alíneas; artigo inserido no meio (renumera e atualiza `#art2`); `ANEXO.` reiniciando as contagens; parágrafo único (um só `§` no artigo); conversão do digitado à mão (`CAPÍTULO II`, `Seção I`, `Art. 9º`, `Parágrafo único.`, `I -`, `a)`, `1.`); `#art8IIa` achada e `#art99` não achada; `@Lei8666` e `@CF` com `normas` e `@Lei1` sem norma; alertas (artigo sem ponto final, inciso com maiúscula) e um com `<span class="ignoretip">`; parágrafos dentro de `<table>` intocados; `manterEstilo` ligado e desligado. Sem `&nbsp;` em parágrafo que a legística não altera (decisão 4).
- [ ] **Step 4:** `node tests/legado/gerar-legado-legistica.mjs` → escreve o JSON; conferir à mão 3 casos contra a tabela de `pages/LEGISTICA.md` (ex.: `Art.` → `Art. 1º`, terceiro inciso → `III -`, § 10 → `§ 10.`).
- [ ] **Step 5: Commit** `test(legistica): golden do sei-legis.js com as correcoes deliberadas` (`git add tests/legado/gerar-legado-legistica.mjs editor/tests/legado-legistica.json`).

---

### Task 2: Motor e recurso TS da legística

**Files:** Create `editor/src/util/legistica/{numeracao,enumerar,referencias,alertas}.ts`, `editor/src/recursos/legistica.ts`, `editor/tests/recursos/legistica.ts`; Modify `editor/src/recursos/indice.ts`, `editor/src/recursos/ids.ts`, `editor/tests/verificar.ts`.

**Interfaces:**
- Consumes: `editor/tests/legado-legistica.json` (Task 1); `valorRomano(s: string): number` (`editor/src/util/capitalizar.ts`); `textoAleatorio(n: number): string` (`util/aleatorio.ts`); `resolverSiglas(rede, URL_LEGIS_API, siglas): Promise<Record<string, Norma>>` (`util/legis-api.ts`); `avisarEditor`.
- Produces:
  - `numeracao.ts`: `romano(n: number): string`, `letraDeAlinea(n: number): string` (1→`a`, 26→`z`, 27→`aa`), `ordinal(n: number): string` (`1º`…`9º`, `10.`).
  - `enumerar.ts`: `enumerarNorma(corpo: HTMLElement, op: { manterEstilo: boolean; gerarRef?: () => string }): void`. Só DOM: o "primeiro token" do parágrafo é achado nos nós de texto e trocado por elementos criados; `span.legis.<tipo>` existente tem só os filhos trocados (âncora `a[name][data-*]` + texto). Parágrafo que já está certo não é tocado (compara antes de escrever). `&nbsp;`/U+200B viram espaço só nos parágrafos alterados.
  - `referencias.ts`: `atualizarReferenciasInternas(corpo: HTMLElement): void` (`#` → `<a href="#…"><span class="legis ref" data-anchor>…</span></a>` ou `span.legis.ref.error`), `nomeDaReferencia(ancora: Element, corpo: HTMLElement, origem: Element | null): DocumentFragment` (o `do <strong>caput</strong>` sai como nó `<strong>`), `siglasExternas(corpo: HTMLElement): string[]`, `aplicarNormas(corpo: HTMLElement, normas: Record<string, Norma>): void` (`<a target="_blank">` só com `href` http(s), texto por `textContent`; depois a regra de `getDeclaraLegis`).
  - `alertas.ts`: `codigosDeAlerta(texto: string, tipo: "art" | "par" | "inc" | "alin" | "item", rotulo: string): number[]`, `textoDosAlertas(codigos: number[]): string`.
  - `recursos/legistica.ts`: `recurso: Recurso` com `id: "legistica"`, global `initLegis(this_: Element | null): void` (mesmo nome do catálogo); estado ligado/desligado lido e gravado nas classes `cke_button_on`/`cke_button_off` de todo `.getLegisButtom` de `c.doc`, como o legado.

- [ ] **Step 1: Testes que falham** em `editor/tests/recursos/legistica.ts`, exportando `verificarLegistica()` (registrar em `tests/verificar.ts`):
  - `golden: <nome>` para cada caso do JSON: `normalizarLegistica(saidaTs) === caso.saida`, com a seção num documento linkedom e `aplicarNormas(corpo, caso.normas)` depois de `enumerarNorma` + `atualizarReferenciasInternas`.
  - `numeracao`: `romano(4) === "IV"`, `romano(49) === "XLIX"`, `letraDeAlinea(27) === "aa"`, `ordinal(9) === "9º"`, `ordinal(10) === "10."`.
  - `idempotente`: rodar `enumerarNorma` duas vezes dá o mesmo HTML, e o segundo passe não troca nenhum nó (MutationObserver do linkedom ou comparação de identidade dos `<p>`).
  - `sem innerHTML com conteúdo`: parágrafo `art. <img src=x onerror=alert(1)>` (texto, vindo de `&lt;img…&gt;`) continua texto; norma com `titulo: "<b>x</b>"` e `url: "javascript:alert(1)"` vira `<a>` sem `href` e com o texto literal.
  - `recurso, CK4 falso` (`nosDoisEditores`/`FalsoCk4` de `editor/tests/falsos`, como em `tests/recursos/legis.ts`): `initLegis(botao)` liga (`cke_button_on`) e enumera todas as instâncias não somente leitura; instância `somenteLeitura` intocada; Enter no corpo com o modo ligado reenumera depois do `setTimeout(0)` (o parágrafo novo do cursor fica vazio e intocado); Enter com o modo desligado não faz nada; desligar põe `contenteditable="true"` em todo `.legis`; a enumeração de um Enter é **um** `withEdit`; `@Lei8666` chama a rede falsa uma vez com a sigla `lei8666`.
  - `alerta`: passar o mouse em `span.legis.alert` mostra `span.tooltips` com o texto dos códigos e "dois cliques para ignorar alerta"; duplo clique põe `ignoretip` e tira o alerta (delegação no corpo, não ouvinte por elemento).
- [ ] **Step 2:** `cd editor && npx tsx tests/verificar.ts` → FALHA (módulos inexistentes).
- [ ] **Step 3: Implementar** os quatro módulos de `util/legistica/` e o recurso. No recurso: `globais(c)` devolve `{ initLegis }`; `iniciar(c)` liga, por instância CK4 (`A.getAllInstances()`, `A.getBodyContainer(ed)`), um `keydown` de Enter no corpo que agenda `setTimeout(0)` → `aplicar(ed)`, e a delegação `mouseover`/`mouseout`/`dblclick` dos alertas; `aplicar(ed)` = pular `A.somenteLeitura(ed)`, `A.withEdit(ed, () => { enumerarNorma(corpo, { manterEstilo: c.verifyOpcao("estilolegistica") }); atualizarReferenciasInternas(corpo); })` e, se `siglasExternas(corpo)` não for vazio, `resolverSiglas(...)` e depois um segundo `withEdit` com `aplicarNormas`. Corpo trocado (a instância recriada) não pode deixar ouvinte pendurado: guardar por corpo num `WeakSet`. Registrar `legistica` em `ids.ts` e `indice.ts` (no fim da lista).
- [ ] **Step 4:** `cd editor && npm run verificar && npm run checar && npm run tipos` → PASS.
- [ ] **Step 5: Commit** `feat(editor): legistica (enumerar norma) em TS, sem innerHTML com conteudo do documento`.

---

### Task 3: Corte da legística, remoção do legado e validação ao vivo

**Files:** Modify `editor/src/nucleo/barra/catalogo.ts`, `editor/src/recursos/legis.ts`, `editor/tests/contrato-legado.json`, `editor/tests/verificar-cedencia.ts`, `editor/tests/recursos/legis.ts`, `editor/vivo/sondas/nucleo.cjs`, `editor/vivo/ambientes.cjs`, `dist/js/init.js`, `dist/manifest.json`, `modulo-sei/tests/verificar-legados.ts`, `tools/check-dom-injection.mjs`, `docs/mapa-do-legado.md`, `pages/LEGISTICA.md`; Delete `dist/js/sei-legis.js`.

**Interfaces:**
- Consumes: `recurso` de `recursos/legistica.ts` (Task 2).

- [ ] **Step 1: Testes que falham.** Em `verificar-cedencia.ts`, o item vira "moment, qrcode e loadFilesUI continuam no ramo do editor, e o sei-legis.js não" (`!loadScript.includes("sei-legis.js")`) e um novo item confere que `dist/js/sei-legis.js` não existe e não está no WAR. Em `tests/nucleo/barra` (ou onde o catálogo é testado): `getLegisButtom` e `helpLegisButtom` só com `versao: 4` (decisão 3). Em `tests/recursos/legis.ts`: `resolverNormasLegisPro` não é mais global. Rodar `npm run verificar` → FALHA.
- [ ] **Step 2: Cortar.** Apagar `dist/js/sei-legis.js`; tirar o `sproGetScript("js/sei-legis.js")` e o comentário que o cita no `init.js` (acentos em `\uXXXX`); tirar `"js/sei-legis.js"` do WAR; `quando: (a) => a.versao === 4` nos dois botões do catálogo; tirar `resolverNormasLegisPro` dos globais de `legis.ts` (e o comentário "continua global") e de `necessarios` de `legis` em `contrato-legado.json` (o consumidor foi apagado); atualizar `verificar-legados.ts` (`"1 js/sei-legis.js"` sai da carga esperada do `init.js`) e `check-dom-injection.mjs:34`.
- [ ] **Step 3:** `cd editor && npm run build` (verificar + bundle) e `cd modulo-sei && npx tsx tests/verificar-legados.ts` → PASS; `git diff --stat` não mostra `dist/js/editor/pagina.js` com bytes > 127.
- [ ] **Step 4: Harness sem roubar foco.** Em `editor/vivo/ambientes.cjs`, `logarSp`/`abrirEditorSp` só chamam `bringToFront()` quando `SPRO_FOCO=1`; a suíte já emula o foco pelo CDP. A sonda `getLegisButtom` em `sondas/nucleo.cjs` passa a esperar, além de `span.legis.art`, o `data-seipro-editor-ts` contendo `legistica`, e o comentário do `corpoEmIframe` deixa de citar o `sei-legis.js`.
- [ ] **Step 5: Ao vivo.** Subir um Chrome por ambiente com `SPRO_CFT`/`SPRO_PERFIL`/`SPRO_PORTA` próprios (anotar os PIDs) e `node vivo/preparar.cjs reinstalar legistica`; depois `SPRO_PORTA=<p> node vivo/suite.cjs nucleo <sp|local> barra`:
  - SP (CK4, SEI 4.1.5): `getLegisButtom` passa; e, com `rodarEm` (`cenario.cjs`), o corpo `art. Teste.` / `inc. teste;` / `art. Outro.` / `#art2` vira `Art. 1º`, `I -`, `Art. 2º` e `art. 2º` linkado; Enter num artigo novo no meio renumera; `@Lei8666` vira link do Planalto; console sem `[SEIPro] ... falhou` nem `ReferenceError` (`initLegis`).
  - sei3-local (CK4 4.5, SEI 3.1): o mesmo roteiro.
  - sei5-local (CK5): os dois botões ausentes e a suíte da barra verde (a sonda vira N/A pelo catálogo).
  Guardar a saída com `SPRO_VERBOSO=1` em `docs/superpowers/retomada/2026-12-07-legado-legis-zip/legistica-vivo.txt`. Encerrar só os PIDs anotados.
- [ ] **Step 6: Documentação.** `docs/mapa-do-legado.md`: 2.6 vira "feito (07/12/2026)", com o que o porte corrigiu e o CK5 pendente; linha `legistica` na tabela da seção 1 (no `editor`); seção 4 item 3 riscado para a legística. `pages/LEGISTICA.md`: "Bom saber" com "Funciona no editor do SEI 3 e 4 (CKEditor 4); no editor do SEI 5 o botão ainda não aparece" e tirar a linha `ANEXO ÚNICO` da tabela (nunca foi gerado).
- [ ] **Step 7: Commit** `refactor(editor): legistica sai do legado (sei-legis.js apagado) e some no CK5` com todos os arquivos da tarefa (o `git rm` do `sei-legis.js`).

---

### Task 4: Pacote `visualizacao-zip` e leitor de ZIP

**Files:** Create `visualizacao-zip/{package.json,tsconfig.json,biome.json,build.mjs,README.md}`, `visualizacao-zip/src/zip/{leitor,extrair,cp437}.ts`, `visualizacao-zip/tests/{verificar.ts,zip-de-teste.ts}`; Modify `tools/pacote-fontes-amo/gerar.sh`, `tools/pacote-fontes-amo/build.sh` (o nome na lista de pacotes).

**Interfaces:**
- Produces:
  - `leitor.ts`: `interface EntradaZip { nome: string; pasta: boolean; tamanho: number; comprimido: number; data: Date; metodo: number; deslocamento: number; criptografado: boolean }`; `lerDiretorio(dados: Uint8Array): EntradaZip[]` (acha o EOCD de trás para frente, até 64 KiB + 22, e lê o diretório central); lança `ErroZip` (classe exportada, `motivo: "formato" | "zip64" | "corrompido"`).
  - `extrair.ts`: `extrair(dados: Uint8Array, e: EntradaZip): Promise<Uint8Array>` (método 0 copia; 8 usa `DecompressionStream('deflate-raw')`; criptografado ou outro método lança `ErroZip` com `motivo: "nao-suportado"`); lê o cabeçalho local para achar o início dos dados.
  - `cp437.ts`: `decodificarNome(bytes: Uint8Array, utf8: boolean): string` (flag bit 11 → UTF-8; sem ela, UTF-8 `fatal` e, se falhar, a tabela CP437).
- [ ] **Step 1: Esqueleto.** Copiar a forma de `modelo-limpo/` (`package.json` com `build`/`tipos`/`verificar` e `checar` do biome, mesmas devDependencies + `@biomejs/biome`), `build.mjs` com a única entrada `src/pagina/main.ts` → `../dist/js/init_visualizacao_zip.js` (IIFE, `charset: 'ascii'`, `loader: {'.css': 'text'}`, banner "GERADO por visualizacao-zip/build.mjs", portão de bytes > 127). O `main.ts` deste passo só existe vazio para o build passar.
- [ ] **Step 2: Testes que falham** (`tests/verificar.ts`, estilo `OK n: nome` do `modelo-limpo`), com `tests/zip-de-teste.ts` montando ZIPs em memória (cabeçalhos escritos à mão + `zlib.deflateRawSync`): `lista nomes, pastas, tamanhos e datas` (3 entradas, uma pasta `docs/`, data DOS 2026-12-07 10:20:30); `extrai stored e deflate` (bytes iguais ao original); `nome UTF-8 com flag` (`relatório.pdf`); `nome CP437 sem flag` (byte 0x82 → `é`); `criptografado lança nao-suportado`; `ZIP64 lança zip64` (EOCD com `0xFFFF` entradas); `bytes aleatórios lançam formato`; `diretório truncado lança corrompido`.
- [ ] **Step 3:** `cd visualizacao-zip && npm install && npm run verificar` → FALHA; implementar; → PASS; `npm run tipos && npm run checar` → PASS.
- [ ] **Step 4: Commit** `feat(visualizacao-zip): pacote e leitor de ZIP sem biblioteca` (inclui `package-lock.json`; não incluir `node_modules`).

---

### Task 5: Content script do ZIP e do mover ícone

**Files:** Create `visualizacao-zip/src/pagina/{main,quadro,lista,mover-icone}.ts`, `visualizacao-zip/src/pagina/estilo.css`, `visualizacao-zip/tests/fixtures/{sei3_zip,sei41_zip,sei5_zip,sei41_pdf}.html`; Modify `visualizacao-zip/tests/verificar.ts`, `dist/manifest.json`, `modulo-sei/tests/verificar-legados.ts`, `dist/js/sei-pro-visualizacao.js`; Generated `dist/js/init_visualizacao_zip.js`.

**Interfaces:**
- Consumes: `lerDiretorio`, `extrair`, `ErroZip` (Task 4); `extensaoDeveCeder`; `opcaoLegadaLigada` (`sei-comum/src/opcoes/legadas.ts`, regra do `checkConfigValue`: as duas opções vêm ligadas).
- Produces:
  - `quadro.ts`: `linkDoAnexo(doc: Document): HTMLAnchorElement | null` (`#divArvoreInformacao a.ancoraVisualizacaoArvore` ou `#divInformacao a.ancoraArvoreDownload`); `ehZip(doc: Document, win: Window): boolean` (sobe `win.parent` até a janela com `#ifrArvore`, no máximo 4 níveis, `try/catch` em cada um; lê `id_documento` da URL do próprio quadro; verdadeiro se `#anchorImg<id> img` tem `zip` no `src`, a regra do legado); `ehSei3(win: Window): boolean` (topo sem `#divInfraSidebarMenu ul#infraMenu`, a regra do `isNewSEI`).
  - `lista.ts`: `montarPainelZip(doc: Document, link: HTMLAnchorElement, baixar: (url: string) => Promise<Uint8Array>): HTMLElement` (o `#divZip` com o botão "Ver arquivos do ZIP"; no clique: "Carregando…", depois a lista `li` com nome indentado por `span.tab` por nível de pasta, data `DD/MM/AAAA HH:mm:ss` e tamanho legível; pasta sem clique; clique num arquivo → `extrair` → `Blob` → `<a download>` temporário; erro → "Não foi possível abrir este pacote. Baixe o arquivo inteiro pelo link acima."); tudo por `createElement`/`textContent`.
  - `mover-icone.ts`: `moverExcluirParaOFim(doc: Document, win: Window): () => void` (move `#divArvoreAcoes a[onclick*="excluirDocumento("]` para o fim agora e a cada filho novo do `#divArvoreAcoes` por 10 s, via `MutationObserver` que se desliga; devolve o desligador).
  - `main.ts`: se `extensaoDeveCeder` → sai; lê `dataValues` de `chrome.storage.sync` uma vez; marca `document.documentElement` com `data-seipro-visualizacao-zip`; espera o `linkDoAnexo` (o SEI 4.1 ainda pode estar montando o quadro: `MutationObserver` no `body` por até 9 s); `visualizarzip` ligada + `ehZip` → insere o painel depois de `#divArvoreInformacao`/`#divInformacao`; `movericone` ligada + `ehSei3` → `moverExcluirParaOFim`. O download é `fetch(link.href, { credentials: "include" })` e a resposta só é usada se `link.isConnected` (Review Focus 5).
- [ ] **Step 1: Fixtures.** Com o Chrome de teste (só o HTML importa aqui), salvar o `document.documentElement.outerHTML` do quadro `arvore_visualizar` de um documento ZIP no sei3-local, no sei5-local e no SP, e de um PDF no SP, mais o HTML do `#ifrArvore` de cada um (para o `ehZip`). Nos SEI locais, incluir no processo de teste um documento externo `.zip` se não houver; no SP treinamento, usar um ZIP existente do processo de teste e, se não houver, incluir um no próprio processo de teste. Anonimizar nomes de pessoas e unidades nas fixtures.
- [ ] **Step 2: Testes que falham** (linkedom sobre as fixtures; `fetch` e `chrome.storage` falsos): `acha o link do anexo em SEI 3, 4.1 e 5`; `ehZip pelo ícone da árvore` (ZIP sim, PDF não, sem `#ifrArvore` não); `painel só depois do clique: nenhuma chamada de rede antes` (decisão 2); `lista com pasta indentada, data e tamanho`; `nome hostil é texto` (`<img src=x onerror=alert(1)>.txt` não cria `img`); `clique baixa com o nome do arquivo` (último segmento do caminho); `erro de ZIP mostra a mensagem e não lança`; `resposta depois de o link sair do documento é descartada`; `opções desligadas não fazem nada`; `cede ao módulo` (meta `seipro-modulo` como 1º filho de `head`); `mover ícone: só SEI 3, vai para o fim e volta para o fim quando outro ícone é anexado depois`.
- [ ] **Step 3:** `npm run verificar` → FALHA; implementar; → PASS; `npm run build` gera `dist/js/init_visualizacao_zip.js` só ASCII.
- [ ] **Step 4: Manifest e legado cedendo.** Novo bloco de content script logo depois do `init_visualizacao.js`, com os mesmos `matches`, `exclude_matches` e `all_frames: true`, `js: ["js/init_visualizacao_zip.js"]`, `run_at: "document_idle"` (sem jQuery). No `sei-pro-visualizacao.js`, as linhas 15 e 32 passam a exigir `!document.documentElement.hasAttribute('data-seipro-visualizacao-zip')`. `verificar-legados.ts`: acrescentar o content script novo onde a lista de entradas exige. `cd modulo-sei && npx tsx tests/verificar-legados.ts` → PASS.
- [ ] **Step 5: Commit** `feat(visualizacao-zip): ZIP sob demanda e mover icone de excluir em TS`.

---

### Task 6: Remoção do ZIP legado e validação ao vivo

**Files:** Modify `dist/js/sei-functions-pro.js`, `dist/js/sei-pro-visualizacao.js`, `dist/css/sei-slim.css`, `dist/manifest.json`, `docs/mapa-do-legado.md`, `pages/VISUALIZARZIP.md`, `pages/MOVERICONE.md` (se mudar); Delete `dist/js/lib/jszip.min.js`, `dist/js/lib/jszip-utils.min.js`.

**Interfaces:**
- Consumes: `dist/js/init_visualizacao_zip.js` e a marca `data-seipro-visualizacao-zip` (Task 5).

- [ ] **Step 1: Ao vivo, antes de apagar** (com a extensão do worktree; Chrome por ambiente, PIDs anotados): em sei3-local, SP e sei5-local, abrir o documento ZIP na árvore → botão "Ver arquivos do ZIP" e nenhuma requisição ao anexo antes do clique (conferir pelo CDP `Network`); clique → lista; clique num arquivo → download com o nome certo (pasta de downloads do perfil de teste); com o Estilo avançado ligado e o modo escuro, o painel legível; trocar de documento durante o carregamento → nada no documento novo; no sei3-local, com `movericone`, o Excluir no fim da barra; desligar `visualizarzip` nas opções → nada aparece. Console sem erro do `init_visualizacao_zip.js` nem do `sei-pro-visualizacao.js`. Guardar em `docs/superpowers/retomada/2026-12-07-legado-legis-zip/zip-vivo.txt`.
- [ ] **Step 2: Apagar** (por script ASCII, conferindo bytes > 127 no diff): no `sei-functions-pro.js`, `initDocZipPro`, `checkDocZipPro`, `loadDocZipPro`, `abrirArquivoZipPro`, `openDocZipPro`, `openFileZip`, `initMoveIconDeleteToEnd`, `moveIconDeleteToEnd` (antes, `grep` confirma que nada mais os chama, inclusive `data-spro-click="abrirArquivoZipPro"`); `getScriptIframe` e `getProtocoloSelecionadoArvorePro` ficam se tiverem outro chamador. No `sei-pro-visualizacao.js`, as linhas do ZIP e do mover ícone saem inteiras. `#divZip` sai do `sei-slim.css`. Os dois `jszip*` saem de `dist/js/lib/` e do WAR.
- [ ] **Step 3:** Recarregar a extensão e repetir o roteiro do Step 1 só no sei5-local e no sei3-local (o ZIP e o mover ícone continuam, agora sem legado); `cd modulo-sei && npx tsx tests/verificar-legados.ts` e `node tools/check-dom-injection.mjs` → PASS.
- [ ] **Step 4: Documentação.** `docs/mapa-do-legado.md`: 2.8 reescrita (o que era o ZIP de fato, feito em 07/12/2026 no `visualizacao-zip`; os quatro arquivos `*visualizacao*` continuam e por quê: barra de ações, Substituir seleção, estilo do documento); linha na tabela da seção 1; seção 4 item 3 concluído; 4.1 ganha a regra "todo pacote leva o content script `js/init_visualizacao_zip.js`". `pages/VISUALIZARZIP.md`: passo 2 vira "clique em **Ver arquivos do ZIP**" e o "Bom saber" diz que o pacote só é baixado quando você pede.
- [ ] **Step 5: Commit** `refactor(visualizacao-zip): ZIP e mover icone saem do legado (jszip apagado)`.

---

### Task 7: Revisão final do ramo

- [ ] **Step 1:** Revisão do ramo inteiro (`superpowers:requesting-code-review`) contra este plano, com foco na seção "Review Focus" e nas "Global Constraints" (bytes > 127 em `dist/js`, `innerHTML` com dado, `git add` só dos arquivos).
- [ ] **Step 2:** Corrigir o que a revisão confirmar, um commit `fix(...)` por achado; rodar de novo `editor` `npm run verificar`, `visualizacao-zip` `npm run verificar`, `modulo-sei` `verificar-legados`.
- [ ] **Step 3:** Não fazer merge nem push: relatar ao Pedro a branch, os commits e o que ficou de fora (CK5 da legística; o resto do `*visualizacao*` com a Árvore).
