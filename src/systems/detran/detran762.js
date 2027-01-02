import {config910} from "../suppliers/policy910.js";
import {bankTransfer900,bankVolume900} from "../bank/account900.js";
import {gameNow} from "../../server-clock806.js";
import {countOperation763} from "../../event-counters763.js";
// Virtual administrative procedure. No real-world fee assumptions.
import {getItem} from "../../catalog.js";
import {eventOnly} from "../../admin-events.js";
import {restrictedAuction} from "../../house73.js";
import {discount762,ownership762,noteService762,bankPayment762} from "../../exchange762.js";
const H=3600000,CYCLE=12*H;
export const DOCUMENT_STEPS762=["Vistoria","Documentação","Transferência","Emplacamento"];
const base=u=>Math.max(1,getItem(u.modelId)?.editableBasePrice||getItem(u.modelId)?.basePrice||getItem(u.modelId)?.price||u.cost||1);
export const detranBlocked762=u=>!!u?.detranYard766||!!u?.detran762&&(u.detran762.step<u.detran762.steps||!!u.detran762.poundAt);
export const detranTax762=u=>Math.round(Math.max(base(u),(u.cost||0)-(u.detranSpent765||0))*.003);
export const importTax762=u=>["VIP","CarPass","Fragmentos"].includes(getItem(u.modelId)?.category)||eventOnly(getItem(u.modelId))?Math.max(1,Math.round(base(u)*.001)):0;
export function docMinutes762(u,s={},now=gameNow()){const c=getItem(u.modelId),minutes=eventOnly(c)?1440:/evento|campanha/i.test(u.dossier72?.origin||"")?60:({VIP:4,CarPass:3,Fragmentos:2}[c?.category]||1);return minutes*(ownership762(s,"detran",now)===100?.5:1);}
export const procedure910=u=>u.detran762?.procedures910?.[u.detran762?.step||0]||DOCUMENT_STEPS762[u.detran762?.step||0];
export function docCost762(s,u){const step=u.detran762?.step||0,rate=u.detran762?.procedures910?({"Vistoria":.001,"Documentação":.0015,"Transferência":.002,"Emplacamento":.001,"Legalização":config910(s).legalization}[procedure910(u)]||.001):([.001,.0015,.002,.001][step]||.001);return Math.max(1,Math.round(Math.max(100,base(u)*rate)*(1-discount762(s,"detran"))));}
export function detranOffer762(s,u,coverage){const n=Math.max(0,Math.min(4,Math.floor(Number(coverage)||0)));return u?Array.from({length:n},(_,step)=>docCost762(s,{...u,detran762:{step}})).reduce((a,b)=>a+b,0):0;}
export function registerDetran762(s,u,now=gameNow(),legacy=false){
 if(!s.ownerUid||!s.tutorialComplete||u.detran762)return;
 const procedures910=u.supplierOrigin910?["Vistoria","Transferência","Emplacamento",...(["Fragmentos","Eventos"].includes(u.supplierOrigin910)?["Legalização"]:[]),"Documentação"]:null,steps=procedures910?.length||(/fornecedor/i.test(u.dossier72?.origin||"")?4:3);
 u.detran762={...(procedures910?{procedures910}:{}),step:legacy&&!u.detranYard766?steps:0,steps,finish:0,lastSlot:Math.floor((u.detranYard766?.arrivedAt||now)/CYCLE),tax:0,import:0,taxCount:0,importCount:0,noticeAt:0,poundAt:0};
}
export function advanceDetran762(s,now=gameNow()){
 if(!s.ownerUid||!s.tutorialComplete)return;
 const first=!s.detranEpoch762;s.detranEpoch762??=now;
 for(const u of s.inventory||[]){
  registerDetran762(s,u,now,first);
  const d=u.detran762;if(!d)continue;
  if(d.finish&&now>=d.finish){d.step=Math.min(d.steps,d.step+1);d.finish=0;countOperation763(s,"detranProcess764",1,{unit:u,procedure:d.procedures910?({"Vistoria":"inspection","Documentação":"documentation","Transferência":"transfer","Emplacamento":"plate","Legalização":"legalization"}[d.procedures910[d.step-1]]):["inspection","documentation","transfer","plate"][d.step-1]});}
  const slot=Math.floor(now/CYCLE),count=Math.max(0,Math.min(720,slot-d.lastSlot));if(count){
   d.tax+=count*detranTax762(u);d.taxCount+=count;const imp=importTax762(u);if(imp){d.import+=imp*count;d.importCount+=count;}
   if(!d.noticeAt&&(d.taxCount>=3||d.importCount>=3))d.noticeAt=(d.lastSlot+Math.max(1,Math.min(count,3-(Math.max(d.taxCount,d.importCount)-count))))*CYCLE;
   d.lastSlot=slot;
  }
  if(d.noticeAt&&now>=d.noticeAt+13*H&&!d.poundAt&&ownership762(s,"detran")<100&&!u.service&&!u.exhibition&&!u.warrantyLoan&&!u.branchTransfer750){d.poundAt=d.noticeAt+13*H;for(const a of s.ads||[])if(a.unitId===u.id)a.closed=true;for(const c of s.chat||[])if(c.unitId===u.id&&c.status==="open")c.status="closed";}
 }
}
export function poundCost762(s,u,now=gameNow()){
 const d=u.detran762;if(!d)return 0;const related=d.poundAt?Math.max(1,Math.ceil((now-d.poundAt)/CYCLE))*Math.max(10000,Math.round(base(u)*.25))+Math.max(450,Math.round(base(u)*.009)):0;
 return d.tax+d.import+Math.round(related*(1-discount762(s,"detran")));
}
export const detranAuctionEligible762=(s,u,now=gameNow())=>!!u.detran762?.poundAt&&now-u.detran762.poundAt>=36*H&&ownership762(s,"detran")<75&&!restrictedAuction(getItem(u.modelId),now);
export function detranCommand762(s,args,now=gameNow()){
 advanceDetran762(s,now);return applyDetranCommand808(s,s.inventory.find(u=>u.id===args.id),args,now);
}
// The caller has already advanced deadlines; avoid rescanning the whole fleet for each vehicle.
export function applyDetranCommand808(s,u,args,now=gameNow()){
 const d=u?.detran762;if(!d)throw Error("Exemplar não encontrado no Detran.");
 let cost=0;
 if(args.op==="detranStep762"){if(d.poundAt||d.finish||d.step>=d.steps)throw Error("Procedimento indisponível.");cost=docCost762(s,u);}
 else if(args.op==="detranPay762"){if(d.poundAt)throw Error("Retire o veículo pelo Detran.");cost=d.tax+d.import;}
 else if(args.op==="detranRedeem762"){if(!d.poundAt)throw Error("Exemplar não está apreendido.");cost=poundCost762(s,u,now);}
 else throw Error("Operação inválida.");
 if(s.cash<cost)throw Error("Saldo insuficiente.");s.cash-=cost;if(cost>0){u.purchaseCost74??=u.cost;u.cost=(u.cost||0)+cost;u.detranSpent765=(u.detranSpent765||0)+cost;}noteService762(s,"detran",cost);
 if(args.op==="detranRedeem762")countOperation763(s,"detranRescue763",1,{unit:u});
 if(args.op==="detranStep762")d.finish=now+docMinutes762(u,s,now)*60000;
 else {d.tax=0;d.import=0;d.taxCount=0;d.importCount=0;d.noticeAt=0;d.poundAt=0;}
 return cost;
}
export function detranPayAll762(s,now=gameNow()){const list=s.inventory.filter(u=>u.detran762&&!u.detran762.poundAt),total=list.reduce((n,u)=>n+u.detran762.tax+u.detran762.import,0);if(s.cash<total)throw Error("Saldo insuficiente.");for(const u of list)if(u.detran762.tax||u.detran762.import)detranCommand762(s,{op:"detranPay762",id:u.id},now);return total;}

