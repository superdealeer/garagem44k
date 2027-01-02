import {BODY_SEGMENTS,CHANNELS804,normalizeTaxonomy} from "../src/vehicle-taxonomy804.js";
// Canonical catalog: eight stable partitions, one JSON record per model/variant.
import fs from "node:fs";
import path from "node:path";
const dir=path.resolve("src/catalog-data");
const files=fs.readdirSync(dir).filter(f=>/^vehicles-\d+\.json$/.test(f)).sort();
const groups=files.map(f=>JSON.parse(fs.readFileSync(path.join(dir,f),"utf8")));
const all=groups.flat();
function validate(rows){
 if(!Array.isArray(rows)||!rows.length)throw Error("A lista não pode estar vazia.");
 const ids=new Set();for(const c of rows){if(!c||typeof c.id!=="string"||!c.id||ids.has(c.id))throw Error("ID inválido/duplicado: "+c?.id);ids.add(c.id);for(const k of ["brand","model","category"])if(typeof c[k]!=="string"||!c[k].trim())throw Error(c.id+": "+k+" obrigatório");if(!Number.isFinite(c.price)||c.price<=0||!Number.isInteger(c.year)||!c.media||!Number.isFinite(c.power))throw Error(c.id+": preço, ano, potência ou mídia inválidos");}
 for(const c of rows){if(!BODY_SEGMENTS.includes(c.segment)||!CHANNELS804.includes(c.category)||!Array.isArray(c.collections)||!c.collections.length||new Set(c.collections).size!==c.collections.length)throw Error(c.id+": taxonomia inválida");}
 for(const c of rows)if(c.variantOf&&!ids.has(c.variantOf))throw Error(c.id+": veículo base inexistente.");
}
validate(all);
const op=process.argv[2]||"check", file=process.argv[3]||"veiculos-completo.json";
if(op==="export"){fs.writeFileSync(file,JSON.stringify(all,null,2)+"\n");console.log(all.length+" modelos/variantes exportados para "+file);}
else if(op==="import"){const next=JSON.parse(fs.readFileSync(file,"utf8")).map(c=>normalizeTaxonomy(c));validate(next);const map=new Map(next.map(c=>[c.id,c]));for(const c of all)if(!map.has(c.id))throw Error("Importação não pode apagar IDs existentes: "+c.id);const known=new Set(all.map(c=>c.id));const result=groups.map(g=>g.map(c=>map.get(c.id)));result.at(-1).push(...next.filter(c=>!known.has(c.id)));result.forEach((g,i)=>fs.writeFileSync(path.join(dir,files[i]),"[\n"+g.map(c=>JSON.stringify(c)).join(",\n")+"\n]\n"));console.log(next.length+" registros importados; IDs preservados.");}
else if(op==="check")console.log(all.length+" registros validados em "+files.length+" arquivos.");
else throw Error("Use export, import ou check.");
