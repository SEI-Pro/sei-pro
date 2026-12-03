# Módulo SEI Pro — relatório da fase 3 (Agente de IA pelo servidor do órgão)

Data: 02/12/2026 · Ambiente: SEI 5.0.0 local (`sei5-local`, `teste`/`teste`, Apache 2.4 + `mod_php` 8.2, `mod_deflate`
ligado), pacote 3.9.5 montado em `/opt/sei/web/modulos/seipro` · Branch `feat/modulo-sei` (sem push).

## Resultado

**Critério de sucesso (spec, Objetivos item 8): atendido com o servidor falso** (não havia chave de provedor real
disponível; o critério pede o provedor real só "se houver chave"). Nenhum defeito do produto apareceu ao vivo: as
oito conferências que as revisões das Tasks 1–5 deixaram para cá passaram sem mudar código de produção.

O `ia.php` fica `/sei/modulos/seipro/ia.php`; a IA foi ligada no `ConfiguracaoSEI.php` do sei5-local **só durante os
testes**, pelo próprio teste (`tests/e2e/config-sei.ts`: cópia byte a byte, escrita no mesmo inode — o arquivo é um
bind mount de arquivo único —, espera do opcache, restauração conferida byte a byte). No fim, `cmp` contra a cópia
feita à mão antes de tudo: idêntico (ver Restauração).

Testes (todos depois de `cd modulo-sei && npm run build`, com
`SEIPRO_E2E_CONFIG_SEI=<sei5-local>/config/ConfiguracaoSEI.php`):

- `npx playwright test -c tests/e2e` (fases 1, 2 e 3, **sem IA** nas fases 1 e 2; a fase 3 liga e desliga a IA
  ela mesma) → **11 passaram (7,9 min)**: `fase2.spec.ts` (2), `fase3.spec.ts` (5), `gaveta-janelas.spec.ts`,
  `guarda.spec.ts`, `modulo.spec.ts` (2).
- `SEIPRO_E2E_IA=1 npx playwright test -c tests/e2e` (fases 1 e 2 **com IA** configurada na rodada inteira, pelo
  `globalSetup`; a fase 3 pula por desenho) → **6 passaram, 5 pulados (5,3 min)**; `gaveta-janelas` confirmou
  `SEIPRO_MODULO.ia === true` e o ícone do Agente visível na barra do processo.
- `npx playwright test -c tests/e2e fase3` depois da última mudança do teste (botão do editor) → **5 passaram
  (3,5 min)**.
- `modulo-sei`: `npm run verificar` (TS do shim, `testar-injetor.php`, `testar-ia.php`), `npm run tipos`,
  `npm run checar` (só os 4 avisos e 1 informação que já existiam, em arquivos não tocados), `npm run build`:
  verdes. `agente-ia`: `npm run verificar` → 2007 ok, 0 falha (não mexido; sem rebuild).

### Por critério (spec, Objetivos item 8)

Chrome **sem** a extensão (Chromium do Playwright, headless novo), módulo ligado, perfil novo por teste, IA apontando
para `tests/e2e/provedor-falso.ts` (no Mac, alcançado do container por `http://host.docker.internal:<porta>/v1`,
conferido de dentro do container com `curl`). **Bloqueador de pop-ups ligado** (o Playwright o desliga por padrão;
`ignoreDefaultArgs: ["--disable-popup-blocking"]`).

