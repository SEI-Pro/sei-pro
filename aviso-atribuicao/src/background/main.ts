import { type ApiBg, ligarServicoAviso } from "./servico";

declare const browser: unknown;
declare const chrome: unknown;

// `browser` (promises) quando existir; no Chrome, dist/background.js define `var browser = chrome` depois do importScripts.
ligarServicoAviso((typeof browser !== "undefined" ? browser : chrome) as ApiBg);
