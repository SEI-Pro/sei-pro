# Árvore/Controle — Plano 2b: escritores da frente B — Plano de implementação

> **Para agentes:** SUB-SKILL OBRIGATÓRIA: superpowers:subagent-driven-development (recomendada) ou
> superpowers:executing-plans, tarefa por tarefa. Passos em caixas (`- [ ]`) para acompanhar.
>
> Os títulos `### Task N` ficam em inglês de propósito: as ferramentas de execução do plano os exigem.

**Objetivo:** portar para o `processo/` (e o `sei-nucleo/`) os escritores legados da frente B e apagar o legado. São quatro:

- os extras do Enviar Processo: remover marcadores, remover atribuição, reabrir em data certa e as unidades do `@`;
- as marcas de urgência e trancado nos formulários de documento e de processo;
- o bloco "Protocolo / Data de Autuação" do Alterar Processo;
- "Copiar para outro processo".

Tudo grava pelo núcleo, com link colhido do DOM, sem o iframe oculto `#frmCheckerProcessoPro`, sem link montado à mão e
sem a aba nova do legado.

**Decisões do Pedro (07/12/2026):**
1. A caixa "Reabrir processo em data certa" do Enviar só aparece no **SEI 3**. O SEI 4.1 e o 5 já têm "Reabertura
   programada" nativa na mesma tela, feita pelo servidor. Conferido nas fontes: `procedimento_enviar.php` do `sei5-local`
   tem `txtPrazoReaberturaProgramada`; o do `sei3-local` não tem.
2. "Copiar para outro processo" copia direto pelo núcleo. No fim, mostra o aviso "Documento copiado para o processo X (nº
   SEI Y)" com o botão **Abrir processo de destino**, que abre em aba nova o link assinado colhido da pesquisa rápida. Nada
   abre sozinho; o editor da cópia não é aberto.

**Arquitetura:** as telas do Enviar e dos formulários ficam no quadro do visualizador. Esse quadro navega ao enviar ou
salvar, e o content script dele morre junto. Por isso toda escrita roda **antes** do envio nativo:
1. o `submit` do formulário é segurado (só se a validação do SEI passou e há o que fazer);
2. as escritas correm pelo núcleo, com um `SeiDaPagina` ancorado na árvore da janela de topo (mesma origem, sem
   requisição para achar o processo);
3. o envio nativo é refeito com o mesmo botão (`requestSubmit(submitter)`).

Se uma escrita falha, o usuário escolhe entre seguir sem ela e voltar. O legado corria as escritas soltas, ao mesmo tempo
que o envio, pelo iframe oculto. "Copiar para" roda no quadro da árvore, onde já mora o menu do documento. O legado de cada
peça é apagado na mesma tarefa.

**Stack:** TypeScript (esbuild, `charset: "ascii"`). Testes:
- `sei-nucleo/tests/verificar.ts`, com http falso e as fixtures reais de `sei-nucleo/tests/fixtures/sei41/` e `sei5/`;
- `processo/tests/verificar.ts`, com linkedom, `checar` e `secao`.

O legado é JavaScript em `dist/js`.

**Spec:** `docs/superpowers/specs/2026-12-07-arvore-controle-iframe-design.md` (frente B, linha 2b da seção 10; decisão
9.6: "Reabrir em data certa" e "Copiar para outro processo" portar, este "pelo núcleo, sem a aba nova montada à mão").
Inventário: `...-inventario.md` (1.4 e anexo D). Levantamento desta sessão: `recon-legado.md` e `recon-ts.md`
(scratchpad `p2b/`), resumidos nas tarefas.

## Restrições globais

- "Use o DOM do SEI, sem requisições extras." Cada escrita roda só por ação do usuário e nunca faz mais do que o legado:
  - remover atribuição: 1 GET + 1 POST;
  - remover marcadores: 1 GET, e mais 1 POST só se houver marcador;
  - andamento da urgência do processo: 1 GET + 1 POST, só se a marca mudou;
  - copiar para outro processo: até 7. Em ordem: pesquisa, árvore do destino, alteração do original, escolher tipo,
    escolha, cadastro e releitura. O legado fazia cerca de 8, mais a carga da aba nova.
  - unidades do `@` e o bloco Protocolo: nenhuma.
- "Montar link do SEI à mão é proibido (o infra_hash derruba a sessão)." Todo link vem da árvore, da tela ou da resposta
  da pesquisa rápida.
