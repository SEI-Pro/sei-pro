# Módulo SEI Pro para o SEI (fase 1: injeção) — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** um módulo PHP do SEI que, interceptando a saída das páginas, injeta o JavaScript/CSS do SEI Pro nos mesmos lugares que a extensão, com uma camada `chrome.*` falsa para os scripts inicializarem sem a extensão; e a extensão cede onde o módulo estiver.

**Architecture:** um gerador (TS) transforma `dist/manifest.json` numa tabela PHP de blocos de injeção. No SEI, `MdSeiProIntegracao::inicializar()` liga um `ob_start`; um injetor PHP puro (`MdSeiProInjetor`) decide, por resposta, se é HTML de `controlador.php` e insere marca + configuração + shim + blocos no `<head>`. Os arquivos do `dist/` vão dentro do módulo (`seipro/ext/`) e são servidos pelo próprio SEI. Na extensão, um teste de "módulo presente" (meta no DOM sem `window.SEIPRO_MODULO`) faz cada ponto de entrada não inicializar.

**Tech Stack:** PHP (sintaxe compatível com 7.3, roda em 8.2 no `sei5-local`), TypeScript + esbuild + tsx (padrão dos subprojetos do repo, ex.: `aviso-atribuicao/`), Playwright para ponta a ponta contra `sei5-local`.

**Spec:** `docs/superpowers/specs/2026-12-01-modulo-sei-design.md`

**Onde executar:** branch `feat/modulo-sei` num worktree próprio (a master local é usada por outra sessão e tem alterações dela pendentes). O `sei5-local` fica em `/Users/phs/Develop/Git/ANTAQ/SEI/sei5-local` (não é repositório git; mudanças nele são só de ambiente).

## Global Constraints

- Classe `MdSeiProIntegracao`, diretório `modulos/seipro`, recursos SIP futuros `md_seipro_*`, parâmetros futuros `MD_SEIPRO_*`. `getInstituicao()` = `SEI Pro`. Nada de ANTAQ no código.
- PHP: arquivos só ASCII; sintaxe compatível com PHP 7.3 (sem `match`, `?->`, `str_contains`, propriedades tipadas); nenhum arquivo do core do SEI alterado.
- Tudo o que o módulo insere no HTML é ASCII puro; o resto do HTML é preservado byte a byte (páginas ISO-8859-1).
- JS gerado com `charset: "ascii"` no esbuild (acentos como `\uXXXX`, regra do projeto).
- Nada carregado de servidor externo; os arquivos vêm de `<base do SEI>/modulos/seipro/ext/`.
- Interruptor do órgão: `ConfiguracaoSEI` chave `MdSeiPro` → `Ativo` (booleano); ausente = ligado.
- Configuração inicial = a de uma instalação nova da extensão (nenhuma semeadura).
- Fase 1 testada só no SEI 5.0.0 local (`http://localhost:8800/sei`, `teste`/`teste`); `inicializar` aceita SEI ≥ 4.
- Extensão sem o módulo na página: comportamento idêntico ao de hoje.
- Bibliotecas removidas dos blocos no modo módulo: `js/lib/jquery-3.4.1.min.js`, `js/lib/jquery-ui.min.js`.
- Campos nunca persistidos pelo shim (casam por nome, em qualquer profundidade do valor): `/^(KEY_USER|API_KEY)$|api[_-]?key|secret|senha|password|token/i`.

## Review Focus

1. **Saída em pedaços** — página do SEI que chama `flush()` no meio: o callback do buffer recebe vários pedaços; a injeção acontece uma única vez, no pedaço onde está o `<head>`, e os demais passam intactos (teste na Task 2).
2. **Bytes ISO-8859-1** — corpo com bytes `\xE7\xE3` etc.: saem idênticos; nenhuma função `mb_*`/`iconv` no caminho (teste na Task 2).
3. **`<header>` e maiúsculas** — `<HEAD lang=pt>` é reconhecido; `<header>` dentro do body nunca é confundido com `<head>` (teste na Task 2).
4. **Sem `Sec-Fetch-Dest`** — navegador/proxy que não manda o cabeçalho: tratar como janela de topo (injeta blocos `all_frames: false`) (teste na Task 2).
5. **`localStorage` indisponível ou cheio** — `setItem` lança: o shim não quebra a inicialização; o callback do `set` é chamado, `runtime.lastError` fica preenchido durante o callback e o erro aparece uma vez no console (teste na Task 3).

