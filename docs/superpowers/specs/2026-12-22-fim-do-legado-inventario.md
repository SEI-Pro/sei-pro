# Anexo: inventario do legado escrito a mao (22/12/2026, HEAD 331c16c0)

Gerado por acorn sobre dist/js; "chamadores" = referencias por nome no legado e em */src (pode ter falso positivo de nome repetido). Destino e plano: ver a spec 2026-12-22-fim-do-legado-design.md. A coluna Plano diz quando o consumidor deixa de usar a funcao; a copia legada so sai quando nao resta chamador (no mais tardar no plano 7). Analise estatica: cada apagamento e reconferido com tools/referencias-legado.mjs no seu plano.

## sei-functions-pro.js (168 declaracoes)

| Declaracao | Linha | Linhas | Chamadores | Plano | Destino |
|---|--:|--:|---|:-:|---|
| `loadFunctionsPro` | 1 | 1 | nenhum | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `sproCedeAoModulo` | 4 | 5 | sei-functions-pro:topo, sei-functions-pro:isNewSEI, sei-functions-pro:CSSJSON | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `dadosProcessoPro` | 53 | 1 | editor/src/nucleo/campos-dinamicos.ts, editor/src/pagina/dados.ts, editor/src/recursos/citacao.ts +5 | 1 | apagar |
| `dialogBoxPro` | 54 | 1 | sei-functions-pro:resetDialogBoxPro, sei-functions-pro:configFlashMenuPro, sei-functions-pro:loadGoogleDocs +1 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `configBoxPro` | 55 | 1 | sei-functions-pro:resetDialogBoxPro, init_all:divDialogsPro | 1 | apagar |
| `alertBoxPro` | 56 | 1 | sei-functions-pro:resetDialogBoxPro, sei-functions-pro:alertaBoxPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `iframeBoxPro` | 57 | 1 | sei-functions-pro:resetDialogBoxPro, init_all:divDialogsPro | 1 | apagar |
| `editorBoxPro` | 58 | 1 | sei-functions-pro:resetDialogBoxPro, init_all:divDialogsPro | 1 | apagar |
| `linksArvore` | 59 | 1 | sei-pro-arvore:getLinksArvore, sei-pro-arvore:initSeiProArvore | 1 | apagar |
| `delayCrash` | 60 | 1 | editor/src/recursos/processo-publico.ts | 1 | apagar |
| `isNewSEI` | 61 | 1 | sei-functions-pro:isSEI_5, sei-functions-pro:siglaUnidadeAtual, sei-functions-pro:idUnidade +16 | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `isSEI_5` | 69 | 1 | sei-functions-pro:frmEditor, sei-functions-pro:targetIframeVisualizacao_, sei-functions-pro:fnJqueryPro +1 | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `lnkInfraUnidade` | 70 | 1 | sei-functions-pro:infra_unidade_atual, sei-functions-pro:siglaUnidadeAtual, agente-ia/src/ponte/aba.ts +4 | 1 | apagar |
| `infra_unidade_atual` | 71 | 1 | sei-functions-pro:idUnidade, controle-processos/src/modelo/acompanhamento.ts, controle-processos/src/pagina/barra.ts +2 | 1 | apagar |
| `siglaUnidadeAtual` | 72 | 1 | editor/src/nucleo/campos-dinamicos.ts, editor/src/recursos/dados-processo.ts | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `frmEditor` | 73 | 1 | sei-functions-pro:enableButtonSavePro, sei-functions-pro:loadScriptPro, init:loadScriptPro +4 | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `idUnidade` | 74 | 1 | base-conhecimento/src/pagina/consentir.ts, controle-processos/src/modelo/acompanhamento.ts, demandas/src/sincronia/consentimento.ts +6 | 1 | apagar |
| `divInformacao` | 75 | 1 | barra-documento/src/midia/midia.ts, barra-documento/src/pagina/quadro.ts, processo/src/capa/controle.ts +2 | 1 | apagar |
| `ancoraArvoreDownload` | 76 | 1 | barra-documento/src/pagina/quadro.ts, visualizacao-zip/src/pagina/quadro.ts | 1 | apagar |
| `infraBarraComandos` | 77 | 1 | controle-processos/src/pagina/barra.ts | 1 | apagar |
| `divComandos` | 78 | 1 | controle-processos/src/pagina/barra.ts, editor/src/nucleo/estado.ts, envio-documentos/src/pagina/controle.ts +2 | 1 | apagar |
| `ifrVisualizacao_` | 92 | 1 | sei-functions-pro:$ifrVisualizacao, sei-functions-pro:getIframeVisualizacaoPro, sei-pro-arvore:initLoadPastaArvorePro +1 | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `targetIframeVisualizacao_` | 93 | 1 | sei-functions-pro:execArvorePro | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `$ifrVisualizacao` | 94 | 1 | sei-functions-pro:getIframeVisualizacaoPro, sei-functions-pro:loadScriptVisualizacaoPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `getIframeVisualizacaoPro` | 100 | 8 | sei-functions-pro:getContentsVisualizacaoPro, sei-functions-pro:loadScriptVisualizacaoPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `getContentsVisualizacaoPro` | 108 | 3 | sei-functions-pro:initTablePaginacaoHistorico, sei-functions-pro:checkPageVisualizacao, sei-functions-pro:setNewDocDefault +1 | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `getJanelaProcessoPro` | 115 | 11 | sei-functions-pro:cancelarPaginacaoPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `getRuntimeExtensaoPro` | 135 | 12 | sei-functions-pro:isCopiaIsoladaPro, sei-functions-pro:isFirefoxSeiPro, sei-functions-pro:initAlertaCopiasSeiPro +1 | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `isCopiaIsoladaPro` | 147 | 3 | sei-functions-pro:isCopiaResponsavelVisualizacaoPro, sei-functions-pro:initAlertaCopiasSeiPro, sei-functions-pro:installActionsPro +2 | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `isCopiaResponsavelVisualizacaoPro` | 152 | 3 | sei-functions-pro:initTablePaginacaoHistorico | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `restaurarBotaoJqueryUIPro` | 161 | 8 | sei-functions-pro:topo | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `IDS_LOJA_SEIPRO` | 178 | 1 | sei-functions-pro:descricaoCopiaSeiPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `isFirefoxSeiPro` | 179 | 4 | sei-functions-pro:initAlertaCopiasSeiPro, sei-functions-pro:mostrarAlertaCopiasSeiPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `getCopiasRegistradasSeiPro` | 183 | 6 | sei-functions-pro:initAlertaCopiasSeiPro, sei-functions-pro:verificarCopiasSeiPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `initAlertaCopiasSeiPro` | 189 | 20 | sei-functions-pro:topo | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `verificacaoHostsSeiPro` | 216 | 1 | sei-functions-pro:confirmarCopiaSeiPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `confirmarCopiaSeiPro` | 217 | 10 | sei-functions-pro:verificarCopiasSeiPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `verificarCopiasSeiPro` | 227 | 24 | sei-functions-pro:initAlertaCopiasSeiPro, sei-functions-pro:confirmarCopiaSeiPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `descricaoCopiaSeiPro` | 251 | 9 | sei-functions-pro:mostrarAlertaCopiasSeiPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `mostrarAlertaCopiasSeiPro` | 263 | 40 | sei-functions-pro:verificarCopiasSeiPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `dialogIsDraggable` | 304 | 1 | sei-functions-pro:resetDialogBoxPro, sei-functions-pro:centralizeDialogBox | 1 | apagar |
| `getNameSpaceSessionPro` | 318 | 15 | sei-functions-pro:nameSpaceSessionPro | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `nameSpaceSessionPro` | 333 | 1 | sei-functions-pro:URL_SPRO, sei-functions-pro:NAMESPACE_SPRO, sei-functions-pro:URLPAGES_SPRO +2 | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `URL_SPRO` | 334 | 1 | sei-functions-pro:verificarCopiasSeiPro, sei-functions-pro:getNameSpaceSessionPro, sei-functions-pro:initUrlExtension +12 | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `NAMESPACE_SPRO` | 335 | 1 | sei-functions-pro:getNameSpaceSessionPro, sei-functions-pro:getTablePaginacao, sei-functions-pro:checkHostLimit +11 | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `URLPAGES_SPRO` | 336 | 1 | sei-functions-pro:getNameSpaceSessionPro, init:getPathExtensionPro, init_db:getPathExtensionPro +3 | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `VERSION_SPRO` | 337 | 1 | sei-functions-pro:getNameSpaceSessionPro, init:getPathExtensionPro, init_db:getPathExtensionPro +2 | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `ICON_SPRO` | 338 | 1 | sei-functions-pro:getNameSpaceSessionPro, init:getPathExtensionPro, init_db:getPathExtensionPro +2 | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `iconsFlashMenu` | 340 | 31 | sei-functions-pro:configFlashMenuPro, sei-pro-arvore:getLinksArvore | 1 | apagar |
| `iconsFlashDocMenu` | 371 | 26 | sei-functions-pro:configFlashMenuPro | 1 | apagar |
| `iconsFlashDocArvore` | 397 | 10 | sei-functions-pro:configFlashMenuPro | 1 | apagar |
| `iconsFlashPanelArvore` | 407 | 12 | sei-functions-pro:configFlashMenuPro | 1 | apagar |
| `getLoginSEIPro` | 426 | 17 | sei-functions-pro:userSEI | 1 | apagar |
| `userSEI` | 443 | 1 | sei-functions-pro:topo | 1 | apagar |
| `html_initContentPro` | 448 | 1 | sei-functions-pro:topo | 1 | apagar |
| `setSeiVersionPro` | 451 | 5 | sei-functions-pro:topo | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `getSeiVersionPro` | 456 | 3 | sei-functions-pro:topo, sei-functions-pro:isSEI_5, sei-functions-pro:divComandos +2 | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `compareVersionNumbers` | 459 | 27 | sei-functions-pro:isSEI_5, sei-functions-pro:divComandos, sei-functions-pro:ifrVisualizacao_ | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `_P` | 500 | 3 | sei-functions-pro:getNameSpaceSessionPro | 1 | apagar |
| `SEIPRO_PURIFY_CONFIG` | 517 | 6 | sei-functions-pro:SEIPRO_PURIFY_FRAGMENTO | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `ENVELOPES_PRO` | 525 | 6 | sei-functions-pro:fragmentoLimpoPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `avisarPro` | 532 | 3 | sei-functions-pro:htmlPro, sei-functions-pro:estiloPro, sei-functions-pro:argumentosAcaoPro +6 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `erroPro` | 536 | 3 | sei-functions-pro:dispararAcaoPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `SEIPRO_PURIFY_FRAGMENTO` | 542 | 8 | sei-functions-pro:fragmentoLimpoPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `fragmentoLimpoPro` | 553 | 24 | sei-functions-pro:htmlPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `htmlPro` | 582 | 30 | sei-functions-pro:relatarRemocoesPro, sei-functions-pro:getTablePaginacao, sei-functions-pro:configFlashMenuPro +7 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `documentoDePro` | 621 | 7 | sei-functions-pro:estiloPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `estiloPro` | 629 | 18 | sei-functions-pro:insertFontIcon, sei-functions-pro:setAccentToolbarEditorPro, sei-functions-pro:setSizeIframePro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `ATRASO_AVISO_DESPACHANTE_PRO` | 653 | 1 | sei-functions-pro:cobrarDespachantePro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `EVENTOS_ACAO_PRO` | 655 | 3 | sei-functions-pro:installActionsPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `resolverAcaoPro` | 667 | 13 | sei-functions-pro:dispararAcaoPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `resolverAcaoNaJanelaPro` | 681 | 10 | sei-functions-pro:resolverAcaoPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `argumentosAcaoPro` | 694 | 14 | sei-functions-pro:dispararAcaoPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `devePrevenirPro` | 710 | 5 | sei-functions-pro:dispararAcaoPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `dispararAcaoPro` | 716 | 11 | sei-functions-pro:installActionsPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `mostrarTipPro` | 728 | 13 | sei-functions-pro:installActionsPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `ocultarTipPro` | 742 | 4 | sei-functions-pro:installActionsPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `cobrarDespachantePro` | 759 | 14 | sei-functions-pro:htmlPro, sei-functions-pro:reescreverDocumentoPro, editor/src/nucleo/automaticos.ts | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `installActionsPro` | 774 | 31 | sei-functions-pro:htmlPro, sei-functions-pro:topo, sei-functions-pro:reescreverDocumentoPro +1 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `reescreverDocumentoPro` | 826 | 21 | sei-functions-pro:loadGoogleDocs | 6 | editor/ e ferramentas-pdf/ |
| `atributoPro` | 850 | 4 | sei-functions-pro:fnJqueryPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `argsPro` | 862 | 7 | sei-functions-pro:configFlashMenuTrPro | 1 | apagar |
| `REMOCOES_RELATADAS_PRO` | 873 | 1 | sei-functions-pro:relatarRemocoesPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `relatarRemocoesPro` | 874 | 20 | sei-functions-pro:htmlPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `lerHtmlPro` | 903 | 8 | sei-functions-pro:getTablePaginacao, sei-pro-arvore:lerHtmlArvorePro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `getIsNewSEI` | 921 | 5 | sei-functions-pro:isNewSEI | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `CONFIG_HOSTS_PRO` | 930 | 1 | sei-functions-pro:checkHostLimit | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `initUrlExtension` | 931 | 7 | sei-functions-pro:insertFontIcon | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `checkProcessoSigiloso` | 938 | 11 | sei-functions-pro:initModalNewSEISigiloso, sei-pro-arvore:initSeiProArvore, editor/src/recursos/citacao.ts +1 | 3 | processo/ |
| `insertFontIcon` | 949 | 54 | editor/src/nucleo/boot.ts, editor/src/nucleo/ck4/instancias.ts, editor/src/recursos/style-editor.ts | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `setAccentToolbarEditorPro` | 1004 | 16 | sei-functions-pro:insertFontIcon | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `reloadModalLink` | 1020 | 7 | sei-pro:initReloadModalLink, editor/src/nucleo/boot.ts | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `loadStylePro` | 1027 | 9 | init:loadFilesUI, init_all:loadFilesUI | 1 | apagar |
| `checkLoadFileRobot` | 1036 | 11 | editor/src/recursos/image-editor.ts | 6 | editor/ e ferramentas-pdf/ |
| `isJson` | 1047 | 8 | sei-functions-pro:localStorageRestorePro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `resizeArvoreMaxWidth` | 1059 | 8 | sei-pro-arvore:initSeiProArvore | 3 | processo/ |
| `setResizeArvoreMaxWidth` | 1067 | 21 | sei-functions-pro:resizeArvoreMaxWidth, sei-functions-pro:loadDBClickResizeIframeArvore | 3 | processo/ |
| `infraFormatarTamanhoBytes` | 1088 | 13 | editor/src/nucleo/compat.ts, ferramentas-pdf/src/ponte/sei-pro-ferramentaspdf.ts | 6 | editor/ e ferramentas-pdf/ |
| `escapeComponent` | 1102 | 3 | ferramentas-pdf/src/ponte/sei-pro-ferramentaspdf.ts | 6 | editor/ e ferramentas-pdf/ |
| `textoParaHtmlPro` | 1108 | 3 | editor/src/recursos/citacao.ts, editor/src/recursos/dados-processo.ts, editor/src/recursos/escrita-interativa.ts | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `hexToRgb` | 1113 | 8 | sei-functions-pro:getBrightnessColor | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `addAlpha` | 1121 | 5 | sei-functions-pro:setAccentToolbarEditorPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `getHashTagsPro` | 1127 | 9 | editor/src/nucleo/campos-dinamicos.ts, editor/src/recursos/dados-processo.ts | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `getBrightnessColor` | 1136 | 4 | sei-functions-pro:setAccentToolbarEditorPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `resetDialogBoxPro` | 1140 | 25 | sei-functions-pro:configFlashMenuPro, sei-functions-pro:alertaBoxPro, sei-functions-pro:loadGoogleDocs | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `getLinksInText` | 1202 | 22 | sei-pro-arvore:getLinksArvore, sei-pro-arvore:guardarLinksPastaArvorePro | 1 | apagar |
| `waitLoadPro` | 1224 | 15 | sei-functions-pro:resizeArvoreMaxWidth, sei-functions-pro:execArvorePro, sei-functions-pro:checkPageVisualizacao +1 | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `execArvorePro` | 1239 | 15 | sei-functions-pro:initLoadSeiProArvore, sei-pro-arvore:initSeiProArvore | 3 | processo/ |
| `initTablePaginacaoHistorico` | 1254 | 8 | sei-functions-pro:checkPageVisualizacao | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `getDocumentosActions` | 1264 | 1 | nenhum | 1 | apagar |
| `cancelarPaginacaoPro` | 1266 | 3 | sei-functions-pro:getTablePaginacao | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `getTablePaginacao` | 1269 | 58 | sei-functions-pro:initTablePaginacaoHistorico | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `cancelTablePaginacao` | 1327 | 5 | sei-functions-pro:cancelarPaginacaoPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `configFlashMenuTrPro` | 1332 | 14 | sei-functions-pro:configFlashMenuPro | 1 | apagar |
| `abrirPersonalizarMenuNovoPro` | 1348 | 14 | sei-functions-pro:configFlashMenuPro | 1 | apagar |
| `configFlashMenuPro` | 1362 | 181 | nenhum | 1 | apagar |
| `changeFlashMenuGeneralPro` | 1543 | 14 | sei-functions-pro:configFlashMenuPro | 1 | apagar |
| `changeFlashMenuPro` | 1557 | 23 | sei-functions-pro:configFlashMenuTrPro, sei-functions-pro:configFlashMenuPro | 1 | apagar |
| `getConfigValue` | 1580 | 8 | sei-functions-pro:getCitacaoDoc, sei-functions-pro:setNewDocDefault, editor/src/nucleo/campos-dinamicos.ts +4 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `verifyConfigValue` | 1588 | 12 | sei-functions-pro:resizeArvoreMaxWidth, sei-functions-pro:initTablePaginacaoHistorico, sei-functions-pro:checkHostLimit +8 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `checkHostLimit` | 1600 | 20 | editor/src/nucleo/barra/montar.ts | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `restrictConfigValue` | 1620 | 9 | editor/src/nucleo/barra/montar.ts, editor/src/recursos/context-menu.ts | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `checkConfigValue` | 1629 | 11 | sei-functions-pro:checkHostLimit, sei-functions-pro:restrictConfigValue, sei-functions-pro:setNewDocDefault +7 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `uniqPro` | 1640 | 5 | sei-pro-arvore:getLinksArvore, sei-pro-arvore:guardarLinksPastaArvorePro | 3 | processo/ |
| `getParamsUrlPro` | 1645 | 11 | sei-functions-pro:infra_unidade_atual, sei-functions-pro:checkProcessoSigiloso, sei-functions-pro:DocsToSEI +5 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `getCitacaoDoc` | 1660 | 7 | editor/src/nucleo/campos-dinamicos.ts, editor/src/recursos/citacao.ts, editor/src/recursos/escrita-interativa.ts +1 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `alertaBoxPro` | 1667 | 20 | sei-functions-pro:loadGoogleDocs, init_all:divDialogsPro, editor/src/recursos/context-menu.ts +4 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `localStorageRestorePro` | 1687 | 3 | sei-functions-pro:configFlashMenuPro, sei-functions-pro:getOptionsPro, sei-functions-pro:setOptionsPro +5 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `localStorageStorePro` | 1690 | 3 | sei-functions-pro:changeFlashMenuPro, sei-functions-pro:setOptionsPro, sei-functions-pro:removeOptionsPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `localStorageRemovePro` | 1693 | 3 | sei-functions-pro:updateOptionsPro, init:removeLocalStoragePlataformAI, init:removeLocalStorageAtividades | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `sessionStorageRestorePro` | 1696 | 3 | sei-functions-pro:checkProcessoSigiloso, editor/src/recursos/link-sei-lote.ts | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `sessionStorageStorePro` | 1699 | 7 | sei-pro-arvore:checkProcessoSigiloso | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `getOptionsPro` | 1706 | 9 | sei-functions-pro:getIsNewSEI, sei-functions-pro:setAccentToolbarEditorPro, sei-functions-pro:configFlashMenuPro +4 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `setOptionsPro` | 1715 | 14 | sei-functions-pro:getIsNewSEI, sei-functions-pro:changeFlashMenuGeneralPro, sei-functions-pro:updateOptionsPro +1 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `removeOptionsPro` | 1729 | 8 | sei-functions-pro:setResizeArvoreMaxWidth, init:removeLocalStorageAtividades | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `updateOptionsPro` | 1737 | 7 | sei-functions-pro:getOptionsPro | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `removeAcentos` | 1744 | 3 | editor/src/recursos/dados-processo.ts | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `randomString` | 1747 | 6 | sei-functions-pro:configFlashMenuTrPro | 1 | apagar |
| `randomNumber` | 1753 | 3 | editor/src/recursos/sigilo.ts | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `setDataDocs` | 1758 | 51 | ferramentas-pdf/src/ponte/sei-pro-ferramentaspdf.ts | 6 | editor/ e ferramentas-pdf/ |
| `_infraTooltipMostrar` | 1809 | 5 | sei-functions-pro:mostrarTipPro | 1 | apagar |
| `CSSJSON` | 1816 | 1 | sei-functions-pro:topo, sei-functions-pro:convertCSSToStyle | 6 | editor/ e ferramentas-pdf/ |
| `loadGoogleDocs` | 1818 | 35 | editor/src/recursos/importar-doc.ts | 6 | editor/ e ferramentas-pdf/ |
| `getBase64Image` | 1853 | 23 | sei-functions-pro:ImgToBase64 | 6 | editor/ e ferramentas-pdf/ |
| `validarTagsPro` | 1876 | 78 | sei-functions-pro:ImgToBase64 | 6 | editor/ e ferramentas-pdf/ |
| `enableButtonSavePro` | 1954 | 22 | sei-functions-pro:loadGoogleDocs, sei-functions-pro:DocsToSEI, editor/src/nucleo/automaticos.ts +4 | 5 | editor/, barra-documento/ e sei-comum (importados pelo bundle) |
| `DocsToSEI` | 1976 | 36 | sei-functions-pro:loadGoogleDocs | 6 | editor/ e ferramentas-pdf/ |
| `convertCSSToStyle` | 2012 | 91 | sei-functions-pro:DocsToSEI | 6 | editor/ e ferramentas-pdf/ |
| `isBase64` | 2103 | 7 | sei-functions-pro:ImgToBase64 | 6 | editor/ e ferramentas-pdf/ |
| `ImgToBase64` | 2110 | 22 | sei-functions-pro:DocsToSEI | 6 | editor/ e ferramentas-pdf/ |
| `centralizeDialogBox` | 2132 | 11 | sei-functions-pro:configFlashMenuPro | 1 | apagar |
| `checkPageVisualizacao` | 2153 | 7 | sei-functions-pro:scriptVisualizacaoPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `setNewDocDefault` | 2160 | 49 | sei-functions-pro:checkPageVisualizacao | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `setSizeIframePro` | 2254 | 18 | sei-functions-pro:setResizeArvoreMaxWidth, sei-functions-pro:topo, sei-functions-pro:loadResizeIframeArvoreNewSEI +1 | 3 | processo/ |
| `setSizeIframeClassicoPro` | 2275 | 10 | sei-functions-pro:setSizeIframePro | 3 | processo/ |
| `setInfraImg` | 2286 | 9 | sei-functions-pro:checkPageVisualizacao | 1 | apagar |
| `isModalAcessoAbertoPro` | 2301 | 5 | sei-functions-pro:initModalNewSEISigiloso | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `initModalNewSEISigiloso` | 2306 | 17 | sei-functions-pro:fnJqueryPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `fnJqueryPro` | 2323 | 78 | sei-functions-pro:topo | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |
| `loadStyleDesign` | 2404 | 9 | sei-functions-pro:scriptVisualizacaoPro | 1 | apagar |
| `loadScriptVisualizacaoPro` | 2413 | 19 | sei-functions-pro:loadScriptPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `loadScriptIframeInternoPro` | 2432 | 6 | sei-functions-pro:loadScriptVisualizacaoPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `scriptVisualizacaoPro` | 2438 | 5 | sei-functions-pro:loadScriptVisualizacaoPro, sei-functions-pro:loadScriptIframeInternoPro | 4 | envio-documentos/ (newdoc), telas-sei/ (historico), processo/ (sigiloso), content script proprio (alerta de copias) |
| `loadScriptArvorePro` | 2444 | 7 | sei-functions-pro:loadScriptPro | 3 | processo/ |
| `initLoadSeiProArvore` | 2451 | 11 | sei-functions-pro:loadScriptArvorePro | 3 | processo/ |
| `loadResizeIframeArvoreNewSEI` | 2496 | 31 | sei-functions-pro:topo, sei-pro-arvore:initSeiProArvore | 3 | processo/ |
| `loadDBClickResizeIframeArvore` | 2527 | 3 | sei-functions-pro:loadResizeIframeArvoreNewSEI | 3 | processo/ |
| `loadScriptPro` | 2530 | 9 | sei-functions-pro:topo | 7 | corte: sai com o arquivo (o que ainda for lido vai para o pacote ponte-config/) |