- "Nada de innerHTML com dado do SEI." O `processo/build.mjs` reprova `innerHTML|outerHTML|insertAdjacentHTML` e os
  nomes `procedimento_visualizar|arvore_montar|procedimento_atribuicao_cadastrar` em `processo/src/pagina|capa|ui|gantt`,
  fora de comentário. Para remover a atribuição, use `atribuirProcesso` do núcleo, sem citar o nome da ação.
- "O substituto não pode fazer outra requisição ao SEI no lugar dele." Nada de GET escondido no lugar da carga escondida.
- Todo código novo do `processo/` fica sob a cessão ao Módulo SEI Pro (`iniciarQuadro` em `processo/src/pagina/main.ts`,
  depois de `aguardarDecisaoModulo`). Nenhum quadro de dentro de `#frmCheckerProcessoPro` (`dentroDoVerificadorOculto`).
- "Em dist/js escrito à mão, acento só como \uXXXX." Conferir com `node tools/escape-nonascii.mjs --check <arquivo>` só
  nas linhas tocadas (o arquivo inteiro já falha na master; a barra é não piorar).
- "Nunca git add -A." Adicionar só os arquivos da tarefa, pelo nome. Os bundles gerados (`dist/js/init_processo_arvore.js`)
  entram junto com a fonte.
- "Português do Brasil" em comentários, textos de tela, mensagens de commit e documentos.
- Um commit por tarefa concluída; sem push. Rodapé: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Worktree: `.claude/worktrees/feat+arvore-controle-escritores`, branch `feat/arvore-controle-escritores`, criada da
  `master`. `tests/` e `tools/` da raiz são ignorados pelo git e, na worktree, são links para o clone principal (locais,
  nunca em commit). Todo `node` que leia esses dois usa `node --preserve-symlinks --preserve-symlinks-main`.
- Remover função legada:
  1. apagar a declaração inteira pelo intervalo do acorn;
  2. conferir com `node --preserve-symlinks --preserve-symlinks-main tools/referencias-legado.mjs js/<arq>:<nome>`, que
     sai 0 quando não sobra declaração nem chamador, inclusive em `data-spro-click`/`data-spro-change`;
  3. pôr o nome em `APAGADAS` de `tests/legado/limpeza-arvore-controle.test.mjs`.

  Se `tools/fora-do-escopo.json`, `tools/gerar-pacote-firefox.mjs` ou `tools/check-dom-injection.mjs` citarem o nome,
  ajustá-los à mão no clone principal. Função com outro chamador vivo **fica**: a tarefa registra qual chamador a segura.
- Não apagar o que outros ainda usam: `getIDProtocoloSEI`, `updateDadosArvore*`, `getUrlAcaoPro`, `getUrlHipoteseLegal`,
  `editDadosArvorePro`/`editDadosArvorePro_`. Fica também a reabertura do Controle (`checkDadosAcompEspecial` e
  companhia, frente D, plano 6). Os valores padrão (`newdoc*`, `newproc_selfunidade`, VALDEFAULT) são da frente E, plano 7:
  ficam em `setNewDocDefault`/`setNewProcDefault`, e só a parte de urgência sai.
- Sigiloso: o núcleo recusa (`SEI_SIGILOSO`), como hoje.
- Nada de `new Function` nem `eval`.

## Foco da revisão

1. **Enviar recusado pelo SEI** (sem unidade de destino, `OnSubmitForm` devolve falso): nenhuma remoção roda. A Tarefa 3
   testa o `submit` com `defaultPrevented`.
2. **Escrita que falha antes do envio**: rede ou SEI recusando. O processo não sai em silêncio sem a remoção pedida. O
   usuário escolhe "Enviar mesmo assim" ou "Voltar". Seguir reenvia com o mesmo botão (`sbmEnviar` ou `btnSalvar` vai no
   POST). Testes nas Tarefas 3 e 4, com o reenvio injetado.
3. **Clique duplo / Enter repetido** enquanto as escritas correm: uma só rodada, e o reenvio não é segurado de novo
   (Tarefas 3 e 4).
4. **Salvar o processo sem mudar a urgência** (ou mudando só o trancado): nenhum andamento. Mudar e desfazer antes de
   salvar também não gera andamento (Tarefa 4).
5. **Copiar para** com destino igual à origem, protocolo inexistente ou sem acesso, processo sigiloso ou tipo indisponível
   na unidade do destino: mensagem clara, nada criado. E as unidades do `@` de **outro** processo, ou antigas, não
   preenchem o Enviar (Tarefas 1, 2 e 5).

