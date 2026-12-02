# Módulo SEI Pro para o SEI — desenho (fase 3: Agente de IA pelo servidor do órgão)

Data: 02/12/2026 · Situação: para aprovação (revisado após leitura de construtor) · Continua as fases 1 e 2
(`2026-12-01-modulo-sei-design.md`, `2026-12-02-modulo-sei-fase2-design.md`). Branch `feat/modulo-sei`.

## Intenção

Decisão do autor: no modo módulo, o Agente de IA fala com o modelo **pelo servidor do órgão**. O órgão controla o
endereço (provedor) e as chaves; o usuário final **não configura nada** e **não pode** usar chave própria (decisão
do autor: "só o do órgão"). Consequências desejadas: nenhuma chave no navegador (some o bloqueio "segredos do
Agente" da fase 1), o órgão decide para onde vai o conteúdo dos documentos, e o Agente aparece para todos sem
configuração individual.

Hoje (extensão) o navegador chama o provedor direto, com a chave do usuário; o contrato é um só — `POST
<base>/chat/completions` com streaming SSE, formato OpenAI (`agente-ia/src/motor/provedor.ts`, `criarProvedor`,
que já aceita um `fetch` injetado; `listarModelos` usa `<base>/models`). Isso permite um repasse fino no servidor:
o módulo recebe o mesmo pedido e o encaminha ao endereço do órgão com a chave do órgão.

## Objetivos (fase 3)

1. **Repasse no servidor.** Arquivo próprio do módulo, `modulos/seipro/ia.php`, com dois caminhos:
   `ia.php/chat/completions` (POST; recebe o corpo `chat/completions`, valida e encaminha ao endereço configurado,
   devolvendo a resposta **em streaming** SSE) e `ia.php/models` (GET; modelos permitidos). Com a base do provedor
   no Agente = `<base>ia.php`, o Agente monta `.../chat/completions` e `.../models` como já faz hoje.
2. **Configuração só no servidor.** Em `ConfiguracaoSEI.php`, chave `MdSeiPro` → `IA`:
   `['Url' => 'https://.../v1', 'Chave' => '...', 'Modelos' => ['id' => ['nome' => '...', 'imagem' => true], ...],
   'ModeloPadrao' => 'id', 'ModeloAuxiliar' => 'id' (opcional), 'Cabecalhos' => [...] (opcional),
   'Autenticacao' => 'bearer'|'api-key' (padrão `bearer`; `api-key` = cabeçalho `api-key`, Azure OpenAI),
   'ParametrosUrl' => ['api-version' => '...'] (opcional, Azure), 'Proxy' => 'http://proxy:porta' (opcional,
   saída do servidor para a internet), 'TempoMaximo' => 300 (s), 'TamanhoMaximo' => 20 (MB do pedido),
   'MaxSimultaneas' => 10, 'MaxSimultaneasPorUsuario' => 2, 'LogUso' => caminho (todos opcionais)]`.
   Sem `IA` configurada, o Agente não aparece (como na fase 2). A chave nunca sai do servidor: não vai a página,
   log, mensagem de erro nem resposta.
3. **Só usuário logado, só da própria origem.** O `ia.php` inclui o `SEI.php`, abre a sessão do SEI e **confere
   ele mesmo** que há usuário logado (`SessaoSEI::getInstance()->isBolUsuarioLogado()` ou equivalente, conferido
   no código da Infra) — sem isso, 401 JSON. Contra pedido forjado de outro site: exige o cabeçalho
   `X-SEIPro-Agente: 1` (força preflight entre origens, que o `ia.php` não atende), recusa `Sec-Fetch-Site`
   diferente de `same-origin` quando presente e `Origin` de outra origem. Não usa `infra_hash` (ver Abordagens).
4. **O servidor impõe as regras do órgão**, não o navegador: modelo fora da lista → recusa; corpo acima do limite →
   recusa; campos fora do contrato `chat/completions` → removidos; chamadas simultâneas acima do limite → 429.
5. **Agente de volta no modo módulo quando há IA configurada**: entradas visíveis (ícone, menu, aba "Agente" da
   `abrirAgente` abre o Agente **em janela própria** (decisão do autor, 02/12: a gaveta é remontada a cada
   navegação do SEI e a conversa se perderia; a janela sobrevive, como o painel lateral da extensão). Sem IA
   configurada, tudo como na fase 2 (escondido).
6. **No Agente, modo "serviço do órgão"**: no modo módulo o Agente usa sempre o repasse, **esconde** a
   configuração de provedor/endereço/chave, e o seletor de modelo mostra só os modelos do órgão. Fora do modo
   módulo (extensão), nada muda.
7. **Registro de uso por usuário**, sem conteúdo: uma linha por chamada (data, usuário, unidade, modelo, tokens de
   entrada/saída quando o provedor informa, duração, status) no arquivo `LogUso` (desligado se ausente). Nunca grava
   prompt, resposta, documento ou chave.
8. **Critério de sucesso** (`sei5-local`, Chrome sem a extensão, IA configurada com um servidor falso compatível e,
   se houver chave disponível, um provedor real): abrir o Agente (janela própria), mandar uma pergunta sobre o
   processo aberto e ver a resposta chegar aos poucos (streaming), usando ferramentas do SEI (ex.: ler um
   documento); navegar no SEI para outro processo e continuar a mesma conversa na janela do Agente; a chave não aparece em
   nenhum pedido do navegador; sem IA configurada, nenhuma entrada do Agente; sem login, `ia.php` responde 401 e não
   chama o provedor; sessão expirada → mensagem clara; o restante do SEI não trava durante uma resposta longa.

## Não-objetivos (fase 3)

- Chave própria do usuário no modo módulo (decisão do autor). Na extensão, tudo segue como hoje.
- Conectores MCP, download de skills por URL e cotação do dólar no modo módulo: desligados (chamadas externas do
  navegador, com segredos e CORS). Skills locais continuam. Conectores definidos pelo órgão: fase futura.
- Rotinas agendadas do Agente no modo módulo (dependem de `chrome.alarms` do background): desligadas. Fase futura.
- Cotas/limites de consumo por usuário e painel de uso: o registro do objetivo 7 é o insumo.
- Telas de administração no SEI e recurso/perfil no SIP: a configuração é só no `ConfiguracaoSEI.php` nesta fase.

## Antiobjetivos

- A chave do órgão chegar ao navegador por qualquer caminho (resposta, erro repassado, cabeçalho, pilha de exceção).
- O `ia.php` virar proxy aberto: só usuário logado, só `chat/completions`/`models` para a `Url` configurada; o
  navegador não escolhe destino, cabeçalhos nem caminho.
- Prender a sessão do PHP durante o streaming (o SEI do usuário travaria numa resposta longa) ou esgotar os
  processos do servidor do SEI (limites de simultaneidade).
- Deslogar o usuário (armadilha do `infra_hash`, ver Abordagens).
- Guardar conteúdo de documento ou conversa no servidor.
- Quebrar o SEI para quem não usa o SEI Pro, ou mudar a extensão fora do modo módulo.

## Abordagens consideradas (escolha do construtor do desenho; o autor delegou o "como")

**Onde fica o repasse:**
- A — ação AJAX pelo `controlador_ajax.php` (`processarControladorAjax`): **descartada após a leitura do
  construtor.** O controlador só chama `validarLink()`, não `validarSessao()`: sem sessão o `infra_hash` vira
  `sha256` da query, calculável por qualquer um (`InfraSessao.php:591-616`). Hash que não confere leva a `sair()`
  (302 e sessão destruída, `InfraSessao.php:785-787, 923-951`); o link assinado amarra a unidade
  (`infra_unidade_atual`: trocar de unidade em outra aba deslogaria); o Agente acrescenta `/chat/completions` à
  base (corromperia o hash); o link não pode ser assinado em `inicializar()` (antes do `session_start`); exceção
  não capturada vai ao navegador com a pilha (`InfraAjax::processarExcecao`).
- **B — arquivo próprio `modulos/seipro/ia.php` (escolhida):** confere o login ele mesmo, sem `infra_hash` (sem
  risco de deslogar), caminhos `/chat/completions` e `/models` naturais, funciona em qualquer página da mesma
  origem (gaveta, janela do Agente, Estúdio de Fluxo) sem levar link assinado, e captura todo erro.
- C — exigir um gateway à parte (LiteLLM, Azure API Management): o órgão já pode apontar a `Url` para um gateway
  próprio; exigir um seria peso para órgãos pequenos.

**Como o Agente usa o repasse:** serviço "orgao" explícito no `agente-ia` (a tela muda: os campos de chave somem)
× fingir pelo shim uma configuração "compatível" com chave falsa (a tela de chave continuaria visível). Escolhida
a primeira.

## Desenho

1. **PHP — `ia.php` + classe `MdSeiProIA`.**
   - `ia.php/chat/completions`: lê o corpo JSON (`php://input`, até `TamanhoMaximo`), confere `model` contra
     `Modelos` (ausente → `ModeloPadrao`; fora da lista → 400 com mensagem em pt-BR), remove campos fora do
     contrato (lista branca: `model`, `messages`, `tools`, `tool_choice`, `stream`, `stream_options`,
     `temperature`, `top_p`, `max_tokens`, `max_completion_tokens`, `reasoning_effort`, `frequency_penalty`,
     `presence_penalty`, e o que mais o Agente envia hoje — conferir em `provedor.ts:310-330, 596-618`), confere
     os limites de chamadas simultâneas (global e por usuário; acima → 429 com mensagem em pt-BR e `Retry-After`;
     a vaga é liberada mesmo se o processo morrer), chama `session_write_close()` **antes** de abrir a conexão de
     saída, desliga buffers, envia `Content-Type: text/event-stream`, `Cache-Control: no-cache`,
     `X-Accel-Buffering: no`, e repassa com cURL (`CURLOPT_WRITEFUNCTION` → `echo` + `flush()`), autenticação
     (`Authorization: Bearer` ou `api-key`), `ParametrosUrl`, `Proxy` e `Cabecalhos` do órgão;
     `set_time_limit(TempoMaximo)`. Navegador desconectou (`connection_aborted()`) → aborta a chamada ao provedor.
   - **Erro do provedor: repassa status e corpo** — o Agente se corrige lendo o texto (`max_tokens` →
     `max_completion_tokens`, `reasoning_effort`, parâmetro recusado, modelo sem visão, sem crédito;
     `provedor.ts:385, 596-618, 743-753`) — com toda ocorrência da chave substituída, sem cabeçalhos do provedor e
     cortado em 16 KB. Todo erro interno é capturado: resposta JSON curta, sem pilha.
   - `ia.php/models`: formato `/models` da OpenAI (`{data: [{id, name, ...}]}`) com os modelos permitidos, `imagem`
     e padrão/auxiliar como campos extras. Nunca a `Url` nem a `Chave`. Sem `IA` → 404.
   - Registro de uso (objetivo 7) ao fim de cada chamada, lendo `usage` do último pedaço SSE quando houver.
   - PHP 7+ (como o resto do módulo); sem dependências além de cURL. O pacote leva `ia.php` na raiz do módulo
     (o build hoje exclui `.php` só dentro de `ext/`).
2. **Descoberta.** O injetor acrescenta `ia: true|false` a `SEIPRO_MODULO` (presença e validade mínima de `IA`).
   Nas páginas `ext/html` (Agente, Estúdio), o shim consulta `GET <base>ia.php/models` uma vez por página.
3. **Shim/pacote.** O bloco do `init_agente.js` volta à tabela e ao manifesto embutido, e **a decisão passa a ser em
   tempo de execução**: o injetor PHP pula o bloco quando não há `IA`; o shim, sem IA, tira `js/init_agente.js` dos
   `content_scripts` que `runtime.getManifest()` devolve (o painel decide a aba "Agente" pelo manifesto,
   `favoritos/src/shell/painel.ts:50`) e mantém o CSS da fase 2 que esconde as entradas. Com IA: as entradas
   aparecem. **Janela própria:** no modo módulo, a gaveta **não** tem a aba "Agente" (o shim a tira do manifesto
   que o painel lê, mesmo com IA), e o tratador `abrirAgente` da central faz
   `window.open(getURL("html/agente.html"), "seiProAgente", <janela à direita, ~420 px de largura, altura da tela>)`,
   reaproveitando a janela já aberta (mesmo nome) e trazendo-a para a frente; popup bloqueado → aviso na página
   pedindo para permitir popups do SEI. É o mesmo caminho alternativo que `agente-ia/src/ponte/aba.ts:178` já usa
   quando não há painel lateral. A janela do Agente é um app de topo em aba própria: recebe os `connect` das abas
   do SEI pela ponte entre abas da fase 2 (canais do Agente, ex. `seipro-agente`, `agente-vivo`) e escolhe a aba
   como já faz no painel lateral — conferir no e2e com duas abas do SEI abertas. Ela não monta a gaveta (topo de
   app, regra da fase 2).
4. **Agente (`agente-ia`).** Novo serviço `"orgao"` em `motor/provedor.ts`: base = `<base>ia.php`, sem
   `Authorization` do navegador, com `X-SEIPro-Agente: 1` e `credentials: "same-origin"`; `listarModelos` usa
   `/models`; `aceitaImagem` vem do campo `imagem`. **Modo módulo** = `window.SEIPRO_MODULO` definido (o shim o
   define em toda página do pacote): nele o serviço é **sempre** "orgao" — o painel e o **Estúdio de Fluxo**
   (`estudio/main.ts:776`, que também chama `criarProvedor`) escondem provedor/endereço/chave, crédito/custo, MCP,
   skills por URL, câmbio e rotinas; sem IA no órgão, "Agente de IA não configurado pelo órgão" em vez da tela de
   chave. Pedido que volta redirecionado (`r.redirected`) ou com HTML em vez de JSON/SSE = sessão expirada.
5. **Erros visíveis ao usuário** (pt-BR): sessão expirada (401, redirecionamento ou HTML) → "Sua sessão do SEI
   expirou; recarregue a página"; modelo fora da lista; pedido grande demais; 429 → "Muitas consultas ao mesmo
   tempo; tente de novo em instantes"; erro do provedor → o texto que o Agente já mostra hoje a partir do corpo
   repassado (sem a chave).
6. **Testes.** PHP: repasse contra um servidor falso compatível (`php -S` local) — streaming pedaço a pedaço, lista
   branca, modelo fora da lista, limite de tamanho, 429, sem login → 401 sem chamar o provedor, chave nunca na
   resposta nem no erro, sessão liberada antes do streaming, desconexão do navegador aborta, registro de uso sem
   conteúdo. TS: serviço "orgao" no provedor (sem `Authorization`, com o cabeçalho), painel e Estúdio em modo
   módulo escondem o que devem. E2E no `sei5-local` com o servidor falso.

## O que fica para o construtor

- Formato do servidor falso de testes e do log de uso (uma linha por chamada, sem conteúdo).
- Como o injetor decide `ia` (presença e validade mínima de `IA`).
- Valores padrão de `MaxSimultaneas`/`MaxSimultaneasPorUsuario` (sugestão: 10 e 2) e o mecanismo de contagem
  (ex.: `flock` em arquivos por vaga, que o sistema solta se o processo morrer).
- Se o Apache precisa de `AcceptPathInfo` para `ia.php/chat/completions` (senão, aceitar também `ia.php?op=chat`
  e o Agente usar essa forma).
- Detalhes visuais do Agente em modo órgão (ex.: "Serviço de IA fornecido pelo órgão").

## Riscos

- Proxies na frente do SEI (Apache `mod_deflate`, nginx) que seguram o streaming: README documenta
  `X-Accel-Buffering`, `no-gzip` para o `ia.php` e como conferir.
- Respostas longas presas a `max_execution_time`/timeouts: `TempoMaximo` e README.
- Pedidos com imagens/PDF grandes (`post_max_size`): `TamanhoMaximo` e mensagem clara.
- Cada rodada em streaming ocupa um processo PHP do servidor do SEI: os limites protegem os demais usuários; README
  orienta dimensionar `MaxRequestWorkers`/FPM.
- LGPD/sigilo: o conteúdo dos documentos sai do servidor do órgão para o provedor que o órgão escolher — decisão do
  órgão, registrada no README.