## init.js (30 declaracoes)

| Declaracao | Linha | Linhas | Chamadores | Plano | Destino |
|---|--:|--:|---|:-:|---|
| `sproCedeAoModulo` | 6 | 5 | sei-functions-pro:isNewSEI, sei-functions-pro:CSSJSON, init:topo | 7 | ponte-config/ (TS) ou apagar |
| `sproGetScript` | 14 | 15 | init:topo, init:loadFilesUI, init:loadScriptPro +2 | 7 | ponte-config/ (TS) ou apagar |
| `compareVersionNumbers_init` | 29 | 1 | init:isSEI_5, init:topo | 7 | ponte-config/ (TS) ou apagar |
| `isNewSEI` | 30 | 1 | sei-functions-pro:isSEI_5, sei-functions-pro:siglaUnidadeAtual, sei-functions-pro:idUnidade +15 | 7 | ponte-config/ (TS) ou apagar |
| `isSEI_5` | 31 | 1 | sei-functions-pro:frmEditor, sei-functions-pro:targetIframeVisualizacao_, sei-functions-pro:fnJqueryPro +1 | 7 | ponte-config/ (TS) ou apagar |
| `frmEditor` | 34 | 1 | sei-functions-pro:enableButtonSavePro, sei-functions-pro:loadScriptPro, init:loadScriptPro +4 | 7 | ponte-config/ (TS) ou apagar |
| `frmEditor5Exists` | 37 | 3 | init:loadScriptPro | 7 | ponte-config/ (TS) ou apagar |
| `versaoJqueryPaginaPro` | 60 | 1 | init:topo | 7 | ponte-config/ (TS) ou apagar |
| `sproPortaoJqueryPro` | 71 | 7 | init:topo | 7 | ponte-config/ (TS) ou apagar |
| `sfpEmCursoPro` | 112 | 1 | init:topo | 7 | ponte-config/ (TS) ou apagar |
| `classBodyPro` | 117 | 8 | init:loadScriptPro | 7 | ponte-config/ (TS) ou apagar |
| `getUrlExtension` | 125 | 7 | sei-functions-pro:initUrlExtension, init:sproGetScript, init:loadFontIcons +13 | 7 | ponte-config/ (TS) ou apagar |
| `getManifestExtension` | 132 | 7 | init:getPathExtensionPro, init:topo, init_db:observeAcaoPro +2 | 7 | ponte-config/ (TS) ou apagar |
| `cacheConfigPaginaPro` | 158 | 13 | init:loadConfigPro, init:ouvirConfigSyncPro | 7 | ponte-config/ (TS) ou apagar |
| `loadConfigPro` | 171 | 11 | init:loadScriptPro | 7 | ponte-config/ (TS) ou apagar |
| `ouvirConfigSyncPro` | 190 | 8 | init:topo | 7 | ponte-config/ (TS) ou apagar |
| `loadScriptDataBasePro` | 199 | 24 | init:loadDataBaseProStorage | 7 | ponte-config/ (TS) ou apagar |
| `removeLocalStoragePlataformAI` | 223 | 3 | init:loadScriptDataBasePro, init:loadDataBaseApiPlataformAIPro | 7 | ponte-config/ (TS) ou apagar |
| `loadDataBaseApiPlataformAIPro` | 226 | 11 | init:loadScriptDataBasePro | 7 | ponte-config/ (TS) ou apagar |
| `removeLocalStorageAtividades` | 237 | 6 | init:loadScriptDataBasePro, init:loadDataBaseApiAtividadesPro, init:loadDataBaseProStorage | 7 | ponte-config/ (TS) ou apagar |
| `loadDataBaseApiAtividadesPro` | 243 | 12 | init:loadScriptDataBasePro | 7 | ponte-config/ (TS) ou apagar |
| `loadDataBaseProStorage` | 255 | 12 | init:loadConfigPro | 7 | ponte-config/ (TS) ou apagar |
| `loadFontIcons` | 267 | 64 | sei-functions-pro:scriptVisualizacaoPro, init:loadScriptPro, init_all:loadScriptProAll | 7 | ponte-config/ (TS) ou apagar |
| `loadStylePro` | 331 | 9 | init:loadFilesUI, init_all:loadFilesUI | 7 | ponte-config/ (TS) ou apagar |
| `loadFilesUI` | 340 | 4 | init:loadScriptPro, init_all:loadScriptProAll | 7 | ponte-config/ (TS) ou apagar |
| `loadStyleDesign` | 344 | 9 | sei-functions-pro:scriptVisualizacaoPro, init:topo | 7 | ponte-config/ (TS) ou apagar |
| `pathExtensionSEIPro` | 354 | 5 | init:loadFontIcons, init:getPathExtensionPro, init:topo +4 | 7 | ponte-config/ (TS) ou apagar |
| `getPathExtensionPro` | 359 | 10 | init:loadScriptPro, init_db:loadScriptProDB, init_all:loadScriptProAll | 7 | ponte-config/ (TS) ou apagar |
| `setSessionNameSpace` | 369 | 3 | init:getPathExtensionPro, init:topo, init_db:getPathExtensionPro +1 | 7 | ponte-config/ (TS) ou apagar |
| `loadScriptPro` | 373 | 34 | init:topo | 7 | ponte-config/ (TS) ou apagar |

