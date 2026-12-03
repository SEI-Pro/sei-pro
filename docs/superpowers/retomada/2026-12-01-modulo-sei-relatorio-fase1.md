# Módulo SEI Pro — relatório da fase 1

Data: 01/12/2026 · Ambiente: SEI 5.0.0 local (`sei5-local`, `teste`/`teste`), pacote 3.9.5 montado em
`/opt/sei/web/modulos/seipro` · Branch `feat/modulo-sei` (sem push).

## Resultado

**Critério de sucesso (spec, Objetivos item 5): atendido**, com uma ressalva (abaixo; após a revisão final, os
painéis embutidos do Controle simplesmente não aparecem no modo módulo, em vez de mostrar erro).

Num Chrome **sem** a extensão, com o módulo ligado:

- As quatro telas recebem a marca e os scripts: `meta[name="seipro-modulo"]` como 1ª `<meta>` do `<head>` e
  `window.SEIPRO_MODULO` em todos os quadros medidos (Controle; processo e árvore; visualização do documento
  `arvore_visualizar` + `documento_visualizar`; editor `editor_montar` do Ofício 0000015, fechado sem salvar).
- O Controle de Processos mostra a barra e os ícones do SEI Pro. Tudo o que a extensão acrescenta às telas
  (linha de base: ids/classes com `Pro`/`spro`/`seipro`, extensão sozinha com o módulo desligado) também aparece
  com o módulo: Controle 64/64, processo 17/17, árvore 55/55, visualização 4/4, editor 17/17. Depois da revisão
  final o Controle fica em 46/64: os 18 que faltam são, por decisão (Ruling 17), os elementos dos três painéis
  embutidos e o botão de ordenar painéis (que só aparece com 2 ou mais painéis).
- Nenhum erro de console vindo de `compat/chrome-shim.js`, nenhum `Identifier '...' has already been declared`,
  nenhum 404 de arquivo do módulo.
- `controlador_ajax.php` não recebe a injeção (3 respostas observadas na navegação: `hipotese_legal_select_nome_base_legal` x2,
  `documento_verificar_assinatura`; nenhuma com `seipro-modulo`). Nenhum pedido extra ao SEI foi feito pelo teste.

**Ressalva:** no Controle, os três painéis embutidos (Monitorados, Demandas, Projetos) são páginas da extensão
(`ext/html/favoritos.html`, `demandas.html`, `projetos.html`) carregadas em iframe. Elas não passam pelo injetor
(não são `controlador.php`), não têm o shim, e mostravam "Não foi possível abrir ...: chrome is not defined".
Mesmo com o shim, dependem do relé do background. **Correção da revisão final (Ruling 17):** no modo módulo esses
painéis não são montados (`montarPainelEmbutido` da sei-comum devolve `null` quando `window.SEIPRO_MODULO`
existe). Voltam na fase 2, com o background.

Testes: `cd modulo-sei && npm run build && npx playwright test -c tests/e2e` → 3 passaram (≈1,2 min) depois das
correções da revisão final (o 3º, `guarda.spec.ts`, não usa o SEI local). A linha de base foi gerada com `npx tsx tests/e2e/gerar-linha-de-base.ts` (módulo desligado pelo
interruptor, depois restaurado).

## Correções feitas nesta etapa

