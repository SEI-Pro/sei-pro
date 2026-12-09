import { resumo } from "./util";
import { verificarEnvio } from "./verificar-envio";
import { verificarModelo } from "./verificar-modelo";

await verificarModelo();
await verificarEnvio();
resumo();
