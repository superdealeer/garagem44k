import {collectionsFor} from "./vehicle-taxonomy804.js";
// Shared filtered pickers for all vehicle reward/delivery forms and buyer strategy.
import {eligibleSalesRewards744} from "./sales-goal744.js";
import {cars,collectibles,getItem} from "./catalog.js";
import {eventOnly} from "./admin-events.js";
import {scopeValues,scopeModelCount762} from "./event-goals743.js";
import {vehicleGroups} from "./vehicle-groups.js";
import {esc} from "./ui.js";
const label=c=>c.brand+" "+c.model+(c.year?" · "+c.year:"")+(c.color?" · "+c.color:"");
const kinds=kind=>kind==="salesGoal744"?eligibleSalesRewards744(cars):kind==="collectible"?collectibles:kind==="fragment"?cars.filter(c=>c.category==="Fragmentos"):kind==="eventCar"?[...cars].sort((a,b)=>Number(eventOnly(b))-Number(eventOnly(a))):kind==="buyer"||kind==="ordinary"?cars.filter(c=>!eventOnly(c)):cars;
export function vehicleSelect743(name,kind,selected="",blank="Nenhum",extra=""){
 const c=selected&&getItem(selected);
 return '<select '+(name?'name="'+esc(name)+'" ':"")+'data-catalog-kind="'+esc(kind)+'" '+extra+'><option value="">'+esc(blank)+'</option>'+(c?'<option selected value="'+esc(c.id)+'">'+esc(label(c))+'</option>':"")+'</select>';
}
const norm=v=>String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const groups=c=>[...new Set([c.category,c.segment,...collectionsFor(c)].filter(Boolean))];
const marked=new WeakMap();
function setup(select){
 if(marked.has(select)||select.multiple||select.matches("[data-filter-key],[data-admin-vehicle-config-select]"))return;
 const kind=select.dataset.catalogKind,opts=[...select.options],matching=opts.filter(o=>o.value&&getItem(o.value));
 if(!kind&&(matching.length<2||matching.length<opts.filter(o=>o.value).length/2))return;
 const rows=kind?kinds(kind).map(c=>({value:c.id,text:label(c),c,disabled:false})):matching.map(o=>({value:o.value,text:o.text,c:getItem(o.value),disabled:o.disabled,option:o.cloneNode(true)}));
 const other=opts.filter(o=>!o.value||!getItem(o.value)).map(o=>o.cloneNode(true));if(!other.length)other.push(new Option("Selecione",""));
 const wrap=document.createElement("div");wrap.className="catalog-filter743";wrap.innerHTML='<input type="search" aria-label="Pesquisar veículo" placeholder="Buscar marca ou modelo" autocomplete="off"><select aria-label="Filtrar categoria de veículo"><option value="">Todas as categorias</option>'+[...new Set(rows.flatMap(r=>groups(r.c)))].sort((a,b)=>a.localeCompare(b,"pt-BR")).map(g=>'<option value="'+esc(g)+'">'+esc(g)+'</option>').join("")+'</select><small aria-live="polite"></small>';
 const [search,category]=wrap.children,count=wrap.lastElementChild;select.before(wrap);
 const filter=()=>{const selected=select.value,q=norm(search.value),g=category.value;const result=rows.filter(r=>(!g||groups(r.c).includes(g))&&(!q||norm(r.text+" "+r.value).includes(q)));const chosen=rows.find(r=>r.value===selected);if(chosen&&!result.some(r=>r.value===selected))result.unshift(chosen);select.replaceChildren(...other.map(o=>o.cloneNode(true)),...result.map(r=>{const o=r.option?r.option.cloneNode(true):new Option(r.text,r.value);o.disabled=r.disabled;return o;}));if(selected&&[...select.options].some(o=>o.value===selected))select.value=selected;count.textContent=result.length+" modelo(s)";};
 marked.set(select,{wrap,filter});search.addEventListener("input",filter);category.addEventListener("change",filter);select.addEventListener("focus",filter,{once:true});select.addEventListener("pointerdown",filter,{once:true});count.textContent=rows.length+" modelo(s) · filtre antes de selecionar";
 if(!kind)filter();
 if(kind||select.closest(".admin-form,.event-editor742,.admin-account-group,[data-admin-operation]")){
  const b=document.createElement("button");b.type="button";b.className="btn outline catalog-showroom754";b.textContent="◈ Abrir showroom";wrap.append(b);
  b.addEventListener("click",async()=>{if(b.disabled)return;b.disabled=true;try{const form=select.closest("form");if(form)form.dataset.dirty="true";const {openAdminShowroom754}=await import("./admin-showroom754.js");if(select.isConnected)openAdminShowroom754(select,rows,groups);}finally{b.disabled=false;}});
 }
}
function scan(root){if(root.nodeType!==1&&root.nodeType!==9)return;if(root.matches?.("select"))setup(root);root.querySelectorAll?.("select").forEach(setup);}
function scopeChange(type){
 const group=type.closest("[data-goal-scope]"),value=group?.querySelector("[data-goal-value]");if(!value)return;const marker=marked.get(value);if(marker){marker.wrap.remove();marked.delete(value);}
 delete value.dataset.catalogKind;value.replaceChildren(new Option(type.value?"Selecione":"Mercado geral",""));if(type.value==="model"){value.dataset.catalogKind="car";setup(value);}else if(type.value)for(const [v,l] of scopeValues(type.value))value.add(new Option(l,v));value.disabled=!type.value;
}
function updateGoalCount762(el){
 const prefix=el.name?.replace(/(?:scopeType|scopeValue|metric)$/,"");if(prefix==null)return;
 const form=el.closest("form");if(!form)return;const metric=form.elements.namedItem(prefix+"metric"),type=form.elements.namedItem(prefix+"scopeType"),value=form.elements.namedItem(prefix+"scopeValue"),goal=form.elements.namedItem(prefix+"goal");if(!goal||!metric)return;
 if(metric.value!=="collectionCount"||!type?.value||!value?.value){if(goal.dataset.count762){goal.removeAttribute("list");delete goal.dataset.count762;}return;}
 const max=scopeModelCount762(type.value+":"+value.value);if(!max)return;const id="goal762-"+prefix.replace(/[^a-z0-9_-]/gi,"")+"-"+Array.from(document.querySelectorAll("form")).indexOf(form);
 let list=document.getElementById(id);if(!list){list=document.createElement("datalist");list.id=id;goal.after(list);}
 list.replaceChildren(...Array.from({length:max},(_,i)=>new Option(String(max-i),String(max-i))));
 goal.setAttribute("list",id);goal.dataset.count762="true";goal.value=String(max);
}
export function buyerItem743(c){return '<div class="buyer-model743"><input type="hidden" name="models" value="'+esc(c.id)+'"><span>'+esc(label(c))+'</span><button type="button" class="btn outline small" data-buyer-remove aria-label="Remover '+esc(c.model)+'">×</button></div>';}
if(typeof document!=="undefined"){
 const install=()=>{scan(document);new MutationObserver(records=>{for(const r of records)for(const n of r.addedNodes)if(n.nodeType===1&&n.tagName!=="OPTION"&&n.tagName!=="OPTGROUP"&&!n.closest(".catalog-filter743"))scan(n);}).observe(document.body,{childList:true,subtree:true});};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install,{once:true});else install();
 document.addEventListener("change",e=>{if(e.target.matches("[data-goal-type]"))scopeChange(e.target);if(e.target.matches("[data-goal-type],[data-goal-value],select[name$=metric]"))updateGoalCount762(e.target);if(e.target.closest("[data-buyer74]"))e.target.closest("form").dataset.dirty="true";});
 document.addEventListener("input",e=>{if(e.target.closest("[data-buyer74]"))e.target.closest("form").dataset.dirty="true";});
 document.addEventListener("click",e=>{const b=e.target.closest("[data-buyer-add],[data-buyer-remove]");if(!b)return;const f=b.closest("[data-buyer74]"),basket=f?.querySelector("[data-buyer-basket]");if(!basket)return;e.preventDefault();f.dataset.dirty="true";
 const status=f.querySelector("[data-buyer-status]");if(b.matches("[data-buyer-remove]"))b.closest(".buyer-model743").remove();else{const c=getItem(f.querySelector("[data-buyer-select]").value);if(!c){status.textContent="Selecione um modelo.";return;}if([...basket.querySelectorAll("input")].some(x=>x.value===c.id)){status.textContent="Modelo já selecionado.";return;}if(basket.children.length>=30){status.textContent="Limite de 30 modelos.";return;}basket.insertAdjacentHTML("beforeend",buyerItem743(c));}
 status.textContent=basket.children.length+" / 30 modelos selecionados";});
}
