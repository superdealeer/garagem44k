import {gameNow} from "./server-clock806.js";
import {marketControl} from "./market-control.js";
import {vehicleGroups} from "./vehicle-groups.js";
// Calendário do mercado independente de lançamento e de propriedade.
const DAY=86400000;
export function marketSchedule(a={}){
 const mode=String(a.marketMode||"always");
 if(!["always","hidden","interval","weekly","daily"].includes(mode))throw Error("Visibilidade de mercado inválida.");
 if(mode==="always"||mode==="hidden")return {mode};
 const date=x=>Date.parse(String(x||"")+"-03:00"),start=date(a.marketStart),end=date(a.marketEnd);
 if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start)throw Error("Informe início e fim válidos (BRT).");
 const period=mode==="weekly"?7*DAY:mode==="daily"?DAY:0;
 if(period&&end-start>=period)throw Error("A janela deve ser menor que o período de repetição.");
 return {mode,start,end,period};
}
export function marketListed(c,now=gameNow()){
 if(c&&vehicleGroups(c).some(k=>marketControl().groups?.[k]?.blocked))return false;const q=c?.marketSchedule;if(!q||q.mode==="always")return true;
 if(q.mode==="hidden")return false;
 if(now<q.start)return false;
 return q.period>0?(now-q.start)%q.period<q.end-q.start:now<q.end;
}
