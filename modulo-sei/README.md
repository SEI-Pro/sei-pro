# Modulo SEI Pro (PHP)

Injeta, no servidor, o JS/CSS do SEI Pro nas paginas do SEI (4.0+), no lugar da extensao.

## Empacotar

    cd modulo-sei
    npm install
    npm run build -- --manifesto ../dist/manifest.json   # padrao

Gera `saida/seipro/` e `saida/mod-sei-pro-<versao>.zip` (a versao vem do manifesto).

## Instalar

1. Copie `seipro/` para `[SEI]/sei/web/modulos/seipro`.
2. Em `ConfiguracaoSEI.php`, grupo `SEI`, some a linha ao array `Modulos`:

       'Modulos' => array(
           'MdSeiProIntegracao' => 'seipro',
       ),

3. Interruptor (opcional; sem ele o modulo fica ativo). Para desligar sem remover o modulo,
   acrescente ao array de configuracoes:

       'MdSeiPro' => array('Ativo' => false),

4. Confira em Infra > Modulos: deve listar "SEI Pro". O `<head>` do Controle de Processos
   passa a comecar por `<meta name="seipro-modulo" ...>`.

Erros do injetor vao para o LogSEI (`SEIPRO{...}`); a pagina nunca e interrompida.
Com o modulo quebrado (`injecao.php` ou `MdSeiProInjetor.php` ausente/invalido) ele fica inerte e registra o
motivo no maximo uma vez por hora (marca `seipro-modulo-falha.marca` no diretorio temporario do PHP).

O pacote leva so os arquivos do `dist/` versionados no git (o build recusa um `dist/` fora de repositorio), sem
`background.js`, `manifest_*.json`, `*.map`, dotfiles, PHP, `.htaccess` e `jsconfig.json`.

## Limites do modo modulo

- O Agente de IA so existe com a IA do orgao configurada (secao seguinte). Sem ela, nenhuma entrada do Agente
  aparece. Com ela, nao ha conectores MCP, skills por endereco, cotacao do dolar nem rotinas agendadas (dependem de
  chamadas externas do navegador ou do background da extensao); skills locais continuam.
- Janela do Agente e abas do SEI: o navegador so reaproveita a janela do Agente (`seiProAgente`) para a aba que a
  abriu e as janelas ligadas a ela (o editor aberto dali, por exemplo). Numa aba do SEI sem relacao com essa (aberta
  a mao, ou por link que abre sem `opener`), o icone abre uma **segunda** janela do Agente, com conversa propria; as
  duas funcionam, mas a conversa de uma nao aparece na outra.
- SEI servido em HTTP sem TLS (fora de `localhost`): o navegador nao oferece contexto seguro, entao nao ha
  notificacoes, seletor de arquivo nem area de transferencia. `crypto.randomUUID`, que tambem some nesse caso, o
  modulo fornece.

## Agente de IA (servico de IA do orgao)

No modo modulo o Agente de IA fala com o modelo **pelo servidor do SEI**: o navegador so chama
`modulos/seipro/ia.php` (mesma origem, sessao do SEI) e o `ia.php` repassa o pedido ao provedor escolhido pelo orgao,
com a chave do orgao. A chave fica no `ConfiguracaoSEI.php` e nunca vai ao navegador (nem em resposta, erro ou
cabecalho: o que volta do provedor passa por redacao). De um erro do provedor so vai ao navegador a mensagem (e os
campos `type`, `code` e `param`); o resto, como o id da conta do orgao no provedor (`user_id` da OpenRouter), fica no
servidor. O usuario nao configura nada e nao pode usar chave propria.

- Sem `IA` configurada (ou com `'Ativo' => false`): nenhuma entrada do Agente; o `ia.php` responde 404.
- **A IA exige SEI 5.0 ou superior.** No SEI 4.x o modulo funciona como antes, mas o Agente nao aparece (mesmo com
  `IA` configurada) e o `ia.php` responde 404 sem tocar na sessao: a leitura da sessao do SEI pelo `ia.php` (sem
  validar, redirecionar nem deslogar) so foi conferida nas fontes do SEI 5.
