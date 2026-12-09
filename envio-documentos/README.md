# envio-documentos

Envio de documentos externos ao processo, em TypeScript, sem Dropzone e sem iframe oculto. Substitui o `dropzone.min.js` e o
motor de upload do legado (`sei-pro-arvore.js`, `sei-pro.js`, `sei-functions-pro.js`), apagados no plano 5 do item 4
(09/12/2026). Todo o trabalho com o SEI está no `sei-nucleo` (`receberDocumentoExterno`); aqui ficam a fila, a janela e as
duas portas de entrada.

## Duas portas, uma função

| Onde | O que o usuário faz | Como começa |
| --- | --- | --- |
| Quadro da árvore do processo (`acao=procedimento_visualizar`, dentro de outro quadro) | Arrasta arquivos sobre a árvore, ou usa o item "Enviar Documento Externo" do menu do processo | Aparece "Solte aqui os arquivos para enviar" (some com Esc, ao sair ou ao soltar). Soltar abre a janela de envio no documento de topo. O item do menu dispara o evento `seipro-envio-abrir` (do `processo/`), que abre o seletor de arquivos |
| Controle de Processos (janela de topo com `#tblProcessosRecebidos`, `#tblProcessosGerados` ou `#tblProcessosDetalhado`) | Marca processos e clica em "Enviar documentos em processos" | O botão só aparece com processo marcado. A janela lista os processos (confirmação); os arquivos entram por "Adicionar arquivos" ou soltos na janela |

Age só com a opção `uploaddocsexternos` ligada (padrão do legado: ligada). Com o Módulo SEI Pro a cópia da extensão cede
(`extensaoDeveCeder`); a marca `data-seipro-envio-documentos` no `<html>` do quadro da árvore diz ao `processo/` que o
pacote está ativo.

## O que acontece por baixo (o mesmo que o usuário faria à mão)

`receberDocumentoExterno` (em `sei-nucleo/src/dominio/documentoExterno.ts`), por arquivo:

1. `acaoNaArvore(arvore, "documento_escolher_tipo")`: o link assinado sai da árvore que o quadro já tem na tela. Nada é
   pedido ao SEI antes de o usuário confirmar o envio.
2. GET da tela de tipos; se ela não oferece "Externo" e abriu filtrada, um POST do próprio formulário com `hdnFiltroSerie=T`.
3. SEI 3: segue o link `documento_receber`; SEI 4.1 e 5: POST do formulário com `hdnIdSerie=-1`.
4. Lê da própria tela o endereço do upload (`new infraUpload(...)`), as extensões aceitas (`arrExt`), o usuário e a unidade
   que o SEI usa no anexo. Recusa antes de subir extensão ou tamanho que o órgão não aceita.
5. Escolhe o tipo (nome do arquivo, `newdocname`, "Anexo", único) ou **pergunta ao usuário antes de subir**.
6. Upload multipart (`Http.enviarArquivo`, XHR por causa do progresso), `hdnAnexos` em ISO-8859-1 e POST do formulário de
   cadastro. Sucesso = URL final com `acao_origem=documento_receber` e `acao=arvore_visualizar|procedimento_visualizar`; o `id_documento` da URL é lido quando existe, mas não é exigido.

Controle: cada processo abre pelo `href` da própria linha (`abrirArvoreDoLink`: GET de `procedimento_trabalhar` e do `src`
do `#ifrArvore`, o mesmo que o clique do usuário), um por vez e só depois da confirmação. Falha de um processo não para a
fila: ele continua marcado e entra no resumo; sucesso desmarca. O tipo escolhido para um arquivo vale nos demais processos.

## Opções legadas lidas (`modelo/opcoes.ts`)

`uploaddocsexternos`, `sortbeforeupload` (com mais de um arquivo, a janela espera o botão "Enviar documentos" para o usuário
reordenar; senão começa ao soltar), `newdocname`, `newdocformat` (digitalizado e tipo de conferência), `newdocnivel` e
`newdocsigilo` (hipótese legal e nível).

## Arquivos

