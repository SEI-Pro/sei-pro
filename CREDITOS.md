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
| Documento de abertura do processo, como o Termo de Abertura: criado automaticamente em todo processo novo e/ou por um botão que o põe em primeiro na árvore (opção do painel) | [pages/TERMOABERTURA.md](./pages/TERMOABERTURA.md) | [termo-abertura/](./termo-abertura/) |
| Gerar documento com modelo limpo | [pages/MODELOLIMPO.md](./pages/MODELOLIMPO.md) | [modelo-limpo/](./modelo-limpo/) |
| Núcleo: estilos do editor lidos de `infra.estilo`, como chegam no SEI 5.0.5 | n/a | [sei-nucleo/src/dominio/editor.ts](./sei-nucleo/src/dominio/editor.ts) |
| Botões de tabela do SEI Pro num grupo próprio da barra do CK5, para não se sobreporem | n/a | `inserirGrupoTabelaCK5` em [dist/js/sei-pro-editor.js](./dist/js/sei-pro-editor.js) |

### Contribuição de @willmedina87

Melhorias no Quadro da Grade do Controle (colunas reordenáveis e recolhíveis, largura ajustável, último marcador, cartões com anotação e checklist), prazos nos cartões do Quadro, correção do botão "Exibir Menu do Sistema" do Estilo Avançado e tratamento de contexto de extensão invalidado, CSV completo na Grade do Controle, correções no envio de PDF ao processo, enviadas no PR [#193](https://github.com/SEI-Pro/sei-pro/pull/193) por [willmedina87](https://github.com/willmedina87).

### Contribuição de @cainaogg

Tom do fundo e conjuntos de ícones no Estilo Avançado, proteção contra abas de sessões anteriores do SEI ("Hash inválido") e correções no editor do SEI 5 (texto sobre o rodapé, cursor preso no Cabeçalho somente leitura, ícones vazios na barra), no campo "Número" do documento no SEI 5.0.6, nos campos com letra branca no modo escuro e no campo de senha do "Autopreencher senha", enviadas nos PRs [#195](https://github.com/SEI-Pro/sei-pro/pull/195) a [#202](https://github.com/SEI-Pro/sei-pro/pull/202) por [cainaogg](https://github.com/cainaogg), a partir do uso no SEI 5.0.6 da Prefeitura de Porto Alegre.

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
