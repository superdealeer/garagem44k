export const SCOPED_METRICS=new Set(["sales","purchases","revenue","profit","safeSales","stock","collectionCount","collectionComplete"]);
export const COLLECTION_SCOPES=["brand","collection"];
export const STOCK_METRICS=new Set(["stock","luxury","classics","collection","collectionCount","collectionComplete"]);
export const goalKey=t=>t.scope?t.metric+"|"+encodeURIComponent(t.scope):t.metric;
export const goalMetric=k=>String(k).split("|")[0];
export const snapshotGoal=k=>STOCK_METRICS.has(goalMetric(k));
export function normalizeScope(metric,scope){
 const raw=String(scope||"");if(!raw)return "";
 if(!SCOPED_METRICS.has(metric))throw Error("Este objetivo não aceita filtro de veículo; selecione Mercado geral.");
 if(raw.startsWith("multi:"))return validateFilterScope764(metric,raw);
 const i=raw.indexOf(":"),type=raw.slice(0,i),value=raw.slice(i+1);
 if(!["brand","model","collection","segment","category"].includes(type)||!value||value.length>150)throw Error("Filtro de objetivo inválido.");
 if(metric==="collectionComplete"&&!COLLECTION_SCOPES.includes(type))throw Error("Coleção completa requer marca ou coleção.");
 return raw;
}

// Canonical encoding preserves old target IDs and allows AND-combined filters
// without changing the existing persisted goal schema.
export const FILTER_FIELDS764=["brand","model","collection","segment","category","color","minYear","maxYear","minPrice","maxPrice","channel","profitable"];
const dimensionFields=new Set(FILTER_FIELDS764.slice(0,6));
export function parseFilterScope764(scope){
 if(!scope)return {};
 if(!scope.startsWith("multi:")){const i=scope.indexOf(":");return {[scope.slice(0,i)]:scope.slice(i+1)};}
 try{const value=JSON.parse(scope.slice(6));if(!value||Array.isArray(value)||typeof value!=="object")throw Error();return value;}catch{throw Error("Filtros combinados inválidos.");}
}
export function encodeFilterScope764(fields){
 const f=Object.fromEntries(FILTER_FIELDS764.filter(k=>fields[k]!==undefined&&fields[k]!==null&&fields[k]!==""&&fields[k]!==false).map(k=>[k,fields[k]]));
 const keys=Object.keys(f);return !keys.length?"":keys.length===1&&dimensionFields.has(keys[0])&&keys[0]!=="color"?keys[0]+":"+f[keys[0]]:"multi:"+JSON.stringify(f);
}
export function validateFilterScope764(metric,raw){
 const input=parseFilterScope764(raw),out={};
 for(const [k,v] of Object.entries(input)){
  if(!FILTER_FIELDS764.includes(k))throw Error("Filtro desconhecido.");
  if(dimensionFields.has(k)){if(typeof v!=="string"||!v||v.length>150)throw Error("Filtro de catálogo inválido.");out[k]=v;}
  else if(k==="channel"){if(!["supplier","physical","marketplace","auction","salvage"].includes(v))throw Error("Origem inválida.");out[k]=v;}
  else if(k==="profitable"){if(v!==true&&v!=="true")throw Error("Filtro de lucro inválido.");out[k]=true;}
  else {const n=Number(v);if(!Number.isSafeInteger(n)||n<0||n>(k.endsWith("Year")?2100:1e12))throw Error("Faixa inválida.");out[k]=n;}
 }
 if(out.minYear>out.maxYear||out.minPrice>out.maxPrice)throw Error("Faixa mínima maior que a máxima.");
 if(out.profitable&&!["sales","revenue","profit","safeSales"].includes(metric))throw Error("Apenas vendas aceitam o filtro lucro positivo.");
 if(out.channel&&STOCK_METRICS.has(metric))throw Error("Objetivo de estoque não aceita canal de transação.");
 if(metric==="collectionComplete"&&Object.keys(out).some(k=>!COLLECTION_SCOPES.includes(k)))throw Error("Coleção completa aceita somente marca e coleção.");
 return encodeFilterScope764(out);
}
