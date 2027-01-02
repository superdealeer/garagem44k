import {gameNow} from "./server-clock806.js";
import {marketListed} from "./market-schedule.js";
/* Cada variante é um veículo real do catálogo, com ID, arte e preço próprios.
   A relação é apenas de apresentação; não altera unidades já adquiridas. */
export const variantState=c=>c.variantVisibility||"visible";
export const variantHidden=c=>variantState(c)==="hidden";
export const variantLocked=c=>variantState(c)!=="visible";
export const variantListed=c=>!c.variantOf||c.variantListed===true;
export const variantDiscoverable=c=>!variantHidden(c);
export const variantMarketVisible=c=>variantDiscoverable(c)&&variantListed(c)&&marketListed(c);
export const variantsOf=(c,cars)=>cars.filter(v=>v.variantOf===c.id);
export function variantConfig(a,cars,id,prefix=""){
 const val=k=>a[prefix+k];
 const parent=String(val("variantOf")||"");
 if(parent){
  const p=cars.find(c=>c.id===parent);
  if(!p||parent===id||p.variantOf||cars.some(c=>c.variantOf===id))throw Error("Escolha um modelo principal válido. Não é possível criar relações circulares ou aninhar famílias.");
 }
 const visibility=String(val("variantVisibility")||"visible");
 if(!["visible","locked","hidden"].includes(visibility))throw Error("Visibilidade inválida.");
 return {variantOf:parent||null,variantVisibility:visibility,variantListed:val("variantListed")==="true"||val("variantListed")==="on"||val("variantListed")===true};
}

// Cor é um atributo da arte cadastrada, nunca um filtro cromático.
// Só agrupa nomes, marca e ano iguais quando há pelo menos uma cor explícita.
const norm=v=>String(v||"").trim().toLocaleLowerCase("pt-BR").replace(/\s+/g," ");
const identity=c=>[norm(c.brand),norm(c.model),c.year].join("|");
export const colorName=c=>String(c.color||"").trim();
export function colorGroup(c,cars){
 const matches=cars.filter(v=>identity(v)===identity(c)&&!variantLocked(v));
 return matches.some(v=>colorName(v))?matches:[c];
}
export function purchaseFamily(c,cars){
 const family=new Map([[c.id,c]]);
 for(const v of family.values()){
  const root=v.variantOf||v.id;
  for(const x of [...cars.filter(x=>x.id===root||x.variantOf===root),...colorGroup(v,cars)])family.set(x.id,x);
 }

 return [...family.values()].filter(v=>!variantLocked(v)&&marketListed(v)&&(!v.id.startsWith("launch755-")||!v.releaseAt||v.releaseAt<=gameNow()));
}
export function colorConfig(value){const s=String(value??"").trim().replace(/\s+/g," ");if(s.length>45||/[<>]/.test(s))throw Error("Nome de cor inválido.");return s;}

export function collapseColorCards(rows){
 const groups=new Map(),seen=new Set(),out=[];
 // Agrupe uma única vez, em vez de buscar o catálogo inteiro para cada card.
 for(const c of rows){if(variantLocked(c))continue;const k=identity(c);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(c);}
 for(const c of rows){const k=identity(c),group=groups.get(k)||[];
  if(group.length<2||!group.some(v=>colorName(v))||c.variantListed){out.push(c);continue;}
  if(!seen.has(k)){seen.add(k);out.push(group.find(v=>!colorName(v)&&!v.variantListed)||group.find(v=>!v.variantListed)||c);}
 }
 return [...new Map(out.map(x=>[x.id,x])).values()];
}

// Request results keep a single representative of each color family, chosen only
// from already matched versions. Explicit technical editions remain separate.
export function requestCards751(rows){
 const map=new Map();
 for(const c of rows){
  const key=identity(c);const old=map.get(key);
  if(!old||old.variantOf&&!c.variantOf)map.set(key,c);
 }
 return [...map.values()];
}
