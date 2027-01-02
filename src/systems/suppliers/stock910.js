// Stock custody is resolved inside the same optimistic transaction as the
// account debit. No background polling or writes for untouched models.
import {getItem} from "../../catalog.js";
import {gameNow} from "../../server-clock806.js";
import {purchaseBlock} from "../../season.js";
import {preorderAt804} from "../../supplier-stock804.js";
import {bankTransfer900,bankVolume900} from "../bank/account900.js";
import {noteService762} from "../../exchange762.js";
import {config910,plan910,stock910,available910,day910,slot910,quote910,pistonLimit910,lotLimit910,hash910} from "./policy910.js";
const clone=x=>JSON.parse(JSON.stringify(x));
const cache=new Map();
export function remember910(uid,q){cache.set(uid+":"+q.id,q);}
export function viewStock910(s,c,now=gameNow()){
 const p=plan910(c,s),v=cache.get(s.ownerUid+":"+p.id),q=stock910(c,v,s,now);
 return {...q,known:!!v&&v.slot===q.slot,available:available910(q,s.ownerUid)};
}
export function rows910(command,args,s){
 const rows=["buy","reserve910"].includes(command)?[{...args,quantity:command==="reserve910"?1:Number(args.quantity??1)}]:args.items;
 if(!Array.isArray(rows)||!rows.length||rows.length>50||rows.some(r=>typeof r.id!=="string"||r.id.includes("/")||!Number.isSafeInteger(Number(r.quantity))||Number(r.quantity)<1||!getItem(r.id)))throw Error("Lote inválido.");
 const channels=new Set(rows.map(r=>plan910(getItem(r.id),s).channel)),channel=[...channels][0],n=rows.reduce((n,r)=>n+Number(r.quantity),0);
 if(channels.size!==1)throw Error("Separe os lotes por fornecedor.");
 if(n>lotLimit910(s,channel))throw Error("Limite do lote atingido.");
 return rows.map(r=>({...r,quantity:Number(r.quantity)}));
}
const expected=/Saldo|Estoque|Fila|indisponível|Exclusivo|bloqueado|CarPass|VIP|Nível|Em breve|mercado|fragmentos|financiamento|crédito|Limite|Cotação|Encomenda|Pistões|Transporte/i;
export function purchase910(root,profile,rows,stocks,now,buy,args={}){
 const cfg=config910(profile),day=day910(now),uid=root.ownerUid||profile.ownerUid,personal=root.supplierPersonal910?.day===day?{...root.supplierPersonal910.counts}:{};
 let pistons=root.pistonPurchases910?.day===day?root.pistonPurchases910.count:0,localUntil=root.localPickupUntil910||0,draft=clone(profile),count=0;
 const draftStocks=new Map([...stocks].map(([k,q])=>[k,clone(q)])),dirty=new Set(),result=[],total=rows.reduce((n,r)=>n+r.quantity,0),channel=plan910(getItem(rows[0].id),profile).channel,lot=total>=3;
 const transport=args.transport||rows[0].transport||"log",payment=args.payment||rows[0].payment||"cash",partial=args.partial===true||args.partial==="true";
 if(channel==="Mercado"&&total===2)throw Error("Lotes do Mercado exigem no mínimo 3 unidades. Compre individualmente.");
 if(transport==="local"&&(total!==1||localUntil>now))throw Error("Retirada local indisponível até o retorno da viagem anterior.");
 if(transport!=="log"&&transport!=="own"&&transport!=="local"||!["cash","pistons"].includes(payment))throw Error("Transporte ou pagamento inválido.");
 const damage=transport==="own"&&lot&&!args.insurance&&hash910(uid+":"+now+":"+rows.map(r=>r.id))<cfg.damageChance?Math.floor(hash910("damage"+uid+now)*total):-1;
 for(const row of rows){
  let bought=0,reason="";
  for(let i=0;i<row.quantity;i++){
   const candidate=clone(draft),car=getItem(row.id),plan=plan910(car,profile),q=draftStocks.get(plan.id);
   try{
    if(!q||available910(q,uid)<=0)throw Error("Estoque compartilhado esgotado até a próxima reposição.");
    if((personal[plan.id]||0)>=plan.personal)throw Error("Limite individual diário deste modelo atingido.");
    if(payment==="pistons"&&pistons>=pistonLimit910(profile))throw Error("Limite diário de compras por pistões atingido.");
    const at=row.preorder===true||row.preorder==="true"?preorderAt804(car,candidate,now):0;
    if(row.preorder&&!at)throw Error("Encomenda antecipada indisponível.");
    const opts={payment,transport,lot,insurance:args.insurance===true||args.insurance==="true",express:args.express===true||args.express==="true"};
    const quote=quote910(candidate,car,q,opts,now);
    if(row.maxPrice!=null&&quote.price>Number(row.maxPrice))throw Error("Cotação mudou. Abra novamente a compra.");
    const reservation=q.reservations?.[uid],deposit=reservation?.slot===q.slot?Math.min(quote.total,reservation.deposit||0):0;
    if(deposit)bankTransfer900(candidate,deposit,"Caução","Crédito da reserva "+car.model,{},now);
    const r=buy(candidate,row.id,row.color||"original",Number(row.financeParts)||0,{supplier910:quote,preorderAt:at,damage910:count===damage?Math.round(cfg.damageMin+(cfg.damageMax-cfg.damageMin)*hash910(uid+now)):0,now,ghost910:cfg.features.ghost&&(args.ghost910===true||args.ghost910==="true")&&hash910(plan.id+":"+slot910(now)+":ghost")<cfg.ghostChance});
    if(deposit)delete q.reservations[uid];
    if(payment==="pistons")pistons++;
    if(transport==="local")localUntil=r?.returnAt||now+quote.duration*2+15000;
    q.remaining--;dirty.add(plan.id);personal[plan.id]=(personal[plan.id]||0)+1;draft=candidate;count++;bought++;
   }catch(e){if(!partial||e.code!=="quota-limit"&&!expected.test(e.message))throw e;reason=e.message;break;}
  }
  result.push({id:row.id,requested:row.quantity,count:bought,reason});
 }
 if(!count||channel==="Mercado"&&lot&&count<3)throw Error(result.find(r=>r.reason)?.reason||"Nenhuma unidade ou lote mínimo não atingido.");
 for(const id of dirty){const q=draftStocks.get(id);if(q.delta){noteService762(draft,"log",q.delta,now);draft.lastRestock910={slot:q.slot,units:q.restockUnits,revenue:q.delta,at:now};}}
 Object.assign(profile,draft);for(const id of dirty){trackRestock911(root,id,draftStocks.get(id).slot);if(!draftStocks.get(id).reservations?.[uid]&&root.supplierReservations910)delete root.supplierReservations910[id];}root.supplierPersonal910={day,counts:personal};root.pistonPurchases910={day,count:pistons};root.localPickupUntil910=localUntil;
 return {count,requested:total,rows:result,stockWrites:[...dirty].map(id=>draftStocks.get(id))};
}
export function reserve910(root,s,c,q,now){
 const cfg=config910(s),uid=root.ownerUid||s.ownerUid;
 if(!cfg.features.reservations||!["Mercado","CarPass","VIP"].includes(q.channel)||purchaseBlock(c,s,now))throw Error("Reserva indisponível.");
 if(q.remaining>Math.ceil(q.capacity*.2))throw Error("Reserva disponível apenas quando o estoque estiver baixo.");
 if(q.reservations?.[uid]?.slot>=q.slot)throw Error("Já existe uma reserva para este modelo.");
 if(Object.values(q.reservations||{}).filter(r=>r.slot===q.slot+1).length>=q.capacity)throw Error("Reservas esgotadas.");
 const deposit=Math.max(1,Math.round(quote910(s,c,q,{},now).price*cfg.reserveRate));
 bankTransfer900(s,-deposit,"Reserva de fornecedor",c.model,{},now);bankVolume900(s,deposit,0,now);
 q.reservations={...q.reservations,[uid]:{slot:q.slot+1,deposit}};
 (root.supplierReservations910??={})[q.id]={slot:q.slot+1,deposit};
 if(q.delta)noteService762(s,"log",q.delta,now);
 trackRestock911(root,q.id,q.slot);
 return {count:1,requested:1,deposit,stockWrites:[q]};
}


