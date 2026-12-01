# Aviso de processo atribuído — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Notificação de área de trabalho quando um processo passa a estar atribuído ao usuário no Controle de Processos, com recarga periódica opcional da aba em segundo plano, em horário comercial.

**Architecture:** Novo módulo TS `aviso-atribuicao/` com dois bundles: o content script do Controle (lê a caixa na tela, compara com a base guardada, agenda a recarga) e um serviço de background (notificação + consulta de ociosidade), carregado por `importScripts` no `background.js` do Chrome e como segundo `background.scripts` no pacote do Firefox. A configuração vive nas opções legadas (`dataValues`), lida por um módulo puro em `sei-comum`.

**Tech Stack:** TypeScript, esbuild (IIFE, `charset: ascii`), tsx + `node:assert` + linkedom nos testes, padrões de `blocos-assinatura/` e `link-permanente/`.

**Spec:** `docs/superpowers/specs/2026-11-30-aviso-atribuicao-design.md`

## Global Constraints

- **Desligada por padrão.** Desligada, o content script não lê, não grava e não recarrega nada (só escuta mudança da opção).
- Única "consulta" ao SEI: `location.reload()` da própria tela do Controle. Nenhum `fetch`/`Sei.http` neste módulo.
- Intervalo: 15, **30** (padrão) ou 60 min.
- Faixa: horas cheias, padrão **8h–18h**, fim > início e **fim − início ≤ 10**. Dias: segunda a sexta.
- Recarga só com `document.hidden`, dentro da faixa, dia útil, intervalo cumprido desde a última carga do Controle em qualquer aba do mesmo host, e `idle.queryState(900) === "active"`.
- Processo sigiloso: notificação só com o protocolo (sem tipo/especificação).
- JS em `dist/js` só ASCII (esbuild `charset: "ascii"` + checagem de bytes no build).
- Textos ao usuário em português do Brasil.
- Permissões novas apenas **opcionais**: `idle` (nova) e `notifications` (já existe).

## Review Focus

1. **Caixa paginada ou filtrada** — processo que já era meu mas estava fora da tela não pode ser "novo" quando reaparece dentro da retenção; a base não pode ser esvaziada por uma leitura parcial. (Testes na Task 3: `compararBase` com `inteira=false`.)
2. **Visualização detalhada / tela vazia / sem login legível** — nada lido não pode virar "todos sumiram"; sem login ou unidade, não faz nada. (Teste na Task 4.)
3. **Duas abas do Controle** — só uma recarrega por intervalo. (Teste na Task 4: segunda aba vê `ultimaCarga` atualizada e não recarrega.)
4. **Permissão negada ou revogada** — background sem `notifications`/`idle` não quebra: não notifica e responde `ok:false` (não recarrega). (Teste na Task 5.)
5. **Borda da faixa e fim de semana** — 18:00 em faixa 8–18 está fora; sábado fora; 7:59 fora. (Testes na Task 3.)

---

### Task 1: Configuração compartilhada do aviso

**Files:**
- Create: `sei-comum/src/opcoes/avisoAtribuicao.ts`
- Create: `sei-comum/tests/verificar-aviso-atribuicao.ts`
- Modify: `sei-comum/tests/verificar.ts` (registrar o novo verificador, no padrão dos demais)

**Interfaces:**
- Produces:
  - `OPCOES_AVISO = { ligado: "avisoatribuicao", intervalo: "avisoatribuicao_intervalo", inicio: "avisoatribuicao_inicio", fim: "avisoatribuicao_fim" } as const`
  - `interface ConfigAviso { ligado: boolean; intervaloMin: 15 | 30 | 60; inicio: number; fim: number }`
  - `faixaValida(inicio: number, fim: number): boolean`
  - `lerConfigAviso(dataValues: unknown): ConfigAviso`

- [ ] **Step 1: Write the failing test** `verificarAvisoAtribuicao()` — monta `dataValues` como string JSON `[{"configGeral":[...]}]` (formato de `valorOpcaoLegada`):

