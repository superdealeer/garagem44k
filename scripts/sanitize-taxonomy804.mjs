import fs from "node:fs";
import {normalizeTaxonomy} from "../src/vehicle-taxonomy804.js";
const files=fs.readdirSync("src/catalog-data").filter(f=>/^vehicles-\d+\.json$/.test(f));
for(const f of files){
 const p="src/catalog-data/"+f,rows=JSON.parse(fs.readFileSync(p));
 const next=rows.map(c=>normalizeTaxonomy(c));
 fs.writeFileSync(p,"[\n"+next.map(c=>JSON.stringify(c)).join(",\n")+"\n]\n");
}
