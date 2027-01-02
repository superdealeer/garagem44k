import {isLead913,advanceLeads913} from "./leads913.js";
import {inTransit} from "../../transport.js";
import {modifiersConfig901} from "./modifier-policy901.js";
import {cars,getItem,npcNames} from "../../catalog.js";
import {gameNow} from "../../server-clock806.js";
import {bodySegment,collectionsFor} from "../../vehicle-taxonomy804.js";
import {careerLevel,featureUnlocked,salesBonus,riskReduction} from "../../progression.js";
import {purchaseBlock,availableAt,auctionNPCAllowed} from "../../season.js";
import {eventOnly} from "../../admin-events.js";
import {detranBlocked762} from "../../detran762.js";
import {vehicleValue} from "../../official-2026.js";
import {modelRoot73} from "../../color73.js";
import {currentStage761} from "../../workshop761.js";
import {stageLevel762} from "../../progression762.js";
import {config900,PROFILES900,tier900,segmentID900,SEGMENTS900} from "./config900.js";
import {bankTransfer900,bankRecord900,bankVolume900,salesFees900,postFees900} from "../bank/account900.js";
const round=Math.round,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rand=(a,b)=>a+Math.random()*(b-a);
const uid=()=>globalThis.crypto?.randomUUID?.()||gameNow()+"-"+Math.random().toString(36).slice(2);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const weighted=a=>{let r=Math.random()*a.reduce((n,x)=>n+x[1],0);for(const [x,w] of a){r-=w;if(r<=0)return x;}return a.at(-1)?.[0];};
const base=c=>Number(c?.editableBasePrice??c?.basePrice??c?.price)||1;
const source=u=>String(u?.origin765||"")+" "+String(u?.dossier72?.origin||"");
export const available900=u=>!!u&&!detranBlocked762(u)&&!u.service&&!u.displayed&&!u.exhibition&&!u.warrantyLoan&&!u.branch72&&!u.history?.quarantine&&!u.branchTransfer750&&!eventOnly(getItem(u.modelId));
export const offered900=(s,u,id)=>available900(u)&&!(s.chat||[]).some(c=>c.id!==id&&c.status==="open"&&(c.unitId===u.id||c.lotUnitIds900?.includes(u.id)));
export const enabled900=s=>!!s?.tutorialComplete;
export const commercial900=s=>s.sales900??={streak:0,reputation:Math.max(tier900(careerLevel(s)).reputation,50),cooldownUntil:0,customers:{},niches:{},contracts:[],refusedContracts:[]};
export function migrate900(s,now=gameNow()){
 if(!enabled900(s)||s.salesVersion900===1)return;
 s.salesVersion900=1;s.proposals=[];s.chat=(s.chat||[]).filter(c=>c.status!=="open"||c.connect||c.rivalId);s.lastDiscarded=null;
 if(s.empire)s.empire.bulk=null;
 if(s.career72)s.career72.orders=Object.fromEntries(Object.entries(s.career72.orders||{}).filter(([,v])=>v.status!=="active"));
 // Already-paid advertising and closed deals remain historical. Pending obligations are not deleted.
 for(const a of s.ads||[])if(!a.closed)a.closed=true;
 commercial900(s);
}
export function eligiblePool900(s,p,u){if(p.pool==="salvage")return !!u&&(u.salvage||/restaur|galpão|galpao/i.test(source(u)));if(p.pool==="auction")return !!u&&(/auction|leilão|leilao/i.test(source(u))||getItem(u.modelId)?.category==="Leilão");return true;}
export function affinity900(p,c,u){const seg=segmentID900(bodySegment(c));if(!seg)return 0;if(p.primary900===seg)return 2;if(p.secondary900===seg)return 1;return 0;}
export const matchLabel900=(p,c,u)=>["— Fora do perfil","◆ Secundária","★ Principal"][affinity900(p,c,u)];
export function sortedStock900(s,p){const profile=PROFILES900[p.profile900]||PROFILES900.pragmatico;return(s.inventory||[]).filter(u=>(!p.lockedUnit||u.id===p.unitId)&&offered900(s,u,p.id)&&eligiblePool900(s,profile,u)).sort((a,b)=>{const x=getItem(a.modelId),y=getItem(b.modelId);return affinity900(p,y,b)-affinity900(p,x,a)||Number((b.condition||0)>=p.minCondition900)-Number((a.condition||0)>=p.minCondition900)||(b.condition||0)-(a.condition||0)||Math.abs(base(x)-p.reference900)-Math.abs(base(y)-p.reference900)||Number(b.dossier72?.certificate!=null)-Number(a.dossier72?.certificate!=null)||(a.acquired||0)-(b.acquired||0)||String(a.id).localeCompare(String(b.id));});}
const PERSONAS={economico:["Marcos Vinícius","Thiago Ribeiro","Patrícia Souza"],pragmatico:["Camila Nogueira","Rafael Mendes","Fernanda Costa"],agressivo:["Ricardo Almeida","Bruno Castro","Daniela Martins"],urgente:["Roberto Almeida","Leandro Duarte","Cláudia Tavares"],premium:["Lucas Moreno","Isabela Rocha","Mariana Lins"],entusiasta:["Henrique Sato","Lucas Bastos","Gabriel Farias"],colecionador:["Eduardo Vasconcelos","Helena Monteiro","Antônio Carlos Prado"]};
function catalog900(s){const m=new Map();for(const c of cars)if(!eventOnly(c)&&availableAt(c,s)&&!purchaseBlock(c,s)&&auctionNPCAllowed(c)&&c.category!=="Em breve"){const k=modelRoot73(c.id);if(!m.has(k)||c.id===k)m.set(k,c);}return [...m.values()];}
export function makeProposal900(s,a={},now=gameNow()){
 const t=tier900(careerLevel(s)),e=commercial900(s),cfg=config900(s),stock=(s.inventory||[]).filter(u=>offered900(s,u)),catalog=catalog900(s);
 const pools=[["base",cfg.poolWeights.base],...(careerLevel(s)>=7&&stock.some(u=>eligiblePool900({},{pool:"salvage"},u))?[["salvage",cfg.poolWeights.salvage]]:[]),...(featureUnlocked(s,"auctions")&&stock.some(u=>eligiblePool900({},{pool:"auction"},u))?[["auction",cfg.poolWeights.auction]]:[])];
 const pool=PROFILES900[a.profile]?.pool||weighted(pools),profileID=PROFILES900[a.profile]?a.profile:weighted(Object.entries(PROFILES900).filter(([,p])=>p.pool===pool).map(([k,p])=>[k,p.weight])),p=PROFILES900[profileID];
 let owned=stock.filter(u=>eligiblePool900(s,p,u)),possible=catalog.filter(c=>base(c)>=t.low&&base(c)<t.high);if(!possible.length)possible=catalog;
 let primary=a.segment&&SEGMENTS900[a.segment]?a.segment:pick(p.segments.filter(k=>owned.some(u=>segmentID900(bodySegment(getItem(u.modelId)))===k)||possible.some(c=>segmentID900(bodySegment(c))===k)));
 const forced=getItem(a.modelId);if(forced)primary=segmentID900(bodySegment(forced));if(!primary)primary=segmentID900(bodySegment(getItem(owned[0]?.modelId)||possible[0]||catalog[0]));
 const secondary=pick(p.segments.filter(k=>k!==primary&&(owned.some(u=>segmentID900(bodySegment(getItem(u.modelId)))===k)||possible.some(c=>segmentID900(bodySegment(c))===k))));
 const bySegment=c=>segmentID900(bodySegment(c))===primary;
 let u=forced?owned.find(u=>u.modelId===forced.id):owned.filter(u=>bySegment(getItem(u.modelId))).sort((a,b)=>(a.acquired||0)-(b.acquired||0))[0];
 if(!u&&!forced)u=owned.find(u=>secondary&&segmentID900(bodySegment(getItem(u.modelId)))===secondary);
 const car=forced||getItem(u?.modelId)||pick(possible.filter(bySegment))||pick(possible)||getItem(owned[0]?.modelId)||catalog[0];if(!car)return null;
 primary=primary||segmentID900(bodySegment(car));
 const vip=a.vip==="true"||a.vip===true||a.vip!=="false"&&a.vip!==false&&Math.random()*100<t.vip;
 const condition=u?.condition??100,reference=Math.max(1,round(vehicleValue(car,condition,u?.tuning))),cold=e.streak>=5?1-cfg.coldDiscount:1;
 const multiplier=rand(...p.band)*(vip?1.08:1),target=Math.max(1,round(reference*multiplier*cold)),ceiling=Math.max(target,round(reference*Math.min(1.8,p.band[1]*(vip?1.12:1))*cold)),rounds=Number(a.rounds)>0?clamp(round(Number(a.rounds)),1,5):round(rand(...p.rounds));
 const risk=careerLevel(s)>=(Math.max(cfg.defaultPolicy.eligibleMinTier,modifiersConfig901(s).financing.defaultRiskTierMin)-1)*20+1?Math.max(0,round((cfg.defaultPolicy.baseDefaultChanceByProfile[profileID]||0)*100-riskReduction(s))):0;
 const desiredColor762=car.color&&car.color!=="original"?car.color:pick(cars.filter(v=>modelRoot73(v.id)===modelRoot73(car.id)&&v.color&&v.color!=="original"))?.color||"";
 const names=PERSONAS[profileID]||npcNames;let name=pick(names),customerId=profileID+":"+name;
 let returning=null;if(careerLevel(s)>=21&&(a.returning==="true"||Math.random()<.22)){returning=Object.values(e.customers).find(x=>x.profile===profileID&&x.primary===primary&&x.vehicle&&getItem(x.vehicle.modelId)&&!eventOnly(getItem(x.vehicle.modelId)));if(returning){name=returning.name;customerId=returning.id;}}
 const trade=returning?.vehicle,tradeValue=trade?Math.min(round(base(getItem(trade.modelId))*.72*Math.max(.55,(trade.condition||100)/100)),round(target*.55)):0;
 const stage=profileID==="entusiasta"?[3,2,1].find(n=>careerLevel(s)>=stageLevel762(n))||0:0;
 const count=vip&&careerLevel(s)>=21?clamp(Number(a.quantity)|| (Math.random()<.20?Math.min(5,1+Math.floor(careerLevel(s)/20)):1),1,5):1;
 let lot=[];if(count>1){const group=[car,...possible.filter(c=>modelRoot73(c.id)!==modelRoot73(car.id)&&bySegment(c))];lot=group.slice(0,count).map(c=>c.id);}
 return {id:uid(),sales900:true,profile900:profileID,style:profileID,name,customerId900:customerId,persona72:p.title,pool900:pool,vip900:vip,type:"sell",modelId:car.id,unitId:u?.id||null,target,ceiling,floor:round(target*.75),reference900:reference,desiredColor762,primary900:primary,secondary900:secondary||"",minCondition900:p.condition,requiredStage900:stage,rounds900:rounds,patience900:rounds,condition,defaultRisk:risk,forceDefault900:a.default==="true"&&careerLevel(s)>=(modifiersConfig901(s).financing.defaultRiskTierMin-1)*20+1,wantsFinance:profileID==="economico"||a.default==="true",tuningPreference74:p.preference,tuningChance74:0,exactBonus:0,salesBoost:salesBonus(s),tradeId:trade?.modelId||null,tradeValue,tradeUnit900:trade?{...trade}:null,loyalty72:returning?.loyalty??null,lot900:lot.length>1?lot:[],created:now,request:{scope:"any",modelId:car.id,minYear:1900,minAmount:0,maxAmount:1e12,segment:null,catalogBudget:false},quoteBasis:{unitId:u?.id||null,modelId:car.id,condition,target,floor:round(target*.75),ceiling,historyFactor:1}};
}
export function fill900(s,now=gameNow()){
 migrate900(s,now);advanceLeads913(s,now);const e=commercial900(s);
 for(const c of s.chat||[])if(c.sales900&&c.status==="open"&&!s.inventory.some(u=>u.id===c.unitId&&(isLead913(c)||available900(u)))){c.status="closed";if(isLead913(c)){c.leadClosed913="stock";(c.messages??=[]).push({by:"npc",text:"O veículo anunciado não está mais no estoque."});}}
 if((s.chat||[]).some(c=>c.sales900&&!c.connect&&c.status==="open")){s.proposals=[];return;}
 if(s.proposals?.length&&s.proposals[0].sales900){s.proposals=s.proposals.slice(0,1);return;}
 s.proposals=[];if(e.cooldownUntil>now)return;const p=makeProposal900(s,{},now);if(p)s.proposals=[p];
}
export function reject900(s,now=gameNow(),bad=false){const e=commercial900(s),t=tier900(careerLevel(s)),cfg=config900(s);e.streak++;if(e.streak>=3&&e.streak<=4){e.reputation=Math.max(t.reputation,e.reputation-(e.streak===3?2:4));e.cooldownUntil=now+Math.round(rand(cfg.cooldownMin,cfg.cooldownMax)*60000);}if(bad)e.reputation=Math.max(t.reputation,e.reputation-2);s.proposals=[];fill900(s,now);}
export function prospect900(s,now=gameNow()){const e=commercial900(s);if(e.cooldownUntil<=now){fill900(s,now);return;}const fee=Math.max(500,round(tier900(careerLevel(s)).low*.01));bankTransfer900(s,-fee,"Prospecção comercial","Banco Central");bankVolume900(s,0,fee,now);e.cooldownUntil=0;fill900(s,now);}
export function price900(p,u){const c=getItem(u.modelId),ref=vehicleValue(c,u.condition,u.tuning),a=affinity900(p,c,u),match=a===2?1:a===1?.97:.90,condition=u.condition<p.minCondition900?.9:1;const ratio=Math.max(.01,ref/Math.max(1,p.reference900||p.target));return{target:Math.max(1,round(p.quoteBasis.target*ratio*match*condition)),floor:Math.max(1,round(p.quoteBasis.floor*ratio*match*condition)),ceiling:Math.max(1,round(p.quoteBasis.ceiling*ratio*match*condition))};}
export function patience900(p,u){const a=affinity900(p,getItem(u.modelId),u);return Math.max(1,p.rounds900-(2-a));}
export function success900(s,p,u,now=gameNow()){const e=commercial900(s),t=tier900(careerLevel(s)),a=affinity900(p,getItem(u.modelId),u);e.streak=0;e.cooldownUntil=0;e.reputation=clamp(e.reputation+(a===2&&u.condition>=p.minCondition900?3:a===1?1:0),t.reputation,100);e.niches[p.primary900]=clamp((e.niches[p.primary900]||0)+(a===2?3:a===1?1:0),0,100);
 if(p.customerId900){const old=e.customers[p.customerId900],vehicle={id:u.id,modelId:u.modelId,condition:u.condition,color:u.color||"original",tuning:u.tuning||[],dossier72:u.dossier72||{}};e.customers[p.customerId900]={id:p.customerId900,name:p.name,profile:p.profile900,primary:p.primary900,vehicle,loyalty:clamp((old?.loyalty||50)+8,0,100),deals:(old?.deals||0)+1,at:now};e.customers=Object.fromEntries(Object.entries(e.customers).sort((a,b)=>b[1].at-a[1].at).slice(0,60));}
 return round(t.xp*(a===2?1.25:a===1?1:.7)*(1+(p.vip900?.2:0)+(u.condition>=p.minCondition900?.1:0)+(p.patience900>=p.rounds900/2?.15:0)));
}
export function lotUnits900(s,p){const seen=new Set();return (p.lot900||[]).map(id=>{const u=(s.inventory||[]).find(u=>!seen.has(u.id)&&offered900(s,u,p.id)&&modelRoot73(u.modelId)===modelRoot73(id)&&u.condition>=(p.minCondition900||0));if(u)seen.add(u.id);return u||null;});}
export function adminOffer900(s,a,now=gameNow()){migrate900(s,now);for(const c of s.chat||[])if(c.sales900&&!c.connect&&c.status==="open")c.status="closed";s.proposals=[];commercial900(s).cooldownUntil=0;const p=makeProposal900(s,a,now);if(!p)throw Error("Nenhum modelo disponível.");s.proposals=[p];return p;}

export const sameLotModel901=(a,b)=>modelRoot73(a)===modelRoot73(b);
export function lotRows901(s,p){
 const ids=p.lot900||p.items||[],ready=lotUnits900(s,{...p,lot900:ids}),used=new Set(ready.filter(Boolean).map(u=>u.id)),transit=inTransit(s).map(x=>x.unit||x);
 return ids.map((id,i)=>{const unit=ready[i];if(unit)return {id,car:getItem(unit.modelId),unit,status:"ready"};let held=(s.inventory||[]).find(u=>!used.has(u.id)&&sameLotModel901(u.modelId,id));if(held){used.add(held.id);return {id,car:getItem(held.modelId),unit:held,status:"held"};}let pending=transit.find(u=>!used.has(u.id)&&sameLotModel901(u.modelId,id));if(pending){used.add(pending.id);return {id,car:getItem(pending.modelId),unit:pending,status:"transit"};}return {id,car:getItem(id),status:"missing"};});
}
