import { resumo } from "./util";
import { verificarMarcadores } from "./verificar-marcadores";
import { verificarShift } from "./verificar-shift";
import { verificarTabelas } from "./verificar-tabelas";
import { verificarMenu } from "./verificar-menu";
import { verificarModelo } from "./verificar-modelo";

verificarModelo();
verificarMenu();
verificarMarcadores();
await verificarTabelas();
verificarShift();
resumo();
