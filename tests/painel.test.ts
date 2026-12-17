
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, DEMO, toJson } from "../src/painel.ts";
import { graficoSvg } from "../src/grafico.ts";
import { PAGINA } from "../src/pagina.ts";
test("demo totals", () => { const s = analyze({months:DEMO});
  assert.equal(s.totalIn, 280800); assert.equal(s.totalOut, 239000); assert.equal(s.net, 41800);
  assert.equal(s.best, "2026-12"); assert.equal(s.worst, "2026-09");
  assert.equal(s.cumulative[s.cumulative.length-1], 41800); });
test("goal pct", () => { assert.equal(analyze({months:DEMO}).goalPct, 107.2); });
test("rejects empty", () => { assert.throws(() => analyze({months:[]})); assert.throws(() => analyze({})); });
test("json shape", () => { const j = toJson(analyze({months:DEMO})) as {metrics:unknown[]};
  assert.equal(j.metrics.length, 4); });
test("chart deterministic", () => { const s = analyze({months:DEMO});
  assert.equal(graficoSvg(s), graficoSvg(s)); assert.ok(graficoSvg(s).includes("<svg")); });
test("trilingual page", () => {
  for (const k of ['"en"','"pt"','"es"','data-lang="en"','data-lang="pt"','data-lang="es"',"localStorage","ara1257-lang"])
    assert.ok(PAGINA.includes(k), "missing " + k);
  for (const k of ["title","slogan","demo_btn","run_btn","total_in","total_out","net","goal_pct","hero"]) {
    const count = PAGINA.split('"'+k+'":').length - 1;
    assert.equal(count, 3, "key " + k + " must exist in en/pt/es"); } });
test("readmes link each other", () => {
  for (const f of ["README.md","README.pt-BR.md","README.es.md"]) {
    const t = readFileSync(f, "utf8");
    for (const l of ["README.md","README.pt-BR.md","README.es.md","assets/demo.gif","assets/print.png","assets/grafico.svg"])
      assert.ok(t.includes(l), f + " missing " + l); } });
