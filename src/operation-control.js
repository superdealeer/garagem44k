// Limites de espera e identificação das operações. Nenhuma mutação é repetida
// automaticamente após uma resposta ambígua: a próxima ação igual usa o mesmo ID.
export class OperationTimeout extends Error {
 constructor(message="A conexão demorou a responder. Confira o resultado; se necessário, tente a mesma ação novamente."){
  super(message);this.name="OperationTimeout";this.uncertain=true;
 }
}
export function deadline(promise,ms,message){
 let timer;return Promise.race([Promise.resolve(promise),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new OperationTimeout(message)),ms);})]).finally(()=>clearTimeout(timer));
}
export const operationKey=(kind,args={})=>kind+":"+JSON.stringify(Object.fromEntries(Object.entries(args).filter(([k])=>k!=="requestId").sort(([a],[b])=>a.localeCompare(b))));
const makeId=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
// Guarda apenas um hash da ação, o identificador e a validade, nunca valores de
// conta, mensagens, credenciais ou estado. Sobrevive à recarga da mesma aba.
function receiptKey(key){let a=2166136261,b=5381;for(const c of key){const n=c.charCodeAt(0);a=Math.imul(a^n,16777619);b=Math.imul(b,33)^n;}return "44k-op-"+(a>>>0).toString(36)+"-"+(b>>>0).toString(36)+"-"+key.length;}
function savedRequest(key){try{const v=JSON.parse(globalThis.sessionStorage?.getItem(receiptKey(key))||"null");return v?.until>Date.now()?v:null;}catch{return null;}}
function storeRequest(key,value){try{if(value)globalThis.sessionStorage?.setItem(receiptKey(key),JSON.stringify(value));else globalThis.sessionStorage?.removeItem(receiptKey(key));}catch{}}
export class RequestGate{
 constructor(onChange=()=>{}){this.pending=new Map();this.uncertain=new Map();this.onChange=onChange;}
 has(key){return this.pending.has(key);}
 get busy(){return this.pending.size>0;}
 run(key,fn){
  if(this.pending.has(key))return this.pending.get(key);
  const now=Date.now();for(const [k,v] of this.uncertain)if(v.until<now)this.uncertain.delete(k);
  const id=this.uncertain.get(key)?.id||savedRequest(key)?.id||makeId();storeRequest(key,{id,until:now+10*60000});
  const work=Promise.resolve().then(()=>fn(id)).then(result=>{this.uncertain.delete(key);storeRequest(key,null);return result;},err=>{if(err?.uncertain||/unavailable|deadline-exceeded|unknown/.test(String(err?.code||"")))this.uncertain.set(key,{id,until:Date.now()+10*60000});else{this.uncertain.delete(key);storeRequest(key,null);}throw err;}).finally(()=>{if(this.pending.get(key)===work)this.pending.delete(key);this.onChange(this.busy);});
  this.pending.set(key,work);this.onChange(true);return work;
 }
 clear(){this.pending.clear();this.uncertain.clear();this.onChange(false);}
}
export function receiptFor(s,id,kind){return id&&s.operationReceipts?.find(r=>r.id===id&&r.kind===kind);}
export function rememberReceipt(s,id,kind,result,now){
 if(!id)return;s.operationReceipts=(s.operationReceipts||[]).filter(r=>r.id!==id&&r.at>=now-24*3600000).slice(-39);
 s.operationReceipts.push({id,kind,result:result??null,at:now});
}
export const revision=s=>Math.max(0,Number(s?.syncRevision)||0);
