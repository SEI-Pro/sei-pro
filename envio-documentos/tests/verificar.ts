import { resumo } from "./util";
import { verificarEnvio } from "./verificar-envio";
import { verificarModelo } from "./verificar-modelo";
import { verificarPagina } from "./verificar-pagina";

await verificarModelo();
await verificarEnvio();
await verificarPagina();
resumo();