```ts
const dv = (itens: Array<{ name: string; value: unknown }>) => JSON.stringify([{ configGeral: itens }]);
assert.deepEqual(lerConfigAviso(undefined), { ligado: false, intervaloMin: 30, inicio: 8, fim: 18 });
assert.equal(lerConfigAviso(dv([])).ligado, false, "ausente = desligada");
assert.deepEqual(lerConfigAviso(dv([{ name: "avisoatribuicao", value: true }, { name: "avisoatribuicao_intervalo", value: "15" }, { name: "avisoatribuicao_inicio", value: "9" }, { name: "avisoatribuicao_fim", value: "19" }])), { ligado: true, intervaloMin: 15, inicio: 9, fim: 19 });
assert.equal(lerConfigAviso(dv([{ name: "avisoatribuicao_intervalo", value: "45" }])).intervaloMin, 30, "valor fora da lista volta ao padrão");
assert.deepEqual(pick(lerConfigAviso(dv([{ name: "avisoatribuicao_inicio", value: "7" }, { name: "avisoatribuicao_fim", value: "20" }]))), { inicio: 7, fim: 17 }, "faixa > 10h é cortada em início + 10");
assert.deepEqual(pick(lerConfigAviso(dv([{ name: "avisoatribuicao_inicio", value: "14" }, { name: "avisoatribuicao_fim", value: "10" }]))), { inicio: 8, fim: 18 }, "fim <= início volta ao padrão");
assert.equal(faixaValida(8, 18), true); assert.equal(faixaValida(9, 19), true);
assert.equal(faixaValida(8, 19), false); assert.equal(faixaValida(10, 10), false); assert.equal(faixaValida(8.5, 12), false);
```

- [ ] **Step 2:** `cd sei-comum && npm run verificar` → FAIL (módulo inexistente).
- [ ] **Step 3: Implement** em `sei-comum/src/opcoes/avisoAtribuicao.ts` usando `valorOpcaoLegada` e `opcaoLegadaMarcada` de `./legadas`. `faixaValida`: inteiros, `0 <= inicio < fim <= 24`, `fim - inicio <= 10`.
- [ ] **Step 4:** `cd sei-comum && npm run verificar` → PASS.
- [ ] **Step 5: Commit** `feat(aviso-atribuicao): configuracao compartilhada (desligada por padrao)`

---

### Task 2: Leitores de "caixa inteira" e "caixa filtrada" no núcleo

Hoje `caixaInteira` é privada em `favoritos/src/pagina/novidades.ts` e `filtroAtivoNaCaixa` mora em `favoritos/src/pagina/filtroCaixa.ts`. O aviso precisa das duas; mover para o núcleo evita importar de outro módulo.

**Files:**
- Create: `sei-nucleo/src/dominio/caixaTela.ts` (as duas funções, com os comentários originais)
- Modify: `favoritos/src/pagina/filtroCaixa.ts` → apenas `export { filtroAtivoNaCaixa } from "@nucleo/dominio/caixaTela";`
- Modify: `favoritos/src/pagina/novidades.ts` (remover a `caixaInteira` local e importar do núcleo)

**Interfaces:**
- Produces: `caixaInteira(doc: Document): boolean`, `filtroAtivoNaCaixa(doc: Document): string | null` em `sei-nucleo/src/dominio/caixaTela.ts`

- [ ] **Step 1:** Mover sem mudar comportamento.
- [ ] **Step 2:** `cd favoritos && npm run verificar && npx tsc --noEmit` → PASS (o `verificar-filtro-caixa.ts` existente cobre o filtro); `cd sei-nucleo && npx tsc --noEmit` → PASS.
- [ ] **Step 3: Commit** `refactor(nucleo): caixaInteira e filtroAtivoNaCaixa no sei-nucleo`

---

### Task 3: Módulo `aviso-atribuicao` — regras puras

