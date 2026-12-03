# Módulo SEI Pro para o SEI — desenho (fase 1: injeção)

Data: 01/12/2026 · Situação: para aprovação (revisado após leitura de construtor)

## Intenção

Criar uma versão do SEI Pro distribuída como **módulo do SEI** (PHP instalado no servidor pelo
órgão), que **substitui a extensão**: o usuário não instala nada no navegador, e todo servidor
do órgão passa a ter o SEI Pro ao entrar no SEI. É uma iniciativa própria do SEI Pro, publicada
no GitHub do SEI Pro, **sem vínculo com a ANTAQ** (nada de prefixo, sigla ou configuração da
ANTAQ no código).

A longo prazo, estar dentro do servidor abre o que o frontend não permite (consultar a base com
as permissões do usuário, ações server-side, configuração por órgão). **Esta fase não faz nada
disso**: ela só põe o JavaScript do SEI Pro nas páginas certas, rodando sem a extensão.

Referências estudadas:
- `ANTAQ/SEI/Modulos/modulos/antaq/proa` — estrutura mínima de módulo (classe `*Integracao`
  estendendo `SeiIntegracao`, ganchos, ISO-8859-1, convenção de nomes).
- `ANTAQ/Petrvs/mod-petrvs-main` — clone do SEI Pro que virou módulo. O PHP só imprime variáveis
  globais e carrega um `bootstrap.js`; este baixa um `app.json` com uma lista
  `{regex da URL → arquivos}` e injeta os scripts. O mesmo código roda como extensão ou módulo,
  distinguido por uma variável global. **O gancho que ele usa (`montarJavaScript($strAcao)`) não
  existe no SEI 5.0.0, no 3.1.7 nem no manual oficial de módulos 5.0** — não dá para copiá-lo.

## Objetivos (fase 1)

1. Módulo instalável no SEI 5 (`ConfiguracaoSEI.php` → `Modulos`), visível em Infra > Módulos.
2. Em toda resposta HTML do SEI, inserir no `<head>` os `<script>` e `<link>` que a
   extensão injetaria naquela página, segundo as regras de `content_scripts` do manifesto.
3. Uma camada de compatibilidade (`chrome.*`/`browser.*` falsos no mundo da página) suficiente
   para os scripts **inicializarem** sem a extensão.
4. Se a extensão também estiver instalada, só um dos dois roda: **a extensão cede ao módulo**
   (decisão do autor), apenas nas páginas onde o módulo se anunciou.
5. Critério de sucesso: no SEI 5 local (`sei5-local`, `teste`/`teste`), num Chrome **sem** a
   extensão, o Controle de Processos mostra o SEI Pro funcionando (barra e ícones do SEI Pro), e
   as telas do processo (árvore), da visualização do documento e do editor recebem os scripts
   — sem erros de console vindos da camada de compatibilidade. Um relatório lista, bloco a bloco
   do manifesto, o que carregou e o que quebrou.

## Não-objetivos (fase 1)

- Fazer **todas** as funções do SEI Pro funcionarem. Painel lateral (Agente de IA, Favoritos,
  Histórico no side panel), alarmes/rotinas do agente, notificações e a janela de escolha de
  arquivo dependem do `background.js` e de APIs sem equivalente na página: ficam inertes nesta
  fase. O relatório da fase 1 é o insumo para a fase 2.
- Recursos server-side (consultas ao banco, ações via `processarControlador`, recursos/perfis no
  SIP, parâmetros em Infra > Parâmetros).
- Página de login do SIP (`sip/login.php`): é outro sistema, fora do alcance de um módulo do SEI.
  O que a extensão faz lá (`init_pwd.js`, estilos do login) não existe no módulo.
- Página de opções da extensão (`html/options.html`) e o popup: sem ponto de entrada nesta fase.
- SEI 3.x/4.x: o mecanismo escolhido deve funcionar neles, mas a fase 1 só é testada no SEI 5.0.0
  local (não há SEI 4 local). Compatibilidade com 4.x fica registrada como hipótese.

## Antiobjetivos (falha mesmo que "funcione")

- **Quebrar o SEI** para quem não usa o SEI Pro: respostas que não são HTML (AJAX, XML, downloads,
  web services, PDFs) corrompidas, ou páginas do SEI com erro porque o jQuery delas foi trocado.
- Fazer requisições extras ao SEI ou baixar código de servidor externo (premissa do projeto: usar o
  DOM; sem chamadas adicionais; nada de CDN — o órgão controla a versão que roda).