| Commit | O quê |
|---|---|
| `1efa8e66` | shim: `runtime.connect` e `postMessage` de porta passam a ser registrados (uma linha por canal e por canal+op/tipo). Antes só `sendMessage` aparecia, e quase todo o SEI Pro fala com o background por porta. |
| `d64d03dc` | shim: grava `sessionStorage.new_extension` (o mesmo objeto de `getPathExtensionPro()`) antes dos scripts. No modo módulo o `sei-functions-pro.js` roda antes do `init_all.js` e, na 1ª página da aba, montava `URL_SPRO` vazio: ícones da barra e `modalLink.js` em `/sei/undefinedicons/...` (404). |
| `53aa6173` | teste do `projetos` procurava `$.getScript(getUrlExtension("js/sei-pro-projetos.js"))`, que a Task 6 trocou por `sproGetScript(...)`; o `npm run build` do pacote abortava. |
| `19c20dcd` | porta de saída da extensão: a marca vale como **1ª `<meta>`** do `<head>`, não como 1º elemento. A cópia do módulo põe `<style>` no início do `<head>` (`insertStyle` 'prepend' do `sei-pro-arvore.js`) antes de as entradas da extensão em `document_idle` decidirem; com as duas instaladas, a árvore recarregava tudo de `chrome-extension://`. Mesma regra em `moduloSei.ts` e nos 8 legados; 25 `init_*` TS rebuildados. Muda a letra da Ruling 12: uma meta igual depois de outra meta (documento de usuário) continua sem desligar a extensão. |
| `7341cbea` | build: as cópias de `ext/html/*.html` levam `<meta name="seipro-modulo">` logo após `<head>`. Servidas pelo SEI elas ficam sob `/sei/`, onde os content scripts da extensão casam; com a extensão instalada, ela rodava nos painéis embutidos e pedia jmespath, purify, moment, jquery-ui etc. |

## Correções da revisão final da branch

Uma onda única (Ruling 16) depois da revisão final de `ebe34bc1..b2c07bd4`; detalhes, comandos e saídas em
`.superpowers/sdd/2026-12-01-modulo-sei-fase1/final-fix-report.md`.

| Commit | O quê |
|---|---|
| `d3148aa3` | injetor: **sem `Sec-Fetch-Dest`** (SEI em HTTP sem TLS: o navegador só manda `Sec-Fetch-*` a origens seguras) os arquivos de blocos `all_frames: false` vão atrás de uma guarda no navegador (`if(window===window.top){document.write(...)}`), com a ordem e o `defer` do tag direto; antes, todo iframe recebia ~2,7 MB de blocos só-topo. `Sec-Fetch-Mode` ≠ `navigate` (XHR/fetch) e `Sec-Fetch-Dest: empty` não recebem injeção. Cabeçalhos reavaliados logo antes de injetar (Content-Type trocado depois do 1º echo). Regex: limite do PCRE distinto de expressão inválida no log. Integração: `MdSeiProInjetor.php` ausente não é fatal; falha registrada só em página do controlador, no máximo 1 vez por hora no servidor. |
| `2839913c` | pacote: só arquivos do `dist/` **versionados no git** (antes, lixo local como `dist/.vscode/settings.json` ia ao Apache do órgão), menos `background.js`, `manifest_*.json`, `*.map` e, por defesa, dotfiles, PHP, `.htaccess`, `jsconfig.json`. CSS: `chrome-extension://__MSG_@@extension_id__/` vira `../` na cópia do pacote. README: `Cache-Control`/atualização (o `getURL` não leva versão). Testes com fonte de teste num repositório git e a integração como página web real (servidor embutido do PHP). |
| `7257886e` | painéis embutidos não montados no modo módulo (Ruling 17), testes em sei-comum, favoritos, projetos e demandas; bundles regenerados. |
| `4ab6aae6` | `init_db.js`/`init_pwd.js`: na cópia do módulo, sem jQuery na página (`documento_visualizar`), não fazem nada em vez de lançar `$ is not defined`. Modo extensão idêntico (registro do harness byte a byte). |
| `9a55a9eb` | CSS do pacote também sem `moz-extension://` (ramo `@supports` do Firefox no FontAwesome e no sei-slim). |

## Manifesto, bloco a bloco

Telas medidas: **C** = Controle (topo), **P** = processo (topo), **A** = árvore, **V** = `arvore_visualizar`,
**D** = `documento_visualizar`, **E** = editor. "Carregou" = injetado e executado sem erro de página nas telas
onde o bloco casou. "Inerte" = carrega, mas a função depende do background (canal/mensagem entre parênteses;
os marcados com * foram registrados pelo shim na navegação, os demais vêm do código e só disparam ao usar).

