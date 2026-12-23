# Fim do legado, plano 5: contrato do editor por `window`

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:subagent-driven-development. Passos com `- [ ]`.

**Goal:** o editor TS deixa de ler funções e variáveis de `sei-functions-pro.js`; o que ficar sem chamador sai de lá.

**Architecture:** cada símbolo ganha versão TS dentro de `editor/` (ou em `sei-comum/` quando outro pacote já tem a mesma
regra). A sentinela `restrictConfigValue` é a última a sair, quando nada mais depender do legado. Ficam para o plano 6:
`loadGoogleDocs`, `checkLoadFileRobot`, `jquery-qrcode`, contrato do `ferramentas-pdf`.

**Tech Stack:** TypeScript, esbuild (IIFE, ASCII), linkedom nos testes.

**Spec:** `docs/superpowers/specs/2026-12-22-fim-do-legado-design.md` (plano 5). Mapa detalhado, com arquivo:linha:
`/private/tmp/claude-501/s/677080168884/scratchpad/plano5-mapa.md`.

## Global Constraints

- "Use o DOM do SEI, sem requisições extras. Nunca monte link do SEI à mão."
- "Nada de innerHTML com dado do SEI." Em `dist/js`, só o gerado por `build.mjs` (ASCII); nunca editar gerado à mão.
- Editor roda no mundo da página: sem `chrome.*`. Dado do manifest entra por atributo posto pelo `init_editor.js`.
- Não criar global homônimo de função do legado (o `function` do legado sobrescreveria).
- O Módulo SEI Pro não pode quebrar (`modulo-sei`: `npm run verificar` e `npx tsx tests/verificar-legados.ts`).
- Cada apagamento no legado: antes, `node tools/referencias-legado.mjs js/sei-functions-pro.js:<nome>` sem chamador.
- Teste que falha antes, para cada comportamento portado. Commit por tarefa. Sem push.

## Review Focus

1. Documento com tag `#campo` e apóstrofo/`<` no valor: o valor entra como texto, nunca como HTML.
2. Barra montada antes de o legado carregar: nenhum botão nem inicializador falha em silêncio.
3. `configBasePro`/`optionsPro` ausentes ou com JSON inválido: editor abre com os padrões, sem exceção.
4. Processo sigiloso (marca no `<script>` ou no `sessionStorage`): dados e citação continuam bloqueados como hoje.
5. Estilo Avançado claro e escuro: ícones, cor de destaque e classes no editor e em cada quadro de seção iguais aos de antes.

---

### Task 1: Limpeza e utilitários puros

**Files:** `editor/src/recursos/{processo-publico,link-sei-lote,sigilo,dados-processo,citacao,escrita-interativa}.ts`,
`editor/src/nucleo/{boot,campos-dinamicos,automaticos}.ts`, `editor/src/recursos/auto-cleanup.ts`, `editor/src/util/`,
`editor/src/pagina/main.ts`; `dist/js/sei-functions-pro.js`; testes correspondentes.

**Produces:** em `editor/src/util/html.ts`, `escaparHtml(v: string): string` escapa `& < > " '` (única versão);
`util/texto.ts`: `semAcentos(s)`, `hashTags(texto): string[]` (mesma regex do `getHashTagsPro`); sigla da unidade por
`siglaDaJanela(doc)` (`dados/origem.ts`).

- [ ] Tirar do editor sem substituto: `delayCrash`, ramo `dadosSessionProcessoPro`, fallback `randomNumber`, `rgbToHex`, `checkLoadJqueryUI`, `window.SeiProUi`.
- [ ] Portar `textoParaHtmlPro` (nunca inserir o valor cru, ver `dados-processo.ts:344`), `removeAcentos`, `getHashTagsPro`, `siglaUnidadeAtual`; testes rodam sem esses globais.
- [ ] Apagar do legado o que ficar sem chamador (`delayCrash`, `randomNumber`, `textoParaHtmlPro`, `removeAcentos`, `getHashTagsPro`, `siglaUnidadeAtual`, `lerHtmlPro`, `atributoPro`).
- [ ] `cd editor && npm run tipos && npm run verificar`; commit.

### Task 2: Opções

**Files:** `editor/src/opcoes.ts`; recursos e núcleo que chamam `getConfigValue`, `getCitacaoDoc`, `getOptionsPro`,
`isNewSEI`, `checkHostLimit`, `restrictConfigValue`; `editor/src/ponte/init.ts`; `sei-comum/src/opcoes/`;
`barra-documento/src/modelo/opcoes.ts` (se `prefixoCitacao` mudar para `sei-comum`).

