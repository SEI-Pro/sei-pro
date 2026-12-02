# Módulo SEI Pro — fase 3 (Agente de IA pelo servidor do órgão) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** No modo módulo, o Agente de IA fala com o modelo por um repasse PHP do módulo (`ia.php`), com endereço e chave do órgão em `ConfiguracaoSEI.php`, abre em janela própria e não tem nenhuma configuração de provedor no navegador.

**Architecture:** `modulo-sei/php/ia.php` + classe `MdSeiProIA` conferem o login do SEI, saneiam o pedido `chat/completions` e o repassam com cURL em streaming SSE ao provedor do órgão. O injetor sinaliza `SEIPRO_MODULO.ia`; o bloco do Agente volta ao pacote mas só é injetado com IA; o shim abre o Agente em janela própria. No `agente-ia`, um serviço `"orgao"` aponta para `<base>ia.php` e, no modo módulo, a configuração é fixada nele e as telas de provedor/chave/MCP/skills por URL/câmbio/rotinas somem.

**Tech Stack:** PHP 7+/8 com cURL; TypeScript (esbuild, tsx, biome); Playwright contra `sei5-local`.

**Spec:** `docs/superpowers/specs/2026-12-02-modulo-sei-fase3-design.md` (continua as fases 1 e 2).

## Global Constraints

