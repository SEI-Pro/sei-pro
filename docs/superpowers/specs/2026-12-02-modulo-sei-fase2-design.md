# Módulo SEI Pro para o SEI — desenho (fase 2: funções sem a extensão)

Data: 02/12/2026 · Situação: para aprovação · Continua `2026-12-01-modulo-sei-design.md` (fase 1) e o
relatório `docs/superpowers/retomada/2026-12-01-modulo-sei-relatorio-fase1.md`. Branch `feat/modulo-sei`.

## Intenção

O módulo **substitui a extensão** (decisão do autor, fase 1). A fase 1 só pôs os scripts nas páginas; muita
coisa carrega e fica parada porque espera um interlocutor que, na extensão, é outra página da extensão ou o
`background.js`. A fase 2 faz essas funções **funcionarem** num SEI com o módulo e sem a extensão, e fecha o que
impede a primeira implantação num órgão. Tudo continua no navegador: nada novo no servidor além do pacote.

Achado que define o desenho: a maior parte do que ficou parada **não depende do background**. Monitorados,
Demandas, Projetos, Histórico, Ações/Documentos/Processos em lote, Comparador e Link permanente são uma página da
extensão (`html/*.html`) num iframe; o script da aba abre uma porta (`runtime.connect`) e a página do iframe a
recebe (`runtime.onConnect`, `sei-comum/src/ponte/conexaoDaAba.ts`). As Ferramentas de PDF são a mesma ideia numa
**aba própria** (`html/ferramentas-pdf.html`, `target="_blank" rel="noopener"`): o app recebe as portas de todas as
abas do SEI e escolhe uma (`ferramentas-pdf/src/ponte/cliente.ts:77-90`). No modo módulo as pontas estão na
**mesma origem** (as páginas são servidas pelo SEI em `<base>/ext/html/`), então a camada `chrome.*` falsa pode
ligá-las sem extensão e sem requisição alguma ao SEI.

## Objetivos (fase 2)

1. **Portas entre quadros e entre abas.** `runtime.connect` / `onConnect` / `Port` do shim funcionam entre os
   quadros de uma aba e, para páginas da extensão abertas em aba própria (Ferramentas de PDF, opções em nova aba,
   `painel.html` aberto como janela), entre abas do mesmo navegador — com a semântica do Chrome que o código já
   espera (ver Desenho, item 1). Sem mudar o código dos apps.
2. **Páginas da extensão servidas pelo módulo recebem o shim.** `ext/html/*.html` no pacote levam, no build, a
   marca, a configuração (`window.SEIPRO_MODULO`) e `compat/chrome-shim.js` antes dos scripts delas. Inclui a
   página de opções (`html/options.html`, que o SEI Pro já abre em iframe pelo ícone de configurações) e
   `html/escolher-arquivo.html`.
3. **Painéis embutidos voltam.** Desfaz a Ruling 17 da fase 1: Monitorados, Demandas e Projetos são montados no
   Controle também no modo módulo.
4. **Gaveta no lugar do painel lateral.** `runtime.sendMessage({tipo: "abrirPainel", aba})` abre uma gaveta à
   direita no quadro de topo, com `html/painel.html#aba=<aba>` num iframe; os canais `*-lateral` funcionam com ela
   (o painel anuncia no storage e a aba conecta, como hoje — `sei-comum/src/ponte/lateral.ts`). Fecha com X/Esc;
   abrir de novo só troca a aba. Largura padrão e redimensionamento: escolha do construtor, sem cobrir a barra do SEI.
   **A gaveta sobrevive à navegação**, como o painel lateral da extensão: no SEI quase todo clique troca o
   documento de topo, então o estado (aberta, aba, largura) fica no `sessionStorage` do topo e a gaveta é
   remontada a cada carga, sem piscar (montada logo que o `<body>` existe). Fechar pelo X/Esc apaga o estado.
