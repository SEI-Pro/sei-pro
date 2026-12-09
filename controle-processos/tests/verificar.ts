import { resumo } from "./util";
import { verificarAcompanhamento } from "./verificar-acompanhamento";
import { verificarManifest } from "./verificar-manifest";
import { verificarBarra } from "./verificar-barra";
import { verificarAvisoPaginacao, verificarLocalizar, verificarMarcas } from "./verificar-marcas";

await verificarMarcas();
await verificarAvisoPaginacao();
await verificarLocalizar();
verificarManifest();
await verificarAcompanhamento();
await verificarBarra();
resumo();
