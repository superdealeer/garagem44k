// Paginação visual: não altera o catálogo nem as regras econômicas.
import {esc,btn} from "./ui.js";
export const mobileListSize=(mobile,desktop=12)=>mobile?8:desktop;
export function listPage(rows,page=1,size=12){
 const pages=Math.max(1,Math.ceil(rows.length/size)),current=Math.min(pages,Math.max(1,Math.floor(Number(page)||1)));
 return {rows:rows.slice((current-1)*size,current*size),current,pages,count:rows.length};
}
export function listPager({current,pages,count},action){
 if(pages<=1)return "";
 return '<div class="pagination compact-pagination" aria-label="Paginação">'+
 btn("←",action,'data-page="'+Math.max(1,current-1)+'" aria-label="Página anterior" '+(current===1?"disabled":""),"outline")+
 '<span>Página '+current+' de '+pages+' <small>· '+count+' itens</small></span>'+
 btn("→",action,'data-page="'+Math.min(pages,current+1)+'" aria-label="Próxima página" '+(current===pages?"disabled":""),"outline")+'</div>';
}
export const FILTER_KEYS=["query","brand","category","category2","collection","fuel","minYear","maxYear","minPrice","maxPrice","minPower","maxPower","model","modelId","requestMode","requestCategory","requestId752","bulkId752","orderId901","lotModel901","segment","transmission","maxAcceleration","sort"];
export const filterCount=f=>FILTER_KEYS.filter(k=>!["requestMode","requestCategory","requestId752","bulkId752","orderId901","lotModel901"].includes(k)&&String(f[k]??"").trim()&&(k!=="sort"||f[k]!=="year-price")).length;
export function readFilters(values){
 const out={};
 for(const key of FILTER_KEYS){const v=String(values[key]??"").trim();if(!v)continue;
 if(key==="sort"&&!["year-price","year-desc","price-asc","price-desc","level"].includes(v))continue;
 if(["minYear","maxYear","minPrice","maxPrice","minPower","maxPower","maxAcceleration"].includes(key)&&(!Number.isFinite(Number(v))||Number(v)<0))continue;
 out[key]=v.slice(0,120);}
 return out;
}
export function disclosure(id,title,body,meta="",className=""){
 return '<details class="panel quick-disclosure '+esc(className)+'" data-quick-disclosure="'+esc(id)+'"><summary><span>'+esc(title)+'</span>'+(meta?'<small>'+esc(meta)+'</small>':'')+'<span aria-hidden="true" class="disclosure-arrow">⌄</span></summary><div class="quick-disclosure-body">'+body+'</div></details>';
}
