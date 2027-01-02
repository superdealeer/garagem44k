import {gameNow} from "./server-clock806.js";
import {customerCompatible762} from "./customer762.js";
import {BRANCH_INTERVAL762,BRANCH_LEVELS762} from "./progression762.js";
import {modelRoot73} from "./color73.js";
import {claimSeason754} from "./economy754.js";
// Progressão complementar: integra a carreira, nunca exige dinheiro real.
import {cars,getItem} from "./catalog.js";
import {careerLevel,reputation} from "./progression.js";
import {vehicleGroups} from "./vehicle-groups.js";
import {purchaseBlock,auctionNPCAllowed,requiredLevel} from "./season.js";
import {eventOnly} from "./admin-events.js";
import {variantHidden,variantLocked} from "./variants.js";
import {dossier72,stamp72,log72,historyValue72} from "./identity72.js";
import {accelerationSeconds} from "./vehicle-traits.js";
import {brandDiscount} from "./contracts71.js";
const DAY=86400000,HOUR=3600000;
const hash=v=>{let h=2166136261;for(const c of String(v))h=Math.imul(h^c.charCodeAt(0),16777619);h=Math.imul(h^(h>>>16),0x7feb352d);h=Math.imul(h^(h>>>15),0x846ca68b);return (h^(h>>>16))>>>0;};
const bounded=(x,a,b)=>Math.max(a,Math.min(b,x));
const safeUnit=u=>u&&!u.service&&!u.displayed&&!u.exhibition&&!u.warrantyLoan&&!u.history?.quarantine;
const money=Math.round;
export const SPECIALTIES72={
 popular:{name:"Populares",match:c=>vehicleGroups(c).includes("Populares"),nodes:["Logística de volume","Gestão de estoque","Rede popular"]},
 sport:{name:"Esportivos",match:c=>(c.power||0)>=300||vehicleGroups(c).includes("Esportivos"),nodes:["Consultoria de performance","Clientes premium","Engenharia de vendas"]},
 classic:{name:"Clássicos",match:c=>c.year<=2000||vehicleGroups(c).includes("Clássicos"),nodes:["Pesquisa histórica","Restauração especializada","Curadoria"]},
 import:{name:"Importadora",match:c=>c.price>=250000&&!vehicleGroups(c).includes("Populares"),nodes:["Rede de importação","Consultoria internacional","Distribuição premium"]},
 luxury:{name:"Luxo",match:c=>c.price>=500000&&c.power<600,nodes:["Concierge","Atendimento VIP","Rede de luxo"]},
 supercars:{name:"Superesportivos",match:c=>c.power>=500&&c.price>=500000,nodes:["Engenharia de pista","Clientes de alto desempenho","Curadoria de supercarros"]},
 electric:{name:"Elétricos",match:c=>/elétr|híbr/i.test(c.fuel||""),nodes:["Diagnóstico de baterias","Mobilidade elétrica","Rede de tecnologia"]}
};
export const STAGES72=[{name:"Pequena revenda",level:1,cost:0,slots:0},{name:"Concessionária municipal",level:15,cost:80000,slots:6},{name:"Rede regional",level:30,cost:300000,slots:10},{name:"Grupo automotivo nacional",level:50,cost:1200000,slots:15},{name:"Rede internacional",level:75,cost:4500000,slots:22},{name:"Holding automotiva",level:100,cost:15000000,slots:30}];
export const COMPETITIONS72=[
 {id:"elegance",name:"Concurso de elegância",description:"Originalidade, conservação e raridade."},
 {id:"tuning",name:"Festival de tuning",description:"Peças, preparação e personalização."},
 {id:"acceleration",name:"Festival de aceleração",description:"Potência, massa e 0–100 km/h."},
 {id:"classics",name:"Exposição de clássicos",description:"Ano, histórico e restauração."},
 {id:"endurance",name:"Desafio de resistência",description:"Manutenção, condição e preparação."},
 {id:"supercars",name:"Encontro de supercarros",description:"Desempenho e exclusividade."}
];
export const PERSONAS72=["Fiel à concessionária","Entusiasta de marca","Colecionador","Empresário de frota","Influenciador","Piloto","Restaurador","Cliente exigente"];
export function career72(s){const e=s.career72??={focus:"popular",research:{},branches:[],orders:{},contests:[],results:[],stats:{},customers:{}};e.research??={};e.branches??=[];e.orders??={};e.contests??=[];e.results??=[];e.stats??={};e.customers??={};return e;}
export function count72(s,k,n=1){if(s.tutorialComplete){const e=career72(s);e.stats[k]=(e.stats[k]||0)+n;}}
export function specialty72(s,c){if(!c)return 0;const e=s.career72;if(!e)return 0;let value=0;for(const [id,x] of Object.entries(SPECIALTIES72))if(x.match(c))value=Math.max(value,Number(e.research?.[id]?.level||0)*2+(e.focus===id?(s.branchId750?6:4):0));return value;}
export function modelSpecialty761(s,c){const n=Number(s.career72?.modelSales761?.[modelRoot73(c?.variantOf||c?.id)]||0);return n>=25?6:n>=10?4:n>=3?2:0;}
export function commercialBonus761(s,c){return specialty72(s,c)+modelSpecialty761(s,c);}
export function sale72(s,c,received,cost,client=null,now=gameNow()){
 if(!s.tutorialComplete||!c)return;count72(s,"sold");const models=career72(s).modelSales761??={};const root=modelRoot73(c.variantOf||c.id);models[root]=(models[root]||0)+1;for(const [id,x] of Object.entries(SPECIALTIES72))if(x.match(c))count72(s,id);
 noteClient72(s,c,received,cost,client,now);
}
export function noteClient72(s,c,received,cost,client,now=gameNow()){
 if(!s.tutorialComplete||!c)return;
 if(client?.name&&!client.connect&&!client.rivalId){const e=career72(s),k=client.name.slice(0,70),old=e.customers[k]||{deals:0,loyalty:55};const good=received>=cost&&!(client.defaultLoss>0)&&received<=Math.max(1,c.price)*1.4;e.customers[k]={deals:old.deals+1,loyalty:bounded(old.loyalty+(good?8:-9)+(client.delivery762?5:0),0,100),model:c.id,brand:c.brand,totalSpent:(old.totalSpent||0)+Math.max(0,received),preferences:{...(old.preferences||{}),[c.brand]:((old.preferences||{})[c.brand]||0)+1},at:now,persona:old.persona||PERSONAS72[hash(k)%PERSONAS72.length],referrals:(old.referrals||0)+(good&&old.deals%3===2?1:0)};e.customers=Object.fromEntries(Object.entries(e.customers).sort((a,b)=>b[1].at-a[1].at).slice(0,45));}
}
export function customer72(s,p,n,now=gameNow()){
 if(!s.tutorialComplete||p.type!=="sell")return;const c=getItem(p.modelId);p.specialtyReference761=commercialBonus761(s,c);p.salesBoost=(p.salesBoost||0)+p.specialtyReference761+Math.min(3,Math.floor(brandDiscount(s,c)/5));
 if(brandDiscount(s,c)&&n%5===0&&!p.desiredModelId){p.desiredBrand=c.brand;p.brandBonus=Math.max(p.brandBonus||0,brandDiscount(s,c));}
 const pool=Object.entries(s.career72?.customers||{}).filter(([,x])=>now-x.at>5*60000&&customerCompatible762(x,c));
 if(n%5===0&&pool.length){const [name,r]=pool[n%pool.length];p.name=name;p.persona72=r.persona;p.loyalty72=r.loyalty;p.previousModel72=r.model;p.previousDeals72=r.deals;p.customerVolume754=r.totalSpent||0;if(r.loyalty>=70&&r.deals>=3){p.preferredBrand754=r.brand;if(c.brand===r.brand)p.salesBoost+=4;}p.relationshipBonus72=bounded(Math.floor(r.loyalty/12),0,8);p.salesBoost+=p.relationshipBonus72;const f=1+p.relationshipBonus72/100;p.target=money(p.target*f);p.ceiling=money(p.ceiling*f);p.floor=money(p.floor*f);p.defaultRisk=Math.max(0,p.defaultRisk-Math.floor(r.loyalty/30));if(r.loyalty<45)p.salesBoost-=3;}
 else{p.persona72=PERSONAS72[hash(p.id)%PERSONAS72.length];if(n%9===0&&pool.some(([,r])=>r.referrals>0)){p.persona72="Indicação de cliente";p.salesBoost+=3;}}
}
const availableModels=(s,now)=>cars.filter(c=>!eventOnly(c)&&!variantHidden(c)&&!variantLocked(c)&&!c.variantOf&&!purchaseBlock(c,s,now)&&auctionNPCAllowed(c,now)&&!["VIP","CarPass","Fragmentos","Coleção","Supercoleção","Leilão","Em breve"].includes(c.category));
export function orderOffer72(s,now=gameNow()){
 const cycle=Math.floor(now/(3*DAY)),pool=availableModels(s,now),focus=s.career72?.focus||"popular",preferred=pool.filter(SPECIALTIES72[focus]?.match||(()=>true)),partners=pool.filter(c=>brandDiscount(s,c)>0),candidates=cycle%2===0&&partners.length>=2?partners:preferred.length>=3?preferred:pool;
 const models=[...candidates].sort((a,b)=>hash(cycle+":"+a.id)-hash(cycle+":"+b.id)).slice(0,careerLevel(s)>=10?3:2);
 if(models.length<2)return null;const price=models.reduce((n,c)=>n+money(c.price*1.08),0);
 return {id:"order-"+cycle,models:models.map(c=>({modelId:c.id,price:money(c.price*1.08)})),price,reward:Math.min(100000,Math.floor(price*.025)),end:(cycle+1)*3*DAY};
}
export function orderUnits72(s,o){const used=new Set();return o.models.map(m=>{const u=s.inventory.find(u=>u.modelId===m.modelId&&safeUnit(u)&&!u.branch72&&!used.has(u.id));if(u)used.add(u.id);return u||null;});}
export function score72(u,id){
 const c=getItem(u?.modelId);if(!c)return 0;const d=dossier72(u,c),power=c.power||0,zero=accelerationSeconds(c),weight=Number(String(c.specs?.weight||c.baseSpecs?.weight||"").replace(/\.(?=\d{3})/g,"").match(/\d+/)?.[0])||null,parts=u.tuning||[],cond=u.condition??100,clean=u.cleanliness??100,rare={Comum:0,Especial:12,Raro:22,Lendário:35}[d.rarity],perf=Math.min(40,power/30),tuned=parts.length*7;
 const scores={elegance:d.originality*.45+cond*.25+clean*.15+rare,tuning:cond*.23+clean*.12+tuned+perf+(parts.includes("paint")?5:0)+(parts.includes("interior")?4:0)+(parts.includes("aero")?5:0),acceleration:cond*.2+perf+(zero?Math.max(0,30-zero*3):0)+(weight?Math.min(15,power/weight*25):0)+(parts.includes("engine")?8:0)+(parts.includes("turbo")?8:0)+(parts.includes("weight")?8:0)+(parts.includes("transmission")?7:0)+(parts.includes("wheels")?4:0),classics:Math.min(45,Math.max(0,2026-c.year))*1.1+d.originality*.2+cond*.2+Math.min(12,d.restorations*6)+rare,endurance:cond*.5+clean*.15+(parts.includes("brakes")?10:0)+(parts.includes("suspension")?10:0)+(parts.includes("transmission")?8:0)+Math.min(10,d.restorations*5),partners:d.originality*.35+cond*.3+clean*.25+rare,supercars:perf+rare+cond*.22+(zero?Math.max(0,16-zero*2):0)};
 return money(bounded(scores[id]||0,0,150));
}
export function advance72(s,now=gameNow()){
 if(!s.tutorialComplete)return;const e=career72(s);
 for(const [id,r] of Object.entries(e.research)){if(r.active&&r.active<=now){r.level=(r.level||0)+1;delete r.active;count72(s,"research");}}
 for(const r of e.contests){if(r.done||r.end>now)continue;const u=s.inventory.find(u=>u.id===r.unitId);if(u&&u.exhibition==="career72:"+r.id)delete u.exhibition;r.done=true;r.rank=1+r.rivals.filter(x=>x>r.score).length;r.won=r.rank<=3;const prize=r.won?r.prize:0;s.cash+=prize;s.xp+=(r.won?100:15);if(u){stamp72(u);u.dossier72.exhibitions++;if(r.won){u.dossier72.awards++;count72(s,"wins");}log72(u,"Competição: "+r.kind,now,r.rank+"º lugar");}e.results.unshift({...r,prize});}
 e.results=e.results.slice(0,18);e.contests=e.contests.filter(r=>!r.done);for(const [id,o] of Object.entries(e.orders))if(o.status==="active"&&o.end<now)o.status="expired";e.orders=Object.fromEntries(Object.entries(e.orders).slice(-15));
}
function charge(s,n){if(!Number.isSafeInteger(n)||n<0||s.cash<n)throw Error("Saldo insuficiente.");s.cash-=n;}
export function command72(s,a,api,now=gameNow()){
 if(!s.tutorialComplete)throw Error("Conclua o tutorial.");advance72(s,now);const e=career72(s),l=careerLevel(s),u=s.inventory.find(x=>x.id===a.id),c=getItem(u?.modelId),op=a.op;
 if(op==="seasonClaim754")return claimSeason754(s,a.id,now);
 if(op==="goalClaim"){const r=careerRoutes72.find(x=>x[1]===a.id);if(!r)throw Error("Meta inválida.");const n=a.id==="collections"?s.inventory.filter(u=>u.displayed).length:a.id==="restored"?(s.salvageCompleted||0):e.stats[a.id]||0;e.goalClaims??=[];e.goalLevels73??={};const level=(e.goalLevels73[a.id]??(e.goalClaims.includes(a.id)?1:0))+1;if(level>10||l<1+(level-1)*10||n<careerTarget754(r[2],level))throw Error("Meta ainda não disponível.");e.goalLevels73[a.id]=level;if(!e.goalClaims.includes(a.id))e.goalClaims.push(a.id);s.cash+=5000*level;s.xp+=100*level;return;}
 if(op==="focus"){if(!SPECIALTIES72[a.id])throw Error("Especialidade inválida.");e.focus=a.id;return;}
 if(op==="research"){const sp=SPECIALTIES72[a.id];if(!sp)throw Error("Pesquisa inválida.");const r=e.research[a.id]??={level:0};if(r.active||r.level>=3||l<1+r.level*5)throw Error("Pesquisa indisponível.");charge(s,2000*(r.level+1)*(r.level+1));r.active=now+(r.level+1)*10*60000;return;}
 if(op==="rarityCertificate754"){if(!safeUnit(u)||u.branch72||!c)throw Error("Exemplar indisponível.");stamp72(u);const d=dossier72(u,c);if(d.rarity==="Comum"||u.condition<85||d.rarityCertificate754)throw Error("Certificação exige exemplar especial ou raro em ótimo estado.");charge(s,Math.max(200,Math.round(c.price*.001)));u.dossier72.rarityCertificate754={rarity:d.rarity,at:now,serial:d.serial};log72(u,"Certificado de raridade",now,d.rarity);return;}
 if(op==="certificate"){if(!safeUnit(u)||u.branch72||!c)throw Error("Exemplar indisponível.");stamp72(u);const d=dossier72(u,c);if(d.certificate?.originality===d.originality)throw Error("Certificado já emitido.");if(d.originality<70||u.condition<80)throw Error("Certificação exige 70% de originalidade e 80% de condição.");charge(s,Math.max(100,Math.round(c.price*.002)));u.dossier72.certificate={at:now,originality:d.originality};log72(u,"Certificado de originalidade",now);return;}
 if(op==="tuneCash"){if(!safeUnit(u)||u.branch72||!c)throw Error("Exemplar indisponível.");api.tuneCash(s,u,a.kit);log72(u,"Projeto de preparação",now,a.kit);count72(s,"tuning");return;}
 if(op==="branch"){const stage=STAGES72[e.branches.length+1];if(!stage||l<stage.level)throw Error("Próxima expansão ainda bloqueada.");const last=Math.max(0,...e.branches.map(b=>Number(b.openedAt762)||0));if(last&&now-last<BRANCH_INTERVAL762)throw Error("A próxima filial pode ser aberta sete dias após a anterior.");const group=String(a.group||e.focus);if(!SPECIALTIES72[group])throw Error("Especialidade inválida.");const mode=a.payment==="pistons"?"pistons":"cash",cost=50000000*3**e.branches.length;if(mode==="pistons"){if(s.pistons<1000000)throw Error("Pistões insuficientes.");s.pistons-=1000000;}else charge(s,cost);const name=String(a.name||stage.name).trim().slice(0,40)||stage.name;e.branches.push({id:"branch72-"+e.branches.length,name,openMode751:mode,openedAt762:now,stage:stage.name,location:String(a.location||"Brasil").trim().slice(0,40),group,manager:String(a.manager||"Consultor").slice(0,40),team:1,slots:stage.slots,sales:0,revenue:0,profit:0,expenses:0,goal:5,reputation:50});count72(s,"branches");return;}
 if(["branchAssign","branchReturn","branchSell","branchHire"].includes(op)){const b=e.branches.find(x=>x.id===a.branch);if(!b)throw Error("Filial inexistente.");if(op==="branchHire"){if(b.team>=5)throw Error("Equipe completa.");const cost=5000*b.team;charge(s,cost);b.team++;b.expenses+=cost;b.profit-=cost;return;}if(!safeUnit(u)||!c||eventOnly(c))throw Error("Exemplar indisponível.");if(op==="branchAssign"){if(u.branch72||s.inventory.filter(x=>x.branch72===b.id).length>=b.slots)throw Error("Filial lotada ou exemplar já alocado.");u.branch72=b.id;return;}if(u.branch72!==b.id)throw Error("Exemplar não pertence à filial.");if(op==="branchReturn"){delete u.branch72;return;}if(u.staffProtected)throw Error("Exemplar protegido da equipe.");api.ensureSale(s);const price=money(c.price*(u.condition/100)*historyValue72(u,c)*(1+(SPECIALTIES72[b.group].match(c)?0.035:0)+b.team*.008)),expense=money(price*.015),net=price-expense;api.sell(s,u,net);b.sales++;b.revenue+=price;b.expenses+=expense;b.profit+=net-u.cost;b.reputation=Math.min(100,b.reputation+1);if(b.sales>=b.goal){b.goal+=5;b.reputation=Math.min(100,b.reputation+3);s.xp+=100;}count72(s,"branchSales");return;}
 if(op==="orderAccept"){const o=orderOffer72(s,now);if(!o||o.id!==a.id||e.orders[o.id])throw Error("Encomenda indisponível.");e.orders[o.id]={...o,status:"active",end:now+7*DAY};return;}
 if(op==="orderComplete"){const o=e.orders[a.id];if(!o||o.status!=="active"||o.end<=now)throw Error("Encomenda indisponível.");const units=orderUnits72(s,o);if(units.some(x=>!x||x.branch72))throw Error("Separe todos os veículos no estoque principal.");const shadow=JSON.parse(JSON.stringify(s));for(const m of o.models){api.ensureSale(shadow);api.noteQuota(shadow,getItem(m.modelId));}units.forEach((x,i)=>api.sell(s,x,o.models[i].price));s.cash+=o.reward;s.xp+=150;s.career72.orderReputation=Math.min(10,(s.career72.orderReputation||0)+1);o.status="complete";count72(s,"orders");return;}
 if(op==="compete"){const kind=COMPETITIONS72.find(x=>x.id===a.kind);if(!kind||l<3||!safeUnit(u)||u.branch72||!c||e.contests.length>=3||e.contests.some(x=>x.kind===kind.id)||e.results.some(x=>x.kind===kind.id&&x.end>now-DAY))throw Error("Inscrição indisponível.");if(kind.id==="partners"&&!brandDiscount(s,c))throw Error("Exposição reservada aos modelos de fabricantes parceiros.");if(kind.id==="classics"&&c.year>2005)throw Error("Exposição para veículos até 2005.");if(kind.id==="supercars"&&dossier72(u,c).rarity==="Comum")throw Error("Encontro reservado a modelos especiais.");const id=kind.id+"-"+now,score=score72(u,kind.id),rivals=Array.from({length:7},(_,i)=>50+hash(id+":"+i)%45);u.exhibition="career72:"+id;e.contests.push({id,kind:kind.id,unitId:u.id,modelId:u.modelId,score,rivals,end:now+15*60000,prize:1000+500*l});log72(u,"Inscrição em "+kind.name,now);return;}
 throw Error("Operação indisponível.");
}
export const careerTarget754=(base,level)=>Math.ceil(base*level*(1+(level-1)*.20));
export const careerRoutes72=[["Negociante","sold",30],["Colecionador","collections",5],["Restaurador","restored",5],["Empresário","branches",3],["Estrategista","orders",5],["Competidor","wins",5],["Preparador","tuning",10],["Especialista","research",6],["Especialista em importação","import",5],["Líder de luxo","luxury",5],["Mestre dos superesportivos","supercars",3],["Mobilidade elétrica","electric",5],["Rede de clássicos","classic",8],["Campeão popular","popular",12]];
