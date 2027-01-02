import {gameNow} from "../../server-clock806.js";
// Virtual commercial policy — shared by the game engine, UI and admin.
export const MODIFIERS901={
 ipvaImpulse:{ppGain:15,pistonCost:250,allowsCashFallback:false,cashFee:10000,pistonOpportunityValue:40,minMarginWarnRatio:.08},
 superSale:{allowWithFinance:false,baseOnNetProfitOnly:true,globalBonusCapPct:.45,bonusPct:.45,clubStacksInsideCap:true},
 financing:{maxPpGain:30,immediateCashRatio:"downPaymentOnly",defaultRiskTierMin:2},
 extendedWarranty:{premiumPct:.025,ppGain:6,returnProb:.15,claimWindowDays:[1,7],repairMarginShare:[.20,.95]},
 tuningStage:{ppByStage:[8,15,22],collectorPenaltyPp:-12,shopCostDeducted:true},
 paint:{matchPp:10,mismatchPp:-7},
 delivery:{ppGain:5,requiresTuningOrPaint:true,uses44kLogSchedule:true},
 detranServices:{maxItems:4,ppByItem:[1.5,2,2.5,2],deductFromMargin:true,showPerItemPp:true},
 servicePpCap:25
};
export const modernSale901=(s,c)=>!!s?.tutorialComplete&&c?.type==="sell";
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function modifiersConfig901(s){
 const raw=s?.salesConfig900?.modifiersConfig||{},out={...MODIFIERS901,...raw};
 for(const k of Object.keys(MODIFIERS901))if(typeof MODIFIERS901[k]==="object")out[k]={...MODIFIERS901[k],...raw[k]};
 out.superSale.globalBonusCapPct=clamp(Number(s?.salesConfig900?.bonusCap??out.superSale.globalBonusCapPct),0,.45);
 return out;
}
export function validateModifiers901(a,old={},cap=.45){
 const d=modifiersConfig901({salesConfig900:{modifiersConfig:old,bonusCap:cap}}),n=(k,min,max,v,integer=false)=>{if(a[k]==null||a[k]==="")return v;const x=Number(a[k]);if(!Number.isFinite(x)||x<min||x>max||integer&&!Number.isInteger(x))throw Error("Parâmetro inválido: "+k);return x;};
 const i=d.ipvaImpulse,w=d.extendedWarranty,t=d.tuningStage,p=d.paint,del=d.delivery,dt=d.detranServices;
 return {...d,servicePpCap:n("servicePpCap",0,25,d.servicePpCap),
 ipvaImpulse:{...i,ppGain:n("ipvaPp",0,15,i.ppGain),pistonCost:n("ipvaPistons",1,100000,i.pistonCost,true),allowsCashFallback:a.ipvaCashEnabled==null?i.allowsCashFallback:a.ipvaCashEnabled==="true",cashFee:n("ipvaCashFee",1,1e9,i.cashFee,true),pistonOpportunityValue:n("ipvaPistonValue",0,1e6,i.pistonOpportunityValue),minMarginWarnRatio:n("ipvaWarnRatio",0,1,i.minMarginWarnRatio)},
 superSale:{...d.superSale,bonusPct:n("superBonusPct",.25,.45,d.superSale.bonusPct),globalBonusCapPct:cap},
 financing:{...d.financing,maxPpGain:n("financeMaxPp",0,30,d.financing.maxPpGain),defaultRiskTierMin:n("riskTierMin",2,5,d.financing.defaultRiskTierMin,true)},
 extendedWarranty:{...w,premiumPct:n("warrantyPremium",0,.1,w.premiumPct),ppGain:n("warrantyPp",0,6,w.ppGain),returnProb:n("warrantyReturn",0,1,w.returnProb),claimWindowDays:[n("warrantyDaysMin",1,7,w.claimWindowDays[0],true),n("warrantyDaysMax",1,7,w.claimWindowDays[1],true)],repairMarginShare:[n("repairShareMin",0,1,w.repairMarginShare[0]),n("repairShareMax",0,1,w.repairMarginShare[1])]},
 tuningStage:{...t,ppByStage:t.ppByStage.map((v,k)=>n("stagePp"+k,0,22,v)),collectorPenaltyPp:n("collectorPenalty",-25,0,t.collectorPenaltyPp)},
 paint:{...p,matchPp:n("paintMatch",0,10,p.matchPp),mismatchPp:n("paintMismatch",-25,0,p.mismatchPp)},
 delivery:{...del,ppGain:n("deliveryPp",0,5,del.ppGain)},
 detranServices:{...dt,ppByItem:dt.ppByItem.map((v,k)=>n("detranPp"+k,0,8,v))}
 };
}
export const DETRAN_LABELS901=["Vistoria","Documentação","Transferência","Emplacamento"];
export function detranMask901(options={}){if(options.detranMask!=null&&options.detranMask!==""){const x=Number(options.detranMask);return Number.isInteger(x)&&x>=0&&x<=15?x:0;}return (1<<clamp(Math.floor(Number(options.detranCoverage)||0),0,4))-1;}
export const detranItems901=mask=>DETRAN_LABELS901.map((label,i)=>({label,i,bit:1<<i})).filter(x=>mask&x.bit);
export const detranCount901=mask=>detranItems901(mask).length;
const normalized=x=>String(x||"").trim().toLowerCase();
export function servicePoints901(c,terms,policy,paintColor){
 const stage=Number(terms.tuningStage)||0,purist=c.tuningPreference74==="original"||["colecionador","salao","barn","exclusivos"].includes(c.profile900);
 const tuning=stage?(purist?policy.tuningStage.collectorPenaltyPp:policy.tuningStage.ppByStage[stage-1]||0):0;
 const paint=terms.paintModel&&c.desiredColor762?(normalized(paintColor)===normalized(c.desiredColor762)?policy.paint.matchPp:policy.paint.mismatchPp):0;
 const delivery=terms.delivery&&(stage||terms.paintModel)?policy.delivery.ppGain:0;
 const cautelar=terms.cautelar910?.active&&terms.cautelar910.expiresAt>(terms.now910||gameNow())?terms.cautelar910:null;
 const mask=cautelar?detranMask901(terms)&4:detranMask901(terms);
 const origin=terms.origin910&&["colecionador","premium"].includes(c.profile900)?2:0;
 const detran=Math.min(8,(cautelar?.lockedPp||0)+detranItems901(mask).reduce((n,x)=>n+policy.detranServices.ppByItem[x.i],0));
 const shareholder=terms.workshopOwner767&&(stage||terms.paintModel)?5:0;
 const total=tuning+paint+delivery+detran+shareholder+origin,applied=Math.min(policy.servicePpCap,total);
 return {tuning,paint,delivery,detran,shareholder,origin,total,applied,capped:total>applied};
}
export function impulseQuote901(s,selected,policy=modifiersConfig901(s)){
 const p=policy.ipvaImpulse;if(!selected)return {kind:"none",cash:0,opportunity:0,valid:true};
 if((s.ipvaTokens||0)>0)return {kind:"token",cash:0,opportunity:Math.round(p.pistonCost*p.pistonOpportunityValue),valid:true};
 if((s.pistons||0)>=p.pistonCost)return {kind:"pistons",cash:0,opportunity:Math.round(p.pistonCost*p.pistonOpportunityValue),valid:true};
 if(p.allowsCashFallback)return {kind:"cash",cash:p.cashFee,opportunity:0,valid:(s.cash||0)>=p.cashFee};
 return {kind:"none",cash:0,opportunity:0,valid:false};
}
