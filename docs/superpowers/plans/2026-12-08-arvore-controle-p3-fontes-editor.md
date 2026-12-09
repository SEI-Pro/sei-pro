# Árvore/Controle — Plano 3: fontes de dados do editor — Plano de implementação

> **Para agentes:** SUB-SKILL OBRIGATÓRIA: superpowers:subagent-driven-development (recomendada) ou
> superpowers:executing-plans, tarefa por tarefa. Passos em caixas (`- [ ]`) para acompanhar.
>
> Os títulos `### Task N` ficam em inglês de propósito: as ferramentas de execução do plano os exigem.

**Objetivo:** o editor de documentos para de carregar o processo de novo no iframe oculto. Hoje o boot TS do editor
chama `getDadosIframeProcessoPro(id, 'editor')`, o que custa 7 a 9 cargas a cada abertura. No lugar:
- os dados vêm do cache que o `processo/` já grava;
- vêm também da árvore da janela que abriu o editor (`window.opener`);
- a lista de usuários vem do `localStorage`.

O resultado é entregue no formato antigo (`window.dadosProcessoPro`), e os recursos do editor seguem lendo como hoje. O
plano fecha também as outras fontes da frente G que o corte da carga (plano 4) exige:
- a lista de usuários atribuíveis;
- a data de recebimento, gravada pelo `processo/`;
- os escritores do editor: Personalizados → Observações, e as unidades do `@` da escrita interativa.

**Arquitetura:**

| Peça | Mundo | O que faz |
|---|---|---|
| `processo/` | quadro da árvore | Grava no cache do processo também o `protocolo` e a `unidade`. Renova `optionsPro.arrayListUsersSEI` quando lê os usuários da atribuição. Grava `configDataRecebimentoPro` quando guarda o histórico completo. |
| `init_editor.js` | isolado, tem `chrome.storage` | Lê a chave `processo/<host>\|<login>/<id_procedimento>` e a árvore viva da janela de origem. Monta o objeto antigo e o entrega por `postMessage` quando a página pede, e de novo a cada `onChanged` da chave. |
| `pagina.js` | da página | Pede os dados ao carregar. Grava `window.dadosProcessoPro` e acerta o título. Na primeira entrega, roda a minuta automática. |

As escritas do editor (gravar Personalizados, buscar unidades do `@`, "Carregar todos") rodam no mundo da página, por
clique, com os links assinados lidos da árvore de origem naquela hora.

**Stack:** TypeScript (esbuild, `charset: "ascii"`). Testes:
- `editor/tests/verificar.ts` (linkedom/jsdom, `checar`, `igual`);
- `processo/tests/verificar.ts`;
- `sei-nucleo/tests/verificar.ts`, com http falso e as fixtures reais de `sei-nucleo/tests/fixtures/sei41/` e `sei5/`.

**Spec:** `docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md`. Interessam a seção 8.G (itens 1 a 7), a 8.1
(usuários e data de recebimento), as decisões 9.4 e 9.5 e a linha 3 da seção 10. Inventário: `...-inventario.md`, anexo D,
seções 1.3, 2 e 3 (campo a campo, de onde vem cada dado).

## Restrições globais

- **"Use o DOM do SEI, sem requisições extras."** Abrir o editor faz **zero** requisição ao SEI. Por clique, cada ação tem
  um teto:
  - gravar Personalizados: 1 GET + 1 POST (`alterarProcesso`), o mesmo que o legado fazia no iframe;
  - unidades do `@`: 1 GET de `procedimento_enviar` na primeira vez, depois 1 POST por consulta. O legado fazia mais 2 GET,
    montados à mão;
  - "Carregar todos": nenhuma da extensão. O `processo/` abre as pastas pelo clique do próprio SEI, um
    `procedimento_paginar` por pasta fechada, igual ao usuário abrindo cada uma.
- **"Montar link do SEI à mão é proibido (o infra_hash derruba a sessão)."** Todo link vem da árvore de origem lida na
  hora. Nenhum link assinado vai para cache, `postMessage` ou `localStorage`.
- **"O substituto não pode fazer outra requisição ao SEI no lugar dele."** Sem GET escondido para preencher o que falta.
  Sem a árvore de origem não há lista de documentos, e o diálogo avisa.
- **"Nada de innerHTML com dado do SEI."** Montar só por `h()`/DOM.
- **Cache por `host|login`.** Sem login, sem cache. Nunca procurar por prefixo de host: misturaria usuários do mesmo
  navegador.
- **Processo sigiloso:** nada é entregue, como na cadeia legada (`checkProcessoSigiloso`).
- **Cessão ao Módulo SEI Pro:**
  - código novo do editor só roda depois de `extensaoDeveCeder` (`editor/src/ponte/init.ts`);
  - código novo do `processo/` fica sob `iniciarQuadro` (`processo/src/pagina/main.ts`);
  - `modulo-sei/tests/verificar-legados.ts` continua passando.
- **"Em dist/js escrito à mão, acento só como \uXXXX."** Conferir com `node tools/escape-nonascii.mjs --check <arquivo>`
  só nas linhas tocadas. Os bundles TS têm o portão de bytes no `build.mjs`.
- **"Nunca git add -A."** Adicionar pelo nome. Os bundles gerados (`dist/js/init_editor.js`, `dist/js/editor/pagina.js`,
  `dist/js/init_processo_arvore.js`) entram com a fonte.
