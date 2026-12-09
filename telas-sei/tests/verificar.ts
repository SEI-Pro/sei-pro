import { resumo } from "./util";
import { verificarMarcadores } from "./verificar-marcadores";
import { verificarCaixas } from "./verificar-caixas";
import { verificarPaginas } from "./verificar-paginas";
import { verificarPesquisa } from "./verificar-pesquisa";
import { verificarShift } from "./verificar-shift";
import { verificarTabelas } from "./verificar-tabelas";
import { verificarMenu } from "./verificar-menu";
import { verificarModelo } from "./verificar-modelo";

verificarModelo();
verificarMenu();
verificarMarcadores();
await verificarTabelas();
verificarShift();
await verificarPesquisa();
await verificarPaginas();
await verificarCaixas();
resumo();