---

### Task 1: Subprojeto `modulo-sei/` e gerador da tabela de injeção

**Files:**
- Create: `modulo-sei/package.json`, `modulo-sei/tsconfig.json`, `modulo-sei/biome.json` (copiar o padrão de `aviso-atribuicao/`; devDependencies: `esbuild`, `tsx`, `typescript`, `@biomejs/biome`, `@types/node`, `@types/chrome`, `@playwright/test`)
- Create: `modulo-sei/src/tabela/gerarTabela.ts`
- Test: `modulo-sei/tests/verificar-tabela.ts`, `modulo-sei/tests/verificar.ts` (agregador, como em `aviso-atribuicao/tests/verificar.ts`)

**Interfaces:**
- Produces:
  ```ts
  export type RunAt = "document_start" | "document_end" | "document_idle";
  export interface BlocoInjecao { incluir: string[]; excluir: string[]; js: string[]; css: string[]; runAt: RunAt; allFrames: boolean }
  export function padraoParaRegex(padrao: string): string        // corpo PCRE ancorado ^...$, sem delimitadores, sobre caminho+query
  export function gerarTabela(manifesto: { content_scripts: any[] }, opcoes: { removerJs: string[] }): BlocoInjecao[]
  export function tabelaParaPhp(tabela: BlocoInjecao[], versao: string): string   // "<?php return array('versao'=>..., 'blocos'=>array(...));"
  ```
  No PHP, cada bloco é `array('incluir'=>[...], 'excluir'=>[...], 'js'=>[...], 'css'=>[...], 'run_at'=>'...', 'all_frames'=>bool)`.
- Scripts npm: `verificar` (= `tsx tests/verificar.ts && php tests/php/testar-injetor.php`, o PHP chega na Task 2), `tipos`, `checar`.

- [ ] **Step 1: Escrever os testes**

```ts
// padraoParaRegex: descarta esquema e host; '*' vira '.*'; o resto é escapado
assert.equal(padraoParaRegex("*://*.br/*controlador.php?acao=procedimento_trabalhar*"),
             "^/.*controlador\\.php\\?acao=procedimento_trabalhar.*$");
assert.equal(padraoParaRegex("*://*.br/sei/*"), "^/sei/.*$");
assert.equal(padraoParaRegex("http://localhost/sei/*"), "^/sei/.*$");
// gerarTabela com o manifesto real do dist
const m = JSON.parse(readFileSync("../dist/manifest.json", "utf8"));
const t = gerarTabela(m, { removerJs: ["js/lib/jquery-3.4.1.min.js", "js/lib/jquery-ui.min.js"] });
assert.equal(t.length, m.content_scripts.length);                       // 34 no Lab 3.9.5
assert.ok(t.every(b => !b.js.includes("js/lib/jquery-3.4.1.min.js")));
assert.ok(t.every(b => new Set(b.incluir).size === b.incluir.length));   // hosts diferentes, mesmo caminho: deduplicado
assert.equal(t[0].runAt, "document_start"); assert.equal(t[1].runAt, "document_idle"); // ausente = document_idle
assert.equal(t[0].allFrames, false);                                       // ausente = false
// tabelaParaPhp: ASCII puro e PHP válido
const php = tabelaParaPhp(t, m.version);
assert.ok(/^[\x00-\x7F]*$/.test(php));
// executar `php -r 'var_export(count((include "<tmp>")["blocos"]));'` e conferir "34"
```

