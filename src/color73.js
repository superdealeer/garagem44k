import {gameNow} from "./server-clock806.js";
import {MOTO_SEGMENTS,bodySegment} from "./vehicle-taxonomy804.js";
// Novos renders próprios, não filtros CSS. IDs estáveis preservam exemplares.
const palette={
"heritage-popular":["Prata|Branco|Azul|Vermelho|Laranja|Prata|Azul|Cinza|Branco|Preto|Azul|Branco|Prata|Vermelho|Cinza|Branco","Branco|Preto|Prata|Prata|Branco|Preto|Prata|Branco|Preto|Branco|Prata|Preto|Preto|Branco|Branco|Prata"],
"heritage-premium":["Preto|Azul|Prata|Azul|Preto|Verde|Verde|Vermelho|Azul|Prata|Amarelo|Azul|Prata|Vermelho|Amarelo|Laranja","Branco|Branco|Preto|Prata|Branco|Preto|Prata|Prata|Vermelho|Preto|Vermelho|Prata|Preto|Amarelo|Laranja|Azul"],
"heritage-exotics":["Preto|Azul|Branco|Preto|Azul|Vermelho|Roxo|Azul|Preto|Prata|Laranja|Prata","Branco|Prata|Preto|Prata|Prata|Branco|Vermelho|Branco|Prata|Vermelho|Prata|Preto"],
custom:["Roxo|Preto e dourado|Vermelho|Azul|Preto|Branco|Laranja|Verde|Azul|Prata|Bege|Vermelho","Azul|Branco e dourado|Branco|Prata|Prata|Vermelho|Azul|Prata|Branco|Preto|Azul claro|Preto"],
classics:["Branco|Prata|Vermelho|Azul|Bege|Prata|Vermelho|Branco|Azul|Preto|Vermelho|Prata|Vermelho|Laranja|Preto|Azul","Prata|Branco|Preto|Prata|Vermelho e branco|Preto|Branco|Prata|Branco|Branco|Prata|Preto|Amarelo|Prata|Azul|Branco"],
mainstream:["Prata|Branco|Azul|Laranja|Amarelo|Vermelho|Verde limão|Branco|Prata|Preto|Vermelho|Verde|Azul|Prata|Branco|Vermelho","Preto|Prata|Branco|Branco|Branco|Prata|Branco|Preto|Preto|Branco|Prata|Branco|Prata|Preto|Preto|Amarelo"],
luxury:["Vermelho|Amarelo|Prata|Azul|Laranja|Prata|Verde|Laranja|Azul|Preto|Branco|Vermelho|Preto|Verde|Azul|Cinza","Amarelo|Vermelho|Preto|Prata|Azul|Branco|Amarelo|Azul|Laranja|Prata|Preto|Prata|Branco|Prata|Preto|Branco"],
prestige:["Azul|Preto|Prata|Prata|Roxo|Amarelo|Preto|Azul|Preto|Branco|Verde|Vermelho|Azul|Amarelo|Vermelho|Cinza","Branco|Branco|Preto|Preto|Branco|Prata|Branco|Prata|Branco|Preto|Prata|Branco|Prata|Preto|Branco|Prata"],
vip:["Prata|Azul|Prata|Verde","Preto|Prata|Preto|Branco"],
legends:["Branco|Prata|Vermelho|Azul|Verde escuro|Bege|Vermelho|Prata|Branco|Vermelho|Azul|Vermelho|Cinza|Prata|Azul|Branco","Preto|Preto|Prata|Prata|Branco|Azul|Prata|Preto|Prata|Branco|Prata|Prata|Prata|Preto|Branco|Preto"]
};
export const modelRoot73=id=>String(id||"").replace(/^color74-(.+)-[123]$/,"$1").replace(/^color73-/,"");
export function addColors73(cars){
 const additions=[];
 for(const c of cars){
  const r=c.media?.render, sheet=r?.file?.match(/assets\/(.+)-showroom\.webp$/)?.[1],p=palette[sheet];
  if(!p||c.releaseAt||c.variantOf||c.color||c.eventOnly||c.category==="Exclusivo de eventos"||MOTO_SEGMENTS.includes(bodySegment(c))||cars.some(x=>x.variantOf===c.id))continue;
  const alt=p[1].split("|")[r.index];if(!alt)continue;
  c.color=p[0].split("|")[r.index];
  additions.push({...c,id:"color73-"+c.id,color73:true,color:alt,variantOf:c.id,variantListed:false,variantVisibility:"visible",media:{...c.media,render:{...r,rows:sheet==="heritage-exotics"?3:r.rows,file:"assets/color73-"+sheet+".webp"}},compactImage:null});
 }
 cars.push(...additions);return additions;
}
export function marketArt73(c,cars,now=gameNow()){
 const family=[c,...cars.filter(v=>v.variantOf===c.id&&v.color&&v.model===c.model&&v.brand===c.brand&&v.year===c.year&&v.variantVisibility==="visible"&&(!v.releaseAt||v.releaseAt<=now)&&(!v.marketSchedule||v.marketSchedule.mode==="always"))];
 return family[Math.floor(now/600000)%family.length];
}
