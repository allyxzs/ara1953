// CLI: demo | plan <file.json> | grafico [out.svg] | serve | --version
import { readFileSync, writeFileSync } from "node:fs";
import { demo, planBakery } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const raw = process.argv.slice(2);
const args: string[] = [];
for (let i = 0; i < raw.length; i++) {
  if (raw[i] === "--lang") {
    if (!["en", "pt", "es"].includes(raw[i + 1] ?? "")) {
      console.error("error: --lang must be en|pt|es");
      process.exit(2);
    }
    i++;
  } else args.push(raw[i]);
}
const cmd = args[0] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") {
    console.log("ara1953 1.0.0");
  } else if (cmd === "demo") {
    console.log(JSON.stringify(demo(), null, 2));
  } else if (cmd === "plan") {
    if (!args[1]) { console.error("usage: ara1953 plan <file.json>"); process.exit(2); }
    console.log(JSON.stringify(planBakery(JSON.parse(readFileSync(args[1], "utf-8"))), null, 2));
  } else if (cmd === "grafico") {
    const out = args[1] ?? "assets/grafico.svg";
    writeFileSync(out, graficoSvg());
    console.log(out);
  } else if (cmd === "serve") {
    serve();
  } else {
    console.error("usage: ara1953 demo|plan <file.json>|grafico [path]|serve|--version [--lang en|pt|es]");
    process.exit(2);
  }
} catch (e) {
  console.error("error:", (e as Error).message ?? e);
  process.exit(1);
}