- [ ] **Step 2: Rodar e ver falhar** — `cd modulo-sei && npx tsx tests/verificar.ts` → FAIL (módulo inexistente).
- [ ] **Step 3: Implementar `gerarTabela.ts`** com as assinaturas acima. Strings PHP com aspas simples, escapando `\\` e `'`; regexes usadas depois com delimitador `#` (escapar `#` no corpo).
- [ ] **Step 4: Rodar e ver passar** — mesmo comando → `modulo-sei: todas as verificacoes passaram`.
- [ ] **Step 5: Commit** — `git add modulo-sei && git commit -m "feat(modulo-sei): gerador da tabela de injecao a partir do manifesto"`

---

### Task 2: Injetor PHP (puro, sem dependências do SEI)

**Files:**
- Create: `modulo-sei/php/MdSeiProInjetor.php`
- Test: `modulo-sei/tests/php/testar-injetor.php` (função `afirmar($cond, $msg)`; `exit(1)` na primeira falha; imprime `injetor: ok`)

**Interfaces:**
- Consumes: formato PHP da tabela (Task 1).
- Produces:
  ```php
  class MdSeiProInjetor {
    // $arrContexto: 'script' (SCRIPT_NAME), 'uri' (REQUEST_URI), 'cabecalhos' (headers_list()), 'destino' (HTTP_SEC_FETCH_DEST ou '')
    // $arrConfig:   'versao', 'base' (ex.: '/sei/modulos/seipro/')
    public function __construct(array $arrTabela, array $arrContexto, array $arrConfig);
    public function processarPedaco($strPedaco, $numFase); // callback de ob_start: devolve o pedaço (alterado no máximo uma vez)
    public static function deveInjetar(array $arrContexto); // bool: filtro de resposta
    public function blocosDaPagina();                       // blocos que casam (uri, excluir, all_frames x destino)
  }
  ```
- HTML inserido logo após a abertura de `<head ...>` (regex `/<head(\s[^>]*)?>/i`, nunca `<header`), nesta ordem:
  1. `<meta name="seipro-modulo" content="VERSAO">`
  2. `<script>window.SEIPRO_MODULO={"versao":...,"base":...,"carregados":[...js da página...]};</script>` (`json_encode` com `JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT|JSON_UNESCAPED_SLASHES`)
  3. `<script src="BASE/compat/chrome-shim.js?vVERSAO"></script>`
  4. `<link rel="stylesheet" href="BASE/ext/CSS?vVERSAO">` de todos os blocos que casam
  5. `<script src="BASE/ext/JS?vVERSAO"></script>` dos blocos `document_start`

  e antes de `</head>`: `<script defer src=...>` dos blocos `document_end`/`document_idle`. Ordem do manifesto; cada arquivo uma vez por página. Os itens 1-3 entram sempre que `deveInjetar` for verdadeiro, mesmo sem bloco casando (a marca diz "este SEI tem o módulo"; desvio consciente da spec, que pedia ao menos um bloco).
- `deveInjetar` é verdadeiro só se: `basename(script) === 'controlador.php'`; nenhum `Content-Type:` em `cabecalhos` que não comece por `text/html`; nenhum `Content-Disposition: attachment`.

- [ ] **Step 1: Escrever os testes** (casos, com uma tabela de 3 blocos montada no próprio teste):
  - `controlador_ajax.php`, `Content-Type: application/json`, `text/xml`, `Content-Disposition: attachment` → pedaço devolvido idêntico;
  - HTML sem `<head>` → idêntico;
  - `<HEAD lang="pt">` reconhecido; `<body><header>` sem `<head>` → idêntico;
  - ordem 1→5 e `defer` antes de `</head>`; `chrome-shim.js` aparece antes de qualquer `ext/js/`;
  - arquivo listado em dois blocos aparece uma vez;
  - `excluir` casando → bloco fora; `all_frames=false` com `destino='iframe'` → fora; com `destino=''` → dentro;
  - corpo com `"\xE7\xE3o"` → bytes preservados (comparar `substr` antes/depois do trecho inserido);
  - **pedaços:** `processarPedaco("<html><he", PHP_OUTPUT_HANDLER_START)` seguido de `processarPedaco("ad><title>x</title></head><body>", PHP_OUTPUT_HANDLER_FINAL)` → a saída concatenada tem a injeção uma vez; o injetor guarda o pedaço incompleto até achar `>` da tag `<head` (limite: se acumular 64 KB sem achar `<head`, desiste e libera tudo intacto);
  - tudo inserido é ASCII;
  - tabela malformada (ex.: `'blocos'` ausente) → devolve o pedaço intacto (o chamador registra o erro).
