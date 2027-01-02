// Optional fixed-freight agreements. A small prepaid guarantee means an expired
// contract cannot create an uncovered debt or require a server-side job.
import {getItem} from "../../catalog.js";
import {gameNow} from "../../server-clock806.js";
import {purchaseBlock} from "../../season.js";
import {config910,plan910,quote910,slot910,lotLimit910,addAffinity910} from "./policy910.js";
import {bankTransfer900,bankVolume900} from "../bank/account900.js";
import {noteService762} from "../../exchange762.js";
export const supplierContractFor910=(s,c,now=gameNow())=>(s.supplierContracts910||[]).find(x=>x.status==="active"&&x.channel===plan910(c,s).channel&&x.segment===c.segment&&x.endSlot>slot910(now)&&x.done<x.quantity);
export function advanceSupplierContracts910(s,now=gameNow()){
 for(const x of s.supplierContracts910||[])if(x.status==="active"&&x.endSlot<=slot910(now)){x.status="expired";x.closedAt=now;noteService762(s,"log",x.deposit,now);addAffinity910(s,x.brand,-1);}
}
export function supplierContractCommand910(s,args,now=gameNow()){
 advanceSupplierContracts910(s,now);const cfg=config910(s);if(!s.supplier910Enabled||!cfg.features.supplyContracts)throw Error("Contratos de fornecimento pausados.");
 const list=s.supplierContracts910??=[];
 if(args.op==="cancel"){const x=list.find(x=>x.id===args.id&&x.status==="active");if(!x)throw Error("Contrato indisponível.");x.status="cancelled";x.closedAt=now;noteService762(s,"log",x.deposit,now);addAffinity910(s,x.brand,-1);return x;}
 const c=getItem(args.model),qty=Number(args.quantity),cycles=Number(args.cycles);
 if(!c||!["Mercado","CarPass"].includes(plan910(c,s).channel)||purchaseBlock(c,s,now)||!Number.isSafeInteger(qty)||qty<3||qty>lotLimit910(s,plan910(c,s).channel)||!Number.isInteger(cycles)||cycles<1||cycles>8)throw Error("Escolha um modelo elegível, quantidade e 1–8 ciclos.");
 const ch=plan910(c,s).channel;if(list.some(x=>x.status==="active"&&x.channel===ch))throw Error("Já existe um contrato ativo neste fornecedor.");
 const perVehicle=quote910(s,c,null,{lot:true},now).fee,deposit=Math.max(1,Math.round(perVehicle*qty*cfg.contractPenalty));
 bankTransfer900(s,-deposit,"Caução de fornecimento",c.segment+" · "+qty+" veículos",{},now);bankVolume900(s,deposit,0,now);
 const x={id:globalThis.crypto?.randomUUID?.()||now+"-"+ch,channel:ch,segment:c.segment,brand:c.brand,quantity:qty,done:0,fee:perVehicle,deposit,endSlot:slot910(now)+cycles,status:"active",at:now};s.supplierContracts910=[x,...list].slice(0,30);return x;
}
export function noteSupplierContract910(s,c,now=gameNow()){
 const x=supplierContractFor910(s,c,now);if(!x)return;
 x.done++;if(x.done>=x.quantity){x.status="complete";x.closedAt=now;bankTransfer900(s,x.deposit,"Caução devolvida","Contrato de fornecimento cumprido",{},now);bankVolume900(s,x.deposit,0,now);}
}
