import {gameNow} from "./server-clock806.js";
import {collectionsFor,MOTO_SEGMENTS,bodySegment} from "./vehicle-taxonomy804.js";
import {marketControl} from "./market-control.js";
import {segmentsFor} from "./vehicle-traits.js";
export function vehicleGroups(c={}){
 const groups=new Set([c.category,c.marketClass,c.legacyCollection,c.legacySegment,c.segment,c.collection,...segmentsFor(c),...collectionsFor(c),...(c.categories||[])].filter(Boolean));
 groups.add(MOTO_SEGMENTS.includes(bodySegment(c))?"Motos":"Carros");
 if(groups.has("De Luxo"))groups.add("Luxo");if(groups.has("Modificados"))groups.add("Personalizados");if(["SUV","Picape","Jipe / Off-road","Fastback"].includes(bodySegment(c))&&c.marketClass==="SUVs e picapes")groups.add("SUVs e picapes");
 if(c.fuel==="Elétrico")groups.add("Elétricos");
 if((c.editableBasePrice??c.basePrice??c.price)>=450000)groups.add("Luxo");
 if((c.editableBasePrice??c.basePrice??c.price)>=1500000)groups.add("Exóticos");
 if(/BMW|Mercedes|Ferrari|Porsche|Lamborghini|Bugatti|Koenigsegg|Rolls|Bentley|McLaren|Aston|Volvo|Rivian|Polestar|Alpine|Cupra|Denza/i.test(c.brand||""))groups.add("Importados");
 if(c.custom)groups.add("Personalizados");
 return [...groups];
}
export function licensing(c,price=c.price){return vehicleGroups(c).some(x=>["Luxo","Exóticos","Importados"].includes(x))?Math.round(price*.012):0;}
export const MARKET_NEWS=[
 {title:"Demanda por elétricos acelera",group:"Elétricos",delta:.12,stock:"volt"},
 {title:"Semana esportiva aquece o mercado",group:"Esportivos",delta:.10,stock:"veloce"},
 {title:"Feirão popular aumenta a procura",group:"Populares",delta:.08,stock:"popular"},
 {title:"Encontro de gerações valoriza clássicos",group:"Clássicos",delta:.10,stock:"classicos"},
 {title:"Importados sofrem correção de preço",group:"Importados",delta:-.08,stock:"global"},
 {title:"Revisão de demanda de SUVs",group:"SUVs e picapes",delta:-.06,stock:"utility"}
];
export const DISASTERS=[
 {title:"Enchente interrompe transportes",group:"Populares",delta:-.09,stock:"popular"},
 {title:"Tempestade altera demanda",group:"SUVs e picapes",delta:.11,stock:"utility"},
 {title:"Deslizamento afeta importações",group:"Importados",delta:.13,stock:"global"},
 {title:"Vendaval atinge fábricas",group:"Elétricos",delta:.08,stock:"volt"},
 {title:"Seca afeta logística",group:"Clássicos",delta:-.07,stock:"classicos"}];
function hash(v){let h=2166136261;for(const c of String(v))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
export function marketNews(now=gameNow()){
 const manual=marketControl().news;if(manual&&now>=manual.start){return {...manual,slot:Math.floor(manual.start/180000),at:manual.start+60000,end:manual.end||now+180000,active:now>=manual.start+60000};}
 const duration=180000,slot=Math.floor(now/duration),day=Math.floor((now-10800000)/86400000),within=Math.floor(((now-10800000)%86400000+86400000)%86400000/duration);
 const disasters=Array.from({length:5},(_,i)=>i*96+hash(day+":"+i)%96),i=disasters.indexOf(within);
 const entry=i>=0?DISASTERS[i]:MARKET_NEWS[hash(slot)%MARKET_NEWS.length];
 return {...entry,slot,at:slot*duration+60000,end:(slot+1)*duration,active:now>=slot*duration+60000};
}

export const MACRO_EVENTS72=[
 {title:"Salão internacional do automóvel",group:"Importados",delta:.06,description:"Novidades ativam a procura por importados."},
 {title:"Incentivo à mobilidade limpa",group:"Elétricos",delta:.08,description:"Condições comerciais aquecem os elétricos."},
 {title:"Semana de automobilismo",group:"Esportivos",delta:.07,description:"Entusiastas procuram carros de desempenho."},
 {title:"Fim de produção de clássicos",group:"Clássicos",delta:.08,description:"Exemplares preservados recebem atenção."},
 {title:"Desvalorização cambial",group:"Importados",delta:.05,description:"O custo dos importados sobe."},
 {title:"Feirão de renovação de frota",group:"Populares",delta:-.05,description:"Mais oferta de carros populares."},
 {title:"Demanda regional de utilitários",group:"SUVs e picapes",delta:.06,description:"Frotas procuram utilitários."}
];
export function macroEvent72(now=gameNow()){
 const manual=marketControl().story;if(manual&&manual.start<=now&&manual.end>now)return manual;
 const duration=21600000,slot=Math.floor(now/duration);
 return {...MACRO_EVENTS72[hash("macro:"+slot)%MACRO_EVENTS72.length],start:slot*duration,end:(slot+1)*duration};
}
