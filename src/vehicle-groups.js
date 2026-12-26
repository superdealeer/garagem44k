import {segmentsFor} from "./vehicle-traits.js";
export function vehicleGroups(c={}){
 const groups=new Set([c.category,c.segment,c.collection,...segmentsFor(c),...(c.categories||[])].filter(Boolean));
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
export function marketNews(now=Date.now()){const hour=3600000,slot=Math.floor(now/hour),entry=MARKET_NEWS[slot%MARKET_NEWS.length];return {...entry,slot,at:slot*hour+300000,end:(slot+1)*hour,active:now>=slot*hour+300000};}
