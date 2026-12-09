import { verificarBotoes } from "./verificar-botoes";
import { verificarExportar } from "./verificar-exportar";
import { verificarMidia } from "./verificar-midia";
import { verificarHash } from "./verificar-hash";
import { verificarIntegridade } from "./verificar-integridade";

let n = 0;
async function teste(nome: string, fn: () => void | Promise<void>) {
  await fn();
  console.log(`OK ${++n}: ${nome}`);
}

await verificarBotoes(teste);
await verificarHash(teste);
await verificarIntegridade(teste);
await verificarExportar(teste);
await verificarMidia(teste);
console.log(`\n${n} testes ok`);
