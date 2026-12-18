import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { makeServer, PORT } from "../src/servidor.ts";

let server: ReturnType<typeof makeServer>;
let base = "";

before(async () => {
  server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("health and demo", async () => {
  const health = await (await fetch(base + "/api/health")).json();
  assert.deepEqual(health, { ok: true, agente: "ara1953", porta: PORT });
  const demo = await (await fetch(base + "/api/demo")).json();
  assert.equal(demo.total_units, 492);
});

test("post plan and error", async () => {
  const ok = await fetch(base + "/api/plan", { method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ products: [{ name: "Broa", demand: 30, tray_capacity: 10,
      bake_min: 25, proof_min: 30, flour_g_per_unit: 40, oven_c: 190 }] }) });
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).total_trays, 3);
  const bad = await fetch(base + "/api/plan", { method: "POST",
    headers: { "Content-Type": "application/json" }, body: "{\"products\":[]}" });
  assert.equal(bad.status, 400);
});
