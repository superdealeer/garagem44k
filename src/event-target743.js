export const SCOPED_METRICS=new Set(["sales","purchases","revenue","profit","safeSales","stock","collectionCount","collectionComplete"]);
export const COLLECTION_SCOPES=["brand","collection"];
export const STOCK_METRICS=new Set(["stock","luxury","classics","collection","collectionCount","collectionComplete"]);
export const goalKey=t=>t.scope?t.metric+"|"+encodeURIComponent(t.scope):t.metric;
export const goalMetric=k=>String(k).split("|")[0];
export const snapshotGoal=k=>STOCK_METRICS.has(goalMetric(k));
export function normalizeScope(metric,scope){
 const raw=String(scope||"");if(!raw)return "";
 if(!SCOPED_METRICS.has(metric))throw Error("Este objetivo não aceita filtro de veículo; selecione Mercado geral.");
 const i=raw.indexOf(":"),type=raw.slice(0,i),value=raw.slice(i+1);
 if(!["brand","model","collection","segment","category"].includes(type)||!value||value.length>150)throw Error("Filtro de objetivo inválido.");
 if(metric==="collectionComplete"&&!COLLECTION_SCOPES.includes(type))throw Error("Coleção completa requer marca ou coleção.");
 return raw;
}
