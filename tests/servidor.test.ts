
import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
test("health and demo endpoints", async () => {
  const srv = criarServidor();
  await new Promise<void>(r => srv.listen(0, "127.0.0.1", r));
  const addr = srv.address() as {port:number};
  try {
    const h = await (await fetch("http://127.0.0.1:"+addr.port+"/api/health")).json() as {porta:number};
    assert.equal(h.porta, 12570);
    const d = await (await fetch("http://127.0.0.1:"+addr.port+"/api/demo")).json() as {metrics:unknown[]};
    assert.equal(d.metrics.length, 4);
    const p = await fetch("http://127.0.0.1:"+addr.port+"/api/panel",
      {method:"POST",headers:{"Content-Type":"application/json"},
       body:JSON.stringify({months:[{month:"2026-12",inflow:100,outflow:40,goal:50}]})});
    assert.equal(p.status, 200);
  } finally { srv.close(); }
});