| # | Critério | Resultado (`fase3.spec.ts`) |
|---|---|---|
| 1 | Abrir o Agente em janela própria | **ok.** O ícone "Agente de IA" da barra do processo (`#iconAIActions`, em `ifrConteudoVisualizacao`) abre `ext/html/agente.html` na janela `seiProAgente`. A gaveta não tem aba "Agente" (abas: Monitorados, Histórico, Projetos, Demandas); o manifesto do shim não lista `init_agente.js`; `SEIPRO_MODULO.ia === true` e `init_agente.js` injetado. |
| 2 | Pergunta sobre o processo aberto, resposta aos poucos, ferramenta do SEI | **ok.** "[ferramenta] Qual processo esta aberto?" → o provedor falso pede `contexto_tela`; o Agente a executa na aba do SEI e manda o resultado (com `26.0.000000001-8`) na 2ª rodada; a tela mostra "Processo na tela: 26.0.000000001-8. Fim da resposta.". A janela mostrou a resposta pela metade 3 vezes, a 1ª 0,75 s antes do fim (pedaços a cada 250 ms). |
| 3 | Navegar para outro processo e continuar a mesma conversa | **ok.** O SEI abre `26.0.000000003-4`; a 2ª pergunta na mesma janela lê o novo processo, e o pedido ao provedor leva a 1ª pergunta (4 mensagens de usuário). A janela não recarregou (0 navegações). |
| 4 | A chave não aparece em nenhum pedido do navegador | **ok.** Varridos ~13.600 textos (URL, cabeçalhos e corpo de todo pedido; cabeçalhos e corpo de texto de toda resposta, ~4.400 corpos lidos), mais DOM, `localStorage` e `sessionStorage` de todos os quadros das abas do SEI e da janela do Agente: nem a chave nem um pedaço dela. A chave chegou ao provedor (`Authorization: Bearer …`) em todos os 10 pedidos; o cookie do SEI não. Provedor que devolve a chave no fluxo de sucesso ("[eco-chave]") e no corpo de um erro 400 ("[erro-chave]"): o navegador recebe `[chave do órgão]`. A varredura não passa em branco (correção da revisão): todo corpo de resposta do `ia.php` foi lido (`r.body()` lê o SSE inteiro depois do fim do fluxo); os 9 fluxos SSE do chat foram lidos não vazios, com `data:` e `data: [DONE]`, e varridos — entre eles o do eco, redigido —, e o 400 com a chave também; as únicas leituras que falham são as 22 respostas de redirecionamento (login do SEI/SIP), que não têm corpo, e o teste reprova qualquer outra. |
| 5 | Sem IA configurada, nenhuma entrada do Agente | **ok.** `SEIPRO_MODULO.ia === false`, sem `init_agente.js`, ícones da barra e da árvore escondidos (estilo do modo módulo), `ia.php/models` e `chat/completions` → 404 `config`. Com `MdSeiPro/Ativo => false` e IA configurada: nada do módulo (sem `SEIPRO_MODULO`, sem a marca), nada do Agente, `ia.php` → 404 `config`. O provedor não recebeu nada. |
| 6 | Sem login, `ia.php` 401 sem chamar o provedor | **ok.** Na página de login (mesma origem, sem sessão) e com o cookie removido: 401 JSON `{"error":{…,"codigo":"sessao"}}` em `models` e `chat/completions`; provedor com 0 pedidos. |
| 7 | Sessão expirada → mensagem clara | **ok.** Cookie removido com a janela aberta: "Sua sessão do SEI expirou; recarregue a página." (uma vez), provedor sem pedido; devolvido o cookie, a mesma janela volta a responder. Sessão derrubada **no meio** da resposta (o provedor pede a ferramenta e, antes de responder, o cookie some): a 2ª rodada recebe 401 e a mensagem aparece; o provedor só viu a 1ª rodada. "Sair do Sistema" do SEI (sessão destruída no servidor, cookie ainda lá): 401 e a mesma mensagem. Nenhum HTML de login na janela do Agente (sem campos de senha, sem iframes). Todo 401 do `ia.php` foi JSON `sessao`. |
| 8 | O resto do SEI não trava durante uma resposta longa | **ok.** Resposta de ~20,5 s (40 pedaços a cada 500 ms): no meio dela a aba do SEI abriu outro processo (até o `load`, com a árvore do outro processo: 0,2 s) e o Controle de Processos (0,15 s), com o provedor ainda escrevendo (5 de 44 pedaços enviados). Fechar a janela do Agente no meio de outra resposta: o provedor viu a conexão fechada em ~1,9 s, depois de 9 de 44 pedaços; o `LogUso` registrou `499`. |

