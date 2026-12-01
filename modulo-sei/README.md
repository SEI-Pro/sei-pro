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
