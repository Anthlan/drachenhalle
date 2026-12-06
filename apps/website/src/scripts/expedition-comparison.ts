export type ComparisonSnapshot = {
  id: string; date: string; label: string; phase: string; phaseLabel: string;
  opponentServer: number; completeFrom: number | null; note: string; membership: string;
  players: [number, string, number][];
  alliances: {server: number; tag: string; name: string; members: number | null}[];
};
export type ComparisonMetric = 'points' | 'count' | 'median' | 'coverage';
export const clampComparisonMinimum = (value: number) => Number.isFinite(value)
  ? Math.max(1000, Math.min(1000000, Math.round(value / 1000) * 1000)) : 1000;
export const comparisonFloor = (a: ComparisonSnapshot, b: ComparisonSnapshot) =>
  Math.max(a.completeFrom ?? 1000, b.completeFrom ?? 1000);
export const completeAt = (snapshot: ComparisonSnapshot, minimum: number) =>
  snapshot.completeFrom !== null && minimum >= snapshot.completeFrom;
export function pointStatistics(points: number[]) {
  const sorted = [...points].sort((a,b) => a-b), n=sorted.length;
  return {count:n, points:sorted.reduce((sum,p)=>sum+p,0),
    median:n ? (n%2 ? sorted[Math.floor(n/2)] : (sorted[n/2-1]+sorted[n/2])/2) : null};
}
export function summarizeSnapshot(snapshot: ComparisonSnapshot, minimum: number) {
  const selected=snapshot.players.filter(p=>p[2]>=minimum);
  const servers=new Map([...new Set(snapshot.players.map(p=>p[0]))].map(server=>
    [server,{server,...pointStatistics(selected.filter(p=>p[0]===server).map(p=>p[2]))}]));
  const alliances=new Map(snapshot.alliances.map(a=>{
    const stats=pointStatistics(selected.filter(p=>p[0]===a.server&&p[1]===a.tag).map(p=>p[2]));
    return [`${a.server}:${a.tag}`,{...a,...stats,coverage:a.members!==null&&a.members>0 ? stats.count/a.members : null}];
  }));
  return {servers,alliances,complete:completeAt(snapshot,minimum)};
}
export function compareValues(a: number | null | undefined, b: number | null | undefined, reliable: boolean) {
  if(!reliable||a==null||b==null)return null;
  return {absolute:b-a, relative:a===0?null:(b-a)/a};
}
export function compareSnapshots(a: ComparisonSnapshot,b: ComparisonSnapshot,minimum:number) {
  const left=summarizeSnapshot(a,minimum),right=summarizeSnapshot(b,minimum);
  return {left,right,reliable:left.complete&&right.complete,
    differentPhases:a.phase!==b.phase||a.phase==='unknown'||b.phase==='unknown',
    alliances:[...new Set([...left.alliances.keys(),...right.alliances.keys()])].map(key=>({
      key,left:left.alliances.get(key)??null,right:right.alliances.get(key)??null,
    }))};
}