// Only models actually touched by players need to be checked at the next
// window. Legacy daily counts seed this queue once, without scanning stock.
export function trackRestock911(root,id,slot){
 (root.supplierPending911??={})[id]=slot;
}
export function dueRestocks911(root,now=gameNow(),limit=8){
 const slot=slot910(now),pending={...(root.supplierPending911||{})};
 if(!root.supplierPendingMigrated911)for(const id of [...Object.keys(root.supplierPersonal910?.counts||{}),...Object.keys(root.supplierReservations910||{})])if(!Object.hasOwn(pending,id))pending[id]=slot-1;
 return Object.entries(pending).filter(([id,last])=>typeof id==="string"&&!id.includes("/")&&last<slot).sort((a,b)=>a[1]-b[1]).slice(0,limit).map(([id])=>id);
}
export function migrateRestocks911(root,now){
 if(root.supplierPendingMigrated911)return;
 for(const id of [...Object.keys(root.supplierPersonal910?.counts||{}),...Object.keys(root.supplierReservations910||{})])if(!Object.hasOwn(root.supplierPending911||{},id))trackRestock911(root,id,slot910(now)-1);
 root.supplierPendingMigrated911=true;
}
export function reconcileStock911(root,s,id,stored,now){
 const c=getItem(id);if(!c||!stored){delete root.supplierPending911[id];return null;}
 const q=stock910(c,stored,s,now);
 if(stored.slot===q.slot){if(q.remaining<q.capacity)trackRestock911(root,id,q.slot);else delete root.supplierPending911[id];return null;}
 delete root.supplierPending911[id];
 if(stored.capacity<=stored.remaining)return null;
 if(q.delta)noteService762(s,"log",q.delta,now);
 return q;
}
export function earlyQuote911(s,c,q,now=gameNow()){
 const cfg=config910(s),units=Math.max(0,q.capacity-q.remaining),fee=Math.max(1,Math.round(q.priceRef*units*cfg.earlyRate911));
 const allowed=cfg.features.earlyRestock911&&["Mercado","CarPass","VIP"].includes(q.channel)&&!purchaseBlock(c,s,now)&&q.remaining<=Math.ceil(q.capacity*.2)&&units>0&&q.early911?.slot!==q.slot;
 return {allowed,units,fee};
}
export function earlyRestock911(root,s,c,q,args,now){
 const {allowed,units,fee}=earlyQuote911(s,c,q,now);
 if(!allowed||!q.known911)throw Error("Antecipação indisponível nesta janela.");
 if(!Number.isSafeInteger(args.maxFee)||args.maxFee<fee)throw Error("Cotação alterada. Consulte novamente o estoque.");
 const uid=root.ownerUid||s.ownerUid,nonce=String(args.requestId||"").slice(0,100);
 if(!nonce)throw Error("Identificador de operação inválido.");
 bankTransfer900(s,-fee,"Reposição antecipada",c.model,{supplier910:true,units},now);bankVolume900(s,fee,0,now);
 noteService762(s,"log",fee,now);
 q.remaining=q.capacity;q.early911={slot:q.slot,actor:uid,units,fee,nonce};
 root.supplierEarlyReceipt911={...q.early911,id:q.id};
 delete (root.supplierPending911??={})[q.id];
 return {count:units,fee,stockWrites:[q]};
}
