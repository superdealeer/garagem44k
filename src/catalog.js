import {applyPassRotation753} from "./carpass753.js";
import {collab751Cars} from "./collab751.js";
import {lemans743Cars,LEMANS_IDS} from "./lemans743.js";
import {addArt74} from "./art74.js";
import {addColors73} from "./color73.js";
import {setBalance73} from "./balance73.js";
import {RELEASE_73} from "./release73.js";
import {setMarketControl} from "./market-control.js";
import {patch64Cars} from "./patch64-catalog.js";
import {patch61Cars} from "./patch61-catalog.js";
import {eventOnly} from "./admin-events.js";
import {empireCars} from "./imperio-catalog.js";
import {variantLocked} from "./variants.js";
import {applyStudioConfig} from "./studio.js";
import { materializeMedia } from "./visual-assets.js";
import { launchPriceAt,resetLaunchPlanCache } from "./launches.js";
/* Catálogo de dados: preços e fichas são parâmetros de jogo ilustrativos, não cotações.
   Cada veículo usa um render conceitual de showroom; referências da Wikimedia permanecem no catálogo. */
import { media } from "./media.js";
import { expansionMedia } from "./expansion-media.js";
import { expansion } from "./expansion.js";
import { seasonRows, marketPrice, SEASON_RELEASE } from "./season.js";
import { marchCars, MARCH_RELEASE } from "./march.js";
import { renderAtlas } from "./render-atlas.js";
const rows = [
  // Marca, modelo, ano, valor BRL, categoria, potência cv, combustível, mídia
  ["Fiat", "Uno Way", 2016, 35000, "Populares", 75, "Flex", "Fiat_Uno"],
  [
    "Chevrolet",
    "Onix LT",
    2021,
    66000,
    "Populares",
    116,
    "Flex",
    "Chevrolet_Onix",
  ],
  [
    "Hyundai",
    "HB20 Comfort",
    2022,
    72000,
    "Populares",
    120,
    "Flex",
    "Hyundai_HB20",
  ],
  ["Fiat", "Argo Drive", 2021, 62000, "Populares", 77, "Flex", "Fiat_Argo"],
  [
    "Renault",
    "Sandero Stepway",
    2019,
    55000,
    "Populares",
    118,
    "Flex",
    "Renault_Sandero",
  ],
  [
    "Volkswagen",
    "Polo TSI",
    2023,
    93000,
    "Populares",
    116,
    "Flex",
    "Volkswagen_Polo",
  ],
  [
    "Ford",
    "Focus Titanium",
    2018,
    68000,
    "Sedãs e hatches",
    178,
    "Flex",
    "Ford_Focus",
  ],
  [
    "Volkswagen",
    "Golf Highline",
    2017,
    97000,
    "Sedãs e hatches",
    150,
    "Gasolina",
    "Volkswagen_Golf",
  ],
  [
    "Toyota",
    "Corolla XEi",
    2022,
    133000,
    "Sedãs e hatches",
    177,
    "Flex",
    "Toyota_Corolla",
  ],
  [
    "Honda",
    "Civic Touring",
    2021,
    139000,
    "Sedãs e hatches",
    173,
    "Gasolina",
    "Honda_Civic",
  ],
  [
    "Audi",
    "A3 Sportback",
    2016,
    86000,
    "Sedãs e hatches",
    150,
    "Gasolina",
    "Audi_A3",
  ],
  [
    "BMW",
    "320i Sport",
    2014,
    89700,
    "Sedãs e hatches",
    184,
    "Gasolina",
    "BMW_3_Series_(F30)",
  ],
  [
    "Mercedes-Benz",
    "C 200",
    2019,
    174000,
    "Sedãs e hatches",
    183,
    "Gasolina",
    "Mercedes-Benz_C-Class_(W205)",
  ],
  [
    "Honda",
    "HR-V EXL",
    2023,
    145000,
    "SUVs e picapes",
    126,
    "Flex",
    "Honda_HR-V",
  ],
  [
    "Jeep",
    "Compass Limited",
    2023,
    165000,
    "SUVs e picapes",
    185,
    "Flex",
    "Jeep_Compass",
  ],
  [
    "Toyota",
    "Hilux SRX",
    2024,
    302000,
    "SUVs e picapes",
    204,
    "Diesel",
    "Toyota_Hilux",
  ],
  [
    "Ford",
    "Ranger Limited",
    2023,
    285000,
    "SUVs e picapes",
    250,
    "Diesel",
    "Ford_Ranger_(T6)",
  ],
  [
    "Volkswagen",
    "Tiguan R-Line",
    2020,
    168000,
    "SUVs e picapes",
    220,
    "Gasolina",
    "Volkswagen_Tiguan",
  ],
  ["Volvo", "XC60 T8", 2023, 338000, "Luxo", 462, "Híbrido", "Volvo_XC60"],
  ["Audi", "Q5 TFSI", 2023, 318000, "Luxo", 265, "Gasolina", "Audi_Q5"],
  ["BMW", "X3 xDrive30i", 2023, 360000, "Luxo", 252, "Gasolina", "BMW_X3"],
  [
    "Land Rover",
    "Defender 110",
    2024,
    690000,
    "Luxo",
    400,
    "Gasolina",
    "Land_Rover_Defender_(L663)",
  ],
  [
    "Bentley",
    "Continental GT",
    2022,
    2550000,
    "Luxo",
    550,
    "Gasolina",
    "Bentley_Continental_GT",
  ],
  [
    "Porsche",
    "911 Carrera S",
    2023,
    920000,
    "Esportivos",
    450,
    "Gasolina",
    "Porsche_911_(992)",
  ],
  [
    "Ford",
    "Mustang GT",
    2023,
    475000,
    "Esportivos",
    466,
    "Gasolina",
    "Ford_Mustang_(sixth_generation)",
  ],
  [
    "Nissan",
    "GT-R Premium",
    2020,
    850000,
    "Esportivos",
    565,
    "Gasolina",
    "Nissan_GT-R",
  ],
  [
    "Chevrolet",
    "Corvette Stingray",
    2023,
    780000,
    "Esportivos",
    495,
    "Gasolina",
    "Chevrolet_Corvette_(C8)",
  ],
  [
    "Aston Martin",
    "DB11 V8",
    2020,
    1300000,
    "Esportivos",
    503,
    "Gasolina",
    "Aston_Martin_DB11",
  ],
  [
    "Porsche",
    "Panamera 4 E-Hybrid",
    2023,
    690000,
    "CarPass",
    462,
    "Híbrido",
    "Porsche_Panamera",
  ],
  [
    "Ferrari",
    "488 GTB",
    2019,
    2780000,
    "CarPass",
    670,
    "Gasolina",
    "Ferrari_488",
  ],
  [
    "Lamborghini",
    "Huracán EVO",
    2021,
    3500000,
    "CarPass",
    640,
    "Gasolina",
    "Lamborghini_Huracán",
  ],
  [
    "McLaren",
    "720S",
    2020,
    3450000,
    "CarPass",
    720,
    "Gasolina",
    "McLaren_720S",
  ],
  [
    "Rolls-Royce",
    "Phantom VIII",
    2023,
    5500000,
    "CarPass",
    571,
    "Gasolina",
    "Rolls-Royce_Phantom_VIII",
  ],
  [
    "Bugatti",
    "Chiron",
    2020,
    23000000,
    "Fragmentos",
    1500,
    "Gasolina",
    "Bugatti_Chiron",
  ],
  [
    "Koenigsegg",
    "Jesko",
    2023,
    28000000,
    "Fragmentos",
    1600,
    "Gasolina",
    "Koenigsegg_Jesko",
  ],
  [
    "Pagani",
    "Huayra",
    2017,
    19500000,
    "Fragmentos",
    730,
    "Gasolina",
    "Pagani_Huayra",
  ],
  [
    "Nissan",
    "Skyline GT-R R34 • Projeto pista",
    2001,
    350000,
    "Leilão",
    600,
    "Gasolina",
    "Nissan_Skyline_GT-R",
  ],
  [
    "Toyota",
    "Supra GR • Preparação especial",
    2021,
    410000,
    "Leilão",
    550,
    "Gasolina",
    "Toyota_Supra_(A90)",
  ],
  [
    "Mazda",
    "RX-7 FD • Edição drift",
    1998,
    250000,
    "Leilão",
    420,
    "Gasolina",
    "Mazda_RX-7",
  ],
  [
    "Subaru",
    "Impreza WRX STI • Stage 3",
    2005,
    170000,
    "Leilão",
    400,
    "Gasolina",
    "Subaru_Impreza_WRX_STI",
  ],
  [
    "Dodge",
    "Challenger • Restomod",
    2020,
    420000,
    "Leilão",
    717,
    "Gasolina",
    "Dodge_Challenger_(third_generation)",
  ],
  [
    "Porsche",
    "356 Speedster",
    1957,
    1600000,
    "Coleção",
    60,
    "Gasolina",
    "Porsche_356",
  ],
  [
    "Lamborghini",
    "Miura P400",
    1968,
    9500000,
    "Coleção",
    350,
    "Gasolina",
    "Lamborghini_Miura",
  ],
  [
    "Mercedes-Benz",
    "300 SL Gullwing",
    1955,
    10500000,
    "Coleção",
    215,
    "Gasolina",
    "Mercedes-Benz_300_SL",
  ],
  [
    "BMW",
    "M3 Competition",
    2024,
    650000,
    "Em breve",
    510,
    "Gasolina",
    "BMW_M3",
  ],
  ["Ford", "GT", 2021, 4200000, "Em breve", 647, "Gasolina", "Ford_GT"],
];
const oldCount = rows.length;
rows.push(...expansion);
export const cars = rows.map((r, i) => ({
  id: "v" + (i + 1),
  brand: r[0],
  model: r[1],
  year: r[2],
  price: r[3],
  category: r[4],
  power: r[5],
  fuel: r[6],
  media: { ...(media[r[7]] || expansionMedia[r[7]] || {}), render: renderAtlas[i < oldCount ? "legacy:v"+(i+1) : r[8] != null ? "tune"+r[8] : r[7]], illustrative: true, wiki: "https://en.wikipedia.org/wiki/"+encodeURIComponent(r[7]) },
  custom: r[8] != null,
  fragments: r[4] === "Fragmentos" ? (i < oldCount ? 3 + i - 33 : 8 + (r[8] || 0)) : 0,
  transmission: i < 6 ? "Manual / automática" : "Automática / esportiva",
  seats: /Panamera|Urus|Purosangue|Cayenne|DBX|Bentayga|Flying Spur|Cullinan|Ghost|Phantom|G 63|Maybach|XM|M5|Q8|Range Rover|Taycan|e-tron GT/.test(r[1]) ? 5 : ["Esportivos", "CarPass", "Fragmentos", "Leilão", "Coleção", "VIP", "Supercoleção"].includes(
    r[4],
  )
    ? 2
    : 5,
}));
// Acrescenta sem renumerar os 142 modelos existentes.
for (const [i,r] of seasonRows.entries()) cars.push({id:"v"+(143+i),brand:r[0],model:r[1],year:r[2],price:r[3],category:r[4],power:r[5],fuel:r[6],season:2,releaseAt:SEASON_RELEASE,fragments:r[4]==="Fragmentos"?30+i:0,transmission:"Automática",seats:i===0?2:4,media:{render:{file:"assets/season-2027.webp",index:i,rows:4,cols:4},illustrative:true}});
// A edição Revuelto SV mantém o ID original; os sete novos modelos são acrescentados.
for(const [i,entry] of marchCars.entries()){
 const car={...entry,season:3,releaseAt:MARCH_RELEASE,transmission:entry.specs.gearbox||"Automática",fragments:0,baseSpecs:entry.specs,media:{render:{file:"assets/march-2027.webp",index:i,rows:2,cols:4},illustrative:true}};
 const idx=cars.findIndex(c=>c.id===entry.id);if(idx===-1)cars.push(car);else cars[idx]=car;
}
cars.push(...empireCars,...patch61Cars,...patch64Cars,...lemans743Cars,...collab751Cars);
const dakar=cars.find(c=>c.id==="emp-custom-3");if(dakar){dakar.category="Exclusivo de eventos";dakar.collection="Exclusivo de eventos";}
// Os dois modelos anteriormente sem data também ganham um lançamento automático.
for(const c of cars.filter(c=>c.category==="Em breve")){c.releaseAt=SEASON_RELEASE;c.futureCategory=c.brand==="Ford"?"CarPass":"Esportivos";}
for(const c of cars){const launch=RELEASE_73[c.id];if(!launch)continue;c.season73=true;c.releaseAt=launch.at;c.announceAt=launch.at-15*86400000;if(launch.event){c.category="Exclusivo de eventos";c.collection="Exclusivo de eventos";delete c.futureCategory;}}
for(const c of cars.filter(c=>LEMANS_IDS.includes(c.id))){c.collection="Le Mans";c.categories=[...new Set(["Le Mans",...(c.categories||[])])];c.lemans743=true;}
addColors73(cars);
for(const c of cars) { if(/fusca/i.test(c.model))c.transmission="Manual";c.basePrice=c.price; c.baseMedia={...c.media}; c.original={price:c.price,power:c.power,fuel:c.fuel,year:c.year,transmission:c.transmission,seats:c.seats,category:c.category,brand:c.brand,model:c.model,releaseAt:c.releaseAt||0,announceAt:c.announceAt||0,customRelease:!!c.customRelease,marketSchedule:{mode:"always"},launchPrice:null,normalPrice:c.basePrice,color:c.color||"",variantOf:c.variantOf||null,variantVisibility:c.variantVisibility||"visible",variantListed:!!c.variantListed,levelRequired:c.levelRequired||null,fragments:c.fragments,segment:c.segment||c.category,collection:c.collection||c.category,categories:[...(c.categories||[])]}; }
export let catalogRevision751=0;
let lastCatalogKey="";const catalogFingerprints=new WeakMap();
export function applyCatalog(now=Date.now(),overrides={},immutable=false) {
  let lastOverridesText=immutable?catalogFingerprints.get(overrides):undefined;if(lastOverridesText===undefined){lastOverridesText=JSON.stringify(overrides);if(immutable)catalogFingerprints.set(overrides,lastOverridesText);}const cut=cars.filter(c=>c.releaseAt||c.passExitAt753).map(c=>(now<c.releaseAt?0:now<c.releaseAt+15*86400000?1:2)+":"+(c.passExitAt753&&now>=c.passExitAt753?1:0)).join("");const key=Math.floor(now/60000)+":"+lastOverridesText+":"+cut;if(key===lastCatalogKey)return;lastCatalogKey=key;catalogRevision751++;
  applyStudioConfig(overrides);setMarketControl(overrides.__marketControl);setBalance73(overrides.__balance73);
  // Stable IDs keep saves, listings, favorites and admin overrides valid.
  for(let i=cars.length-1;i>=0;i--)if(cars[i].color74||cars[i].dynamic&&!overrides[cars[i].id]?.definition)cars.splice(i,1);
  for(const [id,o] of Object.entries(overrides))if(id.startsWith("custom-")&&o.definition?.dynamic){
    const d=o.definition,entry={...d,id,baseMedia:{...d.media},original:{...d,customRelease:false,marketSchedule:d.marketSchedule||{mode:"always"},variantOf:d.variantOf||null,variantVisibility:d.variantVisibility||"visible",variantListed:!!d.variantListed}};
    const i=cars.findIndex(c=>c.id===id);if(i<0)cars.push(entry);else Object.assign(cars[i],entry);
  }
  addArt74(cars,overrides);
  for(const c of cars) {const o=overrides[c.id]||{};Object.assign(c,c.original);Object.assign(c,o.config||{});c.media=materializeMedia(c.baseMedia,c.art74&&!o.media74?{}:o.media||{});if(c.artColor74&&!o.media74)c.color=c.artColor74;if(c.futureCategory&&!o.config?.category&&now>=c.releaseAt)c.category=c.futureCategory;c.specs={...(c.baseSpecs||{}),...(o.specs||{})};c.variant={name:"Configuração alternativa",price:Math.round(c.basePrice*1.08),level:Math.max(2,Math.min(50,Math.ceil(Math.log2(Math.max(1,c.basePrice/85000))*2.3)+2)),...(o.variant||{}),specs:{...c.specs,...(o.variant?.specs||{})},illustrative:true}; for(const k of ["power","fuel","year","transmission","seats"])if(o[k]!=null)c[k]=o[k];c.editableBasePrice=typeof o.price==="number"?o.price:c.basePrice;c.price=c.releaseAt>0&&c.launchPrice?launchPriceAt(c,now,c.editableBasePrice,marketPrice):marketPrice(c,now,c.editableBasePrice);}
  const roots=new Map(cars.map(c=>[c.id,c]));for(const c of cars.filter(c=>c.color74)){const p=roots.get(c.variantOf);if(!p)continue;const o=overrides[c.id]||{};for(const k of ["power","fuel","year","transmission","seats","category","releaseAt","customRelease","launchPrice","levelRequired","vipRequired","fragments","eventOnly","basePrice","segment","collection","categories","marketSchedule"])if(o[k]==null&&o.config?.[k]==null)c[k]=p[k];c.specs={...p.specs,...o.specs};}for(const c of cars.filter(c=>c.color73)){const p=roots.get(c.variantOf);if(p&&!overrides[c.id]?.price){c.editableBasePrice=p.editableBasePrice;c.price=p.price;}if(p&&!overrides[c.id]?.config?.category)c.category=p.category;}
  applyPassRotation753(cars,now);
  for(const c of cars.filter(c=>c.formerPass753))c.price=c.releaseAt>0&&c.launchPrice?launchPriceAt(c,now,c.editableBasePrice,marketPrice):marketPrice(c,now,c.editableBasePrice);
  const divo=cars.find(c=>c.id==="v143"); divo.price=Math.max(divo.price,Math.max(...cars.filter(c=>c!==divo).map(c=>c.price))+1000000);
  for(const c of collectibles)c.media=materializeMedia(c.baseMedia,overrides[c.id]?.media||{});
  items.splice(0,items.length,...cars,...collectibles);itemIndex.clear();for(const item of items)itemIndex.set(item.id,item);
  const variantsByParent=new Map();for(const c of cars)if(c.variantOf){const ids=variantsByParent.get(c.variantOf)||[];ids.push(c.id);variantsByParent.set(c.variantOf,ids);}for(const c of cars){c.variantIds=variantsByParent.get(c.id)||[];c.variantId=c.variantIds[0]||null;}
  regularCars.splice(0,regularCars.length,...cars.filter(c=>!eventOnly(c)&&!variantLocked(c)&&!["CarPass","Fragmentos","Leilão","Coleção","Em breve","VIP","Supercoleção"].includes(c.category)&&(!c.releaseAt||now>=c.releaseAt)));resetLaunchPlanCache(cars);
}
const collectiblesData = [
  [
    "Relógios",
    "Rolex Submariner Date",
    96000,
    "Rolex_Submariner",
    "https://www.rolex.com/pt-br/watches/submariner/all-models",
  ],
  [
    "Aeronaves",
    "Cessna 172 Skyhawk",
    990000,
    "Cessna_172",
    "https://aviationstore101.com.br/modelo/172/",
  ],
  [
    "Iates",
    "Azimut • Yacht de luxo",
    6800000,
    "Azimut_Yachts",
    "https://acbroker.com.br/embarcacoes/azimut-60-hardtop-2013/",
  ],
  [
    "Imóveis",
    "Residência de luxo",
    4500000,
    "Luxury_real_estate",
    "https://www.vivareal.com.br/venda/rj/rio-de-janeiro/zona-oeste/itanhanga/rua-mario-porto/casa_residencial/",
  ],
  [
    "Colecionáveis",
    "Caneta Montblanc",
    5500,
    "Montblanc_(company)",
    "https://www.montblanc.com.br/meisterstuck",
  ],
  [
    "Colecionáveis",
    "Piano Steinway & Sons",
    195000,
    "Steinway_%26_Sons",
    "https://www.ipanemapianos.com/pianos/piano-de-cauda-steinway",
  ],
];
export const collectibles = collectiblesData.map((r, i) => ({
  id: "c" + (i + 1),
  category: r[0],
  brand: r[0],
  model: r[1],
  price: r[2],
  media: media[r[3]] || {},
  reference: r[4],
}));
const artOrder=[0,7,8,9,13,2];
collectibles.forEach((c,i)=>{c.media={...c.media,render:i<4?{file:"assets/collection-premium.webp",index:[2,0,3,1][i],rows:2,cols:2}:{file:"assets/collection-3d.webp",index:artOrder[i],rows:4,cols:4},illustrative:true};});
const extraCollection=[["Relógios","Relógio de alta relojoaria",180000,1],["Colecionáveis","Violino de concerto",110000,3],["Colecionáveis","Colar de diamantes",450000,4],["Colecionáveis","Barra de ouro",280000,5],["Colecionáveis","Obra de arte contemporânea",285000,6],["Colecionáveis","Globo histórico",23000,9],["Colecionáveis","Capacete de automobilismo",48000,10],["Colecionáveis","Jaqueta de corrida",12000,11],["Colecionáveis","Pasta executiva",19000,12],["Colecionáveis","Troféu de automobilismo",160000,14],["Colecionáveis","Escultura equestre",95000,15]];
for(const [i,r] of extraCollection.entries())collectibles.push({id:"c"+(7+i),category:r[0],brand:r[0],model:r[1],price:r[2],media:{render:{file:"assets/collection-3d.webp",index:r[3],rows:4,cols:4},illustrative:true}});
for(const [id,index] of [["c1",0],["c3",2],["c4",3],["c6",4]]){const c=collectibles.find(x=>x.id===id);c.media={...c.media,render:{file:"assets/collection-final-2026.webp",index,rows:2,cols:3},illustrative:true};}
for(const [index,id] of ["c5","c7","c8","c9","c10","c11","c12","c13","c14","c15","c16","c17"].entries()){const c=collectibles.find(x=>x.id===id);c.media={...c.media,render:{file:"assets/collection-final-2026-b.webp",index,rows:3,cols:4},illustrative:true};}
for(const c of collectibles)c.baseMedia={...c.media};
export const items = [...cars, ...collectibles];
const itemIndex=new Map(items.map(c=>[c.id,c]));
export const getItem = (id) => itemIndex.get(id);
export const regularCars = cars.filter(
  (x) =>
    !eventOnly(x)&&(!x.releaseAt||Date.now()>=x.releaseAt)&&!["CarPass", "Fragmentos", "Leilão", "Coleção", "Em breve", "VIP", "Supercoleção"].includes(
      x.futureCategory||x.category,
    ),
);
export const divisions = [
  { name: "Bronze", min: 0 },
  { name: "Prata", min: 500 },
  { name: "Ouro", min: 1500 },
  { name: "Platina", min: 3500 },
  { name: "Diamante", min: 7500 },
  { name: "Elite 44K", min: 15000 },
  { name: "Mundial", min: 30000 },
];
export const getDivision = (score) =>
  [...divisions].reverse().find((d) => score >= d.min) || divisions[0];
