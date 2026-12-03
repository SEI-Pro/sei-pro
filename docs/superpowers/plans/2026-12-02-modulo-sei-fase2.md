# Módulo SEI Pro — fase 2 (funções sem a extensão) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Num SEI com o módulo e sem a extensão, fazer funcionar os apps do SEI Pro em iframe/aba própria, o painel lateral (como gaveta) e as mensagens que iam ao background, e fechar os bloqueios da 1ª implantação.

**Architecture:** O shim `chrome.*` (`modulo-sei/src/shim/`) ganha uma ponte: uma central no quadro de topo de cada aba liga os quadros da aba por `MessageChannel`, e as centrais das abas se falam por `BroadcastChannel` para os apps abertos em aba própria. A central também atende as mensagens que o `background.js` atendia (gaveta, aviso de atribuição, opções). O build passa a pôr o shim nas páginas `ext/html` e tira o Agente do pacote; o `sei-functions-pro.js` cede ao módulo como os legados; o injetor PHP aceita `<head>` maior e registra quando desiste.

**Tech Stack:** TypeScript (esbuild, tsx, biome), PHP 7+/8 puro, Playwright contra `sei5-local`.

**Spec:** `docs/superpowers/specs/2026-12-02-modulo-sei-fase2-design.md` (continua `docs/superpowers/specs/2026-12-01-modulo-sei-design.md`; relatório da fase 1 em `docs/superpowers/retomada/2026-12-01-modulo-sei-relatorio-fase1.md`).

## Global Constraints

