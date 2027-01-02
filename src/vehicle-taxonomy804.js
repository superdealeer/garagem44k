// Canonical vehicle taxonomy. IDs, availability, prices and old event keys are immutable.
const norm=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
export const CAR_SEGMENTS=["Hatch","Sedã","SUV","Picape","Perua","Cupê","Fastback","Conversível","Roadster","Minivan","Van","Jipe / Off-road"];
export const MOTO_SEGMENTS=["Street / Naked","Esportiva","Touring","Trail / Big Trail","Custom / Cruiser","Scooter / Motoneta","Off-road","Retrô","Triciclos"];
export const BODY_SEGMENTS=Object.freeze([...CAR_SEGMENTS,...MOTO_SEGMENTS]);
export const CHANNELS804=Object.freeze(["Mercado","Fragmentos","CarPass","VIP","Exclusivo de eventos","Leilão","Supercoleção","Coleção","Em breve"]);
const aliases=new Map(Object.entries({"hatchback":"Hatch","sedan":"Sedã","seda":"Sedã","coupe":"Cupê","cupe":"Cupê","suv / crossover":"SUV","crossover":"SUV","conversivel / cabriolet / targa":"Conversível","cabriolet":"Conversível","targa":"Conversível","van / furgao":"Van","furgao":"Van","motocicleta esportiva":"Esportiva","motocicleta naked":"Street / Naked","moto esportiva":"Esportiva","naked":"Street / Naked","prototipo de corrida":"Cupê","formula 1":"Roadster"}));
for(const label of BODY_SEGMENTS)aliases.set(norm(label),label);
export const canonicalSegment=v=>aliases.get(norm(v))||"";
const channels=new Map(CHANNELS804.map(v=>[norm(v),v]));channels.set("eventos","Exclusivo de eventos");
export const canonicalCategory=v=>channels.get(norm(v))||"Mercado";
const themeAliases={"luxo":"De Luxo","personalizados":"Modificados","preparados":"Modificados","classico":"Clássicos","hypercar":"Hipercarros","supercarros":"Superesportivos"};
const notThemes=new Set([...CHANNELS804.map(norm),...BODY_SEGMENTS.map(norm),...aliases.keys(),"sedas e hatches","suvs e picapes","motos","carros","street 44k"]);
for(const label of ["Coleção","Motocicletas","Veículos","Veículos de coleção","Outros","Sem coleção"])notThemes.add(norm(label));
const unique=vs=>[...new Set(vs.filter(Boolean))];
export function canonicalTheme(v){
 const raw=String(v||"").trim().slice(0,100),key=norm(raw);
 if(!raw||notThemes.has(key))return "";
 // Legacy hybrid labels described body/access, not an album. Retain only
 // the genuinely thematic part; never invent a collection for every car.
 if(/\b(sedas?|sedans?|hatchs?|hatches|hatchbacks?|suvs?|picapes?|cupes?|coupes?|fastbacks?|peruas?|vans?|conversiveis|roadsters?|motos?|motocicletas?)\b/.test(key)){
  if(/esportiv/.test(key))return "Esportivos";
  if(/eletric/.test(key))return "Elétricos";
  if(/hibrid/.test(key))return "Híbridos";
  return "";
 }
 if(/^(mercado|carpass|vip|fragmentos|leilao|eventos?|exclusivo de eventos)(?:[ :/·-]|$)/.test(key))return "";
 return themeAliases[key]||raw;
}
const legacyBodyById={
 v45:"Sedã",v60:"Fastback",v61:"Fastback",v143:"Cupê",v154:"Cupê",v155:"Roadster",v156:"Perua",v162:"SUV",v163:"Cupê",v164:"Cupê",v165:"Cupê",
 v22:"Jipe / Off-road",v99:"Jipe / Off-road",v137:"Minivan","launch755-049":"Minivan","launch755-052":"Roadster","launch755-056":"Jipe / Off-road","launch755-072":"Roadster","launch755-074":"Roadster","launch755-075":"Roadster",
 "emp-custom-1":"Cupê","emp-custom-2":"Cupê","emp-custom-3":"Cupê","emp-custom-4":"Cupê","emp-custom-5":"Sedã","emp-custom-6":"Sedã","emp-custom-7":"Hatch","emp-custom-8":"Hatch","emp-custom-extra-1":"Cupê",
 "emp-ev1-12":"Hatch","emp-ev2-2":"Fastback","emp-ev2-4":"Jipe / Off-road","emp-ev2-8":"Fastback","emp-ev2-9":"Fastback","street751-golf":"Hatch","street751-is300":"Sedã","street751-evo8":"Sedã","street751-viper":"Roadster"
};
export function bodySegment(c={}){
 // Explicit canonical administrative decisions take priority; legacy model fixes
 // are used only for old data. Open-wheel race cars use the closest allowed
 // segment and preserve exact bodyDetail; racing discipline is a collection.
 if(c.taxonomy804===1&&BODY_SEGMENTS.includes(c.segment))return c.segment;
 const n=norm(c.model);
 if(legacyBodyById[c.id])return legacyBodyById[c.id];
 if(/\bfastback\b|\bnivus\b/.test(n))return "Fastback";
 if(/^street751-/.test(c.id||""))return /golf/.test(n)?"Hatch":/is 300|lancer/.test(n)?"Sedã":/viper/.test(n)?"Roadster":"Cupê";
 const body=canonicalSegment(c.segment)||canonicalSegment(c.specs?.body||c.baseSpecs?.body);
 if(body)return body;
 if(/ninja|panigale|fireblade|rsv4|1000 rr|1000rr|m 1000 rr/.test(n))return "Esportiva";
 if(/streetfighter|brutale/.test(n))return "Street / Naked";
 if(/m3 competition|sedan|seda|corolla (xei|altis)|civic|fusion|voyage|siena|prisma|jetta|320i|c 200|s 500|fluence|city sedan|virtus|santana|logan|lancer|impreza/.test(n))return "Sedã";
 if(/hilux|ranger|strada|saveiro|montana|toro|triton|s10|amarok|ram 1500/.test(n))return "Picape";
 if(/hr-v|cr-v|compass|tiguan|xc60|xc90|q[3578] |x[13567] |defender|range rover|cayenne|urus|purosangue|bentayga|cullinan|dbx|creta|t-cross|tracker|kicks|territory|corolla cross|renegade|duster|fortuner|bronco|haval|2008/.test(n))return "SUV";
 if(/uno|onix(?! plus)|hb20(?!s)|argo|sandero|polo|golf|focus|a3 sportback|fusca|ka se|\bka\b|palio|celta|corsa hatch|fiesta|mobi|fox|gol|kwid|fit|208|206|clio|dolphin|seagull|mini cooper/.test(n))return "Hatch";
 if(/roadster|boxster|spyder|spider|speedster/.test(n))return "Roadster";
 if(/cabrio|conversivel/.test(n))return "Conversível";
 if(/touring|avant|wagon|shooting brake/.test(n))return "Perua";
 return "Cupê";
}
export function collectionsFor(c={},unit){
 const values=unique((Array.isArray(c.collections)?c.collections:[c.collection,...(c.categories||[])]).map(canonicalTheme));
 // A restoration is an attribute of an EXEMPLAR, never every copy of a model.
 if(unit){
  const origin=String(unit.dossier72?.origin||unit.origin765||"");
  if(unit.salvage||unit.dossier72?.restorations>0||/restaura[cç][aã]o/i.test(origin))values.push("Restaurados");
  if(/galpão|galpao|lote fechado/i.test(origin))values.push("Achados de galpão");
  if(/leilão|leilao|auction/i.test(origin))values.push("Origem Leilão");
  if(/preservação original/i.test(origin))values.push("Preservados");
  if(unit.workshopStage761>0||unit.tuning?.length)values.push("Modificados");
 }
 return unique(values);
}
export function matchCollection(c,v,unit){
 if(!v)return true;
 const theme=canonicalTheme(v);return !!theme&&collectionsFor(c,unit).includes(theme);
}
// Existing event definitions may reference historic group IDs; only events use this compatibility path.
export const matchLegacyCollection806=(c,v,unit)=>matchCollection(c,v,unit)||!!v&&c?.legacyCollection===v;
export function matchSegment(c,v){
 if(!v)return true;
 if(v==="Esportivo"||v==="Esportivos")return collectionsFor(c).some(x=>["Esportivos","Superesportivos","Hipercarros","Competição","Pista","Le Mans","Fórmula 1"].includes(x))||Number(c?.power)>=300;
 return bodySegment(c)===canonicalSegment(v)||(!canonicalSegment(v)&&c?.legacySegment===v);
}
export const categoryMatches=(c,v)=>!v||c?.category===v||c?.marketClass===v||c?.legacyCategory===v;
export function normalizeTaxonomy(c,{previous}={}){
 const rawCategory=c.category,rawSegment=c.segment,rawCollection=c.collection;
 
 const category=canonicalCategory(rawCategory);
 const marketClass=c.marketClass||(category==="Mercado"&&rawCategory!=="Mercado"?rawCategory:undefined);
 const segment=bodySegment(c);
 const legacyCategory=c.legacyCategory||previous?.legacyCategory||((category!==rawCategory)?rawCategory:undefined);
 const legacySegment=c.legacySegment||previous?.legacySegment||((segment!==rawSegment)?rawSegment:undefined);
 const legacyCollection=c.legacyCollection||previous?.legacyCollection||(rawCollection&&rawCollection!==canonicalTheme(rawCollection)?rawCollection:undefined);
 let themes=unique([...(c.collections||[]),rawCollection,...(c.categories||[]),(!canonicalSegment(rawSegment)?rawSegment:null)].map(canonicalTheme));
 const add=(...items)=>{themes=unique([...themes,...items]);};
 const name=norm(c.model),spec=norm(c.baseSpecs?.body||c.specs?.body),fuel=norm(c.fuel),base=Number(c.basePrice??c.price)||0;
 if(fuel.includes("eletric"))add("Elétricos");
 if(fuel.includes("hibrid"))add("Híbridos");
 if(c.year<=2000)add("Clássicos");
 if(c.custom||/stage|restomod|widebody|projeto pista|preparacao| drift|44k heritage/.test(name))add("Modificados");
 if(/lmh|lmdh|prototipo de corrida/.test(spec+" "+norm(rawSegment))||c.lemans743||/^lemans743-/.test(c.id||""))add("Pista","Competição","Le Mans");
 if(/^formula751-/.test(c.id||"")||rawSegment==="Fórmula 1")add("Pista","Competição","Fórmula 1");
 if(/challenge|gt3\.r|c8\.r|zonda r|zonda revolucion|ccgt|racing|wrc|projeto pista|488 pista/.test(name))add("Pista");
 if(themes.includes("Hipercarros")||base>=5000000&&segment==="Cupê"&&!themes.includes("Clássicos"))add("Superesportivos");
 if(/abarth|type r|\bgti\b|nismo|\bgt3\b/.test(name)||Number(c.power)>=400&&/competition|amg|\brs[ 0-9q]|performance|sport/.test(name))add("Esportivos");
 if(base>=450000||themes.includes("De Luxo"))add("De Luxo");
 if(/BMW|Mercedes|Ferrari|Porsche|Lamborghini|Bugatti|Koenigsegg|Rolls|Bentley|McLaren|Aston|Volvo|Rivian|Polestar|Alpine|Cupra|Denza/i.test(c.brand||""))add("Importados");
 const primary=themes.includes(canonicalTheme(rawCollection))?canonicalTheme(rawCollection):themes[0]||"";
 const bodyDetail=c.bodyDetail||(rawSegment==="Fórmula 1"?"Monoposto de competição":rawSegment==="Protótipo de corrida"?"Protótipo de competição":undefined);
 const next={...c,category,segment,collections:themes,collection:primary,taxonomy804:1,...(marketClass?{marketClass}:{}),...(legacyCategory?{legacyCategory}:{}),...(legacySegment?{legacySegment}:{}),...(legacyCollection?{legacyCollection}:{}),...(bodyDetail?{bodyDetail}:{})};
 if(next.futureCategory)next.futureCategory=canonicalCategory(next.futureCategory);
 delete next.categories;
 return next;
}
export function collectionOptions(cars,units=[]){return unique([...cars.flatMap(c=>collectionsFor(c)),...units.flatMap(u=>collectionsFor(cars.find(c=>c.id===u.modelId),u))]).sort((a,b)=>a.localeCompare(b,"pt-BR"));}
export function categoryOptions(cars){return unique(cars.map(c=>c.category)).filter(v=>CHANNELS804.includes(v)).sort((a,b)=>a.localeCompare(b,"pt-BR"));}
