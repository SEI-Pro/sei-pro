# Árvore/Controle — Plano 8: Barra da visualização (frente F) — Plano de implementação

> **Para agentes:** executar tarefa por tarefa, um commit por tarefa. Os títulos `### Task N` ficam em inglês de propósito:
> as ferramentas de execução do plano os exigem.

**Objetivo:** a barra de ações da visualização do documento (o `#divArvoreAcoes` do quadro `arvore_visualizar`) deixa de ser
montada pelo `init_visualizacao.js` + `sei-pro-visualizacao.js` + funções do `sei-functions-pro.js` e passa a ser montada
por um pacote TypeScript novo, `barra-documento/` (decisão 9.7). Saem os dois `init_visualizacao*.js` e o
`sei-pro-visualizacao.js`, e com eles as funções `insertIcon*`/`appendIcon*`, `setCapaProcesso` (a capa nova cede sempre) e
o que só elas usavam.

**Spec:** `docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md`: frente F (seção 6/8), decisões 9.6 e 9.7,
seções 10 e 11. Inventário: `...-inventario.md`. Plano anterior (formato): `...-p6-controle-processos.md`. Base: a branch
`feat/controle-processos` (o plano 6 ainda não entrou na master).

## Restrições globais

- **"Use o DOM do SEI, sem requisições extras."** A barra não faz nenhuma requisição ao SEI ao montar. Por clique: o hash
  baixa o anexo que o usuário já está vendo (1 GET, o mesmo link do `href`) e a certidão de sigilo cria um documento
  (4 requisições do `criarDocumento`, o que o usuário faria). Ações em lote, comparar, histórico etc. só disparam o evento
  do pacote dono.
- **Montar link do SEI à mão é proibido.** O link do anexo vem do DOM do quadro; o do editor da certidão vem da resposta do
  cadastro; "Abrir em nova aba" usa o `href` do nó da árvore.
