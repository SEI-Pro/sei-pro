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

## Situação em 09/12/2026 (master + correções do SEI 3)

Execução completa: 112 passaram, 36 falharam, 5 pulados. Corrigidos e conferidos ao vivo nesta rodada: grade com largura
toda, Termo de Abertura reconhecido, botões do editor sem `base64image`, excluir, assinar e dar ciência em lote, Documentos
em Lote com processo novo por linha, aviso de atribuição, endereço amigável e anotação pela árvore.

Falhas em aberto, por causa provável:

1. **jQuery da página trocado (produto, intermitente).** `js/init.js` injeta o jQuery 3.7.1 no mundo da página do SEI 3 e,
   noutra requisição, `jquery-preservar-plugins-pro.js`. Entre os dois, `$` fica sem os plugins do SEI; se o SEI monta o
   menu nesse intervalo: `$(...).smartmenus is not a function`. Derruba os testes "sem erros de página" (árvore,
   configurações, editor, ferramentas, pesquisa, visualização) e talvez o Menu Suspenso e as caixas Chosen.
2. **Unidade poluída pelos próprios testes (ambiente).** A unidade TESTE acumulou centenas de processos (`grade 455 x
   nativas 2+100`); a maior parte das falhas do Controle (filtros, barra, demandas, histórico, link permanente, Processos
   em Lote, pesquisa rápida, remover paginação, visão detalhada) é tempo esgotado ou contagem. Reavaliar com a unidade
   limpa antes de tratar como defeito.
3. **Contraste do Estilo Avançado** (claro na visualização do processo, escuro no Controle) abaixo de 3:1.
4. **Árvore:** menu e ícones rápidos (tempo esgotado), redimensionar a árvore (a coluna não alarga com nome comprido).
5. **Editor:** Formatar Imagem pelo menu de contexto (clique sem efeito); o teste do Modelo limpo precisa revisão (o botão é
   do SEI 5).
6. **Alterar nível de acesso em lote:** com o SEI 3 sem hipóteses legais, o app exige hipótese para Restrito.
7. **Pesquisa:** Baixar Lista não dispara o download.
8. **Intermitentes:** Verificar Hashcode (diálogo não abriu), Autopreencher senha no login do SIP, Termo de Abertura
   (passa isolado, 4 de 4).
