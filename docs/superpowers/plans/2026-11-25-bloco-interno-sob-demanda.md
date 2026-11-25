# Bloco Interno sob demanda: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** O painel Bloco Interno mostra número e nome do bloco, com o mínimo de consultas, só por clique.

**Architecture:** A regra "em que blocos o processo está" e a parada antecipada da coleta ficam no `sei-nucleo`. O `processo/` ganha uma consulta própria do bloco (`src/blocoInterno/`), com o cofre de nomes em `chrome.storage.local`, e o painel passa a desenhar a nova fatia.

**Tech Stack:** TypeScript, esbuild, testes `tsx` sem framework (`checar`/`secao`), linkedom.

**Spec:** `docs/superpowers/specs/2026-11-25-bloco-interno-sob-demanda-design.md`

## Global Constraints

- Nenhuma consulta ao SEI sem clique do usuário.
- Nunca afirmar "Nenhum bloco" sem ter lido o histórico inteiro.
- Leitura interrompida nunca vira `HistoricoGuardado`.
- A sessão do SEI (tipo e página do histórico) é restaurada também na parada antecipada.
- Resultado vale 30 minutos (`VALIDADE_HISTORICO_MS`). Nomes não sincronizam.
- Só andamentos da unidade atual. Processo sigiloso: nada. Painel continua opcional.
- Textos exatos: `Carregar do histórico`, `Atualizar`, `Ver todos`, `bloco mais recente`, `consultado às HH:MM`, `Nenhum bloco localizado.`, `148 · CERTIDÕES 2026`, `Bloco 148` (sem nome).
- Em `dist/js` os acentos saem como `\uXXXX`; não editar `dist/` à mão.
- Trabalhar no branch `feat/bloco-interno-sob-demanda`, criado a partir de `master`. Commits terminam com `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

## Review Focus

1. Inclusão e retirada do mesmo bloco no mesmo minuto: vale a ordem da lista do SEI (teste na Task 1).
2. Gantt pedindo o histórico completo durante uma consulta parcial: recebe o completo (teste na Task 2).
3. Reabrir o processo com um resultado parcial mais novo que o histórico completo guardado: fica o mais novo (teste na Task 3).
4. Consulta à lista de blocos falha ou não traz o número: aparece `Bloco N`, sem erro (teste na Task 3).
5. **Atualizar** falha: o resultado anterior continua na tela, com aviso (teste na Task 4).

## Decisões deste plano (não estavam na spec)

- Se a leitura parar no bloco e o histórico já tiver sido todo lido (processo de uma página), mostra todos os blocos achados, sem `bloco mais recente` e sem **Ver todos**.
- A leitura passiva dos nomes só grava para quem ligou o painel Bloco Interno.

---

### Task 1: Regra dos blocos por número (núcleo)

**Files:**
- Modify: `sei-nucleo/src/dominio/painelProcesso.ts:251-270`, `sei-nucleo/src/index.ts` (exportação)
- Test: `sei-nucleo/tests/verificar-painel.ts:244-258`

**Interfaces:**
- Produces: `interface BlocoDoHistorico { numero: string; descricao: string }` e `blocosDoHistorico(andamentos: Andamento[], siglaUnidade: string): BlocoDoHistorico[]` (andamentos na ordem do SEI, mais recente primeiro; saída na mesma ordem). `blocoInternoDoHistorico` continua existindo até a Task 3.

- [ ] **Step 1: Escrever os testes** (novo bloco, ao lado do atual)

```ts
secao("blocosDoHistorico: o primeiro evento de cada numero decide");
const and = (unidade: string, descricao: string) => ({ data: "01/10/2026 09:00", unidade, usuario: "x", descricao });
const nums = (l: ReturnType<typeof and>[]) => blocosDoHistorico(l, "TESTE").map((b) => b.numero).join();
checar("retirada de um bloco nao apaga o outro", nums([and("TESTE", "Processo retirado do bloco 5"), and("TESTE", "Processo inserido no bloco 7"), and("TESTE", "Processo inserido no bloco 5")]) === "7");
checar("dois blocos, mais recente primeiro", nums([and("TESTE", "Processo inserido no bloco 9"), and("TESTE", "Processo inserido no bloco 7")]) === "9,7");
checar("mesmo minuto: vale a ordem da lista", nums([and("TESTE", "Processo inserido no bloco 5"), and("TESTE", "Processo retirado do bloco 5")]) === "5");
checar("reinsercao nao duplica", nums([and("TESTE", "Processo inserido no bloco 5"), and("TESTE", "Processo retirado do bloco 5"), and("TESTE", "Processo inserido no bloco 5")]) === "5");
checar("texto com 'interno' e descricao entre parenteses", nums([and("TESTE", "Processo inserido no bloco interno 12 (Ano 2025)")]) === "12");
checar("so a unidade pedida", nums([and("OUTRA", "Processo inserido no bloco 9")]) === "");
checar("documento em bloco de assinatura nao conta", nums([and("TESTE", "Documento 0000220 (Decreto) inserido no bloco 161")]) === "");
```

- [ ] **Step 2:** `cd sei-nucleo && npm run verificar`. Esperado: falha, `blocosDoHistorico` não existe.
- [ ] **Step 3: Implementar.** Casar `^Processo (inserido no|retirado do) bloco\D*?(\d+)`; guardar os números já decididos num `Set`.
- [ ] **Step 4:** `npm run verificar && npm run tipos`. Esperado: tudo `ok`.
- [ ] **Step 5: Commit** `feat(nucleo): blocos do processo decididos por numero de bloco`

---

### Task 2: Parada antecipada da coleta (núcleo)

**Files:**
- Modify: `sei-nucleo/src/dominio/historico.ts` (`OpcoesColeta`, `OpcoesPercurso`, `lerSemMexer`, `percorrerSozinho`, `coletarHistorico`)
- Test: `sei-nucleo/tests/verificar-historico2.ts` (usa `seiFalso`, `PAGINAS`, `LINK`)

**Interfaces:**
- Produces: `OpcoesColeta.pararQuando?: (lidos: Andamento[]) => boolean`. Chamada depois de cada página com tudo o que já foi lido. Parou antes do fim: `completo: false`. `coletarHistoricoDaArvore` a repassa sem mudança de assinatura.

- [ ] **Step 1: Escrever os testes**

```ts
secao("coletarHistorico: parada antecipada");
const achou = (l: Andamento[]) => l.some((a) => a.descricao.startsWith("Processo inserido no bloco"));
{
  const { sei, estado, reqs } = seiFalso(PAGINAS);
  const r = await coletarHistorico(sei, LINK, { pararQuando: achou });
  checar("para na pagina 0", !r.completo && r.andamentos.length === 100 && !reqs.includes("POST P/1"), reqs);
  checar("4 requisicoes e sessao restaurada", reqs.join("|") === "GET R/0|GET R/0|POST P/0|POST R/0" && estado.tipo === "R", reqs);
}
{
  const { sei, reqs } = seiFalso(PAGINAS, { tipo: "P", pagina: "0" });
  const r = await coletarHistorico(sei, LINK, { pararQuando: achou });
  checar("sessao ja no completo: um GET so", !r.completo && reqs.join("|") === "GET P/0", reqs);
}
{
  const r = await coletarHistorico(seiFalso(PAGINAS).sei, LINK, { pararQuando: () => false });
  checar("nunca parou: le tudo e e completo", r.completo && r.andamentos.length === 150);
}
{
  const { sei } = seiFalso(PAGINAS);
  const [parcial, inteiro] = await Promise.all([coletarHistorico(sei, LINK, { pararQuando: achou }), coletarHistorico(sei, LINK)]);
  checar("pedido completo nao recebe a parcial", !parcial.completo && inteiro.completo && inteiro.andamentos.length === 150);
}
```

- [ ] **Step 2:** `npm run verificar`. Esperado: FALHA em "para na pagina 0".
- [ ] **Step 3: Implementar.** `lerSemMexer` também devolve a primeira tela quando `pararQuando(itens)`; `percorrerSozinho` testa após a página 0 e dentro do laço, dentro do `try` (o `finally` restaura). Em `coletarHistorico`, a coleta com `pararQuando` usa a chave `chaveDaColeta(...) + "|parcial"`, mas entra numa coleta completa já em curso se houver; pedido completo nunca entra numa parcial.
- [ ] **Step 4:** `npm run verificar && npm run tipos`. Esperado: tudo `ok`.
- [ ] **Step 5: Commit** `feat(nucleo): coleta do historico com parada antecipada`

---

### Task 3: Consulta do bloco e cofre de nomes (processo)

**Files:**
- Create: `processo/src/blocoInterno/consulta.ts`, `processo/src/blocoInterno/nomes.ts`, `processo/tests/verificar-bloco-interno.ts` (registrar em `tests/verificar.ts`)
- Modify: `processo/src/modelo/dados.ts` (`DadoBlocoInterno`), `processo/src/modelo/loja.ts`, `processo/src/gantt/coleta.ts:49-73`, `processo/src/pagina/contexto.ts`, `processo/src/pagina/leituras.ts:83-85`, `processo/src/capa/vista.ts:167-168`
- Modify: `sei-nucleo/src/dominio/painelProcesso.ts` e `src/index.ts` (remover `blocoInternoDoHistorico` e os testes dele)
- Test: também ajustar `tests/verificar-gantt.ts` e `tests/verificar-capa.ts`

**Interfaces:**
- Consumes: `blocosDoHistorico` (Task 1), `pararQuando` (Task 2), `listarBlocos(sei, "interno")` de `@nucleo/dominio/blocos`.
- Produces:
  - `interface DadoBlocoInterno { blocos: { numero: string; nome?: string }[]; completo: boolean; coletadoEm: number }`. Sem consulta: `{ blocos: [], completo: false, coletadoEm: 0 }`.
  - `textoDoBloco(b): string` → `"148 · CERTIDÕES 2026"` ou `"Bloco 148"`.
  - `nomes.ts`: `interface NomesDeBlocos { ler(): Promise<Record<string, string>>; consultar(): Promise<Record<string, string>> }`; `chaveNomesDeBlocos(host, unidadeId)` → `` `processo-blocos/${host}|${unidadeId}` ``; `guardarNomes(area, chave, blocos: { numero: string; descricao: string }[]): Promise<void>` (junta com o que há, ignora descrição vazia, engole falha do storage).
  - `ContextoProcesso.nomesDeBlocos: NomesDeBlocos`; `DepsContexto.areaBlocos?: Area` (`main.ts` passa `areaChrome(chrome.storage.local, "local")`).
  - `consulta.ts`: `consultarBlocoInterno(ctx, o?: { todos?: boolean; atualizar?: boolean; aoProgresso?: (feito: number, total: number) => void }): Promise<void>` (publica a fatia `blocoInterno`; lança se não der para afirmar nada).
  - `LojaProcesso.lerGuardada<T>(n: NomeFatia): Promise<T | undefined>` (memória, senão cache persistente).

Ordem de `consultarBlocoInterno`:
1. Sigiloso: `ProcessoSigilosoErro`.
2. Histórico completo válido e sem `atualizar`: deriva dele, sem rede de histórico.
3. `todos`: `obterHistorico(ctx, { forcar: atualizar })`.
4. Senão: `coletarHistorico` com o cache como base e `pararQuando: (l) => blocosDoHistorico(l, sigla).length > 0`. Completo: guarda o histórico e publica todos. Incompleto com bloco: publica só `blocos[0]`, `completo: false`. Incompleto sem bloco: lança.
5. Se algum bloco publicado não tem nome: `nomesDeBlocos.consultar()` uma vez e republica; falha é ignorada.

`obterHistorico` (Gantt e capa) e `restaurarBlocoInterno` publicam com `nomesDeBlocos.ler()` apenas, nunca `consultar()`.

- [ ] **Step 1: Escrever os testes** em `verificar-bloco-interno.ts`, com um contexto falso como o `falso()` de `verificar-gantt.ts` (coletor que anota `pararQuando`, `nomesDeBlocos` que conta chamadas). Asserções:

| Cenário | Esperado |
|---|---|
| coletor parcial com bloco 148 e 40; nome de 148 desconhecido | `blocos` = só 148 com nome, `completo: false`, `consultar` chamado 1 vez, `lerHistorico()` continua `null` |
| nome já em `ler()` | `consultar` não é chamado |
| `consultar` rejeita | `blocos[0].nome` ausente, a promessa resolve |
| `consultar` sem o número | idem |
| coletor completo sem blocos | `blocos: []`, `completo: true`, histórico guardado |
| coletor incompleto sem blocos | lança; fatia não vira `pronto` |
| histórico completo válido, sem `atualizar` | coletor não é chamado |
| o mesmo com `atualizar: true` | coletor chamado com `cache.hash` do guardado |
| `todos: true` depois de parcial | coletor sem `pararQuando`; `completo: true` com os dois blocos |
| sigiloso | lança, coletor não chamado |
| parcial com `coletadoEm` maior que o do histórico guardado; contexto novo na mesma área chama `restaurarBlocoInterno` | fatia mantém o resultado parcial |
| `restaurarBlocoInterno` com nome desconhecido | `consultar` não é chamado |
| `guardarNomes` duas vezes, a segunda com descrição vazia | nomes anteriores preservados |
| `textoDoBloco({numero:"148",nome:"CERTIDÕES 2026"})` | `"148 · CERTIDÕES 2026"` |

Em `verificar-capa.ts`: fatia nova mostra `textoDoBloco` dos blocos unidos por `"; "`; fatia antiga `{ descricao: "Bloco 12" }` continua mostrando `"Bloco 12"`.

- [ ] **Step 2:** `cd processo && npm run verificar`. Esperado: falha, módulo `../src/blocoInterno/consulta` não existe.
- [ ] **Step 3: Implementar** conforme as interfaces. O padrão de `nomesDeBlocos` sem `areaBlocos`: `ler` devolve `{}` e `consultar` consulta sem gravar.
- [ ] **Step 4:** `npm run verificar` e `npm run tipos` em `processo/` e `sei-nucleo/`. Esperado: tudo `ok` (o painel ainda lê o formato antigo só até a Task 4; se o `tipos` apontar o painel, fazer ali a troca mínima para `textoDoBloco`).
- [ ] **Step 5: Commit** `feat(processo): consulta do bloco interno com nome e parada no primeiro`

---

### Task 4: Painel (Atualizar, Ver todos)

**Files:**
- Modify: `processo/src/pagina/paineis/blocoInterno.ts` (reescrever, inclusive o comentário do topo), `processo/src/pagina/contexto.ts:50-55,153-165`
- Test: `processo/tests/verificar-paineis.ts:555-660`

**Interfaces:**
- Consumes: `consultarBlocoInterno`, `textoDoBloco`, `DadoBlocoInterno` (Task 3).
- Produces: `aoPedirBlocoInterno(o?: { todos?: boolean; atualizar?: boolean; aoProgresso?: (feito: number, total: number) => void }): Promise<boolean>` substitui `aoPedirHistorico` em `ContextoProcesso` e `DepsContexto`.

Estados:

| Dado | Corpo | Ações |
|---|---|---|
| sem consulta, vencido ou no formato antigo | nada | `Carregar do histórico` |
| parcial | bloco copiável; `bloco mais recente · consultado às HH:MM` | `Atualizar`, `Ver todos` |
| completo com blocos | um por linha, copiáveis; `consultado às HH:MM` | `Atualizar` |
| completo sem blocos | `Nenhum bloco localizado.`; `consultado às HH:MM` | `Atualizar` |

Durante a consulta o link clicado fica desabilitado com `Carregando…` / `Carregando… página x de y`; na falha volta e aparece `Não foi possível carregar o histórico do processo.`

- [ ] **Step 1: Atualizar os testes** do painel: uma asserção por linha da tabela (textos exatos); clique em `Atualizar` chama o gancho com `{ atualizar: true }` (e `todos: true` se o dado atual é completo); `Ver todos` chama com `{ todos: true }`; `Atualizar` com coletor que lança mantém o bloco na tela e mostra o aviso; desenhar o painel não chama coletor nem `consultar`.
- [ ] **Step 2:** `npm run verificar`. Esperado: FALHA nas asserções novas.
- [ ] **Step 3: Implementar** o painel e o gancho. Reusar `linha`, `copiavel`, `nota` e a classe `spro-p-link discreto`.
- [ ] **Step 4:** `npm run verificar && npm run tipos`. Esperado: tudo `ok`.
- [ ] **Step 5: Commit** `feat(processo): painel do bloco interno com Atualizar e Ver todos`

---

### Task 5: Nomes aprendidos da lista de blocos internos

**Files:**
- Modify: `sei-nucleo/src/dominio/blocos.ts` (exportar `lerBlocos`), `processo/src/blocoInterno/nomes.ts`, `processo/src/pagina/main.ts`
- Test: `processo/tests/verificar-bloco-interno.ts`

**Interfaces:**
- Consumes: `lerBlocos(p: Pagina, tipo: TipoBloco): Bloco[]`, `guardarNomes`, `chaveNomesDeBlocos` (Task 3).
- Produces: `capturarNomesDaLista(pagina: Pagina, area: Area, chave: string): Promise<number>` (quantos nomes leu; não faz requisição).

- [ ] **Step 1: Escrever o teste** com `paginaSintetica` (`sei-nucleo/tests/util`): `#tblBlocos` com cabeçalho `Número | Estado | Geradora | Descrição` e duas linhas com checkbox `value` 148 e 40, a segunda sem descrição. Esperado: devolve `1`; a chave guarda `148` → `CERTIDÕES 2026` e não tem `40`. Página sem a tabela: devolve `0` e não grava.
- [ ] **Step 2:** `npm run verificar`. Esperado: falha, função não existe.
- [ ] **Step 3: Implementar.** Em `main.ts`, quando `acao=bloco_interno_listar` na URL do quadro, com o DOM pronto, painel `bloco_interno` habilitado e `painelLigado`: capturar com `paginaDe(document)` e a unidade de `lerUsuarioEUnidade(document)`; erro só vai para `console.warn`.
- [ ] **Step 4:** `npm run verificar && npm run tipos`. Esperado: tudo `ok`.
- [ ] **Step 5: Commit** `feat(processo): nomes dos blocos lidos da lista que o usuario abre`

