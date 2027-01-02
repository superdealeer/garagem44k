import {ownership762} from "../../exchange762.js";
// The same quote is used for the live preview and the committed sale.
import {modifiersConfig901,impulseQuote901,detranMask901,detranItems901,servicePoints901} from "./modifier-policy901.js";
import {salesFees900} from "../bank/account900.js";
import {offerServices762} from "../../workshop761.js";
import {docCost762} from "../../detran762.js";
import {financeQuote} from "../../empire.js";
import {financeConfig} from "../../final-2026.js";
import {getItem} from "../../catalog.js";
import {gameNow} from "../../server-clock806.js";
const round=Math.round;
export function quoteCommercial901(s,c,u,amount,terms={},now=gameNow()){
 const cautelar=u?.cautelar910?.active&&u.cautelar910.expiresAt>now?u.cautelar910:null;if(cautelar)terms={...terms,detranMask:detranMask901(terms)&4};
 const policy=modifiersConfig901(s),price=round(Number(amount)||0),cost=Math.max(0,round(u?.cost||0)),exchange=terms.trade&&c.tradeId?Math.max(0,round(c.tradeValue||0)):0;
 const bonus=Math.max(0,round(terms.modelBonus||0)),customerDue=Math.max(0,price+bonus-exchange),payable=Math.max(0,customerDue-round(terms.shortfall||0));
 if(terms.finance&&terms.superSale)throw Error("Super Venda não pode ser combinada com financiamento.");
 const fees900=salesFees900(s,u,price,{marketplace:c.connect}),workshop=offerServices762(s,u,terms,now),docs=detranItems901(detranMask901(terms)).map(x=>({...x,cost:docCost762(s,{...u,detran762:{step:x.i}}),pp:policy.detranServices.ppByItem[x.i]})),docFee=docs.reduce((n,x)=>n+x.cost,0),impulse=impulseQuote901(s,!!terms.boost,policy);
 const premium=terms.warranty?round(price*policy.extendedWarranty.premiumPct):0,serviceCost=(workshop?.fee||0)+docFee,extra=serviceCost+impulse.cash,totalFees=fees900.total+extra;
 const finance=terms.finance?financeQuote(c,customerDue,Math.max(100-financeConfig(s).maxPercent,Number(terms.down)||30),Math.min(financeConfig(s).installments||6,Number(terms.installments)||6)):null;
 const paid=finance?finance.entry:payable,receivable=finance?.total||0;
 // A vehicle received in trade never participates in the bonus calculation.
 const cashBase=paid+premium-cost-totalFees,netBeforeBonus=payable+premium-cost-totalFees;
 const bonusBase=Math.max(0,cashBase),bonusPct=Math.min(policy.superSale.globalBonusCapPct,(terms.superSale?policy.superSale.bonusPct:0)+(s.club?.10:0)+(c.vip900?.10:0)+Math.min(.05,Math.max(0,s.sales900?.reputation||0)/2000));
 const gameBonus=round(bonusBase*bonusPct),cash=paid+premium+gameBonus-totalFees,gross=cash+exchange,realizedProfit=gross-cost,projectedProfit=realizedProfit+receivable;
 const services=servicePoints901(c,{...terms,cautelar910:cautelar,origin910:u?.supplierOrigin910,now910:now,workshopOwner767:ownership762(s,"workshop",now)===100},policy,workshop?.paint?.color||getItem(terms.paintModel)?.color);
 const w=policy.extendedWarranty,minShare=Math.min(...w.repairMarginShare),maxShare=Math.max(...w.repairMarginShare),claimBase=Math.max(0,netBeforeBonus+exchange+(terms.warranty?0:round(price*w.premiumPct))),claimMin=round(claimBase*minShare),claimMax=round(claimBase*maxShare),expectedClaim=round(w.returnProb*(claimMin+claimMax)/2);
 const preImpulse=netBeforeBonus+impulse.cash,lowROI=!!terms.boost&&(preImpulse/Math.max(1,price)<policy.ipvaImpulse.minMarginWarnRatio||preImpulse<=impulse.cash+impulse.opportunity);
 return {price,cost,exchange,bonus,customerDue,paid,gameBonus,bonusBase,bonusPct,cash,gross,margin:projectedProfit,assetMargin:projectedProfit,realizedProfit,projectedProfit,receivable,financedTotal:finance?.final||0,finance,premium,fees900,workshop,docs,docFee,impulse,serviceCost,totalFees,services,baseProfit:Math.max(0,price-cost-fees900.total),netBeforeBonus,claimMin,claimMax,expectedClaim,warrantyROI:round(price*w.premiumPct)-expectedClaim,lowROI,valid:impulse.valid&&Number.isSafeInteger(price)&&price>0&&price>=exchange&&s.cash+cash>=0,policy};
}
