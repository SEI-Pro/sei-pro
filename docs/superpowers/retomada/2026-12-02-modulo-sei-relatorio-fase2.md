# Módulo SEI Pro — relatório da fase 2

Data: 02/12/2026 · Ambiente: SEI 5.0.0 local (`sei5-local`, `teste`/`teste`), pacote 3.9.5 montado em
`/opt/sei/web/modulos/seipro` · Branch `feat/modulo-sei` (sem push).

## Resultado

**Critério de sucesso (spec, Objetivos item 8): atendido**, com as ressalvas abaixo (nenhuma bloqueia o critério).
Três defeitos achados ao vivo foram corrigidos nesta etapa (gaveta cobrindo o SEI 5, Esc dentro da gaveta, Aviso de
atribuição impossível de ligar nas opções).

Testes (depois das correções da revisão final): `cd modulo-sei && npm run build && npx playwright test -c tests/e2e` → **6 passaram (5,2 min)**: os 5 de antes e `gaveta-janelas.spec.ts` (27 s). Rodada anterior: 5 passaram (4,7 min): `fase2.spec.ts` (módulo sem extensão, 1,8 min; convivência, 1,8 min), `modulo.spec.ts` (fase 1: módulo e convivência) e `guarda.spec.ts`. Verificação do módulo: `npm run verificar && npm run tipos && npm run checar` verdes. Os testes da fase 2
estão em `tests/e2e/fase2.spec.ts`, com o roteiro em `tests/e2e/roteiro-fase2.ts` (as mesmas ações do usuário nos
dois modos). A referência da extensão sozinha é `tests/e2e/pedidos-extensao.json`, gerada por
`npx tsx tests/e2e/gerar-pedidos-extensao.ts` com o módulo desligado pelo interruptor
(`'MdSeiPro' => array('Ativo' => false)` no `ConfiguracaoSEI.php` do sei5-local, depois restaurado).

### Por critério

Chrome **sem** a extensão, módulo ligado, perfil novo (`fase2.spec.ts`, 1º teste):

| # | Critério | Resultado |
|---|---|---|
| 1 | Os três painéis embutidos no Controle; adicionar um processo aos Monitorados e vê-lo depois de recarregar | **ok.** `#favoritesPro`, `#demandasPro`, `#projetosPro` montados (1 de cada), os três apps desenhados sem erro. O alvo da linha `26.0.000000001-8` fica pressionado; depois do F5 o painel mostra "TESTE 1 … 26.0.000000001-8". Também: projeto "Projeto e2e" (Só eu) criado no painel Projetos. |
| 2 | Monitorados/Histórico/Projetos abrem a gaveta na aba certa; abrir processo pela lista mantém a gaveta; X e Esc fecham | **ok.** Monitorados: botão da árvore (`.spro-fav-abrir`) → `#aba=favoritos`, lista o monitorado. Histórico: menu → modal → "Abrir na barra lateral" → `#aba=historico`. Projetos: balão da árvore → "Adicionar" → "Abrir no painel" → `#aba=projetos`, com o projeto aberto. Navegar ao Controle remonta a gaveta; clicar o processo na lista da gaveta abre o processo com a gaveta aberta em favoritos. Esc com o foco no app da gaveta, Esc com o foco no topo e X fecham e apagam `sessionStorage["seipro-modulo/gaveta"]`. A área do SEI (`#divInfraAreaGlobal`, cuja medida o teste exige) termina onde a gaveta começa (1000 px de 1400). |
| 3 | Uma operação de cada app em iframe, sem "sem destino" dos canais deles; Ferramentas de PDF em nova aba | **ok.** Processos em Lote (lista de tipos carregada pela aba), Link Permanente (pesquisa de `26.0.000000001-8` → "Encontrado … controlador.php…"), Ações em Lote (lista o Ofício 0000015), Documentos em Lote ("Escolha o modelo"), Comparador (contexto da árvore). Cada modal ficou aberto além do prazo de contato e fechou com o Esc do teclado (sem evento sintético). Ferramentas de PDF, aberta do processo `26.0.000000003-4` (o único com PDF externo): "Juntar PDF" mostra "Trazer do processo aberto" e o diálogo lista "Nota Técnica (0000004)". Nenhum "sem destino" para esses canais. |
| 4 | Opções pelo ícone; configuração alterada vale depois de recarregar | **ok, por outro caminho** (ver ressalva 1): Histórico → "Opções do SEI Pro" → `runtime.openOptionsPage` → `…/modulos/seipro/ext/html/options.html` em nova aba. Desligar "Histórico de processos" + Salvar → depois do F5 o item `#historicoProcessosPro` some do menu; reabrir as opções mostra a chave desligada. A chave do Aviso de atribuição fica ligada (com a notificação do site concedida) — ver correção `eef691d9`. |
| 5 | Zero erros de console do shim/`ext/html`; pedidos ao SEI só os que a extensão faria | **ok.** Nenhum `console.error`/`pageerror` vindo de `compat/` ou `ext/html/`. Pedidos ao SEI por passo, comparados com a extensão sozinha nas mesmas ações: **nenhum a mais** (tabela abaixo). |
| 6 | Convivência: zero `chrome-extension://` nas páginas do módulo e nada duplicado; sem o módulo, linha de base da fase 1 inalterada | **ok.** Fase 1 (4 telas) e o roteiro inteiro da fase 2 com a extensão instalada: zero pedidos `chrome-extension://` em `controlador.php` e em `modulos/seipro/` — **sem a exceção da fase 1** (Chosen/FontAwesome do `sei-functions-pro.js`), agora sem filtro no teste. Nada da linha de base duplicado; um painel de cada; a gaveta (não o painel lateral da extensão) abre. Linha de base regenerada com o módulo desligado: **idêntica** à da fase 1 (só muda `geradoEm`; arquivo não alterado no commit). |

