// Each channel has its own refill clock. Only used capacity recovers; empty
// buckets never bank future refills. Reservations are handled by ensureQuota.
export const QUOTA_INTERVAL=300000;
export const QUOTA_KEYS=["physical:sale","physical:purchase","auction:sale","auction:purchase","marketplace:sale","marketplace:purchase","finance:sale"];
export function quotaUsed(s,key){return Math.max(0,Number(key==="physical:sale"?s.quotaSales:key==="physical:purchase"?s.quotaPurchases:key==="finance:sale"?s.financeCount:s.channelQuota?.[key])||0);}
function setUsed(s,key,n){if(key==="physical:sale")s.quotaSales=n;else if(key==="physical:purchase")s.quotaPurchases=n;else if(key==="finance:sale")s.financeCount=n;else{ s.channelQuota??={};s.channelQuota[key]=n;}}
export function refreshQuota743(s,now=Date.now()){
 if(!s.quotaRefill743){const oldSlot=Math.floor((now-10800000)/28800000);if(s.quotaSlot!==oldSlot){s.quotaSales=0;s.quotaPurchases=0;s.financeCount=0;s.channelQuota={};}s.quotaRefill743={};}
 for(const key of QUOTA_KEYS){
  const n=quotaUsed(s,key);if(!n){delete s.quotaRefill743[key];continue;}
  const at=Number(s.quotaRefill743[key]);if(!Number.isFinite(at)||at<=0||at>now+QUOTA_INTERVAL){s.quotaRefill743[key]=now+QUOTA_INTERVAL;continue;}
  if(now<at)continue;
  const steps=1+Math.floor((now-at)/QUOTA_INTERVAL),remaining=Math.max(0,n-steps);setUsed(s,key,remaining);
  if(remaining)s.quotaRefill743[key]=at+steps*QUOTA_INTERVAL;else delete s.quotaRefill743[key];
 }
}
export function setQuotaUsed743(s,key,n,now=Date.now()){
 refreshQuota743(s,now);setUsed(s,key,Math.max(0,n));if(n>0)s.quotaRefill743[key]??=now+QUOTA_INTERVAL;else delete s.quotaRefill743[key];
}
export function consumeQuota743(s,key,now=Date.now()){refreshQuota743(s,now);setQuotaUsed743(s,key,quotaUsed(s,key)+1,now);}
export function quotaNext743(s,key,now=Date.now()){return quotaUsed(s,key)>0?(s.quotaRefill743?.[key]||now+QUOTA_INTERVAL):0;}
export function quotaView743(s,key,now=Date.now()){const used=quotaUsed(s,key),next=quotaNext743(s,key,now);return {used:next&&now>=next?Math.max(0,used-1-Math.floor((now-next)/QUOTA_INTERVAL)):used,next:next&&now>=next?next+(1+Math.floor((now-next)/QUOTA_INTERVAL))*QUOTA_INTERVAL:next};}
