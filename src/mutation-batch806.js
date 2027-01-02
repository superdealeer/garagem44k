const salesCommands901=new Set(["reject","accept","selectUnit","closeChat","chat","contact","contactBroadcast","negotiate","refresh","undo","ad","adControl903"]);
const salesEmpire901=new Set(["lot900","contract900","salesProspect900","bulkDismiss","bulk"]);
export const immediateSales901=(cmd,args={})=>salesCommands901.has(cmd)||cmd==="empire"&&salesEmpire901.has(args.op);
// Independent player mutations share a bounded transaction. Shared custody,
// auctions, stocks and lotteries retain their specialized atomic protocols.
const local=new Set("reject accept selectUnit closeChat chat contact ad repair clean workshop761 paint74 convertFragments favorite bills reward event achievement73 cosmetic equip collectible sellCollectible research upgrade autoSales garageStyle buyerConfig74 salvageSale761 brandContract barn71 expansion70 career72 seenDeliveries refresh undo activateVIP redeem".split(" "));
const empire=new Set("staffHire762 staffFire762 staffConfig762 detranStep762 detranPay762 detranRedeem762 detranPayAll762 detranTax770 detranTaxAll770 detranImport770 detranImportAll770 detranRedeemOnly770 detranPickup766 display collection avatar loan emergencyLoan767 garageLoan767 financeConfig payCollectionTax payMarketing paySalary payTax payDebt insurance deterioration warrantyRepair marketPrivacy protectUnit staffToggle staffRuleRemove staffRule investigate staffWage salvage salvageStep part polish restore exhibit quota collectAll bulkDismiss expoInvite bulk".split(" "));
export function batchable806(cmd,args={}){
 if(immediateSales901(cmd,args))return false;
 if(cmd==="empire")return empire.has(args.op);
 if(cmd==="career72"&&["branch","branchAssign","branchReturn","branchSell","branchHire"].includes(args.op))return false;
 return local.has(cmd);
}
export class CommandBatch806{
 constructor({send,change=()=>{},delay=280,maxDelay=750,maxItems=20}={}){Object.assign(this,{send,change,delay,maxDelay,maxItems});this.queue=[];this.running=false;this.first=null;this.timer=null;}
 get pending(){return this.running||this.queue.length>0;}
 add(item,immediate=false){return new Promise((resolve,reject)=>{this.queue.push({...item,resolve,reject});if(immediate||immediateSales901(item.cmd,item.args)){clearTimeout(this.timer);this.flush();}else this.arm();this.change();});}
 arm(){if(!this.queue.length)return;const now=performance.now();this.first??=now;clearTimeout(this.timer);this.timer=setTimeout(()=>this.flush(),Math.max(0,Math.min(this.delay,this.first+this.maxDelay-now)));}
 async flush(){
  if(this.running||!this.queue.length)return;
  clearTimeout(this.timer);this.running=true;this.first=null;this.change();
  try{while(this.queue.length){
   const head=this.queue.shift(),items=[head],compatible=batchable806(head.cmd,head.args);
   while(compatible&&items.length<this.maxItems&&this.queue.length&&this.queue[0].scope===head.scope&&batchable806(this.queue[0].cmd,this.queue[0].args))items.push(this.queue.shift());
   try{const rows=await this.send(items,compatible);if(!Array.isArray(rows)||rows.length!==items.length)throw Error("Resposta incompleta do lote.");rows.forEach((r,i)=>{if(r.ok)items[i].resolve(r.value);else items[i].reject(Object.assign(Error(r.error||"Operação recusada."),{code:r.code,channel:r.channel,quotaType:r.quotaType}));});}catch(e){items.forEach(x=>x.reject(e));}
  }}finally{this.running=false;this.change();if(this.queue.length)this.arm();}
 }
 clear(){clearTimeout(this.timer);this.first=null;for(const x of this.queue.splice(0))x.reject(Error("Sessão encerrada."));this.change();}
}