- [ ] **Step 2: Rodar e ver falhar** — `php modulo-sei/tests/php/testar-injetor.php` → erro de classe inexistente.
- [ ] **Step 3: Implementar `MdSeiProInjetor.php`** (casar `incluir`/`excluir` com `preg_match('#'.$re.'#', $uri)`).
- [ ] **Step 4: Rodar e ver passar** — `injetor: ok`; `cd modulo-sei && npm run verificar` passa.
- [ ] **Step 5: Commit** — `git commit -m "feat(modulo-sei): injetor PHP da saida das paginas"`

---

### Task 3: Camada de compatibilidade `chrome.*`

**Files:**
- Create: `modulo-sei/src/shim/instalar.ts`, `modulo-sei/src/shim/armazenamento.ts`, `modulo-sei/src/shim/main.ts`
- Test: `modulo-sei/tests/verificar-shim.ts` (com `Storage` falso baseado em `Map`, e um que lança no `setItem`)

**Interfaces:**
- Produces:
  ```ts
  export const CAMPOS_SENSIVEIS: RegExp;                           // valor exato das Global Constraints
  export function semSensiveis(valor: unknown): unknown;            // cópia profunda sem os campos sensíveis
  export interface OpcoesShim { base: string; manifesto: object; local: Storage; sessao: Storage }
  export function instalarShim(alvo: any, opcoes: OpcoesShim): void; // não faz nada se alvo.chrome?.runtime?.id já existir
  ```
  `main.ts`: lê `window.SEIPRO_MODULO.base`, o manifesto embutido no build (`define` do esbuild, Task 4) e chama `instalarShim(window, { base, manifesto, local: localStorage, sessao: sessionStorage })`.
- Chaves no `localStorage`: `seipro-modulo/<area>/<chave>` (`area` = `local` | `sync`); `session` usa `sessionStorage` com o mesmo esquema.
- Valores em memória (por página) guardam a versão completa; o que vai para o `Storage` passa por `semSensiveis`.

- [ ] **Step 1: Escrever os testes**
  - `runtime.getURL("js/x.js") === base + "ext/js/x.js"`; `runtime.getManifest()` devolve o manifesto passado; `runtime.id === "seipro-modulo"`; `alvo.browser === alvo.chrome`;
  - `storage.local.get` nas formas `"k"`, `["a","b"]`, `{a: 1}` (padrão), `null` (tudo); com callback **e** com promessa;
  - `set` → `get` devolve o valor; `remove`, `clear` só apagam o prefixo do shim (uma chave alheia `outra` continua);
  - `onChanged` dispara `{k: {oldValue, newValue}}, "local"` no `set`; um evento `storage` de outra aba com chave `seipro-modulo/sync/k` dispara `onChanged` com área `"sync"`;
  - `set({dataValues: [{KEY_USER: "x", configGeral: {a: 1}}]})` → o `Storage` não contém `"x"`, contém `configGeral`; o `get` na mesma página devolve `KEY_USER: "x"`;
  - `Storage` que lança: `set` chama o callback com `chrome.runtime.lastError.message` preenchido só durante o callback, a promessa rejeita, `console.warn` uma vez;
  - `runtime.sendMessage({tipo: "abrirPainel"})` resolve `undefined` e avisa uma vez por `tipo`; `runtime.connect()` devolve porta com `postMessage`, `onMessage.addListener`, `onDisconnect.addListener`, `disconnect` inertes;
  - alvo com `chrome.runtime.id = "real"` → `instalarShim` não altera nada.