- Português do Brasil em comentários, mensagens de commit, textos de UI e relatórios.
- Sem requisições extras ao SEI nem a servidores externos para a ponte funcionar (premissa: usar o DOM).
- Sem o módulo, a extensão se comporta **exatamente** como hoje (nada muda no mundo isolado sem a marca).
- Não mudar o código dos apps para "saber" do modo módulo quando o shim pode dar o que eles já esperam.
- JS gerado pelo build do módulo só com ASCII (`charset: "ascii"`); em `dist/js/*.js` acentos como `\uXXXX`.
- Toda função `sproCedeAoModulo()` é cópia idêntica da de `dist/js/init_all.js:6-10`.
- `LIMITE_RETIDO` = 524288 (512 KB); intervalo mínimo entre registros de desistência no LogSEI = 3600 s.
- Agente de IA fica fora do modo módulo (fase 3): `js/init_agente.js` sai da tabela e do manifesto embutido.
- `podeRecarregar`: carimbo em `localStorage["seipro-modulo/atividade"]`, gravado no máximo a cada 30 s, válido por 15 min (900000 ms).
- Gaveta: estado em `sessionStorage["seipro-modulo/gaveta"]` = `{aberta: boolean, aba: string, largura: number}`; fecha com X e Esc; fechar apaga o estado.
- Verificação do módulo: `cd modulo-sei && npm run verificar && npm run tipos && npm run checar` verde ao fim de cada task que toque `modulo-sei/`.
- Commits pequenos, terminando com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`; nada de push.

## Review Focus

1. **O SEI troca o documento de topo no meio de uma conversa** (quase todo clique): os apps em iframe devem receber `onDisconnect` e nada lança; a página nova reconecta sozinha. → teste "saída do quadro desconecta" (Task 3).
2. **Duas abas do SEI abertas**: o painel Monitorados da aba A não pode atender o `connect` da aba B. → teste "app em iframe de outra aba não recebe" (Task 4).
3. **`abrirPainel` pedido de dentro de um iframe** (árvore, visualização): a gaveta abre no quadro de topo, nunca dentro do iframe. → teste na Task 6.
4. **Armazenamento do site bloqueado** (`localStorage`/`sessionStorage` lançam): `tabId`, carimbo e gaveta caem para memória sem lançar. → testes nas Tasks 3, 5 e 6.
5. **SEI em HTTP sem TLS**: sem `crypto.randomUUID`, os apps em lote quebrariam. → teste do polyfill (Task 5).

---

### Task 1: Injetor — limite de 512 KB e registro da desistência

**Files:**
- Modify: `modulo-sei/php/MdSeiProInjetor.php:12,89-93` (constante; marcar desistência por limite)
- Modify: `modulo-sei/php/MdSeiProIntegracao.php:86-104,150-160` (registrar desistência com intervalo)
- Test: `modulo-sei/tests/php/testar-injetor.php:193-200` (o caso "limite de 64 KB" passa a 512 KB) e casos novos

**Interfaces:**
- Produces: `MdSeiProInjetor::LIMITE_RETIDO = 524288`; `public function desistiuPorLimite(): bool` (true só quando liberou por atingir o limite sem achar `</head>`); `MdSeiProIntegracao::registrarErroDoInjetor()` passa a registrar também `'SEIPRO{injetor}: <head> maior que 512 KB; pagina sem SEI Pro (' . $uri . ')'` com intervalo de 3600 s por marca própria (`seipro-modulo-limite.marca` no `sys_get_temp_dir()`), reusando a lógica de `registrarFalha` extraída para `private static function registrarComIntervalo($strMsg, $strNomeMarca)`.

- [ ] **Step 1: Testes que falham** em `testar-injetor.php`: (a) `<head>` com 100 KB de `<style>` antes de `</head>` em pedaços de 40 KB → injeta (`seipro-modulo` presente) e `desistiuPorLimite() === false`; (b) 600 KB sem `</head>` → libera intacto, `desistiuPorLimite() === true`; (c) final sem `</head>` abaixo do limite → `desistiuPorLimite() === false`; (d) o caso existente de 2×40000 passa a reter (abaixo do limite).
- [ ] **Step 2:** `php tests/php/testar-injetor.php` → falha em (a)/(b).
- [ ] **Step 3:** Implementar. O teste da integração como página web real (servidor embutido do PHP com `LogSEI` falso gravando em arquivo, `modulo-sei/tests/verificar-pacote.ts:165-180`) ganha um caso: página com `<head>` de 600 KB → um registro no log falso; segunda carga dentro de 3600 s → nenhum registro novo.
- [ ] **Step 4:** `cd modulo-sei && npm run verificar` → verde.
- [ ] **Step 5:** Commit `feat(modulo-sei): head ate 512 KB e desistencia registrada no LogSEI`.

### Task 2: `sei-functions-pro.js` cede ao módulo

**Files:**
- Modify: `dist/js/sei-functions-pro.js` (topo: incluir `sproCedeAoModulo`; envolver os efeitos de topo)
- Create: `modulo-sei/tests/verificar-sfp.ts`; Modify: `modulo-sei/tests/verificar.ts` (importar)

**Interfaces:**
- Consumes: `sproCedeAoModulo()` de `dist/js/init_all.js:6-10` (copiar idêntica).
- Produces: nada novo para outras tasks.

Efeitos de topo conhecidos (linhas atuais): IIFE `silenciarUnloadDoJqueryPro` (7), `restaurarBotaoJqueryUIPro(window.jQuery)` (216), `initAlertaCopiasSeiPro()` (350), `$(document).ready(function () { fnJqueryPro() })` (14432), `loadScriptPro()` (14572). Conferir com o parser se há outros (inclusive inicializadores de `var/const/let` que **mudam** algo — leituras como `$('#x').attr(...)` não contam).

- [ ] **Step 1: Teste que falha** `verificar-sfp.ts`: com `typescript` (`ts.createSourceFile`), listar os statements de topo; afirmar (a) existe `function sproCedeAoModulo` com texto idêntico ao de `init_all.js`; (b) todo statement de topo que não é declaração de função/classe nem `var/let/const` sem chamada com efeito é um `if (!sproCedeAoModulo()) { ... }`; (c) nenhum byte > 0x7F no arquivo. Rodar no cenário de caixa de areia de `verificar-legados.ts` se o arquivo carregar nos fakes dele: modo "cede" → nenhum `ready`, nenhum ouvinte, nenhuma classe no body; se não carregar (fakes insuficientes para 14 mil linhas), registrar no relatório da task e ficar só com (a)-(c).
- [ ] **Step 2:** `npx tsx tests/verificar-sfp.ts` → falha (b).
- [ ] **Step 3:** Envolver cada efeito em `if (!sproCedeAoModulo()) { ... }`. No modo módulo (cópia do módulo, `SEIPRO_MODULO` definido) e sem a marca, tudo roda como antes.
- [ ] **Step 4:** `npm run verificar` → verde; e2e de convivência fica para a Task 9.
- [ ] **Step 5:** Commit `fix(legados): sei-functions-pro.js cede ao modulo`.

### Task 3: Ponte na aba (central no topo + quadros)

**Files:**
- Create: `modulo-sei/src/shim/ponte/tipos.ts`, `modulo-sei/src/shim/ponte/central.ts`, `modulo-sei/src/shim/ponte/quadro.ts`
- Modify: `modulo-sei/src/shim/instalar.ts:58-114` (trocar `criarPorta`/`sendMessage`/`onConnect`/`tabs`/`windows` inertes pela ponte; manter o registro "sem destino" para o que ninguém atende)
- Test: `modulo-sei/tests/verificar-ponte.ts`; importar em `tests/verificar.ts`

**Interfaces:**
- Produces (`tipos.ts`):
  - `type Papel = "pagina" | "app"`
  - `interface Remetente { tab: { id: number; windowId: number }; frameId: number; url: string; id: string }` (`id` = `"seipro-modulo"`)
  - `type Tratador = (msg: unknown, remetente: Remetente) => unknown | Promise<unknown>` — devolver `undefined` = "não é comigo".
  - `interface Central { aba: { id: number; windowId: number }; registrar(q: RegistroQuadro): () => void; conectar(de: string, nome: string, porta: MessagePort): void; enviar(de: string, msg: unknown): Promise<{ atendida: boolean; resposta?: unknown }>; tratar(tipo: string, fn: Tratador): void }`
  - `interface RegistroQuadro { id: string; papel: Papel; url: string; topo: boolean; janela: WindowLike; aoConectar(nome: string, porta: MessagePort, remetente: Remetente): void; aoMensagem(msg: unknown, remetente: Remetente): Promise<{ atendida: boolean; resposta?: unknown }> }`
- Produces (`central.ts`): `criarCentral(o: { sessao: Storage; windowId?: number; aleatorio?: () => number }): Central` — `aba.id` inteiro positivo lido/gravado em `sessao["seipro-modulo/aba"]` (memória se lançar); `windowId` padrão `1`. Exposta no topo como `window.top.__seiproPonte` (o shim do topo cria; os outros quadros procuram ali).
- Produces (`quadro.ts`): `ligarQuadro(o: { janela: WindowLike; central: Central; papel: Papel; url: string; topo: boolean }): ApiPonte`, com `ApiPonte = { connect(info?: { name?: string }): Port; onConnect: Evento<[Port]>; sendMessage(msg: unknown, cb?: (r: unknown) => void): Promise<unknown>; onMessage: Evento<[unknown, Remetente, (r: unknown) => void]>; tabsGetCurrent(): Promise<{ id: number; windowId: number } | undefined>; windowsGetCurrent(): Promise<{ id: number }> }`. `Port` segue o formato de `chrome.runtime.Port` (`name`, `sender`, `postMessage`, `disconnect`, `onMessage`, `onDisconnect`).
- Papel do quadro: `"app"` quando `location.pathname` começa com `<base>ext/`; senão `"pagina"`.

Semântica (do spec, Desenho item 1): `connect` de qualquer quadro → `onConnect` em **todos os quadros app vivos da aba, exceto o que conectou**; nunca em quadros página. `sender` = `{tab: aba, frameId: 0 se topo senão >0 estável por quadro, url, id}`. A porta do lado receptor pertence ao quadro receptor (transferida por `postMessage` com `[porta]`, não por referência), para morrer com ele. `disconnect` de um lado → `onDisconnect` do outro. Saída de quadro (`pagehide`, ou quadro morto detectado ao entregar) → `onDisconnect` nas portas dele. Nenhum app aceitou → `onDisconnect` assíncrono no lado que conectou. `sendMessage` → tratadores da central (`tratar(tipo)`, casados por `msg.tipo`) e `onMessage` dos quadros app da aba exceto o remetente; a primeira resposta vale (callback e promessa); sem ninguém → `undefined` e a linha "sem destino" de sempre. `tabs.getCurrent()` só em quadro app → `{id: aba.id, windowId}`; em quadro página → `undefined` (como no content script). Mensagens com objetos não clonáveis falham como no Chrome (lança no `postMessage`).

- [ ] **Step 1: Testes que falham** (`verificar-ponte.ts`, Node com `MessageChannel` real e janelas falsas): `entrega só a apps` (página conecta; 2 apps e 1 página registrados → só os 2 apps disparam `onConnect`); `não entrega ao próprio quadro`; `sender correto` (`tab.id === central.aba.id`, `frameId === 0` para o topo, `url`); `mensagens nos dois sentidos`; `disconnect avisa o outro lado`; `saída do quadro desconecta` (registrar app, conectar, cancelar registro do app → `onDisconnect` na página); `sem receptor desconecta`; `tabs.getCurrent em app e em página`; `sendMessage com tratador responde` (callback e promessa); `sendMessage sem destino devolve undefined`; `aba.id estável na mesma sessão e com sessionStorage que lança`.
- [ ] **Step 2:** `npx tsx tests/verificar-ponte.ts` → falha (módulos inexistentes).
- [ ] **Step 3:** Implementar `tipos.ts`, `central.ts`, `quadro.ts`; ligar no `instalarShim` (o topo cria a central se `window.top.__seiproPonte` não existir; quadro sem acesso ao topo — origem diferente — fica com o comportamento inerte da fase 1).
- [ ] **Step 4:** `npm run verificar && npm run tipos && npm run checar` → verde (o `verificar-shim.ts` existente pode precisar trocar asserções de "inerte" por "sem destino quando ninguém atende").
- [ ] **Step 5:** Commit `feat(modulo-sei): ponte entre quadros da aba no shim`.

### Task 4: Ponte entre abas (apps em aba própria)

**Files:**
- Create: `modulo-sei/src/shim/ponte/entreAbas.ts`
- Modify: `modulo-sei/src/shim/ponte/central.ts` (usar o canal)
- Test: `modulo-sei/tests/verificar-ponte-abas.ts`; importar em `tests/verificar.ts`

**Interfaces:**
- Consumes: `Central`, `RegistroQuadro`, `Remetente` (Task 3).
- Produces: `criarCentral` aceita `canal?: BroadcastChannelLike | null` (`{ postMessage(m): void; onmessage: ((ev: { data: unknown }) => void) | null; close(): void }`), padrão `new BroadcastChannel("seipro-modulo-ponte")` quando existir. `entreAbas.ts` exporta `ligarEntreAbas(central, canal)`.

Semântica: um `connect` também chega, pelo canal, às outras abas, mas lá só é entregue a um **app que é o quadro de topo da própria aba** (Ferramentas de PDF, opções, painel em janela); apps em iframe de outra aba não recebem. As mensagens da porta entre abas viajam pelo canal com um id de porta (o `MessagePort` não atravessa `BroadcastChannel`); `disconnect` e a saída da aba (`pagehide` do topo) viram aviso de desconexão no canal. `sender.tab.id` é o `aba.id` da aba de origem. Nada do tráfego dentro da mesma aba passa pelo canal.

- [ ] **Step 1: Testes que falham**, com duas centrais e um `BroadcastChannel` real do Node com o mesmo nome: `app de topo de outra aba recebe`; `app em iframe de outra aba não recebe`; `sender.tab.id é da aba de origem`; `mensagens e disconnect atravessam`; `saída da aba de origem desconecta o app`; `tráfego da mesma aba não usa o canal` (canal espião sem mensagens).
- [ ] **Step 2:** rodar → falha.
- [ ] **Step 3:** Implementar.
- [ ] **Step 4:** `npm run verificar && npm run tipos && npm run checar` → verde.
- [ ] **Step 5:** Commit `feat(modulo-sei): ponte entre abas para apps em aba propria`.

### Task 5: Tratadores do background na central (exceto gaveta) e `randomUUID`

**Files:**
- Create: `modulo-sei/src/shim/background/atividade.ts`, `modulo-sei/src/shim/background/tratadores.ts`
- Modify: `modulo-sei/src/shim/instalar.ts` (registrar tratadores no topo; carimbo em todo quadro; polyfill; `openOptionsPage`)
- Test: `modulo-sei/tests/verificar-tratadores.ts`; importar em `tests/verificar.ts`

**Interfaces:**
- Consumes: `Central.tratar(tipo, fn)` (Task 3).
- Produces:
  - `atividade.ts`: `CHAVE_ATIVIDADE = "seipro-modulo/atividade"`, `ligarCarimbo(janela: WindowLike, local: Storage, agora: () => number): void` (ouve `keydown`, `pointerdown`, `wheel` em captura e passivo; grava no máximo a cada 30000 ms), `ativoNosUltimos(local: Storage, agora: number, janelaMs = 900000): boolean`.
  - `tratadores.ts`: `registrarTratadores(central: Central, d: { local: Storage; agora: () => number; notificacao: NotificationLike | undefined; urlIcone: string; focar: () => void }): void`, registrando `avisoAtribuicao:notificar` (cria `Notification(titulo, {body: mensagem, icon})` só se `permission === "granted"`, títulos cortados em 200 caracteres como `aviso-atribuicao/src/background/servico.ts`; responde `{ok: true}`) e `avisoAtribuicao:podeRecarregar` (`{ok: ativoNosUltimos(...)}`).
  - `instalar.ts`: `runtime.openOptionsPage(cb?)` → `window.open(getURL("html/options.html"), "_blank")`, callback/promessa resolvem; `instalarRandomUUID(alvo)` define `crypto.randomUUID` (UUID v4 a partir de `getRandomValues`) só quando falta.
- `abrirAgente` e `escolherArquivoEmJanela` **não** ganham tratador (seguem "sem destino").

- [ ] **Step 1: Testes que falham:** `notificar com permissão cria notificação`; `notificar sem permissão não cria e responde ok`; `texto cortado em 200`; `podeRecarregar com carimbo de 10 min → ok true`; `carimbo de 16 min → ok false`; `sem carimbo → ok false`; `carimbo grava no máximo a cada 30 s`; `localStorage que lança → podeRecarregar ok false, sem exceção`; `randomUUID instalado quando falta` (formato `/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/`); `randomUUID existente não é trocado`; `openOptionsPage abre options.html`.
- [ ] **Step 2:** rodar → falha.
- [ ] **Step 3:** Implementar.
- [ ] **Step 4:** `npm run verificar && npm run tipos && npm run checar` → verde.
- [ ] **Step 5:** Commit `feat(modulo-sei): aviso de atribuicao, opcoes e randomUUID sem a extensao`.

### Task 6: Gaveta no lugar do painel lateral

**Files:**
- Create: `modulo-sei/src/shim/background/gaveta.ts`
- Modify: `modulo-sei/src/shim/instalar.ts` (no topo: registrar `abrirPainel` e remontar a gaveta a cada carga)
- Test: `modulo-sei/tests/verificar-gaveta.ts`; importar em `tests/verificar.ts`

**Interfaces:**
- Consumes: `Central.tratar` (Task 3); `chrome.storage.session` do shim (área `session`).
- Produces: `CHAVE_GAVETA = "seipro-modulo/gaveta"`; `criarGaveta(d: { doc: Document; sessao: Storage; urlPainel: (aba: string) => string; gravarAbaDoPainel: (aba: string) => Promise<void> }): { abrir(aba: string): void; fechar(): void; restaurar(): void }`. Tratador `abrirPainel`: aba ∈ `favoritos | historico | projetos | demandas` (outra → `favoritos`, como `dist/background.js:122`), chama `abrir(aba)` e grava `painelAba = {aba, janela: windowId, t: Date.now()}` no `storage.session` do shim.

Comportamento: elemento único `#seipro-gaveta` no documento de topo, com cabeçalho (título "SEI Pro", botão X com `aria-label="Fechar"`), alça de arrastar à esquerda e `<iframe>` de `html/painel.html#aba=<aba>` (`urlPainel`). Largura padrão 400 px, mínimo 320, máximo 60% da janela. Empurra o conteúdo (`margin-right` no `<html>` igual à largura) em vez de cobri-lo. Abrir com a gaveta aberta só troca a aba (via `painelAba`; não recarrega o iframe). Esc no documento de topo ou no documento do iframe da gaveta fecha. Estado em `sessionStorage[CHAVE_GAVETA]`; `restaurar()` remonta logo que o `<body>` existe, sem animação; fechar apaga o estado e o `margin-right`. Estilo com a paleta do SEI Pro, prefixo `seipro-`, sem depender do CSS do SEI.

