# Fim do legado, plano 2: proteção de sessão, login e service worker em TypeScript

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** reescrever `protecao-sessao.js`, `init_pwd.js` e `background.js` em TS, gerados nos mesmos caminhos, sem mudar o comportamento.

**Architecture:** um pacote novo `carregadores/` com três entradas e um `build.mjs` (spec 6.1 previa três pastas; um pacote só evita repetir a configuração três vezes). O manifest não muda de caminhos; o bloco do login perde o jQuery e o jmespath.

**Tech Stack:** TypeScript, esbuild, tsx, linkedom; `@comum/pagina/moduloSei`, `@comum/opcoes/legadas`.

**Spec:** `docs/superpowers/specs/2026-12-22-fim-do-legado-design.md`

## Global Constraints

- Comportamento idêntico ao atual, inclusive textos, estilos, chaves de `localStorage`/`sessionStorage`, atributos `data-*` e ids. A fonte é o arquivo legado.
- Nenhuma requisição nova ao SEI. Sem `innerHTML`.
- `build.mjs` como o de `visualizacao-zip/`: IIFE, minificado, `charset: 'ascii'`, target `chrome116`/`firefox115`, falha com byte > 127, banner `/* GERADO por carregadores/build.mjs. NAO EDITE. Rode: npm run build */`. No fonte TS os acentos podem ser UTF-8.
- Cessão ao Módulo SEI Pro com `aguardarDecisaoModulo` (protecao-sessao, `document_start`) e `extensaoDeveCeder` (login). As cópias do módulo rodam no mundo da página, sem `chrome.storage` e sem jQuery da extensão.
- `agente-ia/tests/verificar-background.ts` passa **sem alteração**.
- `cd modulo-sei && npm run verificar` e `npm run build` passam.
- Worktree própria; um commit por tarefa; sem push.

## Review Focus

- Login em que o `MaskedPassword` monta os campos depois do script: os dois campos são esperados por até 3 s.
- Senha posta pelo navegador sem evento `change`: copiada antes do clique, do Enter e do `submit`.
- Aba de sessão anterior aberta por script: aparece "Fechar janela"; "Ver conteúdo mesmo assim" pede a segunda confirmação.
- Módulo instalado: a cópia da extensão não age; a cópia do módulo (mundo da página, sem `chrome`) age.
- `background.js` no Chrome (service worker): `importScripts("js/aviso-atribuicao-bg.js")` continua sendo chamado.

## Preparação

```bash
cd "/Users/phs/Develop/Git/Lab2Code/SEI Pro/sei-pro"
git worktree add ../sei-pro-legado-2 -b feat/fim-legado-2
cp -R tools ../sei-pro-legado-2/
for d in */node_modules; do ln -s "$PWD/$d" "../sei-pro-legado-2/$d"; done
```

---

### Task 1: pacote `carregadores/` e proteção de sessão

**Files:**
- Create: `carregadores/{package.json,tsconfig.json,biome.json,build.mjs,README.md}` (copiar de `visualizacao-zip/`; `package-lock.json` por `npm install`)
- Create: `carregadores/src/protecao-sessao/{main.ts,protecao.ts}`, `carregadores/tests/verificar.ts`
- Modify (gerado): `dist/js/protecao-sessao.js`
- Modify: `modulo-sei/tests/verificar-legados.ts` (sai `protecao-sessao.js` das listas e a seção 6, que passa para o teste do pacote)

**Interfaces:** Produces: `iniciarProtecaoSessao(doc: Document, win: Window): void`; `npm run build` e `npm run verificar` em `carregadores/`.

- [ ] **Step 1: testes que falham** (linkedom, navegador de mentira): com a opção ligada e referrer do SIP grava `seipro_sessaoInicio`; aba com `timeOrigin` anterior mostra `#seiproAvisoSessao`; opção desligada não faz nada; "ver" revela a confirmação e "mostrar" remove o aviso e põe `data-seipro-sessao-antiga`; página inicial vazia vai para o link `procedimento_controlar` uma vez a cada 15 s; com a meta do módulo e sem `SEIPRO_MODULO` cede, inclusive quando a meta só aparece depois de `document_start`.
- [ ] **Step 2:** `npm run verificar` → FALHA.
- [ ] **Step 3:** portar de `dist/js/protecao-sessao.js`; saem `sproCedeAoModulo`, `sproGetScript` e o observador próprio.
- [ ] **Step 4:** `npm run build`; testes do pacote e do módulo passam.
- [ ] **Step 5:** commit `refactor(protecao-sessao): em TypeScript, pacote carregadores/`.

