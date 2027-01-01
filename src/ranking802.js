// Four equal-weight percentile metrics. Only real account matrices are the
// comparison population; branches remain visible without multiplying accounts.
export const DIVISIONS802=["Sem Classificação","Bronze","Prata","Ouro","Platina","Diamante","Global"];
export const RANK_METRICS802=[["sales","Vendas"],["bestProfit","Maior lucro por venda"],["profit","Lucro acumulado"],["wealth","Patrimônio total"]];
const n=v=>Number.isFinite(Number(v))?Number(v):0;
export function rankMetrics802(p){return {sales:Math.max(0,n(p.rank802?.sales??p.sales)),bestProfit:Math.max(0,n(p.rank802?.bestProfit??p.rank64?.stats?.bestProfit)),profit:n(p.rank802?.profit??p.profit),wealth:n(p.rank802?.wealth??p.wealth)};}
export function rankProjection802(s,wealth,level){return {...rankMetrics802({...s,wealth}),level:n(level),google:s.googleLinked802===true};}
function lower(a,x){let l=0,r=a.length;while(l<r){const m=(l+r)>>1;if(a[m]<x)l=m+1;else r=m;}return l;}
export function rankRows802(accounts){
 const matrices=[...new Map(accounts.filter(p=>p?.uid&&!p.virtual&&!p.branch&&!String(p.uid).includes("~")).map(p=>[p.uid,p])).values()];
 const sorted=RANK_METRICS802.map(([k])=>matrices.map(p=>rankMetrics802(p)[k]).sort((a,b)=>a-b));
 const score=p=>{const m=rankMetrics802(p);return RANK_METRICS802.reduce((sum,[k],i)=>sum+lower(sorted[i],m[k]),0);};
 const scores=matrices.map(score).sort((a,b)=>a-b);
 return matrices.flatMap(owner=>[owner,...(owner.branches750||[]).filter(p=>p?.uid).map(p=>({...p,branch:true,ownerUid:owner.uid,ownerName:owner.name}))].map(p=>{
  const metrics=rankMetrics802(p),points=score(p),denom=Math.max(1,matrices.length-(p.branch?0:1)),percentile=Math.min(100,100*lower(scores,points)/denom);
  const global=owner.rank802?.google===true&&n(owner.rank802?.level)>=50&&percentile>=75;
  const division=metrics.sales===0?"Sem Classificação":global?"Global":percentile>=75?"Diamante":percentile>=60?"Platina":percentile>=40?"Ouro":percentile>=20?"Prata":"Bronze";
  return {...p,metrics802:metrics,percentile802:percentile,points802:points,division802:division};
 })).sort((a,b)=>b.points802-a.points802||b.metrics802.sales-a.metrics802.sales||b.metrics802.profit-a.metrics802.profit||String(a.uid).localeCompare(String(b.uid)));
}
