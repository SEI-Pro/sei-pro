# [![Home](../img/home.png)](../) |  SEI Pro ![Icone](../img/icon-32.png)

## ![SEI Pro URL Amigável](../img/icon-urlamigavel.png) Endereços amigáveis em processos e documentos

O endereço de um processo no SEI é longo e cheio de códigos — e não funciona se for enviado para outra pessoa. Com esta função, a barra de endereços do navegador passa a mostrar um **endereço curto e legível**, com o número do processo e do documento aberto:

`https://seu.orgao.gov.br/sei/#99906.713-630.000032/2025-82@0094793`

Você pode copiar esse endereço, colar num e-mail ou chat e **abrir o processo direto nele** — inclusive já no documento indicado.

> ![Tela URL Amigável](../img/tela-urlamigavel.gif)

### Como funciona

* Ao abrir um processo, o endereço vira o caminho do seu SEI (o mesmo da sua instalação, que nem sempre é `/sei/`) + `#` + **número do processo**;
* Ao clicar num documento da árvore, acrescenta-se `@` + **número SEI do documento**;
* Os botões **Voltar** e **Avançar** do navegador passam a navegar entre os documentos que você abriu, e o endereço acompanha. O **Voltar** não abre uma pasta que você fechou. Um documento sem número legível deixa o endereço só com o número do processo.

Ao abrir um endereço amigável, o SEI Pro pesquisa o número pela pesquisa rápida do SEI e leva você ao processo (ou documento). Abrir um endereço recebido funciona mesmo com esta opção desligada; a opção controla só a atualização do endereço enquanto você navega.

### Como ativar

A função vem **desligada** de fábrica. Para ligar, abra as [Configurações do SEI Pro](../pages/DESATIVARFUNCOES.md), aba **Geral**, seção **Árvore e Visualização de Documentos**, e marque **Utilizar endereços amigáveis em processos e documentos**. Clique em **Salvar** e recarregue o SEI.

### Bom saber

* **Quem recebe o endereço precisa ter o SEI Pro instalado** (a opção pode estar desligada) e estar logado no SEI. Sem a extensão, o endereço abre só a página inicial.
* O acesso continua controlado pelo SEI: se a pessoa não tiver permissão para o processo, não consegue abri-lo.
* Para compartilhar com quem não usa o SEI Pro, prefira o **link permanente** — veja [Pesquisar link permanente](../pages/LINKPERMANENTE.md) ou use **Copiar link do documento** no [menu rápido](../pages/MENURAPIDO.md).

## Próximo item

> [Autopreencher senha no login e na assinatura (SEI 4 e 5)](../pages/AUTOPREENCHERSENHA.md)