### Conferências ao vivo herdadas das revisões das Tasks 1–5

| # | Conferência | Resultado |
|---|---|---|
| 1 | `PATH_INFO` no Apache/PHP da imagem para `ia.php/chat/completions` | **ok, sem troca.** `ia.php/models` e `ia.php?op=models` devolvem o mesmo 200; todo `chat/completions` do Agente usou `PATH_INFO` (Apache 2.4 + `mod_php`, `AcceptPathInfo` no padrão). `urlDoOrgao` ficou como está. |
| 2 | Sessão real do SEI 5 (`SessaoSEI`/`InfraSessao`) | **ok.** Usuário logado reconhecido (o `LogUso` grava `teste` / unidade `TESTE`); sem cookie, com cookie de sessão destruída (Sair) e na página de login: 401 `sessao`. Nenhum logout provocado pelo `ia.php` (a aba do SEI continua navegando depois de dezenas de chamadas). |
| 3 | Tratador de erros do SEI (`infraGerarExcecao`, lança até em `@`) não injeta saída no fluxo nem vira 500 | **ok.** Nenhum 5xx do `ia.php` em todas as rodadas; todo corpo `text/event-stream` recebido pelo navegador só tem linhas `data:` ou comentário `:` e nada do PHP (`Warning`, `Notice`, `Fatal`, `<b>`, `<html>`); `LogUso` gravado sem erro; log do Apache sem linha de PHP. |
| 4 | `flush()` atravessa o Apache/PHP do container | **ok.** Na resposta de ~20,5 s, o 1º pedaço apareceu na janela do Agente **19,5 s** antes de o provedor terminar. O `mod_deflate` da imagem está ligado, mas não comprime `text/event-stream`. |
| 5 | Ativação do pop-up depois do salto por mensagem; reaproveitar a janela; `about:blank` | **ok.** Com o bloqueador ligado, o clique no ícone (num quadro) vale para o `window.open` da central do topo depois de `postMessage` + `runtime.sendMessage`. Controle negativo: sem gesto (6 s depois da última ação) `window.open` devolve `null` e `abrirAgente` mostra "Permita janelas pop-up do SEI para abrir o Agente de IA.". 2º clique no ícone: nenhuma página nova, 0 navegações da janela, conversa intacta, sem aviso. O botão do Agente no **editor** do SEI aberto da mesma aba (outra janela, outra central) também reaproveita a mesma janela (0 páginas novas). Aba **sem relação** com a que abriu o Agente: abre uma 2ª janela — ressalva 6. Janela nova: `about:blank` → `agente.html`. Tamanho/posição (conferido à parte com o Chromium com janela, sem `--window-size`, que o headless ignora): 420 × 1009 em x = 1308 numa tela de 1728 px (encostada à direita), altura da área útil. |
| 6 | `MdSeiPro/Ativo` false × `ia` | **ok.** Ver critério 5: com o interruptor desligado o injetor não roda e o `ia.php` recusa (404 `config`) mesmo com `IA` configurada. |
| 7 | Diálogo de configuração no modo módulo | **ok.** Sem chave, sem endereço/atalho, sem escolha de serviço; "Onde o agente pensa: Serviço de IA fornecido pelo órgão"; resumo "IA do órgão · modelo-falso"; seletor de modelo com os modelos do `/models` (`modelo-aux`, `modelo-falso`), valendo o padrão (`modelo-falso`); auxiliar = `modelo-aux` (o `ModeloAuxiliar` do órgão). |
| 8 | Sessão expirada durante a resposta / com a janela aberta | **ok.** Ver critério 7. |

