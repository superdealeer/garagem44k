import {isLead913} from "./sales/leads913.js";
/** Cycles of persistent maintenance are batched; precise gameplay deadlines
 * remain independent. All times are UTC milliseconds, BRT slots start 03:00 UTC. */
export const HOUR_MS=3600000;
export const MAINTENANCE_MS=8*HOUR_MS;
export const cycle8=now=>Math.floor((now-3*HOUR_MS)/MAINTENANCE_MS);
export function elapsedBatchHours(last,now,max=24){
 const hours=Math.max(0,Math.floor((now-last)/MAINTENANCE_MS)*8);
 return Math.min(max,hours);
}
export const globalMaintenanceDue=(last,now)=>!last||cycle8(last)!==cycle8(now);
// One-shot deadlines for actions that must not wait for a batch. An already
// observed deadline never keeps a passive synchronization loop spinning.
export function preciseDeadlineDue(s,last,now){
 if(!s)return false;
 const reached=t=>Number.isFinite(t)&&t>last&&t<=now;
 return (s.proposals||[]).some(p=>reached(p.expiresAt))||
  (s.chat||[]).some(c=>c.status==="open"&&!isLead913(c)&&reached(c.expiresAt))||
  (s.ads||[]).some(a=>!a.closed&&!a.paused&&(reached(a.ends)||reached(a.nextLead)))||
  (s.auctions||[]).some(a=>!a.settled&&reached(a.ends))||
  (s.inventory||[]).some(u=>reached(u.detran762?.finish)||!u.detran762?.poundAt&&reached((u.detran762?.noticeAt||0)+13*HOUR_MS))||
  (s.empire?.loans||[]).some(l=>reached(l.next))||
  (s.empire?.receivables||[]).some(l=>reached(l.next))||
  (s.empire?.warranties||[]).some(w=>!w.done&&reached(w.due))||
  (s.staffSlots762||[]).some(x=>x.hours<24&&reached(x.clock+MAINTENANCE_MS));
}

// Compute a deadline index once per state revision. A one-second countdown
// never consults Firestore and never scans the fleet again until state changes.
export function nextDeadline806(s,world,cars,last,passive,now){
 if(!s)return Infinity;
 const dates=[(cycle8(passive||last)+1)*MAINTENANCE_MS+3*HOUR_MS];
 const add=t=>{if(Number.isFinite(t)&&t>last)dates.push(t);};
 const retry=t=>{if(Number.isFinite(t)&&t>0)dates.push(t>last?t:last+60000);};
 for(const p of s.proposals||[])add(p.expiresAt);
 for(const c of s.chat||[])if(c.status==="open"&&!isLead913(c))add(c.expiresAt);
 for(const a of s.ads||[])if(!a.closed&&!a.paused){add(a.ends);add(a.nextLead);}
 for(const a of s.auctions||[])if(!a.settled)add(a.ends);
 for(const u of s.inventory||[]){add(u.detran762?.finish);if(u.detran762?.noticeAt&&!u.detran762?.poundAt)add(u.detran762.noticeAt+13*HOUR_MS);add(u.service?.end);}
 for(const x of s.empire?.loans||[])add(x.next);
 for(const x of s.empire?.receivables||[])add(x.next);
 for(const x of s.empire?.warranties||[])if(!x.done)add(x.due);
 for(const x of s.staffSlots762||[])if(x.hours<24)add(x.clock+MAINTENANCE_MS);
 Object.values(s.quotaRefill743||{}).forEach(add);
 for(const x of s.career72?.contests||[])retry(x.end);
 for(const x of Object.values(s.career72?.research||{}))if(x.active)retry(x.active);
 if(s.barn71?.lot?.status==="bidding")retry(s.barn71.lot.end);
 for(const v of s.empire?.salvage||[])if(v.phase===5)add(v.phaseAt);
 for(const x of s.empire?.exhibitions||[])if(!x.done)retry(x.start+1800000);
 for(const t of s.branchTripsView750||[])retry(t.arrival);
 for(const t of s.transportTrips||[])retry(t.delivered?t.returnAt:t.arrival);
 for(const x of s.deliveryEntitlements||[])add(x.earliestStart);
 for(const j of s.workshopOrders761||[])if(!j.completedAt)retry(j.end);
 for(const a of Object.values(world?.eventRewardOverrides||{}))if(a.scheduleMode744==="scheduled"){add(a.scheduledStart744);add(a.scheduledEnd744);}
 for(const a of [...(world?.announcements||[]),...(world?.events||[])]){add(a.start);add(a.end);}
 for(const c of cars||[])if(c.dynamic||c.season73){add(c.announceAt);add(c.releaseAt);add(c.releaseAt+15*86400000);}
 if(s.researchActive)retry(s.researchActive.end);
 if(s.marchGrants?.length<8&&(s.pass||s.vip))retry(Date.parse("2027-03-01T00:00:00-03:00"));
 return Math.min(...dates);
}