## sei-pro-arvore.js (23 declaracoes)

| Declaracao | Linha | Linhas | Chamadores | Plano | Destino |
|---|--:|--:|---|:-:|---|
| `loadSEIProArvore` | 1 | 1 | nenhum | 3 | processo/ ou apagar |
| `arrayLinksArvore` | 2 | 1 | sei-functions-pro:configFlashMenuPro, sei-pro-arvore:topo, sei-pro-arvore:initSeiProArvore | 3 | processo/ ou apagar |
| `arrayLinksArvoreAll` | 3 | 1 | sei-pro-arvore:getLinksArvore, sei-pro-arvore:guardarLinksPastaArvorePro | 3 | processo/ ou apagar |
| `arrayLinksPastasArvore` | 4 | 1 | sei-pro-arvore:getLinksArvore, sei-pro-arvore:guardarLinksPastaArvorePro | 3 | processo/ ou apagar |
| `arrayIconsView` | 5 | 1 | sei-pro-arvore:getLinksArvore | 3 | processo/ ou apagar |
| `arrayLinksPage` | 6 | 1 | sei-pro-arvore:initSeiProArvore | 3 | processo/ ou apagar |
| `selectedItensPanelArvore` | 7 | 1 | sei-functions-pro:configFlashMenuPro, sei-pro-arvore:loadSelectedItensPanelArvorePro | 3 | processo/ ou apagar |
| `initSeiProArvoreAplicado` | 8 | 1 | sei-pro-arvore:waitInitSeiProArvore, sei-pro-arvore:initSeiProArvore, sei-pro-arvore:topo | 3 | processo/ ou apagar |
| `blocoArvorePro` | 17 | 7 | sei-pro-arvore:htmlArvorePro, sei-pro-arvore:lerHtmlArvorePro | 3 | processo/ ou apagar |
| `htmlArvorePro` | 26 | 6 | sei-pro-arvore:initSeiProArvore | 3 | processo/ ou apagar |
| `lerHtmlArvorePro` | 32 | 4 | sei-pro-arvore:getLinksPage | 3 | processo/ ou apagar |
| `blocoDisponivelArvorePro` | 39 | 4 | sei-pro-arvore:aguardarBlocoArvorePro | 3 | processo/ ou apagar |
| `aguardarBlocoArvorePro` | 43 | 5 | sei-pro-arvore:waitInitSeiProArvore, sei-pro-arvore:topo | 3 | processo/ ou apagar |
| `loadSelectedItensPanelArvorePro` | 51 | 4 | sei-pro-arvore:initSeiProArvore | 3 | processo/ ou apagar |
| `getLinksPage` | 70 | 18 | sei-pro-arvore:initSeiProArvore | 3 | processo/ ou apagar |
| `getLinksInText` | 93 | 27 | sei-pro-arvore:getLinksArvore, sei-pro-arvore:guardarLinksPastaArvorePro | 3 | processo/ ou apagar |
| `getLinksArvore` | 120 | 54 | sei-pro-arvore:initSeiProArvore | 3 | processo/ ou apagar |
| `checkProcessoSigiloso` | 174 | 6 | sei-functions-pro:initModalNewSEISigiloso, sei-pro-arvore:initSeiProArvore, editor/src/recursos/citacao.ts +1 | 3 | processo/ ou apagar |
| `checkArvoreProntaPro` | 202 | 6 | sei-pro-arvore:waitInitSeiProArvore, sei-pro-arvore:initSeiProArvore | 3 | processo/ ou apagar |
| `waitInitSeiProArvore` | 210 | 13 | sei-pro-arvore:topo | 3 | processo/ ou apagar |
| `initLoadPastaArvorePro` | 231 | 17 | sei-pro-arvore:topo | 3 | processo/ ou apagar |
| `guardarLinksPastaArvorePro` | 253 | 10 | sei-pro-arvore:initLoadPastaArvorePro | 3 | processo/ ou apagar |
| `initSeiProArvore` | 263 | 35 | sei-functions-pro:initLoadSeiProArvore, sei-pro-arvore:waitInitSeiProArvore, sei-pro-arvore:initLoadPastaArvorePro +1 | 3 | processo/ ou apagar |