Duas abas do SEI (Step 3): com a 2ª aba (processo `26.0.000000001-8`) trazida para a frente e clicada, o
`contexto_tela` leu essa aba; de volta à 1ª (`26.0.000000003-4`), leu a 1ª — o Agente usa a aba com foco (no
headless, `bringToFront` + clique bastam para o evento de foco; nenhum evento sintético).

### Registro de uso (`LogUso`, conferido no container)

Uma linha por `chat/completions`, sem conteúdo: `2026-12-02 22:16:21	teste	TESTE	modelo-falso	107	17	0.508	200`;
o erro provocado ficou `… modelo-falso			0.006	400` (sem tokens) e a janela fechada no meio
`… 4.012	499`; a resposta longa `… 20.55	200`. O arquivo de teste (`/tmp/seipro-e2e-uso.tsv` no container) foi apagado
depois da conferência.

## Correções feitas nesta etapa

Nenhuma no produto (nenhum defeito achado ao vivo). Mudanças só de teste e documentação:

- `tests/e2e/gaveta-janelas.spec.ts`: a parte 3 (entradas do Agente) passa a depender da rodada — sem IA, escondidas
  como antes; com `SEIPRO_E2E_IA=1`, ícone da barra visível e sem o estilo que esconde.
- `tests/e2e/modulo.spec.ts`: comentário de `AGENTE_FORA_DO_MODULO` atualizado (falta só sem IA, por desenho).
- `tests/e2e/playwright.config.ts`: `globalSetup` (`ia-global.ts`) para a rodada das fases 1 e 2 com IA.

## README

`modulo-sei/README.md`, seção "Agente de IA (servico de IA do orgao)": o que muda com e sem `IA`; todas as chaves
com padrões; exemplos OpenAI, OpenRouter (o campo `provider` não passa pelo repasse — privacidade na conta do órgão),
Azure OpenAI (`api-key`, `ParametrosUrl`, implantação na `Url`), gateway próprio e `Proxy`; `LogUso` (colunas, sem
conteúdo, rotação); servidor web: streaming (`X-Accel-Buffering`, `no-gzip` para o `ia.php`, `proxy_buffering`,
`flushpackets` no FPM, como conferir), tempo (`TempoMaximo` × timeouts do Apache/proxy/FPM, comentário SSE a cada
10 s), tamanho (`TamanhoMaximo` × `post_max_size`/`LimitRequestBody`/`client_max_body_size`), processos
(`MaxSimultaneas` × `MaxRequestWorkers`/`pm.max_children`), sessão, `PATH_INFO`/`?op=`, origem atrás de proxy;
LGPD/sigilo (o conteúdo sai do servidor do órgão para o provedor escolhido pelo órgão — decisão e responsabilidade
dele). "Limites do modo modulo" atualizado (Agente só com IA; sem MCP, skills por endereço, câmbio, rotinas).

## Ressalvas e pendências

1. **Provedor real: só a OpenRouter** (ver "Provedor real", no fim). Azure (filtros de conteúdo no fluxo,
   `api-key`, `api-version`) e OpenAI direta ficam para o primeiro órgão piloto.
2. **Só Apache + `mod_php`.** Proxy reverso (nginx), PHP-FPM e `mod_deflate` configurado para comprimir tudo não
   foram montados aqui; o README diz o que ajustar e como conferir.
3. **Tamanho da janela no headless.** O headless ignora `width/left` do `window.open` (e o Playwright força o
   viewport do contexto nas janelas novas): o teste confere nome e endereço da janela; o 420 px à direita foi
   conferido à parte com janela (ver conferência 5).
4. **Menu de contexto do CKEditor 4** (ressalva 4 da fase 2): com IA, o item "Inteligência artificial" faz o mesmo
   pedido que o botão do editor, que o teste cobre; o item do menu em si não foi clicado.
5. **Teto de simultâneas** (`MaxSimultaneasPorUsuario` 2) não foi atingido pelo Agente nas rodadas (ele não dispara
   pedidos em paralelo nestes fluxos); o 429 tem teste de PHP (Task 2), não ponta a ponta.