- Com `IA`: o icone "Agente de IA" (barra do processo, editor) abre o Agente numa **janela propria** (`seiProAgente`,
  420 px a direita da tela), que sobrevive a navegacao no SEI. Um novo clique na mesma aba do SEI (ou numa janela
  aberta por ela, como o editor) reaproveita essa janela, sem recarrega-la nem perder a conversa (ver os limites
  para abas sem relacao entre si).
  O navegador precisa permitir pop-ups do SEI (sem isso, a pagina mostra um aviso). A gaveta nao tem aba "Agente".
- O `ia.php` so atende usuario logado no SEI (401 sem sessao, sem chamar o provedor) e so pedidos da propria origem
  (cabecalho `X-SEIPro-Agente: 1`, `Sec-Fetch-Site`, `Origin`); so `chat/completions` (POST) e `models` (GET), sempre
  para a `Url` configurada. Campos do pedido fora do contrato OpenAI sao removidos; modelo fora da lista e recusado.

### Configurar

No array de configuracoes do `ConfiguracaoSEI.php` (o mesmo do interruptor `Ativo`):

       'MdSeiPro' => array(
           'IA' => array(
               'Url' => 'https://api.openai.com/v1',        // base compativel com a OpenAI (sem /chat/completions)
               'Chave' => 'sk-...',                           // chave do orgao
               'Modelos' => array(                            // os unicos que o Agente pode usar
                   'gpt-4.1' => array('nome' => 'GPT-4.1', 'imagem' => true),
                   'gpt-4.1-mini' => array('nome' => 'GPT-4.1 mini', 'imagem' => true),
               ),
               'ModeloPadrao' => 'gpt-4.1',                   // opcional (padrao: o 1o da lista)
               'ModeloAuxiliar' => 'gpt-4.1-mini',            // opcional: tarefas auxiliares do Agente
               // Todos opcionais:
               // 'Autenticacao' => 'bearer',                 // 'bearer' (Authorization: Bearer) ou 'api-key' (Azure)
               // 'Cabecalhos' => array('X-Exemplo' => '...'),// cabecalhos extras enviados ao provedor
               // 'ParametrosUrl' => array('api-version' => '...'), // query string (Azure)
               // 'Proxy' => 'http://<proxy>:<porta>',        // saida do servidor do SEI para a internet
               // 'TempoMaximo' => 300,                       // segundos por resposta
               // 'TamanhoMaximo' => 20,                      // MB por pedido (imagens e PDFs anexados pesam)
               // 'MaxSimultaneas' => 10,                     // respostas em andamento no servidor, no total
               // 'MaxSimultaneasPorUsuario' => 2,
               // 'LogUso' => '/var/log/sei/seipro-ia-uso.tsv', // registro de uso (desligado se ausente)
           ),
       ),

- Validade minima: `Url` http(s), `Chave` e ao menos um modelo; um `ModeloPadrao` fora de `Modelos` invalida tudo.
  Configuracao invalida = sem IA (nada do Agente aparece).
- `Modelos` tambem aceita uma lista so de ids: `'Modelos' => array('gpt-4.1', 'gpt-4.1-mini')` (o nome mostrado e o
  proprio id e nenhum e tratado como modelo com imagem).
- `imagem => true`: o modelo aceita imagens (o Agente so manda figuras de documentos a esses modelos).
- O `ConfiguracaoSEI.php` passa a guardar um segredo: confira as permissoes do arquivo e onde ele e copiado
  (backups, repositorios).

Exemplos de `IA` (os ids de modelo sao ilustrativos; use os que o contrato do orgao oferece):

- **OpenAI**: o exemplo acima.
- **OpenRouter**: `'Url' => 'https://openrouter.ai/api/v1'`, ids no formato `fornecedor/modelo`
  (ex.: `'openai/gpt-4.1-mini'`). O campo `provider` (ex.: `data_collection`) nao passa pelo repasse: a politica de
  privacidade e de provedores e a da conta do orgao no OpenRouter (configure-a la).
- **Azure OpenAI** (implantacao): a `Url` termina na implantacao e o id do modelo e o nome da implantacao:

       'IA' => array(
           'Url' => 'https://<recurso>.openai.azure.com/openai/deployments/<implantacao>',
           'Chave' => '...',
           'Autenticacao' => 'api-key',
           'ParametrosUrl' => array('api-version' => '2024-10-21'),
           'Modelos' => array('<implantacao>' => array('nome' => 'GPT-4o (Azure)', 'imagem' => true)),
       ),

