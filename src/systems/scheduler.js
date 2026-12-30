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
  (s.chat||[]).some(c=>c.status==="open"&&reached(c.expiresAt))||
  (s.auctions||[]).some(a=>!a.settled&&reached(a.ends))||
  (s.inventory||[]).some(u=>reached(u.detran762?.finish)||!u.detran762?.poundAt&&reached((u.detran762?.noticeAt||0)+13*HOUR_MS))||
  (s.empire?.loans||[]).some(l=>reached(l.next))||
  (s.empire?.receivables||[]).some(l=>reached(l.next))||
  (s.empire?.warranties||[]).some(w=>!w.done&&reached(w.due))||
  (s.staffSlots762||[]).some(x=>x.hours<24&&reached(x.clock+MAINTENANCE_MS));
}