6. **Segunda janela do Agente a partir de aba sem relação.** O `window.open("", "seiProAgente")` só acha a janela de
   mesmo nome dentro do mesmo grupo de janelas do navegador (as ligadas por `opener`). Medido: o editor aberto da
   aba que abriu o Agente reaproveita a janela; o editor aberto de uma aba **sem relação** com ela (no teste,
   `ctx.newPage()`; na vida real, uma aba aberta à mão ou por link com `noopener`) abre uma **segunda** janela
   `seiProAgente`, com conversa própria (`medidas-fase3-comIA.json`, `editorOutraAba`). Nada se perde e as duas
   janelas falam com as abas do SEI pela ponte, mas o desenho ("reaproveitando a janela já aberta") só vale dentro
   do grupo (o README diz isso em "Limites do modo modulo"). Não é defeito pequeno: resolver pede a ponte entre abas avisar que já há uma janela do Agente viva e a
   central decidir entre abrir outra ou só avisar o usuário (o navegador não deixa trazer para a frente uma janela
   de outro grupo). Decisão do autor.

## Restauração do `ConfiguracaoSEI.php`

Antes de tudo: `cp -p config/ConfiguracaoSEI.php config/ConfiguracaoSEI.php.bak-seipro-fase3-t6` (no sei5-local).
Cada rodada que ligou a IA conferiu a própria restauração byte a byte (e apagou a sua cópia automática); depois de
cada rodada, e no fim:

    $ cmp ConfiguracaoSEI.php ConfiguracaoSEI.php.bak-seipro-fase3-t6 && echo "cmp: IDENTICO"
    cmp: IDENTICO
    MD5 (ConfiguracaoSEI.php) = 7ec16e69551a551632d98ac5771fbe36
    MD5 (ConfiguracaoSEI.php.bak-seipro-fase3-t6) = 7ec16e69551a551632d98ac5771fbe36
    # dentro do container (bind mount): 7ec16e69551a551632d98ac5771fbe36  /opt/sei/config/ConfiguracaoSEI.php
    # ia.php/models sem login: 401; com login: 404 config (sem IA)

Mesmo tamanho e data (4851 bytes, 02/12 16:51). A cópia `*.bak-seipro-fase3-t6` ficou no `config/` do sei5-local
(como a `*.bak-seipro` da fase 2). O registro de uso de teste (`/tmp/seipro-e2e-uso.tsv` no container) foi apagado.
Nada mais do sei5-local foi mexido (sem reset de base, sem rebuild, sem restart).

## Arquivos

- Novos: `modulo-sei/tests/e2e/fase3.spec.ts`, `provedor-falso.ts`, `config-sei.ts`, `ia-global.ts`;
  este relatório.
- Alterados: `modulo-sei/README.md`, `modulo-sei/tests/e2e/playwright.config.ts`, `gaveta-janelas.spec.ts`,
  `modulo.spec.ts`.
- Resultados (fora do git): `modulo-sei/saida/e2e-resultados/medidas-fase3-{semIA,inativo,comIA,sessao,longa}.json`,
  `relatorio.json`.

## Revisão final (correções)

A revisão da branch inteira achou 2 problemas importantes e 9 menores; todos corrigidos numa rodada só.

**Decisão I-1: a IA só liga no SEI 5.0 ou superior.** A leitura da sessão pelo `ia.php` (`SessaoSEI::getInstance(false)`,
`getObjInfraSessaoDTO()`, `isBolUsuarioLogado()`) só foi conferida nas fontes do SEI 5; não há fonte do 4.x aqui, e
um construtor diferente poderia validar a sessão ou chamar `sair()` (deslogar o usuário). A versão vem de
`SEI_VERSAO` (`const SEI_VERSAO = '5.0.0'` em `sei/web/SEI.php:14`, passada a `inicializar()` dos módulos em
`SEI.php:87`). `MdSeiProIA::versaoComIA()` vale para os dois lados: `MdSeiProIntegracao::temIA($strVersaoSEI)` (o
Agente fica escondido) e o `ia.php`, que antes de tocar na sessão responde 404 `config` num SEI anterior ao 5.
Com o SEI 5 e a `SessaoSEI` sem um dos métodos conferidos, o `ia.php` responde 500 `interno` com uma linha no LogSEI
(e não 401 `sessao`, que mandaria recarregar a página para sempre). No SEI 4.x o resto do módulo segue como antes.

