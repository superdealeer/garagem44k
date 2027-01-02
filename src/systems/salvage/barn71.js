import {gameNow} from "../../server-clock806.js";
// Exploração em áreas independentes. Preço/cronômetro/lote são congelados no início.
// Todo dinheiro é virtual; conteúdo do lote é revelado antes de ofertar.
import {cars,getItem} from "../../catalog.js";
import {hash32} from "../../final-2026.js";
import {careerLevel} from "../../progression.js";
import {requiredLevel,auctionNPCAllowed} from "../../season.js";
import {variantHidden,variantLocked} from "../../variants.js";
import {eventOnly} from "../../admin-events.js";
import {salvageDuration,newSalvage} from "../../salvage.js";
import {garageCount} from "../../official-2026.js";
import {ensureQuota,noteBuy} from "../../beta.js";
import {rank64Add} from "../../rank64.js";
export const HOUR=3600000, SEARCH_WINDOW=8*HOUR, LOT_WINDOW=12*HOUR, LOT_DURATION=90*60000;
export const LOCATIONS=[
 {id:"rural",name:"Galpões rurais",description:"Quintas, fazendas e depósitos antigos. Clássicos e populares esquecidos.",level:1,min:1900,max:2008,minutes:2,fee:250,quantity:1,art:"hero-market.webp"},
 {id:"urban",name:"Garagens urbanas",description:"Oficinas desativadas e garagens particulares. Carros de uso diário e esportivos.",level:3,min:1990,max:2018,minutes:5,fee:600,quantity:2,art:"hero-market.webp"},
 {id:"industrial",name:"Depósitos industriais",description:"Estoques esquecidos e frotas desativadas, inclusive modelos recentes.",level:6,min:2005,max:2025,minutes:8,fee:1500,quantity:3,art:"hero-market.webp"},
 {id:"private",name:"Acervos particulares",description:"Veículos de alto padrão guardados por colecionadores.",level:12,min:1990,max:2025,minutes:12,fee:2500,quantity:2,art:"hero-market.webp",premium:true}
];
export const barnSlot=now=>Math.floor(now/SEARCH_WINDOW);
export const lotSlot=now=>Math.floor(now/LOT_WINDOW);
const allowed=c=>c&&!eventOnly(c)&&!variantHidden(c)&&!variantLocked(c)&&!["CarPass","VIP","Fragmentos","Supercoleção","Coleção","Em breve"].includes(c.formerPass753?c.category:c.futureCategory||c.category);
export function barnEligible(c,s,now=gameNow(),area=null){
 return !!(allowed(c)&&Number(c.year)<=2025&&Number(c.year)>=1900&&!c.variantOf&&requiredLevel(c)<=careerLevel(s)&&auctionNPCAllowed(c,now)&&(!area||c.year>=area.min&&c.year<=area.max&&(!area.premium||(c.basePrice||c.price)>=200000)));
}
export function barnPool(s,now,area=null){return cars.filter(c=>barnEligible(c,s,now,area));}
const seed=(s,slot,key)=>String(s.ownerUid||s.name||"44k")+":"+slot+":"+key;
function selectCars(pool,n,key){
 const score=id=>{let x=hash32(key+":"+id);x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);return (x^(x>>>16))>>>0;};
 return [...pool].sort((a,b)=>score(a.id)-score(b.id)||a.id.localeCompare(b.id)).slice(0,n);
}
function manifest(c,id,feePct=4){
 const base=Math.max(1000,Math.round(c.editableBasePrice??c.basePrice??c.price)),cost=Math.max(1,Math.round(base*feePct/100));
 return {id,modelId:c.id,base,cost,parts:10,duration:salvageDuration(c),provenance:["Coleção particular","Frota desativada","Guardado durante anos","Antiga oficina"][hash32(id)%4]};
}
export function barnState(s){
 const b=s.barn71??={searches:{},lot:null,lotHistory:[],visited:{}};
 b.searches??={};b.lotHistory??=[];b.visited??={};return b;
}
const viewState=s=>s.barn71||{searches:{},lot:null,lotHistory:[],visited:{}};
export function searchSite(s,id,now=gameNow()){
 const a=LOCATIONS.find(x=>x.id===id);if(!a)return null;
 const b=viewState(s),slot=barnSlot(now),search=b.searches?.[id];
 const active=search&&(search.slot===slot||search.expires>now&&search.claimed.length<search.items.length)?search:null;
 return {...a,slot,search:active,locked:careerLevel(s)<a.level,ends:(slot+1)*SEARCH_WINDOW};
}
export function lotPreview(s,now=gameNow()){
 const slot=lotSlot(now),start=slot*LOT_WINDOW+LOT_WINDOW-LOT_DURATION;
 const p=viewState(s),existing=p.lot?.slot===slot?p.lot:null;
 const pool=barnPool(s,now),items=selectCars(pool,3,seed(s,slot,"closed-lot")).map((c,i)=>manifest(c,"lot:"+slot+":"+i,4));
 const total=items.reduce((n,x)=>n+x.base,0);
 const min=items.reduce((n,x)=>n+x.cost,0),max=Math.floor(total*.09);
 const count=items.length;
 return {slot,start,end:start+LOT_DURATION,open:now>=start&&now<start+LOT_DURATION,items,min,max,count,total,existing};
}
function validateProjects(s,items,api){
 if(!items.length||items.some(x=>!barnEligible(getItem(x.modelId),s,api.now)))throw Error("Um dos modelos do lote ficou indisponível.");
 const projects=s.empire?.salvage;if(!projects)throw Error("Abra o Ferro-velho primeiro.");
 if(projects.length+items.length>10)throw Error("Limite de 10 projetos de restauração.");
 if(garageCount(s)+(api.reservedSlots?.(s)||0)+items.length>s.capacity)throw Error("Libere vagas na garagem para o transporte.");
 return projects;
}
function addProjects(s,items,api,now,source){
 const projects=validateProjects(s,items,{...api,now});
 // Quota por exemplar; todos os itens são debitados numa transação Firestore.
 const channel=source.startsWith("Leilão")?"auction":"salvage";
 for(const o of items){ensureQuota(s,"purchase",channel);noteBuy(s,channel,getItem(o.modelId),channel,{price:o.cost,origin:"salvage"});s.purchases++;rank64Add(s,"salvageSpent",o.cost);projects.push({...newSalvage(o,api.uid?.()||o.id+"-"+now,now),barnSource:source});}
}
function distribute(items,total){
 const base=items.reduce((n,x)=>n+x.base,0);let used=0;
 return items.map((x,i)=>{const cost=i===items.length-1?total-used:Math.floor(total*x.base/base);used+=cost;return {...x,cost};});
}
export function settleBarn(s,now=gameNow(),api={}){
 const b=viewState(s),l=b.lot;if(!l||l.status!=="bidding"||now<l.end)return false;
 // A rival's maximum is deterministic from the round; no reroll on reload.
 const won=l.bid>=l.rivalCeiling;
 if(won){
  // A purchased lot must fit and respect quota at settlement; otherwise restore the escrow.
  const items=distribute(l.items,l.bid);
  try{const actual=validateProjects(s,items,{...api,now});if(actual.length+items.length>10)throw Error("Sem vaga");
   // Prevalidate quota before adding any project; a shadow copy avoids partial mutations.
   const shadow=JSON.parse(JSON.stringify(s));for(const x of items){ensureQuota(shadow,"purchase","auction");noteBuy(shadow,"auction",getItem(x.modelId));}
   addProjects(s,items,api,l.end,"Leilão de lote fechado");l.status="won";
  }catch{ s.cash+=l.bid;l.status="refunded"; }
 }else{s.cash+=l.bid;l.status="lost";}
 b.lotHistory.unshift({slot:l.slot,status:l.status,bid:l.bid,items:l.items.map(x=>x.modelId),at:now});b.lotHistory=b.lotHistory.slice(0,12);return true;
}
export function barnCommand(s,args,now=gameNow(),api={}){
 if(!s.tutorialComplete)throw Error("Conclua o tutorial.");
 const b=barnState(s);settleBarn(s,now,api);
 if(["search","deepSearch"].includes(args.op)){
  const a=searchSite(s,args.id,now);if(!a||a.locked||a.search||(args.op==="deepSearch"&&a.id!=="private"))throw Error("Área indisponível nesta rodada.");
  const pool=barnPool(s,now,a),items=selectCars(pool,a.quantity,seed(s,a.slot,a.id)).map((c,i)=>manifest(c,"search:"+a.slot+":"+a.id+":"+i,3+(hash32(c.id+a.slot)%3)));
  if(!items.length)throw Error("Nenhum modelo compatível com seu nível nesta área.");
  if(s.cash<a.fee)throw Error("Dinheiro virtual insuficiente para a expedição.");
  s.cash-=a.fee;b.searches[a.id]={slot:a.slot,at:now,ready:now+(args.op==="deepSearch"?48*HOUR:a.minutes*60000),expires:now+(args.op==="deepSearch"?48*HOUR:a.minutes*60000)+24*HOUR,items,claimed:[]};b.visited[a.id]=(b.visited[a.id]||0)+1;return true;
 }
 if(["recover","inspect","negotiate","preserve"].includes(args.op)){
  const search=Object.values(b.searches).find(x=>x.items.some(i=>i.id===args.id)),o=search?.items.find(i=>i.id===args.id);
  if(!o||(search.expires??((search.slot+1)*SEARCH_WINDOW))<=now||search.ready>now||search.claimed.includes(o.id) )throw Error("Achado indisponível.");
  if(args.op==="inspect"){if(o.inspectedAt)throw Error("Investigação já iniciada.");o.inspectedAt=now+15*60000;return true;}
  if(args.op==="negotiate"){if(!o.inspectedAt||o.inspectedAt>now||o.negotiated)throw Error("Investigue a procedência antes de negociar.");o.cost=Math.max(1,Math.round(o.cost*(.85+hash32(o.id)%11/100)));o.negotiated=true;return true;}
  if(args.op==="preserve"){if(!o.inspectedAt||o.inspectedAt>now)throw Error("Investigue a procedência primeiro.");const cost=o.cost+Math.round(o.base*.03);if(s.cash<cost)throw Error("Saldo insuficiente.");addProjects(s,[{...o,cost}],api,now,"Preservação original");const v=s.empire.salvage.at(-1);Object.assign(v,{phase:5,phaseAt:now+24*HOUR,preserveOriginal:true,preservedCondition:35+hash32(o.id)%31,missing:0});s.cash-=cost;search.claimed.push(o.id);return true;}
  if(s.cash<o.cost)throw Error("Saldo insuficiente.");
  addProjects(s,[o],api,now,"Exploração de galpão");s.cash-=o.cost;search.claimed.push(o.id);return true;
 }
 if(args.op==="lotBid"){
  if(careerLevel(s)<3)throw Error("Leilões de lotes liberados no nível 3.");
  const p=lotPreview(s,now);if(p.count<2||!p.open||now>=p.end)throw Error("O lote não está disponível.");
  let l=p.existing;
  if(l&&l.status!=="bidding")throw Error("Leilão encerrado.");
  const items=l?.items||p.items,min=l?.min||p.min,max=l?.max||p.max;
  const bid=Number(args.amount),next=l?l.bid+Math.max(1,Math.ceil(min*.05)):min;
  if(!Number.isSafeInteger(bid)||bid<next||bid>max)throw Error("Lance fora dos limites.");
  validateProjects(s,items,{...api,now});const shadow=JSON.parse(JSON.stringify(s));for(const x of items){ensureQuota(shadow,"purchase","auction");noteBuy(shadow,"auction",getItem(x.modelId));}const delta=bid-(l?.bid||0);if(s.cash<delta)throw Error("Saldo insuficiente.");
  if(!l){const threshold=min+Math.floor((max-min)*(25+hash32(seed(s,p.slot,"rivals"))%61)/100);l={slot:p.slot,end:p.end,items,min,max,bid:0,rivalCeiling:threshold,status:"bidding"};b.lot=l;}
  l.bid=bid;l.bidAt=now;s.cash-=delta;return true;
 }
 throw Error("Operação de exploração inválida.");
}
export function barnDue(s,now=gameNow()){const l=s?.barn71?.lot;return !!(l?.status==="bidding"&&l.end<=now);}
export function barnRivals73(s,now=gameNow()){
 const p=lotPreview(s,now),min=p.existing?.min||p.min,max=p.existing?.max||p.max,cap=p.existing?.rivalCeiling??min+Math.floor((max-min)*(25+hash32(seed(s,p.slot,"rivals"))%61)/100);
 const names=["Pátio Imperial","Oficina Aurora","Clássicos 44K","Vértice","Auto Riviera"],history=names.map((name,i)=>({name:name+" · NPC",amount:Math.round(min+(cap-min)*(i+1)/5),at:p.start+(i+1)*(p.end-p.start)/6})).filter(x=>x.at<=now);
 if(p.existing?.bid)history.push({name:s.name,amount:p.existing.bid,at:p.existing.bidAt||now});
 return {history:history.sort((a,b)=>b.amount-a.amount),leader:history.sort((a,b)=>b.amount-a.amount)[0]};
}
