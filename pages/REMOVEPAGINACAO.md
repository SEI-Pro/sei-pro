# [![Home](../img/home.png)](../) |  SEI Pro ![Icone](../img/icon-32.png)

## ![SEI Pro Remover paginação de processos](../img/icon-removerpaginacao.png) Remover paginação de processos

Quando a unidade tem muitos processos, o SEI divide a tela **Controle de Processos** em páginas. Esta função **carrega todas as páginas de uma vez, quando você pede**, numa lista só — o que facilita procurar, ordenar, filtrar e agrupar tudo o que está na unidade.

> ![Tela Remover paginação de processos](../img/tela-removerpaginacao.gif)

### Como funciona

Nas listas paginadas do SEI — **Acompanhamento Especial**, **Processos Sobrestados**, **Blocos**, **Modelos Favoritos**, **Textos Padrão**, **Contatos** e **Marcadores**, entre outras —, o SEI Pro mostra o botão **Carregar todas as páginas** ao lado da paginação. **Só quando você clica** ele busca as páginas que faltam, uma a uma, com o mesmo pedido que o SEI faz ao clicar em "próxima", e acrescenta as linhas ao final da tabela. O total no alto da tabela é atualizado, e os botões de navegação entre páginas somem. Clicar de novo enquanto carrega interrompe a carga.

Nada é carregado sozinho: ao abrir a lista, o SEI Pro não faz nenhuma consulta a mais. No **Controle de Processos**, a função continua como era (carga ao abrir a tela).

### Como ativar

A função vem **desligada** de fábrica. Para mostrar o botão, abra as [Configurações do SEI Pro](../pages/DESATIVARFUNCOES.md), aba **Geral**, seção **Controle de Processos**, e marque **Mostrar o botão Carregar todas as páginas (por clique) nas listas e tabelas**. Clique em **Salvar** e recarregue o SEI.

### Bom saber

* **Os processos trazidos das outras páginas não podem ser marcados.** A caixa de seleção deles fica desabilitada, porque o SEI só aceita ações sobre os processos da página que ele mesmo carregou. Ao passar o mouse, um aviso explica isso. Se precisar marcar um processo que veio de outra página para enviar, concluir ou atribuir, recarregue a tela sem carregar todas as páginas.
* Em unidades com centenas de processos, a carga completa pode demorar alguns segundos.
* Combina bem com [Agrupar lista de processos](../pages/AGRUPAR.md), [Ordenar e filtrar tabelas](../pages/ORDENARTABELA.md) e o [Contador de processos no ícone](../pages/CONTADORPROCESSOICONE.md), que passam a considerar a unidade inteira.

## Próximo item

> [Ordenar e filtrar tabelas ao clicar no cabeçalho](../pages/ORDENARTABELA.md)