- [ ] **Step 2: Rodar e ver falhar** — `npx tsx tests/verificar.ts`.
- [ ] **Step 3: Implementar** os três arquivos.
- [ ] **Step 4: Rodar e ver passar.**
- [ ] **Step 5: Commit** — `git commit -m "feat(modulo-sei): camada chrome.* para rodar sem a extensao"`

---

### Task 4: Classe de integração, empacotamento e instalação no `sei5-local`

**Files:**
- Create: `modulo-sei/php/MdSeiProIntegracao.php`, `modulo-sei/build.mjs`, `modulo-sei/README.md` (instalação: copiar `seipro/` para `[SEI]/sei/web/modulos/seipro`, linha `'MdSeiProIntegracao' => 'seipro'` em `Modulos`, interruptor `MdSeiPro`), `modulo-sei/.gitignore` (`saida/`, `node_modules/`)
- Test: `modulo-sei/tests/verificar-pacote.ts`
- Modify (ambiente, fora do repo): `sei5-local/config/ConfiguracaoSEI.php` (somar `'MdSeiProIntegracao' => 'seipro'` em `$arrCandidatos`); create `sei5-local/docker-compose.override.yml` montando `${SEIPRO_MODULO_DIR}:/opt/sei/web/modulos/seipro:ro`; `mkdir sei5-local/fontes/sei/web/modulos/seipro` (ponto de montagem dentro da montagem somente leitura); `SEIPRO_MODULO_DIR=<worktree>/modulo-sei/saida/seipro` no `.env`.

**Interfaces:**
- Consumes: `gerarTabela`/`tabelaParaPhp` (Task 1), `MdSeiProInjetor` (Task 2), `src/shim/main.ts` (Task 3).
- Produces (layout de `modulo-sei/saida/seipro/`, que é o que vai no zip):
  ```
  MdSeiProIntegracao.php  MdSeiProInjetor.php  injecao.php
  compat/chrome-shim.js
  ext/   ← cópia de ../dist sem background.js, sem manifest_*.json, sem *.map
  ```
  e `modulo-sei/saida/mod-sei-pro-<versao>.zip`. `npm run build -- --manifesto <caminho>` (padrão `../dist/manifest.json`); versão = `version` do manifesto.
- `MdSeiProIntegracao`: `getNome()` = `SEI Pro`, `getVersao()` = versão do manifesto (lida de `injecao.php`), `getInstituicao()` = `SEI Pro`. `inicializar($strVersaoSEI)`: se versão < 4 ou interruptor `false` (`ConfiguracaoSEI::getInstance()->getValor('MdSeiPro', 'Ativo', false, true)`, mesma assinatura usada em `PaginaSEI.php` para `OrgaoTopoJanela`), não faz nada; senão `ob_start(array($objInjetor, 'processarPedaco'))`. Base = `rtrim(dirname($_SERVER['SCRIPT_NAME']), '/') . '/modulos/seipro/'`. Qualquer `Throwable` ao montar → `LogSEI::getInstance()->gravar('SEIPRO{inicializar}: ' . $e->getMessage(), InfraLog::$ERRO)` e segue sem buffer.