- `src/modelo/`: `opcoes.ts`, `fila.ts` (ordem, remoção, tipo lembrado, estado por arquivo), `resumo.ts` (textos do resultado)
- `src/envio/`: `executor.ts` (um processo, N arquivos), `controle.ts` (fila de processos)
- `src/pagina/`: `main.ts`/`iniciar.ts` (entrada), `arvore.ts` (queda de arquivos), `controle.ts` (botão e seleção),
  `janela.ts` (modal no topo), `estilo.css`/`estilo.ts`
- `tests/`: `verificar-modelo.ts`, `verificar-envio.ts` (núcleo falso), `verificar-pagina.ts` (linkedom, fixtures reais da
  árvore e do Controle do `sei-nucleo`)

## Comandos

- `npm install`
- `npm run verificar`: testes (tsx + linkedom)
- `npm run tipos` e `npm run checar`: TypeScript e biome
- `npm run build`: verifica e gera `../dist/js/init_envio_documentos.js` (só ASCII; o arquivo gerado vai no commit)

## Validação ao vivo (09/12/2026)

SEI 5.0 local (`:8800`) e SEI 3.1 local (`:8310`), Chrome for Testing próprio, só a cópia local do `dist`, nenhum envio no
SEI SP (ambiente compartilhado). Cada cenário enviou um PDF de 193 bytes e conferiu o resultado pelas telas do SEI:

- **Árvore** (arrastar e soltar), 1 documento. SEI 5: 6 requisições (`documento_escolher_tipo` GET e POST, `documento_receber`
  GET, `documento_upload_anexo` POST, `documento_receber` POST e `arvore_visualizar` GET). SEI 3: 5 (sem o POST de escolha de tipo).
- **Controle de Processos** (2 processos marcados, botão, confirmação): por processo, 2 para abrir pelo link da linha
  (`procedimento_trabalhar` e `procedimento_visualizar`) mais as do envio: 8 no SEI 5 e 7 no SEI 3. As duas caixas saem
  desmarcadas; nada acontece antes do clique de confirmação.
- A resposta real do upload no SEI 5 é `idhex32#nome#mime#tamanho#data#` (a validação aceita esse formato, medido ao vivo).
- Documento criado: tipo "Ata", data de elaboração igual à data do arquivo (03/11/2026), nível 0 (público), nome do arquivo no
  anexo. Console sem `[SEIPro] ... falhou` e sem erro (`ruins: []`).
- Os documentos de teste do SEI 5 foram excluídos e as árvores voltaram ao estado anterior. No SEI 3 a árvore só oferece
  "Cancelar documento" para documento externo (sem "Excluir"), então 3 documentos de teste (ids 22, 23 e 24, "Ata teste envio
  SEIPro sei3") ficam na instância local descartável.

Armadilha achada ao vivo: o legado (`$.fn.moveTo`, `sei-functions-pro.js`) **clona** o formulário do Controle e remove o
original cerca de 60 ms depois da carga, o que descarta os listeners nativos do botão. Por isso `pagina/controle.ts` usa
delegação no documento e busca o botão vivo a cada atualização (teste "o botao clonado pelo legado tambem aparece..."). O clique
é tratado na fase de captura com `stopPropagation`, porque o `sei.js` liga a todo filho da barra um clique que lê o `title` de um
`<img>` (o botão não tem) e registra o uso do botão no servidor.

## Correções da revisão (09/12/2026)

- Processo sigiloso do Controle (`#hdnIdSigilosos`): não é aberto (nenhuma requisição), a confirmação mostra "não será enviado" e o
  resultado traz o motivo. A checagem da árvore continua como segunda barreira.
- Falha depois do POST final do cadastro: o item fica "incerto" ("Conferir"), o cache da árvore é descartado, a árvore recarrega
  ao fechar e o item não volta para a espera; no Controle o processo fica marcado e a confirmação seguinte avisa.
- Resposta do upload validada (id, tamanho numérico, sem HTML); página de login vira sessão expirada.
- Processo repetido no Controle (marcado em duas tabelas) é enviado uma vez e todas as caixas dele são desmarcadas.
- Nota: "pular" um arquivo na pergunta de tipo não é lembrado; a pergunta volta em cada processo do Controle.
