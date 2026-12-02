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