| # | Entrada (run_at, quadros) | Casou em | Situação |
|---|---|---|---|
| 0 | protecao-sessao.js (start, topo) | C P E | carregou |
| 1 | sei-functions-pro.js + init_all.js (idle, topo) | C P E | carregou (barra, ícones, `.divBoxPro`) |
| 2 | init_db.js (idle, todos) | C P A V D E | carregou; em D (sem jQuery na página; o bloco perdeu `jquery-3.4.1` por regra) quebrava com `$ is not defined` — corrigido em `4ab6aae6`: sem `$`, a cópia do módulo não faz nada. Padrões de `login.php` nunca casam (o módulo só injeta em `controlador.php`). |
| 3 | init_pwd.js (idle, todos) | C P A V D E | idem bloco 2 (corrigido em `4ab6aae6`; login fora do módulo) |
| 4 | sei-functions-pro.js + init.js + init_ferramentaspdf.js (idle, topo) | C P | carregou; Ferramentas de PDF inerte (`seipro-ferramentas-pdf`) |
| 5 | init.js (idle, todos; só `procedimento_controlar`) | C | carregou (arquivos já vindos do bloco 4; o injetor não repete) |
| 6 | init_aviso_atribuicao.js (idle, topo) | C | carregou; inerte (`avisoAtribuicao:notificar`, `avisoAtribuicao:podeRecarregar`) |
| 7 | init_arvore.js (idle, todos) | A | carregou |
| 8 | init_visualizacao.js (idle, todos) | V | carregou |
| 9 | init_visualizacao_html.js (idle, todos) | D | carregou |
| 10 | init.js (end, topo; editor) | E | carregou |
| 11 | init_editor.js (end, topo) | E | carregou (botões do SEI Pro no editor) |
| 12 | init_agente.js (idle, topo) | C P E | carregou (botão do Agente); inerte (`abrirAgente`, `seipro-agente`) |
| 13 | init_estilo.js (start, todos) | C P A V D E | carregou |
| 14 | init_favoritos.js (start, todos) | C P A V D E | carregou; inerte (`seipro-favoritos`*, `seipro-favoritos-lateral`, `abrirPainel`); painel embutido não montado no modo módulo (ressalva) |
| 15 | init_historico.js (start, todos) | C P A V D E | carregou; inerte (`seipro-historico`, `seipro-historico-lateral`, `abrirPainel`) |
| 16 | init_processo_arvore.js (start, todos) | C P A V D E | carregou (painéis `spro-p-*` na árvore) |
| 17 | init_processo_capa.js (idle, todos) | C P A V D E | carregou |
| 18 | init_link_permanente.js (start, todos) | C P A V D E | carregou; inerte (`seipro-link-permanente`) |
| 19 | init_processos_lote.js (start, todos) | C P A V D E | carregou; inerte (`seipro-processos-lote`) |
| 20 | init_acoes_lote.js (start, todos) | C P A V D E | carregou; inerte (`spro-acoes-lote`) |
| 21 | init_documentos_lote.js (start, todos) | C P A V D E | carregou; inerte (`seipro-documentos-lote`) |
| 22 | init_comparador.js (start, todos) | C P A V D E | carregou; inerte (`seipro-comparador`) |
| 23 | init_projetos.js (start, todos) | C P A V D E | carregou; inerte (`seipro-projetos`*, `seipro-projetos-lateral`, `abrirPainel`); painel embutido não montado no modo módulo (ressalva) |
| 24 | init_demandas.js (start, todos) | C P A V D E | carregou; inerte (`seipro-demandas`*, `seipro-demandas-lateral`); painel embutido não montado no modo módulo (ressalva) |
| 25 | init_anotacoes_controle.js (idle, todos) | C P A V D E | carregou |
| 26 | init_prazos.js (idle, todos) | C P A V D E | carregou |
| 27 | init_ordem_paineis.js (idle, todos) | C P A V D E | carregou |
| 28 | init_grade_controle.js (start, todos) | C P A V D E | carregou |
| 29 | init_base_conhecimento.js (start, todos) | C P A V D E | carregou |
| 30 | init_pesquisa_rapida.js (idle, todos) | C P A V D E | carregou |
| 31 | init_menu_suspenso.js (idle, todos) | C P A V D E | carregou |
| 32 | init_modelo_limpo.js (idle, todos) | C P A V D E | carregou |
| 33 | init_blocos_assinatura.js (idle, todos) | C P A V D E | carregou |