- **Nada de `innerHTML` com dado do SEI.** Tudo por `h()`/`textContent`.
- **Um commit por tarefa; sem push; nada de `git add -A`.** Rodapé `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Worktree** `.claude/worktrees/feat+barra-visualizacao`, branch `feat/barra-visualizacao` (a partir de
  `feat/controle-processos`); `tests/` e `tools/` são links.
- Sem subagentes. Font Awesome Pro fica como está.

## Do legado ao novo

> Tabela de partida: superada pelos Rulings de execução abaixo. Não existem `dicas.ts`, `nomes.ts` nem `linha-numerada.ts`; o código está em `barra-documento/src/{pagina,hash,exportar,midia,linha,certidao}` (ver `barra-documento/README.md`).

| Legado | Destino |
|---|---|
| `insertIconBatchActions`, `insertIconBatchDocs`, `insertIconCompareDocs`, `insertIconFerramentasPdf`, `insertIconAIActions`, `insertIconEstudioFluxo`, `insertIconHistoricoProcessos` (e os `appendIcon*`, o `reagendarIconeBarraPro` e os `timersIconesBarraPro`) | `barra-documento/` (`botoes`): mesmos ids e classes; o clique dispara o evento do pacote dono (`spro-acoes-lote-abrir`, `spro-documentos-lote-abrir`, `spro-comparador-abrir`, `spro-historico-abrir`), a mensagem do agente ou abre a página da extensão |
| `getDocumentosActions`, `initDialogCompareDocs`, `initDocLoteModalSelecaoDoc`, `getHistoryProcessosPro`, `initBoxAIActions`, `abrirAgenteIAPro` | apagados quando nada mais os chama (o Controle e a árvore TS já disparam os eventos direto) |
| `insertIconIntegrity`, `getChecksumPro`, `openChecksumPro`, `sendChecksumPro`, `calculateHashPro`, `updateChecksumPro`, `compareChecksumPro`, `hashCompareDocToggle` | `barra-documento/` (`hash`): MD5 próprio e SHA-256 do `crypto.subtle`; sem CryptoJS na barra |
| `insertIconNewTab` (nova aba, baixar HTML, DOCX, Google Docs), `downloadDocumentVisualizacao`, `downloadDocxVisualizacao`, `exportarGoogleDocsVisualizacao`, `nivelAcessoDocExportacaoPro`, `carregarScriptsExportacaoDoc`, `preCarregarExportacaoDocPro`, `executarExportacaoGoogleDocsPro` e auxiliares | `barra-documento/` (`exportar`) + ponte de página em `exportar-documento/` (as bibliotecas de DOCX só rodam no mundo da página) |
| `insertIconDocCertidao`, `getDocCertidao`, `openWindowEditor`, `getUrlNewDocArvore` | `barra-documento/` (`certidao`): `criarDocumento` do núcleo |
| `initDocVideoPro`, `checkDocVideoPro`, `loadDocVideoPro`, `initDocImagemPro`, `checkDocImagemPro`, `zoomImagemPro` | `barra-documento/` (`midia`) |
| `insertTooltipOnButtons`, `appendTooltipOnButtons` | `barra-documento/` (`dicas`) |
| `getLinhaNumerada`, `initLinhaNumerada` (`init_visualizacao_html.js`) | `barra-documento/` (entrada do quadro do documento) |
| `insertIconNewDoc` (Incluir Documento na barra do SEI 3) | descontinuado (decisão 9.6) |
| `insertNewIcons`, `appendNewIcons`, `appendStyleNewIcons`, `replaceNewIcons`, `initNewIcons`, `loadStyleDesign` (estilo antigo `seiSlim`, que o Estilo Avançado apaga) | apagados |
| `setCapaProcesso` (a capa antiga; cede sempre à nova por `data-seipro-processo-capa`) | apagada |
| `setSessionProcessosPro`, `pullDadosProcessoSession` | decidido na Task 6, conforme os chamadores que restarem |
| `extractDataFormulario` (órfã que o plano 4 deixou) | já não existe no arquivo; só o `tools/faixas-sfp.mjs` (fora do git) a cita |
| `init_visualizacao.js`, `init_visualizacao_html.js`, `sei-pro-visualizacao.js` | apagados, com as entradas do manifest e do WAR |

## Estrutura de arquivos

```
barra-documento/
  package.json, tsconfig.json, build.mjs, README.md
  src/modelo/    opcoes.ts (opções legadas), nomes.ts (nome do arquivo e citação)
  src/pagina/    quadro.ts (árvore, documento selecionado, anexo), botoes.ts, despacho.ts, iniciar.ts, main.ts,
                 dicas.ts, midia.ts, linha-numerada.ts, main-html.ts, estilo.css
  src/hash/      md5.ts, resumo.ts, modal.ts
  src/exportar/  barra.ts, html.ts, ponte.ts
  src/certidao/  certidao.ts
  tests/         verificar-*.ts com fixtures reais (copiadas de visualizacao-zip/tests/fixtures e capturadas nos SEIs locais)
