import {gameNow} from "./server-clock806.js";
let config={};
export const setBalance73=value=>{config=value||{};};
export const balance73=(now=gameNow())=>config.start<=now&&now<config.end?config:{};
export function normalizeBalance73(a,now=gameNow()){
 const start=a.start?Date.parse(a.start+"-03:00"):now,end=Date.parse(a.end+"-03:00");
 if(!Number.isFinite(start)||!Number.isFinite(end)||end<=Math.max(start,now))throw Error("Período inválido.");
 const numeric=(v,min,max)=>{const n=Number(v);if(!Number.isFinite(n)||n<min||n>max)throw Error("Valor fora dos limites.");return n;};
 const next={start,end,xp:numeric(a.xp,0,10),profit:numeric(a.profit,0,10),quotas:{}};
 for(const k of ["physical:sale","physical:purchase","auction:sale","auction:purchase","marketplace:sale","marketplace:purchase","finance:sale","salvage:purchase","salvage:sale"])if(a[k]!==undefined&&a[k]!=="")next.quotas[k]=Math.floor(numeric(a[k],0,1000));return next;
}
export function editState73(s,path,raw){
 const keys=String(path||"").split(".");
 if(!keys.length||keys.length>8||keys.some(k=>!/^([a-zA-Z][a-zA-Z0-9_]*|[0-9]+)$/.test(k)||["__proto__","prototype","constructor","id","uid","modelId","ownerUid","role","receipts","commandReceipts","sharedReservations","inventory","auctions","transportTrips","deliveryEntitlements","branchProfiles750","branchTrips750","branchHistory750","branchId750","branchIncoming750","branchTruckBusyUntil750","branchTransfer750","branch72","mailClaims","rewardClaims"].includes(k)))throw Error("Campo protegido; use o editor específico.");
 let parent=s;for(const k of keys.slice(0,-1)){if(!parent||typeof parent!=="object"||!Object.hasOwn(parent,k))throw Error("Caminho inexistente.");parent=parent[k];}
 const key=keys.at(-1);if(!parent||!Object.hasOwn(parent,key))throw Error("Campo inexistente.");
 const old=parent[key];if(!["string","number","boolean"].includes(typeof old))throw Error("Somente valores simples.");
 let v;try{v=JSON.parse(raw);}catch{throw Error("Use JSON: número, true/false ou texto entre aspas.");}
 if(typeof v!==typeof old||typeof v==="number"&&(!Number.isFinite(v)||Math.abs(v)>1e13)||typeof v==="string"&&v.length>350)throw Error("Tipo ou valor inválido.");
 if(["cash","pistons","fragments","xp","capacity","level","score"].includes(key)&&(!Number.isSafeInteger(v)||v<0))throw Error("Valor não negativo obrigatório.");
 if(key==="capacity"&&v<s.inventory.length)throw Error("Capacidade menor que o estoque.");
 parent[key]=v;return {old,value:v,path};
}