Nenhum bloco "não casou" nas quatro telas. O que não casa no módulo por desenho: as páginas fora de
`controlador.php` (login do SIP, `controlador_externo.php`, as páginas estáticas da extensão).

Outros erros vistos, que não são do módulo: `Cannot read properties of null (reading 'contentWindow')` no
`js/arvore_visualizar.js` do próprio SEI ao abrir o editor, e `[SEIPro] updateDialogDefinitionPro falhou: CKEDITOR is not defined`
(editor CK5) — os dois aparecem igual com a extensão sozinha (Task 6). "Permissions policy violation: unload" vem do jQuery do SEI.

## Os cinco itens adiados

1. **Cargas duplicadas no mundo da página** (`$.getScript` direto em `sei-functions-pro.js`, `sei-pro.js`,
   `sei-pro-all.js`...): medido por documento (Resource Timing), **nenhum arquivo do módulo pedido duas vezes** em
   nenhum dos 6 quadros, e nenhum `Identifier ... has already been declared`. Os pedidos além dos injetados são os
   esperados (`sei-pro-all.js`, `sei-pro.js`, `sei-pro-atividades.js`, `jquery.toolbar`, `chart`, `modalLink.js`,
   no editor `sei-pro-editor.js`/`sei-pro-editor-adapter.js` etc.). O jQuery UI não é recarregado (o SEI 5 já traz o dele).
2. **Maior `<head>` real** (bytes até `</head>`, sem o que o módulo insere — o que o injetor retém):
   Controle 12.956 · processo 8.712 · árvore 28.265 · `arvore_visualizar` 18.145 · `documento_visualizar` 15.326 ·
   **editor 50.901** (56.155 com a injeção). O editor usa 78% do limite de 64 KB num ofício simples; um órgão com
   mais estilos/modelo maior pode passar do limite e ficar sem o SEI Pro no editor, em silêncio (falha segura).
   Fase 2, **antes da 1ª implantação**: subir o limite e registrar no LogSEI quando desistir.
3. **Blocos sem `incluir` pela Ruling 8:** nenhum. Os 34 blocos de `saida/seipro/injecao.php` têm de 1 a 9
   padrões; só caíram padrões de host (`sip-sei.ans.gov.br`, `sistemas.unir.br`, `sei.antaq1.gov.br` nos excludes).
4. **Carga rejeitada guardada para sempre** (`sproGetScript` no modo módulo): nenhuma carga rejeitada na
   navegação. Os únicos 404 vistos eram os `undefinedicons/...` e `undefinedjs/lib/modalLink.js`, corrigidos em
   `d64d03dc`; depois disso, zero 4xx no modo módulo.
5. **Mensagens sem destino registradas pelo shim** (só navegando, sem clicar em nada):
   - `runtime.connect("seipro-favoritos")`, `runtime.connect("seipro-demandas")`, `runtime.connect("seipro-projetos")`.

## Insumo da fase 2: o que precisa de background

Registrado pelo shim na navegação: os três `connect` acima. No código, ao usar cada função:

