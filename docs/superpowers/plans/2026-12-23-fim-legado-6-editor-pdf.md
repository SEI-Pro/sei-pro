# Fim do legado, plano 6: editor e PDF

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:subagent-driven-development. Passos com `- [ ]`.

**Goal:** Google Docs/Planilhas, Filerobot, QR Code e `ferramentas-pdf` deixam de usar `sei-functions-pro.js` e o jQuery.

**Architecture:** tudo vira TS dentro de `editor/` e `ferramentas-pdf/`, reusando `sei-nucleo` e `sei-comum`. A
importação do Google trabalha num documento inerte e sanitiza antes de inserir, igual no CK4 e no CK5.

**Tech Stack:** TypeScript, esbuild (IIFE, ASCII), linkedom; jsdom nos testes de sanitização. Dependências novas do
editor: `dompurify` (3.x) e `qrcode-generator` 2.0.4 (MIT).

**Spec:** `docs/superpowers/specs/2026-12-22-fim-do-legado-design.md` (plano 6, D2). Mapa detalhado, com arquivo:linha,
algoritmo do QR e comportamento atual de cada diálogo: `/private/tmp/claude-501/s/677080168884/scratchpad/plano6-mapa.md`.

## Global Constraints

- "Use o DOM do SEI, sem requisições extras. Nunca monte link do SEI à mão." Nenhuma requisição nova ao SEI.
- "Nada de innerHTML com dado do SEI." HTML externo nunca entra na página antes de sanitizado.
- Só `build.mjs` escreve em `dist/js` gerado (ASCII). Nunca commitar `package-lock.json`.
- Não criar global homônimo de função do legado. O Módulo SEI Pro não pode quebrar.
- Apagar do legado só com `node tools/referencias-legado.mjs js/sei-functions-pro.js:<nome>` sem chamador.
- Teste que falha antes. Commit por tarefa. Sem push.
- Outra sessão trabalha na pasta principal em `editor/` (certidão/sigilo): não tocar nela; trabalhar só na worktree.

## Review Focus

1. HTML do Google (ou arquivo `.docx/.html`) com `<script>`, `on*`, `iframe`, `form`, `javascript:`: nada executa nem é gravado.
2. Importar com "Substituir" marcado e responder "Voltar", ou falhar a rede: o documento fica intacto.
3. Imagem que não converte, ou tipo não permitido em `arrImgPermitida`: a importação termina, com o aviso no lugar.
4. QR com texto acentuado, texto grande demais e modo de imagem com o ícone padrão.
5. PDF: árvore com documento cancelado, externo sem anexo, nome com vírgula ou aspas.

---

### Task 1: Carregador do Filerobot

**Files:** `editor/src/recursos/image-editor.ts`, `editor/tests/recursos/image-editor.ts`, `dist/js/sei-functions-pro.js`.

**Produces:** `garantirFilerobot(c): Promise<boolean>`: um `<script charset="utf-8">` de `c.base + "js/lib/filerobot-image-editor.min.js"`,
promessa única, `onerror`/`onload` sem o global → mensagem "Não foi possível carregar o editor de imagem.".

- [ ] Testes (carrega uma vez; charset; falha avisa), implementar, apagar `checkLoadFileRobot`, commit.

### Task 2: `ferramentas-pdf` sem o legado

**Files:** `ferramentas-pdf/ponte/sei-pro-ferramentaspdf.ts` (e o que o mapa D.2 cita), testes do pacote, `dist/js/sei-functions-pro.js`.

**Produces:** opções por `valorOpcaoLegada`/`opcaoLegadaLigada` (`sei-comum`), versão por `sessionStorage.versaoSei`,
`escapeComponent` local, `formatarTamanho(bytes)` com o mesmo texto de `infraFormatarTamanhoBytes`; documentos por
`lerDocumentosDaPagina({html})` (`sei-nucleo`) mapeado para o formato que o pacote já consome.

- [ ] Antes da troca da árvore: teste de equivalência `setDataDocs` × novo com árvores dos três SEIs (fixtures), cobrindo as
      diferenças do mapa D.4; onde divergir de um jeito que o usuário veja, preservar o comportamento antigo.
