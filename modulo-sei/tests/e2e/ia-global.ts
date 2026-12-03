// globalSetup do Playwright: com SEIPRO_E2E_IA=1, liga a IA do modulo no ConfiguracaoSEI.php do sei5-local para a
// rodada inteira (regressao das fases 1 e 2 COM IA configurada) e devolve o arquivo byte a byte no fim.
//
//   SEIPRO_E2E_IA=1 SEIPRO_E2E_CONFIG_SEI=<sei5-local>/config/ConfiguracaoSEI.php \
//     npx playwright test -c tests/e2e modulo guarda fase2 gaveta-janelas
//
// Ninguem conversa com o Agente nessas fases: a Url aponta para uma porta fechada e a chave e falsa.
import { CONFIG_SEI, ConfiguracaoProvisoria } from "./config-sei";

export default async function iaGlobal(): Promise<(() => Promise<void>) | undefined> {
  if (process.env.SEIPRO_E2E_IA !== "1") return undefined;
  if (!CONFIG_SEI) throw new Error("SEIPRO_E2E_IA=1 pede SEIPRO_E2E_CONFIG_SEI (caminho do ConfiguracaoSEI.php do sei5-local)");
  const cfg = new ConfiguracaoProvisoria();
  await cfg.preparar();
  try {
    await cfg.aplicar({ url: "http://host.docker.internal:9/v1", chave: "sk-falsa-e2e-global" });
  } catch (e) {
    await cfg.restaurar();
    throw e;
  }
  return () => cfg.restaurar();
}