**Files:**
- Create: `aviso-atribuicao/package.json`, `tsconfig.json` (copiar de `link-permanente/`, com paths `@aviso/*`, `@comum/*`, `@nucleo/*`), `aviso-atribuicao/src/modelo/janela.ts`, `src/modelo/base.ts`, `src/modelo/mensagem.ts`
- Create: `aviso-atribuicao/tests/verificar.ts`, `tests/verificar-modelo.ts`
- Run `npm install` no módulo (mesmas devDependencies de `link-permanente`).

**Interfaces:**
- Consumes: `ConfigAviso` (Task 1); `ProcessoNaCaixa` de `@nucleo/dominio/caixa`
- Produces:
  - `podeRecarregarAgora(cfg: ConfigAviso, agora: Date, ultimaCarga: number | undefined): boolean` — `cfg.ligado`, dia 1–5 (`getDay`), `inicio <= horas < fim` (hora local), e `ultimaCarga === undefined || agora - ultimaCarga >= intervaloMin * 60_000`.
  - `RETENCAO_MS = 14 * 86_400_000`
  - `interface BaseAtribuicao { ids: Record<string, number> }` (id_procedimento → visto por último, ms)
  - `compararBase(base: BaseAtribuicao | undefined, meus: string[], inteira: boolean, agora: number): { novos: string[]; base: BaseAtribuicao }`
  - `chaveBase(host: string, unidadeId: string, login: string): string` → `` `avisoAtribuicao:base:${host}:${unidadeId}:${login.toLowerCase()}` ``
  - `chaveUltimaCarga(host: string): string` → `` `avisoAtribuicao:ultimaCarga:${host}` ``
  - `montarNotificacao(novos: ProcessoNaCaixa[]): { titulo: string; mensagem: string }`

- [ ] **Step 1: Write the failing tests** (`verificar-modelo.ts`):

```ts
const cfg = { ligado: true, intervaloMin: 30, inicio: 8, fim: 18 } as const;
const seg = (h: number, m = 0) => new Date(2026, 10, 30, h, m); // 30/11/2026 é segunda
assert.equal(podeRecarregarAgora(cfg, seg(10), undefined), true);
assert.equal(podeRecarregarAgora({ ...cfg, ligado: false }, seg(10), undefined), false);
assert.equal(podeRecarregarAgora(cfg, seg(7, 59), undefined), false);
assert.equal(podeRecarregarAgora(cfg, seg(18), undefined), false, "18:00 já é fora da faixa 8–18");
assert.equal(podeRecarregarAgora(cfg, new Date(2026, 10, 28, 10), undefined), false, "sábado");
assert.equal(podeRecarregarAgora(cfg, seg(10), seg(9, 31).getTime()), false, "29 min < 30");
assert.equal(podeRecarregarAgora(cfg, seg(10), seg(9, 30).getTime()), true);

const t0 = 1_000_000_000_000;
assert.deepEqual(compararBase(undefined, ["1", "2"], false, t0).novos, [], "primeira leitura só grava a base");
const b1 = compararBase(undefined, ["1", "2"], false, t0).base;
assert.deepEqual(compararBase(b1, ["1", "2", "3"], false, t0 + 1).novos, ["3"]);
// Paginada: "2" fora da tela continua na base e não volta como novo
const b2 = compararBase(b1, ["1"], false, t0 + 1).base;
assert.ok("2" in b2.ids);
assert.deepEqual(compararBase(b2, ["1", "2"], false, t0 + 2).novos, []);
// Inteira: ausente sai da base; voltar a ser atribuído é novo de novo
const b3 = compararBase(b1, ["1"], true, t0 + 1).base;
assert.ok(!("2" in b3.ids));
assert.deepEqual(compararBase(b3, ["1", "2"], true, t0 + 2).novos, ["2"]);
// Retenção: parcial, sem aparecer há mais de 14 dias, sai
assert.ok(!("2" in compararBase(b1, ["1"], false, t0 + RETENCAO_MS + 1).base.ids));

const p = (protocolo: string, tipo: string, sigiloso = false) => ({ protocolo, tipo, sigiloso }) as ProcessoNaCaixa;
assert.deepEqual(montarNotificacao([p("50300.000123/2026-11", "Fiscalização")]), { titulo: "Processo atribuído a você", mensagem: "50300.000123/2026-11 – Fiscalização" });
assert.deepEqual(montarNotificacao([p("50300.000124/2026-11", "Sigiloso X", true)]).mensagem, "50300.000124/2026-11");
assert.deepEqual(montarNotificacao([p("A", "t"), p("B", "t"), p("C", "t"), p("D", "t"), p("E", "t")]), { titulo: "5 processos atribuídos a você", mensagem: "A, B, C e mais 2" });
assert.equal(montarNotificacao([p("A", "t"), p("B", "t")]).mensagem, "A, B");
```

