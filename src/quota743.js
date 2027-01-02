import {gameNow} from "./server-clock806.js";
import {careerLevel} from "./progression.js";
// Each channel has its own refill clock. Only used capacity recovers; empty
// buckets never bank future refills. Reservations are handled by ensureQuota.
export const QUOTA_INTERVAL=480000;
export const quotaInterval751=(s,key,now=gameNow())=>{
 const level=careerLevel(s),vip=s.vipUntil>now?Math.min(3,Number(s.vipLevel)||1):0;
 const branch=key.startsWith("physical:")?Math.pow(.8,Math.max(0,Math.min(5,Number(s.networkBranches751)||0))):1;
 return Math.max(30000,Math.round(QUOTA_INTERVAL*(1-(level-1)*.002)*(1-vip*.05)*branch));
};
export const QUOTA_KEYS=["physical:sale","physical:purchase","auction:sale","auction:purchase","marketplace:sale","marketplace:purchase","finance:sale","salvage:sale","salvage:purchase"];
export function quotaUsed(s,key){return Math.max(0,Number(key==="physical:sale"?s.quotaSales:key==="physical:purchase"?s.quotaPurchases:key==="finance:sale"?s.financeCount:s.channelQuota?.[key])||0);}
function setUsed(s,key,n){if(key==="physical:sale")s.quotaSales=n;else if(key==="physical:purchase")s.quotaPurchases=n;else if(key==="finance:sale")s.financeCount=n;else{ s.channelQuota??={};s.channelQuota[key]=n;}}
export function refreshQuota743(s,now=gameNow()){
 if(!s.quotaRefill743){const oldSlot=Math.floor((now-10800000)/28800000);if(s.quotaSlot!==oldSlot){s.quotaSales=0;s.quotaPurchases=0;s.financeCount=0;s.channelQuota={};}s.quotaRefill743={};}
 for(const key of QUOTA_KEYS){
  const interval=quotaInterval751(s,key,now),n=quotaUsed(s,key);if(!n){delete s.quotaRefill743[key];continue;}
  const at=Number(s.quotaRefill743[key]);if(!Number.isFinite(at)||at<=0||at>now+interval){s.quotaRefill743[key]=now+interval;continue;}
  if(now<at)continue;
  const steps=1+Math.floor((now-at)/interval),remaining=Math.max(0,n-steps);setUsed(s,key,remaining);
  if(remaining)s.quotaRefill743[key]=at+steps*interval;else delete s.quotaRefill743[key];
 }
}
export function setQuotaUsed743(s,key,n,now=gameNow()){
 const interval=quotaInterval751(s,key,now);refreshQuota743(s,now);setUsed(s,key,Math.max(0,n));if(n>0)s.quotaRefill743[key]??=now+interval;else delete s.quotaRefill743[key];
}
export function consumeQuota743(s,key,now=gameNow()){refreshQuota743(s,now);setQuotaUsed743(s,key,quotaUsed(s,key)+1,now);}
export function quotaNext743(s,key,now=gameNow()){const interval=quotaInterval751(s,key,now);return quotaUsed(s,key)>0?(s.quotaRefill743?.[key]||now+interval):0;}
export function quotaView743(s,key,now=gameNow()){const interval=quotaInterval751(s,key,now),used=quotaUsed(s,key),next=quotaNext743(s,key,now);return {used:next&&now>=next?Math.max(0,used-1-Math.floor((now-next)/interval)):used,next:next&&now>=next?next+(1+Math.floor((now-next)/interval))*interval:next};}