- [ ] **Step 1: Escrever `verificar-pacote.ts`**: roda o build num diretório temporário e afirma o layout acima; `ext/manifest.json` existe; `ext/background.js` e `ext/manifest_antaq.json` não; `compat/chrome-shim.js` é ASCII e contém a `version` do manifesto (manifesto embutido); todos os `.php` passam em `php -l`; o zip existe.
- [ ] **Step 2: Rodar e ver falhar.**
- [ ] **Step 3: Implementar** `build.mjs` e `MdSeiProIntegracao.php`.
- [ ] **Step 4: Rodar e ver passar** — `npm run verificar`.
- [ ] **Step 5: Instalar no `sei5-local`** (mudanças de ambiente acima) e `docker compose up -d`.
- [ ] **Step 6: Conferir no ar** — `curl -s -o /dev/null -w '%{http_code}' http://localhost:8800/sei/modulos/seipro/ext/js/init_all.js` → `200`; depois de logar (script Playwright curto ou navegador), Infra > Módulos lista `SEI Pro`, e o HTML do Controle de Processos começa o `<head>` com `<meta name="seipro-modulo"`. `docker compose logs app` sem erro PHP.
- [ ] **Step 7: Commit** — `git commit -m "feat(modulo-sei): classe de integracao e empacotamento"`

---

### Task 5: Extensão cede ao módulo — módulos TypeScript

**Files:**
- Create: `sei-comum/src/pagina/moduloSei.ts`
- Test: `sei-comum/tests/` (no padrão existente do `sei-comum`; `linkedom` para o DOM)
- Modify: o `src/pagina/main.ts` (ou equivalente) de cada subprojeto que gera um ponto de entrada listado em `dist/manifest.json` — identificar pelo banner `GERADO por <subprojeto>/build.mjs` no início de cada `dist/js/init_*.js` e `protecao-sessao.js`.

**Interfaces:**
- Produces:
  ```ts
  export function extensaoDeveCeder(doc: Document, win: Window): boolean;       // meta[name="seipro-modulo"] presente E win.SEIPRO_MODULO indefinido
  export function aguardarDecisaoModulo(doc: Document, win: Window): Promise<boolean>; // resolve assim que o 1º elemento do <head> existir (MutationObserver no documentElement) ou no DOMContentLoaded; true = ceder
  ```
  No mundo isolado da extensão `window.SEIPRO_MODULO` nunca é visível (é variável da página); no modo módulo é. Por isso o mesmo teste serve aos dois.

- [ ] **Step 1: Testes do `moduloSei.ts`**: sem meta → `false`; meta e sem `SEIPRO_MODULO` → `true`; meta e com `SEIPRO_MODULO` → `false`; `aguardarDecisaoModulo` resolve `true` quando a meta é o primeiro filho acrescentado ao `<head>` e `false` quando o primeiro filho é outro elemento; resolve no `DOMContentLoaded` se o `<head>` nunca ganhar filho.
- [ ] **Step 2: Rodar e ver falhar; Step 3: implementar; Step 4: ver passar.**
- [ ] **Step 5: Aplicar em cada ponto de entrada** — logo no início do fluxo principal: `if (await aguardarDecisaoModulo(document, window)) return;` (para `run_at: document_idle`, `extensaoDeveCeder` síncrono basta). Rodar o `npm run build` de cada subprojeto (que já roda o `verificar` dele); todos passam; os `dist/js/*` regenerados entram no commit.
- [ ] **Step 6: Commit** — `git commit -m "feat(extensao): pontos de entrada TS cedem ao modulo SEI Pro"`

---

### Task 6: Pontos de entrada legados — ceder e não carregar duas vezes

**Files:**
- Modify: `dist/js/init_all.js`, `dist/js/init.js`, `dist/js/init_arvore.js`, `dist/js/init_visualizacao.js`, `dist/js/init_visualizacao_html.js`, `dist/js/init_db.js`, `dist/js/init_ferramentaspdf.js`, `dist/js/init_editor.js` (os que não forem gerados por TS; conferir o banner)

**Interfaces:**
- Produces, definidos como **declaração de função** (redeclarar entre arquivos é permitido) no topo de cada arquivo acima:
  ```js
  function sproCedeAoModulo() // mesma regra de extensaoDeveCeder, síncrona
  function sproGetScript(caminho) // modo extensão: idêntico a $.getScript(getUrlExtension(caminho));
                                  // modo módulo (window.SEIPRO_MODULO definido): não faz nada se caminho estiver em
                                  // SEIPRO_MODULO.carregados ou já pedido nesta página; senão $.getScript(getUrlExtension(caminho)).
                                  // Devolve sempre algo com .done/.then (jqXHR ou $.Deferred().resolve()).
  ```