- [ ] **Step 1: Testes que falham** (DOM com `linkedom` ^0.18.13, já usado em `sei-comum` e `favoritos`; adicionar como devDependency do `modulo-sei`): `abrir cria a gaveta com o iframe da aba`; `abrir de novo troca a aba sem recriar o iframe`; `aba desconhecida vira favoritos`; `X fecha e apaga o estado`; `Esc fecha`; `restaurar remonta com aba e largura salvas`; `largura limitada a [320, 60%]`; `pedido vindo de um quadro iframe abre no topo` (via central, remetente com `frameId > 0`); `sessionStorage que lança → abre sem persistir, sem exceção`.
- [ ] **Step 2:** rodar → falha.
- [ ] **Step 3:** Implementar.
- [ ] **Step 4:** `npm run verificar && npm run tipos && npm run checar` → verde.
- [ ] **Step 5:** Commit `feat(modulo-sei): gaveta no lugar do painel lateral`.

### Task 7: Pacote — shim nas páginas `ext/html` e Agente fora

**Files:**
- Modify: `modulo-sei/build.mjs:36-37,126-141` (manifesto sem o Agente para tabela e shim; tag do shim nas páginas)
- Modify: `modulo-sei/src/tabela/gerarTabela.ts` (função nova)
- Modify: `modulo-sei/src/shim/main.ts` (sem `SEIPRO_MODULO`, deriva a configuração do próprio `src`)
- Modify: `modulo-sei/README.md` (Agente ausente até a fase 3; limitação em HTTP sem TLS: sem notificação, seletor de arquivo e área de transferência)
- Test: `modulo-sei/tests/verificar-tabela.ts`, `modulo-sei/tests/verificar-pacote.ts`, `modulo-sei/tests/verificar-shim.ts`

