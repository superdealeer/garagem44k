import {gameNow} from "./server-clock806.js";
import {salvageOffers,salvageEligible,newSalvage} from "./salvage.js";
import {garageCount} from "./official-2026.js";
import {ensureQuota,noteBuy} from "./beta.js";
import {rank64Add} from "./rank64.js";
// Persistent career activities. All rewards are virtual, deterministic and claimed once.
import {getItem} from "./catalog.js";
import {careerLevel} from "./progression.js";
import {vehicleGroups} from "./vehicle-groups.js";
const DAY=86400000, WEEK=7*DAY, HOUR=3600000;
export const routes70={
 trader:{name:"Negociante",description:"Vendas variadas e contratos de volume."},
 specialist:{name:"Especialista",description:"Fidelização e domínio de marcas."},
 collector:{name:"Colecionador",description:"Conservação e competições de exposição."},
};
export const challenges70=[
 {id:"volume",title:"Rede de concessionárias",goal:12,level:1,kind:"sale",cash:10000},
 {id:"sport",title:"Semana de performance",goal:5,level:5,kind:"sport",cash:25000},
 {id:"loyal",title:"Clientes fiéis",goal:3,level:3,kind:"loyal",cash:16000}
];
export const franchises70=[{level:5,cost:65000,slots:4},{level:12,cost:250000,slots:8},{level:22,cost:950000,slots:15}];
export const week70=now=>Math.floor((now+3*DAY)/WEEK);
export function state70(s,now=gameNow()){
 const e=s.expansion70??={route:"trader",contracts:{},clients:{},franchise:0,partners:{},results:[],competition:null};
 e.route??="trader";e.franchise??=0;e.contracts??={};e.clients??={};e.partners??={};e.results??=[];
 const week=week70(now);
 if(e.week!==week){e.week=week;e.contracts={};}
 return e;
}
export function contractReward70(s,c,now=gameNow()){
 const l=careerLevel(s),e=state70(s,now);const multiplier=1+Math.min(25,l-1)*.035+(e.route==="trader"?.1:0);
 return Math.round(c.cash*multiplier*(s.vipUntil>now?1.3:1));
}
export function trackSale70(s,car,client,now=gameNow()){
 if(!car||!s.tutorialComplete)return;
 const e=state70(s,now);let loyal=false;
 if(client?.name&&!client.rivalId&&!client.connect){
  const k=client.name.slice(0,70),old=e.clients[k];loyal=!!old;
  e.clients[k]={n:(old?.n||0)+1,at:now,brand:car.brand};
  const ordered=Object.entries(e.clients).sort((a,b)=>b[1].at-a[1].at).slice(0,40);
  e.clients=Object.fromEntries(ordered);
 }
 for(const c of challenges70){const p=e.contracts[c.id];if(!p||p.claimed)continue;
  if(c.kind==="sale"||c.kind==="sport"&&(car.power>=300||vehicleGroups(car).includes("Esportivos"))||c.kind==="loyal"&&loyal)
   p.progress=Math.min(c.goal,(p.progress||0)+1);
 }
}
export function loyalCustomer70(s,p,n,now=gameNow()){
 if(!s.tutorialComplete||p.type!=="sell")return;
 const e=state70(s,now),entries=Object.entries(e.clients).filter(([,v])=>v.at<now-10*60000);
 if(n%((e.route==="specialist")?5:8)!==0||!entries.length)return;
 const [name,v]=entries[n%entries.length];p.name=name;p.loyalty70=v.n;p.defaultRisk=Math.max(0,p.defaultRisk-2);p.salesBoost=(p.salesBoost||0)+Math.min(5,v.n);
}
export const serial70=u=>"44K-"+String(u.id||"").replace(/[^a-z0-9]/gi,"").slice(0,12).toUpperCase();
export function noteUnit70(u,action,now=gameNow()){
 if(!u)return;
 const a=u.provenance70??=[];if(a.at(-1)?.action===action)return;
 a.push({action,at:now});u.provenance70=a.slice(-12);
}
export function competitionScore70(u){
 const c=getItem(u?.modelId);if(!c)return 0;
 return Math.round(Math.min(100,u.condition||0)*4+Math.min(100,u.cleanliness??100)*2+Math.min(1800,c.power||0)*.14+Math.min(12,(u.tuning||[]).length)*14);
}
export function advance70(s,now=gameNow()){
 const e=state70(s,now),r=e.competition;if(!r||r.end>now)return;
 const u=s.inventory.find(x=>x.id===r.unitId);
 if(u)delete u.exhibition;
 const won=r.score>=r.target,prize=won?r.prize:0;
 s.cash+=prize;e.results.unshift({...r,won,prize});e.results=e.results.slice(0,12);e.competition=null;
}
export function command70(s,args,now=gameNow(),api={}){
 advance70(s,now);const e=state70(s,now),l=careerLevel(s),op=args.op;
 if(op==="route"){if(!routes70[args.id])throw Error("Especialização inválida.");if(e.routeChanged&&now-e.routeChanged<DAY)throw Error("Aguarde 24h para mudar sua estratégia.");e.route=args.id;e.routeChanged=now;return true;}
 if(op==="contract"){const c=challenges70.find(x=>x.id===args.id);if(!c||l<c.level||e.contracts[c.id])throw Error("Contrato indisponível.");e.contracts[c.id]={progress:0,accepted:now,claimed:false};return true;}
 if(op==="claim"){const c=challenges70.find(x=>x.id===args.id),p=e.contracts[args.id];if(!c||!p||p.claimed||p.progress<c.goal)throw Error("Contrato não concluído.");p.claimed=true;s.cash+=contractReward70(s,c,now);return true;}
 if(op==="franchise"){const t=franchises70[e.franchise||0];if(!t||l<t.level||s.cash<t.cost)throw Error("Expansão indisponível: confira nível e saldo.");s.cash-=t.cost;s.capacity+=t.slots;e.franchise++;return true;}
 if(op==="partner"){const brand=String(args.id||"");if((s.empire?.soldBrands?.[brand]||0)<20||e.partners[brand])throw Error("Venda 20 veículos da marca primeiro.");e.partners[brand]={at:now};return true;}
 if(op==="barnStart"){if(l<3||e.barn?.week===week70(now))throw Error("Uma pista por semana, a partir do nível 3.");const offered=salvageOffers(s,now,s.salvageSettings||{});const o=offered.find(x=>!s.empire?.salvage?.some(v=>v.offer===x.id));if(!o)throw Error("Nenhuma pista disponível.");e.barn={week:week70(now),offer:o,revealAt:now+15*60000,used:false};return true;}
 if(op==="barnBuy"){const b=e.barn,c=getItem(b?.offer?.modelId),o=b?.offer;if(!b||b.used||b.week!==week70(now)||b.revealAt>now||!salvageEligible(c,s,now)||!o)throw Error("Pista indisponível.");const projects=s.empire?.salvage;if(!projects||projects.length>=10||projects.some(v=>v.offer===o.id))throw Error("Projeto já em andamento ou limite atingido.");if(garageCount(s)+(api.reservedSlots?.(s)||0)>=s.capacity)throw Error("Garagem lotada.");const cost=Math.max(1,Math.round(o.cost*.8));if(s.cash<cost)throw Error("Saldo insuficiente.");ensureQuota(s,"purchase");s.cash-=cost;s.purchases++;noteBuy(s,"physical",c);rank64Add(s,"salvageSpent",cost);projects.push(newSalvage({...o,cost},api.uid?.()||"barn-"+now,now));b.used=true;return true;}
 if(op==="compete"){
  if(l<3||e.competition||e.lastCompetition&&now-e.lastCompetition<6*HOUR)throw Error("Próxima competição indisponível.");
  const u=s.inventory.find(x=>x.id===args.id),c=getItem(u?.modelId);
  if(!u||!c||u.service||u.displayed||u.exhibition||u.warrantyLoan||u.history?.quarantine)throw Error("Selecione um exemplar disponível.");
  const fee=Math.max(500,Math.min(25000,Math.round(c.price*.001)));
  if(s.cash<fee)throw Error("Saldo insuficiente.");
  const score=competitionScore70(u)+(e.route==="collector"?25:0),target=600+Math.min(120,l*2);
  s.cash-=fee;u.exhibition="competition70";e.lastCompetition=now;e.competition={unitId:u.id,modelId:u.modelId,score,target,end:now+15*60000,prize:fee*3};return true;
 }
 throw Error("Operação inválida.");
}
export function partnerBoost70(s,c){return s.expansion70?.partners?.[c?.brand]?2:0;}
