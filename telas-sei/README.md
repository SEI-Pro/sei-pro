# telas-sei

Content script TS isolado (`dist/js/init_telas_sei.js`, `document_idle`, `all_frames`) que substitui o `sei-pro-all.js` (apagado). Cede ao Módulo SEI Pro (`extensaoDeveCeder`). Ligado no SEI 3, 4 e 5. Plano 7 do item 4 (frente E).

## Recursos (`src/pagina/`)

| Arquivo | O que faz | Opção (`dataValues`) |
| --- | --- | --- |
| `menu.ts` | itens e ordem do menu (histórico, PDF, lote) | `ordenarmenu`, `historicoproc`, `ferramentaspdf`, `proclote` |
| `marcadores.ts` | cor de marcador do usuário | `coresmarcadores` |
| `tabelas.ts` | ordenar e filtrar tabelas ao clicar no cabeçalho (sem `jquery.tablesorter`); evento `spro-linhas-acrescentadas` | `ordernartabela` |
| `shift.ts` | seleção em faixa com Shift nas caixas | `ordernartabela` |
| `pesquisa.ts` | Pesquisa: Baixar Lista, Copiar, Baixar Documentos (só por clique, com confirmação, 2 s entre documentos) e visualização rápida pelo link da linha | sempre |
| `rolagem.ts` | rolagem infinita; parada com `disablequery` | `rolageminfinita`, `disablequery` |
| `paginacao.ts` | botão "Carregar todas as páginas" nas listas e no histórico do processo, só por clique | `removepaginacao` |
| `caixas.ts` | caixas de seleção com busca (sem chosen) e troca de unidade; a lista de unidades é lida no primeiro uso | `substituiselecao`, `trocaunidade` |
| `novoProcesso.ts` | valores padrão ao iniciar processo (SEI 3, 4 e 5); botão "Incluir minha unidade" por clique; só aplica "Público" se o SEI não trouxe Restrito ou Sigiloso | `newdocdefault`, `newdocnivel`, `newdocobs`, `newdocespec`, `newdocsigilo`, `newproc_selfunidade` |
| `novoDocumento.ts` | valores padrão do documento novo (interno e externo); não sobrescreve campo preenchido; "Público" só com `newdocnivel` gravada e sem Restrito/Sigiloso marcado; tira o limite do número do modelo | `newdocdefault`, `newdocnivel`, `newdocname`, `newdocobs`, `newdocespec`, `newdocsigilo`, `newdocformat`, `newdoctoday` |

O interruptor e a paleta do `initSlimPro` ficam em `estilo-avancado/src/pagina/interruptor.ts`, e a barra de comandos fixa (`initToolbarOnTop`) em `estilo-avancado/src/pagina/barraFixa.ts` (CSS `position: sticky`).

## Premissas

- Só DOM: nenhuma requisição nova ao carregar. O que é requisição (próxima página, visualização, documentos) parte de clique ou de rolagem do usuário e equivale ao que ele faria. Nenhum link do SEI é montado à mão.
- Sem `innerHTML` com dado do SEI.

## Não portado ou descontinuado (decisão 9.6)

- Ícone de modo noturno da barra (`setDarkModePro`): o Estilo Avançado tem esquema claro, escuro ou do sistema.
- `checkPageParent`, `initQRCodeLib` e `initCheckLoadJqueryUI`: sem uso depois do corte do legado (o `init_all.js` mantém a guarda de `jQuery.ui`).
- `setOnClickExcluirProcBloco`: invalidava o cache `historico_completo` ao excluir processo de bloco; o cache é validado por hash e total, então nada se perde.
- Carga automática das páginas e da rolagem fora da Pesquisa: viraram o botão por clique (decisão 9.2).
- Interessado "minha unidade" automático: virou o botão "Incluir minha unidade".
- `consultasBloqueadas` ignora o namespace (o legado só aplicava a regra dos hosts no "SEI Pro"); sem impacto hoje.

## Pendências

- Limpar as regras `.seiSlim` mortas de `sei-slim.css`.
- A lista de unidades paginada (troca de unidade com muitas unidades).
- O Shift também funciona no Controle de Processos (plano 6, 09/12/2026). A carga de todas as páginas do Controle ao abrir saiu com o legado: o Controle não está em `FORMULARIOS_DE_LISTA` e a grade (`grade-controle/`) carrega as páginas por clique.

## Testes

`npm run tipos`, `npm run verificar`, `npm run build` neste pacote.