- **Gateway ou servidor proprio** (LiteLLM, vLLM, Ollama com API compativel, API Management): `Url` do gateway;
  autenticacao propria em `Cabecalhos` (valores de `Cabecalhos` tambem sao redigidos nas respostas de erro).
  Servidor do SEI sem saida direta para a internet: `Proxy`.
- **Inspecao de TLS na saida** (proxy ou firewall que reassina os certificados): a CA do orgao precisa estar no
  `curl.cainfo` (e no `openssl.cafile`) do `php.ini` do servidor do SEI; sem isso o Agente mostra "Nao foi possivel
  falar com o servico de IA do orgao". Proxy de saida que exige autenticacao (407): o Agente mostra "O proxy de saida
  do SEI recusou a conexao (autenticacao exigida)."; libere o endereco do provedor para o servidor do SEI no proxy.

### Registro de uso (`LogUso`)

Uma linha por chamada de `chat/completions`, separada por tabulacao: data, usuario (sigla), unidade, modelo, tokens
de entrada, tokens de saida (quando o provedor informa), duracao (s), status. **Nunca** pergunta, resposta,
documento ou chave. O arquivo precisa ser gravavel pelo usuario do servidor web; a rotacao fica com o orgao
(ex.: `logrotate`). E o insumo para acompanhar consumo e custo por unidade. Se o arquivo nao puder ser gravado, as
respostas seguem normalmente e o LogSEI recebe um aviso (no maximo um por hora).

O `LogUso` tem **dados pessoais** (quem usou, de que unidade e quando): siga a politica de retencao e de acesso do
orgao para registros desse tipo (LGPD), como para os demais logs do SEI.

### Servidor web: streaming, tempo, tamanho e processos

- **Streaming.** A resposta chega ao navegador aos poucos (`text/event-stream`); o `ia.php` desliga os buffers do
  PHP e `zlib.output_compression` e envia `X-Accel-Buffering: no` (nginx). O que pode segurar a resposta inteira:
  - compressao no Apache para todo tipo de conteudo: o `mod_deflate` padrao nao comprime `text/event-stream`; se o
    orgao comprime tudo, exclua o `ia.php`:

          SetEnvIf Request_URI "/modulos/seipro/ia\.php" no-gzip

  - proxy reverso na frente do SEI: nginx respeita o `X-Accel-Buffering: no` (ou use `proxy_buffering off` no
    `location` do `ia.php`); PHP-FPM por `mod_proxy_fcgi`: `flushpackets=on` no `ProxyPass`/`SetHandler`.
  - Como conferir: abra o Agente, pergunte algo e veja a resposta aparecer por partes (ou, nas ferramentas do
    navegador, o pedido `ia.php?op=chat` com os eventos chegando ao longo do tempo). Se ela aparece toda de
    uma vez no fim, ha um buffer no caminho.
- **Tempo.** `TempoMaximo` (padrao 300 s) limita cada resposta; o `ia.php` ajusta o `set_time_limit` do PHP. Os
  tempos do servidor web e de proxies (`Timeout` do Apache, `ProxyTimeout`, `proxy_read_timeout` do nginx,
  `request_terminate_timeout` do FPM) precisam ser maiores. Quando o provedor fica em silencio, o `ia.php` manda um
  comentario SSE a cada 10 s (proxies que derrubam conexao ociosa e deteccao do navegador que saiu).
- **Tamanho.** `TamanhoMaximo` (padrao 20 MB) e o teto do pedido; `post_max_size` do PHP (e `LimitRequestBody` /
  `client_max_body_size`, se houver) precisa caber nele. Pedido maior: o usuario ve uma mensagem clara (413).
- **Processos.** Cada resposta em andamento ocupa um processo PHP do servidor do SEI durante toda a resposta (de
  segundos a minutos). `MaxSimultaneas` (padrao 10) e `MaxSimultaneasPorUsuario` (2) protegem os demais usuarios:
  acima disso, "Muitas consultas ao mesmo tempo" (429). Dimensione `MaxRequestWorkers` (Apache) ou
  `pm.max_children` (FPM) com folga para o pico normal do SEI **mais** `MaxSimultaneas`.
  - Os dois limites valem **por servidor de aplicacao**: num SEI em cluster, o total do orgao e `MaxSimultaneas`
    vezes o numero de servidores (e o de um usuario pode chegar a `MaxSimultaneasPorUsuario` vezes esse numero).
  - As vagas sao arquivos travados com `flock` em `<DIR_SEI_TEMP>/seipro-ia-vagas` (o `temp` do SEI). Esse
    diretorio **nao pode estar em NFS** ou outro disco de rede (`flock` nao e confiavel ali): use um `temp` local em
    cada servidor.
