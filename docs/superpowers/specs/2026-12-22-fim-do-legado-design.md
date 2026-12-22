# Fim do JavaScript escrito à mão (item 6 do mapa do legado e o que sobrou)

Data: 22/12/2026. Base: `331c16c0` (3.9.8). Inventário função a função, com chamadores e destino:
`2026-12-22-fim-do-legado-inventario.md`. Estado: **aprovado pelo Pedro em 22/12/2026** (decisões na seção 8).

## 1. Intenção

Acabar com o legado: nenhum JavaScript escrito à mão no pacote, o jQuery, a jQuery UI e as bibliotecas que só o legado
usa fora dele, e o mapa do legado fechado. O que o usuário usa hoje continua funcionando.

## 2. O que sobrou

| Arquivo | Linhas | Destino |
|---|--:|---|
| `sei-functions-pro.js` | 2.539 | apagado: ~1/3 morto, o resto vai para os pacotes que consomem |
| `init.js` | 424 | pacote `ponte-config/` (só o que ainda é lido) |
| `sei-pro-arvore.js` | 302 | 4 comportamentos vão para `processo/`; o resto é morto |
| `init_db.js` | 263 | apagado (D1) |
| `init_all.js`, `init_arvore.js`, `sei-pro.js` | 200, 116, 16 | apagados |
| `init_pwd.js` | 158 | `login/`, em TS |
| `protecao-sessao.js` (não estava na lista) | 322 | `protecao-sessao/`, em TS |
| `background.js` (não estava na lista) | 197 | `fundo/`, em TS |
| `lib/jquery-preservar-plugins-pro.js` (é código nosso) | 46 | apagado com a injeção de jQuery |

Os demais `.js` de `dist/` são gerados pelos pacotes TS ou são bibliotecas de terceiros.

**Nenhum carregador precisa continuar escrito à mão.** Os que são indispensáveis (login, proteção de sessão, service
worker, ponte de configuração) são reescritos em TS e gerados **no mesmo caminho de saída**.

## 3. Achados que mudam o trabalho

1. **Segurança: um endereço muda a configuração da extensão.** `init_db.js` obedece a `acao_pro=set_option` e
   `set_database` na URL de qualquer quadro do SEI, sem confirmação. Um link pode desligar uma proteção.
2. **Segurança: chaves de API no `localStorage` do SEI.** `init.js` grava as chaves OpenAI/Gemini dos perfis em
   `configBasePro_openai`/`gemini`. Ninguém as lê.
3. **Segurança: HTML externo sem sanitizar** na importação do Google Docs no CK4 (`reescreverDocumentoPro`).
4. **Muito código está morto:** o menu "Personalizar" antigo (~350 linhas, a tela TS sempre responde), todo o ramo do
   estilo antigo (`seiSlim` nunca é gravado), globais sem leitor, plugins jQuery sem chamador, `ckeditor.js`.
5. **O editor e o `ferramentas-pdf` dependem de ~30 funções do legado por `window`.** É o que segura o arquivo grande.
   Passam a ser importadas (`sei-comum`, `sei-nucleo` ou o próprio pacote).
6. **Defeitos vistos, corrigidos no porte:** "Substituir todo o documento" (Google, CK4) é ignorado; o pré-preenchimento
   de documento externo dá `TypeError` sem `newdocformat` gravado e marca "Público" sozinho sem `newdocnivel`; o duplo
   clique da árvore acumula ouvintes; `compareVersionNumbers` compara como texto.
7. **O aviso de cópias duplicadas identifica a outra instalação pedindo `js/sei-functions-pro.js`.** Ao apagar o arquivo,
   a sonda passa a tentar o arquivo novo e o antigo, senão versões diferentes deixam de se reconhecer.

## 4. Metas, não-metas e antimetas

**Metas**
1. Zero `.js` escrito à mão em `dist/`.
2. jQuery 3.7.1, jQuery UI, jmespath, moment, purify (global), jquery-qrcode e `ckeditor.js` fora do pacote e do manifest.
3. Mapa, `processo/README.md`, inventário de bibliotecas e ajuda atualizados.

**Não-metas**
- Bibliotecas de terceiros com consumidor (mammoth, html-to-docx, buffer, filerobot, leaflet, CKEditor 4 do SEI).
- O jQuery **da página do SEI** (é do SEI).
- Legística no CK5 (D3). Encurtador de link. Redesenhar o que já é TS.

**Antimetas**
- Trocar `sei-functions-pro.js` por um "legado.ts" com os mesmos globais em `window`.
- Qualquer requisição nova ao SEI; link do SEI montado à mão; `innerHTML` com dado do SEI.
- Quebrar o Módulo SEI Pro (`verificar-legados.ts` e companhia passam ao fim de cada plano, atualizados junto).
- Apagar dado que o usuário guardou (opções, perfis, chaves no `storage` da extensão).

## 5. Abordagens

**A. Apagar o morto, portar por consumidor, cortar no fim (recomendada).** Cada função vai para quem a usa; o contrato
por `window` some aos poucos; o último plano só apaga. Mais planos, cada um pequeno e validável.

**B. Transliterar `sei-functions-pro.js` para um pacote TS único.** Rápido, e cumpre "sem JS à mão" no papel, mas mantém
o contrato por `window`, o jQuery e a jQuery UI. Não atende o "pronto quando".

**C. Manter carregadores enxutos à mão** (`init.js` reduzido, proteção de sessão, login). Menos trabalho, mas deixa
justificativas fracas: todos podem ser gerados por `build.mjs` no mesmo caminho.

## 6. Desenho