## init_db.js (15 declaracoes)

| Declaracao | Linha | Linhas | Chamadores | Plano | Destino |
|---|--:|--:|---|:-:|---|
| `sproCedeAoModulo` | 6 | 5 | sei-functions-pro:isNewSEI, sei-functions-pro:CSSJSON, init_db:topo | 1 | apagar (decisao D1) |
| `sproGetScript` | 14 | 15 | init:loadFilesUI, init:loadScriptPro, init_all:loadFilesUI +1 | 1 | apagar (decisao D1) |
| `getUrlExtension` | 30 | 7 | sei-functions-pro:initUrlExtension, init:sproGetScript, init:loadFontIcons +13 | 1 | apagar (decisao D1) |
| `CONFIG_HOSTS_PRO` | 38 | 1 | sei-functions-pro:checkHostLimit | 1 | apagar (decisao D1) |
| `getParamsUrlPro` | 39 | 11 | sei-functions-pro:infra_unidade_atual, sei-functions-pro:checkProcessoSigiloso, sei-functions-pro:DocsToSEI +5 | 1 | apagar (decisao D1) |
| `setOptionsSEIPro` | 50 | 46 | init_db:observeAcaoPro | 1 | apagar (decisao D1) |
| `getOptionsSEIPro` | 96 | 47 | init_db:observeAcaoPro | 1 | apagar (decisao D1) |
| `observeAcaoPro` | 143 | 47 | init_db:loadScriptProDB | 1 | apagar (decisao D1) |
| `pathExtensionSEIPro` | 190 | 5 | init:loadFontIcons, init:getPathExtensionPro, init_db:getPathExtensionPro +3 | 1 | apagar (decisao D1) |
| `getPathExtensionPro` | 195 | 10 | init:loadScriptPro, init_db:loadScriptProDB, init_all:loadScriptProAll | 1 | apagar (decisao D1) |
| `setSessionNameSpace` | 205 | 3 | init:getPathExtensionPro, init_db:getPathExtensionPro, init_all:getPathExtensionPro | 1 | apagar (decisao D1) |
| `getManifestExtension` | 208 | 7 | init:getPathExtensionPro, init_db:observeAcaoPro, init_db:getPathExtensionPro +2 | 1 | apagar (decisao D1) |
| `verifyConfigValue` | 215 | 12 | sei-functions-pro:resizeArvoreMaxWidth, sei-functions-pro:initTablePaginacaoHistorico, sei-functions-pro:checkHostLimit +8 | 1 | apagar (decisao D1) |
| `loadRepairPwdNewSei` | 227 | 12 | init_pwd:corrigirCampoSenhaPro | 1 | apagar (decisao D1) |
| `loadScriptProDB` | 239 | 5 | init_db:topo | 1 | apagar (decisao D1) |

