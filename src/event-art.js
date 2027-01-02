import {gameNow} from "./server-clock806.js";
import {cars,getItem} from "./catalog.js";
import {availableAt} from "./season.js";
import {launchVisible} from "./launches.js";
import {visualKey} from "./visual-assets.js";
// Identidade por modalidade, não por grupo. Prêmio e arte são independentes.
const novice={popular:"v1",sales:"v2",revenue:"v9"};
const career={popular:"v49",sales:"v10",revenue:"v12"};
const periodic={popular:"v3",sales:"v6",revenue:"v20",profit:"v24",purchases:"v16",luxury:"v23",stock:"v18",classics:"v42",collection:"v44",clean:"v13"};
const seasonal=["v27","v30","v31","v32"];
const hash=id=>Array.from(String(id)).reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,0);
function preferred(e){
 if(e.artModelId)return e.artModelId;
 if(e.id.startsWith("novice-"))return novice[e.id.split("-").at(-1)];
 if(e.id.startsWith("career-"))return career[e.id.split("-").at(-1)];
 if(e.group==="Periódico")return periodic[e.templateId||e.id.split("-").at(-1)];
 if(e.group==="Temporada")return seasonal[Number(e.id.split("-").at(-1))%4]||"v27";
 if(e.id.startsWith("lemans-"))return "v46";
 return e.carId;
}
export function eventArtMap(events,s,now=gameNow()){
 const used=new Set(cars.filter(c=>c.dynamic&&launchVisible(c,now)&&(now<c.releaseAt||s.launchEvents?.[c.id])).flatMap(c=>[visualKey(c),c.media?.compactImage].filter(Boolean)));
 const pool=cars.filter(c=>availableAt(c,s,now)&&(!c.dynamic||launchVisible(c,now)));
 const result=new Map();
 const ordered=[...events].sort((a,b)=>Number(a.group==="Especial")-Number(b.group==="Especial")||a.id.localeCompare(b.id));
 const keys=c=>[visualKey(c),c?.media?.compactImage].filter(Boolean);
 for(const e of ordered){
  const desired=getItem(preferred(e)),valid=c=>c&&keys(c).every(k=>!used.has(k));
  let selected=valid(desired)&&(!desired.dynamic||launchVisible(desired,now))?desired:null;
  if(!selected&&pool.length){const offset=hash(e.id)%pool.length;for(let i=0;i<pool.length;i++){const c=pool[(offset+i)%pool.length];if(valid(c)){selected=c;break;}}}
  if(selected)for(const k of keys(selected))used.add(k);
  result.set(e.id,selected?.id||null);
 }
 return result;
}
