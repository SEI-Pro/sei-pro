# Fim do legado, plano 7: o corte

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** apagar os últimos `.js` escritos à mão (`sei-functions-pro.js`, `init.js`, `init_all.js`, `sei-pro.js`) e o jQuery que a extensão carrega, sem mudar o que o usuário vê.

**Architecture:** pacote novo `ponte-config/` (esbuild IIFE, como `carregadores/`) gera os poucos efeitos ainda vivos: um content script base, um content script que injeta as ferramentas de PDF e um script de página. Os dois avisos que ainda chamam `alertaBoxPro` passam ao diálogo de `@comum`. Depois o manifest perde as bibliotecas e os arquivos são apagados.

**Tech Stack:** TypeScript, esbuild, tsx + linkedom/jsdom (testes), `sei-comum`.

**Spec:** `docs/superpowers/specs/2026-12-22-fim-do-legado-design.md` (6.1 plano 7, 6.2, 6.3, 7). Mapa de chamadores: `/private/tmp/claude-501/s/677080168884/scratchpad/plano7-mapa.md` (leia antes; tem arquivo:linha de tudo).

## Global Constraints

- Usar o DOM do SEI; nenhuma requisição nova ao SEI; nunca montar link do SEI à mão.
- Nada de `innerHTML` com dado do SEI. Bundles em ASCII; nunca editar bundle gerado; não commitar `package-lock.json`.
- Antimeta: não recriar um "legado.ts" com os mesmos globais em `window`.
- Não apagar dado guardado pelo usuário (opções, perfis, chaves no `storage` da extensão).
- O Módulo SEI Pro não pode quebrar: a cópia da extensão cede (`extensaoDeveCeder`), e `cd modulo-sei && npx tsx tests/verificar-legados.ts` passa.
- `tools/` é ignorado pelo git: edite a cópia da worktree e liste no relatório os arquivos tocados.
- Trabalhar só na worktree; sem push.

## Review Focus

1. Aba aberta direto num processo (link colado, sem passar pelo Controle) no SEI 4/5/6: `versaoSei`, `isNewSEI` e as classes `newSEI`/`isSEI_5` existem antes de quem as lê.
2. SEI 3 sem o jQuery injetado: menu, árvore, modais e telas nossas funcionam e o console não ganha erro.
3. SEI 3/4: os botões do modelo limpo continuam ocultos (versão nula não pode virar "é o 5").
4. Editor (CK4 e CK5): as ferramentas de PDF não são injetadas; `configBasePro` e `isNewSEI` continuam disponíveis.
5. `dataValues` vazio, inválido ou ausente no `storage.sync`: sem exceção, e o cache antigo não mantém chave nem credencial.

---

### Task 1: os dois últimos usos de `alertaBoxPro`

**Files:** Modify `telas-sei/src/pagina/menu.ts` (~222), `tabela-colunas/src/main.ts` (~60); testes dos dois pacotes.

**Interfaces:** Consumes o diálogo/toast de `sei-comum` (`@comum/ui/...`, o mesmo que o editor passou a usar no plano 5).

- [ ] Teste que falha: sem `window.alertaBoxPro`, o aviso de cada pacote aparece no diálogo/toast nosso, com o texto como texto (não HTML), e `window.alert` não é chamado.
- [ ] Trocar as chamadas; rebuild; `npm run verificar` nos dois pacotes; commit.

### Task 2: pacote `ponte-config/`

**Files:**
- Create: `ponte-config/{package.json,build.mjs,tsconfig.json,biome.json,tests/verificar.ts}` no molde de `carregadores/`
- Create: `ponte-config/src/base/`, `src/ferramentas/`, `src/pagina/`
- Saídas: `dist/js/ponte-config.js`, `dist/js/ponte-config-ferramentas.js`, `dist/js/ponte-config-pagina.js`

**Interfaces (Produces):**

`ponte-config.js` (content script; cede com `extensaoDeveCeder`; idempotente por documento). Origem entre parênteses, no mapa:
- grava `sessionStorage.versaoSei` a partir do `title` do logo, quando ausente (mesmo valor de hoje: `title.match(/[0-9.]/g).join('')`);
- grava a opção `isNewSEI` quando há `#divInfraSidebarMenu ul#infraMenu` (mesmo armazenamento e formato que `editor/src/opcoes.ts` lê);
- no topo, `body.newSEI` e `body.isSEI_5` (versão >= 5, comparada por partes numéricas);
- `configBasePro` no `localStorage` (só `configGeral` e bases `atividades`), ouvinte de `storage.onChanged` (área `sync`), `configBasePro_atividades` (perfil selecionado; remoção quando não há perfil ou a URL tem `acao_pro`), e apaga `configBasePro_openai`/`gemini`;
- fontes de ícones no topo e no documento da visualização a cada `load` (inclusive o iframe interno do SEI 4.1+). Se `@comum/icones/fonte` cobre o caso, use-o;
- injeta `js/ponte-config-pagina.js` uma vez (`<script src=chrome.runtime.getURL(...)>`), nunca repetindo sob o módulo.