- [ ] **Step 2:** `cd aviso-atribuicao && npx tsx tests/verificar.ts` → FAIL.
- [ ] **Step 3: Implement** os três arquivos de `src/modelo/`.
- [ ] **Step 4:** `npx tsx tests/verificar.ts && npx tsc --noEmit` → PASS.
- [ ] **Step 5: Commit** `feat(aviso-atribuicao): regras de janela, base e mensagem`

---

### Task 4: Content script do Controle

**Files:**
- Create: `aviso-atribuicao/src/pagina/leitura.ts`, `src/pagina/controle.ts`, `src/pagina/main.ts`, `aviso-atribuicao/build.mjs` (padrão de `link-permanente/build.mjs`: entradas `src/pagina/main.ts → js/init_aviso_atribuicao.js` e, na Task 5, `src/background/main.ts → js/aviso-atribuicao-bg.js`; checagem de bytes ASCII)
- Create: `aviso-atribuicao/tests/verificar-pagina.ts`, `tests/fixtures/caixa.html` (cópia de `grade-controle/tests/fixtures/sei41/caixa_prazos.html`: 10 linhas, atribuídos `teste01` ×5 e `teste02` ×1)
- Modify: `dist/manifest.json` — novo item em `content_scripts`: `matches` e `exclude_matches` iguais aos do item de `js/sei-functions-pro.js` (Controle), `js: ["js/init_aviso_atribuicao.js"]`, `run_at: "document_idle"`, sem `all_frames`.

**Interfaces:**
- Consumes: Tasks 1–3; `lerCaixaDaPagina` (`@nucleo/dominio/caixa`), `caixaInteira`/`filtroAtivoNaCaixa` (Task 2), `lerContexto` (`@nucleo/sei`), `paginaDe` (`@nucleo/sessao/pagina`)
- Produces:
  - `meusNaTela(doc: Document, url: string, login: string): ProcessoNaCaixa[]` — `atribuido` comparado com `login` sem diferenciar maiúsculas, com `trim`.
  - `interface DepsAviso { doc: Document; url: string; agora(): number; local: { get(k: string): Promise<unknown>; set(k: string, v: unknown): Promise<void> }; config(): Promise<ConfigAviso>; enviar(msg: MensagemAviso): Promise<unknown>; recarregar(): void; oculto(): boolean; esperar(ms: number): Promise<void>; sorteio(): number }`
  - `type MensagemAviso = { tipo: "avisoAtribuicao:notificar"; titulo: string; mensagem: string } | { tipo: "avisoAtribuicao:podeRecarregar" }` (exportado de `src/pagina/controle.ts`, usado pela Task 5)
  - `aoCarregar(d: DepsAviso): Promise<string[]>` — devolve os ids notificados.
  - `tentarRecarga(d: DepsAviso): Promise<boolean>` — devolve se recarregou.

