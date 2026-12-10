import { defineConfig } from "@playwright/test";

// Ponta a ponta da EXTENSAO no SEI 3 local (sei3-local, http://localhost:8310/sei, teste/teste; SEI 3.1.7 / SIP 2.1.8).
//   cd modulo-sei && npx playwright test -c tests/e2e-sei3
// A extensao e a do dist da master (SEIPRO_E2E_DIST=<outro dist> para testar uma tag). O modulo montado no sei3-local
// e tirado do HTML pela rota de apoio.ts (a extensao roda sozinha, como no SEI 3 sem o modulo). Os testes CRIAM
// processos e documentos no sei3-local (base de testes descartavel: `docker compose down -v && ./iniciar.sh` recria).
// Tela de 1920x1000 por padrao (a da Renata, no relato da grade com meia largura).
export default defineConfig({
  testDir: ".",
  testMatch: /.*\.spec\.ts$/,
  outputDir: "../../saida/e2e-sei3-resultados",
  timeout: 300_000,
  workers: 1,
  fullyParallel: false,
  retries: 0,
  reporter: [["list"], ["json", { outputFile: "../../saida/e2e-sei3-resultados/relatorio.json" }]],
});