// The bank settles IPVA; Detran settles importation and custody independently.
export function detranPayment770(s,args,now=gameNow()){
 advanceDetran762(s,now);
 const tax=args.op.startsWith("detranTax"),all=args.op.includes("All"),field=tax?"tax":"import",counter=tax?"taxCount":"importCount";
 const rows=s.inventory.filter(u=>u.detran762&&(all||u.id===args.id)&&(tax||!u.detran762.poundAt)&&u.detran762[field]>0);
 if(!rows.length)throw Error("Nenhum encargo pendente.");
 const charges=rows.map(u=>tax?bankPayment762(s,u.detran762[field],now):u.detran762[field]);
 const total=charges.reduce((a,b)=>a+b,0);
 if(s.cash<total)throw Error("Saldo insuficiente.");
 s.cash-=total;
 rows.forEach((u,i)=>{const d=u.detran762,cost=charges[i];u.purchaseCost74??=u.cost;u.cost=(u.cost||0)+cost;u.detranSpent765=(u.detranSpent765||0)+cost;d[field]=0;d[counter]=0;if(d.taxCount<3&&d.importCount<3&&!d.poundAt)d.noticeAt=0;});
 noteService762(s,tax?"bank":"detran",total,now);return total;
}
export function detranRedeemOnly770(s,args,now=gameNow()){
 advanceDetran762(s,now);const u=s.inventory.find(u=>u.id===args.id);
 if(u?.detran762?.tax)throw Error("Quite o IPVA pelo Banco Central antes de resgatar.");
 return detranCommand762(s,{...args,op:"detranRedeem762"},now);
}

export function cautelarQuote910(s,u){return Math.max(1,Math.round(base(u)*config910(s).cautelar*(1-discount762(s,"detran"))));}
export function cautelar910(s,args,now=gameNow()){advanceDetran762(s,now);const u=s.inventory.find(u=>u.id===args.id),d=u?.detran762;if(!u||u.supplierOrigin910!=="CarPass"||!d||d.step<d.steps||d.finish||d.poundAt||u.cautelar910?.expiresAt>now)throw Error("Cautelar indisponível.");const amount=cautelarQuote910(s,u),cfg=config910(s);bankTransfer900(s,-amount,"Detran · Cautelar",getItem(u.modelId)?.model||u.modelId,{},now);bankVolume900(s,amount,0,now);noteService762(s,"detran",amount,now);u.cost+=amount;u.detranSpent765=(u.detranSpent765||0)+amount;u.cautelar910={active:true,lockedPp:cfg.cautelarPp,buyerPaysTransferOnly:true,expiresAt:now+cfg.cautelarDays*86400000};return amount;}