- **Sessao.** O `ia.php` le a sessao do SEI sem trava-la (a sessao e solta antes de chamar o provedor): o usuario
  continua navegando no SEI durante uma resposta longa. Sessao expirada: "Sua sessao do SEI expirou; recarregue a
  pagina." no Agente.
- **Caminho.** O Agente chama `ia.php?op=chat` e `ia.php?op=models`, que nao dependem de `PATH_INFO`
  (`AcceptPathInfo` do Apache, `fastcgi_split_path_info` do nginx). O `ia.php` tambem atende
  `ia.php/chat/completions` e `ia.php/models` (`PATH_INFO`), para quem chama o repasse direto.
- **Origem.** Atras de proxy reverso que reescreve o `Host`, o `ia.php` aceita tambem a origem da URL do SEI
  configurada (`SEI` / `URL`). Uma CSP com `connect-src` nas paginas `ext/` precisa incluir `'self'`.

### LGPD e sigilo

Com a IA ligada, o conteudo das conversas -- perguntas e o que o Agente le do SEI para responder (documentos,
andamentos, dados de processos) -- **sai do servidor do SEI para o provedor que o orgao configurou**. A escolha do
provedor, do contrato (retencao, uso para treinamento, local de processamento) e a avaliacao de impacto sao decisao
e responsabilidade do orgao, com o encarregado de dados. O que o SEI Pro faz: mascara dados pessoais antes de enviar
(conforme as opcoes do Agente), so envia documento restrito com autorizacao do usuario na conversa e nunca envia
documento sigiloso; o modulo nao guarda conversa nem documento no servidor (o `LogUso` so tem metadados).

## Seguranca: CSP das paginas da extensao

As paginas sob `modulos/seipro/ext/` (paineis, apps em iframe, opcoes, Ferramentas de PDF) foram escritas sob a CSP
das paginas de extensao do Manifest V3: nenhum script inline, `eval` ou script de fora. Servidas pelo SEI, elas
herdam a politica do servidor (em geral nenhuma). Recomenda-se devolver a mesma restricao para essa pasta, o que
limita o estrago de uma eventual injecao de HTML nelas. Exemplo (Apache com `mod_headers`):

      <Directory "/opt/sei/web/modulos/seipro/ext">
          Header set Content-Security-Policy "script-src 'self' 'wasm-unsafe-eval'; object-src 'none'"
      </Directory>

- `'wasm-unsafe-eval'` e o que a extensao ja permite (`content_security_policy.extension_pages` do manifesto): as
  Ferramentas de PDF compilam WebAssembly (OCR e leitura de PDF). Sem ele, `script-src 'self'; object-src 'none'`
  basta para as demais paginas, mas o OCR e partes das Ferramentas de PDF deixam de funcionar.
- So a pasta `ext/`: as paginas do proprio SEI (onde o injetor poe scripts inline com a configuracao do modulo) nao
  devem receber essa politica.
- Os scripts das paginas vem de `ext/` e de `compat/` (o shim), ambos da mesma origem, cobertos por `'self'`.

## Cache e atualizacao

Os arquivos que o injetor poe na pagina levam `?v<versao>` e mudam de URL a cada versao. Ja os arquivos que os
proprios scripts pedem depois (via `chrome.runtime.getURL`: paginas, imagens, fontes, JS sob demanda) saem de
`/sei/modulos/seipro/ext/` SEM numero de versao. Por isso:

- Sirva `modulos/seipro/` com revalidacao, nao com cache longo. Exemplo (Apache com `mod_headers`):

      <Directory "/opt/sei/web/modulos/seipro">
          Header set Cache-Control "no-cache"
      </Directory>

  (`no-cache` revalida com ETag/Last-Modified: custa um 304 por arquivo, nao o download.)
- Na atualizacao, troque a pasta `seipro/` inteira (nao misture arquivos de versoes diferentes) e, se houver
  proxy/CDN na frente do SEI, invalide `/sei/modulos/seipro/*`.
- Se algo ficar estranho logo apos atualizar, peca aos usuarios um recarregamento forcado (Ctrl+Shift+R).