---

### Task 1: núcleo — remover todos os marcadores, copiar documento para outro processo, testes das escritas usadas

**Files:** `sei-nucleo/src/dominio/acoesProcesso.ts`, `sei-nucleo/src/dominio/documento.ts`, `sei-nucleo/src/sei.ts`,
`sei-nucleo/src/index.ts`, testes novos em `sei-nucleo/tests/` (registrar no `verificar.ts`).

**Interfaces (produz):**
- `removerMarcadores(sei: Sei, referencia: string, op: OpcoesEscrita): Promise<ResultadoEscrita>`. Remove **todos** os
  marcadores do processo na unidade.
  - SEI 4.1/5: 1 GET da tela de gerenciar e, se houver marcador, 1 POST `andamento_marcador_remover` (link lido da tela)
    com o `#frmGerenciarMarcador` e `hdnInfraItemId`/`hdnInfraItensSelecionados` = todos os ids (separados como a tela
    do SEI separa; conferir no JS da fixture). Prova pela resposta, como `definirMarcador`.
  - Sem marcador: `aplicado: false`, resumo "não tem marcador", nenhum POST.
  - SEI 3 (a tela traz `#selMarcador`, um marcador por processo): envia o formulário com o marcador vazio, como
    `removerMarcadorFormPro` do legado. A marcação do SEI 3 sai das fontes em
    `/Users/phs/Develop/Git/ANTAQ/SEI/sei3-local/fontes/sei/web/` (tela de marcador do andamento), para montar a fixture
    mínima do teste.
- `copiarDocumentoPara(sei: Sei, numero: string, destino: string, op: OpcoesEscrita, o?: { semMinuta?: boolean }): Promise<ResultadoEscrita>`.
  - Copia o documento gerado `numero` para o processo `destino` (protocolo).
  - Recusa: destino igual ao processo do original (mensagem: "Para copiar no mesmo processo, use Duplicar documento");
    documento externo; sigiloso; tipo indisponível na unidade (`soPorId`).
  - Copia o mesmo que `duplicarDocumento`: descrição, número, nome na árvore, interessados, assuntos, observação, nível e
    hipótese, e o texto pelo `documentoModelo` = nº SEI do original. Extrair o miolo comum dos dois para uma função
    privada.
  - A árvore do destino vem de `sei.arvore(destino)`.
  - `dados`: `{ idDocumento, numero, protocoloDestino, linkProcessoDestino }`.
  - Prévia (`aplicar: false`) sem POST.
- `Localizado.linkProcesso?: string`: a URL final assinada da pesquisa rápida (`pagina.url`, `procedimento_trabalhar`),
  preenchida em `Sei.localizar`. `linkProcessoDestino` vem dela.
- Exportar `removerMarcadores` e `copiarDocumentoPara` no `index.ts`.

- [ ] **Step 1: testes que falham**, com http falso e fixtures reais (`sei41/p_andamento_marcador_gerenciar.html`,
  `arvore*.html`, `despacho_alterar.html`, `p_documento_escolher_tipo.html`; `sei5/` onde houver):
  - `removerMarcadores` com 2 marcadores: 1 GET + 1 POST, e o corpo leva os 2 ids. Sem marcador: só o GET. Prévia: só o
    GET. SEI 3: o POST leva o marcador vazio.
  - `copiarDocumentoPara`:
    - feliz: a sequência de requisições é a do orçamento das restrições globais e o cadastro vai para a árvore do
      **destino**;
    - destino = origem: recusa sem POST;
    - tipo ausente no destino: recusa antes do cadastro;
    - pesquisa que não acha: `SEI_NAO_ENCONTRADO`.
  - Os escritores que o 2b usa e que hoje não têm teste: `atribuirProcesso(…, null, …)` (corpo com `selAtribuicao=null`) e
    `registrarAndamento` (texto no `txaDescricao`, botão `sbmSalvar`).
- [ ] **Step 2:** implementar; `npm run tipos` e `npm run verificar` do `sei-nucleo` verdes. Rodar também o `verificar`
  dos pacotes que importam `duplicarDocumento` (`processo/`, `acoes-lote/`).
- [ ] **Step 3: commit** (`feat(nucleo): ...`).

### Task 2: unidades do `@` no Enviar Processo