exportar-documento/src/ponte.ts   (escuta de página: DOCX e Google Docs por atributos do <html>)
```

### Task 1: pacote, opções, quadro e botões que só despacham

Pacote, `init_barra_documento.js` (mundo isolado, `acao=arvore_visualizar`, `all_frames`, `document_idle`, cede ao Módulo SEI
Pro), bloco no `dist/manifest.json`. Sete botões na ordem do legado (ações em lote, documentos em lote, comparar, PDF, agente,
estúdio de fluxo, histórico), com as opções e a regra `checkHostLimit` (consultas bloqueadas).

### Task 2: código de integridade (hash)

MD5 próprio (testado contra vetores conhecidos), SHA-256 por `crypto.subtle`, janela com os dois códigos e "Comparar
documento" (arquivo local).

### Task 3: nova aba, baixar HTML, DOCX e Google Docs

Botões `a.openNewTab` (mesma marcação que o Estilo Avançado já reconhece) e ponte de página em `exportar-documento/`.

### Task 4: vídeo, zoom de imagem, dicas e linha numerada

### Task 5: certidão de sigilo

### Task 6: corte do legado

Apagar os três arquivos, as funções órfãs (grafo por `tools/referencias-legado.mjs`), manifest/WAR/`init.js`,
`verificar-legados.ts`, `verificar-sem-cadeia.ts` e `tools/fora-do-escopo.json`.

### Task 7: validação ao vivo (sei5-local e sei3-local)

### Task 8: documentação

Mapa do legado, README do pacote, páginas de ajuda, spec §10.

## Rulings (decididos na escrita do plano)

- Ruling: **um pacote só (`barra-documento/`) põe todos os botões da barra, em vez de cada pacote pôr o seu** — os sete botões
  de despacho são idênticos (ícone + evento), a ordem na barra precisa ser única e cada pacote a mais custaria um bloco de
  manifest e um observador — custo se errado: a spec §6 previa um botão por pacote; mover um botão para o pacote dono é
  mecânico (a tabela `BOTOES` é a única fonte).
- Ruling: **o script roda dentro do quadro `arvore_visualizar`, sem timers** — o SEI recarrega o quadro a cada clique na
  árvore e o content script roda de novo, então não há o que reagendar (o legado mantinha uma cadeia de `setTimeout` por
  ícone) — custo se errado: o quadro de um SEI que não recarrega ficaria sem botões (não vimos em 3.1, 4.1 nem 5.0).
- Ruling: **o clique dispara o evento no `document` do topo e o agente por `postMessage`** — é o que o legado fazia; os
  pacotes donos já escutam ali — custo se errado: o pacote dono não abre (visível no teste ao vivo).
- Ruling: **"Incluir Documento" do SEI 3, o estilo `seiSlim` e a capa antiga não são portados** — decisão 9.6 e porque o
  Estilo Avançado apaga `seiSlim` e a capa nova cede sempre — custo se errado: voltar a escrever ~150 linhas.
- Ruling: **a janela do hash é um `<dialog>` do próprio quadro** (CSS base de `sei-comum`), não do topo — não depende de
  nenhum outro quadro — custo se errado: área menor que a da janela jQuery do topo.
- Ruling: **MD5 e SHA-256 sem CryptoJS** (`crypto.subtle` + MD5 próprio de ~60 linhas) — a barra deixa de depender de
  biblioteca de página — custo se errado: um erro do MD5 mostraria código errado; por isso o teste usa os vetores da RFC 1321.
- Ruling: **DOCX e Google Docs por uma ponte de página** (atributos do `<html>` + eventos), com as bibliotecas carregadas por
  `<script src>` — o `html-to-docx` (1,6 MB) só roda no mundo da página e o content script não pode chamar a página — custo se
  errado: a exportação falha com aviso; HTML e nova aba não dependem dela.
- Ruling: **certidão pelo `criarDocumento` do núcleo e o editor aberto com o link da resposta do cadastro** (capturado por um
  `fetch` embrulhado) — evita o POST feito à mão e o link montado à mão — custo se errado: o editor não abre sozinho (o
  documento é criado e aparece na árvore).

## Rulings (decididos na execução)

- Ruling: **`insertTooltipOnButtons` não foi portado** — o `dicas.ts` do Estilo Avançado já cobre os tooltips e manter o `title` na `<img>` evita o TypeError do `seiAssociarRegistroExibicaoBotoes` do SEI 5 — custo se errado: botão sem tooltip com o Estilo Avançado desligado (o `data-spro-tip` e o `title` ficam).
- Ruling: **os dados do documento mostrado vêm de `lerArvore` do núcleo, não dos ícones** — o legado lia o tipo e o nível pelo ícone e pelo `arrayLinksArvoreAll` (mundo da página, inacessível ao script isolado); a árvore tem tudo e a leitura é sem requisição — custo se errado: o nó do documento sem `src` (pasta fechada) esconde nova aba e exportar.
- Ruling: **os links da barra abrem a aba pelo clique** — o SEI 5 reescreve o `target` dos links da barra para `ifrVisualizacao` e a página abria dentro do quadro; achado ao vivo — custo se errado: nenhum, o `href` continua.
- Ruling: **a linha numerada marca o próprio `documento_visualizar` quando não há `#ifrArvoreHtml`** (SEI 5) — achado ao vivo — custo se errado: sem numeração no SEI 5.
- Ruling: **`getCitacaoDoc` fica no `sei-functions-pro.js`** — o editor TS o lê como global opcional (4 pontos); o prefixo da barra tem porte próprio em `opcoes.ts` — custo se errado: o editor perde o prefixo da citação.
- Ruling: **o nome de arquivo e da certidão seguem o legado ("Tipo nº (nº SEI)")** — custo se errado: nome diferente do que o usuário via.
- Ruling: **`pullDadosProcessoSession`/`setSessionProcessosPro` ficam** — ainda têm chamadores no `sei-functions-pro.js` fora da barra (plano 9); `extractDataFormulario` já não existe.