### Pedidos ao SEI (módulo × extensão sozinha)

Contagem de `METODO acao` por passo (`medidas-fase2.json` × `pedidos-extensao.json`). A comparação cobre **todo**
passo do módulo: passo que a extensão também executa e em que ela não pediu nada conta como vazio (qualquer pedido do
módulo ali reprova); a referência tem de ter sido gerada sem falhas. Em nenhum passo o módulo pede algo que a
extensão não pede, nem mais vezes. A extensão pede **mais** ao abrir um processo
(`procedimento_trabalhar` 6×, `arvore_processar_html` 8–24× contra 3× e 2× no módulo): é o artefato da receita local
da fase 1 (o padrão amplo `*://localhost/*controlador*.php?acao=*` faz o `init.js` casar em mais de um bloco), não
comportamento do produto. Ações do usuário sem pedido nenhum ao SEI nos dois modos: alvo dos Monitorados, criar
projeto, comparador, gaveta/painel lateral, opções.

| Passo | Módulo | Extensão sozinha |
|---|---|---|
| processos-lote | `procedimento_escolher_tipo` GET+POST | igual |
| link-permanente | `protocolo_pesquisa_rapida` POST, `procedimento_trabalhar` | igual |
| acoes-lote | `procedimento_visualizar` 2, `protocolo_pesquisa_rapida`, `procedimento_trabalhar`, `procedimento_consultar_historico` GET 2 + POST 2 | igual |
| documentos-lote | `procedimento_visualizar` 2, `protocolo_pesquisa_rapida`, `procedimento_trabalhar`, `texto_padrao_interno_listar`, `documento_escolher_tipo` GET+POST | igual |
| controle, monitorar-recarregar | login, `procedimento_controlar`, `acompanhamento_listar`, `texto_padrao_interno_listar` 4 | igual |

Só no módulo (sem equivalente medível na extensão, cujo painel lateral o Playwright não alcança), conferidos contra
uma lista explícita: `gaveta-fechar` — nenhum pedido (Esc/X só mexem no DOM); `gaveta-navegar` (ir ao Controle e abrir
o processo pela gaveta) — só as navegações do próprio SEI, no máximo o que a extensão pede ao recarregar o Controle
(`monitorar-recarregar`) somado ao que pede ao abrir o processo (`processo`).

## Correções feitas nesta etapa