**Files:** novo `processo/src/pagina/enviar/unidadesArroba.ts`, `processo/src/pagina/main.ts`, teste novo
`processo/tests/verificar-unidades-arroba.ts` (registrar no `verificar.ts`). Legado: `dist/js/sei-functions-pro.js`
(`setInteressadosSend`, `insertActionInteressadosSend`, a variável `interessadosSendPro`, o trecho final de
`getActionsOnSendProcess` que aplica as unidades) e `dist/js/sei-pro-visualizacao.js:52-53`.

**Interfaces (produz):**
- `lerUnidadesArroba(docDocumento: Document): Array<{ id: string; descricao: string }>`: os
  `span.interessadoSeiPro[data-id]` do documento, sem repetir id, com descrição = texto do span.
- `ligarCapturaArroba(doc: Document): () => void`. Roda no quadro do visualizador do documento (o que tem `#ifrArvoreHtml`
  e a barra com o link do Enviar). Escuta, na captura, o clique num `a[href*="acao=procedimento_enviar"]`. Lê as unidades
  do `#ifrArvoreHtml` e grava em `sessionStorage`, na chave `seipro.enviar.unidadesArroba`,
  `{ idProcedimento, unidades, em: Date.now() }`. O `idProcedimento` vem do `href` clicado. Sem unidades, apaga a chave.
  Zero requisição.
- `aplicarUnidadesArroba(doc: Document, idProcedimento: string, agora?: number): boolean`. Roda no quadro do Enviar. Lê e
  **apaga** a chave. Só aplica se o `idProcedimento` bate, se `em` tem menos de 120 s e se `#hdnUnidades` está vazio.
  - Aplicar = um `<option>` por unidade em `#selUnidades`, marcado, e o `#hdnUnidades` no formato da lupa do SEI:
    `id±descricao` unidos por `¥`. Conferir com o `infraLupaSelect` da fixture `sei41/p_procedimento_enviar.html`.
  - Chama-se a partir do ramo `ehEnviarProcesso` de `iniciarQuadro`.
  - Comportamento do legado mantido: só o Enviar aberto pela barra do documento herda; o aberto pela árvore não herda.

- [ ] **Step 1: testes que falham**:
  - leitura dos spans com repetição;
  - clique no link grava a chave com o id certo;
  - aplicar no Enviar da fixture 4.1 preenche `#selUnidades`/`#hdnUnidades` no formato;
  - **não** aplica com id de outro processo, com chave de 121 s ou com `#hdnUnidades` já preenchido;
  - a chave some depois de lida.
- [ ] **Step 2:** implementar e ligar em `main.ts`. O ramo da captura usa a mesma detecção por DOM do legado (quadro com
  `#ifrArvoreHtml` e o link do Enviar na barra). Apagar o legado listado em Files, ajustando `getActionsOnSendProcess`
  (o resto dele sai na Tarefa 3).
- [ ] **Step 3:** `npm run tipos`, `npm run verificar` e `npm run build` do `processo/`; `referencias-legado` dos nomes
  apagados; commit.

### Task 3: extras do Enviar Processo (remover marcadores, remover atribuição, reabrir no SEI 3)

**Files:** novos `processo/src/pagina/quadro/escrita.ts` e `processo/src/pagina/enviar/extras.ts`;
`processo/src/pagina/main.ts`; o quadro da árvore para a ponte da reabertura (onde o `principal()` liga os painéis) e
`processo/src/pagina/modais/acompanhamento.ts`; teste novo `processo/tests/verificar-enviar-extras.ts`. Legado:
`getActionsOnSendProcess` (o que sobrou), `reabrirAoEnviarPro`, `editDadosArvorePro_AcompEsp` (se ficar sem chamador) e os
ramos `marcador`, `atribuicao` e `anotacao` de `automaticActions`. `automaticActions` e `getAutomaticActions` saem na
Tarefa 4. `getRemoverMarcador` fica se o diálogo antigo "Editar marcador" (`editDadosArvorePro_` modo `marcador`) ainda
tiver chamador vivo; conferir e registrar.

**Interfaces (produz, para a Tarefa 4 reusar):**
- `seiDaArvoreDoTopo(janela: Window, prazoMs?: number): Promise<{ sei: SeiDaPagina; arv: Arvore } | null>`. Monta o
  `SeiDaPagina` com a árvore do `#ifrArvore` da janela de topo, como `aviso/ligar.ts` já lê
  (`quadroDaArvoreDoTopo`/`aguardarArvore`), e a página viva do topo. Sem árvore, `null`. Zero requisição.