export const npcNames = [
  "Helena Prado",
  "Lucas Moreno",
  "Sofia Reis",
  "Rafael Torres",
  "Alice Monteiro",
  "Miguel Azevedo",
  "Isabela Rocha",
  "Bruno Farias",
  "Nina Andrade",
  "Caio Carvalho",
  "Marina Duarte",
  "Pedro Vidal",
  "Júlia Nunes",
  "Diego Ramos",
  "Lara Marques",
  "Thiago Becker",
  "Cecília Martins",
  "Matheus Costa",
  "Valentina Lopes",
  "Arthur Melo",
];
// Nomes estáveis para as sete ligas, 15 rivais distintos por divisão.
const firstNames=["Helena","Lucas","Sofia","Rafael","Alice","Miguel","Isabela","Bruno","Nina","Caio","Marina","Pedro","Júlia","Diego","Lara"];
const surnames=["Santana","Borges","Klein","Castro","Almeida","Ferraz","Mendes"];
export const leagueNames=divisions.flatMap((d,l)=>firstNames.map((n,i)=>({name:n+" "+surnames[l],league:l,id:"rival-"+l+"-"+i})));
export const staffCatalog = [
 {id:"financeSeller750",name:"Consultor de vendas financiadas",desc:"Fecha vendas respeitando suas margens e configurações de crédito; mantém contratos na carteira de recebíveis.",wage:1400,fee:25000},
 {id:"buyer74",name:"Especialista em aquisições",desc:"Busca os modelos da sua lista de compras, respeitando o teto de preço e os canais escolhidos.",wage:1200,fee:22000},
  {id:"painter",name:"Especialista em pintura",desc:"Melhora limpeza e conservação da frota.",wage:900,fee:16000},
  {id:"seniorSeller",name:"Consultor sênior",desc:"Amplia o volume e a margem das vendas automáticas.",wage:1600,fee:30000},
  {id:"manager",name:"Gerente operacional",desc:"Paga contas disponíveis e coordena a equipe.",wage:1800,fee:35000},
  {id:"director",name:"Diretor financeiro",desc:"Gerencia a operação e automatiza o pagamento de contas.",wage:2900,fee:60000},
  {id:"analyst",name:"Analista de mercado",desc:"Melhora a chance de venda em 2 p.p.",wage:950,fee:8500},
  {id:"detailer",name:"Preparador de veículos",desc:"Reduz custos de manutenção em 10%.",wage:700,fee:6000},
  {id:"advisor",name:"Consultor de crédito",desc:"Reduz inadimplência em 2 p.p.",wage:950,fee:9500},
  {
    id: "seller",
    name: "Consultor de vendas",
    desc: "Mais propostas e vendas automáticas ocasionais.",
    fee: 18000,
    wage: 850,
  },
  {
    id: "mechanic",
    name: "Preparador automotivo",
    desc: "Reduz custo de manutenção e melhora veículos.",
    fee: 12000,
    wage: 550,
  },
  {
    id: "legal",
    name: "Analista financeiro",
    desc: "Reduz contas e protege a margem de negociação.",
    fee: 10000,
    wage: 650,
  },
];
export const packs = [
  {id:"collector",name:"Super Colecionador",price:149.90,collector:true},
  {id:"dual",name:"44K Duplo · CarPass + Passe VIP",price:34.90,pass:true,vip:true,fragments:2,megaphones:5},
  {id:"ipva",name:"10 bônus IPVA",pistonCost:1800,ipvaTokens:10},
  {id:"super-sale",name:"5 Super Vendas",pistonCost:3000,superTokens:5},
  {id:"megaphone",name:"20 megafones",pistonCost:900,megaphones:20},
  { id: "pistons4", name: "1 milhão de pistões", price: 99.9, pistons: 1000000 },
  { id: "pistons5", name: "10 milhões de pistões", price: 399.9, pistons: 10000000 },
  { id: "pistons6", name: "100 milhões de pistões", price: 999.9, pistons: 100000000 },

  { id: "fragment20", name: "20 fragmentos", pistonCost: 10000, fragments: 20 },
  { id: "fragment100", name: "100 fragmentos", pistonCost: 50000, fragments: 100 },
  { id: "fragment500", name: "500 fragmentos", pistonCost: 250000, fragments: 500 },

  { id: "vip", name: "Passe VIP", price: 14.90, vip: true },


  {
    id: "club",
    name: "Super Concessionária",
    price: 24.90,
    club: true,
  },
  {
    id: "pass",
    name: "CarPass",
    price: 19.90,
    pass: true,
  },
];

