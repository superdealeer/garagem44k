import {bulkButton808,bulkBar808} from "../../presentation/bulk808-ui.js";
import {getItem,cars} from "../../catalog.js";
import {themedCollections754,collectionName754,collectionModels,collectionReward,collectionStamp} from "../../final-2026.js";
import {modelRoot73} from "../../color73.js";
import {availableUnit} from "../../empire.js";
import {esc,head,btn,BRL,compactImg,img} from "../../ui.js";
const act=(label,op,id,disabled=false)=>btn(label,"empire-action",'data-op="'+op+'" data-id="'+esc(id)+'" '+(disabled?"disabled":""),"outline");
export function collectionPage766(s,e){
 const brands=[...themedCollections754(),...new Set(cars.map(c=>c.brand))],byRoot=new Map();
 for(const u of s.inventory){const id=modelRoot73(u.modelId),list=byRoot.get(id)||[];list.push(u);byRoot.set(id,list);}
 return head("Coleção","Exponha os modelos para completar cada marca e receber recompensas e medalhas.")+bulkBar808([bulkButton808(s,"collection")])+'<div class="empire-grid">'+brands.map(brand=>{
 const list=collectionModels(brand);if(!list.length)return "";
 const entries=list.map(c=>({c,u:byRoot.get(c.id)?.find(u=>u.displayed)||byRoot.get(c.id)?.find(availableUnit)})),count=entries.filter(x=>x.u?.displayed).length,r=collectionReward(list),claimed=e.collectionVersions?.[brand]===collectionStamp(list);
 return '<article class="panel collection-card766"><h2>'+esc(collectionName754(brand))+'</h2><div class="collection-cover766">'+img(list.at(-1))+'</div><div class="split"><b>Modelos expostos</b><b>'+count+'/'+list.length+'</b></div><progress value="'+count+'" max="'+list.length+'"></progress><p class="collection-reward766">'+BRL(r.cash)+' · '+r.fragments+' fragmentos'+r.carIds.map(id=>' · 1× '+esc(getItem(id)?.model||id)).join("")+'</p><details><summary>Modelos da coleção</summary><div class="collection-models766">'+entries.map(({c,u})=>'<div class="collection-model766">'+compactImg(u?getItem(u.modelId):c)+'<div><b>'+esc(c.model)+' · '+c.year+'</b><small>'+esc(u?u.color||c.color||"Original":c.color||"Original")+(u?' · Condição: '+u.condition+'%':' · Não exposto')+'</small><small>Valor aprox.: '+BRL(c.price)+'</small></div>'+(u?act(u.displayed?"Retirar":"Expor","display",u.id):btn("Ver modelo","detail",'data-id="'+esc(c.id)+'"',"outline small"))+'</div>').join("")+'</div></details>'+act(claimed?"Recompensa resgatada":"Resgatar recompensa","collection",brand,count!==list.length||claimed)+'</article>';
 }).join("")+'</div>';
}
