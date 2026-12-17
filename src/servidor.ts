
import { createServer } from "node:http";
import { analyze, DEMO, toJson } from "./painel.ts";
import { PAGINA } from "./pagina.ts";
export function criarServidor() {
  return createServer((req, res) => {
    const url = req.url || "/";
    if (url === "/api/health") { res.writeHead(200,{"Content-Type":"application/json"});
      res.end(JSON.stringify({ok:true,agente:"ara1257",porta:12570})); return; }
    if (url === "/api/demo") { res.writeHead(200,{"Content-Type":"application/json"});
      res.end(JSON.stringify(toJson(analyze({months:DEMO})))); return; }
    if (url === "/api/panel" && req.method === "POST") {
      let body = ""; req.on("data", c => body += c);
      req.on("end", () => { try {
          res.writeHead(200,{"Content-Type":"application/json"});
          res.end(JSON.stringify(toJson(analyze(JSON.parse(body)))));
        } catch (e) { res.writeHead(400,{"Content-Type":"application/json"});
          res.end(JSON.stringify({error:String(e)})); } });
      return;
    }
    if (url === "/") { res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}); res.end(PAGINA); return; }
    res.writeHead(404,{"Content-Type":"application/json"}); res.end(JSON.stringify({error:"not found"}));
  });
}
export function serve(): void {
  criarServidor().listen(12570, "127.0.0.1", () => console.log("ARA 1257 at http://127.0.0.1:12570"));
}