**Interfaces:**
- Produces: `semArquivos(manifesto: Manifesto, arquivos: string[]): Manifesto` em `gerarTabela.ts` — tira os arquivos das listas `js`/`css` de cada `content_scripts`; entradas que ficam sem `js` e sem `css` saem. Build: `const manifestoModulo = semArquivos(manifesto, ["js/init_agente.js"])`, usado em `gerarTabela` e no `define` do shim.
- Páginas `ext/html/*.html`: logo após `<head ...>`, `<meta name="seipro-modulo" content="<versao>"><script src="../../compat/chrome-shim.js"></script>` (nada inline). `main.ts`: se `window.SEIPRO_MODULO` não existe, define `{ versao: manifesto.version, base: new URL("../", document.currentScript.src).pathname, carregados: [] }` antes de instalar.

- [ ] **Step 1: Testes que falham:** `semArquivos tira init_agente.js e a entrada vazia`; `semArquivos preserva as outras entradas e não muda o original`; pacote: `injecao.php sem init_agente.js`; `manifesto embutido no chrome-shim.js sem init_agente.js`; `toda página ext/html tem meta + script do shim antes de qualquer outro <script>`; `ext/html/agente.html continua no pacote` (não quebra links); shim: `sem SEIPRO_MODULO deriva base de currentScript.src` (`/sei/modulos/seipro/compat/chrome-shim.js` → base `/sei/modulos/seipro/`).
- [ ] **Step 2:** rodar → falha.
- [ ] **Step 3:** Implementar; `npm run build`.
- [ ] **Step 4:** `npm run verificar && npm run tipos && npm run checar` → verde.
- [ ] **Step 5:** Commit `feat(modulo-sei): shim nas paginas da extensao e Agente fora do pacote`.

