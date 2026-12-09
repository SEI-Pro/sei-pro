# barra-documento

Content scripts TS isolados que montam a **barra de ações da visualização do documento** e substituem `init_visualizacao.js`,
`init_visualizacao_html.js` e `sei-pro-visualizacao.js` (apagados). Cedem ao Módulo SEI Pro (`extensaoDeveCeder`). Plano 8 do
item 4 (frente F).

- `js/init_barra_documento.js`: quadro `arvore_visualizar` (`all_frames`, `document_idle`). O SEI recarrega o quadro a cada clique
  na árvore e o script roda de novo: não há timers nem reagendamento. A marca `data-seipro-barra-documento` no `<html>` impede
  a segunda execução. Se o SEI redesenhar a barra com o quadro aberto, `vigiar` repõe os botões.
- `js/init_barra_documento_html.js`: quadro do documento (`documento_visualizar`, `arvore_processar_html`), só para a linha numerada.

## O que faz (`src/`)

| Pasta | Recurso | Opção (`dataValues`) |
| --- | --- | --- |
| `pagina/botoes.ts`, `despacho.ts` | os sete botões que só despacham: Ações em Lote, Documentos em Lote, Comparador, Ferramentas de PDF, Agente de IA, Estúdio de Fluxo e Histórico (ícone + evento no `document` do topo, com o atributo "pronto" do pacote dono; sem o pacote, aviso) | `acoesemlote`, `documentosemlote`, `comparardocumentos`, `ferramentaspdf`, `ferramentasia`, `estudiofluxo`, `historicoproc` |
| `hash/` | `#iconIntegrityPro`: MD5 e SHA-256 do anexo (MD5 próprio e `crypto.subtle`, sem CryptoJS), comparação com arquivo local; o anexo só é baixado no clique | sempre |
| `exportar/` | nova aba, baixar HTML, DOCX e Google Docs (`a.openNewTab`); HTML sem requisição; DOCX e Google Docs pela ponte de página `exportar-documento/src/ponte.ts` (bibliotecas carregadas no clique); Google Docs nunca em sigiloso e com confirmação em restrito | `exportargoogledocs` (padrão desligado), `citacaodoc` |
| `midia/` | vídeo (`<video>` com o link do anexo) e zoom da imagem | sempre |
| `linha/` | linha numerada nos parágrafos do documento interno | `linhanumerada` (padrão desligado) |
| `certidao/` | `#iconDocCertidao`: cria a certidão com `criarDocumento` do núcleo (árvore da tela, sem requisição extra), lê o link do editor da resposta do cadastro e abre o editor com `#&acao_pro=set_certidao` (o pacote `editor/` aplica a tarja) | `certidaosigilo`, `certidaosigilo_nomedoc` |

Os dados do documento mostrado (id, tipo, assinado, nível, link do conteúdo) vêm de `lerArvore` do núcleo sobre a árvore da tela,
sem requisição. O SEI reescreve o `target` dos links da barra: os botões de link abrem a aba pelo clique.

## Não portado

"Incluir Documento" do SEI 3 e `setCapaProcesso` (decisão 9.6), `seiSlim` (`insertNewIcons`, já apagado pelo Estilo Avançado) e
`insertTooltipOnButtons` (o `dicas.ts` do Estilo Avançado cobre os tooltips; manter o `title` na `<img>` evita o TypeError do
`seiAssociarRegistroExibicaoBotoes` do SEI 5).

## Pendências

- Documento de pasta fechada: só tem botões depois de a pasta ser aberta (o SEI só traz os documentos da pasta ao abri-la); aberta, o `lerSelecionado` os lê do `#ifrPasta`, sem requisição.
- Vídeo (também a idempotência com a barra redesenhada, só por teste), zoom de imagem e o botão Google Docs não foram validados ao vivo (os SEIs locais não têm esses documentos; o Google Docs
  abre site externo); estão cobertos pelos testes.
- SEI SP (treinamento) não validado ao vivo.

## Testes e build

`npm run tipos`, `npm run verificar` (41 testes, fixtures reais de `visualizacao-zip` mais árvore montada com os `Nos[n]`), `npm run build`.
