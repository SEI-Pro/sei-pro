import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { autopreencherSenha } from "./senha";

if (!extensaoDeveCeder(document, window)) autopreencherSenha(document, window);
