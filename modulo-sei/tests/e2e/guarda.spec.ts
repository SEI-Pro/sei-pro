import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

/**
 * SEI em HTTP sem TLS: o navegador nao manda Sec-Fetch-Dest, o servidor nao sabe se a pagina e quadro e poe os
 * arquivos de blocos all_frames=false atras de uma guarda (document.write so na janela de topo). Aqui o HTML sai do
 * injetor PHP real e e servido por page.route numa origem http comum (nao precisa do SEI local): confere a ordem de
 * execucao (sincronos na hora, defer depois da analise) e que os quadros nao carregam os arquivos so-topo.
 */
const PHP = join(resolve(dirname(fileURLToPath(import.meta.url)), "..", ".."), "php", "MdSeiProInjetor.php");

function paginaInjetada(): string {
  const codigo = `
require ${JSON.stringify(PHP)};
function bloco($js, $quadros, $inicio) {
  return array('incluir' => array('^/sei/.*$'), 'excluir' => array(), 'js' => $js, 'css' => array(),
    'run_at' => $inicio ? 'document_start' : 'document_idle', 'all_frames' => $quadros);
}
$t = array('versao' => '1', 'blocos' => array(
  bloco(array('js/topo-ini.js'), false, true),
  bloco(array('js/todos.js'), true, true),
  bloco(array('js/topo-fim.js'), false, false),
  bloco(array('js/todos-fim.js'), true, false),
));
$i = new MdSeiProInjetor($t, array('script' => '/sei/controlador.php', 'uri' => '/sei/controlador.php?acao=x',
  'cabecalhos' => array('Content-Type: text/html'), 'destino' => ''), array('versao' => '1', 'base' => '/sei/modulos/seipro/'));
echo $i->processarPedaco(file_get_contents('php://stdin'), PHP_OUTPUT_HANDLER_START | PHP_OUTPUT_HANDLER_FINAL);
`;
  const marca = (n: string) => `<script>(window.ordem=window.ordem||[]).push(${JSON.stringify(n)})</script>`;
  const original = `<!doctype html><html><head><title>t</title>${marca("pagina-head")}</head><body>${marca("corpo")}<iframe src="/sei/controlador.php?acao=x&q=1"></iframe></body></html>`;
  return execFileSync("php", ["-r", codigo], { input: original }).toString();
}

test("sem Sec-Fetch-Dest: so-topo carrega so na janela de topo, na ordem", async ({ page }) => {
  const html = paginaInjetada();
  expect(html).toContain("document.write(");
  await page.route("http://sei.exemplo.test/**", async (rota) => {
    const url = new URL(rota.request().url());
    if (url.pathname === "/sei/controlador.php") return rota.fulfill({ contentType: "text/html", body: html });
    const m = /\/ext\/js\/([a-z-]+)\.js$/.exec(url.pathname);
    if (m) {
      return rota.fulfill({
        contentType: "text/javascript",
        body: `(window.ordem=window.ordem||[]).push(${JSON.stringify(m[1])}+":"+document.readyState)`,
      });
    }
    return rota.fulfill({ contentType: "text/javascript", body: "" });
  });
  await page.goto("http://sei.exemplo.test/sei/controlador.php?acao=x");
  const quadro = page.frames().find((f) => f.url().includes("q=1"));
  expect(quadro).toBeTruthy();
  await quadro!.waitForLoadState("load");
  const topo = await page.evaluate(() => ({
    ordem: (window as unknown as { ordem: string[] }).ordem,
    carregados: (window as unknown as { SEIPRO_MODULO: { carregados: string[] } }).SEIPRO_MODULO.carregados,
  }));
  const noQuadro = await quadro!.evaluate(() => ({
    ordem: (window as unknown as { ordem: string[] }).ordem,
    carregados: (window as unknown as { SEIPRO_MODULO: { carregados: string[] } }).SEIPRO_MODULO.carregados,
  }));
  expect(topo.ordem).toEqual([
    "topo-ini:loading",
    "todos:loading",
    "pagina-head",
    "corpo",
    "topo-fim:interactive",
    "todos-fim:interactive",
  ]);
  expect(noQuadro.ordem).toEqual(["todos:loading", "pagina-head", "corpo", "todos-fim:interactive"]);
  expect([...topo.carregados].sort()).toEqual(["js/todos-fim.js", "js/todos.js", "js/topo-fim.js", "js/topo-ini.js"]);
  expect([...noQuadro.carregados].sort()).toEqual(["js/todos-fim.js", "js/todos.js"]);
});
