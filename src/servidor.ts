// Local-only HTTP server (127.0.0.1:19530).
import { createServer } from "node:http";
import { demo, planBakery } from "./core.ts";
import { PAGE } from "./pagina.ts";

export const PORT = 19530;

export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, body: string, ctype = "application/json; charset=utf-8") => {
      res.writeHead(code, { "Content-Type": ctype });
      res.end(body);
    };
    if (req.method === "GET" && req.url === "/") {
      send(200, PAGE, "text/html; charset=utf-8");
    } else if (req.method === "GET" && req.url === "/api/health") {
      send(200, JSON.stringify({ ok: true, agente: "ara1953", porta: PORT }));
    } else if (req.method === "GET" && req.url === "/api/demo") {
      send(200, JSON.stringify(demo()));
    } else if (req.method === "POST" && req.url === "/api/plan") {
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try {
          send(200, JSON.stringify(planBakery(JSON.parse(body || "{}"))));
        } catch (e) {
          send(400, JSON.stringify({ error: String((e as Error).message ?? e) }));
        }
      });
    } else {
      send(404, JSON.stringify({ error: "not found" }));
    }
  });
}

export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => {
    console.log(`ara1953 · Bakery Production Planner: http://127.0.0.1:${PORT}`);
  });
}