## init_all.js (18 declaracoes)

| Declaracao | Linha | Linhas | Chamadores | Plano | Destino |
|---|--:|--:|---|:-:|---|
| `sproCedeAoModulo` | 6 | 5 | sei-functions-pro:isNewSEI, sei-functions-pro:CSSJSON, init_all:topo | 7 | apagar (CSS fica em bloco so-CSS) |
| `sproGetScript` | 14 | 15 | init:loadFilesUI, init:loadScriptPro, init_all:topo +2 | 7 | apagar (CSS fica em bloco so-CSS) |
| `compareVersionNumbers_initall` | 29 | 1 | init_all:isSEI_5 | 7 | apagar (CSS fica em bloco so-CSS) |
| `isNewSEI` | 30 | 1 | sei-functions-pro:isSEI_5, sei-functions-pro:siglaUnidadeAtual, sei-functions-pro:idUnidade +15 | 7 | apagar (CSS fica em bloco so-CSS) |
| `isSEI_5` | 31 | 1 | sei-functions-pro:frmEditor, sei-functions-pro:targetIframeVisualizacao_, sei-functions-pro:fnJqueryPro +1 | 7 | apagar (CSS fica em bloco so-CSS) |
| `frmEditor` | 32 | 1 | sei-functions-pro:enableButtonSavePro, sei-functions-pro:loadScriptPro, init:loadScriptPro +5 | 7 | apagar (CSS fica em bloco so-CSS) |
| `getUrlExtension` | 47 | 7 | sei-functions-pro:initUrlExtension, init:sproGetScript, init:loadFontIcons +13 | 7 | apagar (CSS fica em bloco so-CSS) |
| `getManifestExtension` | 54 | 7 | init:getPathExtensionPro, init_db:observeAcaoPro, init_db:getPathExtensionPro +2 | 7 | apagar (CSS fica em bloco so-CSS) |
| `loadFontIcons` | 61 | 50 | sei-functions-pro:scriptVisualizacaoPro, init:loadScriptPro, init_all:loadScriptProAll | 7 | apagar (CSS fica em bloco so-CSS) |
| `loadStylePro` | 111 | 10 | init:loadFilesUI, init_all:loadFilesUI | 7 | apagar (CSS fica em bloco so-CSS) |
| `loadFilesUI` | 121 | 4 | init:loadScriptPro, init_all:loadScriptProAll | 7 | apagar (CSS fica em bloco so-CSS) |
| `pathExtensionSEIPro` | 125 | 5 | init:loadFontIcons, init:getPathExtensionPro, init_db:getPathExtensionPro +4 | 7 | apagar (CSS fica em bloco so-CSS) |
| `getPathExtensionPro` | 130 | 10 | init:loadScriptPro, init_db:loadScriptProDB, init_all:loadScriptProAll | 7 | apagar (CSS fica em bloco so-CSS) |
| `setSessionNameSpace` | 140 | 3 | init:getPathExtensionPro, init_db:getPathExtensionPro, init_all:getPathExtensionPro +1 | 7 | apagar (CSS fica em bloco so-CSS) |
| `_P` | 143 | 3 | sei-functions-pro:getNameSpaceSessionPro | 7 | apagar (CSS fica em bloco so-CSS) |
| `loadStyleDesign` | 146 | 12 | sei-functions-pro:scriptVisualizacaoPro, init_all:topo | 7 | apagar (CSS fica em bloco so-CSS) |
| `divDialogsPro` | 158 | 12 | init_all:loadScriptProAll | 7 | apagar (CSS fica em bloco so-CSS) |
| `loadScriptProAll` | 170 | 14 | init_all:topo | 7 | apagar (CSS fica em bloco so-CSS) |