`ponte-config-ferramentas.js`: injeta `js/sei-pro-ferramentaspdf.js` se `window.loadFerramentasPdfPro` não existe e a página não é editor (`.infra-editor__editor-completo`, `#frmEditor`, `#divEditores`, ou `<script charset="utf-8">` com `INFRA_EDITOR_CONFIG`).

`ponte-config-pagina.js` (mundo da página; guarda contra segunda execução):
- o silenciador de `unload` do jQuery do SEI (sfp `silenciarUnloadDoJqueryPro`, mesmo regex de handler e mesmo `MutationObserver`);
- o socorro da janela de senha do processo sigiloso (sfp `isModalAcessoAbertoPro`, `initModalNewSEISigiloso`, `checkProcessoSigiloso`), mantendo as três guardas: só SEI novo, depois do `load`, só se nenhum modal abriu; usa o `inicializar`, `$.modalLink` e `resizable` do SEI e não lança sem eles;
- fora do editor, recarregar o script `modalLink` do próprio SEI (o `src` que já está no `head`), como `sei-pro.js` faz hoje.

- [ ] Testes que falham para cada item acima, mais os casos do Review Focus 1, 3, 4 e 5. Migrar para cá os casos de `modulo-sei/tests/verificar-legados.ts` sobre chaves de IA e Atividades.
- [ ] Implementar; `npm run verificar && npm run build`; commit.

### Task 3: o corte

**Files:**
- Modify: `dist/manifest.json`, `modulo-sei/{build.mjs,src,tests,package.json}`, `tools/{gerar-pacote-firefox.mjs,patch-manifests.mjs,fora-do-escopo.json,check-dom-injection.mjs,...}`
- Delete: `dist/js/{sei-functions-pro,init,init_all,sei-pro}.js`; `dist/js/lib/{jquery-3.7.1.min,jquery-ui.min,jquery-preservar-plugins-pro,jmespath.min,moment.min,purify.min}.js`; `dist/css/jquery-ui.css` e `dist/css/images/ui-icons_*`; `modulo-sei/tests/{verificar-sfp,verificar-preservar-jquery}.ts`; scripts obsoletos de `tools/` (`diff-sanitize`, `faixas-sfp`, `checar-dependencia-bloco`)

Antes de apagar cada arquivo: `grep` pelo nome em todo o repositório (fora `node_modules`, `release`, `docs`) e tratar cada acerto. Confira também `tools/referencias-legado.mjs` para os nomes de função apagados.

Manifest: o bloco 1 perde todo o JS antigo e ganha `ponte-config.js`; o 4 ganha `ponte-config-ferramentas.js` (mantém o relé); o 5 fica com os dois; o 11 com `ponte-config.js`. Confira `run_at`, `all_frames` e `matches` de cada bloco para a cobertura ser a de hoje. `web_accessible_resources`: entram `ponte-config-pagina.js` e `sei-pro-ferramentaspdf.js`; saem os apagados. `jquery-ui.css` sai dos blocos.

- [ ] Teste que falha em `modulo-sei/tests/verificar-pacote.ts`: o pacote contém `ponte-config*.js` e nenhum dos arquivos apagados.
- [ ] Apagar, ajustar manifest, módulo (`instalar.ts:210` usa o nome `sei-pro.js` só para derivar a URL: trocar) e `tools/`.
- [ ] Rodar: `npm run verificar` em `editor processo telas-sei tabela-colunas carregadores ferramentas-pdf sei-nucleo barra-documento favoritos projetos ponte-config` e nos demais que tiverem o script; todos os testes de `modulo-sei`; gerar o pacote do módulo; `node tools/gerar-pacote-firefox.mjs` termina sem erro. Atualizar `dist/js` gerados.
- [ ] Commit.

## Verificação ao vivo (depois da revisão)

SEI 3, 5 e 6 locais e SEI SP de treinamento, comparando com a base: requisições ao SEI, console, ícones em cada tela, classes do `body`, versão gravada, modelo limpo, PDF, editor abrindo, modais do SEI (inclusive os que abrem de link inserido por nós), menu do SEI 3, janela de senha de processo sigiloso (4.x se houver como), Módulo e Firefox.