5. **Demais mensagens que iam ao background**, atendidas no quadro de topo:
   - `escolherArquivoEmJanela` → **não implementado**: o desvio por janela só dispara quando o seletor de arquivo
     é barrado num iframe de outra origem (`seletorBarradoNoIframe`, `sei-comum/src/sincronia/arquivo.ts:280`);
     no modo módulo o iframe é da mesma origem do topo e o seletor abre nele. Segue registrado se chegar.
   - `avisoAtribuicao:notificar` → `Notification` da Web quando a permissão já foi dada (`granted`); senão nada.
     Não pedir permissão sozinho (só a partir de um clique do usuário, se o construtor achar um ponto natural).
   - `avisoAtribuicao:podeRecarregar` → substitui o `chrome.idle` (900 s), que mede se **o usuário está na
     máquina** (a pergunta só é feita com a aba do Controle oculta, `aviso-atribuicao/src/pagina/controle.ts:58`).
     Aproximação: todo quadro com o shim grava um carimbo de última interação (teclado, clique, rolagem; no
     máximo 1 gravação a cada 30 s) no `localStorage`, comum a todas as abas do SEI; a resposta é `{ok: true}`
     se o carimbo tem menos de 15 minutos. Atividade fora do SEI não conta — a recarga é mais conservadora que na
     extensão, nunca menos.
   - `openOptionsPage` → abre `html/options.html` em nova aba (`window.open`).
   - O que continuar sem destino segue registrado uma vez no console, como na fase 1.
6. **Agente de IA fora do modo módulo até a fase 3.** O build tira do pacote o bloco de `js/init_agente.js`
   (tabela de injeção) e o tira dos `content_scripts` do manifesto embutido no shim; o painel deixa de mostrar a
   aba "Agente" (ele decide pelo manifesto). `abrirAgente` fica sem destino.
7. **Bloqueios da 1ª implantação** (relatório da fase 1):
   - **`sei-functions-pro.js` cede.** Os efeitos dele no topo do arquivo (≈9 pontos, entre eles
     `aplicarChosenNoIframePro` e `insertFontIcon`) passam a respeitar a mesma regra de ceder dos 8 legados
     (`sproCedeAoModulo()`), só no mundo isolado da extensão. No modo extensão, nada muda.
   - **Limite do `<head>`.** `LIMITE_RETIDO` sobe de 64 KB para 512 KB, e quando o injetor desiste por limite
     registra no LogSEI (com a mesma limitação de frequência da falha de inclusão: 1 vez por hora no servidor).
   - **SEI em HTTP sem TLS** (existe em órgãos; fora de `localhost` a página não é "contexto seguro", e as páginas
     `ext/html` herdam isso, ao contrário das páginas da extensão): o shim fornece `crypto.randomUUID` quando
     faltar (usado sem alternativa em `processos-lote` e `acoes-lote`). `Notification`, seletor de arquivo e
     `navigator.clipboard` não existem nesse caso: limitação declarada no README, sem contorno. Teste de unidade
     do `randomUUID` sem contexto seguro; o e2e continua em `localhost`.
8. **Critério de sucesso**, no SEI 5 local (`sei5-local`, `teste`/`teste`), Chrome **sem** a extensão:
   - os três painéis embutidos do Controle aparecem e listam/gravam (adicionar um processo aos Monitorados e
     vê-lo listado depois de recarregar);
   - o botão de Monitorados/Histórico/Projetos abre a gaveta na aba certa;
   - uma operação de cada app em iframe abre e conversa com a aba (o shim não registra mais "sem destino" para
     os canais deles): Ações em lote, Documentos em lote, Processos em lote, Comparador, Link permanente;
   - as Ferramentas de PDF, abertas em nova aba a partir de um processo, encontram a aba do SEI e trazem os
     documentos do processo;
   - com a gaveta aberta, abrir um processo pela lista de Monitorados mantém a gaveta aberta na mesma aba;
   - a página de opções abre pelo ícone e uma configuração alterada vale depois de recarregar;
   - zero erros de console vindos do shim ou das páginas `ext/html`; nenhum pedido extra ao SEI além dos que a
     extensão faria nas mesmas ações;
   - **convivência**: com a extensão também instalada, nenhum pedido `chrome-extension://` nas páginas do módulo
     (a exceção conhecida da fase 1 some) e nada duplicado;
   - **sem o módulo**, a extensão idêntica à de hoje (linha de base da fase 1).

