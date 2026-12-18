import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { demo, planBakery, DEMO_INPUT } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo totals and schedule", () => {
  const r = demo();
  assert.equal(r.total_units, 492);
  assert.equal(r.total_trays, 10 + 5 + 3 + 6);
  assert.ok(r.total_flour_kg > 15);
  const croissant = r.products[1];
  assert.equal(croissant.ready_at, "07:00");
  assert.equal(croissant.bake_at, "06:44");
  assert.equal(croissant.proof_at, "04:44");
  assert.equal(r.first_mix_at, "04:24");
});

test("batches respect oven capacity", () => {
  const r = planBakery({ ...DEMO_INPUT, oven_trays: 4 });
  assert.equal(r.products[0].batches, 3); // 10 trays / 4
  assert.ok(r.oven_minutes > demo().oven_minutes);
});

test("warnings", () => {
  const r = planBakery({ open_time: "05:00", oven_trays: 2, window_min: 60,
    products: DEMO_INPUT.products });
  assert.ok(r.warnings.includes("oven_overload"));
  assert.ok(r.warnings.includes("very_early_start"));
  assert.ok(r.warnings.includes("dough_by_feel"));
});

test("validation", () => {
  assert.throws(() => planBakery({ products: [] }));
  assert.throws(() => planBakery({ open_time: "25:00", products: DEMO_INPUT.products }));
  assert.throws(() => planBakery({ products: [{ name: "x", demand: 0, tray_capacity: 1,
    bake_min: 1, proof_min: 0, flour_g_per_unit: 1, oven_c: 200 }] }));
});

test("grafico deterministic and committed", () => {
  assert.equal(graficoSvg(), graficoSvg());
  const committed = readFileSync(new URL("../assets/grafico.svg", import.meta.url), "utf-8");
  assert.equal(committed, graficoSvg());
});