- **"Português do Brasil"** em comentários, textos de tela, commits e documentos.
- **Um commit por tarefa; sem push.** Rodapé `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Worktree e links:**
  - worktree `.claude/worktrees/feat+editor-fontes-dados`, branch `feat/editor-fontes-dados`;
  - nela, `tests/`, `tools/` e `node_modules` são links para o clone principal;
  - por isso, ferramenta da raiz roda com `node --preserve-symlinks --preserve-symlinks-main`.

## Review Focus

Entradas que nenhum teste de tarefa cobre de saída e que mais podem morder o usuário (cada uma ganhou teste na tarefa dona):
1. **Editor aberto do Controle, da Pesquisa ou de um bloco, ou origem fechada ou em outro processo.** Esperado: entrega só
   o cache, com `listDocumentos: []` e `seiPro.origem: false`. O diálogo diz "Abra o editor a partir do processo para
   listar os documentos." Nada quebra. → Task 3 e Task 6.
2. **Primeira abertura, com a fatia `dadosProcesso` chegando depois do editor.** Esperado: o `onChanged` entrega de novo,
   e o diálogo aberto depois disso já vê os metadados. → Task 4.
3. **Troca de unidade entre a gravação do cache e a abertura do editor.** Esperado: a observação "própria" é a da unidade
   atual, tirada de `observacoesOutras`. A da unidade antiga vai para a lista das outras. → Task 2.
4. **Login desconhecido** (cabeçalho ausente no editor e na origem). Esperado: nenhuma leitura de `chrome.storage`; entrega
   só o que a árvore de origem traz. → Task 3.
5. **Gravar Personalizados sem a árvore de origem.** Esperado: nenhuma requisição e aviso "Para gravar, abra o editor a
   partir do processo." As observações da unidade nunca são sobrescritas só com as linhas `#`. → Task 5.

---

### Task 1: processo/ grava protocolo, unidade, lista de usuários e data de recebimento

**Files:**
- Modify: `processo/src/modelo/tipos.ts` (`EntradaCache`), `processo/src/modelo/loja.ts` (`DepsLoja`, `guardar`,
  `guardarHistorico`)
- Modify: `processo/src/pagina/operacoes.ts` (`opcoesAtribuicao`)
- Create: `processo/src/pagina/recebimento.ts`
- Modify: `processo/src/pagina/main.ts` (a loja de `montarContexto` recebe `protocolo`, `unidade` e `aoGuardarHistorico`)
- Test: `processo/tests/verificar-fontes-editor.ts` (novo, chamado de `processo/tests/verificar.ts`)

**Interfaces:**
- Produces:
  - `EntradaCache` ganha `protocolo?: string` e `unidade?: string` (sigla da unidade no momento da gravação), no nível de
    cima da entrada. O editor (Task 3) os lê.
  - `DepsLoja` ganha `protocolo?: string`, `unidade?: string` e `aoGuardarHistorico?: (h: HistoricoGuardado) => void`.
  - `localStorage.optionsPro.arrayListUsersSEI` = `Array<{ name: string; value: string }>`, no formato do legado
    (`getSelectAtribuicaoProcesso`). O texto da opção vai em `name` e o valor em `value`. Gravado por `gravarOpcao`
    (`processo/src/pagina/opcoes.ts`).
  - `registroDeRecebimento(andamentos: Andamento[], p: { idProcedimento: string; protocolo: string; sigla: string; agora: Date }): RegistroRecebimento | null`
    e `gravarRecebimento(a: Pick<Storage, "getItem" | "setItem">, r: RegistroRecebimento): void`, em `recebimento.ts`.

- [ ] **Step 1: Escrever os testes que falham.**
  - `"loja grava protocolo e unidade na entrada"`:
    - `new LojaProcesso(area, "h|u", "900", { protocolo: "50300.000001/2026-11", unidade: "SEAD" })`;
    - depois de carregar uma fatia, `area` tem `processo/h|u/900` com `protocolo === "50300.000001/2026-11"` e
      `unidade === "SEAD"`.
  - `"loja sigilosa não chama aoGuardarHistorico"`; `"loja chama aoGuardarHistorico com o histórico guardado"`.
  - `"opcoesAtribuicao renova arrayListUsersSEI"`:
    - com operações falsas que devolvem `[{valor:"101",texto:"joao - João Silva"}]`, o `localStorage` falso termina com
      `optionsPro` = `{"outra":1,"arrayListUsersSEI":[{"name":"joao - João Silva","value":"101"}]}`;
    - a chave `outra` já existia e se mantém;
    - lista vazia não grava.
  - `"recebimento: recebido na unidade"`. Os andamentos, do mais recente ao mais antigo:
    1. `{unidade:"SEAD", descricao:"Processo recebido na unidade", dataISO:"2026-11-03T10:15:00"}`;
    2. `{unidade:"SEAD", descricao:"Processo remetido pela unidade GAB"}`;
    3. `{unidade:"GAB", descricao:"Processo público gerado", dataISO:"2026-10-01T09:00:00"}`.

    Com `sigla:"SEAD"`, o registro tem `id_procedimento:"900"`, `processo:<protocolo>`, `datahora:"2026-11-03 10:15:00"`,
    `unidade:"SEAD"`, `descricao:"Processo recebido na unidade"`, `datesend` = data do 2º, `unidadesend:"GAB"`,
    `datageracao:"2026-10-01 09:00:00"` e `descricaodatageracao:"Processo público gerado"`. `observacoes`,
    `acompanhamentoesp` e `unidadesendfull` saem `""`. `datetime` vem de `agora` no formato `aaaa-mm-dd hh:mm:ss`.
  - `"recebimento: só gerado na unidade"`: o registro usa o andamento "Processo restrito gerado" da unidade.
  - `"recebimento: nada da unidade"` → `null`.
  - `"recebimento: sigla sem diferença de caixa"`: `"sead"` casa com `"SEAD"`.
  - `"gravarRecebimento troca o do mesmo processo e mantém os outros"`: o `configDataRecebimentoPro` tinha
    `[{id_procedimento:"1"},{id_procedimento:"900",datahora:"x"}]` e termina com 2 itens, o de `"900"` novo.
  - `"recebimento sem dataISO usa a data do SEI"`: `data:"03/11/2026 10:15"` vira `"2026-11-03 10:15:00"`.