**Comportamento:**
- `aoCarregar`: config desligada → `[]` sem ler nem gravar. Sem `login` ou `unidade.id` no `lerContexto` → `[]`. Grava `chaveUltimaCarga(host) = agora()`. `inteira = caixaInteira(doc) && !filtroAtivoNaCaixa(doc)`. `compararBase` com a base de `chaveBase(...)`, grava a base nova, e com `novos` não vazio envia **uma** `avisoAtribuicao:notificar` com `montarNotificacao` dos processos novos.
- `tentarRecarga`: config ligada, `oculto()`, nenhum checkbox marcado nas tabelas da caixa, `podeRecarregarAgora(cfg, new Date(agora()), ultimaCarga)`; então `enviar({tipo:"avisoAtribuicao:podeRecarregar"})` precisa responder `{ ok: true }`; então `esperar(sorteio() * 15_000)`, relê `ultimaCarga` (desiste se outra aba gravou nesse meio-tempo), grava `agora()` e chama `recarregar()`.
- `main.ts`: só em `acao=procedimento_controlar` e `window.top === window`. `config()` lê `chrome.storage.sync.get("dataValues")` via `lerConfigAviso`. `enviar` usa `chrome.runtime.sendMessage` na forma com callback embrulhada em Promise (funciona no MV2 do Firefox). Roda `aoCarregar` uma vez e um `setInterval` de 60 s chamando `tentarRecarga`. Opção desligada em `storage.onChanged` não precisa de tratamento especial: `tentarRecarga` relê a config a cada tick.

- [ ] **Step 1: Write the failing tests** (`verificar-pagina.ts`) com o fixture, injetando `#lnkUsuarioSistema` com `title="Teste Um (teste01/SP)"` e `#lnkInfraUnidade` no `body`, e `DepsAviso` falsos (mapa em memória para `local`, lista de mensagens enviadas, contador de recargas):

```ts
assert.equal(meusNaTela(doc, URL, "TESTE01").length, 5);
// desligado: não lê nem grava
assert.deepEqual(await aoCarregar(deps({ ligado: false })), []); assert.equal(local.size, 0);
// primeira carga: base gravada, nenhuma mensagem
assert.deepEqual(await aoCarregar(d), []); assert.equal(enviadas.length, 0);
// atribui mais um a teste01 no DOM (troca o texto da última célula de uma linha "teste02") e recarrega
assert.equal((await aoCarregar(d)).length, 1);
assert.equal(enviadas.filter((m) => m.tipo === "avisoAtribuicao:notificar").length, 1);
// sem login legível: nada
assert.deepEqual(await aoCarregar(depsSemUsuario), []);
// recarga: visível → não; oculta + background ok → recarrega 1x
assert.equal(await tentarRecarga({ ...d, oculto: () => false }), false);
assert.equal(await tentarRecarga(dOcultaOk), true); assert.equal(recargas, 1);
// background responde ok:false → não recarrega
assert.equal(await tentarRecarga(dOcultaNegado), false);
// segunda aba: outra aba gravou ultimaCarga durante a espera → desiste
assert.equal(await tentarRecarga(dOutraAbaGravaNaEspera), false);
// checkbox marcado → não recarrega
```

- [ ] **Step 2:** `npx tsx tests/verificar.ts` → FAIL.
- [ ] **Step 3: Implement** `leitura.ts`, `controle.ts`, `main.ts`, `build.mjs`; incluir o item no `dist/manifest.json`.
- [ ] **Step 4:** `npx tsx tests/verificar.ts && npx tsc --noEmit && node build.mjs` → PASS; `dist/js/init_aviso_atribuicao.js` gerado e ASCII; `node -e "JSON.parse(require('fs').readFileSync('../dist/manifest.json'))"` sem erro.
- [ ] **Step 5: Commit** `feat(aviso-atribuicao): leitura da caixa, base e recarga no Controle`

---

### Task 5: Serviço de background (notificação e ociosidade), Chrome e Firefox

**Files:**
- Create: `aviso-atribuicao/src/background/servico.ts`, `src/background/main.ts`, `tests/verificar-background.ts`
- Modify: `aviso-atribuicao/build.mjs` (entrada `js/aviso-atribuicao-bg.js`, `target` com `firefox102`)
- Modify: `dist/background.js` — primeira instrução executável: `try { importScripts("js/aviso-atribuicao-bg.js"); } catch (e) { console.log(e); }`
- Modify: `dist/manifest.json` — `optional_permissions` passa a incluir `"idle"`
- Modify: `tools/gerar-pacote-firefox.mjs` — `background.scripts: ['js/ponte-firefox.js', 'js/aviso-atribuicao-bg.js']`