- Alterar arquivos do SEI (core). Tudo fica na pasta do módulo e na linha de `ConfiguracaoSEI.php`.
- Manter uma segunda lista de "onde injetar" escrita à mão que divirja do manifesto da extensão.

## Restrições encontradas

- **Não há gancho de módulo para o `<head>`.** O mais próximo no SEI 5 é `montarBotaoChatIA`,
  ecoado logo após o `<body>` em `PaginaSEI::abrirBody` (`PaginaSEI.php:216-224`). Mas o editor
  (`editor/ck5_processar.php:180`, `ck4_processar.php:959`) escreve `<body>` literal, e
  `documento_visualizar.php` devolve o HTML do documento cru — nenhum gancho roda neles, e são
  áreas centrais do SEI Pro.
- `inicializar($strVersaoSEI)` é chamado em toda requisição para cada módulo (`SEI.php:87`), antes
  de qualquer saída.
- **Os scripts foram escritos para dois mundos.** Content scripts rodam no mundo isolado (com
  `chrome.*` e com o jQuery 3.4.1 da extensão), e vários `init*.js` reinjetam arquivos no mundo da
  página com `$.getScript(getUrlExtension(...))`. No módulo, **tudo roda no mundo da página**:
  - o `js/lib/jquery-3.4.1.min.js` listado nos blocos do manifesto sobrescreveria o jQuery 3.7.0 +
    jQuery UI + plugins do SEI (regressão já vivida na 1.6.16: `$.modalLink` sumiu e a assinatura
    quebrou);
  - um arquivo listado no bloco **e** reinjetado por `$.getScript` executa duas vezes
    (`Identifier 'loadFunctionsPro' has already been declared`);
  - guardas do tipo `typeof X === 'undefined'`, hoje avaliadas no mundo isolado, passam a avaliar
    a página;
  - essas reinjeções não estão nos blocos do manifesto: acontecem **em tempo de execução**, dentro
    do `init.js` e de outros `init*.js` (`$.getScript(getUrlExtension(...))`). O build não as
    alcança; precisam de mudança no próprio código (ver Decisões).
- O `init.js` (`cacheConfigPaginaPro`, linhas ~117-145) **tirou de propósito** as chaves sensíveis
  (API key do Google Sheets, chaves OpenAI/Gemini) do alcance da página. No módulo, todo
  armazenamento no navegador é da origem do SEI e legível por qualquer script dela.
- `chrome.storage`/`chrome.runtime` aparecem em ~44 arquivos (~390 usos); `browser.*` em 8.
  Usos dominantes: `storage.local/sync/session` (get/set/remove/onChanged), `runtime.getURL`,
  `runtime.getManifest`, `runtime.sendMessage`/`connect` (para o `background.js`).
- O manifesto do `dist/` (SEI Pro **Lab** 3.9.5) tem 34 blocos de `content_scripts` (49 JS
  distintos, 5 blocos com CSS), casando por
  domínio (`*.br`, `*.org`, `*.rio`) e por `acao=`; `all_frames` e `run_at` variam por bloco.
- Páginas do SEI são ISO-8859-1. Tudo o que o módulo insere no HTML deve ser ASCII puro.
- O `dist/` tem ~47 MB; os arquivos irão para a pasta do módulo e serão servidos pelo Apache do
  próprio SEI (`/sei/modulos/seipro/...`), mesma origem.

## Abordagens consideradas

1. **Interceptar a saída da página (escolhida pelo autor).** No `inicializar`, `ob_start` com
   callback; ao final da requisição, se a resposta for HTML e tiver `</head>`, inserir as tags
   conforme a `acao=` e as regras do manifesto. Um só mecanismo, cobre todas as páginas (inclusive
   editor e documento) e não depende de versão do SEI. Custo: filtrar com rigor o que não é HTML.
2. **Só o gancho oficial `montarBotaoChatIA`.** O mais limpo e estável entre versões, mas só existe
   no SEI 5 e não alcança editor nem visualização do documento — inviabiliza substituir a extensão.
3. **Misto** (gancho oficial onde alcança + buffer só no editor/documento). Dois caminhos para
   manter, sem ganho real sobre a 1.

Descartadas: carregar o código de um servidor externo como o Petrvs (contraria a premissa de não
depender de servidor de terceiros e a de o órgão controlar a versão); o gancho `montarJavaScript`
do Petrvs (inexistente no SEI 5).