- [ ] **Step 2:** Rodar `cd processo && npx tsx tests/verificar.ts`. Esperado: FALHA nos testes novos.
- [ ] **Step 3: Implementar.**
  - **Loja:** `guardar` grava `{ em, protocolo, unidade, fatias }`, omitindo os campos indefinidos. `guardarHistorico`
    chama `aoGuardarHistorico(h)` depois de gravar, num `try/catch` que engole erro.
  - **Atribuição:** `opcoesAtribuicao` grava a lista depois de `lerOpcoesAtribuicao`, só se ela não estiver vazia, com o
    `localStorage` do quadro (a mesma origem do SEI).
  - **Recebimento:** regras do legado `getDataRecebimentoPro` (sfp), uma por campo:
    - `datageracao` é o 1º andamento "Processo público gerado"/"Processo restrito gerado" de qualquer unidade;
    - `datesend` é o 1º "Processo remetido pela unidade" da unidade atual;
    - o registro sai do 1º andamento da unidade atual que seja "Processo recebido na unidade", "Reabertura do processo na
      unidade" ou "gerado";
    - `datahora` sai de `dataISO` (o `T` vira espaço; segundos `:00`). Sem `dataISO`, converte `data` `dd/mm/aaaa hh:mm`.
  - **Main:** `main.ts` monta a loja com `protocolo: arv.protocolo` e `unidade: u.unidade.sigla`. O `aoGuardarHistorico`
    chama `registroDeRecebimento` com `sigla: u.unidade.sigla` e, se houver registro, `gravarRecebimento(localStorage, r)`.
- [ ] **Step 4:** Rodar `npx tsx tests/verificar.ts`, `npm run tipos` e `npm run build` em `processo/`. Esperado:
  tudo passa, e `dist/js/init_processo_arvore.js` é regerado.
- [ ] **Step 5:** Commit: `feat(processo): cache com protocolo e unidade, lista de usuarios e data de recebimento para o
  editor e a grade`. Arquivos da tarefa mais `dist/js/init_processo_arvore.js`.

### Task 2: conversor puro para o formato antigo (`dadosProcessoPro`)

**Files:**
- Create: `editor/src/dados/tipos.ts`, `editor/src/dados/converter.ts`
- Test: `editor/tests/dados/converter.ts` (novo, registrado em `editor/tests/verificar.ts`)

**Interfaces:**
- Consumes: `MetadadosProcesso` (`@nucleo/dominio/processo`); `PropProcesso`/`DadosProcesso`
  (`editor/src/nucleo/campos-dinamicos.ts`).
- Produces (em `tipos.ts`):
  ```ts
  export interface DocumentoLegado { id_protocolo: string; nr_sei: string; documento: string }
  export interface UsuarioLegado { value: string; username: string; name: string }
  export interface LidoDaOrigem {
    idProcedimento: string; protocolo: string; tipo: string; nivel: "publico" | "restrito" | "sigiloso";
    documentos: DocumentoLegado[]; listaParcial: boolean;
  }
  export interface CacheDoEditor { meta: MetadadosProcesso | null; protocolo?: string; unidade?: string }
  export interface DadosProcessoLegado {
    propProcesso: PropProcesso & { hdnIdTipoProcedimento?: string; selAssuntos?: string[] };
    listDocumentos: DocumentoLegado[];
    listAtribuicaoProcesso: UsuarioLegado[];
    listAndamento: { processo: string; id_procedimento: string; andamento: [] };
    seiPro: { origem: boolean; listaParcial: boolean };
  }
  ```
  Em `converter.ts`:
  - `observacaoSemTags(texto: string): string`;
  - `tagsDaObservacao(texto: string): Array<{ name: string; value: string }> | null`;
  - `usuariosLegados(lista: Array<{ name: string; value: string }>): UsuarioLegado[]`;
  - `paraLegado(e: { idProcedimento: string; cache: CacheDoEditor | null; origem: LidoDaOrigem | null; usuarios: Array<{ name: string; value: string }>; siglaDaJanela: string; unidadeAtual: string }): DadosProcessoLegado | null`.

- [ ] **Step 1: Escrever os testes que falham** (`igual`, com os valores exatos).
  - **`observacaoSemTags`:**
    - `"linha única"`: `"abc"` → `"abc"`;
    - `"linha única com #"`: `"#x: 1"` → `""`;
    - `"várias linhas"`: `"#prazo: 10\nTexto A\n  Texto B "` → `"Texto A Texto B"`. As linhas sem `#` são aparadas e
      unidas por espaço, regra do legado.
  - **`tagsDaObservacao`:**
    - `"várias linhas"`: `"#Data Limite: 10/12\ntexto\n#sem dois pontos"` → `[{"name":"datalimite","value":"10/12"}]`.
      O nome perde acentos, espaços e `#` e fica minúsculo;
    - `"linha única com tag"`: `"#Órgão: ANTAQ"` → `[{"name":"orgao","value":"ANTAQ"}]`;
    - `"linha única sem tag"`: `"abc"` → `null`;
    - `"várias linhas sem tag"`: `"a\nb"` → `[]`;
    - `"valor com dois pontos"`: `"#link: http://x.y/z"` → `[{"name":"link","value":"http://x.y/z"}]`. Isso **corrige** o
      legado, que cortava no 2º `:`.
  - **`usuariosLegados`:** `[{name:"joao - João Silva",value:"101"},{name:"maria",value:"102"}]` →
    `[{"value":"joao - João Silva","username":"joao","name":"João Silva"},{"value":"maria","username":"","name":"maria"}]`.
  - **`"paraLegado completo"`:**
    - Entrada:
      - cache com `meta`: tipo `"Fiscalização"`, `idTipo: "77"`, especificação `"Espec"`, assuntos `["A1"]`, interessados
        `["Int 1"]`, `observacoes: "Obs própria\n#prazo: 10"`, `observacoesOutras: [{unidade:"GAB",observacao:"#fase: 2"}]`,
        `nivel: "restrito"` e `autuacao: "01/02/2026"`;
      - cache com `protocolo: "P-1"` e `unidade: "SEAD"`;
      - origem com protocolo `"P-1"` e documentos `[{id_protocolo:"5",nr_sei:"0000005",documento:"Despacho"}]`;
      - `siglaDaJanela: ""` e `unidadeAtual: "SEAD"`.
    - Esperado:
      - `propProcesso` com `txtProtocoloExibir` e `hdnProtocoloFormatado` `"P-1"`, `hdnIdProcedimento` igual ao id,
        `hdnNomeTipoProcedimento:"Fiscalização"`, `hdnIdTipoProcedimento:"77"` e `txtDescricao:"Espec"`;
      - `rdoNivelAcesso:"1"`, `selInteressadosProcedimento:["Int 1"]`, `selAssuntos_select` e `selAssuntos` `["A1"]`, e
        `txtDtaGeracaoExibir` e `hdnDtaGeracao` `"01/02/2026"`;
      - `txaObservacoes:[{unidade:"",observacao:"Obs própria"},{unidade:"GAB",observacao:""}]`;
      - `txaTagsObservacoes:[{unidade:"",tags:[{name:"prazo",value:"10"}]},{unidade:"GAB",tags:[{name:"fase",value:"2"}]}]`;
      - `listDocumentos` da origem; `listAndamento:{processo:"P-1",id_procedimento:<id>,andamento:[]}`;
      - `seiPro:{origem:true,listaParcial:false}`.
    - A unidade própria sai com `siglaDaJanela` (`""`): é o que o `siglaUnidadeAtual` da janela do editor vale e o que os
      recursos procuram.
  - **`"própria sem tags anula a lista (paridade)"`:** observação própria `"abc"` → `txaTagsObservacoes: null`.
  - **`"troca de unidade"`:**
    - `cache.unidade:"SEAD"`, `unidadeAtual:"GAB"`;
    - `observacoes:"Da SEAD"`, `observacoesOutras:[{unidade:"GAB",observacao:"Da GAB"}]`;
    - resultado: `txaObservacoes:[{unidade:"",observacao:"Da GAB"},{unidade:"SEAD",observacao:"Da SEAD"}]`.
  - **`"só origem (sem cache)"`:**
    - `propProcesso` tem só protocolo, id, `hdnNomeTipoProcedimento` (tipo da árvore) e `rdoNivelAcesso` do nível;
    - não tem `txtDescricao` nem `txaObservacoes`;
    - `seiPro.origem` é `true`.
  - **`"só cache (sem origem)"`:** `listDocumentos: []`, `seiPro:{origem:false,listaParcial:false}`, protocolo do cache.
  - **`"sem cache e sem origem"`** → `null`.
  - **`"origem sigilosa"`** → `null`, mesmo com cache.
  - **`"origem de outro processo é ignorada"`:** `origem.idProcedimento` diferente do id → resultado igual ao de "só cache".
