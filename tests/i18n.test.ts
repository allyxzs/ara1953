import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

test("trilingual page: same keys in en/pt/es", () => {
  const m = /const I18N=(\{.*\});/.exec(PAGE);
  assert.ok(m);
  const i18n = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(i18n).sort(), ["en", "es", "pt"]);
  const keys = ["en", "pt", "es"].map((l) => Object.keys(i18n[l]).sort());
  assert.deepEqual(keys[0], keys[1]);
  assert.deepEqual(keys[0], keys[2]);
  for (const k of ["tagline", "formTitle", "submit", "resultTitle", "openTime", "ovenTrays", "windowMin", "productsJson", "units", "trays", "flour", "ovenLoad", "firstMix", "product", "demand", "batches", "oven", "mix", "proof", "bake", "ready", "oven_overload", "oven_near_full", "very_early_start", "dough_by_feel", "error"]) assert.ok(keys[0].includes(k), k);
  assert.ok(PAGE.includes('data-lang="pt"') && PAGE.includes('data-lang="es"'));
  assert.ok(PAGE.includes("localStorage"));
  assert.ok(PAGE.includes('<html lang="en">'));
});

test("three READMEs link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md"]) {
      assert.ok(txt.includes(other), `${f} must link ${other}`);
    }
  }
});
