# [![Home](../img/home.png)](../) |  SEI Pro ![Icone](../img/icon-32.png)

## Proteger a sessão contra abas antigas do SEI ("Hash inválido")

Cada link do SEI carrega um código ligado à sessão em que foi gerado. Quando você entra no SEI de novo, as abas e janelas abertas **antes** desse login continuam com os links da sessão anterior: a aba esquecida do dia anterior, uma segunda aba do SEI ou a janela do editor. Basta um clique numa delas para o SEI responder com **"Hash inválido"** e **derrubar o login que você acabou de fazer**. Se houver mais de uma aba antiga aberta, a queda se repete a cada novo login.

Com esta função ligada, o SEI Pro reconhece essas abas antigas e cobre cada uma com um aviso antes que você clique em alguma coisa.

### Como funciona

1. Ao entrar no SEI, o SEI Pro anota neste navegador a hora do login.
2. Toda aba ou janela do SEI aberta antes dessa hora passa a ser considerada **de uma sessão anterior**. Ela recebe um aviso que ocupa a tela inteira e bloqueia os cliques, e os quadros dela param de carregar.
3. As abas que já estavam abertas recebem o aviso **no mesmo instante** em que você faz login em outra aba. As que estavam em segundo plano são conferidas de novo quando você volta a elas.

O aviso oferece três saídas:

* **Abrir SEI atualizado**: leva a aba para a página inicial do SEI, já na sessão nova. Daí você segue para o Controle de Processos normalmente.
* **Fechar janela**: aparece nas janelas que o próprio SEI abriu, como a do editor.
* **Ver conteúdo mesmo assim**: serve para recuperar um texto que não foi salvo. Antes de esconder o aviso, o SEI Pro pede uma confirmação (**Mostrar o conteúdo** ou **Voltar**) e lembra que clicar em links, salvar ou navegar naquela aba pode derrubar o seu login atual. Copie o texto, cole numa aba nova e feche a antiga.

Com a função ligada, quando o SEI abre com a página inicial em branco (depois de **Abrir SEI atualizado** ou de entrar de novo após uma queda), o SEI Pro vai direto para o **Controle de Processos**.

### Como ativar

A função vem **desligada** de fábrica. Para ligar, abra as [Configurações do SEI Pro](../pages/DESATIVARFUNCOES.md), aba **Geral**, seção **Controle de Processos**, e marque **Proteger a sessão contra abas antigas do SEI**, logo abaixo de **Autopreencher senha**. Clique em **Salvar**.

A proteção começa a valer **no próximo login**: é nele que o SEI Pro anota a hora da sessão.

### Bom saber

* O SEI Pro **não lê o cookie nem a senha** da sua sessão. Ele só compara a hora em que cada aba foi aberta com a hora do último login feito neste navegador, e não faz nenhuma consulta extra ao SEI.
* Um login feito em **outro navegador** não afeta as abas deste, porque lá a sessão é outra.
* O aviso bloqueia os cliques e o carregamento dos quadros da aba antiga, que é de onde vêm as quedas na prática. Um script que a própria página antiga já estivesse rodando em segundo plano não é interrompido.
* A hora do login é anotada quando a primeira página do SEI abre logo depois da tela de login. Em instalações em que o login fica num endereço muito diferente do habitual, a marcação pode não acontecer, e aí o aviso não aparece.

### Créditos

Função desenvolvida por [@cainaogg](https://github.com/cainaogg), a partir do uso no SEI 5.0.6 da Prefeitura de Porto Alegre. Veja os [Créditos](../CREDITOS.md).

## Próximo item

> [Capa do processo](../pages/CAPAPROCESSO.md)
