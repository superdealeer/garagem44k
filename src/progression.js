import {gameNow} from "./server-clock806.js";
import {balance73} from "./balance73.js";
import {staffEfficiency} from "./staff-management.js";
/* Evolução de carreira, equipamentos e pesquisas. Valores exclusivamente do jogo.
   O nível da loja continua sendo um atributo independente, preservado nos saves. */
export const MAX_CAREER_LEVEL=100;
export const xpForLevel=l=>{const n=Math.max(0,Math.min(MAX_CAREER_LEVEL-1,Math.floor(l)-1));return 250*n+85*n*n+Math.round(Math.pow(Math.max(0,n-9),3)*2.5);};
export function careerLevel(s){let l=1;while(l<MAX_CAREER_LEVEL&&(s.xp||0)>=xpForLevel(l+1))l++;return Math.min(MAX_CAREER_LEVEL,Math.max(l,Number(s.level)||1,Number(s.careerFloor750)||1));}
export function preserveCareer750(s){if(s.careerFloor750!==undefined)return;s.missionFloor750=Math.min(2500,Math.floor((s.xp||0)/100));let l=1;while(l<50&&(s.xp||0)>=250*l+85*l*l)l++;s.careerFloor750=Math.min(50,Math.max(l,Number(s.level)||1));}
export const titles=["Fundador","Revendedor","Especialista","Empresário","Concessionária Elite","Lenda 44K","Magnata","Mestre do mercado","Titã automotivo","Ícone global","Imperador 44K"];
export const careerTitle=s=>titles[Math.min(titles.length-1,Math.floor((careerLevel(s)-1)/9.1))];
export const researchNodes=[
 {id:"crm",branch:"Comercial",kind:"Equipamento",name:"CRM de clientes",level:1,cash:3000,pistons:20,seconds:45,needs:[],effect:"chance",value:3,description:"+3 pontos percentuais na negociação."},
 {id:"training",branch:"Comercial",kind:"Pesquisa",name:"Negociação consultiva",level:3,cash:9500,pistons:35,seconds:120,needs:["crm"],effect:"chance",value:4,description:"+4 p.p. de chance de fechar."},
 {id:"analytics",branch:"Comercial",kind:"Pesquisa",name:"Inteligência de mercado",level:7,cash:28000,pistons:75,seconds:240,needs:["training"],effect:"client",value:20,description:"20% de chance de atrair compradores mais flexíveis."},
 {id:"premiumSales",branch:"Comercial",kind:"Pesquisa",name:"Vendas executivas",level:14,cash:95000,pistons:140,seconds:600,needs:["analytics"],effect:"chance",value:5,description:"+5 p.p. de chance de fechar."},
 {id:"inspection",branch:"Oficina",kind:"Equipamento",name:"Scanner automotivo",level:1,cash:3500,pistons:20,seconds:60,needs:[],effect:"repair",value:10,description:"−10% no custo de manutenção."},
 {id:"lift",branch:"Oficina",kind:"Equipamento",name:"Elevador profissional",level:4,cash:14000,pistons:50,seconds:180,needs:["inspection"],effect:"repair",value:15,description:"−15% adicional na manutenção."},
 {id:"storage",branch:"Oficina",kind:"Equipamento",name:"Showroom modular",level:8,cash:45000,pistons:80,seconds:300,needs:["lift"],effect:"capacity",value:4,description:"+4 vagas permanentes."},
 {id:"detail",branch:"Oficina",kind:"Pesquisa",name:"Preparação de excelência",level:16,cash:120000,pistons:160,seconds:720,needs:["storage"],effect:"repair",value:15,description:"−15% adicional na manutenção."},
 {id:"service",branch:"Reputação",kind:"Pesquisa",name:"Atendimento certificado",level:2,cash:5000,pistons:25,seconds:60,needs:[],effect:"risk",value:3,description:"−3 p.p. de chance de calote."},
 {id:"network",branch:"Reputação",kind:"Pesquisa",name:"Rede de indicação",level:5,cash:18000,pistons:55,seconds:180,needs:["service"],effect:"xp",value:10,description:"+10% de XP em ações."},
 {id:"credit",branch:"Reputação",kind:"Pesquisa",name:"Análise de crédito",level:10,cash:55000,pistons:100,seconds:360,needs:["network"],effect:"risk",value:5,description:"−5 p.p. de chance de calote."},
 {id:"prestige",branch:"Reputação",kind:"Pesquisa",name:"Selo Garagem Elite",level:20,cash:180000,pistons:200,seconds:900,needs:["credit","premiumSales","detail"],effect:"client",value:25,description:"+25% de chance de clientes flexíveis."}
];
export const techBonus=(s,effect)=>researchNodes.filter(n=>n.effect===effect&&(s.researchDone||[]).includes(n.id)).reduce((sum,n)=>sum+n.value,0);
export const reputation=s=>Math.min(100,Math.max(0,10+careerLevel(s)+Math.floor(((s.sales||0)+(s.purchases||0))/15)+Math.min(15,Math.floor((s.revenue||0)/1000000))+Math.max(-15,Math.min(15,Math.round((s.profit||0)/Math.max(1,s.revenue||0)*35))) - (s.defaults||0)*2+techBonus(s,"risk")*4+techBonus(s,"client")-(s.empire?.reputationPenalty||0)+(s.career72?.orderReputation||0)));
export const researchPrice=(s,n,now=gameNow())=>({cash:Math.round(n.cash*(Number(s.vipUntil||0)>now ? .95 : 1)),pistons:n.pistons});
export function researchBlock(s,n,now=gameNow()){
 if(!n)return "Pesquisa inexistente";
 if((s.researchDone||[]).includes(n.id))return "Concluída";
 if(s.researchActive)return "Outra pesquisa em andamento";
 if(careerLevel(s)<n.level)return "Nível "+n.level+" necessário";
 if(!n.needs.every(id=>(s.researchDone||[]).includes(id)))return "Complete os pré-requisitos";
 const p=researchPrice(s,n,now);if(s.cash<p.cash||s.pistons<p.pistons)return "Recursos insuficientes";
 return "";
}
export function finishResearch(s,now=gameNow()){
 const active=s.researchActive;if(!active||now<active.end)return false;
 const n=researchNodes.find(x=>x.id===active.id);s.researchDone??=[];
 if(n&&!s.researchDone.includes(n.id)){s.researchDone.push(n.id);if(n.effect==="capacity")s.capacity+=n.value;}
 s.researchActive=null;return true;
}
export function startResearch(s,id,now=gameNow()){
 finishResearch(s,now);const n=researchNodes.find(x=>x.id===id),block=researchBlock(s,n,now);if(block)throw Error(block);
 const p=researchPrice(s,n,now);s.cash-=p.cash;s.pistons-=p.pistons;
 s.researchActive={id,start:now,end:now+n.seconds*1000};return s.researchActive;
}
export const rewardMultiplier=(s,now=gameNow())=>Number(s?.vipUntil||0)>now?1.3:1;