// IDs antigos permanecem reconhecidos apenas para a entrega administrativa
// de pedidos anteriores. Não entram na loja, nem em compra com pistões.
const retiredPacks=[
 {id:"pistons1",name:"30.000 pistões (pedido anterior)",price:12.9,pistons:30000},
 {id:"pistons2",name:"75.000 pistões (pedido anterior)",price:24.9,pistons:75000},
 {id:"pistons3",name:"250.000 pistões (pedido anterior)",price:49.9,pistons:250000},
 {id:"fragment1",name:"1 fragmento (pedido anterior)",pistonCost:500,fragments:1},
 {id:"fragment3",name:"3 fragmentos (pedido anterior)",pistonCost:1500,fragments:3},
 {id:"fragment6",name:"6 fragmentos (pedido anterior)",pistonCost:3000,fragments:6},
];
export const deliveryPack=id=>packs.find(p=>p.id===id)||retiredPacks.find(p=>p.id===id);
export const packPrice=(p,s)=>p.price*(s.club&&["pistons4","pistons5"].includes(p.id)?.5:1);
export const packageActive=(p,s,now=Date.now())=>!!((p.pass&&!p.vip&&s.pass)||(p.club&&s.club)||(p.collector&&s.superCollector)||(p.vip&&s.vipUntil>now&&(!p.pass||s.pass)));