## Não-objetivos (fase 2)

- Agente de IA, rotinas e seus alarmes/notificações, e as regras de segredo das chaves do Agente: **fase 3**,
  junto com o que roda no servidor (repasse das chamadas aos provedores de IA, que esbarram no CORS sem a extensão).
- Chamadas a serviços externos que a extensão faz por `optional_host_permissions` (Google Sheets etc.): o que
  falhar por CORS no modo módulo fica registrado, não é contornado nesta fase.
- Persistir configurações no servidor: continuam no `localStorage` do navegador (com o filtro de sensíveis da fase 1).
- Painel compartilhado entre abas: na extensão o painel lateral é um por janela; aqui a gaveta é uma por aba.
- Firefox no modo módulo (o relé `rele-firefox.ts` é da extensão; o módulo roda no navegador do usuário, qualquer
  que seja, e não usa relé).

## Antiobjetivos

- Quebrar o SEI para quem não usa o SEI Pro, ou mudar o comportamento da extensão onde não há módulo.
- Requisições extras ao SEI ou a servidores externos para a ponte funcionar (premissa: usar o DOM).
- Mudar o código dos apps para "saber" que estão no modo módulo, quando o shim pode dar a eles o que já esperam.

## Abordagens consideradas (escolha do construtor do desenho; o autor delegou o "como")

**Ponte entre quadros:**
- **A — central no quadro de topo (escolhida).** O shim de cada quadro se registra no shim do topo da aba
  (`window.top`, mesma origem). `connect` vira um `MessageChannel`; o topo entrega a outra ponta aos quadros
  destinatários. Mantém a regra do Chrome e o isolamento por aba. Para os apps em aba própria, os topos se falam
  por `BroadcastChannel` (complemento, não substituto: só o tráfego entre abas passa por ele).
- B — tudo por `BroadcastChannel`: mais simples, mas toda mensagem de toda aba passaria por todas as abas do SEI
  e teria de filtrar a aba; o tráfego mais comum (aba ↔ iframe) pagaria isso sem precisar.
- C — tirar os apps do iframe: reescrita grande, contra o "mesmo código nos dois modos".

**Painel lateral:** gaveta no quadro de topo (escolhida) × janela popup (some atrás da janela do navegador).

## Desenho