**Interfaces:**
- Consumes: `MensagemAviso` (Task 4)
- Produces: `ligarServicoAviso(api: ApiBg): void`, com `ApiBg` = o subconjunto usado de `chrome` (`runtime.id`, `runtime.getURL`, `runtime.onMessage`, `permissions.onAdded`, `notifications?`, `idle?`, `tabs.update`, `windows.update`), acessado **na hora do uso** (permissão opcional concedida depois do início deixa `api.notifications`/`api.idle` definidos só a partir daí). `main.ts` passa `typeof browser !== "undefined" ? browser : chrome`.

**Comportamento:**
- Só atende `sender.id === api.runtime.id` com `sender.tab`. Responde por `sendResponse` e `return true` (vale nos dois navegadores).
- `podeRecarregar`: sem `api.idle` → `{ ok: false }`; senão `{ ok: (await api.idle.queryState(900)) === "active" }`.
- `notificar`: sem `api.notifications` → ignora. `create("aviso-atribuicao:" + tabId + ":" + Date.now(), { type: "basic", iconUrl: api.runtime.getURL("icons/icon-128.png"), title, message })` com `title`/`message` cortados em 200 caracteres.
- Clique: listener de `notifications.onClicked` registrado uma vez (na partida, se houver a API, e também em `permissions.onAdded` e antes do primeiro `create`). Para ids `aviso-atribuicao:<tabId>:…`: `tabs.update(tabId, { active: true })`, depois `windows.update(tab.windowId, { focused: true })`, depois `clear(id)`. Aba já fechada: só limpa.

- [ ] **Step 1: Write the failing tests** com uma `ApiBg` falsa:

```ts
// remetente estranho é ignorado
// sem idle → { ok: false }; idle "active" → { ok: true }; "idle"/"locked" → { ok: false }
// sem notifications → nenhum create, sem exceção
// com notifications → 1 create, id começa com "aviso-atribuicao:7:", title cortado em 200
// clique em "aviso-atribuicao:7:123" → tabs.update(7, {active:true}) e windows.update(<windowId>, {focused:true}); clique em "rotina-pendente:x" → nada
// permissão concedida depois (notifications passa a existir) → onClicked registrado uma única vez
```

- [ ] **Step 2:** `npx tsx tests/verificar.ts` → FAIL.
- [ ] **Step 3: Implement** e aplicar as mudanças em `dist/background.js`, `dist/manifest.json`, `tools/gerar-pacote-firefox.mjs`.
- [ ] **Step 4:** `npx tsx tests/verificar.ts && npx tsc --noEmit && node build.mjs` → PASS; `node tools/gerar-pacote-firefox.mjs` gera o pacote com os dois scripts de background e `idle` em `optional_permissions` (conferir o manifest gerado).
- [ ] **Step 5: Commit** `feat(aviso-atribuicao): notificacao e consulta de ociosidade no background (Chrome e Firefox)`

---

### Task 6: Opções da extensão, permissão e manual

**Files:**
- Modify: `opcoes-pagina/src/schema-dados.ts` — seção `controle`, logo após `gradecontrole`:
  - `avisoatribuicao` · chave · `padrao: false` · ícone `fa fa-bell` · `manual: "AVISOATRIBUICAO"` · rótulo **"Avisar quando um processo for atribuído a mim"** · ajuda: "Notificação de área de trabalho quando um processo passa a estar atribuído a você. Com a aba do Controle de Processos aberta em segundo plano, o SEI Pro a recarrega no intervalo escolhido, só de segunda a sexta, dentro da faixa de horário e com o computador em uso."
  - `avisoatribuicao_intervalo` · seleção · escolhas `15`/"A cada 15 minutos", `30`/"A cada 30 minutos", `60`/"A cada 60 minutos" · `padrao: "30"` · dependência `{ de: "avisoatribuicao", quando: true }`
  - `avisoatribuicao_inicio` · seleção · `6`…`14` ("6h"…"14h") · `padrao: "8"` · mesma dependência
  - `avisoatribuicao_fim` · seleção · `10`…`22` ("10h"…"22h") · `padrao: "18"` · mesma dependência
