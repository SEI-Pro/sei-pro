# [![Home](../img/home.png)](../) |  SEI Pro ![Icone](../img/icon-32.png)

## ![SEI Pro Informações na árvore](../img/icon-infoarvore.png) Informações adicionais na árvore do processo

Abaixo da árvore de documentos, o SEI Pro mostra um **painel com as principais informações do processo** — atribuição, marcador, interessados, assuntos, nível de acesso e outras — e permite **alterar várias delas ali mesmo**, sem abrir o formulário do processo.

> ![Tela Informações na árvore](../img/tela-infoarvore.gif)

### O que aparece no painel

| Informação | O que dá para fazer |
| ---------- | ------------------- |
| **Anotações** | Ver, escrever, marcar prioridade e apagar — veja [Anotação pela árvore](../pages/NOTAARVORE.md) |
| **Atribuição** | Ver a quem o processo está atribuído e trocar |
| **Marcador** | Ver, trocar ou remover o marcador e o prazo — veja [Controle de Prazos](../pages/PRAZOS.md). O painel também mostra o prazo do controle de prazo do próprio SEI (*Prazo: 20/10/2026 (10 dias)*) |
| **Acompanhamento Especial** | Ver e editar o grupo, a observação e a [reabertura programada](../pages/REABRIRPROCESSOS.md) |
| **Tipo de Procedimento** | Ver e trocar o tipo; ver a especificação e marcá-la como [urgente](../pages/URGENTE.md) |
| **Interessados** | Ver a lista e **pesquisar outros processos do mesmo interessado** |
| **Assuntos** | Ver a classificação |
| **Nível de Acesso** | Ver se é público, restrito ou sigiloso |
| **Observações** | Ver as observações das unidades |
| **Bloco Interno** | Consultar em qual bloco interno o processo está — veja [Bloco Interno](#bloco-interno) |

Cada bloco pode ser recolhido pela seta ao lado do título.

### Bloco Interno

O painel vem desligado (veja como ligar abaixo) e **só consulta o SEI quando você clica** em **Carregar do histórico**.

* A consulta lê o histórico do mais recente para o mais antigo e para quando acha um bloco interno em que o processo está. O painel mostra o **bloco mais recente**, com o número e o nome (*148 · CERTIDÕES 2026*) e a hora da consulta.
* **Ver todos** lê o histórico inteiro e lista todos os blocos em que a sua unidade tem o processo.
* O histórico do SEI escreve a mesma frase para bloco interno e **bloco de reunião**. Por isso o SEI Pro só apresenta como interno o número que ele vê na lista de blocos internos. Os outros aparecem à parte: *Também consta no bloco 22020, não confirmado como bloco interno: pode ser de reunião, concluído ou estar fora do filtro da lista.*
* **Atualizar** consulta de novo, por exemplo depois de incluir o processo em um bloco.
* O nome vem da lista de blocos internos. A lista segue o filtro que está marcado na tela de Blocos Internos. Se um bloco seu aparece como não confirmado, abra a lista com o estado dele marcado e clique em **Atualizar** no painel: o SEI Pro passa a conhecê-lo.

### Escolher o que mostrar

1. Passe o mouse sobre o número do processo e clique em **Personalizar Menu**;
2. Abra a aba **Painel**;
3. Ligue só as informações que interessam e arraste para mudar a ordem.

> ![Tela Personalizar informações na árvore](../img/tela-infoarvore1.gif)

### Como ativar

A função vem **ligada** de fábrica. Ela fica nas [Configurações do SEI Pro](../pages/DESATIVARFUNCOES.md), aba **Geral**, seção **Árvore e Visualização de Documentos**, opção **Informações adicionais na árvore do processo**.

### Bom saber

* As alterações feitas pelo painel são as mesmas do formulário do SEI e ficam registradas no andamento quando o SEI registra.
* No SEI 4.1 e no SEI 5, em que um processo pode ter vários marcadores, o painel mostra um deles, e escolher um marcador pelo painel **adiciona** esse marcador, como o botão **Adicionar** do SEI: os que já estavam no processo continuam lá. Se o marcador escolhido já estiver no processo, só o texto dele é atualizado. **Remover** tira do processo o marcador que o painel mostra, e o SEI Pro só avisa que removeu depois de conferir no SEI. Se o painel não souber qual é o marcador e o processo tiver mais de um, use **Gerenciar Marcador** do SEI.
* O painel é montado com os dados que o SEI Pro lê do processo. Se a opção [Desativar consultas adicionais](../pages/DESATIVACONSULTAS.md) estiver ligada, ele não aparece.
* Em processos sigilosos, algumas informações podem não ser carregadas.

## Próximo item

> [Anotação diretamente pela árvore do processo](../pages/NOTAARVORE.md)
