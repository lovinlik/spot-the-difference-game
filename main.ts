// Harbor Lights — entry point. Copies the playable static game to out/.
import { cpSync, mkdirSync } from "node:fs";
mkdirSync("out", { recursive: true });
cpSync("game", "out", { recursive: true });
console.log("Spot the Difference written to out/index.html");
