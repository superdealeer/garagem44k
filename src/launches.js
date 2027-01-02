import {gameNow} from "./server-clock806.js";
import {normalizeTaxonomy,canonicalSegment,canonicalTheme} from "./vehicle-taxonomy804.js";
import {EVENT_CHANNEL,eventOnly} from "./admin-events.js";
import {variantConfig,variantLocked,colorConfig} from "./variants.js";
import {BUILTIN_SEGMENTS,segmentNames,chooseBackground} from "./studio.js";
import {imageReference,visualPatch} from "./visual-assets.js";
export {imageReference} from "./visual-assets.js";
/* Lançamentos criados pela administração. Todos os horários são instantes UTC;
   campos datetime-local são interpretados explicitamente no horário de Brasília. */
export const DAY_MS=86400000;
export const LAUNCH_TASKS=Object.freeze([
 {id:"sales-3",label:"Concluir 3 vendas",metric:"sales",goal:3,parts:2},
 {id:"purchases-5",label:"Realizar 5 compras",metric:"purchases",goal:5,parts:3},
 {id:"sales-15",label:"Concluir 15 vendas",metric:"sales",goal:15,parts:5},
]);
export const SEGMENTS=BUILTIN_SEGMENTS;
export const CHANNELS=["Mercado","VIP","CarPass","Fragmentos","Leilão","Supercoleção",EVENT_CHANNEL];
export const SPEC_FIELDS=[["engine","Motor"],["displacement","Cilindrada"],["cylinders","Cilindros"],["torque","Torque"],["gearbox","Câmbio"],["drive","Tração"],["weight","Peso"],["acceleration","0–100 km/h"],["speed","Velocidade máxima"],["body","Carroceria"],["trunk","Porta-malas"],["consumption","Consumo"],["battery","Bateria"],["range","Autonomia"],["production","Produção"],["dimensions","Dimensões"],["notes","Notas"]];
const str=(v,max=100)=>String(v??"").trim().slice(0,max);
const integer=(value,min,max,label)=>{const n=Number(value);if(value===""||value==null||!Number.isSafeInteger(n)||n<min||n>max)throw Error(label+" inválido.");return n;};
export function createDefinition(a,now,allowed=segmentNames()){
 const brand=str(a.brand),model=str(a.model),segment=str(a.segment),channel=str(a.channel);
 if(!brand||!model||!allowed.includes(segment)||!CHANNELS.includes(channel))throw Error("Preencha marca, modelo, categoria e coleção.");
 const releaseAt=a.release?Date.parse(String(a.release)+"-03:00"):now+30*DAY_MS;
 if(!Number.isFinite(releaseAt)||releaseAt<now-60000||releaseAt>now+3650*DAY_MS)throw Error("Data de lançamento inválida. Use horário de Brasília.");
 const launchPrice=integer(a.launchPrice,1,1e12,"Preço de lançamento"),normalPrice=integer(a.normalPrice,1,1e12,"Preço normal");
 const useLayer=a.layered==="on"||a.layered===true||(!a.image&&!!a.compactImage);
 const media={...visualPatch({...a,layered:useLayer,background:a.background||(useLayer?chooseBackground({segment,category:channel}).id:"")}),image:imageReference(a.image||a.compactImage),custom:true,illustrative:true};
 return normalizeTaxonomy({brand,model,color:colorConfig(a.color),year:integer(a.year,1886,2100,"Ano"),power:integer(a.power||0,0,10000,"Potência"),fuel:str(a.fuel)||"Não informado",transmission:str(a.gearbox)||"Não informado",seats:integer(a.seats||2,1,100,"Lugares"),category:channel,segment,collections:[...str(a.collection).split(","),...str(a.collections||a.categories,500).split(",")].map(x=>x.trim()).filter(Boolean).slice(0,20),collection:str(a.collection).split(",")[0]||"",...(canonicalSegment(segment)?{}:{legacySegment:segment,marketClass:segment}),fragments:channel==="Fragmentos"?integer(a.fragments||0,0,100000,"Fragmentos"):0,levelRequired:integer(a.levelRequired||1,1,100,"Nível"),dynamic:true,releaseAt,announceAt:Math.max(now,releaseAt-15*DAY_MS),createdAt:now,launchPrice,normalPrice,price:normalPrice,basePrice:normalPrice,media,baseSpecs:Object.fromEntries(SPEC_FIELDS.filter(([k])=>str(a[k])).map(([k])=>[k,str(a[k],180)]))});
}
export function createVehiclePair(a,now,primaryId,variantId,cars=[],allowed=segmentNames()){
 const first={...createDefinition(a,now,allowed),...variantConfig(a,cars,primaryId)};
 if(!a.addVariant)return {[primaryId]:{definition:first}};
 if(first.variantOf)throw Error("Cadastre novas variantes diretamente no modelo principal.");
 const v={...a};
 for(const [k,value] of Object.entries(a))if(k.startsWith("variant_")&&value!==""&&value!=null)v[k.slice(8)]=value;
 if(!a.variant_model?.trim()||!a.variant_image&&!a.variant_compactImage)throw Error("Informe o nome e a imagem próprios da variante.");
 if(a.variant_model.trim().toLowerCase()===first.model.toLowerCase()&&(!a.variant_color?.trim()||colorConfig(a.variant_color).toLowerCase()===first.color.toLowerCase()))throw Error("Para versões com o mesmo nome, informe uma cor diferente.");
 v.color=a.variant_color||"";
 // Não copie o render do modelo principal: a versão tem arte própria.
 v.image=a.variant_image||a.variant_compactImage;v.compactImage=a.variant_compactImage||"";
 v.layered=a.variant_layered==="on"||a.variant_layered===true;v.background=a.variant_background||a.background||"";
 const second=createDefinition(v,now,allowed);
 Object.assign(second,variantConfig({variantOf:primaryId,variantVisibility:a.variant_variantVisibility,variantListed:a.variant_variantListed},[...cars,{...first,id:primaryId}],variantId));
 first.variantId=variantId;
 return {[primaryId]:{definition:first},[variantId]:{definition:second}};
}
export const launchVisible=(c,now=gameNow())=>(c.dynamic&&!eventOnly(c)||c.season73&&!(c.variantOf&&c.color))&&!variantLocked(c)&&now>=c.announceAt;
export const launchActive=(c,now=gameNow())=>launchVisible(c,now)&&now<c.releaseAt;
export const launchPriceAt=(c,now,base,marketPrice)=>now<c.releaseAt+15*DAY_MS?c.launchPrice:marketPrice(c,now,base);
// Campaign settings are independent from catalogue availability and price.
const priceBase=c=>Math.max(1,Number(c.normalPrice||c.editableBasePrice||c.basePrice||c.price)||1);
const key=v=>String(v||"").trim().toLocaleLowerCase("pt-BR");
const obtainable=(c,at)=>c&&(!c.releaseAt||c.releaseAt<=at)&&c.marketSchedule?.mode!=="hidden"&&!variantLocked(c)&&!["VIP","CarPass","Fragmentos","Leilão","Supercoleção",EVENT_CHANNEL].includes(c.category);
export const campaignConfig=(s,c)=>s.launchCampaigns?.[c.id]||{};
export const campaignVisible=(s,c,now=gameNow())=>!c.lemans743&&!campaignConfig(s,c).advanced&&((launchVisible(c,now)||c.season73&&!eventOnly(c)&&!variantLocked(c)&&now>=c.announceAt))&&!campaignConfig(s,c).disabled&&now>=(campaignConfig(s,c).start||c.announceAt);
export const campaignActive=(s,c,now=gameNow())=>campaignVisible(s,c,now)&&now<Math.min(c.releaseAt,campaignConfig(s,c).end||c.releaseAt);
const brlFormat=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
const money=n=>brlFormat.format(n);
const taskDefs=[["buy","purchases",2],["sell","sales",2],["one-profit","bestProfit",3],["total-profit","totalProfit",3]];
export function launchPlan(c,cars=[],settings={},now=gameNow()){
 const root=cars.find(v=>v.id===c.variantOf),until=Math.min(c.releaseAt,settings.end||c.releaseAt)-1,at=Math.min(until,settings.start||c.announceAt||now);
 const isColor=!!(root&&c.color&&key(root.model)===key(c.model)&&key(root.brand)===key(c.brand)&&root.year===c.year);
 let scope=isColor&&obtainable(root,until)?"model":cars.some(v=>v.id!==c.id&&key(v.brand)===key(c.brand)&&obtainable(v,at))?"brand":"all";
 // Same-day launches cannot require a purchase of a vehicle not yet obtainable.
 if(settings.scope==="all"||settings.scope==="brand"&&cars.some(v=>v.id!==c.id&&key(v.brand)===key(c.brand)&&obtainable(v,at))||settings.scope==="model"&&isColor&&obtainable(root,until))scope=settings.scope;
 const base=priceBase(c),tier=Math.max(base<=100000?0:base<=350000?1:base<=1000000?2:base<=5000000?3:4,["VIP","CarPass","Fragmentos","Supercoleção",EVENT_CHANNEL].includes(c.category)?3:0,Math.min(4,Math.floor(((c.levelRequired||1)-1)/12)));
 const buys=[4,6,9,12,16][tier],sales=[5,8,12,16,20][tier];
 // Profit goals are relative to the value of eligible cars, not an unavailable future model.
 const eligible=scope==="model"?[root]:cars.filter(v=>obtainable(v,at)&&(scope!=="brand"||key(v.brand)===key(c.brand)));
 const reference=scope==="model"?priceBase(root):scope==="brand"&&eligible.length?Math.min(base,Math.max(...eligible.map(priceBase))):base;
 const step=Math.max(100,10**Math.max(2,Math.floor(Math.log10(reference))-2)),rounded=n=>Math.max(step,Math.round(n/step)*step);
 const goals=[buys,sales,rounded(reference*[.08,.09,.10,.12,.15][tier]),rounded(reference*[.35,.5,.7,.9,1.2][tier])];
 const noun=scope==="model"?root.brand+" "+root.model:scope==="brand"?c.brand:"veículos";
 const tasks=taskDefs.map(([id,metric,parts],i)=>{const goal=settings.goals?.[id]||goals[i],financial=i>=2;return {id,metric,parts,goal,financial,label:i===0?"Comprar "+goal+" "+noun:i===1?"Vender "+goal+" "+noun:i===2?"Lucrar "+money(goal)+" em uma venda · "+noun:"Somar "+money(goal)+" de lucro · "+noun};});
 return {scope,scopeKey:scope==="model"?root.id:scope==="brand"?key(c.brand):"",noun,tier,difficulty:["Iniciante","Intermediária","Avançada","Especialista","Elite"][tier],tasks};
}
const matchTrade=(plan,car,lookup)=>plan.scope==="all"||plan.scope==="brand"&&key(car.brand)===plan.scopeKey||plan.scope==="model"&&(car.id===plan.scopeKey||car.variantOf===plan.scopeKey&&key(car.model)===key(lookup.find(v=>v.id===plan.scopeKey)?.model)&&car.year===lookup.find(v=>v.id===plan.scopeKey)?.year);
// Campaign rules are a function of the published catalogue and campaign config.
 // Invalidate at every catalogue rebuild; never cache player progress or rewards.
 let planCatalog=null;const planCache=new Map();
 export function resetLaunchPlanCache(catalog){planCatalog=catalog;planCache.clear();}
 function cachedLaunchPlan(c,cars,settings,now){
  if(cars!==planCatalog||!c.announceAt)return launchPlan(c,cars,settings,now);
  const key=c.id+":"+JSON.stringify(settings);
  if(planCache.has(key))return planCache.get(key);
  const plan=launchPlan(c,cars,settings,now);if(planCache.size>=1024)planCache.clear();planCache.set(key,plan);return plan;
 }
