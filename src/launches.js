/* Lançamentos criados pela administração. Todos os horários são instantes UTC;
   campos datetime-local são interpretados explicitamente no horário de Brasília. */
export const DAY_MS=86400000;
export const LAUNCH_TASKS=Object.freeze([
 {id:"sales-3",label:"Concluir 3 vendas",metric:"sales",goal:3,parts:2},
 {id:"purchases-5",label:"Realizar 5 compras",metric:"purchases",goal:5,parts:3},
 {id:"sales-15",label:"Concluir 15 vendas",metric:"sales",goal:15,parts:5},
]);
export const SEGMENTS=["Populares","Clássicos","Sedãs e hatches","SUVs e picapes","Esportivos","Luxo"];
export const CHANNELS=["Mercado","VIP","CarPass","Fragmentos","Leilão","Supercoleção"];
export const SPEC_FIELDS=[["engine","Motor"],["displacement","Cilindrada"],["cylinders","Cilindros"],["torque","Torque"],["gearbox","Câmbio"],["drive","Tração"],["weight","Peso"],["acceleration","0–100 km/h"],["speed","Velocidade máxima"],["body","Carroceria"],["trunk","Porta-malas"],["consumption","Consumo"],["battery","Bateria"],["range","Autonomia"],["production","Produção"],["dimensions","Dimensões"],["notes","Notas"]];
const str=(v,max=100)=>String(v??"").trim().slice(0,max);
const integer=(value,min,max,label)=>{const n=Number(value);if(value===""||value==null||!Number.isSafeInteger(n)||n<min||n>max)throw Error(label+" inválido.");return n;};
export function imageReference(value){
 const v=String(value||"").trim();
 if(/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(v)&&v.length<=60000)return v;
 if(v.length<=2000){try{const u=new URL(v);if(u.protocol==="https:"&&!u.username&&!u.password)return u.href;}catch{}}
 throw Error("Selecione uma imagem WebP otimizada ou uma URL HTTPS válida.");
}
export function createDefinition(a,now){
 const brand=str(a.brand),model=str(a.model),segment=str(a.segment),channel=str(a.channel);
 if(!brand||!model||!SEGMENTS.includes(segment)||!CHANNELS.includes(channel))throw Error("Preencha marca, modelo, categoria e coleção.");
 const releaseAt=a.release?Date.parse(String(a.release)+"-03:00"):now+30*DAY_MS;
 if(!Number.isFinite(releaseAt)||releaseAt<now-60000||releaseAt>now+3650*DAY_MS)throw Error("Data de lançamento inválida. Use horário de Brasília.");
 const launchPrice=integer(a.launchPrice,1,1e12,"Preço de lançamento"),normalPrice=integer(a.normalPrice,1,1e12,"Preço normal");
 const media={image:imageReference(a.image),custom:true,illustrative:true};
 return {brand,model,year:integer(a.year,1886,2100,"Ano"),power:integer(a.power||0,0,10000,"Potência"),fuel:str(a.fuel)||"Não informado",transmission:str(a.gearbox)||"Não informado",seats:integer(a.seats||2,1,100,"Lugares"),category:channel==="Mercado"?segment:channel,segment,collection:str(a.collection)||channel,fragments:channel==="Fragmentos"?integer(a.fragments,1,100000,"Fragmentos"):0,levelRequired:integer(a.levelRequired||1,1,50,"Nível"),dynamic:true,releaseAt,announceAt:Math.max(now,releaseAt-15*DAY_MS),createdAt:now,launchPrice,normalPrice,price:normalPrice,basePrice:normalPrice,media,baseSpecs:Object.fromEntries(SPEC_FIELDS.filter(([k])=>str(a[k])).map(([k])=>[k,str(a[k],180)]))};
}
export const launchVisible=(c,now=Date.now())=>c.dynamic&&now>=c.announceAt;
export const launchActive=(c,now=Date.now())=>launchVisible(c,now)&&now<c.releaseAt;
export const launchPriceAt=(c,now,base,marketPrice)=>now<c.releaseAt+15*DAY_MS?c.launchPrice:marketPrice(c,now,base);
export function launchStatus(s,c,now=Date.now()){
 const r=s.launchEvents?.[c.id];
 return {parts:r?.parts||0,delivered:!!r?.delivered,active:launchActive(c,now),tasks:LAUNCH_TASKS.map(t=>({...t,progress:r?Math.min(t.goal,r.progress?.[t.id]||0):0,done:!!r?.claimed?.includes(t.id)}))};
}
// Called before a command (capture baseline) and immediately before persisting
// its result. Claimed milestone IDs and delivery are saved in the same transaction.
export function processLaunchEvents(s,cars,now,award){
 s.launchEvents??={};
 for(const c of cars.filter(c=>c.dynamic&&launchVisible(c,now))){
  let r=s.launchEvents[c.id];
  if(launchActive(c,now)){
   r??=s.launchEvents[c.id]={baseline:{sales:s.sales||0,purchases:s.purchases||0},claimed:[],progress:{},parts:0,delivered:false};
   for(const t of LAUNCH_TASKS){r.progress[t.id]=Math.max(r.progress[t.id]||0,Math.min(t.goal,Math.max(0,(s[t.metric]||0)-(r.baseline[t.metric]||0))));if(r.progress[t.id]>=t.goal&&!r.claimed.includes(t.id)){r.claimed.push(t.id);r.parts+=t.parts;}}
  }
  if(now>=c.releaseAt&&r?.parts>=10&&!r.delivered){award(c);r.delivered=true;}
 }
}