- `segurarEnvio(form: HTMLFormElement, o: OpcoesSegurar): () => void`, com
  `OpcoesSegurar = { precisa(): boolean; antes(sinal: AbortSignal): Promise<string[]>; aguarde: string; tituloFalha: string; rotuloSeguir: string; reenviar?: (form: HTMLFormElement, botao: HTMLElement | null) => void }`.
  - Escuta o `submit` do formulário. Se `defaultPrevented` (a validação do SEI recusou) ou `!precisa()`, não faz nada.
  - Senão: `preventDefault`, desabilita o botão, mostra `aguarde` e roda `antes`. `antes` devolve a lista de falhas, cada
    uma uma frase.
  - Sem falha: reenvia. Com falha: pergunta (`tituloFalha`, as falhas, botões `rotuloSeguir` e "Voltar"). Seguir reenvia;
    voltar reabilita o botão.
  - O reenvio padrão é `form.requestSubmit(botao)`, com o botão do `submit` original (`e.submitter`, ou `#sbmEnviar` /
    `[name=btnSalvar]`). Uma marca interna faz o reenvio passar sem ser segurado.
  - Uma rodada por vez: um segundo `submit` durante as escritas é cancelado.
  - O aviso e a pergunta usam o que o `processo/` já tem para diálogos (sem `innerHTML`).
- `ligarExtrasDoEnviar(doc: Document, o: { reaberturaProgramada: boolean; seiDoTopo?: typeof seiDaArvoreDoTopo }): Promise<void>`.
  - Injeta em `#divSinRemoverAnotacoes` as caixas "Remover marcadores" e "Remover atribuição", sempre. Copia a marcação da
    caixa nativa `chkSinRemoverAnotacoes` do mesmo div: `infraCheckboxDiv`/`infraCheckboxInput` no 4.1 e no 5,
    `infraCheckbox` no 3.
  - Nenhuma caixa nova tem `name`: não vão no POST do SEI. O legado as mandava.
  - Liga o `segurarEnvio`. `antes` roda `atribuirProcesso(sei, protocolo, null, { aplicar: true })` e
    `removerMarcadores(...)` (Tarefa 1), nessa ordem, só as marcadas.
  - Textos: aguarde "Removendo marcadores e atribuição antes de enviar...", título "Não foi possível concluir antes do
    envio", seguir "Enviar mesmo assim".
  - Reabrir: com `reaberturaProgramada` ligada **e** sem os campos nativos (`#txtPrazoReaberturaProgramada` ausente, isto
    é, SEI 3), injeta "Reabrir processo em data certa". Ao marcar, pede ao quadro da árvore que abra o modal de
    acompanhamento com a reabertura já ligada.
    - A ponte: atributo `data-spro-reabrir` + `Event("seipro-processo-reabrir")` no `document` do `#ifrArvore` do topo,
      como a ponte do menu (`menuDoc/servicos.ts:181-191`).
    - O quadro da árvore escuta e chama
      `abrirModalAcompanhamento(ctx, atual, textoPadrao, { ligarReabertura: true })` (parâmetro novo, opcional), com o
      `atual` e o `textoPadrao` que o painel já passa.
    - Zero requisição até o usuário salvar o modal.
  - Mantém o ajuste do `size` de `#selUnidades` no `blur`/`keypress` de `#txtUnidade`, cosmético, do legado.

- [ ] **Step 1: testes que falham** (fixture `sei41/p_procedimento_enviar.html`; o núcleo e o reenvio injetados):
  - as duas caixas entram no div com a marcação do 4.1, e a de reabrir **não** entra no 4.1;
  - num Enviar sem os campos nativos (fixture derivada, ou trecho das fontes do `sei3-local`) com a opção ligada, a de
    reabrir entra, e marcar dispara a ponte uma vez;
  - nada marcado: o `submit` passa direto;
  - marcadas e o `submit` recusado pelo SEI: nada roda;
  - marcadas: atribuição e marcadores rodam nessa ordem, e o reenvio usa o botão `sbmEnviar`;
  - falha numa: pergunta. "Voltar" não reenvia; "Enviar mesmo assim" reenvia;
  - dois `submit` seguidos: uma rodada;
  - o reenvio não é segurado.
- [ ] **Step 2:** implementar e ligar no ramo `ehEnviarProcesso` de `main.ts`. A opção `reaberturaprogramada` vem com
  `opcaoLegadaMarcada`, como o `ctx.reaberturaProgramada`. Apagar o legado listado.