## init_pwd.js (11 declaracoes)

| Declaracao | Linha | Linhas | Chamadores | Plano | Destino |
|---|--:|--:|---|:-:|---|
| `sproCedeAoModulo` | 6 | 5 | sei-functions-pro:isNewSEI, sei-functions-pro:CSSJSON, init_pwd:topo | 2 | login/ (TS), mesma saida |
| `sproGetScript` | 14 | 15 | init:loadFilesUI, init:loadScriptPro, init_all:loadFilesUI +1 | 2 | login/ (TS), mesma saida |
| `isNewSEI` | 31 | 1 | sei-functions-pro:isSEI_5, sei-functions-pro:siglaUnidadeAtual, sei-functions-pro:idUnidade +15 | 2 | login/ (TS), mesma saida |
| `verifyConfigValue` | 33 | 12 | sei-functions-pro:resizeArvoreMaxWidth, sei-functions-pro:initTablePaginacaoHistorico, sei-functions-pro:checkHostLimit +8 | 2 | login/ (TS), mesma saida |
| `opcaoAutopreencherSenhaPro` | 63 | 24 | init_pwd:loadRepairPwdNewSei | 2 | login/ (TS), mesma saida |
| `telaSenhaPro` | 88 | 11 | init_pwd:loadRepairPwdNewSei | 2 | login/ (TS), mesma saida |
| `SELETOR_SENHA_MASCARADA_PRO` | 100 | 1 | init_pwd:aguardarCamposSenhaPro, init_pwd:corrigirCampoSenhaPro | 2 | login/ (TS), mesma saida |
| `SELETOR_SENHA_REAL_PRO` | 101 | 1 | init_pwd:aguardarCamposSenhaPro, init_pwd:corrigirCampoSenhaPro | 2 | login/ (TS), mesma saida |
| `aguardarCamposSenhaPro` | 103 | 6 | init_pwd:loadRepairPwdNewSei | 2 | login/ (TS), mesma saida |
| `corrigirCampoSenhaPro` | 109 | 39 | init_pwd:loadRepairPwdNewSei | 2 | login/ (TS), mesma saida |
| `loadRepairPwdNewSei` | 148 | 7 | init_pwd:corrigirCampoSenhaPro, init_pwd:topo | 2 | login/ (TS), mesma saida |