- Não envolver o arquivo inteiro num bloco `if` (mudaria o escopo de `const`/`let`/funções usados por outros arquivos). O corte é feito nos pontos de ação: chamadas `$.getScript(getUrlExtension(...))` viram `sproGetScript(...)`, e o código imperativo de topo (o que roda ao carregar o arquivo) fica atrás de `if (!sproCedeAoModulo())`.
- Os arquivos são JS ASCII (`\uXXXX` para acentos; a ferramenta Edit converte, o grep do BSD não detecta).

- [ ] **Step 1: Inventário** — listar, por arquivo, as chamadas `getScript` e os trechos imperativos de topo; anotar no commit.
- [ ] **Step 2: Aplicar** as trocas.
- [ ] **Step 3: Conferir modo extensão sem módulo** — carregar a cópia da extensão com `localhost` nos `matches` (receita em `reference_sei5_local_docker`) num Chrome for Testing próprio, com o módulo desligado (`MdSeiPro` → `Ativo` = `false`): Controle de Processos, processo, documento e editor sem erro novo de console em relação à master (comparar a lista de erros).
- [ ] **Step 4: Commit** — `git commit -m "feat(extensao): pontos de entrada legados cedem ao modulo e nao recarregam arquivos"`

---

### Task 7: Ponta a ponta e relatório da fase 1

**Files:**
- Create: `modulo-sei/tests/e2e/playwright.config.ts` (baseURL `http://localhost:8800/sei/`), `modulo-sei/tests/e2e/modulo.spec.ts`, `modulo-sei/tests/e2e/helpers.ts` (login: há dois `#pwdSenha`, preencher os dois)
- Create: `docs/superpowers/retomada/2026-12-01-modulo-sei-relatorio-fase1.md`

**Interfaces:**
- Consumes: pacote instalado (Task 4) e extensão alterada (Tasks 5-6).

- [ ] **Step 1: Linha de base com a extensão** (módulo desligado): em Controle de Processos, processo (`procedimento_trabalhar` + árvore), visualização de documento e editor, registrar os elementos que o SEI Pro acrescenta (ids e classes com `Pro`/`spro`/`seipro` que não existem com tudo desligado). Salvar como `modulo-sei/tests/e2e/linha-de-base.json`.
- [ ] **Step 2: Escrever `modulo.spec.ts`** — Chrome **sem** extensão, módulo ligado:
  - cada uma das quatro telas tem `meta[name="seipro-modulo"]` e `window.SEIPRO_MODULO`;
  - os elementos da linha de base do Controle de Processos estão presentes;
  - nenhum erro de console vindo de `compat/chrome-shim.js`, nem `Identifier '...' has already been declared`;
  - `GET controlador_ajax.php` de uma ação usada na página responde sem `seipro-modulo` no corpo;
  - por tela, anotar (`test.info().annotations`) quais arquivos da tabela carregaram e quais erros apareceram.
- [ ] **Step 3: Teste de convivência** — persistent context com a extensão carregada **e** o módulo ligado: os elementos da linha de base aparecem uma vez só (sem duplicar), e nenhum `chrome-extension://` é pedido pela página depois do carregamento.
- [ ] **Step 4: Rodar** — `cd modulo-sei && npx playwright test -c tests/e2e` → passa.
- [ ] **Step 5: Escrever o relatório**: tabela bloco a bloco do manifesto (carregou / quebrou / inerte por falta de background), mensagens sem destino registradas pelo shim (`sendMessage`/`connect` por `tipo`) — o insumo da fase 2.
- [ ] **Step 6: Commit** — `git commit -m "test(modulo-sei): ponta a ponta no SEI 5 local e relatorio da fase 1"`