- [ ] **Step 2:** Rodar `cd editor && npx tsx tests/verificar.ts`. Esperado: FALHA (módulo inexistente).
- [ ] **Step 3: Implementar `converter.ts`.**
  - Remover acentos com NFD e `RegExp` em string, como `dados-processo.ts` faz: o portão ASCII do build recusa o intervalo
    literal.
  - Nível: `publico/restrito/sigiloso` vira `"0"/"1"/"2"`.
  - Usuários: separar no primeiro `" - "`; sem ele, `username` fica `""` e `name` é o texto inteiro aparado.
- [ ] **Step 4:** Rodar `npx tsx tests/verificar.ts` e `npm run tipos` em `editor/`. Esperado: PASSA.
- [ ] **Step 5:** Commit: `feat(editor): conversor dos dados do processo para o formato antigo (cache + arvore de origem)`.

### Task 3: leitura da janela de origem e do cache (lado isolado)

**Files:**
- Create: `sei-nucleo/src/dominio/pastasArvore.ts`. Recebe de `processo/src/pagina/pastas/fila.ts` as funções
  `estadoDaPasta`, `todasAsPastas`, `textoDoAguarde`, `ID_PASTA` e o tipo `EstadoPasta`, sem mudar o comportamento.
- Modify: `processo/src/pagina/pastas/fila.ts`, que passa a importar e reexportar essas funções do núcleo.
- Create: `editor/src/dados/origem.ts`, `editor/src/dados/cache.ts`
- Test: `editor/tests/dados/origem.ts`, `editor/tests/dados/cache.ts`

**Interfaces:**
- Consumes:
  - `lerArvore`, `paginaDe` e `lerContexto` do núcleo;
  - `areaChrome` e `Area` de `@comum/armazenamento/area`;
  - `LidoDaOrigem` e `CacheDoEditor` (Task 2).
- Produces:
  - `arvoreDaOrigem(win: Window): Document | null`: `win.opener?.top?.document` → `#ifrArvore` → `contentDocument`. Todo
    acesso fica em `try/catch`, e `null` se faltar;
  - `lerOrigem(win: Window, idProcedimento: string): LidoDaOrigem | null`: `null` se não há árvore ou se o
    `idProcedimento` dela é outro;
  - `documentosDaArvoreViva(doc: Document, idProcedimento: string): DocumentoLegado[]`;
  - `usuarioDaJanela(win: Window): { login: string; unidade: string } | null`: o cabeçalho do editor, senão o do topo da
    origem, por `lerContexto`. Login em minúsculas; `null` sem login;
  - `siglaDaJanela(doc: Document): string`: a regra da linha 89 do sfp, `#lnkInfraUnidade` senão
    `#selInfraUnidades option:selected`, aparado;
  - `chaveDoProcesso(host: string, login: string, id: string): string` = `processo/${host}|${login}/${id}`;
  - `lerCache(area: Area, chave: string): Promise<CacheDoEditor | null>`: `fatias.dadosProcesso.dado` com
    `disponivel: true` vira `meta`; o resto, `null`.

