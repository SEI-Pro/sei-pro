# [![Home](../img/home.png)](../) |  SEI Pro ![Icone](../img/icon-32.png)

## ![SEI Pro Duplicar Documento](../img/icon-duplicardoc.png) Duplicar documentos com 1 clique

Precisa de um documento igual a outro que já está no processo — um novo ofício no mesmo modelo, um despacho parecido? Em vez de criar do zero e copiar o texto, **clique em Duplicar**: o SEI Pro cria um novo documento do mesmo tipo, com o **mesmo texto** e as **mesmas informações** do original, e já abre o editor.

> ![Tela Duplicar Documento](../img/tela-duplicardoc.gif)

### Como usar

1. Na árvore do processo, localize o documento que servirá de base;
2. Clique no ícone **Duplicar documento** ao lado dele (ou use a opção no [menu rápido do documento](../pages/MENURAPIDO.md));
3. Aguarde a mensagem *Duplicando...*;
4. O editor abre com a cópia. Faça as alterações e salve.

### O que é copiado

| Informação | Copiada? |
| ---------- | -------- |
| Texto do documento | Sim — o original é usado como "documento modelo" |
| Tipo de documento | Sim |
| Descrição | Sim |
| Interessados | Sim |
| Classificação por assuntos | Sim |
| Observações desta unidade | Sim |
| Nível de acesso | Sim |
| Assinaturas | **Não** — a cópia nasce sem assinatura |

### Como ativar

O ícone de duplicar faz parte dos [ícones rápidos na árvore](../pages/MENURAPIDO.md), que vêm ligados de fábrica pela opção **Menu rápido na árvore de documentos**.

### Bom saber

* Só é possível duplicar **documentos gerados no SEI** (os que abrem no editor). Documentos externos, como PDFs anexados, não podem ser duplicados.
* A cópia é criada **no mesmo processo** e registrada no andamento como um documento novo.
* Para abrir o editor numa aba nova, o navegador pode pedir permissão para **janelas pop-up** — autorize para o endereço do SEI.

### Copiar para outro processo

Quer a cópia em **outro** processo? Use a opção **Copiar para...** do [menu rápido do documento](../pages/MENURAPIDO.md) (ela já vem no menu padrão; se você a tirou, recoloque-a em **Personalizar menu**):

1. Na janela **Copiar documento para outro processo**, digite o número do processo de destino em **Processo de destino** e clique em **Copiar**;
2. Aguarde a mensagem *Copiando...*. Durante a cópia, a janela não fecha;
3. Ao terminar, aparece *Documento copiado para o processo X (nº SEI Y)* e o botão **Abrir processo de destino**.

O que é copiado é o mesmo da tabela acima (texto, tipo, descrição, interessados, assuntos, observações e nível de acesso; a cópia nasce sem assinatura). A diferença é que **o editor não é aberto** e **nenhuma aba abre sozinha**: a cópia fica criada no processo de destino, e você só abre o destino se clicar no botão.

O SEI Pro avisa e não cria nada quando:

* o destino é o mesmo processo (use **Duplicar documento**);
* o processo de destino não existe ou você não tem acesso a ele;
* o processo de destino é sigiloso;
* o tipo do documento não está disponível para a sua unidade no destino.

Funciona no SEI 3, no SEI 4.1 e no SEI 5.

## Próximo item

> [Enviar múltiplos documentos externos](../pages/UPLOADDOCS.md)