### Task 8: Painéis embutidos voltam no modo módulo (desfaz a Ruling 17)

**Files:**
- Modify: `sei-comum/src/painel/embutido.ts` (tirar a saída antecipada de `emModoModulo`)
- Modify: `sei-comum/tests/verificar-embutido.ts`, `favoritos/tests/verificar-painel.ts`, `projetos/tests/pagina/verificar-pagina.ts`, `demandas/tests/pagina/verificar-pagina.ts` (o caso "não monta no modo módulo" vira "monta no modo módulo, com o iframe em `getURL`")
- Rebuild: `dist/js/init_favoritos.js`, `dist/js/projetos/pagina.js`, `dist/js/demandas/pagina.js`, `dist/js/init_projetos.js`, `dist/js/init_demandas.js` (os que o build de cada subprojeto regenerar)

**Interfaces:**
- Consumes: nada das tasks anteriores em código; depende delas para funcionar ao vivo (Task 9).
- `emModoModulo` continua exportada se outro código a usar (`grep -rn emModoModulo --include=*.ts`); senão, removê-la e seu teste.

- [ ] **Step 1:** Trocar as asserções nos quatro testes → rodar e ver falhar.
- [ ] **Step 2:** Implementar em `embutido.ts`.
- [ ] **Step 3:** `cd sei-comum && npm run verificar` (950+ ok); `favoritos`, `projetos`: `npm run verificar` e `npm run build`; `demandas`: `node build.mjs` (o `verificar` dele tem 1 falha preexistente, "sem projeto com etapas abertas" — conferir que é a única).
- [ ] **Step 4:** Commit `fix(paineis): paineis embutidos voltam no modo modulo` (bundles juntos).