| Commit | O quê |
|---|---|
| `d2e9a2cc` | **gaveta não cobre o SEI 5.** Toda a tela do SEI 5 fica em `#divInfraAreaGlobal.vw-100` (Bootstrap: `width: 100vw !important`), que ignora a margem do `<html>`: com a gaveta aberta, a barra do SEI (unidade, usuário, sair, o ícone do Controle) e a direita do conteúdo ficavam por baixo dela — o clique no ícone do Controle caía na gaveta. Aberta, o `<html>` leva `seipro-gaveta-aberta` e a área global volta a `width:auto`. Testes em `verificar-gaveta.ts`; no e2e, a borda da área do SEI fica à esquerda da gaveta. |
| `a49b1741` | **Esc dentro da gaveta.** O painel mostra cada aba num iframe próprio e o `keydown` de lá não chega ao documento do painel: com o foco na lista de Monitorados (onde ele fica quando o usuário mexe na gaveta), o Esc não fazia nada (o deferido "Esc em quadros" da Task 6, na parte que é da gaveta). A gaveta ouve o Esc também nos iframes do painel, inclusive os criados depois (troca de aba, `load` capturado); Esc dentro de um diálogo do app fecha só o diálogo. |
| `eef691d9` | **Aviso de atribuição nas opções.** A página de opções pede `notifications` e `idle` (`permissions.request`) ao ligar a chave; o shim respondia sempre "não" e a chave voltava sozinha ("Sem permissão para notificações…"), embora `avisoAtribuicao:notificar`/`podeRecarregar` já atendam no topo. Agora: `idle` concedida (o carimbo de atividade a substitui); `notifications` pela `Notification` da Web — já concedida, ou pedida ao navegador no clique do usuário na chave (o "ponto natural" que a spec admite); recusada, sem `Notification` (HTTP sem TLS), outras permissões e origens de host: não. `verificar-permissoes.ts` + caso no `verificar-shim.ts`; no e2e, a chave fica ligada. |

Testes (e2e) desta etapa: `fase2.spec.ts`, `roteiro-fase2.ts`, `gerar-pedidos-extensao.ts`, `pedidos-extensao.json`;
`helpers.ts` ganhou o registro de pedidos ao SEI por passo (`Coletor.pedidosSei`) e `irParaProcesso(page, numero)`;
`modulo.spec.ts` deixou de aceitar os painéis ausentes (Ruling 17 desfeita) e a exceção `pendenteSfp` da convivência,
e aceita por desenho só a falta de `#seiProAgenteMenu` (Agente fora do módulo).

## Correções da revisão final (onda única)

| Commit | O quê |
|---|---|
| `8c31b545` | **Gaveta em janelas abertas pelo SEI e sob os diálogos.** O Chrome copia o `sessionStorage` do opener para janelas abertas por `window.open` sem `noopener`: com a gaveta aberta, ela remontava no popup do editor, na aba de opções e no `painel.html` aberto como janela. Agora só o topo "página" liga a gaveta (topo de app não, nem por `abrirPainel`), e ele só restaura quando `window.opener` é nulo ou de outra origem (o pedido explícito na própria janela ainda abre). `z-index` da gaveta de 2147483000 para **1030**: acima da barra do SEI 5 (`#divInfraBarraSistemaPadrao` 1000, `div.infraBotaoMenu` 1001, alertas 1020) e abaixo dos modais do Bootstrap (1040+), dos diálogos jQuery UI do SEI Pro (`.ui-dialog.ui-front` 99999/999999) e do `modalLink` do SEI (~1e9). O fundo `.ui-widget-overlay` (100) fica por baixo da gaveta, como o painel lateral fica fora da página na extensão. |
| `22d057dd` | **Entradas do Agente escondidas.** O shim injeta, só nos quadros "página" do modo módulo, `.iconPro_agenteia,#iconAIActions,.getPlataformAIButtom{display:none!important}` (ícone da barra do processo, ícone da árvore, botão do editor): o clique fazia `postMessage` ao topo que só o `init_agente.js` ouvia. |
| `aa9aa022` | Shim das páginas `ext/html` com `?v<versao>` (como o do topo). |
| `924cc93d` | Com a ponte ativa, o aviso passa a "sem receptor" (`runtime.connect("x") sem receptor`, `porta "x" postMessage("op") sem receptor`, `runtime.sendMessage("t") sem receptor`); "sem destino/efeito (sem extensao)" só no caminho inerte. O e2e casa as três formas. |
| `5c6ca821` | Desistência do injetor no LogSEI: `sem </head> nos primeiros 512 KB` (número de `LIMITE_RETIDO`), em `MdSeiProInjetor::mensagemDesistencia`. |
| `f54ba5b9` | `openOptionsPage` abre a janela `seiProOpcoes` (reaproveita a aba). |
| `3c3efc41` | Carimbo de atividade no futuro conta como inativo e não impede gravar um novo (relógio que voltou). |
| `9fbae442` | README: CSP recomendada para `modulos/seipro/ext/` — `script-src 'self' 'wasm-unsafe-eval'; object-src 'none'` (o `'wasm-unsafe-eval'` é o que o manifesto já permite: OCR e Ferramentas de PDF compilam WebAssembly). |
| `bfe551b6` | `tests/e2e/gaveta-janelas.spec.ts` (abaixo). |

