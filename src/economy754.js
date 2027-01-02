import {gameNow} from "./server-clock806.js";
// Weekly aggregated trade activity. Uses existing leaderboard summaries and the
// shared daily ranking pulse, so no new collection, listener or per-trade write.
const WEEK=7*86400000;
const limit=(n,a,b)=>Math.max(a,Math.min(b,n));
export const season754=now=>Math.floor((now-3*86400000)/WEEK);
export const region754=s=>String(s.empire?.location?.state||"Brasil").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().slice(0,36)||"brasil";
export function trade754(s,c,type,now=gameNow()){
 if(!s.tutorialComplete||!c?.id)return;
 const week=season754(now),e=s.economy754?.week===week?s.economy754:(s.economy754={week,buy:0,sale:0,themed:0,models:{}});
 e[type]=(e[type]||0)+1;if(type==="sale"){const i=((week%4)+4)%4;const match=i===0?c.year<=2000:i===1?c.power>=300:i===2?/elétr|híbr/i.test(c.fuel):!!c.custom||c.price>=500000;if(match)e.themed=(e.themed||0)+1;}const id=c.variantOf||c.id;
 const entry=e.models[id]||[0,0,c.brand];entry[type==="buy"?0:1]++;e.models[id]=entry;
 const keys=Object.keys(e.models);if(keys.length>80)delete e.models[keys[0]];
}
export function publicEconomy754(s,now=gameNow()){const e=s.economy754;return e?.week===season754(now)?{week:e.week,buy:e.buy,sale:e.sale,themed:e.themed||0,models:e.models,region:region754(s)}:{week:season754(now),buy:0,sale:0,models:{},region:region754(s)};}
const bump=(o,k,b,s)=>{if(!k||["__proto__","constructor","prototype"].includes(k))return;const a=o[k]??=[0,0];a[0]+=b;a[1]+=s;};
const ratio=([b,s])=>Math.round(limit((b-s)/(b+s+12)*.12,-.12,.12)*10000)/10000;
export function aggregateEconomy754(players,now=gameNow()){
 const week=season754(now),model={},brand={},region={};let purchases=0,sales=0,participants=0;
 for(const p of players.flatMap(p=>[p,...(p.branches750||[])])){const e=p.economy754;if(e?.week!==week)continue;
  if(e.buy||e.sale)participants++;purchases+=limit(Number(e.buy)||0,0,2500);sales+=limit(Number(e.sale)||0,0,2500);
  for(const [id,v] of Object.entries(e.models||{}).slice(0,80)){if(!Array.isArray(v))continue;const b=limit(Number(v[0])||0,0,100),s=limit(Number(v[1])||0,0,100);bump(model,id,b,s);bump(brand,String(v[2]).slice(0,60),b,s);bump(region,String(e.region||"brasil").slice(0,36),b,s);}
 }
 const convert=(o,max)=>Object.fromEntries(Object.entries(o).sort((a,b)=>(b[1][0]+b[1][1])-(a[1][0]+a[1][1])).slice(0,max).map(([k,v])=>[k,ratio(v)]));
 return {week,at:now,purchases,sales,participants,models:convert(model,250),brands:convert(brand,70),regions:convert(region,40)};
}
let index={};let version=0;
export function setEconomy754(v){const next=v||{};if(next.at!==index.at||next.week!==index.week){index=next;version++;}}
export const economyVersion754=()=>version;
export const marketEconomy754=c=>limit((Number(index.models?.[c.variantOf||c.id])||0)+(Number(index.brands?.[c.brand])||0)*.5,-.15,.15);
export const regionEconomy754=s=>limit((Number(index.regions?.[region754(s)])||0)*.5,-.06,.06);
export const economyIndex754=()=>index;
export const SEASONS754=["Festival de clássicos","Semana de performance","Expansão elétrica","Circuito de colecionadores"];
export function seasonProgress754(s,now=gameNow()){
 const week=season754(now),level=Math.max(1,Math.min(100,s.level||1)),tier=Math.max(1,Math.ceil(level/10)),local=publicEconomy754(s,now),shared=index.week===week?index:{};
 const theme=SEASONS754[((week%SEASONS754.length)+SEASONS754.length)%SEASONS754.length];
 const personal=[{id:"buy",name:"Aquisições",value:local.buy,goal:5*tier},{id:"sale",name:"Vendas",value:local.sale,goal:8*tier},{id:"theme",name:"Vendas do tema da temporada",value:local.themed||0,goal:3*tier},{id:"network",name:"Desafio comunitário",value:shared.sales||0,goal:Math.max(25,(shared.participants||1)*20)}];
 return {week,theme,personal,tier,claims:s.season754?.week===week?s.season754.claims||[]:[],end:(week+1)*WEEK+3*86400000,updated:shared.at||0,participation:local.sale};
}
export function claimSeason754(s,id,now=gameNow()){
 const p=seasonProgress754(s,now),target=p.personal.find(x=>x.id===id);if(!target||target.value<target.goal||p.claims.includes(id)||id==="network"&&p.participation<8*p.tier)throw Error("Meta ainda não disponível ou já resgatada.");
 if(s.season754?.week!==p.week)s.season754={week:p.week,claims:[]};s.season754.claims.push(id);
 const factor=id==="network"?3:id==="sale"||id==="theme"?2:1;s.pistons=(s.pistons||0)+100*p.tier*factor;s.cash=(s.cash||0)+5000*p.tier*factor;s.xp=(s.xp||0)+50*p.tier*factor;
}
