// Configuracao do modulo nas paginas sem injetor (ext/html servidas pelo SEI): sai do proprio src do shim.
export interface ConfiguracaoModulo {
  versao: string;
  base: string;
  carregados: string[];
}

// src: URL de .../<base>compat/chrome-shim.js; a base e a pasta-raiz do modulo (um nivel acima de compat/).
export function configuracaoDoSrc(src: string, versao: string): ConfiguracaoModulo {
  return { versao, base: new URL("../", src).pathname, carregados: [] };
}