- Portas (`runtime.connect`, RPC `{rpc: "pedido", op}`): `seipro-agente`, `agente-vivo` (painel), `seipro-ferramentas-pdf`,
  `spro-acoes-lote`, `seipro-comparador`, `seipro-documentos-lote`, `seipro-processos-lote`, `seipro-link-permanente`,
  `seipro-historico`, `seipro-favoritos`, `seipro-projetos`, `seipro-demandas` e os laterais
  `seipro-{favoritos,historico,projetos,demandas}-lateral`.
- `runtime.sendMessage` por `tipo`: `abrirAgente`, `abrirPainel` (favoritos, projetos, histórico),
  `avisoAtribuicao:notificar`, `avisoAtribuicao:podeRecarregar`, `escolherArquivoEmJanela`.
- Páginas da extensão servidas pelo SEI (`ext/html/*.html`) sem o shim: os painéis embutidos do Controle mostravam
  "chrome is not defined"; desde `7257886e` não são montados no modo módulo. Injetar o shim nessas cópias no build é
  barato, mas os painéis continuam precisando do relé.

## Adiados para a fase 2 (Ruling 16)

- **Regras por chave para os segredos do Agente** no armazenamento do shim: `agenteIA_config.chave`,
  `agenteIA_mcp` (auth/refresh) e `agenteIA_arquivoSegredos`. Latente hoje: nenhum script carregado pelo módulo grava
  essas chaves (o Agente depende do background).
- **`pendenteSfp`**: o `sei-functions-pro.js` da extensão não cede (seção Convivência). **Bloqueia a 1ª implantação**
  num órgão onde haja usuários com a extensão; não bloqueia o merge.
- **Limite de 64 KB do `<head>`**: subir e registrar no LogSEI quando desistir, **antes da 1ª implantação** (item 2 acima).
- **`--manifesto` de outra edição** (whitelabel): o build aceita, mas não foi conferido com outro manifesto.

## Convivência (extensão instalada + módulo ligado)

Teste com a extensão carregada (cópia de `dist/` casando com localhost): a extensão cede — **nenhum elemento da
linha de base duplicado** em nenhuma tela, nenhum ausente no Controle, e nenhum pedido `chrome-extension://` nas
páginas do módulo, **com uma exceção conhecida** (deixada explícita no teste e não corrigida aqui):

- O `sei-functions-pro.js` listado no manifesto (blocos 1, 4 e 5) roda no mundo isolado da extensão e **não tem
  porta de saída** (não é ponto de entrada; a Task 6 tratou só os `init*.js`). No processo ele põe o Chosen e a
  fonte de ícones nos quadros da visualização com a URL da extensão: `js/lib/chosen.jquery.min.js` e
  `js/sei-pro-visualizacao-chosen.js` em `arvore_visualizar` (via `aplicarChosenNoIframePro`) e
  `css/fontawesome.pro.min.css` em `arvore_processar_html` (`insertFontIcon`). Acontece também em produção
  (bloco 4 casa `procedimento_trabalhar`). Corrigir pede pôr a porta nos ~9 pontos com efeito no topo desse arquivo
  de 14 mil linhas — fica para decisão do autor.

Artefato da receita local (não do módulo): o padrão amplo `*://localhost/*controlador*.php?acao=*` somado aos blocos
faz o `init.js` da extensão casar em mais de um bloco (e até no login do SIP); a 2ª cópia morre em
`Identifier 'compareVersionNumbers_init' has already been declared`, igual sem o módulo.

## Arquivos

- `modulo-sei/tests/e2e/playwright.config.ts`, `helpers.ts`, `modulo.spec.ts`, `gerar-linha-de-base.ts`,
  `linha-de-base.json`. Resultados de cada rodada em `modulo-sei/saida/e2e-resultados/` (fora do git):
  `medidas-modulo.json`, `medidas-convivencia.json`, `relatorio.json` (anotações por tela: arquivos carregados,
  pedidos extras, erros, mensagens sem destino).
