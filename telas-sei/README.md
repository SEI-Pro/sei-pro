# telas-sei

Content script TS isolado (`dist/js/init_telas_sei.js`, `document_idle`, `all_frames`) que substitui o `sei-pro-all.js` (apagado). Cede ao Módulo SEI Pro (`extensaoDeveCeder`). Ligado no SEI 3, 4 e 5. Plano 7 do item 4 (frente E).

## Recursos (`src/pagina/`)

| Arquivo | O que faz | Opção (`dataValues`) |
| --- | --- | --- |
| `menu.ts` | itens e ordem do menu | `ordenarmenu`... |
| `marcadores.ts` | cor de marcador do usuário | |
| `tabelas.ts` | ordenar e filtrar tabelas ao clicar no cabeçalho (sem `jquery.tablesorter`); evento `spro-linhas-acrescentadas` | `ordernartabela` |
| `pesquisa.ts` | Pesquisa: Baixar Lista, Copiar, Baixar Documentos (só por clique, com confirmação, 2 s entre documentos) e visualização rápida pelo link da linha | |
| `rolagem.ts` | rolagem infinita; respeita `disablequery` (consultas bloqueadas) | |
| `paginacao.ts` | "Carregar todas as páginas": só por clique | |
| `caixas.ts` | caixas de seleção com busca (sem chosen) e troca de unidade; a lista de unidades é lida no primeiro uso | |
| `novoProcesso.ts` | valores padrão ao iniciar processo (SEI 3, 4 e 5) | `newproc_*`, `newdocnivel` |

O interruptor e a paleta do `initSlimPro` ficam em `estilo-avancado/src/pagina/interruptor.ts`.

## Premissas

- Só DOM: nenhuma requisição nova ao carregar. O que é requisição (próxima página, visualização, documentos) parte de clique ou de rolagem do usuário e equivale ao que ele faria. Nenhum link do SEI é montado à mão.
- Sem `innerHTML` com dado do SEI.

## Não portado

Ícone de modo noturno da barra (`setDarkModePro`; o Estilo Avançado tem esquema claro, escuro ou do sistema).

## Pendências

- Limpar as regras `.seiSlim` mortas de `sei-slim.css`.
- A lista de unidades paginada (troca de unidade com muitas unidades).
- O plano 6 liga o Shift no Controle.
- `URIError` em `getParamsUrlPro` (`init_db.js`, legado) com URL de hash inválido.

## Testes

`npm run tipos`, `npm run verificar`, `npm run build` neste pacote.