- [ ] **Step 3:** `tipos`, `verificar`, `build`; `referencias-legado`; commit.

### Task 4: urgência e trancado nos formulários; Protocolo e Data de Autuação no Alterar Processo

**Files:** novo `processo/src/pagina/formularios/marcas.ts` (e um arquivo para o bloco Protocolo, se ficar grande);
`processo/src/pagina/main.ts`; CSS em `processo/estatico/processo.css`; ícones de `processo/src/pagina/glifos.ts` ou
`icone()`; teste novo `processo/tests/verificar-formularios.ts`. Legado: `addUrgentPro`, `addTrancadPro`,
`getCampoMarcaPro`, `confirmaDadosUrgencia`, `formControlerAlterarDocumento`, `formControlerAlterarProcesso`,
`setHtmlProtocoloAlterar`, a parte de urgência de `setNewDocDefault` e de `setNewProcDefault` (o resto fica: frente E), as
linhas de `checkPageVisualizacao` que ficarem sem alvo, `automaticActions` e `getAutomaticActions`. `getIsProcUrgente` e
`addUrgenteProcessoPro` só saem se o diálogo antigo "Editar especificação" estiver morto: conferir e registrar.

**Interfaces (produz):**
- `campoDaMarca(icone: Element): HTMLInputElement | null`. Porte de `getCampoMarcaPro`:
  - primeiro, o `input[type=text]` anterior ao ícone;
  - senão, o último `input[type=text]` da `.infraAreaDados`, exceto `#txtDinValor`;
  - em qualquer caso, só se estiver visível;
  - senão, o `#txtNomeArvore` irmão, se visível;
  - senão, `null`.

  No 4.1 e no 5, `#txtNumero` oculto não vale.
- `alternarMarcaNoCampo(campo: HTMLInputElement, marca: "URGENTE" | "TRANCADO"): void`. Põe ou tira `(URGENTE)` ou
  `(TRANCADO)` com a mesma regra de `processo/src/modelo/texto.ts` (`temMarca`/`alternarMarca`). Reusar, não duplicar.
- `ligarMarcasDoDocumento(doc: Document): void`.
  - Onde: no `#frmDocumentoCadastro` que tem `label#lblPublico` (gerar, receber, alterar).
  - O quê: o ícone de urgência depois de `#txtNumero` ou `#txtNomeArvore`, com o mesmo cuidado de largura do legado (no
    5.0.6 o Nome na Árvore fica ao lado).
  - Grava só o texto do campo; nenhum andamento. O andamento de documento do legado nunca rodava.
  - Sem opção: a ajuda URGENTE diz que não há.
- `ligarMarcasDoProcesso(doc: Document, o: { usaTrancado: boolean; seiDoTopo?: typeof seiDaArvoreDoTopo; segurar?: typeof segurarEnvio }): void`.
  - Onde: no `#frmProcedimentoCadastro` do Alterar Processo da árvore (`action` com `acao=procedimento_alterar` e
    `arvore=1`, como o legado).
  - O quê: os ícones depois de `#txtDescricao`, urgência sempre e trancado só com `usaTrancado`. `usaTrancado` é
    `chrome.runtime.getManifest().short_name === "SEI Pro Lab"`, como `main.ts`.
  - Ao salvar: se a presença de `(URGENTE)` no envio difere da que o formulário abriu, `segurarEnvio` roda
    `registrarAndamento(sei, protocolo, "Adicionada marca de urgência no processo" | "Removida marca de urgência no processo", { aplicar: true })`,
    com o texto exato do legado.
  - Textos: aguarde "Registrando a marca de urgência no andamento...", título "Não foi possível registrar o andamento",
    seguir "Salvar mesmo assim".
  - Trancado não gera andamento.
- `mostrarProtocoloEAutuacao(doc: Document): void`.
  - Onde: no mesmo formulário, depois de `#divInfraBarraComandosSuperior`, uma vez só.
  - O quê: "Protocolo:" (campo só de leitura, de `#hdnProtocoloFormatado` ou `#hdnProtocoloProcedimentoFormatado`) e
    "Data de Autuação:" (`#hdnDtaGeracao`), por `textContent`/`value`.
- Detecção por DOM, como o legado: quadro que não é o topo e não está dentro do verificador oculto. Os dois `ligar*`
  entram em `iniciarQuadro`.

