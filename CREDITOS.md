# [![Home](./img/home.png)](./) |  SEI Pro ![Icone](./img/icon-32.png)

## Créditos

### Projeto original

O **SEI Pro** é criado e mantido por **Pedro Soares** e colaboradores, em
[github.com/SEI-Pro/sei-pro](https://github.com/SEI-Pro/sei-pro), sob a licença
[AGPL-3.0](./LICENSE.txt). Todo o resto da extensão, as funções, a documentação e a identidade visual, é
desse projeto.

### Contribuição do IPPLAM (Maringá/PR)

As funções abaixo foram desenvolvidas por **Bruno Albuquerque**, do **IPPLAM, Instituto de Pesquisa e
Planejamento Urbano de Maringá**, autarquia municipal vinculada ao Poder Executivo do **Município de
Maringá (PMM, Prefeitura do Município de Maringá)**. Elas foram feitas para o uso diário do SEI 5.0.5 do
município e são oferecidas ao projeto original, para serem incorporadas às versões oficiais se o
mantenedor quiser.

| Função | Manual | Código |
| ------ | ------ | ------ |
| Tabela com colunas em %: larguras, posição, temas personalizados, bordas para o "Gerar PDF", limpeza de tabela colada, bloqueio de células contra edição | [pages/TABELACOLUNAS.md](./pages/TABELACOLUNAS.md) | [tabela-colunas/](./tabela-colunas/) |
| Documento de abertura do processo, como o Termo de Abertura: oferecido com um clique ao abrir um processo novo e/ou criado por um botão que o põe em primeiro na árvore (opção do painel), enviado no PR [#206](https://github.com/SEI-Pro/sei-pro/pull/206) | [pages/TERMOABERTURA.md](./pages/TERMOABERTURA.md) | [termo-abertura/](./termo-abertura/) |
| Gerar documento com modelo limpo | [pages/MODELOLIMPO.md](./pages/MODELOLIMPO.md) | [modelo-limpo/](./modelo-limpo/) |
| Núcleo: estilos do editor lidos de `infra.estilo`, como chegam no SEI 5.0.5 | n/a | [sei-nucleo/src/dominio/editor.ts](./sei-nucleo/src/dominio/editor.ts) |
| Botões de tabela do SEI Pro num grupo próprio da barra do CK5, para não se sobreporem | n/a | grupo `spro-grupo-tabela` em [editor/src/nucleo/barra/montar.ts](./editor/src/nucleo/barra/montar.ts) (porte em TS do `inserirGrupoTabelaCK5` do antigo `sei-pro-editor.js`) |
| Menu do botão direito do editor no SEI 5 executando os itens do SEI Pro (PR #206) | n/a | [editor/src/adaptador/menu.ts](./editor/src/adaptador/menu.ts) (porte em TS do antigo `sei-pro-editor-adapter.js`) |
| Botões de ação em lote do Controle de Processos mantidos enquanto houver processo marcado (PR #206) | [pages/BARRAACOES.md](./pages/BARRAACOES.md) | `ligarBarra` em [controle-processos/src/pagina/barra.ts](./controle-processos/src/pagina/barra.ts) (porte em TS do `atualizarBotoesMarcadosPro` do antigo `sei-pro.js`) |

### Contribuição de @willmedina87

Melhorias no Quadro da Grade do Controle (colunas reordenáveis e recolhíveis, largura ajustável, último marcador, cartões com anotação e checklist), prazos nos cartões do Quadro, correção do botão "Exibir Menu do Sistema" do Estilo Avançado e tratamento de contexto de extensão invalidado, CSV completo na Grade do Controle, correções no envio de PDF ao processo, enviadas no PR [#193](https://github.com/SEI-Pro/sei-pro/pull/193) por [willmedina87](https://github.com/willmedina87).

No PR [#205](https://github.com/SEI-Pro/sei-pro/pull/205): os ícones dos botões do SEI Pro na barra do editor (hoje o padrão no SEI 5), a mini barra de formatação ao selecionar texto, os estilos mais usados no topo da lista, a exportação DOCX reescrita (tabelas e numeração do SEI), a exportação para o Google Docs, a reordenação dos cartões dentro da coluna do Quadro e a limpeza da marca d'água de minuta. Ao incorporar, o SEI Pro portou as funções do editor para os módulos TypeScript atuais, deixou a mini barra, os estilos frequentes e o Google Docs desligados de fábrica (este último bloqueado em documento sigiloso) e manteve a ordem dos cartões só neste computador.

No PR [#217](https://github.com/SEI-Pro/sei-pro/pull/217): a ferramenta **Carimbar e anotar PDF**, a **máscara LGPD** no Tarjar PDF e nas marcas de sigilo do editor, a conversão de documentos assinados do SEI em PDF no Carimbar PDF e correções na tarja. Ao incorporar, o SEI Pro refez a máscara do editor sobre a função de tarja atual, passou a gerar o PDF só pelo link do próprio documento (sem a opção no SEI 3) e tornou genéricos os textos de exemplo do carimbo.

### Contribuição de @laestacheski

Login do atribuído preservado quando o SEI Pro mostra o nome do usuário no Controle de Processos, o que acaba com usuários em duplicidade em Demandas e Projetos, enviada no PR [#219](https://github.com/SEI-Pro/sei-pro/pull/219) por [laestacheski](https://github.com/laestacheski).

### Contribuição de @aagsf1

Opção para ligar ou desligar a marca d'água automática de minuta, enviada no PR [#221](https://github.com/SEI-Pro/sei-pro/pull/221) por [aagsf1](https://github.com/aagsf1).

### Contribuição de @adrianocortezz

Correção dos nomes do menu lateral do SEI 5 cortados no meio da palavra com o Estilo Avançado ligado, com medição no SEI/RO 5.0.4, enviada no PR [#207](https://github.com/SEI-Pro/sei-pro/pull/207) por [adrianocortezz](https://github.com/adrianocortezz).

### Contribuição de @cainaogg

Tom do fundo e conjuntos de ícones no Estilo Avançado, proteção contra abas de sessões anteriores do SEI ("Hash inválido") e correções no editor do SEI 5 (texto sobre o rodapé, cursor preso no Cabeçalho somente leitura, ícones vazios na barra), no campo "Número" do documento no SEI 5.0.6, nos campos com letra branca no modo escuro e no campo de senha do "Autopreencher senha", enviadas nos PRs [#195](https://github.com/SEI-Pro/sei-pro/pull/195) a [#202](https://github.com/SEI-Pro/sei-pro/pull/202) por [cainaogg](https://github.com/cainaogg), a partir do uso no SEI 5.0.6 da Prefeitura de Porto Alegre.

Nos PRs [#208](https://github.com/SEI-Pro/sei-pro/pull/208) e [#209](https://github.com/SEI-Pro/sei-pro/pull/209): a correção da numeração de subitens e da fonte do número das listas e o colar do Word com a numeração da NBR 6024, no editor do SEI 5.

### Contribuição do SINST-INMETRO (INMETRO)

A **Base de Conhecimento em pastas** nasceu de uma dor real da unidade **Sinst**, do **INMETRO**: a
lista nativa da Base de Conhecimento, sem hierarquia, virava um amontoado de notas técnicas e
procedimentos, e achar o item certo dependia de lembrar o título exato. A função foi desenvolvida para
o uso diário da unidade e é oferecida ao projeto original, para ser incorporada às versões oficiais se
o mantenedor quiser.

Desenvolvida por **Kauã Amado** ([kwamado](https://github.com/kwamado)), da equipe do SINST-INMETRO, e enviada no
PR [#203](https://github.com/SEI-Pro/sei-pro/pull/203). Ao incorporar, o SEI Pro deixou a função desligada de fábrica
e só no Lab, passou a ler a lista da própria tela (sem baixá-la de novo), carregou o módulo só nas telas da Base de
Conhecimento e retirou os dados reais da documentação.

| Função | Manual | Código |
| ------ | ------ | ------ |
| Base de Conhecimento em pastas: árvore hierárquica por unidade, coluna "Pasta" com filtro, busca, arrastar e soltar, criar na pasta selecionada (com desfazer) e numeração opcional | [pages/BASECONHECIMENTO.md](./pages/BASECONHECIMENTO.md) | [base-conhecimento/](./base-conhecimento/) |
