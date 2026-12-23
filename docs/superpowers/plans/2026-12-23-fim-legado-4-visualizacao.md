# Fim do legado, plano 4: visualização, formulários e topo

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** padrões de novo documento, paginação do histórico e aviso de cópias duplicadas saem do `sei-functions-pro.js` para TypeScript; o socorro do modal de senha sai (portado ou apagado, conforme o teste ao vivo).

**Architecture:** documento novo entra em `telas-sei/`, ao lado do `novoProcesso.ts`, reaproveitando os auxiliares dele; o histórico é mais um formulário do botão "Carregar todas as páginas" que `telas-sei/` já tem; o aviso de cópias vira content script próprio em `carregadores/`.

**Tech Stack:** TypeScript, esbuild, tsx, linkedom.

**Spec:** `docs/superpowers/specs/2026-12-22-fim-do-legado-design.md`

## Global Constraints

- O legado (`git show HEAD:dist/js/sei-functions-pro.js`) é a especificação do comportamento, salvo os defeitos abaixo.
- Nenhuma requisição ao SEI sem clique; nunca montar link do SEI; sem `innerHTML` com dado do SEI; bundles em ASCII.
- Cessão ao Módulo SEI Pro como nas demais entradas do pacote; `modulo-sei` continua passando.
- Portão de apagamento: cada função só sai se não sobrar chamador (grep em `dist/js` escrito à mão e `*/src`, e `tools/referencias-legado.mjs`).
- Um commit por tarefa; sem push; nunca commitar `package-lock.json`.

## Review Focus

- Documento de um processo restrito: o padrão "Público" não pode rebaixar um nível que o SEI já trouxe marcado.
- Usuário que nunca gravou opções: sem erro no documento externo.
- Voltar ao formulário depois de um erro de validação do SEI: não sobrescrever o que o usuário já digitou.
- Histórico aberto numa página do meio: sem linhas repetidas nem fora de ordem.
- Duas instalações do SEI Pro, uma antiga (só tem `sei-functions-pro.js`) e uma nova: continuam se reconhecendo.

---

### Task 1: padrões de documento novo em `telas-sei/`

**Files:** Create `telas-sei/src/pagina/novoDocumento.ts`; Modify `telas-sei/src/pagina/main.ts`, `telas-sei/src/modelo/opcoes.ts`, `novoProcesso.ts` (exportar o que for reaproveitado); Test em `telas-sei/tests/`.

**Interfaces:** Produces `recursoNovoDocumento(c: Contexto, agora?: () => Date): void`; `ConfigTelas.novoDocumento { ligado, publico, numero, observacoes, especificacao, formato: string, dataDeHoje, sigilo }`.

Regras (de `setNewDocDefault`):
- Só com `form#frmDocumentoCadastro`; `#txtProtocoloDocumentoTextoBase` perde o `maxlength`; o resto só com `newdocdefault` ligada (ausente = ligada).
- Interno (`action` contém `acao=documento_gerar&acao_origem=documento_gerar&arvore=1`): nível público, `#txtNumero` (só se visível) = `newdocname`, `#txaObservacoes`, `#txtDescricao`, hipótese legal (`newdocsigilo` = `hipotese|nivel`).
- Externo (`acao=documento_receber&acao_origem=documento_receber&arvore=1`): o mesmo, mais formato (`digitalizado_N` clica `#optDigitalizado` e põe `N` em `#selTipoConferencia`; senão clica `#optNato`; ausente = nato) e, com `newdoctoday` (ausente = ligada), `#txtDataElaboracao` = hoje `DD/MM/AAAA`.
- Defeito corrigido: `#optPublico` só com `newdocnivel` **gravada** como verdadeira, e nunca quando Restrito ou Sigiloso já vier marcado.
- Campo de texto, data ou seleção já preenchido não é sobrescrito.

- [ ] Testes que falham (interno, externo digitalizado e nato, opções ausentes, nível já restrito, campo preenchido, opção desligada, fixture `sei-nucleo/tests/fixtures/sei41/documento_externo_receber.html`) → implementar → passam.
- [ ] Commit `feat(telas-sei): padroes de documento novo em TS`.

### Task 2: histórico em página única

**Files:** Modify `telas-sei/src/modelo/paginas.ts` (`FORMULARIOS_DE_LISTA`) e o que o teste pedir em `paginacao.ts`; Test em `telas-sei/tests/`.

- `#frmProcedimentoHistorico` com `acao=procedimento_consultar_historico` ganha o botão, com `removepaginacao` ligada, dentro do quadro de visualização (conferir que `emJanelaAuxiliar` não o barra) e com a tabela `#tblHistorico`.
- [ ] Teste que falha com a fixture `sei41/historico.html` (e `historico_completo_p0/p1.html`) → implementar → passa.
- [ ] Commit `feat(telas-sei): carregar todas as paginas do historico`.

### Task 3: aviso de cópias duplicadas como content script

**Files:** Create `carregadores/src/aviso-copias/{main,aviso}.ts`; Modify `carregadores/build.mjs`, `carregadores/tests/verificar.ts`, `dist/manifest.json`; Generate `dist/js/aviso_copias.js`.

**Interfaces:** Produces `iniciarAviso(doc: Document, win: Window, runtime: { id; getURL; getManifest }, sondar: (url: string) => Promise<boolean>): void`.

- Porte fiel de `initAlertaCopiasSeiPro`…`mostrarAlertaCopiasSeiPro`: mesmos `data-spro-copias`, `sproAlertaCopiasFechado`, textos, atrasos 0/3000/10000, saída para `short_name == 'SPro'`, só no quadro do topo, cede ao módulo.
- A sonda `HEAD` tenta `js/aviso_copias.js` e, falhando, `js/sei-functions-pro.js`. O arquivo novo precisa estar em `web_accessible_resources`.
- Bloco do manifest: os mesmos `matches`/`exclude_matches` dos blocos que hoje carregam `sei-functions-pro.js` como content script no quadro do topo.
- [ ] Testes que falham (duas cópias, uma só, antiga só com o arquivo velho, fechado não volta, texto como texto) → implementar → passam.
- [ ] Commit `feat(carregadores): aviso de copias duplicadas como content script proprio`.

### Task 4: apagar do legado

**Files:** Modify `dist/js/sei-functions-pro.js`, `docs/mapa-do-legado.md`, testes afetados.

- Apagar: aviso de cópias; `initTablePaginacaoHistorico`, `cancelarPaginacaoPro`, `getTablePaginacao`, `cancelTablePaginacao`; `checkPageVisualizacao`, `setNewDocDefault`; e o que perder o último chamador (ex.: `isCopiaResponsavelVisualizacaoPro`, `getJanelaProcessoPro`, `waitLoadPro`). `loadScriptVisualizacaoPro` fica com o que ainda faz (fontes no visualizador).
- Modal de senha (`isModalAcessoAbertoPro`, `initModalNewSEISigiloso`): só depois do resultado do teste ao vivo, que o controlador informa; `fnJqueryPro` continua pondo as classes do `body`.
- [ ] Teste que falha (as funções não existem mais) → apagar → todos os pacotes afetados passam.
- [ ] Commit `refactor(legado): apaga visualizacao, historico e aviso de copias do sei-functions-pro.js`.

### Task 5: validação ao vivo (subagente próprio)

- [ ] SEI 3, 5, 6 e SP, master × branch: documento interno e externo com padrões ligados, desligados e nunca gravados; histórico com mais de uma página; aviso com duas cópias carregadas; console e requisições. Firefox no SEI 6. Integrar só com autorização do Pedro.
