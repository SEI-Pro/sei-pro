import { resumo } from "./util";
import { verificarAcompanhamento } from "./verificar-acompanhamento";
import { verificarBarra } from "./verificar-barra";
import { verificarMarcas } from "./verificar-marcas";

await verificarMarcas();
await verificarAcompanhamento();
await verificarBarra();
resumo();
