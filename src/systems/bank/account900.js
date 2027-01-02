import {gameNow} from "../../server-clock806.js";
import {noteService762,discount762} from "../../exchange762.js";
import {config900,tier900,saleValueTier902} from "../sales/config900.js";
import {careerLevel} from "../../progression.js";
import {getItem} from "../../catalog.js";
import {collectionsFor} from "../../vehicle-taxonomy804.js";
const round=Math.round;
export function bankRecord900(s,amount,type,description,details={},now=gameNow()){
 if(!Number.isSafeInteger(amount))throw Error("Transferência inválida.");
 const ledger=s.ledger??=[];ledger.unshift({id:globalThis.crypto?.randomUUID?.()||now+"-"+Math.random().toString(36),at:now,type,amount,description:String(description||"").slice(0,180),bank900:true,...details});s.ledger=ledger.slice(0,200);
}
export function bankTransfer900(s,amount,type,description,details={},now=gameNow()){
 if(!Number.isSafeInteger(amount)||s.cash+amount<0)throw Error("Saldo bancário insuficiente.");
 s.cash+=amount;bankRecord900(s,amount,type,description,details,now);return amount;
}
export function bankVolume900(s,amount,fee=0,now=gameNow()){
 if(amount>0){const slot=Math.floor((now-10800000)/172800000);if(s.bankVolumeSlot900!==slot){s.bankVolumeSlot900=slot;s.bankVolume900=0;}s.bankVolume900=Math.min(1e12,(s.bankVolume900||0)+round(amount));}
 // Only collected fees, never principal or vehicle value, finance dividends.
 if(fee>0)noteService762(s,"bank",round(fee),now);
}
export function salesFees900(s,u,amount,options={}){
 const t=tier900(careerLevel(s)),c=getItem(u?.modelId),cfg=config900(s),i=TIERS_IDX(t),themes=collectionsFor(c||{},u);
 const taxTier=saleValueTier902(amount),detranDiscount=discount762(s,"detran"),detranBase=Math.max(taxTier.floor,amount*taxTier.tax);
 const detran=round(detranBase*(1-detranDiscount));
 const imported=themes.includes("Importados")||themes.includes("Origem Leilão")&&c?.category==="Exclusivo de eventos";
 const importFee=imported?round(amount*taxTier.import*(1-detranDiscount)):0;
 const origin=String(u?.origin765||"")+" "+String(u?.dossier72?.origin||"");
 const brokerage=/auction|leilão|leilao/i.test(origin)||c?.category==="Exclusivo de eventos"?round(amount*.02*(discount762(s,"auction")>=.5?.5:1)):0;
 const freight=options.delivery?round(t.freight*(1-discount762(s,"log"))):0;
 const platform=options.marketplace?round(amount*cfg.marketFees[TIERS_IDX(taxTier)]):0;
 const bank=round(amount*cfg.bankFee*(1-discount762(s,"bank")));
 return {detran,detranRate:taxTier.tax,detranFloor:taxTier.floor,detranDiscount,detranFloorApplied:amount*taxTier.tax<taxTier.floor,importFee,brokerage,freight,platform,bank,total:detran+importFee+brokerage+freight+platform+bank};
}
const TIERS_IDX=t=>Math.floor((t.min-1)/20);
export function postFees900(s,fees,now=gameNow()){
 noteService762(s,"detran",fees.detran+fees.importFee,now);noteService762(s,"auction",fees.brokerage,now);noteService762(s,"log",fees.freight,now);noteService762(s,"bank",fees.platform+fees.bank,now);
}
