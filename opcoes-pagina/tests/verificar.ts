import { resumo } from "./util";
import { verificarArmazenamento } from "./verificar-armazenamento";
import { verificarAvisoAtribuicao, verificarAvisoAtribuicaoAsync } from "./verificar-aviso-atribuicao";
import { verificarBusca } from "./verificar-busca";
import { verificarConfig } from "./verificar-config";
import { verificarPerfis } from "./verificar-perfis";
import { verificarRender } from "./verificar-render";
import { verificarSchema } from "./verificar-schema";

verificarSchema();
verificarConfig();
verificarRender();
verificarBusca();
verificarAvisoAtribuicao();
await verificarAvisoAtribuicaoAsync();
await verificarArmazenamento();
verificarPerfis();
resumo();
