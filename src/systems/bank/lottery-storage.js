import {gameNow} from "../../server-clock806.js";
import {persistPlayer802} from "../../player-persistence802.js";
import {drawWindow767,drawById767,LOTTERIES767,newDraw767,lotteryBuy767,lotteryBuyBatch801,lotteryClaim767,resolveDraw767} from "./lottery767.js";
import {companyKey762,round762,exchangeQuote762} from "./exchange762.js";
import {assertPlayable} from "../../maintenance.js";
import {assertSystem} from "../registry.js";
import {rememberReceipt,receiptFor,revision} from "../../operation-control.js";
import {getItem,cars} from "../../catalog.js";
import {deliverGrant,reservedSlots} from "../../engine.js";
import {garageCount} from "../../official-2026.js";
import {countOperation763} from "../../event-counters763.js";
const dref=(store,id)=>store.doc("lotteries767",id),href=(store,type)=>store.doc("lotteryHeads767",type),wref=store=>store.doc("world","current");
const clean=(d,uid)=>d?{...d,entries:d.entries[uid]?{[uid]:d.entries[uid]}:{}}:null;
const roleOf=s=>{if(s.data()?.banned)throw Error("Conta suspensa.");return s.data()?.role||null;};
async function open(store,type,now){
 const w=drawWindow767(type,now);
 return store.tx(async tx=>{
  const h=(await tx.get(href(store,type))).data(),existing=h?(await tx.get(dref(store,h.id))).data():null;
  if(existing?.id===w.id||existing?.status==="open")return existing;
  const ref=dref(store,w.id),fresh=(await tx.get(ref)).data(),world=(await tx.get(wref(store))).data()||{};
  if(fresh)return fresh;
  const draw=newDraw767(w,existing?.rollover||0);draw.carryFrom=existing?.id||"";
  tx.set(ref,draw);tx.set(href(store,type),{type,id:w.id});
  if(!world.lottery767Active)tx.set(wref(store),{lottery767Active:true},{merge:true});
  return draw;
 });
}
async function resolve(store,id,now){
 const w=drawById767(id),ref=dref(store,id);
 return store.tx(async tx=>{
  const [ds,rs,ws,hs]=await Promise.all([tx.get(ref),tx.get(store.doc("roles",store.user.uid)),tx.get(wref(store)),tx.get(href(store,w.type))]);
  if(roleOf(rs)!=="admin")throw Error("Apuração exige administrador autorizado.");
  const world=ws.data()||{},draw=ds.data();assertPlayable(world,"admin",store.maintenanceFallback);
  if(!draw||hs.data()?.id!==id)throw Error("Sorteio indisponível.");
  if(draw.status==="closed")return draw;
  const eligible=cars.filter(c=>c.category==="CarPass"&&!c.variantOf&&(!c.releaseAt||c.releaseAt<=now));const carId=eligible[0]?.id||"";
  if(draw.type==="vehicle"&&!carId)throw Error("Nenhum veículo especial disponível.");
  resolveDraw767(draw,now,{carId,auctionFund:world.lotteryAuctionFund767||0});
  const last={id,type:draw.type,prize:draw.prize,rollover:draw.rollover,winnerName:draw.winnerName,carId:draw.carId,at:now};
  tx.set(ref,draw);tx.set(wref(store),{lastLottery767:last,lottery767Results:{...(world.lottery767Results||{}),[draw.type]:last},...(draw.type==="auction"?{lotteryAuctionFund767:0}:{})},{merge:true});return draw;
 });
}
const childId801=(id,i)=>id?String(id).slice(0,80)+"-801-"+i:undefined;
const combine801=(results,requested)=>({count:results.reduce((n,r)=>n+(r.count||1),0),requested,tickets:results.flatMap(r=>r.tickets||[r.ticket]),ticket:results[0]?.ticket,price:results.reduce((n,r)=>n+r.price,0)});
const partialStop801=e=>/Limite de bilhetes|Saldo insuficiente|Inscrições encerradas|Rodada lotada|Atualize os sorteios/.test(e.message||"");
export async function lotteryOperation767(store,args,branch=""){
 const quantity=Number(args.quantity??1);
 if(args.op!=="lotteryBuy767"||quantity===1)return lotteryOperationOnce801(store,args,branch);
 if(!Number.isSafeInteger(quantity)||quantity<1||quantity>10||args.free===true||args.free==="true")throw Error("Quantidade de bilhetes inválida.");
 // A permission-denied transaction commits nothing. Older deployed rules only
 // permit a single ticket. Compatibility mode uses stable child receipts and
 // never retries an ambiguous failure; installing the supplied rules enables
 // the single transaction. The retry can also recover earlier child receipts.
 try{return await lotteryOperationOnce801(store,args,branch);}
 catch(e){if(!String(e.code||"").includes("permission-denied"))throw e;}
 store.performance801?.legacyLottery();
 const results=[];let last;
 for(let i=0;i<quantity;i++){
  try{last=await lotteryOperationOnce801(store,{...args,quantity:1,requestId:childId801(args.requestId,i)},branch);results.push(last.result);}
  catch(e){if(results.length&&partialStop801(e))break;throw e;}
 }
 return {...last,result:{...combine801(results,quantity),legacyRules:true}};
}
async function lotteryOperationOnce801(store,args,branch=""){
 if(branch)throw Error("A loteria funciona pela matriz.");
 const uid=store.user.uid,session=store.session,now=gameNow();
 const op=args.op,playerRef=store.doc("players",uid),roleRef=store.doc("roles",uid);
 if(op==="lotteryResolve767")await resolve(store,args.id,now);
 let docs={},heads={};
 if(op==="lotteryRefresh767"||op==="lotteryResolve767"){
  const [rs,ws]=await Promise.all([store.get("roles",uid),store.get("world","current")]);const role=roleOf(rs);assertPlayable(ws.data()||{},role,store.maintenanceFallback);
  const rows=await Promise.all(Object.keys(LOTTERIES767).map(async type=>{
   let d=await open(store,type,now);
   if(role==="admin"&&d?.status==="open"&&d.end<=now){await resolve(store,d.id,now);d=await open(store,type,now);}
   return d;
  }));
  for(const d of rows){if(!d)continue;docs[d.id]=clean(d,uid);heads[d.type]=d.id;if(d.carryFrom){const p=(await store.get("lotteries767",d.carryFrom)).data();if(p)docs[p.id]=clean(p,uid);}}
  const p=(await store.get("players",uid)).data()?.state;
  for(const id of Object.keys(p?.lottery767Tickets||{}).slice(-30)){if(docs[id])continue;const d=(await store.get("lotteries767",id)).data();if(d)docs[id]=clean(d,uid);}
 }
 const result=await store.tx(async tx=>{
  if(store.user?.uid!==uid||store.session!==session)throw Error("Sua sessão mudou.");
  const [ps,rs,ws]=await Promise.all([tx.get(playerRef),tx.get(roleRef),tx.get(wref(store))]);const role=roleOf(rs),world=ws.data()||{},priorPlayer=ps.data()?.state,root=priorPlayer?JSON.parse(JSON.stringify(priorPlayer)):null;
  if(!root)throw Error("Conta indisponível.");root.marketClock769=world.system70?.marketClock769||null;assertPlayable(world,role,store.maintenanceFallback);
  const prior=receiptFor(root,args.requestId,"lottery767");if(prior)return {state:root,result:prior.result,role,world,now};
  const view=root.lottery767View||{};let result=true;
  if(op==="lotteryRefresh767"||op==="lotteryResolve767"){
   root.lottery767View=docs;root.lottery767Heads=heads;root.lottery767ViewedAt=now;
   for(const [id,d] of Object.entries(docs))if(d.status==="closed"&&(d.winner!==uid||d.claimed))delete root.lottery767Tickets?.[id];
  }else{
   const w=drawById767(args.id),ref=dref(store,w.id),draw=(await tx.get(ref)).data();
   if(!draw)throw Error("Atualize os sorteios.");
   if(op==="lotteryBuy767"){
    assertSystem(world,"bank",role);
    const free=args.free===true||args.free==="true";
    if(free){const company=(await tx.get(store.doc("companies762",companyKey762("bank",round762(now,world.system70?.marketClock769))))).data();if(!company)throw Error("Controle do Banco indisponível.");(root.market762View??={}).bank=exchangeQuote762(company,uid,root,now);}
    const quantity=Number(args.quantity??1);
    if(quantity===1)result=lotteryBuy767(draw,root,uid,free,now);
    else {
     const previous=Array.from({length:quantity},(_,i)=>receiptFor(root,childId801(args.requestId,i),"lottery767")?.result).filter(Boolean);
     const remaining=quantity-previous.length;
     if(!remaining)result=combine801(previous,quantity);
     else try{result=combine801([...previous,lotteryBuyBatch801(draw,root,uid,remaining,free,now)],quantity);}
     catch(e){if(!previous.length||!partialStop801(e))throw e;result=combine801(previous,quantity);}
     if(previous.length&&result.count===previous.length){root.syncRevision=revision(root)+1;rememberReceipt(root,args.requestId,"lottery767",result,now);persistPlayer802(tx,playerRef,root,now,priorPlayer);return {state:root,result,role,world,now};}
    }
   }else if(op==="lotteryClaim767"){
    result=lotteryClaim767(draw,root,uid,(state,id,t)=>{const car=getItem(id);if(!car)throw Error("Prêmio indisponível.");state.capacity=Math.max(state.capacity,garageCount(state)+reservedSlots(state)+1);deliverGrant(state,car,"Loteria · veículo exclusivo",t);},now);
    countOperation763(root,"lotteryWins765");if(result.cash)countOperation763(root,"lotteryCash765",result.cash);
   }else throw Error("Operação inválida.");
   tx.set(ref,draw);root.lottery767View={...view,[draw.id]:clean(draw,uid)};
  }
  root.syncRevision=revision(root)+1;rememberReceipt(root,args.requestId,"lottery767",result,now);persistPlayer802(tx,playerRef,root,now,priorPlayer);
  return {state:root,result,role,world,now};
 });
 if(store.user?.uid===uid&&store.session===session){store.world=result.world;store.adoptState(result.state,uid);store.role=result.role;}
 return {...result,state:store.state};
}
