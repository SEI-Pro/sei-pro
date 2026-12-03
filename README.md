# Bem vindo ao SEI Pro ![SEI Pro](/img/icon-32.png)

**SEI Pro!** adiciona ao [Sistema Eletrônico de Informações (SEI)](https://softwarepublico.gov.br/social/sei) diversas funções avançadas na página inicial e no editor de textos:

**Compatível com as versões 4 e 5 do SEI**

## Como começar?

Instale a extensão para seu navegador preferido:

<img src="https://edent.github.io/SuperTinyIcons/images/svg/chrome.svg" width="24" title="Chrome"> Google Chrome em:

> [https://chrome.google.com/webstore/detail/sei-pro/pdbbapplhjopafpgidbgceccbbmehcjj](https://chrome.google.com/webstore/detail/sei-pro/pdbbapplhjopafpgidbgceccbbmehcjj)

<img src="https://edent.github.io/SuperTinyIcons/images/svg/edge.svg" width="24" title="Edge"> Microsoft Edge em:

> [https://microsoftedge.microsoft.com/addons/detail/sei-pro/gkhfbbbminanojfklpfmloaglckmlfne](https://microsoftedge.microsoft.com/addons/detail/sei-pro/gkhfbbbminanojfklpfmloaglckmlfne)

<img src="https://edent.github.io/SuperTinyIcons/images/svg/firefox.svg" width="24" title="Firefox"> Mozilla Firefox em:

> [https://addons.mozilla.org/pt-BR/firefox/addon/sei-pro/](https://addons.mozilla.org/pt-BR/firefox/addon/sei-pro/)

Loja de extensões bloqueada no computador de trabalho? Veja [como instalar pelo pacote publicado no GitHub](./pages/INSTALACAO.md), sem passar pela loja.

## SEI Pro MCP: o SEI no seu assistente de IA

Além da extensão, o SEI Pro mantém o **[mcp-seipro](https://github.com/SEI-Pro/mcp-seipro)**, servidor MCP (*Model Context Protocol*) de código aberto que conecta o SEI ao Claude e a outros assistentes de IA compatíveis com MCP. Você pede em português e o assistente consulta processos, lê documentos, redige despachos, tramita, organiza blocos e marcadores e assina, sempre com o seu usuário e as suas permissões no SEI. São mais de 100 ferramentas.

**Conector remoto, sem instalar nada** (Claude na web, no aplicativo de computador e no celular):

1. No [claude.ai](https://claude.ai), abra **Configurações → Conectores → Adicionar conector personalizado**.
2. Cole o endereço `https://mcp.seipro.io/mcp`.
3. Na tela de login do SEI Pro, informe a URL da API do SEI do seu órgão, o seu usuário e a sua senha.

**Instalação local** (Claude Desktop, Claude Code e outros clientes MCP): pacote `.mcpb` para o Claude Desktop ou `pip install mcp-seipro`. Veja o [guia de instalação](https://github.com/SEI-Pro/mcp-seipro#instalação).

O SEI do órgão precisa ter o módulo **mod-wssei**, o mesmo do aplicativo SEI para celular. O endereço da API está no QR Code do aplicativo, no fim do menu lateral do SEI. No conector remoto, usuário e senha não ficam gravados no servidor, e documento restrito só chega ao assistente depois que você confirma. Detalhes na [Política de Privacidade do MCP](https://github.com/SEI-Pro/mcp-seipro/blob/main/PRIVACY.md).

## Funcionalidades disponíveis

### Tela Controle de Processos

- ![Novo Controle de Processos](/img/icon-agruparlista.png) [Novo Controle de Processos](./pages/GRADECONTROLE.md)
- ![Gerenciar processos monitorados](/img/icon-favoritos.png) [Gerenciar processos monitorados](./pages/FAVORITOS.md)
- ![Pesquisa rápida](/img/icon-pesquisa.png) [Filtrar e destacar pela pesquisa rápida](./pages/PESQUISARAPIDA.md)
- ![Anotações no Controle de Processos](/img/icon-notaarvore.png) [Anotações no Controle de Processos](./pages/ANOTACAOCONTROLE.md)
- ![Controle de Prazos](/img/icon-controleprazo.png) [Controle de Prazos](./pages/PRAZOS.md)
- ![Demandas](/img/icon-projetos.png) [Demandas](./pages/DEMANDAS.md)
- ![Base de Conhecimento em pastas](/img/icon-projetos.png) [Base de Conhecimento em pastas](./pages/BASECONHECIMENTO.md)
- ![Ordem e visibilidade dos painéis](/img/icon-notaarvore.png) [Ordem e visibilidade dos painéis](./pages/ORDEMPAINEIS.md)
- ![Reabertura programada de processos](/img/icon-reabrirprocessos.png) [Reabertura programada de processos](./pages/REABRIRPROCESSOS.md)
- ![Agrupar, filtrar e ver os processos em quadro (Kanban)](/img/icon-agruparlista.png) [Agrupar, filtrar e ver os processos em quadro (Kanban)](./pages/AGRUPAR.md)
- ![Novos botões na barra de ações: abrir em nova aba, trocar tipo e enviar documentos em vários processos](/img/icon-barraacoes.png) [Novos botões na barra de ações: abrir em nova aba, trocar tipo e enviar documentos em vários processos](./pages/BARRAACOES.md)
- ![Destacar processos urgentes](/img/icon-urgente.png) [Destacar processos urgentes](./pages/URGENTE.md)
- ![Marcar processos como "Não Visualizado"](/img/icon-naolido.png) [Marcar processos como "Não Visualizado"](./pages/NAOLIDO.md)
- ![Exportar informações de processos em planilha CSV](/img/icon-listaprocessos.png) [Exportar informações de processos em planilha CSV](./pages/LISTAPROCESSOS.md)
- ![Remover paginação de processos](/img/icon-removerpaginacao.png) [Remover paginação de processos](./pages/REMOVEPAGINACAO.md)
- ![Ordenar e filtrar tabelas ao clicar no cabeçalho](/img/icon-ordernartabela.png) [Ordenar e filtrar tabelas ao clicar no cabeçalho](./pages/ORDENARTABELA.md)
- ![Mostrar especificação do processo na tabela](/img/icon-especificacaoprocesso.png) [Mostrar especificação do processo na tabela](./pages/ESPECIFICACAOPROCESSO.md)
- ![Mostrar nomes de usuários na tabela](/img/icon-nomesusuarios.png) [Mostrar nomes de usuários na tabela](./pages/NOMESUSUARIOS.md)
- ![Contador de processos não visualizados no ícone do SEI](/img/icon-contadorprocessoicone.png) [Contador de processos não visualizados no ícone do SEI](./pages/CONTADORPROCESSOICONE.md)
- ![Cores personalizadas em marcadores](/img/icon-coresmarcadores.png) [Cores personalizadas em marcadores](./pages/CORESMARCADORES.md)
- ![Histórico de processos visitados](/img/icon-historicoproc.png) [Histórico de processos visitados](./pages/HISTORICOPROC.md)
- ![Pesquisar link permanente](/img/icon-linkpermanente.png) [Pesquisar link permanente](./pages/LINKPERMANENTE.md)
- ![Processos em Lote: abrir vários processos do mesmo tipo de uma só vez](/img/icon-acoeslote.png) [Processos em Lote: abrir vários processos do mesmo tipo de uma só vez](./pages/PROCESSOSEMLOTE.md)

### Pesquisa

- ![Ferramentas na tela de Pesquisa: visualização rápida, baixar e copiar resultados](/img/icon-pesquisa.png) [Ferramentas na tela de Pesquisa: visualização rápida, baixar e copiar resultados](./pages/PESQUISA.md)
- ![Rolagem infinita na pesquisa de processos](/img/icon-rolageminfinita.png) [Rolagem infinita na pesquisa de processos](./pages/ROLAGEMINFINITA.md)

### Aparência, menu e navegação

- ![Alterar o layout do SEI (Estilo Avançado e Modo Noturno)](/img/icon-estiloavancado.png) [Alterar o layout do SEI (Estilo Avançado e Modo Noturno)](./pages/ESTILOAVANCADO.md)
- ![Menu Suspenso](/img/icon-menususpenso.png) [Menu Suspenso](./pages/MENUSUSPENSO.md)
- ![Ordenar itens do menu](/img/icon-ordernarmenu.png) [Ordenar itens do menu](./pages/ORDERNARMENU.md)
- ![Caixas de seleção inteligentes e troca rápida de unidade](/img/icon-cursor.png) [Caixas de seleção inteligentes e troca rápida de unidade](./pages/SUBSTITUIRSELECAO.md)
- ![Título da aba com o número do processo](/img/icon-titulopagina.png) [Título da aba com o número do processo](./pages/TITULOPAGINA.md)
- ![Endereços amigáveis em processos e documentos](/img/icon-urlamigavel.png) [Endereços amigáveis em processos e documentos](./pages/URLAMIGAVEL.md)
- ![Autopreencher senha no login e na assinatura (SEI 4 e 5)](/img/icon-autopreenchersenha.png) [Autopreencher senha no login e na assinatura (SEI 4 e 5)](./pages/AUTOPREENCHERSENHA.md)
- ![Proteger a sessão contra abas antigas do SEI ("Hash inválido")](/img/icon-autopreenchersenha.png) [Proteger a sessão contra abas antigas do SEI ("Hash inválido")](./pages/PROTECAOSESSAO.md)

### Árvore do processo

- ![Capa do processo](/img/icon-capaprocesso.png) [Capa do processo](./pages/CAPAPROCESSO.md)
- ![Informações adicionais na árvore do processo](/img/icon-infoarvore.png) [Informações adicionais na árvore do processo](./pages/INFOARVORE.md)
- ![Anotação diretamente pela árvore do processo](/img/icon-notaarvore.png) [Anotação diretamente pela árvore do processo](./pages/NOTAARVORE.md)
- ![Menu e ícones rápidos na árvore do processo](/img/icon-menurapido.png) [Menu e ícones rápidos na árvore do processo](./pages/MENURAPIDO.md)
- ![Duplicar documentos com 1 clique](/img/icon-duplicardoc.png) [Duplicar documentos com 1 clique](./pages/DUPLICARDOC.md)
- ![Enviar múltiplos documentos externos](/img/icon-uploaddocs.png) [Enviar múltiplos documentos externos](./pages/UPLOADDOCS.md)
- ![Valores padronizados ao criar processos e documentos](/img/icon-valdefault.png) [Valores padronizados ao criar processos e documentos](./pages/VALDEFAULT.md)
- ![Alertar sobre documentos não assinados ao enviar um processo](/img/icon-docsnaoassinados.png) [Alertar sobre documentos não assinados ao enviar um processo](./pages/DOCSNAOASSINADOS.md)
- ![Numerar documentos na árvore do processo](/img/icon-numerardocsarvore.png) [Numerar documentos na árvore do processo](./pages/NUMERARDOCSARVORE.md)
- ![Dividir as informações do documento na árvore em duas linhas](/img/icon-dividirinformacoes.png) [Dividir as informações do documento na árvore em duas linhas](./pages/DIVIDIRLINHASARVORE.md)
- ![Redimensionar automaticamente a árvore do processo](/img/icon-resizearvore.png) [Redimensionar automaticamente a árvore do processo](./pages/RESIZEARVORE.md)

### Ferramentas do processo

- ![Retornar bloco de assinatura disponibilizado na tela de inclusão](/img/icon-acoeslote.png) [Retornar bloco de assinatura disponibilizado na tela de inclusão](./pages/RETORNARBLOCO.md)
- ![Avisar quando um processo for atribuído a mim](/img/icon-acoeslote.png) [Avisar quando um processo for atribuído a mim](./pages/AVISOATRIBUICAO.md)
- ![Ações em Lote: assinar, dar ciência, excluir e alterar sigilo de vários documentos](/img/icon-acoeslote.png) [Ações em Lote: assinar, dar ciência, excluir e alterar sigilo de vários documentos](./pages/ACOESEMLOTE.md)
- ![Documentos em Lote: criar vários documentos a partir de um modelo e uma planilha](/img/icon-acoeslote.png) [Documentos em Lote: criar vários documentos a partir de um modelo e uma planilha](./pages/DOCUMENTOSEMLOTE.md)
- ![Documento de abertura do processo (ex.: Termo de Abertura): oferecido ao abrir um processo novo ou criado por um botão, em primeiro na árvore](/img/icon-numerardocsarvore.png) [Documento de abertura do processo (ex.: Termo de Abertura): oferecido ao abrir um processo novo ou criado por um botão, em primeiro na árvore](./pages/TERMOABERTURA.md)
- ![Comparador de Documentos](/img/icon-comparardocumentos.png) [Comparador de Documentos](./pages/COMPARARDOCUMENTOS.md)
- ![Ferramentas de PDF: tarjar, juntar, dividir, comprimir, organizar, OCR e conferir PDF/A — tudo no seu computador](/img/icon-ferramentaspdf.png) [Ferramentas de PDF: tarjar, juntar, dividir, comprimir, organizar, OCR e conferir PDF/A — tudo no seu computador](./pages/FERRAMENTASPDF.md)
- ![Agente de IA: pergunte em português e ele consulta, escreve e altera o processo — sempre com a sua aprovação](/img/icon-agenteia.png) [Agente de IA: pergunte em português e ele consulta, escreve e altera o processo — sempre com a sua aprovação](./pages/AGENTEIA.md)
- ![Estúdio de Fluxo: mapeie o rito da sua unidade e veja em que etapa cada processo está](/img/icon-fluxos.png) [Estúdio de Fluxo: mapeie o rito da sua unidade e veja em que etapa cada processo está](./pages/FLUXOS.md)
- ![Gerar Certidão de Documento Oficial com Sigilo (LAI e LGPD)](/img/icon-certidaosigilo.png) [Gerar Certidão de Documento Oficial com Sigilo (LAI e LGPD)](./pages/CERTIDAOSIGILO.md)

### Visualização de documentos

- ![Abrir em nova aba e baixar documento em Word ou HTML](/img/icon-baixardocumento.png) [Abrir em nova aba e baixar documento em Word ou HTML](./pages/BAIXARDOCUMENTO.md)
- ![Verificar código de integridade (Hashcode)](/img/icon-hashcode.png) [Verificar código de integridade (Hashcode)](./pages/HASHCODE.md)
- ![Reproduzir vídeo na visualização de documentos](/img/icon-playvideo.png) [Reproduzir vídeo na visualização de documentos](./pages/PLAYVIDEO.md)
- ![Pré-visualizar e baixar arquivos de dentro de um ZIP](/img/icon-visualizarzip.png) [Pré-visualizar e baixar arquivos de dentro de um ZIP](./pages/VISUALIZARZIP.md)
- ![Visualizar parágrafos numerados](/img/icon-paragrafosnumerados.png) [Visualizar parágrafos numerados](./pages/PARAGRAFOSNUMERADOS.md)
- ![Mover ícone de excluir documentos para o final da lista (SEI 3)](/img/icon-movericone.png) [Mover ícone de excluir documentos para o final da lista (SEI 3)](./pages/MOVERICONE.md)

### Editor de documentos: inserir conteúdo

- ![Inserir conteúdo externo (Word, HTML e Google Docs)](/img/icon-inserirhtml.png) [Inserir conteúdo externo (Word, HTML e Google Docs)](./pages/INSERIRDOC.md)
- ![Inserir tabela do Google Planilhas](/img/icon-inserirhtml.png) [Inserir tabela do Google Planilhas](./pages/INSERIRPLANILHA.md)
- ![Inserir dados do processo e campos dinâmicos](/img/icon-dadosprocesso.png) [Inserir dados do processo e campos dinâmicos](./pages/DADOSPROCESSO.md)
- ![Inserir referência de documentos do processo](/img/icon-refdocumentos.png) [Inserir referência de documentos do processo](./pages/REFDOCUMENTOS.md)
- ![Converter os números SEI do texto em links](/img/icon-linkseilote.png) [Converter os números SEI do texto em links](./pages/LINKSEILOTE.md)
- ![Adicionar link de legislação](/img/icon-linklegis.png) [Adicionar link de legislação](./pages/LINKLEGIS.md)
- ![Adicionar link de documento público](/img/icon-docpublico.png) [Adicionar link de documento público](./pages/DOCPUBLICO.md)
- ![Inserir nota de rodapé](/img/icon-notarodape.png) [Inserir nota de rodapé](./pages/NOTARODAPE.md)
- ![Adicionar referências internas](/img/icon-referenciainterna.png) [Adicionar referências internas](./pages/REFERENCIAINTERNA.md)
- ![Inserir sumário](/img/icon-sumario.png) [Inserir sumário](./pages/SUMARIO.md)
- ![Inserir equações (fórmulas matemáticas)](/img/icon-equacoes.png) [Inserir equações (fórmulas matemáticas)](./pages/EQUACOES.md)
- ![Gerar código QR (QR Code)](/img/icon-qrcode.png) [Gerar código QR (QR Code)](./pages/QRCODE.md)
- ![Gerar link curto do TinyURL](/img/icon-linkcurto.png) [Gerar link curto do TinyURL](./pages/LINKCURTO.md)
- ![Inserir caixa de seleção (checklist)](/img/icon-caixaselecao.png) [Inserir caixa de seleção (checklist)](./pages/CAIXASELECAO.md)

### Editor de documentos: formatação e impressão

- ![Enumerar Normas (Legística)](/img/icon-legistica.png) [Enumerar Normas (Legística)](./pages/LEGISTICA.md)
- ![Adicionar estilo à tabela, duplicar e ordenar tabelas](/img/icon-estilotabela.png) [Adicionar estilo à tabela, duplicar e ordenar tabelas](./pages/ESTILOTABELA.md)
- ![Tabela rápida](/img/icon-tabelarapida.png) [Tabela rápida](./pages/TABELARAPIDA.md)
- ![Tabela com colunas em %](/img/icon-estilotabela.png) [Tabela com colunas em %](./pages/TABELACOLUNAS.md)
- ![Gerar documento com modelo limpo](/img/icon-inserirhtml.png) [Gerar documento com modelo limpo](./pages/MODELOLIMPO.md)
- ![Alinhar o texto à esquerda, ao centro, à direita ou justificado](/img/icon-alinhartexto.png) [Alinhar o texto à esquerda, ao centro, à direita ou justificado](./pages/ALINHARTEXTO.md)
- ![Aumentar ou reduzir o tamanho da fonte](/img/icon-aumentarfonte.png) [Aumentar ou reduzir o tamanho da fonte](./pages/AUMENTARFONTE.md)
- ![Primeira letra maiúscula (exceto artigos e preposições)](/img/icon-letramaiusc.png) [Primeira letra maiúscula (exceto artigos e preposições)](./pages/LETRAMAIUSC.md)
- ![Copiar formatação do texto](/img/icon-copiarformatacao.png) [Copiar formatação do texto](./pages/COPIARFORMATACAO.md)
- ![Teclas de atalho para os estilos do editor](/img/icon-teclasatalho.png) [Teclas de atalho para os estilos do editor](./pages/TECLASATALHO.md)
- ![Inserir quebra de página](/img/icon-quebrapagina.png) [Inserir quebra de página](./pages/QUEBRAPAGINA.md)
- ![Inserir quebra de seção (reiniciar numeração)](/img/icon-quebrasecao.png) [Inserir quebra de seção (reiniciar numeração)](./pages/QUEBRASECAO.md)
- ![Imagem de fundo e configurações de página para impressão](/img/icon-configimpressao.png) [Imagem de fundo e configurações de página para impressão](./pages/CONFIGIMPRESSAO.md)
- ![Marca d'água de MINUTA ou MODELO](/img/icon-marcaminuta.png) [Marca d'água de MINUTA ou MODELO](./pages/MARCAMINUTA.md)

### Editor de documentos: imagens e links

- ![Enviar, formatar e editar imagens](/img/icon-editarimagens.png) [Enviar, formatar e editar imagens](./pages/EDITARIMAGENS.md)
- ![Redimensionar imagens](/img/icon-redimensionaimg.png) [Redimensionar imagens](./pages/REDIMENSIONAIMG.md)
- ![Reduzir a qualidade das imagens inseridas nos documentos](/img/icon-qualidadeimagens.png) [Reduzir a qualidade das imagens inseridas nos documentos](./pages/QUALIDADEIMAGENS.md)
- ![Abrir, editar e remover hiperlinks](/img/icon-abrirlink.png) [Abrir, editar e remover hiperlinks](./pages/ABRIRLINKS.md)

### Editor de documentos: revisão, sigilo e produtividade

- ![Revisão de texto (controle de alterações)](/img/icon-revisardoc.png) [Revisão de texto (controle de alterações)](./pages/REVISARDOC.md)
- ![Marcas de sigilo e tarjas pretas de confidencialidade (LGPD)](/img/icon-sigilodoc.png) [Marcas de sigilo e tarjas pretas de confidencialidade (LGPD)](./pages/SIGILODOC.md)
- ![Ditado no editor de documentos](/img/icon-ditado.png) [Ditado no editor de documentos](./pages/DITADO.md)
- ![Escrita interativa (digite # ou @)](/img/icon-escritainterativa.png) [Escrita interativa (digite # ou @)](./pages/ESCRITAINTERATIVA.md)
- ![Salvar documentos automaticamente (temporariamente indisponível)](/img/icon-salvamentoautomatico.png) [Salvar documentos automaticamente (temporariamente indisponível)](./pages/SALVAMENTOAUTOMATICO.md)

### Configurações e diagnóstico

- ![Configurações do SEI Pro: ligar e desligar funções](/img/icon-desativarfuncoes.png) [Configurações do SEI Pro: ligar e desligar funções](./pages/DESATIVARFUNCOES.md)
- ![Desativar consultas adicionais](/img/icon-desativaconsultas.png) [Desativar consultas adicionais](./pages/DESATIVACONSULTAS.md)
- ![Ativar debug (diagnóstico de problemas)](/img/icon-debugpage.png) [Ativar debug (diagnóstico de problemas)](./pages/DEBUGPAGE.md)
- ![Gerenciar Prescrições Processuais (institucional)](/img/icon-prescricoes.png) [Gerenciar Prescrições Processuais (institucional)](./pages/PRESCRICOES.md)
- ![Gerenciar projetos](/img/icon-projetos.png) [Gerenciar projetos](./pages/PROJETOS.md)

Você ainda pode [ligar e desligar as funções da extensão](./pages/DESATIVARFUNCOES.md) nas configurações do SEI Pro.

## Encontrou um erro?

Caso deseja reportar um erro, acesse [Issue](https://github.com/pedrohsoaresadv/sei-pro/issues) no [Projeto GitHub](https://github.com/pedrohsoaresadv/sei-pro/) e adicione sua requisição.

## Deseja contribuir?

Envie sua sugestão de nova funcionalidade em [https://sugestoes.seipro.app](https://sugestoes.seipro.app)
Vote nas sugestões que mais queria ver no SEI Pro! Votar não exige cadastro; para enviar sugestões e comentar, basta entrar com sua conta Google ou e-mail.

## SEI Pro no ParticiPEN

Participe da Comunidade do Processo Eletrônico Nacional (ParticiPEN), espaço criado para compartilhar ideias, experiências e discussões técnicas.
[https://participen.processoeletronico.gov.br/c/modulos-comunidade/sei-pro/39](https://participen.processoeletronico.gov.br/c/modulos-comunidade/sei-pro/39)

## Comunidade SEI Lab

Participe do laboratorio de ideias sobre inovações para o SEI, automações e boas práticas.

> <img src="https://github.com/pedrohsoaresadv/sei-pro/raw/master/img/whatsapp.png" data-canonical-src="https://github.com/pedrohsoaresadv/sei-pro/raw/master/img/whatsapp.png" width="16"/> [https://seilab.seipro.app](https://seilab.seipro.app)


## Novidades e dicas

Receba em primeira mão sobre novidades e atualizações do SEI Pro. 

Inscreva-se na lista de e-mail: [novidades.seipro.app](https://novidades.seipro.app). Um aviso a cada versão, com dicas de uso das funções novas.

## Histórico de versões

Confira nosso [Histórico de versões](./pages/HISTORICO.md)

## Créditos

O SEI Pro é criado e mantido por Pedro Soares e colaboradores. As funções [Tabela com colunas em %](./pages/TABELACOLUNAS.md), [Gerar documento com modelo limpo](./pages/MODELOLIMPO.md) e [Documento de abertura do processo](./pages/TERMOABERTURA.md) são contribuição do IPPLAM (Instituto de Pesquisa e Planejamento Urbano de Maringá), autarquia do Município de Maringá/PR. Veja os [Créditos](./CREDITOS.md).

## Licença

AGPL-3.0

## Política de Privacidade

O SEI Pro não coleta dados para o desenvolvedor. A [Política de Privacidade](./PRIVACY_POLICY.md), em conformidade com a Lei nº 13.709/2018 (LGPD), explica o que fica guardado no navegador e o que cada função opcional envia, para quem e em que condições.