function campaignRecord(s,c,cars,now){
 s.launchEvents??={};
 const r=s.launchEvents[c.id]??={claimed:[],progress:{},parts:0,delivered:false};
 r.claimed??=[];r.progress??={};
 const plan=cachedLaunchPlan(c,cars,campaignConfig(s,c),now);
 if(!r.scoped||r.scopeKey!==plan.scope+":"+plan.scopeKey){
  r.scoped={purchases:0,sales:0,bestProfit:0,totalProfit:0};r.scopeKey=plan.scope+":"+plan.scopeKey;
  r.legacyParts=Math.min(10,Math.max(0,r.parts||0));r.claimed742=[];
 }
 r.claimed742??=[];return {r,plan};
}
const progress742=(r,t)=>Math.max(0,Math.min(t.goal,r?.scoped?.[t.metric]||0));
export function launchStatus(s,c,now=gameNow(),cars=[]){
 const r=s.launchEvents?.[c.id],plan=launchPlan(c,cars,campaignConfig(s,c),now),config=campaignConfig(s,c);
 return {parts:r?.parts||0,delivered:!!r?.delivered,active:campaignActive(s,c,now),legacyParts:r?.legacyParts||0,end:Math.min(c.releaseAt,config.end||c.releaseAt),...plan,tasks:plan.tasks.map(t=>({...t,progress:progress742(r,t),done:!!r?.claimed742?.includes(t.id)}))};
}
export function recordLaunchTrade(s,cars,car,kind,profit=0,now=gameNow()){
 if(!car)return;
 for(const c of cars){if(!campaignActive(s,c,now))continue;const {r,plan}=campaignRecord(s,c,cars,now);if(r.delivered||r.parts>=10||!matchTrade(plan,car,cars))continue;
  if(kind==="buy")r.scoped.purchases++;
  else if(kind==="sale"){r.scoped.sales++;r.scoped.bestProfit=Math.max(r.scoped.bestProfit,Math.round(profit));r.scoped.totalProfit+=Math.round(profit);}
  advanceCampaign(r,plan);
 }
}
function advanceCampaign(r,plan){
 if(r.parts>=10)return;
 for(const t of plan.tasks)if(progress742(r,t)>=t.goal&&!r.claimed742.includes(t.id))r.claimed742.push(t.id);
 // Keep every previously earned piece; when migrating a legacy campaign, all
 // remaining goals must be met to obtain the final piece.
 const earned=plan.tasks.filter(t=>r.claimed742.includes(t.id)).reduce((n,t)=>n+t.parts,0);
 r.parts=Math.max(r.parts||0,r.claimed742.length===4?10:Math.min(9,(r.legacyParts||0)+Math.floor((10-(r.legacyParts||0))*earned/10)));
}
export function processLaunchEvents(s,cars,now,award){
 s.launchEvents??={};
 for(const c of cars.filter(c=>campaignVisible(s,c,now)||s.launchEvents?.[c.id]&&now>=c.releaseAt)){
  let r=s.launchEvents[c.id];
  if(campaignActive(s,c,now)){const pair=campaignRecord(s,c,cars,now);r=pair.r;advanceCampaign(r,pair.plan);}
  if(now>=c.releaseAt&&r?.parts>=10&&!r.delivered){award(c);r.delivered=true;}
 }
}
export function normalizeLaunchCampaign(a,c){
 if(!c||!Number.isFinite(c.releaseAt))throw Error("Lançamento inválido.");
 const date=(v,fallback)=>v?Date.parse(String(v)+"-03:00"):fallback;
 const start=date(a.start,c.announceAt),end=date(a.end,c.releaseAt);
 if(!Number.isFinite(start)||!Number.isFinite(end)||start<c.announceAt-60000||end>c.releaseAt||end<=start)throw Error("A campanha deve ficar dentro da janela de anúncio e estreia do veículo.");
 const scope=String(a.scope||"auto");if(!["auto","model","brand","all"].includes(scope))throw Error("Escopo inválido.");
 const goals={};for(const [id] of taskDefs)if(a["goal-"+id]!==""&&a["goal-"+id]!=null)goals[id]=integer(a["goal-"+id],1,1e12,"Meta "+id);
 return {title:str(a.title,100),description:str(a.description,500),image:str(a.image,2000),start,end,scope,goals,disabled:a.disabled==="true"};
}