// Conteúdo de entrada e desbloqueio progressivo de serviços.
export const featureLevels={auctions:3,connect:1,fragments:7,vip:8};
export function featureUnlocked(s,key,now=gameNow()){
 if(!s.tutorialComplete)return true;
 if(key==="connect")return true;
 if(key==="vip"&&Number(s.vipUntil||0)>now)return true;
 return careerLevel(s)>=(featureLevels[key]||1);
}
export function requireFeature(s,key,now=gameNow()){if(!featureUnlocked(s,key,now))throw Error("Recurso desbloqueado no nível "+featureLevels[key]+".");}
export function salesBonus(s){return techBonus(s,"chance")+Math.round(staffEfficiency(s,"analyst")*2);}
export function riskReduction(s){return techBonus(s,"risk")+Math.round(staffEfficiency(s,"advisor")*2);}
export function xpMultiplier(s,now=gameNow()){const vip=Number(s.vipUntil||0)>now;return (1+(s.club ? .1 : 0)+(s.pass ? .1 : 0)+(vip ? .05 : 0)+(s.pass&&vip ? .05 : 0)+techBonus(s,"xp")/100)*(balance73(now).xp??1);}

export function missionXp750(step,s={}){if(step<=(s.missionFloor750||0)||step<=100)return step*100;const t=(step-100)/2400;return Math.round(10000+(xpForLevel(100)-10000)*(.15*t+.85*t*t));}
