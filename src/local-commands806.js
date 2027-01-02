import {execute} from "./domain-commands.js";
import {executeLocalBatch802} from "./local-commands802.js";
import {batchable806} from "./mutation-batch806.js";
import {assertSystems} from "./systems/registry.js";
import {receiptFor,rememberReceipt} from "./operation-control.js";
const clone=x=>JSON.parse(JSON.stringify(x));
export function executeLocalBatch806(state,args,world,role,now){
 const items=args.items;if(!Array.isArray(items)||!items.length||items.length>20)throw Error("Lote inválido.");
 const ids=new Set(),rows=[];let spent=0,gained=0;
 for(const item of items){const {id,cmd,args:a}=item||{};if(typeof id!=="string"||!id||id.length>100||ids.has(id)||!a||Array.isArray(a)||typeof a!=="object"||!batchable806(cmd,a))throw Error("Operação incompatível no lote.");ids.add(id);}
 for(const {id,cmd,args:a} of items){
  const prior=receiptFor(state,id,cmd);if(prior){rows.push({id,ok:true,value:prior.result,spent:0,gained:0,replayed:true});continue;}
  const copy=clone(state),before=Number(copy.cash)||0;
  try{
   assertSystems(world,cmd,a,role);
   const value=cmd==="localBatch802"?executeLocalBatch802(copy,a,world,role):execute(copy,cmd,a,role);
   const delta=(Number(copy.cash)||0)-before, row={id,ok:true,value:value??null,spent:Math.max(0,-delta),gained:Math.max(0,delta)};
   rememberReceipt(copy,id,cmd,row.value,now);
   for(const k of Object.keys(state))if(!(k in copy))delete state[k];Object.assign(state,copy);
   spent+=row.spent;gained+=row.gained;rows.push(row);
  }catch(e){if(e.constructor!==Error)throw e;rows.push({id,ok:false,error:String(e.message).slice(0,200),code:e.code||"",channel:e.channel||"",quotaType:e.quotaType||""});}
 }
 return {rows,spent,gained,count:rows.filter(r=>r.ok).length};
}
