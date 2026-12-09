import { resumo } from "./util";
import { verificarAcompanhamento } from "./verificar-acompanhamento";
import { verificarMarcas } from "./verificar-marcas";

await verificarMarcas();
await verificarAcompanhamento();
resumo();
