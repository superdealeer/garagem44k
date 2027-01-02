import {cars,catalogRevision751} from "../../catalog.js";
import {collectionModels,collectionName754,themedCollections754} from "../../final-2026.js";
import {modelRoot73} from "../../color73.js";
import {config910,rotation910,slot910} from "./policy910.js";
import {gameNow} from "../../server-clock806.js";
// Index once per catalog revision and reuse the same progress as the album UI.
// No per-card database lookups or mutations of the player's collection.
let albumIndex={revision:-1,byModel:new Map(),albums:new Map()};
const profileCache=new WeakMap();
function index(now){
 if(albumIndex.revision===catalogRevision751)return albumIndex;
 const albums=new Map(),byModel=new Map();
 for(const key of [...themedCollections754(),...new Set(cars.map(c=>c.brand))]){
  const list=collectionModels(key,now);if(!list.length)continue;
  albums.set(key,list.map(c=>c.id));
  for(const c of list){const root=modelRoot73(c.id);if(!byModel.has(root))byModel.set(root,new Set());byModel.get(root).add(key);}
 }
 return albumIndex={revision:catalogRevision751,byModel,albums};
}
function profile(s,now){
 const idx=index(now),prev=profileCache.get(s);
 if(prev?.idx===idx&&prev.inventory===s.inventory&&prev.proposals===s.proposals&&prev.contracts===s.sales900?.contracts&&prev.slot===slot910(now))return prev;
 const exposed=new Set((s.inventory||[]).filter(u=>u.displayed).map(u=>modelRoot73(u.modelId))),requested=new Set();
 for(const p of [...(s.proposals||[]),...(s.chat||[]).filter(p=>p.status==="open")])if(p.type==="sell"||p.sales900){for(const id of [p.modelId,...(p.lot900||[])])if(id)requested.add(modelRoot73(id));}
 for(const order of s.sales900?.contracts||[])if(order.status==="active"&&order.due>now)for(const id of order.items||[])requested.add(modelRoot73(id));
 const counts=new Map([...idx.albums].map(([key,ids])=>[key,ids.filter(id=>exposed.has(id)).length]));
 const result={idx,inventory:s.inventory,proposals:s.proposals,contracts:s.sales900?.contracts,slot:slot910(now),exposed,requested,counts};
 profileCache.set(s,result);return result;
}
export function supplierInsights911(s,c,q,now=gameNow()){
 const p=profile(s,now),root=modelRoot73(c.id),cfg=config910(s);
 const albums=[...(p.idx.byModel.get(root)||[])].map(key=>({name:collectionName754(key),exposed:p.counts.get(key),total:p.idx.albums.get(key).length,missing:!p.exposed.has(root)}));
 return {hot:!!(q?.known&&q.remaining<=Math.ceil(q.capacity*.2)),rotation:cfg.features.rotation&&q?.channel==="Mercado"&&rotation910(now).demand===c.brand,requested:p.requested.has(root),albums};
}