## Desenho

### Visão geral

```
navegador ──► SEI (controlador.php?acao=X)
                │  SEI.php → MdSeiProIntegracao::inicializar() → ob_start(callback)
                │  ... página do SEI gera o HTML normalmente ...
                ▼
             callback(html):
               é text/html? tem </head>? acao/URL casa algum bloco da tabela?
                 não → devolve intacto
                 sim → insere no <head> (ver "Ordem de inserção"):
                        1. <script> de configuração (window.SEIPRO_MODULO = {...})
                        2. <script src=".../compat/chrome-shim.js">
                        3. <link>/<script> dos blocos que casam, na ordem do manifesto
```

### Peças

1. **Classe `MdSeiProIntegracao`** (`modulos/seipro/MdSeiProIntegracao.php`), ISO-8859-1,
   estendendo `SeiIntegracao`: `getNome`, `getVersao`, `getInstituicao` ("SEI Pro"),
   `inicializar` (aceita SEI ≥ 4; registra o buffer).
2. **Filtro de resposta** (no callback do buffer). Só modifica quando **todas** valem:
   - script de entrada é `controlador.php` (não `controlador_ajax.php`, `controlador_ws.php`,
     `controlador_externo.php`, `ws/…`);
   - nenhum cabeçalho `Content-Type` diferente de `text/html` foi enviado (`headers_list()`), e não
     há `Content-Disposition: attachment`;
   - o corpo contém `</head>` (primeira ocorrência, sem diferenciar maiúsculas);
   - a tabela de injeção tem ao menos um bloco para aquela URL.
   Qualquer exceção dentro do callback → devolve o HTML original intacto e grava em `LogSEI`.
3. **Tabela de injeção gerada do manifesto.** Um script de build lê `dist/manifest.json` e gera
   `modulos/seipro/injecao.json` (ou `.php` com array, para não ler JSON a cada requisição):
   para cada bloco, `matches`/`exclude_matches` convertidos em regras sobre caminho e query
   (o domínio é ignorado — o módulo só roda dentro do SEI), `js`, `css`, `run_at`, `all_frames`.
   Ajustes do modo módulo, aplicados pelo build e listados num arquivo de exceções versionado:
   - **remover as bibliotecas que a página do SEI já tem** (`js/lib/jquery-3.4.1.min.js`,
     `jquery-ui.min.js`) quando a página é do SEI 4/5; manter as que o SEI não tem
     (`jmespath`, `purify`, `pdfjs`, `moment`...);
   - **deduplicar**: um arquivo é inserido uma vez por página, mesmo que dois blocos o listem;
   - `all_frames: false` → injetar só quando a página não é carregada em iframe (como o SEI não
     sabe disso no servidor, o script de configuração expõe a regra e o carregador decide no
     cliente; ver item 5).
4. **Camada de compatibilidade `compat/chrome-shim.js`** (mundo da página, carregada antes de
   tudo), só se `window.chrome?.runtime?.id` não existir:
   - `runtime.getURL(p)` → URL do módulo + `p`; `runtime.getManifest()` → manifesto embutido no
     script de configuração; `runtime.id` → `"seipro-modulo"`;
   - `storage.local` e `storage.sync` → `localStorage` com prefixo próprio, API assíncrona com
     promessa **e** callback, `onChanged` disparado também entre abas (evento `storage`);
     `storage.session` → `sessionStorage`;
   - **chaves sensíveis não são persistidas** (lista explícita no shim: chaves de API de IA,
     Google Sheets, tokens): ficam só em memória durante a página e o recurso que depende delas
     avisa que não está disponível no modo módulo. Persistir no servidor é fase 2;
   - `runtime.sendMessage`/`connect`/`onMessage` → objetos válidos que não fazem nada e registram
     uma vez no console qual mensagem ficou sem destino (insumo da fase 2);
   - `browser` aponta para o mesmo objeto.
5. **Carregador**. As tags do item 3 podem ser inseridas diretamente no HTML (simples) ou por um
   pequeno `carregador.js` que recebe a lista e decide no cliente (iframe ou não, `run_at`,
   arquivo já presente). Decisão deixada ao construtor, desde que respeite `run_at`
   (`document_start` antes dos scripts da página; `document_idle` após o carregamento) e
   `all_frames`.