- [ ] Apagar `setDataDocs`, `escapeComponent`, `infraFormatarTamanhoBytes`, `getConfigValue` (cada um só sem chamador);
      conferir telas que hoje recebem a `infraFormatarTamanhoBytes` do legado no lugar da do SEI. Dois commits.

### Task 3: QR Code

**Files:** `editor/src/util/qr.ts`, `editor/package.json`, `editor/src/recursos/qr-code.ts`, `editor/src/nucleo/campos-dinamicos.ts`,
`dist/manifest.json`, `dist/js/init.js`, `dist/js/lib/jquery-qrcode-0.18.0.min.js` (apagar), ajustes do mapa C.5.

**Produces:** `gerarQr(doc, opcoes): HTMLImageElement | null` sem jQuery, algoritmo do mapa C.4; `qrcode.stringToBytes`
em UTF-8; imagem carregada com `crossOrigin="anonymous"`.

- [ ] Teste de sequência: canvas falso, chamadas do novo iguais às do plugin atual (rodado em jsdom) nos 5 modos, raio
      0 e .5, quiet 0 e 4, texto acentuado; grande demais → `null`.
- [ ] Trocar, tirar o plugin do pacote, do manifest e do `init.js`; `docs/bibliotecas-terceiros.md`; commit.

### Task 4: Google Docs, segurança e inserção

**Files:** `editor/src/recursos/importar-doc.ts`, criar `editor/src/util/sanitizar.ts`, testes.

**Produces:** `sanitizarImportado(html: string): string` (DOMPurify; sem `script`, `style`, `iframe`, `object`, `embed`,
`form`, `on*`, `javascript:`, `data-spro-*`, `data-seipro-dica`; mantém `class`, `style` inline, `img` com `data:`/`https:`,
`table`). É o último passo antes de inserir, no Google **e** no arquivo local.

- [ ] Um só caminho CK4/CK5: `fetch` → `DOMParser` → (tarefas 5 e 6) → links do Google → sanitizar → inserir ou
      substituir pelo adaptador, com a confirmação "Substituir"/"Voltar" e o desfazer. O diálogo só fecha no sucesso.
- [ ] "Substituir todo o documento" passa a valer no CK4 (continua marcado por padrão, como no CK5).
- [ ] O `console.log` do HTML sai. Commit.

### Task 5: Google Docs, estilos, links e planilha

**Files:** criar `editor/src/recursos/google/converter.ts`, testes.

**Produces:** `converterGoogle(doc: Document): void` com as regras do mapa A.3 (lidas das classes `.cN{…}` do `<style>`,
sem CSSOM): `em/strong/u/s/sub/sup`, `Texto_Centralizado`/`Texto_Alinhado_Esquerda`/`Tabela_Texto_Alinhado_Esquerda`,
cores de SPAN, margens de listas, `table` centralizada; planilha: todas as abas, nome de cada uma em parágrafo negrito,
sem `#top-bar`, `#footer` nem cabeçalhos de linha. A limpeza age só no conteúdo importado.

- [ ] Testes com um HTML de export do Google e um `pubhtml` (fixtures), commit.

### Task 6: Imagens e fim da cadeia antiga

**Files:** criar `editor/src/recursos/google/imagens.ts`; `dist/js/sei-functions-pro.js`; `editor/tests/verificar-sem-legado.ts`,
`modulo-sei/tests/`, `tools/{conferir-modos,check-dom-injection}.mjs`, `docs/mapa-do-legado.md`.

**Produces:** `imagensParaDataUri(doc, carregar): Promise<void>` (classe `img-base64`, desembrulha o `span`; falha ou tipo
fora de `arrImgPermitida` → "[!Erro ao converter a imagem!]" sem repetir em laço).

- [ ] Testes, implementar, apagar do legado a cadeia do mapa A.7 (só o que ficar sem chamador).
- [ ] `editor`, `ferramentas-pdf`, módulo (`npm run verificar`, `verificar-legados.ts`), `tipos`, `build`; commit.

## Verificação ao vivo

SEI 3, 5 e 6 locais, SP de treinamento e Firefox, A/B com a master: editar imagem; ferramentas de PDF (listar, unir,
enviar); QR nos 5 modos; importar Google Docs e Planilhas (documento público de teste) com e sem substituir, e um
`.docx`; console sem erro novo; contagem de requisições.
