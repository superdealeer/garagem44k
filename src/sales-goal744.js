import {gameNow} from "./server-clock806.js";
// Each milestone counts fresh sales since the previous reward. Store thresholds as decimal strings,
// so doubling does not overflow a Firestore number. Rewards execute in the same
// transaction as the sale/synchronization, never on an interface click.
import {variantHidden,variantLocked} from "./variants.js";
export const eligibleSalesRewards744=(cars,now=gameNow())=>cars.filter(c=>c.category==="CarPass"&&!c.color73&&!variantHidden(c)&&!variantLocked(c)&&(!c.releaseAt||c.releaseAt<=now)).sort((a,b)=>a.price-b.price||a.id.localeCompare(b.id));
export function normalizeSalesGoal744(a,cars,now=gameNow()){
 const base=Number(a.base??50),rewardModelId=String(a.rewardModelId||"");
 if(!Number.isSafeInteger(base)||base<1||base>1e12)throw Error("Meta inicial inválida.");
 if(rewardModelId&&!eligibleSalesRewards744(cars,now).some(c=>c.id===rewardModelId))throw Error("Escolha um modelo CarPass já liberado.");
 return {base,rewardModelId};
}
const big=x=>{try{return BigInt(String(x??0));}catch{return 0n;}};
export function salesGoalView744(s,cars,now=gameNow()){
 const cfg=s.salesGoalSettings744||{},p=s.salesGoal744||{},base=big(cfg.base||50),last=big(p.lastTarget),next=last>0n&&last*2n>base?last*2n:base;
 const total=big(Math.max(0,Math.floor(Number(s.sales)||0))),baseline=big(p.baseline??p.lastTarget),progress=total>baseline?total-baseline:0n,done=progress>next?next:progress;
 const pool=eligibleSalesRewards744(cars,now),reward=pool.find(c=>c.id===cfg.rewardModelId)||pool[(p.completed||0)%pool.length];
 return {next,total,baseline,progress,done,percent:next>0n?Number(done*10000n/next)/100:0,reward,completed:p.completed||0,lastReward:p.lastReward};
}
export function settleSalesGoal744(s,cars,grant,now=gameNow()){
 if(!s.tutorialComplete)return 0;
 let count=0,v=salesGoalView744(s,cars,now);
 while(v.progress>=v.next&&v.reward){
  grant(v.reward,v.next.toString());
  s.salesGoal744={lastTarget:v.next.toString(),baseline:(v.baseline+v.next).toString(),completed:v.completed+1,lastReward:{modelId:v.reward.id,target:v.next.toString(),at:now}};
  count++;v=salesGoalView744(s,cars,now);
 }
 return count;
}