6. **Convivência com a extensão (a extensão cede — decisão do autor).** O módulo se anuncia o
   mais cedo possível: logo após a abertura de `<head>` vai uma marca
   (`<meta name="seipro-modulo" content="<versão>">`) e o script de configuração
   (`window.SEIPRO_MODULO = { versao, base, ... }`). Os pontos de entrada da extensão verificam a
   marca e, se ela existir, **não inicializam nada naquela página**. Cuidado: content scripts com
   `run_at: document_start` rodam antes de o `<head>` ser analisado, então a verificação deles tem
   de esperar a marca poder existir (ex.: `MutationObserver` até o `<head>` fechar, ou
   `DOMContentLoaded`); scripts de proteção que precisam rodar cedo (`protecao-sessao.js`) devem
   ser avaliados um a um. Consequência aceita: em SEI com o módulo, quem tem a extensão deixa de
   ter painel lateral, Agente, rotinas e as configurações do `chrome.storage` (o módulo não as lê)
   até existir migração. Em SEI sem o módulo, a extensão segue igual.
7. **Empacotamento.** Um script `release`/build monta `modulos/seipro/` = PHP + tabela gerada +
   compat + cópia de `dist/` (sem manifestos de whitelabel, sem `background.js`) e gera um zip para
   instalar em `[SEI]/sei/web/modulos/seipro`. Para desenvolvimento, `sei5-local` monta a pasta
   do módulo na cópia de trabalho (`fontes/`) e soma a linha em `config/ConfiguracaoSEI.php`.

### Decisões do autor (01/12/2026)

- **Interceptar a saída da página** (abordagem 1).
- **A extensão cede ao módulo** onde o módulo estiver presente (item 6).
- **Mesmo código nos dois modos:** os `init*.js` e demais pontos de entrada da extensão podem ser
  alterados para reconhecer o modo módulo (`window.SEIPRO_MODULO`), por exemplo pulando os
  `$.getScript` de arquivos que o módulo já inseriu e a injeção do jQuery 3.4.1. É a mesma ideia
  do Petrvs (uma variável global distingue extensão e módulo). Nada de reescrever cópias no build
  nem de interceptar o `jQuery.getScript` da página.
- **Liga para todos, com a configuração padrão** de uma instalação nova da extensão. Um
  interruptor do órgão em `ConfiguracaoSEI.php` (ex.: chave `MdSeiPro` → `Ativo`, ausente =
  ligado) desliga a injeção sem desinstalar o módulo. Sem interruptor por usuário na fase 1.

### Decisões minhas (corrigíveis)

- **Edição:** o build recebe o manifesto como parâmetro; a fase 1 usa o `dist/manifest.json`
  (Lab 3.9.5). A edição distribuída aos órgãos (Lab ou oficial) é escolha de release, não de
  arquitetura. `getManifest()` devolve o manifesto usado no build.
- **Chaves sensíveis fora do navegador** na fase 1 (item 4).
- **Ordem de inserção:** marca + configuração + shim logo após a abertura de `<head>`; os demais
  arquivos conforme `run_at`.

### Convenção de nomes (decisão minha, corrigível)

Sem instituição: segue o padrão dos módulos independentes (Peticionamento usa `MdPetIntegracao`
em `modulos/peticionamento`). Classe `MdSeiProIntegracao`, diretório `modulos/seipro`, recursos
SIP futuros `md_seipro_*`, parâmetros futuros `MD_SEIPRO_*`.

### Onde o código mora (decisão minha, corrigível)

Pasta `modulo-sei/` no repositório `SEI-Pro/sei-pro`, para que o build use o `dist/` e o manifesto
do mesmo commit, sem duplicar 47 MB em outro repositório. A distribuição é um zip anexado aos
releases (`mod-sei-pro-<versão>.zip`), independente da loja da extensão.

## O que fica para o construtor

- Formato exato da tabela gerada (JSON vs. array PHP) e a conversão de `matches` em regras.
- Inserir as tags direto no HTML ou via `carregador.js` (item 5).
- Como detectar "SEI 4/5 tem jQuery próprio" no build ou em tempo de execução (o `init.js` já faz
  isso lendo a tag `<script src=…jquery-X.Y.Z.min.js>`; reaproveitar a ideia).
- Testes: Playwright de `sei5-local/testes` é a base natural (login, Controle de Processos,
  processo, editor), e um teste de PHP/CLI para o filtro de resposta (HTML, AJAX, XML, download).
