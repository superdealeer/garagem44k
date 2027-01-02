import {gameNow} from "./server-clock806.js";
// Shared stock by model, no scheduled write or catalog scan. All purchases
// of the same root read/write one document in the player transaction.
import {getItem} from "./catalog.js";
import {rarity72} from "./identity72.js";
import {requiredLevel,releaseAt,purchaseBlock} from "./season.js";
import {eventOnly} from "./admin-events.js";
import {variantLocked} from "./variants.js";
const H=3600000,BRT=3*H;
export const stockSlot804=now=>Math.floor((now-BRT)/(12*H));
export const stockDay804=now=>Math.floor((now-BRT)/(24*H));
export const stockRoot804=(c,lookup=getItem)=>{
 const seen=new Set();while(c?.variantOf&&!seen.has(c.id)){seen.add(c.id);const p=lookup(c.variantOf);if(!p)break;c=p;}return c;
};
export const stockChannel804=c=>c.category==="Em breve"?c.futureCategory:c.category;
export function stockPlan804(c){
 const root=stockRoot804(c)||c,rarity=rarity72({...root,category:stockChannel804(root)}),level=requiredLevel(root),price=root.basePrice??root.price??0;
 const cap={Comum:36,Especial:18,Raro:8,Lendário:3}[rarity]||8;
 return {id:root.id,rarity,capacity:Math.max(2,cap-Math.floor(level/20)-Number(price>10000000)),personal:{Comum:6,Especial:4,Raro:2,Lendário:1}[rarity]||2};
}
export function stockState804(c,stored,now){
 const plan=stockPlan804(c),slot=stockSlot804(now);
 if(stored?.slot===slot)return {...plan,capacity:stored.capacity,remaining:stored.remaining,slot};
 return {...plan,remaining:plan.capacity,slot};
}
export const scarcity804=q=>q.capacity?Math.min(.2,Math.max(0,.2*(1-q.remaining/q.capacity))):0;
export function preorderAt804(c,s,now=gameNow()){
 if(!c||eventOnly(c)||variantLocked(c))return 0;
 const at=releaseAt(c),category=stockChannel804(c);
 if(at<=now||at>now+48*H||!["Mercado","VIP","CarPass","Fragmentos"].includes(category))return 0;
 const projected={...c,category,customRelease:true,releaseAt:at};
 return purchaseBlock(projected,s,at)?0:at;
}
export function stockRows804(command,args){
 const rows=command==="buy"?[{id:args.id,quantity:Number(args.quantity??1),financeParts:Number(args.financeParts)||0,color:args.color,preorder:args.preorder===true||args.preorder==="true",maxScarcity:args.maxScarcity}]:args.items;
 if(!Array.isArray(rows)||!rows.length||rows.length>15||rows.some(r=>typeof r.id!=="string"||r.id.includes("/")||!Number.isSafeInteger(Number(r.quantity))||Number(r.quantity)<1)||rows.reduce((n,r)=>n+Number(r.quantity),0)>15)throw Error("Escolha até 15 veículos.");
 return rows.map(r=>({...r,quantity:Number(r.quantity)}));
}
const clone=x=>JSON.parse(JSON.stringify(x));
const known=/Saldo insuficiente|Estoque lotado|Fila da cegonha|Veículo indisponível|Exclusivo de eventos|Modelo bloqueado|Lançamento ainda|Disponível somente|CarPass|VIP|Nível|Em breve|Fora do mercado|Disponível por outra categoria|fragmentos|financiamento|crédito|Estoque compartilhado|Limite individual|Cotação mudou|Encomenda/i;
export function purchaseStock804(root,profile,rows,stocks,now,buy,{partial=false}={}){
 const day=stockDay804(now),old=root.supplierPersonal804,personal=old?.day===day?{...old.counts}:{},draftStocks=new Map([...stocks].map(([k,v])=>[k,{...v}]));
 let draft=clone(profile),count=0;const result=[],dirty=new Set();
 for(const row of rows){
  let bought=0,reason="";
  for(let i=0;i<row.quantity;i++){
   const candidate=clone(draft),car=getItem(row.id),plan=car&&stockPlan804(car),q=plan&&draftStocks.get(plan.id);
   try{
    if(!car||!q)throw Error("Veículo indisponível.");
    if(q.remaining<=0)throw Error("Estoque compartilhado esgotado até a próxima reposição.");
    if((personal[plan.id]||0)>=plan.personal)throw Error("Limite individual diário deste modelo atingido.");
    const premium=scarcity804(q);
    if(row.maxScarcity!=null&&premium>Number(row.maxScarcity)+1e-8)throw Error("Cotação mudou. Consulte novamente antes de comprar.");
    const at=row.preorder?preorderAt804(car,candidate,now):0;
    if(row.preorder&&!at)throw Error("Encomenda antecipada indisponível.");
    buy(candidate,row.id,row.color||"original",Number(row.financeParts)||0,{scarcity:premium,preorderAt:at});
    draft=candidate;count++;bought++;q.remaining--;dirty.add(plan.id);personal[plan.id]=(personal[plan.id]||0)+1;
   }catch(e){if(!partial||e.code!=="quota-limit"&&!known.test(e.message))throw e;reason=e.message;break;}
  }
  result.push({id:row.id,requested:row.quantity,count:bought,reason});
 }
 if(!count)throw Error(result.find(r=>r.reason)?.reason||"Nenhuma unidade disponível.");
 Object.assign(profile,draft);root.supplierPersonal804={day,counts:personal};
 return {count,requested:rows.reduce((n,r)=>n+r.quantity,0),rows:result,stockWrites:[...dirty].map(id=>draftStocks.get(id))};
}
