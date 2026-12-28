// Course catalogue, balanced prices and challenge targets are game parameters.
export const LEMANS_IDS=["p61-9x8","lemans743-gr010","lemans743-mhybrid","p61-963","p61-sc63","p61-v-series-r","lemans743-499p"];
export const LEMANS_DEFAULT={title:"7 dias de Le Mans",description:"Sete desafios diários. Complete os requisitos do dia e ganhe um protótipo diferente de Le Mans.",metric:"sales",goal:0,artModelId:LEMANS_IDS[6],durationHours:168,autoRewards:true,cash:0,pistons:0,fragments:0,stages:LEMANS_IDS.map((carId,i)=>{
 const brand=["Peugeot","Toyota","BMW","Porsche","Volkswagen","",""][i],scope=brand?"brand:"+brand:"";
 return {id:"lemans-day-"+(i+1),title:"Dia "+(i+1),metric:"purchases",scope,goal:2+i%3,duration:86400000,conditions:[{id:"sales",metric:"sales",scope,goal:2+i%3,reward:{}},...(i>=4?[{id:"showroom",metric:"collectionCount",scope:"",goal:i-1,reward:{}}]:[])],reward:{carId,carQuantity:1}};
})};
export const lemans743Cars=[
 ["lemans743-499p","Ferrari","499P LMH",2023,18000000,"V6 3.0 biturbo híbrido","LMH",0],
 ["lemans743-gr010","Toyota","GR010 Hybrid",2021,13500000,"V6 3.5 biturbo híbrido","LMH",1],
 ["lemans743-mhybrid","BMW","M Hybrid V8",2023,14500000,"V8 4.0 biturbo híbrido","LMDh",2],
].map(([id,brand,model,year,price,engine,series,index])=>({id,brand,model,year,price,category:"Exclusivo de eventos",collection:"Le Mans",segment:"Protótipo de corrida",categories:["Le Mans","Competição",series,"Hypercar"],power:680,fuel:"Híbrido",transmission:"Sequencial · 7 marchas",seats:1,levelRequired:45,fragments:0,baseSpecs:{engine,gearbox:"Sequencial · 7 marchas",body:"Protótipo de corrida",notes:"Ficha ilustrativa do jogo; potência e preço de equilíbrio virtual."},media:{render:{file:"assets/lemans743.webp",index,cols:3,rows:1},illustrative:true}}));