- [ ] **Step 1: testes que falham** (fixtures `sei41/despacho_alterar.html`, `sei5/documento_alterar.html`,
  `sei41/p_procedimento_alterar.html`; o núcleo e o reenvio injetados):
  - `campoDaMarca` com `#txtNumero` visível, oculto (cai no `#txtNomeArvore`) e sem campo;
  - o ícone alterna `(URGENTE)` sem duplicar;
  - no processo, trancado só com `usaTrancado`;
  - salvar:
    - sem mudar a urgência, ou mudar e desfazer: nenhum andamento;
    - adicionar ou remover: o texto exato, e o reenvio usa `btnSalvar`;
    - mudar só o trancado: nenhum andamento;
    - `submit` recusado pelo SEI: nada;
  - o bloco Protocolo entra uma vez, com os valores dos `hdn*`.
- [ ] **Step 2:** implementar e ligar; CSS dos ícones no `processo.css` (não depender do `sei-slim.css`). Apagar o
  legado listado, conferindo cada nome com `referencias-legado`.
- [ ] **Step 3:** `tipos`, `verificar`, `build`; commit.

### Task 5: "Copiar para outro processo" em TS

**Files:** novo `processo/src/pagina/menuDoc/copiarPara.ts`; `menuDoc/acoes.ts`, `menuDoc/servicos.ts` e
`menuDoc/catalogo.ts` se o item mudar; `processo/src/pagina/contexto.ts` (`SeiDaPagina.arvore`); teste novo
`processo/tests/verificar-copiar-para.ts`. Legado: `dialogCopyNewDoc`, `appendAutocompleteProc`, `initCheckDadosProcesso`,
`getCheckDadosProcesso` e as chamadas delas no `initSeiProArvore`; o ramo de destino (`newproc`) de `getDadosDoc` e
`getDuplicateDoc` (a aba nova com o link montado à mão, `optionsPro.currentCloneDoc`); o caso `copiar-para` da ponte em
`sei-pro-arvore.js:92-108`, e `"copiar-para"` sai do tipo de `ServicosMenu.legado`.
- `getDadosDoc`, `getDuplicateDoc`, `ajax*DuplicateArvore`, `saveDuplicateArvore` e `openAlertDuplicateDoc` **ficam** se a
  ação "Duplicar" das Ações em Lote legadas (`getBatchActionsPro`, alcançável pela ponte `acoes-em-lote`) ainda os chamar.
  Conferir e registrar.
- A guarda do hash `#&acao_pro=duplicar_documento` na URL amigável fica (inofensiva).

**Interfaces (produz):**
- `SeiDaPagina.arvore(referencia?, op?)`. Hoje devolve sempre a árvore da tela. Passa a devolvê-la só quando a referência
  é o processo da tela ou um documento dele; qualquer outra segue `super.arvore`, como `localizar` já faz. Sem isso, a
  releitura do cadastro no destino leria a árvore da origem. Testar os dois ramos.
- `abrirCopiarPara(d: DepsCopiarPara, documento: { numero: string; titulo: string }): Promise<void>`, com
  `DepsCopiarPara = { sei: Sei; protocoloDaTela: string; copiar?: typeof copiarDocumentoPara; abrirAba?: (url: string) => void }`.
  - O modal "Copiar documento para outro processo" mostra o título do documento por `textContent`, o campo "Processo de
    destino" e o botão "Copiar".
  - Validação local antes de qualquer requisição: vazio; igual ao processo da tela.
  - Durante a cópia, o botão fica desabilitado com "Copiando..."; erro vira mensagem no modal (`mensagemDeErro`).
  - Sucesso: o aviso "Documento copiado para o processo X (nº SEI Y)." com o botão **Abrir processo de destino**, que chama
    `abrirAba(linkProcessoDestino)` (padrão: `window.open(url, "_blank", "noopener")`).
  - Não recarrega a árvore da origem.
  - O item `copiar-para` do menu passa a chamar `abrirCopiarPara` em vez de `s.legado`, com as mesmas regras de
    desativação de hoje (cancelado, externo, sem dado).

- [ ] **Step 1: testes que falham**:
  - `SeiDaPagina.arvore` com o processo da tela (zero requisição) e com outro (`super`);
  - o modal valida vazio e igual sem chamar `copiar`;
  - sucesso: o aviso com o número e o botão abre o link devolvido;
  - erro do núcleo: mensagem no modal e o botão reabilitado;
  - o item do menu não usa mais a ponte.