- [ ] **Step 1: Escrever os testes que falham.**
  - Mover os testes de `estadoDaPasta`/`todasAsPastas`, se existirem em `processo/tests`, não é preciso: o reexporte os
    mantém. Acrescentar em `sei-nucleo/tests/verificar-dominio.ts` um teste `"pastasArvore exporta estadoDaPasta"`, com
    uma pasta carregada e uma pendente montadas em linkedom.
  - **`"documentos da árvore viva"`** (DOM falso em linkedom):
    - `#divArvore` com `anchor900` (raiz, `"50300.000001/2026-11"`), `anchor5` (`"Despacho 12 (0000005)"`), `anchorPASTA1`
      e `divPASTA1` contendo `anchor6` (`"Ofício 0000006"`) e `anchorAGUARDE1`;
    - esperado:
      `[{"id_protocolo":"5","nr_sei":"0000005","documento":"Despacho 12"},{"id_protocolo":"6","nr_sei":"0000006","documento":"Ofício"}]`,
      sem a raiz, a pasta e o "Aguarde".
  - **`"lista parcial"`:** com uma pasta pendente (`divPASTA2` só com o "Aguarde..."), `lerOrigem(...).listaParcial ===
    true`; sem pasta pendente, `false`.
  - **`"origem de outro processo"`** → `null`. **`"sem opener"`** → `null`. **`"opener que lança ao acessar"`** → `null`.
  - **`"usuário: cabeçalho do editor primeiro"`**, **`"usuário: cai no topo da origem"`**, **`"sem login → null"`**.
  - **`"chave igual à do processo/"`:** comparar `chaveDoProcesso("h","u","9")` com `chaveCache(escopoDoUsuario("h","u"),"9")`,
    importados por caminho relativo de `../../../processo/src/modelo/constantes` e `../../../processo/src/pagina/contexto`.
  - **`"lerCache"`:**
    - entrada com `fatias.dadosProcesso.dado = {disponivel:true, valor:{...}}`, `protocolo` e `unidade` → os três;
    - `disponivel:false` → `meta: null`, com protocolo;
    - sem a chave → `null`;
    - storage que lança → `null`.
- [ ] **Step 2:** Rodar os testes de `editor/` e `sei-nucleo/`. Esperado: FALHA.
- [ ] **Step 3: Implementar.**
  - `documentosDaArvoreViva`: âncoras `#divArvore a[id^="anchor"]` cujo id casa `/^anchor(\d+)$/` e não é o da raiz, na
    ordem do DOM. O texto é aparado. `nr_sei` é a última palavra sem parênteses, quando há espaço; `documento` é o texto
    sem a última palavra.
  - `lerOrigem`: `lerArvore(paginaDe(doc))` dá id, protocolo, tipo e nível. `listaParcial` é verdadeiro se alguma pasta
    está `pendente` ou `falhou`.
- [ ] **Step 4:** Rodar `npx tsx tests/verificar.ts` e `npm run tipos` em `editor/`, `sei-nucleo/` e `processo/`.
  Esperado: PASSA, e o `processo/` sem mudança de comportamento (testes da fila verdes).
- [ ] **Step 5:** Commit: `feat(editor): leitura da arvore de origem e do cache do processo; pastas da arvore no nucleo`.
  Mais `dist/js/init_processo_arvore.js` se o build mudar.

### Task 4: entrega ao mundo da página e boot sem a cadeia

**Files:**
- Create: `editor/src/ponte/dados.ts` (isolado), `editor/src/pagina/dados.ts` (página), `editor/src/dados/titulo.ts`
- Modify: `editor/src/ponte/init.ts`, que chama `ligarFonteDeDados(window, chrome.storage.local)` depois de
  `executarInit`, dentro do mesmo `if`.
- Modify: `editor/src/pagina/main.ts`, que chama `receberDados(c)` logo depois de `instalarRecursos`.
- Modify: `editor/src/nucleo/boot.ts`. Sai o passo `getDadosIframeProcessoPro` de `iniciarLegados`, junto com `idProcedimento`
  se ficar sem uso.
- Modify: `editor/src/recursos/minuta-watermark.ts`. `nomeDoDocumento` cai em `partesDoTitulo(c.doc.title)` quando a lista
  não tem o documento.
- Modify: `editor/src/recursos/dados-processo.ts` (`getDadosEditor`) e `editor/src/recursos/citacao.ts`
  (`getCitacaoDocumento`). A sondagem de 500 ms vira `await dadosDoProcesso(c.win)` (spec 8.G.4). Sem dados no prazo,
  avisam "Os dados do processo não estão disponíveis nesta janela." O legado saía calado.
- Test: `editor/tests/dados/entrega.ts`, `editor/tests/dados/titulo.ts`, `editor/tests/nucleo/boot.ts` (ajuste),
  `editor/tests/recursos/dados-processo.ts` e `editor/tests/recursos/citacao.ts` (ajustes)

**Interfaces:**
- Consumes: Task 2 (`paraLegado`, `usuariosLegados`) e Task 3 (`lerOrigem`, `usuarioDaJanela`, `siglaDaJanela`,
  `chaveDoProcesso`, `lerCache`).
- Produces:
  - **Mensagens** (`window.postMessage(msg, location.origin)`). Quem recebe confere `ev.source === window` e
    `ev.origin === location.origin` e ignora o próprio tipo, porque no Módulo SEI Pro os dois lados estão no mesmo mundo:
    - página → isolado: `{ seiProEditorDados: "pedir" }`;
    - isolado → página: `{ seiProEditorDados: "dados", dados: DadosProcessoLegado }`.
  - **`ligarFonteDeDados(win: Window, area: Area): () => void`:**
    - monta os dados e responde a cada `"pedir"`;
    - reentrega a cada `onChanged` da chave;
    - não entrega nada quando `paraLegado` devolve `null`;
    - lê os usuários de `localStorage.optionsPro.arrayListUsersSEI` (JSON inválido = lista vazia);
    - sem `id_procedimento` na URL, nada.
  - **`receberDados(c: Contexto): () => void`:**
    - pede ao ligar;
    - a cada entrega grava `window.dadosProcessoPro` e aplica o título (`tituloDoEditor`);
    - só na primeira entrega chama `w.insertAutomaticMinutaWatermark?.()` (paridade com
      `arrayDadosIframeDocumentosPro` modo `editor`);
    - exporta `pedirDados(win: Window): void` para as Tasks 5 e 6 pedirem de novo;
    - exporta `dadosDoProcesso(win: Window, prazoMs = 9000): Promise<DadosProcessoLegado | null>`, que resolve na
      primeira entrega (ou de imediato, se já houve uma) e dá `null` no prazo.
  - **`partesDoTitulo(titulo: string): { nr_sei: string; nome_documento: string } | null`:** porte de
    `getPartesTituloEditorPro`.
  - **`tituloDoEditor(tituloAtual: string, especificacao: string | undefined, protocolo: string): string | null`:** porte
    do modo `editor` de `updateTitlePage`. `null` quando falta especificação.

