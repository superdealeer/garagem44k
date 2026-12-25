/* Evolução de garagem. Dados novos são opcionais para compatibilidade com saves antigos.
   O relógio do jogo usa dias civis de Brasília, sem tarefas de servidor. */
export const DAY_MS=86400000;
export const COLORS=[{id:"original",name:"Original",hex:"#a6a6af"},{id:"blue",name:"Azul Racing",hex:"#3686ef"},{id:"copper",name:"Bronze Solar",hex:"#d78748"}];
export const VIP_TIERS=[{level:1,points:10500},{level:2,points:21000},{level:3,points:31500}];
export const TUNING=[{id:"engine",name:"Kit de performance",cost:850},{id:"wheels",name:"Rodas esportivas",cost:350},{id:"aero",name:"Kit aerodinâmico",cost:550}];
export const colorById=id=>COLORS.find(c=>c.id===id)||COLORS[0];
export const randomColor=()=>COLORS[Math.floor(Math.random()*COLORS.length)].id;
export const civilDay=(now=Date.now())=>Math.floor((now-3*3600000)/DAY_MS);
export function vipDaily(s,now=Date.now()){
 const day=civilDay(now);s.vipPoints??=0;
 if(s.vipLastPlayedDay==null)s.vipLastPlayedDay=day;
 else if(day>s.vipLastPlayedDay){s.vipPoints+=350;s.vipLastPlayedDay=day;}
 // Existing paid passes retain access at level 3 through their existing deadline.
 s.vipLevel??=s.vipUntil>now?3:0;
}
export const vipTier=(s,now=Date.now())=>s.vipUntil>now?Math.max(1,s.vipLevel||1):0;
export function activateVIP(s,level,now=Date.now()){
 vipDaily(s,now);
 const tier=VIP_TIERS.find(t=>t.level===Number(level));if(!tier)throw Error("Nível VIP inválido.");
 if(vipTier(s,now)>=tier.level)throw Error("Passe VIP deste nível ou superior já ativo.");
 if(s.vipPoints<tier.points)throw Error("Pontos VIP insuficientes.");
 s.vipPoints-=tier.points;s.vipLevel=tier.level;s.vip=true;
 s.vipStartedAt=now;s.vipUntil=Math.max(s.vipUntil||0,now+30*DAY_MS);
 s.vipHistory??=[];s.vipHistory.push({start:now,end:s.vipUntil});s.vipHistory=s.vipHistory.slice(-12);
}
export function advanceGarage(s,now=Date.now()){
 s.modelFragments??={};s.tuningParts??=0;
 for(const u of s.inventory||[]){
  u.color??="original";u.cleanliness??=100;u.tuning??=[];u.wearAt??=now;
  if(u.service){
   if(now>=u.service.end){if(u.service.type==="mechanic")u.condition=100;else u.cleanliness=100;u.wearAt=u.service.end;delete u.service;}
   else continue;
  }
  const days=Math.max(0,Math.floor((now-u.wearAt)/DAY_MS));
  if(days){u.condition=Math.max(60,(u.condition??100)-days);u.cleanliness=Math.max(35,u.cleanliness-days*3);u.wearAt+=days*DAY_MS;}
 }
}
export function requireAvailableUnit(u){if(!u)throw Error("Veículo indisponível.");if(u.service)throw Error("Veículo em atendimento. Aguarde o serviço finalizar.");return u;}
export function grantFragments(s,modelId,n){s.modelFragments??={};s.modelFragments[modelId]=(s.modelFragments[modelId]||0)+n;}
export function exchangeFragments(s,modelId,n){if(!Number.isSafeInteger(n)||n<=0||n>s.fragments)throw Error("Fragmentos livres insuficientes.");s.fragments-=n;grantFragments(s,modelId,n);}
export function consumeFragments(s,c){
 s.modelFragments??={};const needed=c.fragments||0,own=s.modelFragments[c.id]||0;
 if(own<needed)throw Error("Fragmentos deste veículo insuficientes. Converta fragmentos livres.");
 s.modelFragments[c.id]=own-needed;
}
export function installTuning(s,u,kit,pay){
 requireAvailableUnit(u);const t=TUNING.find(k=>k.id===kit);if(!t)throw Error("Peça inválida.");u.tuning??=[];
 if(u.tuning.includes(kit))throw Error("Peça já instalada.");
 if(pay){if(s.pistons<t.cost)throw Error("Pistões insuficientes.");s.pistons-=t.cost;}
 else {if((s.tuningParts||0)<1)throw Error("Peças de tuning insuficientes.");s.tuningParts--;}
 u.tuning.push(kit);
}