- [ ] **Step 2:** implementar; apagar o legado listado, conferindo com `referencias-legado`.
- [ ] **Step 3:** `tipos`, `verificar`, `build` do `processo/`; `verificar` do `acoes-lote/`; commit.

### Task 6: validação ao vivo nos três SEIs

Sem commit de código. Esta tarefa só reporta; correções voltam à tarefa de origem.

- Linha de base: `dist` da master no início do plano. Alvo: `dist` da ponta da branch. As duas são cópias por
  `git archive` no scratchpad.
- Harness: o do plano 2 (cópias em `/private/tmp/claude-501/s/237144078248/scratchpad/p1/vivo/scripts`):
  - Chrome for Testing em portas próprias (9681-9689), perfis novos e coletor CDP;
  - `manifest` com `+localhost`;
  - módulo retirado por CDP `Fetch` nos locais;
  - encerrar só o Chrome que a tarefa subiu, e `bringToFront` o mínimo.
- SEIs: SEI SP de treinamento (4.1.5), `sei5-local` (:8800) e `sei3-local` (:8310), `teste`/`teste`. Usar processos de
  teste próprios. Nos locais à vontade; no SP só processos de treinamento.
- Roteiro por SEI:
  - **Enviar com as duas caixas:** o processo chega ao destino sem marcadores e sem atribuição.
  - **Enviar sem destino:** nada é removido.
  - **Falha forçada** (bloquear o POST por `Fetch`): a pergunta aparece; "Voltar" não envia.
  - **Reabrir:** a caixa só no 3, e o modal abre com a reabertura ligada.
  - **`@`:** um despacho com `@sigla` aberto, Enviar pela barra do documento: a unidade vem preenchida. Pela árvore, não
    vem.
  - **Urgência no documento:** o ícone põe e tira `(URGENTE)` no campo visível.
  - **Urgência no processo:** salvar com urgência nova grava 1 andamento "Adicionada marca de urgência no processo";
    salvar sem mudança não grava. No Lab, o trancado aparece.
  - **Bloco Protocolo:** "Protocolo / Data de Autuação" aparece.
  - **Copiar para outro processo:** a cópia aparece no destino com o texto do original, e o botão abre o destino.
- Conferir pelo CDP `Network`:
  - nenhuma carga em `#frmCheckerProcessoPro`;
  - nenhuma requisição automática nova em relação à linha de base;
  - as contagens por ação batem com o orçamento das restrições globais.
- Console sem erro em nenhum quadro.
- Relatório com números, capturas e diferenças da linha de base.

### Task 7: documentação

**Files:** `processo/README.md`, `sei-nucleo/MIGRACAO.md`, `docs/mapa-do-legado.md`, a spec (seção 10: plano 2b feito),
`pages/DOCSNAOASSINADOS.md`, `pages/REABRIRPROCESSOS.md`, `pages/URGENTE.md`, `pages/DUPLICARDOC.md`,
`pages/MENURAPIDO.md` se preciso.

- README do `processo/`:
  - tirar de "O que sobra no legado" os escritores portados, inclusive "Copiar para outro processo" da linha 146;
  - seção nova com os arquivos, o desenho "escrever antes do envio" e as contagens ao vivo da Tarefa 6;
  - as mudanças deliberadas:
    - caixas sem `name`;
    - escrita antes do envio, com pergunta na falha;
    - reabrir só no SEI 3;
    - copiar sem aba nova e sem abrir o editor;
    - andamento de urgência de documento continua inexistente.
  - a nota dos SEIs com módulo antigo.
- `MIGRACAO.md`: as linhas de `automaticActions` e `dialogCopyNewDoc`.
- Mapa: contagens das linhas e funções de `sei-functions-pro.js`, `sei-pro-arvore.js` e `sei-pro-visualizacao.js`, pelo
  mesmo método do plano 2 (`wc -l` e acorn).
- Ajuda:
  - DOCSNAOASSINADOS: a caixa de reabrir só no SEI 3; no 4.1 e no 5, a reabertura programada do próprio SEI.
  - REABRIRPROCESSOS: o mesmo.
  - URGENTE: o andamento "Adicionada/Removida marca de urgência no processo" ao salvar o Alterar Processo.
  - DUPLICARDOC: uma seção "Copiar para outro processo" (como usar, o que copia, que não abre o editor, o botão para abrir
    o destino).
- Um commit só de documentação.
