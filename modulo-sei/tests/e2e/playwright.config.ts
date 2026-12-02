import { defineConfig } from "@playwright/test";

// Ponta a ponta no SEI 5 local (sei5-local) com o modulo montado em /opt/sei/web/modulos/seipro.
//   cd modulo-sei && npm run build && npx playwright test -c tests/e2e
export default defineConfig({
  testDir: ".",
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