- Português do Brasil em comentários, commits, textos de UI, README e relatórios.
- A chave do órgão (`IA.Chave`) nunca chega ao navegador: nem em resposta, erro repassado (substituir toda ocorrência), cabeçalho, log ou pilha.
- `ia.php` só atende usuário logado no SEI (401 JSON sem chamar o provedor) e só pedido da própria origem: exige `X-SEIPro-Agente: 1`; recusa `Sec-Fetch-Site` ≠ `same-origin` quando presente e `Origin` de outra origem. Não usa `infra_hash`.
- Só `ia.php/chat/completions` (POST) e `ia.php/models` (GET), sempre para `IA.Url`; o navegador não escolhe destino, cabeçalhos nem caminho.
- `session_write_close()` antes de abrir a conexão com o provedor.
- Lista branca de campos do corpo: `model`, `messages`, `tools`, `tool_choice`, `stream`, `stream_options`, `temperature`, `top_p`, `max_tokens`, `max_completion_tokens`, `reasoning_effort`, `frequency_penalty`, `presence_penalty` (+ o que mais `agente-ia/src/motor/provedor.ts` envia hoje para serviços não-OpenRouter — conferir e documentar).
- Padrões: `TempoMaximo` 300 s; `TamanhoMaximo` 20 MB; `MaxSimultaneas` 10; `MaxSimultaneasPorUsuario` 2; corpo de erro repassado cortado em 16 KB.
- Registro de uso (`IA.LogUso`): uma linha por chamada (data, usuário, unidade, modelo, tokens de entrada/saída se houver, duração, status), nunca conteúdo nem chave.
- Fora do modo módulo (extensão), o Agente idêntico ao de hoje. "Modo módulo" = `window.SEIPRO_MODULO` definido.
- No modo módulo: serviço sempre `"orgao"`; sem campos de provedor/endereço/chave, sem MCP, sem skills por URL, sem câmbio, sem rotinas; a gaveta não tem a aba "Agente"; `abrirAgente` abre `html/agente.html` em janela `"seiProAgente"`.
- Sem `IA` configurada: nenhuma entrada do Agente (como na fase 2).
- JS gerado ASCII-only (`dist/js` com `\uXXXX`); PHP compatível com 7.x.
- Verificação: `cd modulo-sei && npm run verificar && npm run tipos && npm run checar`; `cd agente-ia && npm run verificar` (e `npm run build` quando tocar o Agente).
- Commits pequenos terminando com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`; nada de push.

## Review Focus

1. **Pedido sem login ou de outro site** chega ao `ia.php`: 401/403 e o provedor **não** é chamado. → testes na Task 2.
2. **Provedor devolve erro que ecoa a chave** (ex.: "invalid key sk-abc…"): a chave sai substituída. → teste na Task 1.
3. **Usuário fecha a janela do Agente no meio da resposta**: o PHP aborta a chamada ao provedor e libera a vaga. → teste na Task 2.
4. **Duas abas do SEI abertas e a janela do Agente**: o Agente fala com a aba certa e continua a conversa após o usuário navegar. → e2e na Task 6.
5. **Sessão do SEI expira com a janela do Agente aberta**: mensagem "Sua sessão do SEI expirou…", sem HTML de login renderizado como resposta. → testes nas Tasks 4 e 6.

---

### Task 1: `MdSeiProIA` — regras puras (configuração, saneamento, redação, limites, log)

**Files:**
- Create: `modulo-sei/php/MdSeiProIA.php`
- Test: `modulo-sei/tests/php/testar-ia.php`; Modify: `modulo-sei/package.json` (`verificar` roda também o teste novo)

**Interfaces:**
- Produces (todos `public static`, sem dependência do SEI):
  - `configuracao(array $arrIA): array` — valida e aplica padrões; devolve `[]` se `Url`, `Chave` ou `Modelos` faltarem/forem inválidos.
  - `sanearCorpo(array $arrCorpo, array $arrCfg): array` — devolve `['corpo' => array]` ou `['erro' => ['status' => int, 'mensagem' => string]]` (modelo ausente → `ModeloPadrao`; fora da lista → 400 "Modelo não permitido pelo órgão: <id>"; campos fora da lista branca removidos; `stream` forçado `true`).
  - `redigir(string $strTexto, array $arrCfg): string` — substitui toda ocorrência da `Chave` (e de cada valor de `Cabecalhos`) por `[chave do órgão]` e corta em 16384 bytes.
  - `modelosParaNavegador(array $arrCfg): array` — `{data: [{id, name, imagem, padrao, auxiliar}]}`; nunca `Url`/`Chave`.
  - `linhaDeUso(array $arrDados): string` — linha TSV sem conteúdo.
  - `class MdSeiProIAVagas` com `__construct(string $strDir, int $numGlobal, int $numPorUsuario)`, `ocupar(string $strUsuario): ?callable` (devolve o liberador ou `null` se lotado) — `flock` em arquivos por vaga no diretório (o SO solta se o processo morrer).
  - `usoDoPedaco(string $strLinhaSse): ?array` — extrai `usage` (`prompt_tokens`, `completion_tokens`) de um pedaço SSE.

- [ ] **Step 1: Testes que falham** (`testar-ia.php`, estilo de `testar-injetor.php`): configuração mínima válida e com padrões (`TempoMaximo` 300, `TamanhoMaximo` 20, `MaxSimultaneas` 10, `MaxSimultaneasPorUsuario` 2); configuração sem `Chave` → `[]`; `sanearCorpo` remove `provider`/`usage`/`parallel_tool_calls`/campo inventado e mantém os 13 da lista branca; modelo ausente → padrão; modelo fora → 400 com o texto exato; `redigir` com a chave no meio de um JSON de erro e repetida → nenhuma ocorrência; corta em 16384; `modelosParaNavegador` sem `Url`/`Chave` em nenhum valor (procurar as strings no JSON); `linhaDeUso` sem o texto de `messages` mesmo quando passado; vagas: 2 por usuário → 3ª `null`; liberar devolve a vaga; global 10 → 11ª `null`; `usoDoPedaco` lê `data: {...,"usage":{...}}`.
- [ ] **Step 2:** `php tests/php/testar-ia.php` → falha (classe inexistente).
- [ ] **Step 3:** Implementar `MdSeiProIA.php` (ISO-8859-1-safe; nomes no padrão do módulo `$strX/$numX/$arrX`).
- [ ] **Step 4:** `cd modulo-sei && npm run verificar` → verde.
- [ ] **Step 5:** Commit `feat(modulo-sei): regras do repasse de IA (MdSeiProIA)`.

### Task 2: `ia.php` — repasse em streaming

**Files:**
- Create: `modulo-sei/php/ia.php`
- Modify: `modulo-sei/build.mjs` (copiar `ia.php` para a raiz do pacote)
- Test: `modulo-sei/tests/verificar-ia.ts` (servidores `php -S`: um "SEI falso" que serve o `ia.php` com `SEI.php`/`SessaoSEI`/`ConfiguracaoSEI`/`LogSEI` falsos, e um "provedor falso" compatível OpenAI que emite SSE em pedaços com atraso); importar em `tests/verificar.ts`

**Interfaces:**
- Consumes: `MdSeiProIA` (Task 1).
- Produces: `POST <base>ia.php/chat/completions` e `GET <base>ia.php/models` (aceitar também `ia.php?op=chat` / `?op=models` quando não houver `PATH_INFO`). Respostas de erro do próprio módulo: JSON `{"error":{"message":"<pt-BR>","codigo":"<sessao|origem|modelo|tamanho|lotado|config|interno>"}}` com status 401/403/400/413/429/404/500.

Fluxo (spec, Desenho 1): incluir `SEI.php` → abrir sessão → conferir usuário logado (achar no código da Infra/SEI 5 o método certo; sem login → 401 `sessao`) → conferir origem (`X-SEIPro-Agente: 1`, `Sec-Fetch-Site`, `Origin`; senão 403 `origem`) → ler `ConfiguracaoSEI::getInstance()->getValor('MdSeiPro','IA',false)` → `configuracao()` (vazio → 404 `config`) → `models`: devolver; `chat`: `Content-Length`/corpo > `TamanhoMaximo` → 413; `sanearCorpo`; `ocupar` vaga (lotado → 429 + `Retry-After: 5`) → `session_write_close()` → desligar buffers → cabeçalhos SSE (`text/event-stream`, `no-cache`, `X-Accel-Buffering: no`) → cURL para `Url + /chat/completions` (+ `ParametrosUrl`), `Authorization: Bearer` ou `api-key`, `Cabecalhos`, `Proxy`, `set_time_limit(TempoMaximo)`; `WRITEFUNCTION` faz `echo`+`flush`, guarda `usage`, e aborta (retorna 0) quando `connection_aborted()`; status ≥ 400 do provedor → mesmo status e corpo `redigir()`, sem cabeçalhos do provedor; fim → liberar vaga e gravar `linhaDeUso` (se `LogUso`). Todo `Throwable` → 500 `interno`, sem pilha.

- [ ] **Step 1: Testes que falham** (`verificar-ia.ts`): sem login → 401 e o provedor falso não recebeu nada; sem `X-SEIPro-Agente` → 403 e nada no provedor; `Sec-Fetch-Site: cross-site` → 403; `models` sem `Url`/`Chave`; `chat` com streaming: o navegador recebe o 1º pedaço antes do provedor terminar (medir tempos), corpo que chegou ao provedor sem campos fora da lista e com `Authorization: Bearer <chave>`; `api-key` quando configurado; `ParametrosUrl` na query; erro 401 do provedor com a chave no corpo → navegador recebe 401 sem a chave; corpo grande → 413; 3ª chamada simultânea do mesmo usuário → 429; sessão liberada antes do streaming (o SEI falso expõe se `session_write_close` ocorreu antes do 1º byte do provedor); cliente desconecta no meio → o provedor falso vê a conexão fechada e a vaga volta; `LogUso` com uma linha sem conteúdo; exceção forçada → 500 sem pilha nem chave.
- [ ] **Step 2:** rodar → falha.
- [ ] **Step 3:** Implementar `ia.php` e a cópia no build.
- [ ] **Step 4:** `cd modulo-sei && npm run verificar && npm run tipos && npm run checar && npm run build` → verde; `saida/seipro/ia.php` existe.
- [ ] **Step 5:** Commit `feat(modulo-sei): repasse de IA em streaming (ia.php)`.

### Task 3: Agente volta ao pacote só com IA; janela própria

**Files:**
- Modify: `modulo-sei/src/tabela/gerarTabela.ts` (campo `soComIA` no bloco), `modulo-sei/build.mjs` (não usar mais `semArquivos` para o Agente; marcar o bloco de `js/init_agente.js`), `modulo-sei/php/MdSeiProInjetor.php` (pular bloco `soComIA` sem IA; `ia` em `SEIPRO_MODULO`), `modulo-sei/php/MdSeiProIntegracao.php` (passar `ia` ao injetor a partir de `MdSeiProIA::configuracao`), `modulo-sei/src/shim/instalar.ts` (manifesto sem `init_agente` sempre no modo módulo; CSS que esconde o Agente só quando `SEIPRO_MODULO.ia !== true`; tratador `abrirAgente`)
- Create: `modulo-sei/src/shim/background/agente.ts`
- Test: `modulo-sei/tests/verificar-tabela.ts`, `tests/php/testar-injetor.php`, `tests/verificar-shim.ts` (ou `verificar-tratadores.ts`), `tests/verificar-pacote.ts`

**Interfaces:**
- Consumes: `MdSeiProIA::configuracao` (Task 1); `Central.tratar` (fase 2).
- Produces: `BlocoInjecao.soComIA?: boolean`; config do injetor `arrConfig['ia'] => bool`; `SEIPRO_MODULO.ia: boolean`; `abrirJanelaDoAgente(janela: WindowLike, url: string, aviso: (texto: string) => void): void` em `background/agente.ts` — `window.open(url, "seiProAgente", "popup,width=420,height=<screen.availHeight>,left=<screen.availWidth-420>,top=0")`, `focus()` na janela devolvida; `null` (bloqueado) → `aviso("Permita janelas pop-up do SEI para abrir o Agente de IA.")`. Tratador `abrirAgente` responde `{ok: true}`.

- [ ] **Step 1: Testes que falham:** tabela: o bloco com `js/init_agente.js` tem `soComIA: true`, os outros não; PHP: sem `ia` o injetor não emite `init_agente.js` e `SEIPRO_MODULO.ia === false`; com `ia` emite e `ia === true`; shim: `getManifest()` no modo módulo nunca lista `init_agente.js` (com ou sem IA); CSS que esconde o Agente presente só sem IA; `abrirAgente` chama `open` com o nome `"seiProAgente"` e a URL `…/ext/html/agente.html`; popup bloqueado → aviso; pacote: `injecao.php` tem o bloco com `soComIA`.
- [ ] **Step 2:** rodar → falha.
- [ ] **Step 3:** Implementar. Ajustar os testes da fase 2 que afirmavam "init_agente fora da tabela".
- [ ] **Step 4:** `cd modulo-sei && npm run verificar && npm run tipos && npm run checar && npm run build` → verde.
- [ ] **Step 5:** Commit `feat(modulo-sei): Agente so com IA do orgao, em janela propria`.

### Task 4: Serviço `"orgao"` no provedor do Agente

**Files:**
- Modify: `agente-ia/src/motor/provedor.ts` (tipo `Servico`, `SERVICOS`, `cabecalhos`, `criarProvedor`, `listarModelos`, `aceitaImagem`, `conferirChave`, `mensagemDeErro`)
- Create: `agente-ia/src/motor/orgao.ts`
- Test: o teste do provedor existente em `agente-ia/tests/` (achar o arquivo que cobre `criarProvedor`) e importar no agregador `tests/verificar.ts`

**Interfaces:**
- Produces:
  - `Servico` ganha `"orgao"`; `SERVICOS.orgao` sem `painelChave`, sem `url` fixa.
  - `orgao.ts`: `modoModulo(w = window): boolean` (`typeof w.SEIPRO_MODULO !== "undefined"`); `baseDoOrgao(w = window): string` (`<SEIPRO_MODULO.base>ia.php`, absoluta na origem); `CABECALHO_ORGAO = { "X-SEIPro-Agente": "1" }`; `class ErroSessaoSei extends Error` (mensagem "Sua sessão do SEI expirou; recarregue a página.").
  - Com `servico: "orgao"`: URL = `baseDoOrgao()` + `/chat/completions` (ou `/models`); cabeçalhos = `Content-Type` + `CABECALHO_ORGAO`, **sem** `Authorization`; `credentials: "same-origin"`; sem campos só do OpenRouter; resposta com `r.redirected` ou `Content-Type` `text/html` → `ErroSessaoSei`; 401 com `codigo: "sessao"` → `ErroSessaoSei`; 429 `lotado` → mensagem "Muitas consultas ao mesmo tempo; tente de novo em instantes." (com repetição pelo `Retry-After` como já existe); `listarModelos` lê `{data:[{id,name,imagem}]}`; `aceitaImagem` usa `imagem` da lista (sem catálogo do OpenRouter); `conferirChave` → `{ok: true}` sem chamada.

- [ ] **Step 1: Testes que falham** com `fetch` falso: pedido "orgao" vai a `/sei/modulos/seipro/ia.php/chat/completions`, sem `Authorization`, com `X-SEIPro-Agente: 1` e `credentials: "same-origin"`, sem `provider`/`usage`/`parallel_tool_calls`; streaming lido normalmente; resposta redirecionada → `ErroSessaoSei`; HTML → `ErroSessaoSei`; 401 `sessao` → `ErroSessaoSei`; 429 → texto; `listarModelos` "orgao"; `aceitaImagem` "orgao" true/false pela lista; serviços existentes inalterados (testes atuais seguem verdes).
- [ ] **Step 2:** `cd agente-ia && npx tsx <arquivo de teste>` → falha.
- [ ] **Step 3:** Implementar.
- [ ] **Step 4:** `cd agente-ia && npm run verificar` → verde.
- [ ] **Step 5:** Commit `feat(agente-ia): servico de IA do orgao (modo modulo)`.

### Task 5: Painel e Estúdio do Agente no modo módulo

**Files:**
- Modify: `agente-ia/src/painel/config.ts` (função nova), `agente-ia/src/painel/main.ts` (aplicar ao carregar a configuração; esconder seções), `agente-ia/src/painel/campos-config.ts`, `agente-ia/src/painel/mcp-ui.ts`, `agente-ia/src/painel/skills.ts`, `agente-ia/src/painel/cambio.ts`/`gasto.ts`/`uso.ts` (o que exibe custo/câmbio), `agente-ia/src/painel/rotinas-ui.ts`, `agente-ia/src/estudio/main.ts:776`
- Rebuild: `dist/js/` do Agente (`cd agente-ia && npm run build`)
- Test: testes do painel/estúdio existentes em `agente-ia/tests/` + caso novo

**Interfaces:**
- Consumes: `modoModulo`, `ErroSessaoSei`, serviço `"orgao"` (Task 4).
- Produces: `aplicarModoModulo(cfg: Config): Config` em `painel/config.ts` — no modo módulo devolve `{...cfg, servico: "orgao", url: "", chave: ""}` e mantém o `modelo` só se estiver na lista do órgão (senão o padrão do órgão, lido de `/models`); aplicado toda vez que a configuração é lida (inclusive a sincronizada de outro lugar), e o painel **nunca grava** chave no modo módulo.

Comportamento no modo módulo: escondidos — escolha de serviço, endereço, chave, conferência de crédito, gasto em reais/câmbio, MCP (UI e ferramentas MCP do motor), skills por URL (as locais seguem), rotinas (UI e agendamento); seletor de modelo com a lista de `/models`; linha "Serviço de IA fornecido pelo órgão". `/models` 404 → tela "Agente de IA não configurado pelo órgão." (em vez da tela de chave). `ErroSessaoSei` → mensagem própria na conversa. Estúdio de Fluxo: mesmo serviço e mesmos campos escondidos. Fora do modo módulo: idêntico.

- [ ] **Step 1: Testes que falham:** `aplicarModoModulo` com e sem `SEIPRO_MODULO` (sem: objeto igual); modelo fora da lista → padrão; painel (DOM de teste já usado em `agente-ia/tests`) no modo módulo sem os campos de chave/endereço/serviço/MCP/rotinas/câmbio; com `/models` 404 → texto "Agente de IA não configurado pelo órgão."; Estúdio cria o provedor com `servico: "orgao"` no modo módulo.
- [ ] **Step 2:** rodar → falha.
- [ ] **Step 3:** Implementar e `npm run build` (bundles em `dist/js` com `\uXXXX`).
- [ ] **Step 4:** `cd agente-ia && npm run verificar` → verde; `cd modulo-sei && npm run verificar` → verde.
- [ ] **Step 5:** Commit `feat(agente-ia): painel e estudio no modo modulo usam so o servico do orgao` (bundles juntos).

### Task 6: README, e2e e relatório da fase 3

**Files:**
- Modify: `modulo-sei/README.md` (seção "Agente de IA": chaves de `IA`, exemplos OpenAI/OpenRouter/Azure/proxy, `LogUso`, limites, `X-Accel-Buffering`/`no-gzip`/timeouts/`post_max_size`/`MaxRequestWorkers`, LGPD: o conteúdo sai do servidor do órgão para o provedor escolhido pelo órgão)
- Create: `modulo-sei/tests/e2e/provedor-falso.ts` (servidor OpenAI-compatível com SSE e `tool_calls`, acessível do container — ex. `http://host.docker.internal:<porta>/v1`), `modulo-sei/tests/e2e/fase3.spec.ts`
- Create: `docs/superpowers/retomada/2026-12-02-modulo-sei-relatorio-fase3.md`