- **I-2, emoji cortado trava a conversa:** o Agente cortava resultado de ferramenta (e o resumo do histórico, o
  resultado antigo omitido e o detalhe de erro) com `slice`, podendo deixar metade de par UTF-16, que vira `\ud83d`
  no JSON e o PHP recusa (`JSON_ERROR_UTF16`) — e o histórico vai em todo pedido. Agora `cortarSemPartir` /
  `finalSemPartir` (`agente-ia/src/motor/motor.ts`) nunca partem o par, e o `ia.php`, diante de `JSON_ERROR_UTF16`,
  troca a metade solta por U+FFFD (`MdSeiProIA::consertarSubstitutos`) e segue.
- **407 do proxy de saída** vira 502 `provedor` ("O proxy de saída do SEI recusou a conexão (autenticação
  exigida).") — o Chrome trataria 407 da origem como falha de rede.
- **404 que não é `config`** não vira mais "IA não configurada pelo órgão" (`semIaNoOrgao` só aceita
  `codigo: "config"`; `/models` sem código do repasse mostra o erro de servidor do SEI). O Agente passa a chamar
  `ia.php?op=chat` e `ia.php?op=models` (não dependem de `PATH_INFO`); o `ia.php` continua aceitando a forma antiga.
- **`Retry-After` de um 429 do provedor** passa (só ele, validado: segundos ou data HTTP); o Agente já o honrava.
- **`LogUso` sem permissão de escrita** não vira mais uma exceção por chamada no LogSEI: no máximo uma linha por hora.
- **`Modelos` como lista só de ids** (`array('gpt-4.1', 'gpt-4.1-mini')`) vale, com nome = id.
- **Backup importado no modo módulo** não traz conectores MCP nem a seção de segredos (tokens) para o
  armazenamento da origem do SEI; o arquivo segue com eles para a extensão.
- **Sem timeout de inatividade da aplicação a replicar:** `InfraSessao::validarSessao()` só confere se o DTO existe
  (`InfraSessao.php:244-302`, a checagem de saída forçada comentada em 287-290) e o `NumTimestampLogin` gravado no
  login (`InfraSessao.php:484`) não é lido em lugar nenhum; a sessão expira só pelo PHP
  (`session.gc_maxlifetime` 28800, `SEI.php:12`), e aí o `ia.php` já responde 401.
- README: IA exige SEI 5.0; limites de simultâneas por servidor de aplicação e vagas (`flock`) fora de NFS; CA da
  inspeção de TLS em `curl.cainfo`/`openssl.cafile`; `LogUso` com dados pessoais (retenção do órgão, LGPD); lista
  de ids em `Modelos`; caminho `?op=`. Formatação em `provedor.ts` (`conferirChave`).

