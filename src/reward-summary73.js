import {gameNow} from "./server-clock806.js";
import {getItem} from "./catalog.js";
import {esc,img,BRL,num,btn} from "./ui.js";
const resources={cash:["Dinheiro","cash"],pistons:["Pistões","pistons"],fragments:["Fragmentos","fragment"],tuningParts:["Peças de tuning","tuning"],ipvaTokens:["IPVA pago","ipva"],superTokens:["Super vendas","super"],megaphones:["Megafones","pistons"],xp:["XP","cash"]};
export function summarizeRewards(rows){const totals={},models={};for(const r of rows){if(!r)continue;for(const k of Object.keys(resources))if(r[k])totals[k]=(totals[k]||0)+Number(r[k]);for(const k of ["carId","collectibleId"])if(r[k])models[r[k]]=(models[r[k]]||0)+(r.carQuantity||1);for(const id of r.carIds||[])models[id]=(models[id]||0)+1;}return {totals,items:Object.entries(models).map(([id,count])=>({id,count})).sort((a,b)=>(getItem(b.id)?.price||0)-(getItem(a.id)?.price||0))};}
const blocks=({totals,items})=>items.map(x=>'<article>'+img(getItem(x.id))+'<strong>×'+x.count+' '+esc(getItem(x.id)?.model||x.id)+'</strong></article>').concat(Object.entries(totals).map(([k,n])=>'<article><img loading="lazy" src="assets/reward-'+resources[k][1]+'.webp" alt=""><strong>'+(k==="cash"?BRL(n):num(n))+' '+resources[k][0]+'</strong></article>'));
export function rewardSummaryDetails(rows){return '<div class="reward-receipt reward73-grid">'+blocks(summarizeRewards(rows)).join("")+'</div>';}
export function rewardPreview(rows,kind){const all=blocks(summarizeRewards(rows));return '<section class="panel reward73-summary"><h2>O que você pode conquistar</h2><p>Prévia de toda a trilha · não resgata recompensas.</p><div class="reward-receipt reward73-grid">'+all.slice(0,5).join("")+'</div>'+btn("Ver todas as recompensas · …","reward-preview73",'data-kind="'+kind+'"',"outline")+'</section>';}

let missionCacheKey="",missionCache=[];
export function missionRows73(s,max,rewardFor){const key=[Math.floor(gameNow()/600000),s.vipUntil>gameNow(),JSON.stringify(s.missionRewards||{})].join(":");if(key!==missionCacheKey){missionCacheKey=key;missionCache=Array.from({length:max},(_,i)=>[rewardFor(i+1,false,s),rewardFor(i+1,true,s)]).flat();}return missionCache;}