**Interfaces:**
- Consumes: tudo acima; `sei5-local` (`http://localhost:8800/sei`, `teste`/`teste`); configurar `IA` no `config/ConfiguracaoSEI.php` do `sei5-local` só durante o teste, com backup e restauração byte a byte (`cmp`).

- [ ] **Step 1:** Sem `IA`: nenhuma entrada do Agente; `ia.php/models` → 404.
- [ ] **Step 2:** Com `IA` apontando para o provedor falso: o ícone abre a janela `seiProAgente`; pergunta sobre o processo aberto; resposta chega aos poucos; uma `tool_call` do provedor falso (ex.: ler a árvore/documento) é executada na aba do SEI e o resultado volta ao provedor; nenhum pedido do navegador contém a chave (varrer cabeçalhos e corpos capturados); a gaveta não tem aba "Agente".
- [ ] **Step 3:** Com a janela aberta, navegar o SEI para outro processo e continuar a mesma conversa; com duas abas do SEI, o Agente usa a aba com foco.
- [ ] **Step 4:** Sem login (cookie removido) → `ia.php` 401 e o provedor falso não recebe nada; sessão expirada com a janela aberta → mensagem "Sua sessão do SEI expirou…".
- [ ] **Step 5:** Durante uma resposta longa (provedor falso lento), outra aba do SEI navega normalmente (sessão não travada); fechar a janela do Agente no meio → o provedor falso vê a conexão fechada.
- [ ] **Step 6:** Regressão: e2e das fases 1 e 2 seguem verdes (com e sem `IA`).
- [ ] **Step 7:** Relatório pt-BR no formato dos anteriores; README; restaurar `ConfiguracaoSEI.php`. Pequenos defeitos achados ao vivo podem ser corrigidos aqui, cada um com teste e commit próprio.
- [ ] **Step 8:** Commit `test(modulo-sei): e2e da fase 3; relatorio`.
