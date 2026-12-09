import { verificarBotoes } from "./verificar-botoes";

let n = 0;
async function teste(nome: string, fn: () => void | Promise<void>) {
  await fn();
  console.log(`OK ${++n}: ${nome}`);
}

await verificarBotoes(teste);
console.log(`\n${n} testes ok`);
