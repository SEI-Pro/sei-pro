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

- O Agente de IA fica fora do modulo ate a fase 3: `js/init_agente.js` nao entra na tabela de injecao nem no
  manifesto embutido no shim (a pagina `ext/html/agente.html` continua no pacote, mas sem o Agente nao faz nada).
- SEI servido em HTTP sem TLS (fora de `localhost`): o navegador nao oferece contexto seguro, entao nao ha
  notificacoes, seletor de arquivo nem area de transferencia. `crypto.randomUUID`, que tambem some nesse caso, o
  modulo fornece.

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