**Produces:** `valorOpcao(c, nome): unknown` (falsy quando ausente, como o legado); `prefixoCitacao` único em `sei-comum`;
`lerOpcaoPro` em `sei-comum` (só leitura, sem a migração da chave solta); `isNewSEI` = menu lateral no DOM ∨
`optionsPro.isNewSEI`; atributos `data-nome` (short_name) e `data-paginas` (homepage_url) no `<script>`/`<html>` postos pelo
`init_editor.js` e lidos no lugar de `NAMESPACE_SPRO` e `URLPAGES_SPRO`; `limiteDoHost(c): boolean` com a regra exata de
`checkHostLimit` (opção `disablequery`, short_name "SEI Pro", hosts `.sp.gov.br`, `.antt.gov.br`).

- [ ] `restrictConfigValue(n)` nos recursos vira `c.checkOpcao(n)` (ANTAQ/ANTT saíram, D4). A sentinela fica.
- [ ] Testes: citação nas 4 variantes; `limiteDoHost` com "SEI Pro" e "SEI Pro Lab"; JSON inválido no storage.
- [ ] No módulo, conferir que o shim entrega `short_name` e `homepage_url`.
- [ ] Apagar `getCitacaoDoc`, `checkHostLimit`, `CONFIG_HOSTS_PRO` (se sem chamador); commit.

### Task 3: Sigiloso, salvar, alerta e modalLink

**Files:** `editor/src/recursos/{citacao,dados-processo,context-menu,ditado,image-background,importar-doc,minuta-watermark}.ts`,
`editor/src/nucleo/{automaticos,boot}.ts`, `editor/src/adaptador/ck4.ts`, `editor/src/ui/avisar.ts`.

**Produces:** `processoSigiloso(html: Document|string): boolean` (mesma regra de `checkProcessoSigiloso`: `<script>` com
`usuario_validar_acesso` ignorando credencial_listar, ou `sessionStorage.processo_sigiloso_<id_procedimento>`);
`reabilitarSalvar(c)` no adaptador CK4 (CK5: nada); `avisarEditor`/`abrirDialogo` no lugar de `alertaBoxPro`;
`recarregarModalLink(doc)`.

- [ ] Portar com testes (sigiloso pelas duas vias; salvar reativado no CK4). As cópias no legado ficam (têm outro chamador).
- [ ] Commit.

### Task 4: Fonte de ícones e Estilo Avançado

**Files:** criar `editor/src/nucleo/fonte-icones.ts`; `nucleo/boot.ts`, `nucleo/ck4/instancias.ts`, `recursos/style-editor.ts`.

**Produces:** `inserirFonteIcones(c, doc: Document): void`, idempotente, DOM puro: mesmo `<link>`/`@font-face` por `c.base`,
e, com `seiSlim_editor`, as mesmas classes (`seiSlim seiSlim_parent seiSlim_view`, `dark-mode`) e variáveis
`--spro-accent*` de `setAccentToolbarEditorPro`.

- [ ] Ler `insertFontIcon` e a cadeia inteira antes; teste compara o `<head>`, as classes e as variáveis com o esperado.
- [ ] `ck4/instancias.ts` deixa de usar jQuery. `processo/` já tem `decoracao/fonteIcones.ts`: compartilhar se a regra for a mesma.
- [ ] Apagar `insertFontIcon`, `initUrlExtension`, `setAccentToolbarEditorPro`, `estiloPro`, `documentoDePro`, `hexToRgb`, `addAlpha`, `getBrightnessColor` (cada um só se sem chamador); commit.

### Task 5: Dicas sem despachante e fim da sentinela

**Files:** `editor/src/nucleo/barra/montar.ts`, `nucleo/{automaticos,boot}.ts`, `recursos/review.ts`, criar `editor/src/ui/dica.ts`.

**Produces:** `ligarDicas(doc)` para `[data-seipro-dica]` (usa `infraTooltipMostrar`/`infraTooltipOcultar` do SEI);
barra CK4 e cartão de revisão passam a usar `data-seipro-dica`.

- [ ] Antes: confirmar que nada no editor grava `data-spro-*` em conteúdo de documento. Se gravar, parar e relatar.
- [ ] Apagar `garantirDespachante`, `getHtmlReviewDisplayPro` e os `data-spro-click` mortos.
- [ ] Remover `legadoCarregado` e a espera; `restrictConfigValue` sai do legado. `barra-documento` continua com o despachante do legado (não mexer).
- [ ] Teste novo: nenhum fonte de `editor/src` lê nome declarado no legado (exceções: `loadGoogleDocs`, `checkLoadFileRobot`).
- [ ] Teste: barra montada sem o legado presente, com todos os botões.
- [ ] `cd editor && npm run tipos && npm run verificar && npm run build`; módulo (`npm run verificar`, `verificar-legados.ts`); atualizar `docs/mapa-do-legado.md`; commit.

## Verificação ao vivo

SEI 3, 5 e 6 locais, SEI SP de treinamento (só leitura fora de documento de teste) e Firefox: barra completa, dica,
citação, dados do processo/campos dinâmicos, bloqueio em sigiloso, salvar, documento automático, Estilo Avançado claro e
escuro, console sem erro novo e mesma contagem de requisições (A/B contra a master).
