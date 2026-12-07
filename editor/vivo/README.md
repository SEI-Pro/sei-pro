# vivo/ — validação ao vivo (CDP) dos recursos do editor

Scripts para validar um recurso no **CK4 (SP treinamento)** e no **CK5 (ANTAQ)** com o Chrome for Testing; sem o login do
autor, o CK5 é o **`sei5-local`** (SEI 5.0, http://localhost:8800/sei) e o CK4 do SEI 3 é o **`sei3-local`** (SEI 3.1,
CKEditor 4.5, http://localhost:8310/sei), ambos com `teste`/`teste`. Nada aqui roda nos testes automatizados
(`npm run verificar`); é ferramenta de quem porta um recurso.

## Uma vez por sessão

1. Chrome for Testing (versão do seu Chrome) e perfil próprio: `SPRO_CFT=<executável> SPRO_PERFIL=<pasta> nohup node vivo/daemon.cjs > /tmp/spro-daemon.log 2>&1 &`
   (porta 9444; nunca use o Chrome de outra sessão; nunca duas cópias do SEI Pro no mesmo navegador).
2. SP: `SEI_SP_USUARIO`/`SEI_SP_SENHA` (conta de teste, ver memória `reference_sei_sp_treinamento`); `abrirEditorSp()` de
   `ambientes.cjs` abre o documento de teste no editor. ANTAQ: o login Microsoft é do autor; deixe aberto o editor do
   Despacho-MINUTA de teste (processo 50300.018905/2018-67, documento 3385255).

3. SEIs locais: a extensão precisa de uma cópia do `dist` em que cada padrão `*://*.br/...` de `matches`,
   `exclude_matches` e `web_accessible_resources` ganha o equivalente exato `*://localhost/...` (nunca padrões largos: o
   script do Controle passaria a rodar no iframe oculto). Um Chrome por SEI local (os dois dividem os cookies de
   `localhost`), cada um com `SPRO_PORTA` próprio. Os dois montam o **módulo** SEI Pro, e com ele a extensão cede:
   `editorLocal()` de `ambientes.cjs` tira o módulo do HTML do editor (CDP Fetch, só naquela aba de teste).

Nenhum script daqui traz o Chrome de teste para a frente: isso tira o foco do sistema de quem trabalha em outra janela (e
o que essa pessoa digita cai no editor de teste). Todos usam `trazerParaFrente` de `lib.cjs`, que só chama `bringToFront`
com `SPRO_FOCO=1` (o comportamento antigo), e o `rodarEm` liga a emulação de foco do CDP (`emularFoco`), que basta para o
`CKEDITOR.currentInstance` do CK4.

## Suíte do núcleo

    SPRO_PORTA=<porta> node vivo/suite.cjs nucleo <sp|antaq|local> [boot,barra,colar,atalho,caixa,campos,escrita,menuia,escuro]

Boot (atributo com `nucleo`, monólito e adapter fora, barra em segundos com IA e Estilo Avançado), clique real em cada
botão da barra nos temas claro e escuro (efeito esperado por classe em `sondas/nucleo.cjs`), colar imagem, atalho de
estilo e caixa de seleção (CK4), campos dinâmicos, escrita interativa `#` e `@` (`SPRO_UNIDADE`, padrão `TES`), menu
"Inteligência artificial" abrindo o painel do agente (CK4), tema escuro sem "documento alterado" e console sem
`[SEIPro] ... falhou` nem `ReferenceError`. O que não se aplica ao ambiente sai como `N/A`, com o motivo.
A barra é conferida contra o `CATALOGO` de verdade (`src/nucleo/barra/catalogo.ts`, compilado na hora pelo esbuild,
com as condições `quando` avaliadas com o ambiente lido na página e as regras de grupo/âncora de `montar.ts`): botão
esperado e ausente é falha, botão fora da lista também. Botão liga/desliga não passa com "qualquer mudança": exige os
estados nomeados em `ESPERADO` (`botao:on`, `classe:+X`, `ls:+chave`, `dom:+marca`, `fala:start`), e botão de painel
exige o painel certo. A legística precisa enumerar o parágrafo "art." do texto de teste (`span.legis.art`), com o recurso
TS `legistica` no `data-seipro-editor-ts` (o botão só existe no CK4); a revisão
digita uma letra de verdade sobre a palavra selecionada e precisa das marcas de apagado e inserido (e da classe
`.reviewSeiPro` onde o editor guarda classe em `<span>`); o ditado precisa chamar `start()` do reconhecimento de voz
(espião no protótipo, só no Chrome de teste, sem microfone). Estado que depende de um fato do editor (`soCom`: corpo
em iframe, classe em `<span>`) vira N/A com o motivo só quando o fato, lido na página, não vale. O
`@TES` só vira N/A quando a própria consulta da escrita (o autocompletar do Enviar Processo) volta com 0 unidades.
`SPRO_VERBOSO=1` imprime também os itens que passaram, com o detalhe (tempo da barra, contagens), para guardar como
evidência. A suíte liga a emulação de foco do CDP: sem ela, quando a janela do Chrome perde o foco do sistema, o CK4
fecha o menu de contexto e os painéis no blur e os cliques dão falso negativo. O painel do agente é conferido no service
worker (acordado pelo CDP se estiver dormindo): `painelAba` no `storage.session` e o retorno do `sidePanel.open`.

## Por recurso

    node vivo/preparar.cjs reinstalar <id-do-recurso>

Reinstala a extensão, **recarrega cada editor 2 vezes** (o 1º carregamento depois de reinstalar usa o content script antigo
e roda o legado) e falha se o `data-seipro-editor-ts` não contiver o id. Depois use `rodarEm(pagina, fn)` de
`cenario.cjs` (a `fn` roda na página e lê `window.__spro`; a mesma API nos dois editores: `definirHtml`, `cursorEm`,
`selecionarTexto`, `obterHtml`, `desfazer`).

## Armadilhas

- SP: a sessão cai com facilidade (o primeiro clique num processo pode devolver a tela de login); relogue e feche o modal
  "Novidades" com Esc.
- CK5: o cursor do model fica na raiz focada; `focus()` na editável do corpo ANTES da seleção nativa. Selecionar por
  `model.change(setSelection)` e depois focar faz o CK5 reler o cursor antigo.
- Nada é salvo pelos testes (só edição em memória); recarregar a página descarta.
- sei3-local: a base não traz cargo de assinatura e o modal de assinar vem vazio. Para assinar (ex.: gerar certidão),
  cadastre no banco local (container `sei3-local-db-1`, base `sei`): `INSERT INTO assinante (id_assinante, cargo_funcao)
  VALUES (1, 'Servidor de Testes'); INSERT INTO seq_assinante (id) VALUES (1); INSERT INTO rel_assinante_unidade (id_unidade,
  id_assinante) VALUES (110000834, 1);` (110000834 = unidade TESTE). Depois, o cargo "Servidor de Testes" aparece no modal.
