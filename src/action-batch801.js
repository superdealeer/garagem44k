/* Debounce distinct repeatable purchases; no speculative cash changes.
   Each batch uses the normal per-account request gate and receipt mechanism.
   No second request for the same target starts while the first is in flight. */
export class ActionBatch801 {
 constructor({delay=400,maxWait=1000,onChange=()=>{},onError=()=>{},onComplete=()=>{},now=()=>Date.now()}={}){
  Object.assign(this,{delay,maxWait,onChange,onError,onComplete,now});this.entries=new Map();
 }
 add(key,{limit,send,context}){
  let e=this.entries.get(key);
  if(!e){e={key,queued:0,inFlight:0,started:this.now(),limit,send,context,timer:null};this.entries.set(key,e);}
  e.limit=Math.min(e.limit,limit);
  if(e.queued+e.inFlight>=e.limit)return false;
  if(!e.queued)e.started=this.now();
  e.queued++;this.onChange(e);
  this.schedule(e);return true;
 }
 schedule(e){
  clearTimeout(e.timer);
  if(e.inFlight||!e.queued)return;
  e.timer=setTimeout(()=>this.flush(e.key),Math.max(0,Math.min(this.delay,this.maxWait-(this.now()-e.started))));
 }
 async flush(key){
  const e=this.entries.get(key);if(!e||e.inFlight||!e.queued)return;
  clearTimeout(e.timer);const n=e.queued;e.queued=0;e.inFlight=n;this.onChange(e);
  try{const result=await e.send(n,e.context);if(this.entries.get(key)!==e)return;e.limit=Math.max(0,e.limit-(result?.count??n));this.onComplete(e,result,n);}
  catch(err){if(this.entries.get(key)!==e)return;e.queued=0;this.onError(e,err);}
  finally{
   if(this.entries.get(key)===e){e.inFlight=0;e.queued=Math.min(e.queued,e.limit);this.onChange(e);if(e.queued)this.schedule(e);else this.entries.delete(key);}
  }
 }
 clear(){for(const e of this.entries.values())clearTimeout(e.timer);this.entries.clear();}
 get pending(){return this.entries.size>0;}
}