- [ ] **Step 1: Escrever os testes que falham.**
  - **`"título"`:**
    - `tituloDoEditor("SEI - 0000005 - Despacho", "Espec", "P-1")` → `"Editor: Despacho 0000005 - Espec | SEI - Processo P-1"`;
    - título sem número → usa o título inteiro;
    - especificação ausente → `null`.
  - **`"partesDoTitulo"`:** `"SIGLA - 0000005 - Nota Técnica - Anexo"` → `{nr_sei:"0000005",nome_documento:"Nota Técnica - Anexo"}`;
    `"Sem número"` → `null`.
  - **`"entrega: pedir → dados"`:**
    - janela falsa com `postMessage` síncrono, opener com árvore viva e `area` falsa com a entrada do cache;
    - `ligarFonteDeDados` mais `receberDados` → `window.dadosProcessoPro.propProcesso.txtDescricao === "Espec"` e
      `listDocumentos.length === 1`.
  - **`"entrega: primeira abertura"`:**
    - sem cache, só a origem → primeira entrega sem `txtDescricao`;
    - grava a entrada na `area` (dispara `aoMudar`) → segunda entrega com `txtDescricao === "Espec"`.
  - **`"entrega: minuta automática só uma vez"`:** dois `"pedir"` → `insertAutomaticMinutaWatermark` chamado 1 vez.
  - **`"entrega: mensagem de outra origem ou de outra janela é ignorada"`.**
  - **`"entrega: sem login não lê o storage"`:** `area.obter` nunca chamado; a entrega ainda sai com a origem.
  - **`"boot: sem getDadosIframeProcessoPro"`:** o boot não chama mais a global, mesmo com `checkHostLimit` falso.
  - **`"dadosDoProcesso"`:**
    - resolve com os dados quando a entrega chega depois da chamada;
    - resolve de imediato se já houve entrega;
    - dá `null` no prazo, com `prazoMs: 50` no teste.
  - **`"citação e Dados do processo abrem quando a entrega chega"`:**
    - o clique antes da entrega abre o diálogo assim que ela chega;
    - sem entrega, aparece o aviso "Os dados do processo não estão disponíveis nesta janela.".
  - **`"minuta: nome pelo título"`:** sem `listDocumentos`, com `doc.title = "SEI - 0000005 - Modelo de Ofício"`, a marca é
    `"MODELO"`.
- [ ] **Step 2:** Rodar `npx tsx tests/verificar.ts` em `editor/`. Esperado: FALHA.
- [ ] **Step 3:** Implementar.
- [ ] **Step 4:** Rodar `npx tsx tests/verificar.ts`, `npm run tipos` e `npm run build` em `editor/`. Esperado: PASSA, e
  `dist/js/init_editor.js` e `dist/js/editor/pagina.js` são regerados, ASCII.
- [ ] **Step 5:** Commit: `feat(editor): dados do processo pelo cache e pela arvore de origem, sem o iframe oculto`.

### Task 5: escritores do editor — Personalizados e unidades do `@`

**Files:**
- Modify: `sei-nucleo/src/dominio/processo.ts`. `AlteracaoProcesso` ganha
  `observacoesDe?: (atual: string) => string`, aplicada ao `txaObservacoes` do formulário lido. Fica ignorada se
  `observacoes` vier, e entra em `mudancas` como "Observações da unidade".
- Create: `editor/src/dados/escritas.ts` (mundo da página)
- Modify: `editor/src/recursos/dados-processo.ts`. `updateDynamicField` usa `gravarPersonalizados` no lugar de
  `w.updateDadosProcesso`.
- Modify: `editor/src/recursos/escrita-interativa.ts`. O `@` usa `pesquisarUnidadesEnvio`/`aquecerUnidadesEnvio` no lugar
  de `w.getInteressadosProcesso`/`w.linkPesquisaInteressado`; o cache e o tempo-limite do recurso ficam.
- Test: `sei-nucleo/tests/verificar-escritores-2b.ts` (acrescentar), `editor/tests/dados/escritas.ts`,
  `editor/tests/recursos/dados-processo.ts`, `editor/tests/recursos/escrita-interativa.ts` (ajustes)

**Interfaces:**
- Consumes: `Sei`, `alterarProcesso`, `acaoNaArvore`, `lerArvore`, `paginaDe` e `decodificarEntidades` do núcleo;
  `arvoreDaOrigem` (Task 3); `pedirDados` (Task 4).
- Produces:
  - `class SeiDaOrigem extends Sei`. `arvore()` devolve `lerArvore(paginaDe(doc))` da árvore de origem lida na hora. Sem
    ela, lança `ErroSei("SEI_ACAO_INDISPONIVEL", "Para gravar, abra o editor a partir do processo.")`.
  - `montarObservacoes(tags: Array<{ name: string; value: string }>, atual: string): string`. Junta as linhas
    `#nome: valor` dos `tags` (uma por tag) e depois as linhas de `atual` que não começam com `#`, na ordem, unidas por
    `"\n"`.
  - `gravarPersonalizados(win: Window, tags: Array<{ name: string; value: string }>): Promise<{ ok: true } | { ok: false; mensagem: string }>`.
    Chama `alterarProcesso(sei, arv.protocolo, { observacoesDe: (a) => montarObservacoes(tags, a) }, { aplicar: true })`
    e depois `pedirDados(win)`.
  - `aquecerUnidadesEnvio(win: Window): Promise<void>` e
    `pesquisarUnidadesEnvio(win: Window, consulta: string): Promise<Array<{ id: string; descricao: string }>>`:
    - link `acaoNaArvore(arv, "procedimento_enviar")` da origem;
    - 1 GET, guardando o link do autocompletar `unidade_auto_completar_envio_processo` por janela (`WeakMap`);
    - `sei.ajax(link, [["palavras_pesquisa", consulta], ["id_orgao", ""], ["unidade_atual", "0"]])`, com
      `{id, texto}` → `{id, descricao: texto}`;
    - sem origem ou sem link: `[]`, sem requisição.

