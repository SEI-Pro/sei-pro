import { defineConfig } from "@playwright/test";

// Ponta a ponta no SEI 5 local (sei5-local) com o modulo montado em /opt/sei/web/modulos/seipro.
//   cd modulo-sei && npm run build && npx playwright test -c tests/e2e
// Fase 3 (Agente de IA): SEIPRO_E2E_CONFIG_SEI=<sei5-local>/config/ConfiguracaoSEI.php (fase3.spec.ts liga e desliga a
// IA nesse arquivo e o devolve byte a byte). SEIPRO_E2E_IA=1: a rodada inteira com IA configurada (ia-global.ts).
// Provedor real (opcional, custa tokens): SEIPRO_E2E_REAL_CHAVE=<chave> (+ SEIPRO_E2E_REAL_URL/_MODELO/_AUXILIAR);
// ver provedor-real.spec.ts.
export default defineConfig({
  testDir: ".",
  globalSetup: "./ia-global.ts",
  outputDir: "../../saida/e2e-resultados",
  timeout: 240_000,
  workers: 1,
  fullyParallel: false,
  retries: 0,
  reporter: [["list"], ["json", { outputFile: "../../saida/e2e-resultados/relatorio.json" }]],
  use: {
    baseURL: "http://localhost:8800/sei/",
    browserName: "chromium",
    headless: true,
    viewport: { width: 1400, height: 900 },
  },
});