- Create: `opcoes-pagina/src/avisoAtribuicao.ts`, `opcoes-pagina/tests/verificar-aviso-atribuicao.ts` (registrar em `tests/verificar.ts`)
- Modify: `opcoes-pagina/src/main.ts` — ligar `ligarPermissaoAviso` após montar o painel; em `gravar()`, antes de serializar, `conferirFaixaAviso(coletarConfigGeral(painel))` → com mensagem, `avisar("erro", msg)` e `return null`.
- Create: `pages/AVISOATRIBUICAO.md` (o que faz, que vem desligado, faixa/intervalo, que a aba precisa ficar aberta, que não é tempo real, que o computador ocioso/bloqueado não recarrega). Modify: `README.md` (lista de módulos).

**Interfaces:**
- Consumes: `OPCOES_AVISO`, `faixaValida` (Task 1)
- Produces:
  - `ligarPermissaoAviso(raiz: ParentNode, pedir: (permissoes: string[]) => Promise<boolean>, avisar: (msg: string) => void): void` — no `change` de `#itemConfigGeral_avisoatribuicao` marcado, chama `pedir(["notifications", "idle"])`; negado ou erro → desmarca, dispara `change` (para as dependências esconderem) e `avisar("Sem permissão para notificações, o aviso de atribuição não funciona.")`.
  - `conferirFaixaAviso(itens: Array<{ name: string; value: unknown }>): string | null` — chave ligada e `!faixaValida(Number(inicio), Number(fim))` → `"A faixa do aviso de atribuição deve ter no máximo 10 horas, com o fim depois do início."`; senão `null`.

- [ ] **Step 1: Write the failing tests:** `conferirFaixaAviso` (ligada 8–18 → null; ligada 7–18 → mensagem; desligada 7–20 → null); `ligarPermissaoAviso` com linkedom (marcar + `pedir` resolve `false` → checkbox desmarcado e `avisar` chamado 1x; `pedir` resolve `true` → continua marcado; desmarcar → `pedir` não é chamado); `verificar-schema`/`verificar-render` existentes continuam passando com as 4 opções novas.
- [ ] **Step 2:** `cd opcoes-pagina && npm run verificar` → FAIL.
- [ ] **Step 3: Implement**; `pedir` em `main.ts` = `(p) => api.permissions.request({ permissions: p })`.
- [ ] **Step 4:** `npm run verificar && npx tsc --noEmit && node build.mjs` → PASS (gera `dist/html/options.js`).
- [ ] **Step 5: Commit** `feat(opcoes): aviso de atribuicao (desligado por padrao), permissao e faixa de horario`

---

### Task 7: Verificação no SEI de treinamento

Sem código novo; corrige o que aparecer e commita junto com a correção.

- [ ] **Step 1:** Recarregar a extensão no Chrome for Testing (porta 9444, SEI SP 4.1.5 de treinamento) e confirmar que, **sem ligar a opção**, o Controle não grava nenhuma chave `avisoAtribuicao:*` em `chrome.storage.local`.
- [ ] **Step 2:** Ligar a opção → o navegador pede notificações + ociosidade → salvar 8–18/30 min. Tentar 7–18 → aviso de erro e nada salvo.
- [ ] **Step 3:** Abrir o Controle (base gravada, sem notificação). Atribuir um processo ao próprio usuário por outra aba e recarregar o Controle → uma notificação; clique traz a aba para a frente.
- [ ] **Step 4:** Para a recarga, temporariamente forçar `intervaloMin` a 1 no console (ou ajustar a hora da faixa) com a aba do Controle em segundo plano → recarrega uma vez; com duas abas do Controle, só uma recarrega.
- [ ] **Step 5:** Repetir o Step 3 com a Grade de Controle ativa (a tabela nativa continua no DOM).
- [ ] **Step 6:** Gerar o pacote do Firefox e conferir a notificação lá (via `about:debugging`).