- [ ] **Step 1: Escrever os testes que falham.**
  - **Núcleo, `"alterarProcesso com observacoesDe"`:** http falso com `p_procedimento_alterar.html` (sei41). O POST leva
    `txaObservacoes = f(<valor da fixture>)`, e `mudancas` tem "Observações da unidade". Com `observacoes` e
    `observacoesDe` juntos, vale `observacoes`.
  - **`"montarObservacoes"`:** `([{name:"prazo",value:"10"},{name:"fase",value:"2"}], "Texto A\n#velho: 1\nTexto B")` →
    `"#prazo: 10\n#fase: 2\nTexto A\nTexto B"`. Com `tags` vazio e `atual` `"#a: 1"` → `""`.
  - **`"gravarPersonalizados sem origem"`:** `{ok:false, mensagem:"Para gravar, abra o editor a partir do processo."}` e
    `fetch` falso com 0 chamadas.
  - **`"gravarPersonalizados com origem"`:**
    - árvore falsa com o link `procedimento_alterar` e `fetch` falso (1 GET da fixture, 1 POST);
    - resultado `ok`; `pedirDados` chamado; 2 requisições no total.
  - **`"unidades do @"`:**
    - 1ª consulta: 1 GET de `procedimento_enviar` e 1 POST;
    - 2ª consulta: só 1 POST;
    - resposta XML falsa com 2 itens → `[{id,descricao}]`;
    - sem link de envio na árvore → `[]` e 0 requisições.
  - **Recursos:**
    - `dados-processo`: salvar um campo chama `gravarPersonalizados` (injetado no teste por módulo falso ou
      `c.win.fetch` falso) e não chama mais `updateDadosProcesso`; com `ok:false`, o diálogo mostra a mensagem;
    - `escrita-interativa`: o `@` usa a função nova.
- [ ] **Step 2:** Rodar os testes de `sei-nucleo/` e `editor/`. Esperado: FALHA.
- [ ] **Step 3:** Implementar.
  - `dados-processo.ts` passa a mostrar o resultado de `gravarPersonalizados` no diálogo. O texto de sucesso já existe; a
    falha mostra a `mensagem`.
  - Os tags do mundo da página são atualizados como hoje; a recarga vem pela nova entrega.
- [ ] **Step 4:** Rodar `npx tsx tests/verificar.ts`, `npm run tipos` e `npm run build` em `sei-nucleo/` e `editor/`.
  Esperado: PASSA.
- [ ] **Step 5:** Commit: `feat(editor): Personalizados gravam pelo nucleo e o @ busca unidades pela arvore de origem`.
  Mais `dist/js/editor/pagina.js`.

### Task 6: lista parcial e "Carregar todos" (decisão 9.4)

**Files:**
- Modify: `editor/src/dados/escritas.ts`
- Modify: `editor/src/recursos/dados-processo.ts` (aba "Dado do processo" de `getDialogDadosEditor`)
- Test: `editor/tests/dados/escritas.ts`, `editor/tests/recursos/dados-processo.ts`

**Interfaces:**
- Consumes:
  - o evento `spro-processo-capa-contar` e o atributo `data-spro-capa-contagem` do `<html>` da árvore, ambos do
    `processo/` (`ligarPonteDaCapa`, sempre ligado no quadro da árvore). Valores: `contando:a/b`, `parou:n`, `erro:msg` e
    `pronto`;
  - `pedirDados` (Task 4); `arvoreDaOrigem` (Task 3).
- Produces: `carregarTodasAsPastas(win: Window, aoProgresso?: (feito: number, total: number) => void, prazoMs?: number): Promise<"pronto" | "parou" | "erro" | "sem-arvore">`.
  - dispara o evento na árvore de origem com o `Event` da janela dela e observa o atributo por `MutationObserver`;
  - prazo padrão de 120 s; sem resposta nesse prazo, `"erro"`;
  - no fim, `pedirDados(win)`.

- [ ] **Step 1: Escrever os testes que falham.**
  - **`"carregar todos: pronto"`:**
    - árvore falsa cujo ouvinte do evento grava `contando:1/2`, depois `contando:2/2`, depois `pronto`;
    - progresso recebe `(1,2)` e `(2,2)`; resultado `"pronto"`; `pedirDados` chamado.
  - **`"carregar todos: sem árvore"`** → `"sem-arvore"`, sem evento.
  - **`"carregar todos: ninguém responde"`** → `"erro"` no prazo, com `prazoMs: 50` no teste.
  - **Diálogo:**
    - com `seiPro.listaParcial:true`: aviso "A lista de documentos está incompleta: há pastas fechadas na árvore." e botão
      "Carregar todos". Ao terminar, as opções de `#listDados` são refeitas com os dados novos;
    - com `seiPro.origem:false`: só o aviso "Abra o editor a partir do processo para listar os documentos.", sem botão;
    - com origem e lista completa: nenhum aviso;
    - durante a carga: o botão fica desabilitado e mostra "Carregando pastas (a/b)…".
- [ ] **Step 2:** Rodar os testes de `editor/`. Esperado: FALHA.
- [ ] **Step 3:** Implementar. O aviso e o botão são montados por `h()`, logo acima de `#listDados`.
- [ ] **Step 4:** Rodar `npx tsx tests/verificar.ts`, `npm run tipos` e `npm run build` em `editor/`. Esperado: PASSA.
- [ ] **Step 5:** Commit: `feat(editor): aviso de lista parcial e Carregar todos pelas pastas da arvore de origem`.

### Task 7: legado apagado, documentação, pacotes e validação ao vivo

**Files:**
- Modify: `dist/js/sei-functions-pro.js`. Saem `getInteressadosProcesso`, `getInteressadosProcessoAjax` e
  `getLinksProcessoAjax`, se o grafo confirmar que ficaram sem chamador (`tools/referencias-legado.mjs`).
