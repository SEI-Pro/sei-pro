# e2e da extensão no SEI 3 local

Testes ao vivo da extensão (`dist/`, sem o módulo SEI Pro) no SEI 3.1.7 do `sei3-local` (`http://localhost:8310/sei`, teste/teste),
cobrindo as funcionalidades do README e os relatos de usuários do SEI 3.

## Como rodar

```sh
cd modulo-sei
./tests/e2e-sei3/rodar.sh                                     # tudo (cerca de 40 min)
./tests/e2e-sei3/rodar.sh ferramentas.spec.ts -g "excluir"    # um teste
```

`rodar.sh` segura uma trava (`/tmp/seipro-e2e-sei3.lock`): duas execuções ao mesmo tempo com o mesmo usuário derrubam a
sessão uma da outra. Resultados em `saida/e2e-sei3-resultados/`.

## Truques do ambiente (`apoio.ts`)

- O `sei3-local` tem o módulo SEI Pro montado. O filtro de rotas tira a injeção dele do HTML (`semModulo`), senão a
  extensão cede ao módulo. A requisição que vem de um redirecionamento (POST → 302, como o Salvar do Iniciar Processo)
  não passa pelo filtro do Playwright: `recarregarSemModulo` recarrega essa página por GET.
- O Chromium headless suprime o `confirm()` dos content scripts: `responderDialogos` o responde pelo CDP nos mundos
  isolados.
- O `locator.click()` não acerta botões dentro dos quadros da árvore e da visualização: clicar pelo DOM
  (`frame.evaluate(() => setTimeout(() => el.click(), 0))`).
- No SEI 3 a barra da visualização vem do nó **selecionado** na árvore: para voltar à barra do processo é preciso
  clicar a raiz da árvore (`visualizacaoDoProcesso`), navegar não basta.
- O banco precisa de `imagem_formato` preenchida (jpg, png, gif) para o botão de imagem do CKEditor.

- O mouse e o teclado do Playwright às vezes não chegam à aba do SEI (nem ao `window`): clicar e disparar teclas pelo
  DOM (`setTimeout(() => el.click(), 0)`, `dispatchEvent(new KeyboardEvent(...))`), inclusive no login e no Salvar.
- A página que chega por redirecionamento logo depois do login vem com o módulo do `sei3-local`. O container monta o
  pacote do módulo de `.claude/worktrees/feat+modulo-sei/modulo-sei/saida/seipro`. Para ele servir o `dist/` atual:
  `cd modulo-sei && npx tsx build.mjs --saida "<repo>/.claude/worktrees/feat+modulo-sei/modulo-sei/saida"`.
- Os testes criam processos e não os concluem: a unidade TESTE acumula centenas, e a grade e a visão detalhada ficam lentas
  e com contagens diferentes. Para limpar, concluir no banco os antigos e deixar os mais recentes (feito em 10/12/2026; os
  `id_atividade` alterados estão em `e2e_conclusao_backup`, para desfazer).

## Situação em 10/12/2026

Execução completa final: 147 passaram, 2 falharam, 6 pulados (20 min). As 2 (grade 3 contava antes de a grade terminar de
ler a 2ª página; caixas com busca procuravam select com 2+ opções onde a base não tem) foram corrigidas no teste e passam
isoladas. Antes desta rodada: 112 passaram e 36 falharam. Corrigido no produto:

1. **jQuery da página trocado.** O `init.js` injeta primeiro `jquery-preservar-plugins-pro.js`, que agora é um gancho no
   `window.jQuery`: no instante em que o jQuery 3.7.1 se atribui, os plugins do jQuery da página (`smartmenus`, `collapse`)
   passam para ele. Fim do `$(...).smartmenus is not a function`. A causa no teste era o módulo 3.9.7 do container, que
   injeta o 3.7.1 antes do DOMContentLoaded e sem o gancho: quem usa o módulo 3.9.7 no SEI 3 tem o mesmo erro.
2. **Contraste do Estilo Avançado** (`* { color }` do SEI 3 anulava a herança no escuro; `--spro-fraco` mais escuro).
3. **Redimensionar a árvore** no layout clássico do SEI 3 (`setSizeIframeClassicoPro`).
4. **Restrito sem hipótese legal.** O SEI marca a hipótese como obrigatória com `infraLabelObrigatorio` no rótulo
   `lblHipoteseLegal` (parâmetro `SEI_HABILITAR_HIPOTESE_LEGAL` = 2). O núcleo (`hipoteseObrigatoria`) e as Ações em Lote
   só a exigem nesse caso; o `sei3-local` e o `sei5-local` estão com 0.
5. **Marcar como não visualizado enviava o processo para outra unidade.** A busca de unidades do Enviar Processo do SEI 3
   não oferece a própria unidade; `resolverUnidade` aceitava a única opção (TESTE → TESTE2). Agora uma sigla só vale com
   casamento exato e o Controle para no primeiro processo, com aviso.
6. **Menu "Pesquisar Link Permanente"** esperava o atributo do pacote Processos em Lote (`telas-sei/src/pagina/menu.ts`).

Testes atualizados (estavam desatualizados ou dependiam do clique do Playwright): barra do Controle (`data-spro-acao` em
vez de `data-spro-click`), painéis Monitorados e Demandas e apps de Link Permanente e Processos em Lote (iframes da
extensão), anotações (redirecionamento com o módulo), ordenar/filtrar (o tablesorter do Controle saiu; testado em Tipos de
Contato), Hashcode (`dialog.spro-dialogo`), Baixar Lista, Formatar Imagem, Modelo limpo e Termo de Abertura.

Em aberto:

- **Reabertura programada** e **Base de Conhecimento** pulam: o SEI 3.1.7 local não tem `#txtPrazoReaberturaProgramada`
  e a base está vazia.
- **grade 8** (visão detalhada) depende do volume de processos da unidade: a grade só desenha uma janela de linhas.
