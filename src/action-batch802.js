// A single debounce across independent vehicles, not one transaction per project.
export class LocalBatch802 {
 constructor({send,change=()=>{},complete=()=>{},error=()=>{},delay=400,maxDelay=1100}={}){
  Object.assign(this,{send,change,complete,error,delay,maxDelay});this.queued=new Map();this.running=new Map();this.timer=null;this.first=0;this.generation=0;
 }
 get pending(){return this.queued.size+this.running.size;}
 add(item){
  const inflight=this.running.get(item.key)?.quantity||0;
  if(inflight>=item.limit)return false;
  item={...item,limit:item.limit-inflight};
  const old=this.queued.get(item.key);
  if(old){if(old.quantity>=old.limit)return false;old.quantity++;}
  else {if(this.queued.size>=40)return false;this.queued.set(item.key,{...item,quantity:1});}
  const now=Date.now();if(!this.first)this.first=now;clearTimeout(this.timer);this.timer=setTimeout(()=>this.flush(),Math.max(0,Math.min(this.delay,this.first+this.maxDelay-now)));this.change();return true;
 }
 async flush(){
  if(this.running.size||!this.queued.size)return;
  clearTimeout(this.timer);this.first=0;const generation=this.generation;this.running=this.queued;this.queued=new Map();const items=[...this.running.values()];this.change();
  try{const result=await this.send(items);if(generation===this.generation)this.complete(result,items);}
  catch(e){if(generation===this.generation)this.error(e,items);}
  finally{if(generation===this.generation){this.running.clear();this.change();if(this.queued.size)this.flush();}}
 }
 clear(){clearTimeout(this.timer);this.first=0;this.generation++;this.queued.clear();this.running.clear();this.change();}
}