## init_arvore.js (6 declaracoes)

| Declaracao | Linha | Linhas | Chamadores | Plano | Destino |
|---|--:|--:|---|:-:|---|
| `sproCedeAoModulo` | 6 | 5 | sei-functions-pro:isNewSEI, sei-functions-pro:CSSJSON, init_arvore:topo | 3 | apagar |
| `sproGetScript` | 14 | 15 | init:loadFilesUI, init:loadScriptPro, init_all:loadFilesUI +2 | 3 | apagar |
| `getUrlExtension` | 29 | 7 | sei-functions-pro:initUrlExtension, init:sproGetScript, init:loadFontIcons +13 | 3 | apagar |
| `pathExtensionSEIPro` | 36 | 5 | init:loadFontIcons, init:getPathExtensionPro, init_db:getPathExtensionPro +3 | 3 | apagar |
| `loadFontIcons` | 41 | 50 | sei-functions-pro:scriptVisualizacaoPro, init:loadScriptPro, init_all:loadScriptProAll +1 | 3 | apagar |
| `loadStyleDesign` | 91 | 10 | sei-functions-pro:scriptVisualizacaoPro, init_arvore:topo | 3 | apagar |

## sei-pro.js (1 declaracoes)

| Declaracao | Linha | Linhas | Chamadores | Plano | Destino |
|---|--:|--:|---|:-:|---|
| `initReloadModalLink` | 5 | 11 | sei-pro:topo | 7 | apagar |

## protecao-sessao.js (2 declaracoes)

| Declaracao | Linha | Linhas | Chamadores | Plano | Destino |
|---|--:|--:|---|:-:|---|
| `sproCedeAoModulo` | 51 | 5 | sei-functions-pro:isNewSEI, sei-functions-pro:CSSJSON, protecao-sessao:topo | 2 | protecao-sessao/ (TS), mesma saida |
| `sproGetScript` | 59 | 15 | init:loadFilesUI, init:loadScriptPro, init_all:loadFilesUI +1 | 2 | protecao-sessao/ (TS), mesma saida |

## Fora de dist/js ou sem declaracoes de topo

| Arquivo | Linhas | Plano | Destino |
|---|--:|:-:|---|
| dist/background.js | 197 | 2 | fundo/ (TS), mesma saida |
| dist/js/lib/jquery-preservar-plugins-pro.js | 46 | 7 | apagar com a injecao de jQuery no SEI 3/4.0 |
| dist/js/lib/ckeditor/ckeditor.js (terceiro, sem consumidor) | - | 1 | apagar |
