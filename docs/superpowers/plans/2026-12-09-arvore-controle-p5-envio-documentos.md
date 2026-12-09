# Árvore/Controle — Plano 5: envio de documentos (frente C) — Plano de implementação

> **Para agentes:** executar tarefa por tarefa, um commit por tarefa. Os títulos `### Task N` ficam em inglês de propósito:
> as ferramentas de execução do plano os exigem.

**Objetivo:** enviar documentos externos ao processo sem iframe oculto e sem Dropzone, por duas portas:
(1) arrastar e soltar (ou escolher) arquivos na árvore do processo; (2) "Enviar documentos em processos", no Controle
de Processos. As duas usam uma função nova do `sei-nucleo`, `receberDocumentoExterno`, que percorre as telas do próprio
SEI (escolher tipo, documento externo, upload, cadastro) e confirma pela URL final. Sai o `dropzone.min.js`, o
`.css` dele, o motor de upload do legado e o iframe oculto do Controle para essa função.

**Spec:** `docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md`: frente C (seção 6), 6.1 (linha "envio em
vários processos"), decisões 9.3 e 9.7 (pacote `envio-documentos`), seções 10 e 11. Inventário:
`...-inventario.md`. Plano anterior (formato e estado): `2026-12-09-arvore-controle-p4-corte-carga.md`.

## Restrições globais

- **"Use o DOM do SEI, sem requisições extras."** Árvore: o link "Incluir Documento" sai do DOM da árvore já aberta (zero
  requisição para achá-lo). Controle: cada processo abre pelo `href` da própria linha (um GET de `procedimento_trabalhar`,
  o que o usuário faria ao clicar), por clique e com confirmação. Nada automático, nada ao carregar a tela.
- **"Montar link do SEI à mão é proibido."** Todo link vem do DOM (árvore, linha, formulário). O núcleo só segue links
  colhidos de telas do próprio SEI (`linkDaAcao`/`acaoNaArvore`, `href` de `documento_receber`, `action` do formulário).
  A URL de upload sai do script da própria tela de documento externo (`new infraUpload(...)`), como o SEI a publica.
- **Nada de `innerHTML` com dado do SEI.** Tudo por `h()`/`textContent`.
- **`dist/js` à mão: acento só como `\uXXXX`.** Os bundles gerados já saem em ASCII (`charset: ascii`).
- **Um commit por tarefa; sem push; nada de `git add -A`.** Rodapé `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Worktree** `.claude/worktrees/feat+envio-documentos`, branch `feat/envio-documentos`; `tests/` e `tools/` são links
  para o clone principal (ignorados): ferramenta da raiz roda com `node --preserve-symlinks --preserve-symlinks-main`.
  `tools/fora-do-escopo.json` é ignorado pelo git: a mudança é à mão no clone principal e fica anotada no relatório.
- Sem subagentes. Font Awesome Pro fica como está.

## Do legado ao novo (o que existe hoje e para onde vai)

| Legado | Destino |
|---|---|
| `sei-pro-arvore.js`: `loadUploadArvore`, `initUploadArvore`, `sendUploadArvore`, `ajaxGetUploadArvore`, `ajaxPostUploadArvore`, `submitUploadArvore`, `getInfoArvoreLastDoc`, `dropzone*`, `sortUploadArvore`, `statusUploadArvore`, `enviarUploadArvorePro`, `erroUploadArvorePro`, `avisarFalhaUploadProcessoPro`, `cancelUploadFileArvore`, `nextUploadFileArvore`, `openModalDropzone`, ouvinte `seipro-processo-menu` | apagados; vira `envio-documentos/` (árvore) |
| `sei-pro.js`: botão `iconUpload_new` e `initUploadFilesInProcess`, `setUploadFilesInProcess`, `loadIframeProcessUpload`, `iniciarUploadArvoreProcessoPro`, `getUploadFilesInProcess`, `nextUploadFilesInProcess`, `falhaUploadFilesInProcess`, `seguirUploadFilesInProcess`, `resumoUploadFilesInProcess`, `removeUploadFilesInProcess`, `cleanUploadFilesInProcess`, `cancelarUploadProcessosPro`, `sendUploadArvoreHomeStart`, `sortUploadArvore`, `onClickRemoveDragHoverHome`, `getListIdProtocolo*`, `getCheckboxProtocoloPro`, `getNumProcessoUploadPro`, `textoFalhaUploadPro` | apagados; vira `envio-documentos/` (Controle) |
| `sei-functions-pro.js`: `dropzoneCancelInfo`, `encodeUrlUploadArvore`, `escolherTipoUploadArvorePro` | apagados (sem outro chamador; conferir pelo grafo) |
| `init_arvore.js`: carga do `dropzone.min.js`; manifest/WAR: `js/lib/dropzone.min.js`, `css/dropzone.min.css` | apagados; arquivos `dist/js/lib/dropzone.min.js` e `dist/css/dropzone.min.css` saem |
| `ferramentas-pdf/src/ponte/enviarDocumento.ts` | **não muda**: roda no mundo da página, sem `@nucleo`; as regras puras são portadas para o núcleo com teste de paridade contra ele |
| `processo/` (menu da árvore, item "Enviar Documento Externo") | passa a disparar o evento do pacote novo em vez do ouvinte legado |

## O que o núcleo ganha (`sei-nucleo`)

- `Http.enviarArquivo(url, arquivo, { sinal, aoProgredir })`: POST multipart (campo `filArquivo`) por XHR (o `fetch` não
  informa progresso de envio), resposta em texto. Injetável em `criarHttp(..., { enviarArquivo })` para os testes.
- `dominio/documentoExterno.ts`: regras puras portadas de `enviarDocumento.ts` (`nomeParaUpload`, `escolherSerie`,
  `montarNomeDoDocumento`, `montarHdnAnexos`, leitura de `urlUpload`/extensões/carimbo do script da tela) e
  `receberDocumentoExterno(sei, arvore, pedido, op)`.
- `abrirArvoreDoLink(sei, linkProcesso)`: abre um processo pelo `href` da linha do Controle (GET de
  `procedimento_trabalhar`, lê o `src` de `#ifrArvore`, `abrirArvore`). Sem pesquisa rápida.

Fluxo de `receberDocumentoExterno` (equivale ao usuário, uma vez por arquivo):
1. `acaoNaArvore(arvore, "documento_escolher_tipo")` (link assinado colhido da árvore).
2. GET dele. Se a tela não oferece "Externo" e abriu filtrada, POST do próprio formulário com `hdnFiltroSerie=T`.
3. SEI 3/4: segue o `a[href*="acao=documento_receber"]`; SEI 5: POST do formulário de escolha com `hdnIdSerie=-1`.
4. `#frmDocumentoCadastro`: URL de upload, extensões e carimbo vêm do script da tela. Tipo: `escolherSerie` (nome do
   arquivo, tipo padrão `newdocname`, "Anexo", único); sem tipo, chama `pedido.escolherTipo(series)` (pergunta ao usuário)
   **antes** de o arquivo subir; `null` = cancelado, nada é enviado.
5. Upload multipart; a resposta `#`-separada vira o `hdnAnexos`.
6. `Formulario.definir(...)` (nível de acesso, formato, data da última modificação, nome na árvore ou número) e
   `enviar({ sucesso })`; sucesso = URL final com `acao_origem=documento_receber` e `id_documento`.

Prévia/gravação: `op.aplicar === false` abre as telas, resolve tipo e nome e devolve a prévia sem subir o arquivo.

## O pacote novo (`envio-documentos/`)

Content script único `js/init_envio_documentos.js` (mundo isolado, `document_idle`, todos os quadros, mesmos
`matches` do `init_processo_arvore.js`), que cede ao Módulo SEI Pro como os demais (`extensaoDeveCeder`) e age só com a
opção `uploaddocsexternos` ligada:

- **Quadro da árvore** (`#divArvore` + `acao=procedimento_visualizar`): arrastar arquivos sobre o quadro mostra a área
  "Solte aqui os arquivos para enviar" (some com Esc, clique fora ou ao sair); soltar abre a janela de envio no topo.
  Evento `seipro-envio-abrir` (do menu "Enviar Documento Externo") abre o seletor de arquivos.
- **Janela de envio** (modal no documento de topo, já que o quadro da árvore é estreito): lista de arquivos com tipo
  decidido, remover, reordenar (arrastar ou setas) e botão "Enviar documentos" quando `sortbeforeupload` está ligada;
  senão o envio começa ao soltar. Progresso por arquivo, resultado por arquivo (número SEI), pergunta de tipo
  (`select`) quando preciso. Ao fim, recarrega só o quadro da árvore (como o legado).
- **Controle** (`#tblProcessosRecebidos/Gerados/Detalhado`): botão "Enviar documentos em processos" na barra, visível só
  com processo marcado; a janela lista os processos marcados (confirmação) e os arquivos; "Enviar" percorre processo a
  processo (link da linha) e arquivo a arquivo. Falha de um processo não para a fila: o processo fica marcado e entra no
  resumo; sucesso desmarca. A escolha de tipo feita para um arquivo vale para ele nos demais processos.

## Estrutura de arquivos

```
envio-documentos/
  package.json, tsconfig.json, biome.json, build.mjs, README.md
  src/css.d.ts
  src/modelo/        opcoes.ts (configuração legada), fila.ts (ordem, rótulos, tamanho, ícone), resumo.ts
  src/envio/         executor.ts (um processo, N arquivos, sobre o núcleo), controle.ts (fila de processos)
  src/pagina/        main.ts, arvore.ts (queda de arquivos), controle.ts (botão, seleção), janela.ts (modal), estilo.css
  tests/             verificar.ts + fixtures reais (documento_receber e escolher tipo nos SEI 3, 4.1 e 5)
```

## Tarefas

### Task 1: Plan commit
Este arquivo.

### Task 2: Núcleo — `Http.enviarArquivo`
Teste primeiro (`sei-nucleo/tests/verificar-upload.ts`): XHR injetado devolve a linha do SEI; `enviarArquivo` repassa
URL absoluta, campo `filArquivo`, nome saneado e progresso; erro HTTP vira `ErroSei`. Depois a implementação em
`sessao/http.ts` e a interface. Registrar o arquivo de teste em `tests/verificar.ts`.

### Task 3: Núcleo — regras puras do documento externo + fixtures reais
Capturar do SEI 3 e do SEI 5 locais (e do SP 4.1.5, só leitura) as telas reais `documento_escolher_tipo` e
`documento_receber` (hashes zerados) em `sei-nucleo/tests/fixtures/{sei3,sei41,sei5}/`. Testes de leitura da tela
(URL de upload, extensões, carimbo, tipos), de `escolherSerie`, nome (50 caracteres, travessão, prefixo do tipo), `hdnAnexos`
e a paridade com `ferramentas-pdf/src/ponte/enviarDocumento.ts` nas funções puras comuns.

### Task 4: Núcleo — `receberDocumentoExterno` e `abrirArvoreDoLink`
Teste com `Http` falso e as fixtures das três versões: sequência de requisições (só as do formulário do SEI, nenhuma
URL montada à mão), corpo do POST (tipo, nível, formato, data, nome, `hdnAnexos` em ISO-8859-1), tipo pelo nome,
tipo padrão, tipo perguntado e cancelado, extensão recusada, formulário sem permissão, sessão caída, upload recusado,
prévia sem upload, invalidação do cache da árvore. Depois a implementação e as exportações em `index.ts`.

### Task 5: Pacote — esqueleto e modelo
`envio-documentos/` com `package.json`/`tsconfig`/`biome`/`build.mjs` (como `visualizacao-zip/`), `modelo/opcoes.ts`
(`newdocname`, `newdocformat`, `newdocnivel`, `newdocsigilo`, `sortbeforeupload` lidos de `dataValues`), `modelo/fila.ts`
(ordenação, remoção, tipo lembrado por arquivo), `modelo/resumo.ts` (textos do resultado). Testes em `tests/verificar.ts`.

### Task 6: Pacote — envio de um processo (executor)
`envio/executor.ts`: dado `Sei`, `Arvore`, a fila e os callbacks (progresso, tipo, resultado por arquivo), envia em ordem,
um de cada vez, sem parar no erro de um arquivo; devolve o resumo. `envio/controle.ts`: fila de processos (abre pelo
link da linha, executor, falha isolada). Testes com núcleo falso.

### Task 7: Pacote — janela de envio e quadro da árvore
`pagina/janela.ts` (modal no topo; lista, ordem, progresso, tipo), `pagina/arvore.ts` (queda de arquivos, seletor,
evento `seipro-envio-abrir`), `pagina/main.ts`, `estilo.css`. Testes com linkedom: queda de arquivo mostra a janela,
`sortbeforeupload` espera o botão, sem a opção começa sozinho, recarrega só com envio concluído.

### Task 8: Pacote — Controle
`pagina/controle.ts`: botão na barra (visível só com marcados), janela de confirmação com processos e arquivos, fila,
resumo, desmarcar os que deram certo. Testes com linkedom e a fixture real do Controle (`sei5/controle_gerados.html`).

### Task 9: Ligar: menu da árvore, manifest, build do módulo
`processo/` dispara `seipro-envio-abrir`; `dist/manifest.json` (content script e `web_accessible_resources` do ícone);
`npm run build` do pacote; conferir o pacote do Módulo SEI Pro (`modulo-sei`) e o gerador do Firefox.

### Task 10: Apagar o legado
Apagar o que a tabela acima lista, os arquivos `dropzone.min.js`/`dropzone.min.css`, entradas do manifest/WAR, a carga em
`init_arvore.js`, `modulo-sei/tests/verificar-legados.ts` (linha do Dropzone), `docs/bibliotecas-terceiros.md`,
`tools/fora-do-escopo.json` (à mão, no clone principal). Grafo com `tools/referencias-legado.mjs` (inclui
`data-spro-click`): nenhum chamador restante.

### Task 11: Recompilar os pacotes que embutem o núcleo
`grep -l '@nucleo' */tsconfig.json` e `npm run build` de cada um, no padrão do commit `d10ecc8d`. Só entram no commit os
bundles que mudaram de fato.

### Task 12: Validação ao vivo e documentação
Ao vivo no sei5-local, no sei3-local e, se der, no SEI SP: arrastar na árvore e pelo Controle (2 processos), conferindo
tipo, data e nível de acesso no SEI e as requisições pelo CDP. Depois: `docs/mapa-do-legado.md`, `envio-documentos/README.md`,
`processo/README.md`, spec §10 (plano 5 "Feito em 09/12/2026"), `pages/UPLOADDOCS.md` e `pages/BARRAACOES.md`.

## Prova (spec seção 11)

`npm run tipos`, `npm run verificar` e `npm run build` dos pacotes tocados; `node tools/check-dom-injection.mjs`;
`node tools/patch-manifests.mjs --check`; `modulo-sei/tests/verificar-legados.ts`; grafo sem chamadores; ao vivo com as
requisições medidas pelo CDP e console sem `[SEIPro] ... falhou` nem `ReferenceError`.
