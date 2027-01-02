import {collectionsFor,canonicalSegment,canonicalTheme} from "./vehicle-taxonomy804.js";
import {BODY_SEGMENTS} from "./vehicle-traits.js";
import {themeImage} from "./theme.js";
/* Cenários reutilizáveis e segmentos administrativos. Os CDs de acesso
   (VIP, CarPass, leilão etc.) nunca são redefinidos por uma categoria visual. */
export const BACKGROUNDS=[
 {id:"street",label:"Estúdio urbano",categories:["Populares","Sedãs e hatches","SUVs e picapes"]},
 {id:"premium",label:"Showroom grafite",categories:["Luxo","CarPass","VIP","Esportivos"]},
 {id:"track",label:"Garagem de pista",categories:["Esportivos","Fragmentos","Leilão"]},
 {id:"heritage",label:"Oficina clássica",categories:["Clássicos","Coleção"]},
 {id:"museum",label:"Galeria de luxo",categories:["Relógios","Colecionáveis","Aeronaves","Iates","Imóveis","Supercoleção","Luxo","Coleção"]},
 {id:"electric",label:"Estúdio futurista",categories:["CarPass","VIP","Esportivos","Sedãs e hatches"]}
].map(b=>({...b,file:"assets/studio-"+b.id+".webp"})).concat([["sales","Concessionária noturna"],["market","Showroom de supercarros"],["auction","Leilão de clássicos"],["club","Clube executivo"],["events","Circuito noturno"],["rank","Galeria de campeões"]].map(([id,label])=>({id:"hero-"+id,label,categories:[],file:"assets/hero-"+id+".webp"})));
export const BUILTIN_SEGMENTS=["Populares","Clássicos","Sedãs e hatches","SUVs e picapes","Esportivos","Luxo",...BODY_SEGMENTS];
const reserved=["Mercado","VIP","CarPass","Fragmentos","Leilão","Supercoleção","Coleção","Em breve","Todos"];
export const customSegments=[],savedCollections=[];
export const collectionNames=(cars=[])=>[...new Set([...savedCollections.map(canonicalTheme).filter(Boolean),...cars.flatMap(c=>collectionsFor(c))])].sort((a,b)=>a.localeCompare(b,"pt-BR"));
export function applyStudioConfig(catalog={}){
 savedCollections.splice(0,savedCollections.length,...(Array.isArray(catalog.__collections?.entries)?catalog.__collections.entries.filter(x=>typeof x==="string"):[]));
 customSegments.splice(0,customSegments.length,...(Array.isArray(catalog.__segments?.entries)?catalog.__segments.entries.filter(x=>x&&typeof x.name==="string"&&getBackground(x.background)):[]));
}
export const segmentNames=()=>[...BUILTIN_SEGMENTS,...customSegments.map(x=>x.name)];
export const getBackground=id=>BACKGROUNDS.find(b=>b.id===id);
export function chooseBackground(item){
 const segment=item?.marketClass||item?.segment||item?.category;
 return getBackground(customSegments.find(x=>x.name===segment)?.background)||BACKGROUNDS.find(b=>b.categories.includes(segment))||BACKGROUNDS[1];
}
export function makeSegment(name,background,existing=customSegments,description="",image=""){
 name=String(name||"").trim().replace(/\s+/g," ");
 if(!name||name.length>45||/[<>/\\]/.test(name)||!getBackground(background))throw Error("Informe um nome de até 45 caracteres e um cenário.");
 if([...BUILTIN_SEGMENTS,...reserved,...existing.map(x=>x.name)].some(x=>x.toLocaleLowerCase("pt-BR")===name.toLocaleLowerCase("pt-BR")))throw Error("Categoria já existente ou reservada.");
 if(existing.length>=30)throw Error("Limite de 30 categorias personalizadas.");
 return {name,background,description:String(description||"").trim().slice(0,500),image:themeImage(image)};
}
export function sceneId(id,allowBlank=true){
 if((id===""||id==null)&&allowBlank)return "";
 if(!getBackground(id))throw Error("Cenário inválido.");
 return id;
}

// Migrate category labels atomically. A category is classification, not a car ID.
// Reserved collection channels remain untouched, preserving access and stock.
export function changeSegment(catalog,cars,entries,oldName,replacement){
 const next={...catalog,__segments:{entries}};
 for(const c of cars){
  const patch={};
  if(c.category===oldName)patch.category=replacement; // legacy non-vehicle fixtures
  if(c.taxonomy804===1){if(collectionsFor(c).includes(oldName)||c.legacySegment===oldName){patch.collections=collectionsFor(c).map(v=>v===oldName?replacement:v);if(c.collection===oldName)patch.collection=replacement;}}else for(const k of ["segment","collection"])if(c[k]===oldName)patch[k]=replacement;
  if(Object.keys(patch).length){const old=catalog[c.id]||{};next[c.id]={...old,config:{...(old.config||{}),...patch}};}
 }
 return next;
}

// Resolve segment and collection additions against the transaction's actual catalogue.
export function registerClassifications(input,catalog={},cars=[]){
 const a={...input},next={...catalog},custom=[...(catalog.__segments?.entries||[])],allowed=[...BUILTIN_SEGMENTS,...custom.map(x=>x.name)];
 for(const prefix of ["",...(a.addVariant?["variant_"]:[])]){
  const raw=String(a[prefix+"newSegment"]||"").trim();
  if(raw){const existing=allowed.find(x=>x.toLocaleLowerCase("pt-BR")===raw.toLocaleLowerCase("pt-BR"));if(existing)a[prefix+"segment"]=existing;else{const entry=makeSegment(raw,a[prefix+"segmentBackground"]||"street",custom);custom.push(entry);allowed.push(entry.name);a[prefix+"segment"]=entry.name;}}
 }
 if(custom.length)next.__segments={entries:custom};
 const entries=[...new Set([...(catalog.__collections?.entries||[]),...cars.flatMap(c=>collectionsFor(c))].map(canonicalTheme).filter(Boolean))];
 for(const prefix of ["",...(a.addVariant?["variant_"]:[])]){
  const provided=String(a[prefix+"collection"]||"").trim().slice(0,100),raw=canonicalTheme(provided);
  if(provided&&!raw)throw Error("Coleção deve representar um tema, não categoria ou segmento.");
  if(raw){const prev=entries.find(x=>x.toLocaleLowerCase("pt-BR")===raw.toLocaleLowerCase("pt-BR"));if(!prev){if(entries.length>=300)throw Error("Limite de 300 coleções.");entries.push(raw);}a[prefix+"collection"]=prev||raw;}
 }
 if(entries.length||catalog.__collections)next.__collections={entries};
 return {input:a,catalog:next,allowed};
}
