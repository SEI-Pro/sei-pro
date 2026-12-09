# [![Home](../img/home.png)](../) |  SEI Pro ![Icone](../img/icon-32.png)

## ![SEI Pro Valores padronizados](../img/icon-valdefault.png) Valores padronizados ao criar processos e documentos

Se você preenche sempre os mesmos campos ao criar um documento — nível de acesso público, formato nato-digital, a data de hoje, a mesma observação —, deixe o SEI Pro fazer isso. Você define os valores uma vez, e **o formulário do SEI já abre preenchido**.

> ![Tela Valores padronizados](../img/tela-valdefault.gif)

### Onde configurar

Nas [Configurações do SEI Pro](../pages/DESATIVARFUNCOES.md), aba **Geral**, seção **Árvore e Visualização de Documentos**, ligue **Selecionar valores padronizados ao inserir um novo processo ou documento**. Logo abaixo aparecem os campos:

| Campo | O que faz |
| ----- | --------- |
| **Nome padrão do documento externo na árvore** | Texto que vai para o campo *Nome na Árvore*. No [envio de vários documentos](../pages/UPLOADDOCS.md), também é usado para escolher o **tipo** quando o nome do arquivo não indica um |
| **Observações padronizadas** | Texto do campo *Observações desta unidade* |
| **Especificações padronizadas** | Texto do campo *Descrição* (documentos) ou *Especificação* (processos) |
| **Formato do documento externo** | *Nato-digital* ou *Digitalizado nesta Unidade* (cópia autenticada administrativamente, autenticada em cartório, cópia simples ou documento original) |
| **Inserir a data de hoje no campo data do documento** | Preenche a data do documento externo |
| **Marcar nível do processo ou documento como público** | Seleciona *Público*, exceto quando o SEI já trouxe *Restrito* ou *Sigiloso* marcado (por exemplo, sugerido pelo tipo do processo): nesse caso o nível do SEI é respeitado |
| **Hipótese legal do documento** | Quando o nível não é público: escolhe *Restrito* ou *Sigiloso* com a hipótese legal indicada |
| **Ao criar novos processos, mostrar o botão Incluir minha unidade (interessado)** | Mostra, ao lado do campo de interessados, o botão **Incluir minha unidade**. Ao clicar, o SEI Pro consulta o autocompletar do próprio SEI (como se você digitasse a sigla) e inclui a unidade atual. Nada é consultado ao abrir a tela |

Clique em **Salvar** e recarregue o SEI.

> **A lista de hipóteses legais vem do seu SEI.** Por isso, a caixa *Hipótese legal do documento* pode aparecer vazia na página de configurações — ela é preenchida a partir do próprio SEI. Veja o [passo a passo para definir a hipótese legal](../pages/DESATIVARFUNCOES.md#hipotese-legal).

### Onde os valores são aplicados

| Formulário | Campos preenchidos |
| ---------- | ------------------ |
| **Incluir documento** (gerado no SEI) | Nível de acesso ou hipótese legal, nome na árvore, observações, descrição |
| **Incluir documento externo** | Formato, data de hoje, nível de acesso ou hipótese legal, nome na árvore, observações, descrição |
| **Iniciar processo** | Nível de acesso ou hipótese legal, observações, especificação; o botão *Incluir minha unidade* (valores padronizados agora valem também no SEI 4 e no SEI 5, além do SEI 3) |

### Bom saber

* Os campos continuam **editáveis**: os valores são só um ponto de partida, e você pode trocá-los antes de salvar.
* Campos em branco nas configurações não alteram nada no formulário.

## Próximo item

> [Alertar sobre documentos não assinados ao enviar um processo](../pages/DOCSNAOASSINADOS.md)
