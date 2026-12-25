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
export const BUILTIN_SEGMENTS=["Populares","Clássicos","Sedãs e hatches","SUVs e picapes","Esportivos","Luxo"];
const reserved=["Mercado","VIP","CarPass","Fragmentos","Leilão","Supercoleção","Coleção","Em breve","Todos"];
export const customSegments=[];
export function applyStudioConfig(catalog={}){
 customSegments.splice(0,customSegments.length,...(Array.isArray(catalog.__segments?.entries)?catalog.__segments.entries.filter(x=>x&&typeof x.name==="string"&&getBackground(x.background)):[]));
}
export const segmentNames=()=>[...BUILTIN_SEGMENTS,...customSegments.map(x=>x.name)];
export const getBackground=id=>BACKGROUNDS.find(b=>b.id===id);
export function chooseBackground(item){
 const segment=item?.segment||item?.category;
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
  for(const k of ["category","segment","collection"])if(c[k]===oldName)patch[k]=replacement;
  if(Object.keys(patch).length){const old=catalog[c.id]||{};next[c.id]={...old,config:{...(old.config||{}),...patch}};}
 }
 return next;
}