- Modify: `tools/fora-do-escopo.json` e o gerador do Firefox `tools/gerar-pacote-firefox.mjs`, que é ignorado pelo git:
  se citarem esses nomes, mudar à mão no clone principal e anotar no relatório.
- Modify: `docs/mapa-do-legado.md` (2.4, linha do plano 3), a spec (seção 10, linha 3: "**Feito em …**"), `editor/README.md`
  ("Dados do processo"), `processo/README.md` (cache com protocolo e unidade, usuários, recebimento) e
  `pages/DADOSPROCESSO.md` (aviso de lista parcial, "Carregar todos" e "abra o editor a partir do processo").
- Rebuild: todos os pacotes que embutem o núcleo, porque `alterarProcesso` mudou. Mesma receita de `d10ecc8d`: rodar
  `npm run build` de cada pacote com `@nucleo` e commitar só os bundles que mudarem.

- [ ] **Step 1:** Rodar `node --preserve-symlinks --preserve-symlinks-main tools/referencias-legado.mjs dist/js/sei-functions-pro.js:getInteressadosProcesso`
  (e as outras duas). Apagar só as que tiverem zero chamadores, conferindo também `data-spro-click` e
  `editor/src`/`*/src`.
- [ ] **Step 2: Verificações.**
  - `node tools/check-dom-injection.mjs`;
  - `node tools/patch-manifests.mjs --check`;
  - `node tools/escape-nonascii.mjs --check dist/js/sei-functions-pro.js`, só nas linhas tocadas;
  - `cd modulo-sei && npx tsx tests/verificar-legados.ts`;
  - `npm run tipos`, `npm run verificar` e `npm run build` de `editor/`, `processo/` e `sei-nucleo/`.

  Esperado: tudo verde.
- [ ] **Step 3: Recompilar os pacotes do núcleo.** Commitar os bundles alterados num commit próprio:
  `build: recompila os pacotes que embutem o nucleo (observacoesDe em alterarProcesso)`.
- [ ] **Step 4: Validação ao vivo** (harness `editor/vivo/`).
  - **Ambiente:**
    - perfil próprio; `SPRO_PORTA` próprio se a 9444 estiver em uso;
    - encerrar só o Chrome que você subiu;
    - `bringToFront` o mínimo.
  - **SEIs:** SP 4.1.5 (CK4), `sei5-local` (:8800, CK5) e `sei3-local` (:8310).
  - **Em cada um:** abrir um processo com pastas, esperar os painéis e abrir "Editar conteúdo" de um documento. Medir:
    1. Pelo CDP `Network` da janela do editor: nenhuma requisição a `procedimento_trabalhar`, `procedimento_gerar_pdf`,
       `protocolo_pesquisar`, `procedimento_consultar_historico`, `procedimento_alterar` ou
       `procedimento_atribuicao_cadastrar`.
    2. Nenhum `#frmCheckerProcessoPro` no DOM do editor.
    3. Campos dinâmicos, citação, link SEI em lote, marca de minuta, "processo público", "Responsável:" e título do
       editor preenchidos.
    4. Personalizados: criar um campo, gravar, conferir nas Observações do processo e apagar. Exatamente 1 GET e 1 POST.
    5. `@` da escrita interativa acha uma unidade.
    6. Com pasta fechada, o aviso e o "Carregar todos" completam a lista.
    7. Abrir o editor pelo Controle de Processos (sem árvore): aviso de documentos e nenhum erro.
    8. Console sem `[SEIPro] ... falhou` nem `ReferenceError`.
  - **Módulo SEI Pro:** repetir os itens 1 a 3 no `sei5-local` com o módulo. É preciso regerar o pacote montado; ver
    `memory/project_modulo_sei_fase1.md` e a receita do plano 2b. Depois, rodar o e2e do módulo.
  - **Relatório** no scratchpad (`p3/relatorios/vivo.md`). Firefox fica como pendência manual, anotada no README do
    editor: o acesso do mundo isolado à janela de origem passa por Xray.
- [ ] **Step 5:** Commit: `docs(editor): fontes de dados do editor; apaga a busca de unidades legada`. Arquivos da tarefa
  pelo nome.

---

## Decisões do plano (conferir na revisão)

1. **A montagem fica no lado isolado** (`init_editor.js`), como pede a spec 8.G.4. O mundo da página só recebe e só faz as
   escritas por clique. As escritas precisam da `fetch` com a sessão do SEI e de rodar no clique, que é no diálogo do
   CKEditor. Se ao vivo o mundo isolado não alcançar `window.opener`, a decisão alternativa é mover `lerOrigem` para o
   mundo da página e mandar só o pedido da chave ao isolado. As funções são puras e servem aos dois lados.
2. **Observação própria e troca de unidade:** a entrada do cache passa a guardar a unidade (Task 1). A unidade "própria"
   entregue usa a sigla da janela do editor, `""` quando ela não tem cabeçalho, como o legado. Os recursos procuram por
   essa sigla.
3. **Personalizados gravam com a observação lida na hora** (`observacoesDe`). Não usam a observação do cache: o legado
   reescrevia as observações com as quebras de linha trocadas por espaço, e o cache pode estar velho.
4. **Duas correções sobre o legado, com teste:**
   - valor de tag com `:` não é mais cortado;
   - usuário sem `" - "` vira `name` = texto, em vez de `false`.

   As demais regras das observações e tags seguem o legado, inclusive `txaTagsObservacoes: null` quando a própria
   unidade não tem tag.
5. **"Carregar todos" usa o "Contar tudo" do `processo/`.** É a fila de pastas: abre uma pasta por vez, pelo clique do
   SEI, e as fecha de novo no fim. Por isso não faz GET de `procedimento_gerar_pdf`, que não lista documento sem
   assinatura.
6. **Fora deste plano:**
   - os campos dinâmicos de formulário (`openCamposDinamicosForm` na visualização, decisão 9.6: descontinuar) ficam para
     o corte (plano 4) ou a frente F;
   - a gravação de `configDataRecebimentoPro` pela grade é do plano 6;
   - as funções da cadeia no sfp saem no plano 4.
