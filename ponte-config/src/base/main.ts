/** Entrada: aqui entram o `chrome.storage` e o `chrome.runtime` (ou o shim do Modulo SEI Pro). */
import { iniciar } from "./iniciar";

iniciar(document, window, {
  lerDataValues: async () => ((await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown }).dataValues,
  aoMudarDataValues: (receber) =>
    chrome.storage.onChanged.addListener((mudancas, area) => {
      if (area === "sync" && mudancas.dataValues) receber(mudancas.dataValues.newValue);
    }),
  url: (caminho) => chrome.runtime.getURL(caminho),
});