### Task 2: login (autopreencher senha)

**Files:**
- Create: `carregadores/src/login/{main.ts,senha.ts}`; estender `tests/verificar.ts`
- Modify (gerado): `dist/js/init_pwd.js`; `carregadores/build.mjs`
- Modify: `dist/manifest.json` (bloco do `init_pwd.js` fica só com `["js/init_pwd.js"]`, demais campos iguais)
- Modify: `modulo-sei/tests/verificar-legados.ts` (sai `init_pwd.js`; a asserção do jmespath no bloco vira "o bloco só tem `js/init_pwd.js`")

**Interfaces:** Produces: `telaDeSenha(url: string): '' | 'login' | 'login_externo' | 'assinar' | 'assinar_externo'`; `corrigirCampoSenha(doc: Document, tela): void`.

Sem jQuery: `hide/show` por `style.display` (se o campo real continuar `display:none` por folha de estilo, usar `inline-block`); a cópia dispara `new Event('change', {bubbles: true})` no mascarado; o Enter das assinaturas chama `#btnAssinar.click()`. A opção vem de `chrome.storage.sync` (`dataValues`) com reserva em `localStorage.configBasePro`, nessa ordem; `'true'` e `true` contam como ligada.

- [ ] **Step 1: testes que falham:** as quatro URLs e uma quinta sem tela; opção em `storage.sync`, só no `localStorage`, e desligada; campos criados 500 ms depois; valor do campo real chega ao `#pwdSenha` em `input`, no clique e no `submit`; `placeholder` e `autocomplete` (`current-password`, `username`); SEI 3 (`#pwdSenha` já é password) não muda nada; cede ao módulo.
- [ ] **Step 2:** FALHA. **Step 3:** portar de `dist/js/init_pwd.js`. **Step 4:** `npm run build`; passam pacote e módulo.
- [ ] **Step 5:** commit `refactor(login): autopreencher senha em TypeScript, sem jQuery`.

### Task 3: service worker

**Files:**
- Create: `carregadores/src/fundo/main.ts` (e módulos, se passar de ~150 linhas)
- Modify (gerado): `dist/background.js`; `carregadores/build.mjs`
- Modify: comentário de `agente-ia/tests/verificar-background.ts` **não** muda (o teste roda sem alteração)

- [ ] **Step 1:** `cd agente-ia && npx tsx tests/verificar.ts` para registrar o resultado com o legado.
- [ ] **Step 2:** portar `dist/background.js` 1:1 (some só a gravação de `InstallOrUpdate`, sem leitor; a leitura de `CheckTypes` fica). Teste novo no pacote: `onInstalled` de `update` com versão nova e ID de loja abre `HISTORICO.html#avaliar=chrome&versao=X`; correção de versão (3º número) abre sem fragmento; `browser_update` não abre nada.
- [ ] **Step 3:** `npm run build`; `verificar-background.ts` e o teste novo passam.
- [ ] **Step 4:** commit `refactor(background): service worker em TypeScript`.

### Task 4: fechamento

**Files:** `docs/mapa-do-legado.md`; `tools/pacote-fontes-amo/{gerar.sh,build.sh}` (somar `carregadores` à lista de pacotes; `tools/` é ignorado, repetir no clone principal); `tools/check-dom-injection.mjs` e `tools/gerar-pacote-firefox.mjs` se citarem os arquivos.

- [ ] Ao vivo (SEI 3, 5, 6 locais e SP, master x branch): login com "autopreencher senha" ligado (preencher e entrar), tela de assinatura (abrir, sem assinar no SP), proteção de sessão ligada (login em uma aba com outra antiga aberta), clique no ícone/painel do agente e instalação limpa (abre o site uma vez). Firefox: pacote gerado e carregado.
- [ ] Commit do mapa; integrar na master (autorizado para os planos aprovados); sem push.
