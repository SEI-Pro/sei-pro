/**
 * O documento da visualizacao do processo, a cada carga. No SEI 4.1+ os formularios abrem num iframe interno
 * (`#ifrConteudoVisualizacao > #ifrVisualizacao`), que navega sem recarregar a barra; antes disso, um iframe so.
 */
function documentoDe(quadro: Element): Document | null {
  try {
    return (quadro as HTMLIFrameElement).contentDocument;
  } catch {
    return null; // outra origem
  }
}

export function observarVisualizacao(doc: Document, aplicar: (d: Document) => void): void {
  const externo = doc.getElementById("ifrConteudoVisualizacao") ?? doc.getElementById("ifrVisualizacao");
  if (!externo) return;
  const observados = new WeakSet<Element>();
  const aplicarEm = (quadro: Element): void => {
    const d = documentoDe(quadro);
    if (d) aplicar(d);
  };
  const tratar = (): void => {
    const interno = documentoDe(externo)?.getElementById("ifrVisualizacao");
    if (!interno) {
      aplicarEm(externo);
      return;
    }
    if (!observados.has(interno)) {
      observados.add(interno);
      interno.addEventListener("load", () => aplicarEm(interno));
    }
    aplicarEm(interno);
  };
  externo.addEventListener("load", tratar);
  tratar();
}
