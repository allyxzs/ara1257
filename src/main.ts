
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, DEMO, toText } from "./painel.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args = process.argv.slice(2).filter(a => !a.startsWith("--lang"));
const cmd = args[0] || "";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1257 1.0.0");
  else if (cmd === "demo") process.stdout.write(toText(analyze({months:DEMO})));
  else if (cmd === "grafico") {
    const svg = graficoSvg(analyze({months:DEMO}));
    if (args[1]) { writeFileSync(args[1], svg); console.log("wrote " + args[1]); }
    else process.stdout.write(svg);
  }
  else if (cmd === "serve") serve();
  else if (cmd === "panel") {
    if (!args[1]) { console.error("usage: ara1257 panel <file.json>"); process.exit(1); }
    process.stdout.write(toText(analyze(JSON.parse(readFileSync(args[1],"utf8")))));
  }
  else console.log("ARA 1257 - Cash Flow Panel\nusage: ara1257 demo|panel <file.json>|grafico [path]|serve|--version");
} catch (e) { console.error("error: " + String(e)); process.exit(1); }
