
export interface Month { month: string; inflow: number; outflow: number; goal: number }
export interface Summary { totalIn: number; totalOut: number; net: number; goalPct: number;
  best: string; worst: string; cumulative: number[]; months: Month[] }
export const DEMO: Month[] = [
  {month:"2026-07",inflow:42000,outflow:36500,goal:6000},{month:"2026-08",inflow:45500,outflow:38900,goal:6000},
  {month:"2026-09",inflow:39800,outflow:37200,goal:6000},{month:"2026-10",inflow:51200,outflow:42100,goal:7000},
  {month:"2026-11",inflow:48900,outflow:40500,goal:7000},{month:"2026-12",inflow:53400,outflow:43800,goal:7000}];
export function analyze(input: unknown): Summary {
  const months = (input as {months?: Month[]})?.months;
  if (!Array.isArray(months) || months.length === 0) throw new Error("months must be a non-empty array");
  for (const m of months) {
    if (!m.month || !(m.inflow >= 0) || !(m.outflow >= 0) || !(m.goal >= 0)) throw new Error("invalid month entry");
  }
  const totalIn = months.reduce((s,m)=>s+m.inflow,0);
  const totalOut = months.reduce((s,m)=>s+m.outflow,0);
  const net = totalIn - totalOut;
  const goalTotal = months.reduce((s,m)=>s+m.goal,0);
  const goalPct = goalTotal > 0 ? Math.round(net/goalTotal*1000)/10 : 0;
  const nets = months.map(m=>m.inflow-m.outflow);
  const best = months[nets.indexOf(Math.max(...nets))].month;
  const worst = months[nets.indexOf(Math.min(...nets))].month;
  let run = 0; const cumulative = nets.map(v => (run += v));
  return {totalIn,totalOut,net,goalPct,best,worst,cumulative,months};
}
export function toJson(s: Summary): object {
  return {agent:"ara1257",
    metrics:[{k:"total_in",v:s.totalIn},{k:"total_out",v:s.totalOut},{k:"net",v:s.net},{k:"goal_pct",v:s.goalPct}],
    items:s.months.map((m,i)=>({t:m.month,v:m.inflow-m.outflow,d:"cum "+s.cumulative[i]})),
    best:s.best,worst:s.worst};
}
export function toText(s: Summary): string {
  let out = "ARA 1257 - Cash Flow Panel (demo, 2026-12-17)\n" +
    "inflows "+s.totalIn+" · outflows "+s.totalOut+" · net "+s.net+" · goal "+s.goalPct+"%\n" +
    "best "+s.best+" · worst "+s.worst+"\n";
  s.months.forEach((m,i)=>{ out += "- "+m.month+" net "+(m.inflow-m.outflow)+" cumulative "+s.cumulative[i]+"\n"; });
  return out;
}
