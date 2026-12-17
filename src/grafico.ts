
import type { Summary } from "./painel.ts";
export function graficoSvg(s: Summary): string {
  const max = Math.max(1, ...s.cumulative.map(v=>Math.abs(v)));
  const pts = s.cumulative.map((v,i)=>{
    const x = 80 + i*(740/Math.max(1,s.cumulative.length-1));
    const y = 330 - (v/max)*240;
    return x.toFixed(1)+","+y.toFixed(1);
  }).join(" ");
  let bars = "";
  s.months.forEach((m,i)=>{
    const net = m.inflow-m.outflow; const h = Math.abs(net)/max*240;
    const x = 70 + i*(740/Math.max(1,s.months.length));
    bars += '<rect x="'+x.toFixed(1)+'" y="'+(330-h).toFixed(1)+'" width="52" height="'+h.toFixed(1)+'" rx="9" fill="#3b82f6" opacity="0.55"/>' +
      '<text x="'+x.toFixed(1)+'" y="362" font-size="15" fill="#c7d2e0">'+m.month.slice(5)+"</text>\n";
  });
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 420" font-family="sans-serif">\n' +
    '<rect width="900" height="420" fill="#050b1e"/>\n' +
    '<text x="40" y="48" font-size="28" fill="#ffffff">ARA 1257 - cumulative cash wave (demo)</text>\n' +
    bars + '<polyline points="'+pts+'" fill="none" stroke="#818cf8" stroke-width="5" stroke-linejoin="round"/>\n</svg>\n';
}