### 6.1 Planos (um por vez, worktree própria, sem push)

| # | Plano | Entra | Sai | Depende |
|--:|---|---|---|---|
| 1 | Mortos e segurança (só apagar) | menu "Personalizar" antigo e o ACK morto em `processo/`, ramos `seiSlim`, globais sem leitor, plugins jQuery sem chamador, `String.prototype.repeat`, `init_db.js` (o bloco do manifest fica, só com o `sei-slim.css`), chaves OpenAI/Gemini no `localStorage` (para de gravar e apaga as já gravadas), `ckeditor.js` | ~900 linhas | D1, D5 |
| 2 | Scripts independentes em TS | `protecao-sessao/`, `login/`, `fundo/` | 677 linhas | — |
| 3 | Árvore | `processo/` assume: marca de sigiloso, "(URGENTE)" na árvore, largura e redimensionar (sem jQuery UI), ponte das ações em lote | `sei-pro-arvore.js`, `init_arvore.js` | 1 |
| 4 | Visualização, formulários e topo | padrões `newdoc*` no formulário manual; paginação do histórico em `telas-sei/` (botão); socorro do modal de senha; aviso de cópias como content script próprio | ~450 linhas | 1 |
| 5 | Contrato do editor por `window` | o editor passa a importar diálogo (`@comum/ui/dialogo`), opções, utilitários, despachante `data-spro-*`, botões e fonte; a sentinela `restrictConfigValue` acaba | só o que ficar sem chamador | 1 |
| 6 | Editor e PDF | Google Docs (sanitizado, D2), carregador do Filerobot, QR com `qrcode-generator` empacotado, contrato do `ferramentas-pdf` | o que ficar sem chamador | 5 |
| 7 | Corte | apaga `sei-functions-pro.js`, `init.js`, `init_all.js`, `sei-pro.js`; `ponte-config/`; sai a injeção de jQuery no SEI 3/4.0 e as bibliotecas; blocos do manifest viram só CSS | o resto | 2 a 6 |
| 8 | Fechamento | mapa, `processo/README.md`, inventário de bibliotecas, `tools/` (M5, com nota para o M1), pacote Firefox e de fontes da AMO, pacote do módulo gerado e testado | — | 7 |

**Regra de apagamento nos planos 4 a 6:** o pacote TS passa a ter a própria versão; a cópia em `sei-functions-pro.js` só
sai quando perde o último chamador (`init.js`, `ferramentas-pdf`, a importação do Google e os padrões de documento ainda
usam opções, diálogos e `htmlPro` depois do plano 5). O que restar sai no plano 7.

O bloco do manifest do `init_db.js` é o único que injeta `css/sei-slim.css`, que apesar do nome tem regras vivas (cores de
marcador, `.seiProForm`): o arquivo CSS não entra na limpeza do estilo antigo.

Os planos 1 e 2 não dependem um do outro. Cada plano detalhado é escrito na hora de executar (`writing-plans`), com o
grafo de chamadas refeito.

### 6.2 `ponte-config/`

O que o `init.js` faz e ainda tem leitor: o cache `configBasePro` no `localStorage` (editor e proteção de sessão), a
escuta do `storage.sync`, `configBasePro_atividades` (importador do Projetos), as fontes e a carga do `ferramentas-pdf`.
O namespace em `sessionStorage` só fica se, ao fim do plano 6, ainda houver leitor. O pacote cede ao módulo com
`extensaoDeveCeder`.

### 6.3 Decisões do desenho (minhas; corrija se discordar)

- **Histórico em página única** (`removepaginacao`): hoje faz POSTs sem clique. Vira botão "Carregar todas as páginas",
  como já se decidiu nas listas (decisão 9.2 do item 4).
- **Padrões de novo documento** (`newdoc*`) e **redimensionar a árvore**: portados, sem perda.
- **QR Code do editor:** biblioteca pequena empacotada, mantendo raio, rótulo e imagem.
- **Socorro do modal de senha em processo sigiloso:** antes de portar, testar ao vivo se o defeito ainda ocorre sem o
  nosso jQuery; se não ocorrer, apagar.

## 7. Verificação de cada plano

- Testes do pacote, `tools/referencias-legado.mjs` para cada função apagada, portão de bytes, `verificar-legados.ts` e
  os demais testes do módulo.
- Teste que falha antes, para cada comportamento portado e cada defeito corrigido.
- Ao vivo: SEI 3, 5 e 6 locais e SEI SP de treinamento, com contagem de requisições antes e depois e console sem erro
  novo. O SEI 3 é o de maior risco no plano 7 (fim da injeção de jQuery).
- Firefox: pacote gerado e carregado pelo `geckodriver`; o que não der para automatizar sai como roteiro manual,
  dito como não testado.
- Commit por plano concluído, só dos arquivos da tarefa, depois de conferir `git status` e `git log`. Sem push.

## 8. Decisões do Pedro (22/12/2026)

| # | Assunto | Decisão |
|---|---|---|
| D1 | `acao_pro=set_option` e `set_database` pela URL | apagar os dois |
| D2 | Google Docs no CK4 | portar a conversão completa, sanitizada |
| D3 | Legística no CK5 | fora deste trabalho; spec própria depois |
| D4 | Manifests de marca (ANTAQ, ANTT, CFQ, Conab), só locais | apagados em 22/12/2026; se uma marca voltar, faz-se um gerador a partir de `dist/manifest.json` |
| D5 | Perfis OpenAI/Gemini na Base de Dados | ficam nas Opções; só deixa de haver cópia das chaves no `localStorage` do SEI |