Testes: `testar-ia.php` (versão, lista de ids, metade solta, `Retry-After`), `testar-integracao.php` (novo:
`temIA` só no SEI 5), `verificar-ia.ts` (SEI falso com `SEI_VERSAO` 4.1.5 / vazia → 404 sem chamar
`getInstance` nem o provedor; `SessaoSEI` sem `isBolUsuarioLogado` → 500 + 1 linha no LogSEI; metade solta →
U+FFFD no provedor; 407 → 502; `Retry-After` repassado/recusado; `LogUso` sem gravar → 200 e 1 linha em 2 chamadas;
o SEI falso agora lança exceção em warning, como o `infraGerarExcecao`), `agente-ia` (corte sem metade solta, pelo
motor também; `?op=`; 404 HTML/JSON sem código; `Retry-After` honrado; importação no módulo sem conectores) →
2026 ok. Ao vivo (sei5-local, SEI 5.0.0): fases 1, 2 e 3 → 10 passaram e 1 falhou só porque o próprio teste
reconhecia o fluxo SSE pela URL `/chat/completions`; corrigido o filtro (e acrescentada a conferência de que o
Agente usou `?op=chat` e `?op=models`), `fase3` → 5 passaram. `ConfiguracaoSEI.php` restaurado: `cmp` idêntico à
cópia feita antes (MD5 `7ec16e69…`, igual dentro do container).

## Provedor real (03/12/2026)

`tests/e2e/provedor-real.spec.ts` (opcional: só roda com `SEIPRO_E2E_REAL_CHAVE`; a chave fica só no
`ConfiguracaoSEI.php` provisório). OpenRouter (`https://openrouter.ai/api/v1`), padrão `openai/gpt-6-luna-pro`,
auxiliar `openai/gpt-5-mini`, sei5-local (SEI 5.0.0) → **3 passaram**; `ConfiguracaoSEI.php` de volta ao MD5
`7ec16e69…`.

- Conversa: `?op=models` devolve só os dois modelos do órgão (sem Url nem chave); a resposta chega aos poucos (~4 s);
  o modelo pediu `contexto_tela`, o Agente leu a aba do SEI e respondeu `26.0.000000001-8`. Os 3 fluxos SSE da
  OpenRouter, que trazem comentários `: OPENROUTER PROCESSING`, chegaram limpos (só `data:` e `:`), com `usage`.
  `LogUso`: 3 linhas, status 200, ~18 mil tokens de entrada e 100–230 de saída por chamada.
- Chave: nem ela nem um pedaço dela em ~3.600 textos varridos, no DOM ou no armazenamento.
- Chave recusada: 401 repassado uma vez só (sem repetir), tela "O serviço de IA do órgão recusou o pedido (401)…",
  sem "sessão expirou"; a chave inválida também não vazou.
- Modelo que o provedor não conhece: 400 repassado, tela "O provedor de IA respondeu 400: … is not a valid model
  ID", sem travar nem pedir login.

Observações:

- **~18 mil tokens de entrada por chamada**, antes de qualquer conteúdo do processo: instruções do Agente mais as
  50 ferramentas. Cada pergunta com ferramenta custa duas chamadas ou mais. É o número a dar ao órgão para estimar
  custo.
- **O erro 400 da OpenRouter trazia `user_id` (id da organização na OpenRouter)**, e o `ia.php` repassava o corpo
  do erro como veio (só redigindo os segredos). Não é credencial, mas identifica a conta do órgão no provedor.
  **Corrigido** (decisão do autor, 03/12): `MdSeiProIA::erroParaNavegador()` repassa de um erro JSON só
  `error.message` e os escalares `type`, `code` e `param` (o Agente usa esses para reconhecer falta de crédito e
  parâmetro recusado). A mensagem genérica "Provider returned error" da OpenRouter ganha a do provedor de baixo
  (`error.metadata.raw`), para o Agente continuar reconhecendo "reasoning … tools". JSON sem mensagem ou ilegível
  vira mensagem genérica com o status; texto continua só redigido. Os segredos saem antes e depois de decodificar.
  Testes: `testar-ia.php` (formas OpenRouter, OpenAI, `error` texto, `message` no topo, JSON sem mensagem/cortado,
  UTF-8 inválido, corte em 2000 bytes), `verificar-ia.ts` (erro no formato da OpenRouter pelo `ia.php`),
  `provedor-real.spec.ts` (o 400 real chega só com `message` e `code`). Reconferido: `verificar`, provedor real 3/3,
  `fase3` 5/5; `ConfiguracaoSEI.php` de volta ao MD5 `7ec16e69…`.