1. **Ponte (`modulo-sei/src/shim/`).**
   - Cada quadro com o shim tem um papel: **página** (scripts injetados em `controlador.php`, o "content
     script") ou **app** (páginas sob `<base>/ext/`, decidido pela URL do documento).
   - O topo da aba mantém um registro dos quadros vivos e um `tabId` estável para a aba (número aleatório gerado
     e guardado no `sessionStorage` do topo, distinto entre abas) e um `windowId` fixo (ex.: `1`). Quadros se registram ao instalar o shim e saem
     no `pagehide`.
   - `connect({name})` de qualquer quadro: o topo entrega a porta, com `sender = {tab: {id, windowId}, frameId,
     url}` (`frameId` = 0 só para o quadro de topo), a **todos os quadros app vivos da aba, exceto o que
     conectou**, disparando `onConnect` neles. Como no Chrome, portas não chegam a quadros "página". A porta
     morre (`onDisconnect` dos dois lados) quando um lado chama `disconnect`, ou quando o quadro de um dos lados
     sai; se nenhum quadro app aceitar, o lado que conectou recebe `onDisconnect` (o código já trata
     "Receiving end does not exist").
   - App que chega **depois** do `connect`: não recebe portas antigas (igual ao Chrome) — o código já reconecta
     pelo anúncio no storage (`abertura.ts`).
   - **Entre abas.** Um app que é o documento de topo da própria aba (Ferramentas de PDF, opções, painel em
     janela) também recebe os `connect` das outras abas do SEI, como no Chrome (onde a porta chega a todas as
     páginas da extensão e cada uma recusa o que não é seu). Os topos das abas trocam sinais por um
     `BroadcastChannel` próprio do módulo; como `MessagePort` não atravessa `BroadcastChannel`, as mensagens da
     porta entre abas são repassadas por ele com um id de porta. Cada aba tem seu `tabId` (o `sender.tab.id` muda
     de aba para aba). Apps em iframe de outra aba não recebem (no Chrome recebem e recusam — mesmo efeito).
   - `tabs.getCurrent()` num quadro app devolve `{id: tabId, windowId}`, para `conexaoDaAba.ts` aceitar a porta da
     própria aba; `windows.getCurrent()` devolve `{id: windowId}`.
   - `onMessage`/`sendMessage`: `sendMessage` de qualquer quadro vai aos tratadores do topo (item 5 dos
     Objetivos) e aos `onMessage` dos quadros app (que é onde a extensão as entregaria além do background);
     resposta pelo primeiro que responder, com callback e promessa.
   - Mensagens só são aceitas de quadros da mesma origem registrados no topo. **Fronteira de confiança**: no modo
     módulo ela é a origem do SEI — qualquer script da origem já alcança o DOM do topo, então a ponte não promete
     isolamento que a origem não tem. Registrado como risco aceito (é o mesmo de qualquer JS de módulo do SEI).
2. **Páginas `ext/html` (build).** No passo que hoje põe a marca, inserir também a configuração e o shim, com a
   `base` calculada no cliente a partir do próprio endereço (`ext/html/x.html` → `<base>`), antes de qualquer
   `<script>` da página. As páginas não passam pelo injetor PHP (não são `controlador.php`).
3. **Gaveta.** Elemento do SEI Pro no quadro de topo (estilo próprio, prefixo `seipro-`), criado na primeira vez,
   reaproveitado depois. Grava `painelAba` no `storage.session` do shim como o background faz, para o painel já
   aberto trocar de aba.
4. **`sei-functions-pro.js`.** Usar o mesmo `sproCedeAoModulo()` dos legados (cópia idêntica, como nos outros 8)
   em cada efeito de topo; `\uXXXX` para acentos em `dist/js`.
5. **Injetor.** Constante do limite e mensagem de log; teste PHP cobrindo `<head>` entre 64 KB e 512 KB (injeta)
   e acima de 512 KB (desiste e registra).
6. **Testes.** Unidade (tsx) para a ponte com quadros falsos: entrega só a apps, `sender`, desconexão por saída
   de quadro, sem receptor, `tabs.getCurrent`, entrega entre abas a app de topo (e não a app em iframe de outra
   aba), carimbo de atividade de `podeRecarregar`. E2E (Playwright, `sei5-local`) para o critério de sucesso,
   estendendo `modulo-sei/tests/e2e/`.

## O que fica para o construtor

- Formato das mensagens internas entre shims e o nome do registro no topo.
- Visual da gaveta (largura, alça, animação), desde que use a paleta do SEI Pro e feche com X/Esc.
- Como detectar a saída de um quadro além do `pagehide` (ex.: verificação ao entregar).
- Quais testes de unidade dos apps precisam mudar por causa da Ruling 17 desfeita.

## Riscos

- Apps que usam APIs além de `runtime`/`storage`/`tabs.getCurrent` (ex.: `downloads`, `permissions.request`
  de host): continuam inertes e aparecem no registro do shim; entram no relatório da fase 2.
- `MessageChannel` entre quadros: mensagens com objetos não clonáveis falham onde a extensão (JSON) também
  falharia — sem diferença esperada, mas o e2e confirma.
