import { prepararDocumentoParaExportacao } from './sanitizar';
import {
  gerarBlobDocx,
  exportarParaGoogleDocs,
  copiarRichTextSincrono,
  abrirGoogleDocs,
  OPCOES_DOCX_A4,
  URL_GOOGLE_DOCS_NOVO,
} from './exportar';
import { instalarPonte } from './ponte';

const api = {
  prepararDocumentoParaExportacao,
  gerarBlobDocx,
  exportarParaGoogleDocs,
  copiarRichTextSincrono,
  abrirGoogleDocs,
  OPCOES_DOCX_A4,
  URL_GOOGLE_DOCS_NOVO,
};

(globalThis as unknown as { SeiProExportarDoc?: typeof api }).SeiProExportarDoc = api;

// Ponte com o content script da barra da visualizacao (barra-documento/): ver ponte.ts.
if (typeof document !== 'undefined') instalarPonte(document, window as unknown as Parameters<typeof instalarPonte>[1]);