### Task 9: E2E da fase 2 e relatório

**Files:**
- Modify: `modulo-sei/tests/e2e/modulo.spec.ts`, `modulo-sei/tests/e2e/helpers.ts`
- Create: `docs/superpowers/retomada/2026-12-02-modulo-sei-relatorio-fase2.md`

**Interfaces:**
- Consumes: tudo acima; ambiente `sei5-local` (`http://localhost:8800/sei`, `teste`/`teste`; o login tem dois `#pwdSenha`); pacote montado de `modulo-sei/saida/seipro` deste worktree.

Critério (spec, Objetivos item 8), cada um um teste ou passo medido:
- [ ] **Step 1:** Chrome sem extensão: os três painéis embutidos aparecem no Controle; adicionar um processo aos Monitorados e vê-lo listado depois de recarregar.
- [ ] **Step 2:** Botões de Monitorados/Histórico/Projetos abrem a gaveta na aba certa; abrir um processo pela lista com a gaveta aberta mantém a gaveta aberta na mesma aba; X e Esc fecham.
- [ ] **Step 3:** Abrir uma operação de cada app em iframe (Ações em lote, Documentos em lote, Processos em lote, Comparador, Link permanente) e conferir que o shim não registra "sem destino" para os canais deles; Ferramentas de PDF em nova aba a partir de um processo encontra a aba do SEI e lista os documentos.
- [ ] **Step 4:** Página de opções pelo ícone: alterar uma configuração e vê-la valer depois de recarregar.
- [ ] **Step 5:** Zero erros de console vindos do shim ou de `ext/html`; pedidos ao SEI só os que a extensão faria nas mesmas ações (comparar com a extensão sozinha, módulo desligado pelo interruptor).
- [ ] **Step 6:** Convivência (extensão também carregada): nenhum pedido `chrome-extension://` nas páginas do módulo (a exceção da fase 1, Chosen/FontAwesome do `sei-functions-pro.js`, some) e nada duplicado; sem o módulo, linha de base da fase 1 inalterada.
- [ ] **Step 7:** Relatório em pt-BR no formato do da fase 1: resultado por critério, correções feitas na etapa, o que segue sem destino (registro do shim), insumo da fase 3 (Agente, CORS de serviços externos). Pequenos defeitos achados ao vivo podem ser corrigidos aqui, cada um com teste e commit próprio.
- [ ] **Step 8:** Commit `test(modulo-sei): e2e da fase 2; relatorio`.