---

### Task 6: Documentação, build e prova no SEI

**Files:**
- Modify: `pages/INFOARVORE.md` (linha "Bloco Interno" e um parágrafo: o clique, `bloco mais recente`, `Ver todos`, bloco concluído sem nome), `processo/README.md` (seção "Bloco Interno", linha ~300)
- Modify (gerados): `dist/js/init_processo_arvore.js`, `dist/js/init_processo_capa.js`

- [ ] **Step 1:** Escrever a documentação.
- [ ] **Step 2:** `cd sei-nucleo && npm run verificar && npm run tipos`; `cd ../processo && npm run build && npm run tipos`. Esperado: sem `FALHA`, dist atualizado.
- [ ] **Step 3: Prova no SEI SP de treinamento (4.1.5)**, com a extensão de `dist/`, um bloco interno criado para o teste e um processo de teste:
  - o texto dos andamentos de inclusão e retirada casa com a regra;
  - o número do andamento é o da lista de blocos internos, e o nome aparece certo;
  - bloco de reunião: anotar que texto gera (se for igual ao interno, registrar e levar ao autor);
  - contar as requisições na aba Rede e comparar com a tabela da spec;
  - incluir depois da consulta e usar **Atualizar**;
  - o "Consultar Andamento" continua no tipo e na página de antes;
  - abrir o processo não dispara consulta.
- [ ] **Step 4:** Repetir no SEI 5 se houver ambiente disponível; se não, registrar como não testado.
- [ ] **Step 5:** Anotar os resultados no `processo/README.md`.
- [ ] **Step 6: Commit** `docs(processo): bloco interno sob demanda, build e prova ao vivo`

`pages/HISTORICO.md` fica para o release.
