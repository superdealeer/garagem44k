import {eventOnly} from "./admin-events.js";
import {REWARD_FIELDS,campaignRewardParts} from "./campaign-rewards.js";
import {cars,collectibles,getItem} from "./catalog.js";
import {esc,num,BRL} from "./ui.js";
const options=(list,selected)=>'<option value="">Nenhum</option>'+list.map(c=>'<option value="'+esc(c.id)+'" '+(c.id===selected?"selected":"")+'>'+esc((eventOnly(c)?"[Exclusivo de eventos] ":"")+c.brand+" "+c.model+(c.year?" · "+c.year:""))+'</option>').join("");
const numField=(label,key,value,max)=>'<label>'+label+'<input type="number" name="'+key+'" min="0" max="'+max+'" step="1" value="'+esc(value??0)+'"></label>';
export function rewardFields(r={},title="Recompensas",{prefix="",event=false}={}){
 const html='<details class="campaign-reward-fields"'+(r.carId||r.collectibleId?" open":"")+'><summary>'+esc(title)+'</summary><p>Valores virtuais. Deixe 0 ou nenhum para não oferecer o item.</p><div class="create-model-fields">'+REWARD_FIELDS.map(([key,label,max])=>numField(label,key,r[key],max)).join("")+'<label>Modelo dos fragmentos (opcional)<select name="fragmentModelId">'+options(cars.filter(c=>c.category==="Fragmentos"),r.fragmentModelId)+'</select></label><label>Veículo como prêmio<select name="carId">'+options(event?[...cars].sort((a,b)=>Number(eventOnly(b))-Number(eventOnly(a))):cars.filter(c=>!eventOnly(c)),r.carId)+'</select></label>'+numField("Quantidade de veículos","carQuantity",r.carQuantity||1,50)+'<label>Colecionável como prêmio<select name="collectibleId">'+options(collectibles,r.collectibleId)+'</select></label>'+numField("Quantidade de colecionáveis","collectibleQuantity",r.collectibleQuantity||1,50)+'</div></details>';
 return prefix?html.replace(/name="([^"]+)"/g,(_m,k)=>'name="'+prefix+k+'"'):html;
}
export function rewardChips(r){
 const extras={...r,cash:0},parts=campaignRewardParts(extras,getItem,num);
 return '<div class="campaign-prizes">'+(r?.cash?'<strong class="campaign-cash">'+BRL(r.cash)+'</strong>':"")+parts.map(p=>{const icon=p.includes("fragmentos")?"fragment":p.includes("pistões")?"pistons":p.includes("tuning")?"tuning":p.includes("ipvas")?"ipva":p.includes("super vendas")?"super":null;return '<span class="tag good">'+(icon?'<img class="reward-icon" src="assets/reward-'+icon+'.webp" alt="">':"")+esc(p)+'</span>';}).join("")+'</div>';
}