**Conferência ao vivo (`gaveta-janelas.spec.ts`, Chrome sem extensão, 1366×768, gaveta de 400 px aberta no Controle):**

- Popup por `window.open(location.href, "janelaEditor_e2e")`: herda `seipro-modulo/gaveta` na sessão (o caso do
  achado) e **não** monta a gaveta. Aba de opções por `chrome.runtime.openOptionsPage()`: sem gaveta; o 2º pedido
  não abre outra aba. `ext/html/painel.html` aberto como janela: sem gaveta. A gaveta continua na aba do SEI.
- Diálogo "Ícones" do SEI Pro (`openBoxIconsFA`, jQuery UI, 800 px, centralizado na janela): ocupa x = 283…1083, a
  gaveta começa em x = 966. Com a correção (`z-index` 1030 × diálogo 999999), o X do diálogo e o canto direito do
  conteúdo são o elemento no ponto (`elementFromPoint`) — clicáveis. Captura em
  `modulo-sei/saida/e2e-resultados/gaveta-dialogo-1366.png`.
- Barra do processo e árvore: o estilo do modo módulo está presente e nenhuma entrada do Agente fica visível (o
  `.iconPro_agenteia` existe no DOM, com `display:none`).
- Com as correções desfeitas (z-index antigo, restauração incondicional, sem o estilo), o mesmo teste falha em todos
  esses pontos (popup, opções e painel com gaveta; X e canto do diálogo sob a gaveta; ícone do Agente visível).

## Ressalvas e pendências

1. **"Opções pelo ícone" no SEI 5.** O ícone de configurações da barra do SEI 5 leva a `acao=usuario_configurar`
   (`#frmUsuarioConfiguracaoCadastro`); o `initConfigSEIPro` do `sei-pro-all.js` só monta o iframe de `options.html`
   em `#frmInfraConfigurar` (`acao=infra_configurar`, a página do SEI 4). **No SEI 5 as opções não aparecem pelo ícone
   nem com a extensão** — é anterior ao módulo e não foi mexido (mudaria a extensão). No modo módulo o caminho que
   existe é o menu do Histórico → "Opções do SEI Pro" (`openOptionsPage` → nova aba), o testado. Decisão do autor:
   reconhecer também `#frmUsuarioConfiguracaoCadastro` (vale para os dois modos) ou pôr um item "Opções do SEI Pro"
   no menu do SEI Pro.
2. **Esc em quadros do SEI** (árvore, visualização) continua sem fechar a gaveta — por escolha: o Esc ali é dos
   diálogos do próprio SEI. Ao abrir um processo o SEI põe o foco na árvore, então o Esc logo depois de navegar não
   fecha; o X sempre fecha.
3. **"Sem receptor" com o app fechado** (resolvido o texto em `924cc93d`). O shim escreve
   `runtime.connect("seipro-{favoritos,historico,projetos}-lateral") sem receptor` e
   `runtime.connect("seipro-ferramentas-pdf") sem receptor` quando a gaveta ou a aba do PDF estão **fechadas**: a aba
   conecta pelo anúncio que o painel deixou no storage e ninguém atende — no Chrome é o mesmo `onDisconnect`
   silencioso. O teste confere que esses canais **não** aparecem nos passos em que o app está aberto. Continuam até 6
   linhas `console.warn` por carga de página depois que a gaveta foi usada (não silenciadas, por desenho: são o
   insumo do que falta).
4. **Agente de IA** (resolvido em `22d057dd`): o ícone da barra do processo, o da árvore e o botão do editor ficam
   escondidos por CSS no modo módulo. Resta o item "Inteligência artificial" do **menu de contexto do CKEditor 4**
   (com texto selecionado): o CK4 desenha esse menu num iframe próprio, fora do alcance do estilo; o clique faz o
   mesmo `postMessage` sem efeito. Fase 3 (o Agente volta) ou um ajuste no legado.
