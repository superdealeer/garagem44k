import {OPERATION_METRICS763} from "./event-schema765.js";
import {recordFact765} from "./event-facts765.js";
// Count only completed in-game operations, never grants or previews.
export {OPERATION_METRICS763} from "./event-schema765.js";
export function countOperation763(s,key,amount=1,meta={}){
 if(!Object.hasOwn(OPERATION_METRICS763,key)||!Number.isSafeInteger(amount)||amount<=0)return;
 const counters=s.eventCounters763??={};counters[key]=Math.min(Number.MAX_SAFE_INTEGER,(counters[key]||0)+amount);recordFact765(s,key,amount,meta);
}