5. **Receitas do teste (não do produto).** Com a extensão (janela visível), o viewport emulado do Playwright deixava
   os modais em iframe da extensão fora da tela: os testes com extensão usam o tamanho da janela
   (`--window-size=1400,900`, `viewport: null`). O teste sem extensão usa o headless novo (`channel: "chromium"`):
   o headless shell não tem notificações (`Notification.permission` fica `denied` mesmo concedida) e a chave do
   Aviso voltava. Dentro do runner, ações sem prazo esperavam para sempre: `setDefaultTimeout(30 s)`. O único
   `console.error` da rodada é o `/favicon.ico` 404 que o headless novo pede na aba das opções (fora do módulo).
   O gerador da referência confere o interruptor logo depois do login e não grava a referência se algum passo
   falhar; numa das regenerações a extensão sozinha não desenhou o ícone das Ferramentas de PDF no processo
   `26.0.000000003-4` em 30 s (passo `ferramentas-pdf` falhou, nada gravado); a rodada seguinte passou inteira.
6. **Notificação em HTTP sem TLS / permissão negada:** a chave do Aviso de atribuição volta a desligada com "Sem
   permissão para notificações" — o mesmo que a extensão faz quando o usuário nega; limitação já declarada no README
   para HTTP sem TLS.

## O que segue sem destino (registro do shim, roteiro inteiro)

Só os canais ponto a ponto da ressalva 3 (agora "sem receptor"), e só com o app fechado:
`runtime.connect` + `postMessage("ola")` de `seipro-favoritos-lateral`, `seipro-historico-lateral`,
`seipro-projetos-lateral`; `runtime.connect("seipro-ferramentas-pdf")`. Nenhuma `runtime.sendMessage` sem efeito
(`abrirPainel`, `openOptionsPage`, `avisoAtribuicao:*` atendidos). Não exercitados pelo roteiro e sabidamente sem
destino: `abrirAgente`/`seipro-agente`/`agente-vivo` (fase 3) e `escolherArquivoEmJanela` (não implementado por
desenho, spec item 5).

## Insumo da fase 3

- **Agente de IA**: fora do pacote (sem `init_agente.js`, sem aba no painel). O que ele usa além do shim:
  `chrome.downloads`, `chrome.alarms` (rotinas), `chrome.notifications`, `chrome.permissions` de host
  (`optional_host_permissions: https://*/*`, `http://localhost/*`, `http://127.0.0.1/*` para MCP e provedores),
  `chrome.tabs.*`, `chrome.sidePanel` — só em `agente-ia/` (busca em todo o repositório fora de `agente-ia/` não achou
  outro usuário dessas APIs). As entradas legadas do Agente ficam escondidas pelo shim (`ID_ESTILO_SEM_AGENTE` em
  `instalar.ts`): ao trazer o Agente, tirar esse estilo (ressalva 4).
- **CORS de serviços externos**: as chamadas aos provedores de IA e aos MCP remotos saem hoje do service worker
  (sem CORS); no modo módulo precisam de repasse no servidor. Fora do Agente, `permissions.request` de origens de
  host responde "não" no shim (`background/permissoes.ts`): o que depender delas (Google Sheets etc.) fica registrado
  quando usado — nada do roteiro da fase 2 pediu origem externa.
- **Segredos do Agente** no armazenamento do shim (regras por chave, adiadas da fase 1) continuam latentes.

## Arquivos

- `modulo-sei/tests/e2e/fase2.spec.ts`, `roteiro-fase2.ts`, `gerar-pedidos-extensao.ts`, `pedidos-extensao.json`,
  `gaveta-janelas.spec.ts` (revisão final; `medidas-gaveta-janelas.json`, `gaveta-dialogo-1366.png`);
  alterados `helpers.ts`, `modulo.spec.ts`. Resultados em `modulo-sei/saida/e2e-resultados/` (fora do git):
  `medidas-fase2.json` (observações, eventos, pedidos por passo, sem destino), `medidas-fase2-convivencia.json`,
  `medidas-modulo.json`, `medidas-convivencia.json`, `relatorio.json`; `falha-<modo>-<passo>.png` quando um passo falha.
