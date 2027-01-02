import {closeAd903} from "./systems/sales/marketing903.js";
import {modifiersConfig901} from "./systems/sales/modifier-policy901.js";
import {contracts900,orderAction900,creditDefault900,recover900} from "./systems/sales/contracts900.js";
import {prospect900} from "./systems/sales/motor900.js";
import {bankTransfer900,bankVolume900,salesFees900,postFees900} from "./systems/bank/account900.js";
import {config900} from "./systems/sales/config900.js";
import {gameNow} from "./server-clock806.js";
import {countOperation763} from "./event-counters763.js";
import {localSystemPaused} from "./systems/registry.js";
import {MAINTENANCE_MS} from "./systems/scheduler.js";
import {staffContract762,accrueStaff762,settleStaff762,employed,staffCanRole762} from "./staff-management.js";
import {staffCatalog} from "./catalog.js";
import {cautelar910,advanceDetran762,detranCommand762,detranPayAll762,detranBlocked762,detranPayment770,detranRedeemOnly770} from "./detran762.js";
import {restrictedAuction} from "./house73.js";
import {noteService762,ownership762,discount762,round762,bankPayment762,bankRate767,bankExtraParts767,salvageTime767} from "./exchange762.js";
import {customerFinanceLimit762,salvageLimit762} from "./progression762.js";
import {collectionName754} from "./final-2026.js";
import {noteClient72} from "./career72.js";
import {refreshBulk752,finishBulk752,bulkRows752,activeBulk752,bulkChance752} from "./sales752.js";
import {setQuotaUsed743,quotaView743} from "./quota743.js";
import {quotaLimit} from "./beta.js";
import {modelRoot73} from "./color73.js";
import {stamp72,log72} from "./identity72.js";
import {contractProgress} from "./contracts71.js";
import {rank64Add,rank64Max} from "./rank64.js";
import {missionEligible,garageCount,vehicleValue} from "./official-2026.js";
import {staffEfficiency,staffWage,setStaffWage} from "./staff-management.js";
import {salvageOffers as playerSalvageOffers,newSalvage,migrateSalvage,salvageStep,salvageParts801,completeSalvage} from "./salvage.js";
import {RELEASE_NEWS} from "./release-news.js";
import {collectionModels,collectionReward,collectionStamp,nextExhibition,taxValue,insurancePricing,insurancePremium,financeConfig,PILOTS,publicLocation,launchMail,hash32} from "./final-2026.js";
import {eventOnly} from "./admin-events.js";
/* Império 44K — economia virtual, estado persistido no documento do jogador. */
import {cars,getItem,regularCars} from "./catalog.js";
import {careerLevel,reputation} from "./progression.js";
import {vehicleGroups,marketNews} from "./vehicle-groups.js";
import {deliveryQuote,pickupDetran766} from "./transport.js";
import {auctionNPCAllowed} from "./season.js";
const H=3600000, CYCLE=12*H;
const round=Math.round, clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const id=()=>globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2);
const hash=v=>{let h=2166136261;for(const ch of String(v))h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0;};
const integer=(v,min,max)=>{const n=Number(v);if(!Number.isSafeInteger(n)||n<min||n>max)throw Error("Valor inválido.");return n;};
const charge=(s,n)=>{if(s.cash<n)throw Error("Saldo insuficiente.");s.cash-=n;};
export const availableUnit=u=>!!u&&!detranBlocked762(u)&&!u.service&&!u.displayed&&!u.exhibition&&!u.warrantyLoan&&!u.branch72;
export const stockValue=s=>(s.inventory||[]).reduce((n,u)=>n+vehicleValue(getItem(u.modelId),u.condition,u.tuning),0);
export const STOCKS=[["popular","Pátio Popular",125],["veloce","Veloce Imports",230],["classicos","Clássicos BR",185],["volt","Volt Motors",260],["global","Global Imports",320],["utility","Utility 44K",160]];
export function stockPrice(key,now=gameNow()){const r=STOCKS.find(x=>x[0]===key);if(!r)return 0;const news=marketNews(now);return Math.max(1,round(r[2]*(1+((hash(key+Math.floor(now/600000))%1001)-500)/10000+(news.active&&news.stock===key?news.delta:0))));}
// One project; shared with the collective command. No full-save cloning or rescan during a batch.
export function salvageProjectStep808(s,e,args,now=gameNow(),project){
 const i=project?e.salvage.indexOf(project):e.salvage.findIndex(x=>x.id===args.id);
 if(i<0)throw Error("Projeto não encontrado.");
 const v=e.salvage[i]=migrateSalvage(e.salvage[i],now);
 if(args.expectedPhase802!=null&&v.phase!==Number(args.expectedPhase802))throw Error("Etapa atualizada.");
 const price=cost=>Math.round(cost*(1-discount762(s,"salvage",now))),pay=cost=>{const paid=price(cost);charge(s,paid);noteService762(s,"salvage",paid,now);rank64Add(s,"salvageSpent",paid);v.paidCost767=(v.paidCost767??v.cost)+paid;};
 if(args.partsBatch801===true||args.partsBatch801==="true")return salvageParts801(v,now,Number(args.quantity),cost=>s.cash>=price(cost),pay);
 return salvageStep(v,now,pay);
}
export function empireState(s,now=gameNow()){
 return s.empire??={cycle:Math.floor(now/CYCLE),loans:[],receivables:[],stocks:{},debt:0,expenses:[],mail:[],salvage:[],collectionClaims:[],specialties:{},staffPaused:[],staffRules:{},medals:[],avatar:{name:"Piloto 44K",helmet:"Azul",suit:"Preto"},investigations:{},exhibitions:[],branches:[],insured:false,transportInsured:false,ipo:null,founder:false};
}
const legacyEquity=(s,now=gameNow())=>Object.entries(s.empire?.stocks||{}).reduce((n,[k,q])=>n+q*stockPrice(k,now),0);
export const equityValue=(s,now=gameNow())=>legacyEquity(s,now)+Object.values(s.market762View||{}).reduce((n,q)=>n+(q.round===round762(now,s.marketClock769)?(q.qty||0)*(q.price||0):0),0);
export const receivableValue=s=>(s.empire?.receivables||[]).reduce((n,l)=>n+Math.max(0,l.remaining),0);
export const debtValue=s=>(s.empire?.debt||0)+(s.empire?.taxDue||0)+(s.empire?.collectionTaxDue||0)+(s.empire?.salaryDue||0)+(s.empire?.marketingDue||0)+(s.empire?.loans||[]).reduce((n,l)=>n+l.remaining,0);
export const empireNet=s=>equityValue(s)+receivableValue(s)-debtValue(s)+(s.empire?.salvage||[]).reduce((n,u)=>n+u.cost,0);
export function financials(s){const held=(s.barn71?.lot?.status==="bidding"?s.barn71.lot.bid:0)+(s.transportTrips||[]).filter(t=>!t.delivered).flatMap(t=>t.cargo).reduce((n,x)=>n+round((getItem(x.unit.modelId)?.price||0)*x.unit.condition/100),0)+(s.auctions||[]).filter(a=>!a.settled&&(a.seller==="player"||a.leader==="player")).reduce((n,a)=>n+(a.seller==="player"?a.base:a.bid),0)+(s.sharedReservations||[]).reduce((n,r)=>n+(r.vehicle?round((getItem(r.vehicle.modelId)?.price||0)*r.vehicle.condition/100):r.price||0),0)+(s.collection||[]).reduce((n,x)=>n+(getItem(x.modelId)?.price||0),0);const base=stockValue(s)+held;return {cash:s.cash,stock:base,equity:equityValue(s),receivables:receivableValue(s),debt:debtValue(s),net:s.cash+base+empireNet(s)-(s.bills||0)};}
export function addExpense(s,kind,value,now=gameNow()){const e=empireState(s,now);e.expenses.unshift({kind,value:round(value),at:now});e.expenses=e.expenses.slice(0,80);}
export function localMail(s,title,body,reward={},now=gameNow(),key=id()){const e=empireState(s,now);if(e.mail.some(m=>m.id===key))return;e.mail.unshift({id:key,title,body,type:"Anúncio",start:now,end:now+365*24*H,createdAt:now,reward});e.mail=e.mail.slice(0,150);}
// Cada publicação possui um identificador distinto; histórico separado do correio
// para que a nota não volte a aparecer se mensagens antigas forem removidas.
export function releaseNotice(s,news=RELEASE_NEWS,now=gameNow()){
 const e=empireState(s,now);e.releaseNotices??=e.finalUpdateMail?["patch-2026-final-60"]:[];
 if(!news?.id||e.releaseNotices.includes(news.id))return;
 localMail(s,news.title,news.body,{},now,news.id);
 e.releaseNotices.push(news.id);e.releaseNotices=e.releaseNotices.slice(-200);
}
function debitOrDebt(s,amount){const e=empireState(s);const paid=Math.min(s.cash,amount);s.cash-=paid;e.debt+=Math.max(0,amount-paid);}
export function scoreProfile(c){const risk=c.defaultRisk||0;return risk<=2?{name:"Aprovado Ouro",rate:.06,risk:.015}:risk<=8?{name:"Risco médio",rate:.12,risk:.12}:{name:"Alto risco",rate:.22,risk:.28};}
export function financeQuote(c,amount,down=30,count=6){const p=scoreProfile(c),entry=round(amount*clamp(Number(down)||30,1,99)/100),total=round((amount-entry)*(1+p.rate)),n=clamp(Math.floor(Number(count)||6),1,14);return {...p,entry,total,installment:Math.ceil(total/n),count:n,final:entry+total};}
export function createReceivable(s,c,u,amount,down,now=gameNow(),installments=6){
 if(careerLevel(s)<15&&s.tutorialComplete)throw Error("Financiamento liberado no nível 15.");
 const e=empireState(s,now),q=financeQuote(c,amount,Math.max(100-financeConfig(s).maxPercent,Number(down)||30),Math.min(financeConfig(s).installments||6,installments));
 if(e.receivables.length>=80)throw Error("Limite de contratos ativos.");
 e.receivables.push({id:id(),name:c.name,unit:{...u},remaining:q.total,installment:q.installment,risk:q.risk,missed:0,paid:0,next:now+CYCLE,at:now,...(c.sales900?{sale900:{entry:q.entry,threshold:Math.round(amount*(.20+Math.random()*.25)),default:careerLevel(s)>=(modifiersConfig901(s).financing.defaultRiskTierMin-1)*20+1&&(c.forceDefault900||Math.random()*100<(c.defaultRisk||0))}}:{})});
 countOperation763(s,"customerFinanceVolume764",Math.max(0,Math.round(amount-q.entry)),{unit:u,price:amount,channel:c.connect?"marketplace":"physical",counterparty:c.name});return q.entry;
}
export function loanLimit(s){return careerLevel(s)<5?0:Math.max(0,round(stockValue(s)*(.12+reputation(s)/200))-debtValue(s));}
export function noteSpecialty(s,c){const e=empireState(s);for(const group of vehicleGroups(c))e.specialties[group]=(e.specialties[group]||0)+1;e.soldBrands??={};e.soldBrands[c.brand]=(e.soldBrands[c.brand]||0)+1;}
export const specialtyTitle=n=>n>=150?"Especialista":n>=60?"Mestre":n>=20?"Conhecedor":"Novato";
export function staffActive(s,staff){return employed(s,staff);}
// Prêmios exclusivos e supercoleções ficam protegidos por padrão. Só a regra
// explícita da categoria ou do modelo habilita baixa por venda virtual da equipe.
export function staffCanHandle(s,u){const c=getItem(u.modelId),rules=s.empire?.staffRules||{};return !!c&&!u.staffProtected&&!u.history?.quarantine&&(!eventOnly(c)&&c.category!=="Supercoleção"||rules[c.category]!=null||rules["model:"+u.modelId]!=null);}
export function staffAllows(s,u,price){const rules=s.empire?.staffRules||{},car=getItem(u.modelId),specific=[...vehicleGroups(car),"brand:"+car.brand,"model:"+u.modelId].filter(g=>rules[g]!=null).map(g=>rules[g]),min=specific.length?Math.max(...specific):(rules.default??0);return (price-u.cost)/Math.max(1,u.cost)*100>=min;}
export const npcActualCondition=(rival,model)=>10+hash(rival+":"+model)%91;
export function historyFor(rival,model){const n=hash(rival+":"+model)%100;return n<4?{label:"Documentação irregular e tributos em atraso",factor:.25,quarantine:true}:n<10?{label:"Busca e apreensão",factor:.82,quarantine:true}:n<18?{label:"Sinistro",factor:.75}:n<20?{label:"Registro de furto — não negociável",factor:0}:n<25?{label:"Inventário de proprietário falecido",factor:.85}:n<43?{label:"Passagem por leilão",factor:.88}:{label:"Sem apontamentos",factor:1};}
export function exhibitionScore(u){const c=getItem(u.modelId);return round(Math.log10(1+(c.basePrice||c.price))*1000*u.condition/100+(u.dossier72?.rarityCertificate754?350:0)+(u.tuning||[]).length*300+(vehicleGroups(c).includes("Exóticos")?600:0)+((u.cleanliness??100)*3));}
export function exhibitionSlot(now=gameNow()){return nextExhibition(now).start;}
export function exhibitionReward(rank){return rank===1?{cash:100000,pistons:500,fragments:2}:rank===2?{cash:100000,pistons:250}:rank===3?{cash:100000}:rank<=100?{cash:50000}:{};}
export function advanceEmpire(s,now=gameNow(),{deferExhibitions=false}={}){
 const e=empireState(s,now);if(!s.tutorialComplete)return;
 advanceDetran762(s,now);accrueStaff762(s,now);delete e.ipo;
 if(s.ownerUid&&!e.legacyStocks762){const value=legacyEquity(s,now);s.cash+=value;e.legacyStocks762=true;e.stocks={};if(value)localMail(s,"Bolsa global","Carteira antiga liquidada: "+value+" em dinheiro virtual. Nenhuma participação global foi criada.",{},now,"stock-migration762");}
 completeSalvage(s,now);
 if(!localSystemPaused(s,"staff")&&!localSystemPaused(s,"detran")&&staffActive(s,"taxClerk762")&&ownership762(s,"detran")>=50&&now-(e.lastDetran762||0)>=60000){e.lastDetran762=now;for(const u of s.inventory){const d=u.detran762;if(!d)continue;try{if(d.tax)detranPayment770(s,{op:"detranTax770",id:u.id},now);else if(d.poundAt)detranRedeemOnly770(s,{id:u.id},now);else if(d.import)detranPayment770(s,{op:"detranImport770",id:u.id},now);else if(d.step<d.steps&&!d.finish)detranCommand762(s,{op:"detranStep762",id:u.id},now);else continue;break;}catch{}}}
 if(!localSystemPaused(s,"staff")&&!localSystemPaused(s,"workshop")&&now-(e.lastCare||0)>=MAINTENANCE_MS){e.lastCare=now;const work=staffEfficiency(s,"mechanic")+staffEfficiency(s,"detailer")+staffEfficiency(s,"painter");if(work)for(const u of s.inventory.filter(availableUnit)){u.cleanliness=Math.min(100,(u.cleanliness??100)+Math.floor(work*3));u.condition=Math.min(100,u.condition+Math.floor(work));}}
 if(!localSystemPaused(s,"staff")&&(staffEfficiency(s,"manager")>=.85||staffEfficiency(s,"director")>=.85)&&s.bills>0&&s.cash>=bankPayment762(s,s.bills,now)){const paid=bankPayment762(s,s.bills,now);s.cash-=paid;s.bills=0;addExpense(s,"Contas pagas pela gerência",paid,now);noteService762(s,"bank",paid);}
 if(!localSystemPaused(s,"staff")&&(staffEfficiency(s,"manager")>=.85||staffEfficiency(s,"director")>=.85)){for(const key of ["taxDue","collectionTaxDue","marketingDue","salaryDue","debt"]){const due=e[key]||0;const paid=key==="debt"?due:bankPayment762(s,due,now);if(due>0&&s.cash>=paid){s.cash-=paid;e[key]=0;noteService762(s,"bank",paid,now);if(key==="salaryDue")settleStaff762(s,now);addExpense(s,"Conta paga pela gerência",paid,now);}}try{detranPayment770(s,{op:"detranTaxAll770"},now);}catch{}if(!localSystemPaused(s,"detran"))try{detranPayment770(s,{op:"detranImportAll770"},now);}catch{}}
 e.taxDue??=0;e.finance??={enabled:false,maxPercent:70,installments:6};e.collectionVersions??={};e.collectionDaily??={};e.insuranceEventSlot??=Math.floor(now/CYCLE);
 const slot=Math.floor(now/CYCLE);if(slot>e.cycle){const cycles=Math.min(60,slot-e.cycle);e.cycle=slot;
  const collectionTax=s.detranEpoch762?0:taxValue({...s,inventory:s.inventory.filter(u=>u.displayed)})*cycles,tax=s.detranEpoch762?0:taxValue({...s,inventory:s.inventory.filter(u=>!u.displayed)})*cycles;e.taxDue+=tax;e.collectionTaxDue=(e.collectionTaxDue||0)+collectionTax;e.taxNext=(slot+1)*CYCLE;
  const premium=Object.keys(insurancePricing).reduce((n,k)=>n+(e[k]?insurancePremium(k)*cycles:0),0);
  noteService762(s,"bank",Math.min(s.cash,premium));debitOrDebt(s,round((900+e.branches.length*1800)*cycles+premium));addExpense(s,"IPVA lançado / seguros",tax+premium,now);
  if(hash("44k-weather:"+slot)%100<25){
   const hail=hash("44k-type:"+slot)%2===0,affected=s.inventory.filter(u=>!u.service&&(hail||hash(u.id+slot)%4===0));
   const stats=e.insuranceStats762??={incidents:0,affected:0,claims:0,saved:0};if(affected.length){stats.incidents++;stats.affected+=affected.length;if(e.insured){stats.claims+=affected.length;stats.saved+=affected.reduce((n,u)=>n+Math.round((getItem(u.modelId)?.price||u.cost)*(hail?.12:.25)),0);}}
   for(const u of affected){if(!e.insured){u.condition=Math.max(10,u.condition-(hail?12:25));u.wearAt=now;}else{u.cleanliness=100;}}
   for(const r of s.rivals||[])if(hash(r.id+slot)%4===0){r.activity=hail?"Granizo no pátio":"Onda de furtos";r.cash=Math.max(0,r.cash-round(r.cash*.015));}
   if(affected.length)localMail(s,hail?"Alerta de granizo":"Alerta de segurança",affected.length+" veículos afetados. "+(e.insured?"Seguro ativo: reparos indenizados e concluídos imediatamente.":"Sem cobertura: restaure os veículos antes de vender."),{},now,"weather-"+slot);
   const cargo=(s.transportTrips||[]).find(t=>!t.delivered)?.cargo?.[0];if(cargo&&!e.transportInsured)cargo.unit.condition=Math.max(10,cargo.unit.condition-8);
  }
 }
 for(const l of e.loans){for(let i=0;i<26&&l.remaining>0&&l.next<=now;i++){const value=Math.min(l.remaining,l.installment);const paid=Math.min(s.cash,value);s.cash-=paid;l.remaining-=value;l.next+=CYCLE;if(paid<value){e.debt+=round((value-paid)*1.08);e.defaultSince??=now;}addExpense(s,"Parcela bancária",paid,now);noteService762(s,"bank",paid);}}
 if(e.debt>0&&e.defaultSince&&now>=e.defaultSince+CYCLE){
  const seized=[];for(const u of [...s.inventory].filter(u=>!detranBlocked762(u)&&!restrictedAuction(getItem(u.modelId),now)&&!u.exhibition&&!u.service).sort((a,b)=>(getItem(a.modelId)?.price||0)-(getItem(b.modelId)?.price||0))){if(e.debt<=0)break;const value=round((getItem(u.modelId)?.price||u.cost)*u.condition/100);s.inventory=s.inventory.filter(v=>v.id!==u.id);const paid=Math.min(e.debt,value);e.debt-=paid;s.cash+=Math.max(0,value-paid);seized.push(getItem(u.modelId)?.model||u.modelId);}
  if(seized.length)localMail(s,"Busca e apreensão","Bens confiscados para quitar parcelas e juros: "+seized.join(", ")+".",{},now,"seizure-"+slot);
  if(e.debt<=0)e.defaultSince=null;
 }
 for(const brand of e.collectionMedals||[]){if(!collectionModels(brand,now).every(c=>s.inventory.some(u=>u.displayed&&modelRoot73(u.modelId)===c.id)))continue;const day=new Date(now-3*H).toISOString().slice(0,10);if(e.collectionDaily[brand]!==day){e.collectionDaily[brand]=day;s.cash+=100000;s.xp+=500;}}
 for(const w of e.warranties||[])if(w.due<=now&&!w.done){
  if(!w.status){w.done=true;if(hash(w.id)%100<12){debitOrDebt(s,w.value);addExpense(s,"Garantia estendida",w.value,now);}}
  else if(w.status==="waiting"){if(w.returns)w.status="return";else w.done=true;}
  else if(w.status==="repair"){const loan=s.inventory.find(u=>u.id===w.loanId);if(loan){delete loan.warrantyLoan;loan.condition=Math.max(0,loan.condition-5);loan.cleanliness=Math.max(0,(loan.cleanliness??100)-10);}w.done=true;}
 }e.warranties=(e.warranties||[]).filter(w=>!w.done);
 e.loans=e.loans.filter(l=>l.remaining>0);
 for(const l of e.receivables){for(let i=0;i<12&&l.remaining>0&&l.next<=now;i++){const due=Math.min(l.remaining,l.installment);if(l.sale900){l.next+=CYCLE;if(l.sale900.default&&l.sale900.entry+l.paid>=l.sale900.threshold){creditDefault900(s,l,now);break;}l.remaining-=due;l.paid+=due;bankTransfer900(s,due,"Parcela recebida",l.name);bankVolume900(s,due);s.revenue+=due;s.profit+=due;continue;}const missed=(hash(l.id+":"+l.next)%10000)/10000<l.risk;l.next+=CYCLE;
  if(missed){l.missed++;if(l.missed>=3){const unit={...l.unit,condition:Math.max(45,l.unit.condition-25),displayed:false,exhibition:null,service:null,wearAt:now};s.inventory.push(unit);s.capacity=Math.max(s.capacity,garageCount(s));s.defaults=(s.defaults||0)+1;s.defaultLoss=(s.defaultLoss||0)+l.remaining;localMail(s,"Busca e apreensão","O cliente "+l.name+" atrasou três parcelas. O veículo retornou ao pátio.",{},now);l.remaining=0;break;}}
  else {l.remaining-=due;l.paid+=due;s.cash+=due;s.revenue+=due;s.profit+=due;}}
 }
 e.receivables=e.receivables.filter(l=>l.remaining>0);
 for(const x of e.exhibitions){const u=s.inventory.find(v=>v.id===x.unitId);if(now>=x.returnAt&&u)delete u.exhibition;if(!deferExhibitions&&!x.done&&now>=x.start+30*60000){const peers=(s.exhibitionPeers||[]).filter(p=>p.start===x.start&&p.uid!==s.ownerUid);const npc=Array.from({length:25},(_,i)=>4500+hash(x.start+":"+i)%4200);const rank=1+npc.filter(n=>n>x.score).length+peers.filter(p=>p.score>x.score||p.score===x.score&&String(p.uid)<String(s.ownerUid)).length;x.done=true;x.rank=rank;if(u){stamp72(u);if(u.dossier72){u.dossier72.exhibitions++;if(rank<=3)u.dossier72.awards++;log72(u,"Exposição 44K",now,rank+"º lugar");}}if(rank===1)rank64Add(s,"expoWins");localMail(s,"Exposição 44K • "+rank+"º lugar","Resultado da exposição de "+new Date(x.start).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"}),exhibitionReward(rank),now,"expo-"+x.id);}}
 e.exhibitions=e.exhibitions.filter(x=>now-x.start<7*24*H).slice(-40);
 if(!localSystemPaused(s,"branches")&&!localSystemPaused(s,"sales")&&e.branches.length&&now-(e.lastBranchSale||0)>=MAINTENANCE_MS&&(s.quotaSales||0)<(s.adminQuotaLimits?.["physical:sale"]??(s.vip?30:25))){for(const b of e.branches){const u=s.inventory.find(u=>staffCanHandle(s,u)&&availableUnit(u)&&vehicleGroups(getItem(u.modelId)).includes(b.group)&&staffAllows(s,u,round(getItem(u.modelId).price*u.condition/100*(b.manager==="Negociador"?1.05:1.03))));if(!u)continue;const p=round(getItem(u.modelId).price*u.condition/100*(b.manager==="Negociador"?1.05:1.03));if(!staffAllows(s,u,p))continue;s.inventory=s.inventory.filter(x=>x!==u);s.sales++;s.dailySales++;s.weekSales++;s.quotaSales=(s.quotaSales||0)+1;s.cash+=p;s.revenue+=p;s.profit+=p-u.cost;noteSpecialty(s,getItem(u.modelId));contractProgress(s,getItem(u.modelId),"sale");e.lastBranchSale=now;break;}}
 if(!s.ownerUid&&!e.founder&&careerLevel(s)>=20){e.stocks.popular=(e.stocks.popular||0)+Math.floor(5000/stockPrice("popular",now));e.founder=true;localMail(s,"Cliente Fundador","Você recebeu aproximadamente R$ 5.000 em ações virtuais da Pátio Popular.",{},now);}
 let net;for(const [threshold,label] of [[1000000,"Magnata Bronze"],[10000000,"Magnata Gold"],[100000000,"Magnata Black"]])if(!e.medals.includes(label)&&(net??=financials(s).net)>=threshold){e.medals.push(label);if(label!=="Magnata Bronze"){s.decor??=[];if(!s.decor.includes(label))s.decor.push(label);}localMail(s,"Troféu "+label,"Seu patrimônio líquido atingiu uma nova marca.",{},now);}
 if(financials(s).net<0&&!e.insolventSince)e.insolventSince=now;else if(financials(s).net>=0)e.insolventSince=null;
 releaseNotice(s,RELEASE_NEWS,now);
 for(const event of s.adminEvents||[])if(event.start<=now&&now<event.end)localMail(s,"Evento iniciado • "+event.title,event.description||"Acesse Eventos para conferir as metas e recompensas.",{},now,"event-start-"+event.id);
 const expo=nextExhibition(now);if(expo.start-now<=30*60000){localMail(s,"Convite • "+expo.title,expo.venue+" · "+expo.location+" · inscrições até "+new Date(expo.cut).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"})+". Aceite o convite e economize 50% no frete.",{},now,"invite-"+expo.id);const m=e.mail.find(x=>x.id==="invite-"+expo.id);if(m){m.exhibition=expo;m.end=expo.cut;}}
 launchMail(s,now,localMail);
 if(s.tutorialComplete)contracts900(s,now);else refreshBulk752(s,now,id);
}
export const salvageOffers=playerSalvageOffers;
export function empireCommand(s,args,api,now=gameNow()){
 if(!s.tutorialComplete)throw Error("Conclua o tutorial.");const e=empireState(s,now),op=args.op,unit=s.inventory.find(u=>u.id===args.id);
 switch(op){
 case "lot900":return api.negotiate(s,args.id,Number(args.amount));
 case "salesProspect900":return prospect900(s,now);
 case "contract900":return orderAction900(s,args,api,now);
 case "creditSeize900":case "creditRedeem900":return recover900(s,args,now);
 case "campaign900":{const c=s.ads.find(x=>x.id===args.id);if(!c)throw Error("Campanha inexistente.");closeAd903(s,c);return;}
 case "staffHire762":case "staffFire762":case "staffConfig762":{if(args.role==="taxClerk762"&&ownership762(s,"detran")<50)throw Error("Requer 50% do Detran.");const fee=staffCatalog.find(x=>x.id===args.role)?.fee;return staffContract762(s,{...args,fee},careerLevel(s),now);}
 case "detranCautelar910":return cautelar910(s,args,now);
 case "detranStep762":case "detranPay762":case "detranRedeem762":return detranCommand762(s,args,now);
 case "detranPayAll762":return detranPayAll762(s,now);
 case "detranTax770":case "detranTaxAll770":case "detranImport770":case "detranImportAll770":return detranPayment770(s,args,now);
 case "detranRedeemOnly770":return detranRedeemOnly770(s,args,now);
 case "detranPickup766":return pickupDetran766(s,args.id,now);
 case "display":if(!unit||detranBlocked762(unit)||unit.service||unit.exhibition||unit.warrantyLoan||unit.branch72)throw Error("Modelo indisponível.");if(!unit.displayed&&s.inventory.some(u=>u.displayed&&u.modelId===unit.modelId))throw Error("Já existe um exemplar exposto.");if(unit.displayed&&garageCount(s)+api.reservedSlots(s)>=s.capacity)throw Error("Libere uma vaga para retirar da coleção.");unit.displayed=!unit.displayed;rank64Add(s,"displayed",unit.displayed?1:-1);return;
 case "collection":{const brand=String(args.id),models=collectionModels(brand,now),stamp=collectionStamp(models);e.collectionVersions??={};e.collectionMedals??=[];if(!models.length||e.collectionVersions[brand]===stamp||!models.every(c=>s.inventory.some(u=>u.displayed&&modelRoot73(u.modelId)===c.id)))throw Error("Coleção incompleta ou já resgatada.");e.collectionVersions[brand]=stamp;rank64Add(s,"completedCollections");rank64Max(s,"rareCollection",models.reduce((n,c)=>n+c.price,0));if(!e.collectionClaims.includes(brand))e.collectionClaims.push(brand);const reward=collectionReward(models);localMail(s,"Colecionador - "+collectionName754(brand),"Coleção concluída! Reivindique sua medalha, créditos, fragmentos e veículos. Medalha rende R$ 100 mil e 500 XP/dia.",reward,now,"collection-"+hash32(brand+":"+stamp));const m=e.mail.find(x=>x.id==="collection-"+hash32(brand+":"+stamp));if(m)m.medal=brand;return;}
 case "avatar":{const n=integer(args.character,0,PILOTS.length-1);e.avatar={...e.avatar,character:n,name:PILOTS[n]};e.location={city:publicLocation(args.city),state:publicLocation(args.state),country:publicLocation(args.country)||"Brasil"};return;}
 case "loan":case "emergencyLoan767":case "garageLoan767":{
 const emergency=op==="emergencyLoan767",expansion=op==="garageLoan767",parts=integer(args.installments??6,1,14+bankExtraParts767(s,now));
 if(emergency&&(ownership762(s,"bank",now)!==100||e.loans.some(l=>l.kind767==="Emergência")))throw Error("Crédito de emergência exige controle integral e nenhum contrato emergencial ativo.");
 const price=s.level*s.level*45000,entry=Math.ceil(price*.2),n=expansion?price-entry:integer(args.amount,1000,1e12);
 if(e.debt||n>loanLimit(s)||e.loans.length>=8||emergency&&n>5000000||expansion&&s.cash<entry)throw Error("Crédito indisponível.");
 const total=round(n*(1+bankRate767(s,.12,now)));
 if(expansion){api.financeExpansion(s,n);}else s.cash+=n;
 e.loans.push({id:id(),initial:n,remaining:total,installment:Math.ceil(total/parts),count:parts,next:now+CYCLE,kind767:expansion?"Expansão da garagem":emergency?"Emergência":"Crédito bancário"});return {principal:n,remaining:total};
 }
 case "financeConfig":{const cap=customerFinanceLimit762(careerLevel(s));if(!cap.maxPercent)throw Error("Financiamento a clientes liberado no nível 15.");e.finance={enabled:args.enabled==="true"||args.enabled===true,maxPercent:integer(args.maxPercent,1,cap.maxPercent),installments:integer(args.installments,1,cap.installments)};return;}
 case "payCollectionTax":{const n=e.collectionTaxDue||0;if(!n)throw Error("Nenhum IPVA de coleção pendente.");const paid=bankPayment762(s,n,now);charge(s,paid);noteService762(s,"bank",paid,now);e.collectionTaxDue=0;rank64Add(s,"collectionTaxPaid",n);return;}
 case "payMarketing":case "paySalary":{const key=op==="payMarketing"?"marketingDue":"salaryDue",n=e[key]||0;if(!n)throw Error("Nenhuma conta pendente.");const paid=bankPayment762(s,n,now);charge(s,paid);noteService762(s,"bank",paid,now);e[key]=0;if(op==="paySalary")settleStaff762(s,now);addExpense(s,op==="payMarketing"?"Marketing pago":"Salários pagos",paid,now);return;}
 case "payTax":{const n=e.taxDue||0;if(!n)throw Error("Nenhum IPVA pendente.");const paid=bankPayment762(s,n,now);charge(s,paid);noteService762(s,"bank",paid,now);e.taxDue=0;addExpense(s,"IPVA pago",paid,now);return;}
 case "payDebt":{const n=Math.min(s.cash,e.debt);if(n<=0)throw Error("Sem saldo ou dívida.");s.cash-=n;e.debt-=n;if(!e.debt)e.defaultSince=null;return;}
 case "stock":{if(s.ownerUid)throw Error("Use a Bolsa global.");if(careerLevel(s)<20)throw Error("Bolsa liberada no nível 20.");const q=integer(args.quantity,1,1000000),p=stockPrice(args.id,now);if(!p)throw Error("Ação inválida.");const current=e.stocks[args.id]||0;if(args.side==="sell"){if(current<q)throw Error("Ações insuficientes.");e.stocks[args.id]=current-q;s.cash+=round(q*p*.995);}else{charge(s,Math.ceil(q*p*1.005));e.stocks[args.id]=current+q;}return;}
 case "ipo":throw Error("Capital aberto foi descontinuado.");
 case "insurance":{const k=args.id==="transport"?"transportInsured":args.id==="deterioration"?"deteriorationInsured":"insured";if(!e[k]){charge(s,insurancePricing[k]);noteService762(s,"bank",insurancePricing[k]);}e[k]=!e[k];return;}
 case "deterioration":{if(!e.deteriorationInsured||!availableUnit(unit)||unit.condition>25)throw Error("Seguro ativo e condição até 25% necessários.");const cost=round(getItem(unit.modelId).price*(100-unit.condition)/100*.18*.3);charge(s,cost);unit.cost+=cost;unit.service={type:"mechanic",end:now+5*60000};return;}
 case "branch":throw Error("Abra e gerencie filiais no departamento Concessionária.");
 case "warrantyRepair":{const w=e.warranties?.find(v=>v.id===args.id&&v.status==="return");if(!w)throw Error("Garantia indisponível.");const loan=s.inventory.find(u=>u.id===args.loan&&availableUnit(u)&&!u.staffProtected&&!eventOnly(getItem(u.modelId)));if(!loan)throw Error("Selecione um veículo disponível para empréstimo.");if(w.sale901){bankTransfer900(s,-w.value,"Garantia · reparo",w.client);noteService762(s,"workshop",w.value);s.profit-=w.value;}else charge(s,w.value);loan.warrantyLoan=w.id;w.loanId=loan.id;w.status="repair";w.due=now+Math.max(3600000,Math.min(48*3600000,Math.round(w.value/1000)*60000));addExpense(s,"Garantia estendida",w.value,now);return;}
 case "marketPrivacy":{if(!["public","view","presence","hidden"].includes(args.mode))throw Error("Privacidade inválida.");s.marketPrivacy=args.mode;return;}
 case "protectUnit":if(!unit||unit.branchTransfer750)throw Error("Veículo indisponível.");unit.staffProtected=typeof args.protected==="boolean"?args.protected:!unit.staffProtected;return;
 case "staffToggle":if(!s.staff.includes(args.id))throw Error("Funcionário não contratado.");e.staffPaused=e.staffPaused.includes(args.id)?e.staffPaused.filter(x=>x!==args.id):[...e.staffPaused,args.id];return;
 case "staffRuleRemove":{const group=String(args.group||"").slice(0,60);if(Object.hasOwn(e.staffRules,group))delete e.staffRules[group];return;}
 case "staffRule":{const group=String(args.group||"default").slice(0,60);if(group==="__proto__"||group==="constructor")throw Error("Grupo inválido.");e.staffRules[group]=integer(args.margin,-100,1500);return;}
 case "investigate":{const r=s.rivals.find(x=>x.id===args.rival);if(!r?.garage.some(u=>u.modelId===args.id))throw Error("Anúncio indisponível.");const key=r.id+":"+args.id;if(!e.investigations[key]){charge(s,Math.max(500,round(getItem(args.id).price*.003)));const report=historyFor(r.id,args.id),n=hash(key);e.investigations[key]={...report,readyAt:now+(5+n%26)*1000,condition:npcActualCondition(r.id,args.id),ipva:report.quarantine?round(getItem(args.id).price*(1+n%200)):n%3===0?round(getItem(args.id).price*.003):0,licensing:n%3===0?"Pendente":"Regular",stolen:report.factor===0};}return e.investigations[key];}
 case "staffWage":return setStaffWage(s,args.id,args.wage);
 case "salvage":{const settings=s.salvageSettings||{},offer=salvageOffers(s,now,settings).find(x=>x.id===args.id);if(!offer||e.salvage.some(x=>x.offer===offer.id)||ownership762(s,"salvage")<100&&e.salvage.length>=salvageLimit762(careerLevel(s))+(ownership762(s,"salvage",now)>=25?1:0))throw Error("Lote indisponível. Atualize as ofertas.");if(garageCount(s)+api.reservedSlots(s)>=s.capacity)throw Error("Garagem lotada. Libere uma vaga para o restauro.");api.ensureQuota(s,"purchase","salvage");const paid=Math.round(offer.cost*(1-discount762(s,"salvage",now)));charge(s,paid);noteService762(s,"salvage",paid);rank64Add(s,"salvageSpent",paid);api.noteBuy(s,"salvage",getItem(offer.modelId),"salvage",{price:offer.cost,origin:"salvage"});s.purchases++;e.salvage.push(newSalvage({...offer,duration:Math.round(offer.duration*salvageTime767(s,now)),paidCost767:paid},id(),now));return;}
 case "salvageStep":case "part":case "polish":case "restore":return salvageProjectStep808(s,e,args,now);
 case "exhibit":{if(!availableUnit(unit))throw Error("Veículo indisponível.");const expo=nextExhibition(now),start=expo.start,car=getItem(unit.modelId);if(car.brand!==expo.brand)throw Error("Exposição exclusiva da marca "+expo.brand+".");const q=deliveryQuote(car),truckFree=Math.max(now,s.branchTruckBusyUntil750||0,...(s.transportTrips||[]).map(t=>t.returnAt),...e.exhibitions.map(x=>x.returnAt)),duration=Math.min(Math.round(q.duration*(s.freightFactor751||1)),Math.max(0,start-10000-truckFree));if(now>expo.cut||duration<60000||truckFree>=start-10000)throw Error("Inscrições encerradas ou frete não chega a tempo.");if(e.exhibitions.some(x=>x.start===start)||e.exhibitions.filter(x=>x.registered>now-5*H).length>=3)throw Error("Limite de exposições atingido.");if(s.pistons<100)throw Error("100 pistões necessários.");const invited=e.expoInvite===expo.id&&e.mail.some(m=>m.id==="invite-"+expo.id&&m.end>now);charge(s,q.fee*(invited?1:2));s.pistons-=100;const x={...expo,id:id(),unitId:unit.id,registered:now,transportStart:truckFree,arrival:truckFree+duration,start,score:exhibitionScore(unit),returnAt:start+30*60000+duration,done:false};unit.exhibition=x.id;e.exhibitions.push(x);rank64Add(s,"expos");rank64Max(s,"lastExpo",start);rank64Add(s,"expoFreight",q.fee*(invited?1:2));return;}
 case "quota":{const type=args.kind==="purchase"?"purchase":"sale",n=integer(args.quantity,1,25),k=type==="sale"?"quotaSales":"quotaPurchases";const actual=Math.min(n,s[k]||0);if(!actual||s.pistons<actual*15)throw Error("Nada a liberar ou pistões insuficientes.");s.pistons-=actual*15;setQuotaUsed743(s,"physical:"+type,(s[k]||0)-actual);return;}
 case "collectAll":{let count=0;const claimed=new Set(s.claimed||[]);for(let l=1;l<=api.MAX_REWARD_LEVEL&&s.xp>=l*100;l++)for(const premium of (s.pass?[false,true]:[false])){const key=(premium?"p":"f")+l;if(!claimed.has(key)&&missionEligible(l,s)){api.claimReward(s,l,premium);count++;claimed.add(key);}}return count;}
 case "restart":{if(financials(s).net>=0||!e.insolventSince||args.confirm!=="REINICIAR")throw Error("Reinício disponível apenas em insolvência. Confirme digitando REINICIAR.");const fresh=api.newGame(s.name);const medals=[...new Set([...e.medals,"Invencível"])],old={pass:s.pass,club:s.club,superCollector:s.superCollector||false,vipUntil:s.vipUntil||0,vipLevel:s.vipLevel||0,pistons:s.pistons,ownerUid:s.ownerUid||"",passGrants:s.passGrants||[],marchGrants:s.marchGrants||[],vipGrants:s.vipGrants||[],collectorModels:s.collectorModels||[],clubWelcome:!!s.clubWelcome,mailClaims:s.mailClaims||[],noticeClaims:s.noticeClaims||[],eventClaims:s.eventClaims||[],adminEventProgress:s.adminEventProgress||{},eventBaselines:s.eventBaselines||{},syncRevision:s.syncRevision||0,operationReceipts:s.operationReceipts||[]};for(const k of Object.keys(s))delete s[k];Object.assign(s,fresh,old,{tutorialComplete:true,tutorial:99,empire:{...empireState(fresh),medals}});return;}
 case "bulkDismiss":if(activeBulk752(s)){if(args.id&&args.id!==e.bulk.id)throw Error("Pedido alterado.");finishBulk752(s,now);}return;
 case "expoInvite":{const x=nextExhibition(now);if(!e.mail.some(m=>m.id==="invite-"+x.id&&m.end>now))throw Error("Convite expirado.");e.expoInvite=x.id;return;}
 case "bulk":{const b=activeBulk752(s);if(!b||args.id&&args.id!==b.id)throw Error("Pedido indisponível.");const rows=bulkRows752(s,b),selected=rows.map(r=>r.unit);if(selected.length!==5||selected.some(x=>!x))throw Error("Todos os cinco modelos devem estar disponíveis no estoque.");const prices=selected.map((u,i)=>integer(args["price"+i],1,Math.round(getItem(b.models[i]).price*2.5)));const reference=b.models.reduce((n,m)=>n+getItem(m).price,0),total=prices.reduce((n,p)=>n+p,0);if(Math.random()*100>=bulkChance752(total,reference))throw Error("Cliente VIP recusou o lote. Ajuste valores individuais.");if(quotaView743(s,"physical:sale",now).used+5>quotaLimit(s,"physical","sale"))throw Error("Cinco vagas de venda necessárias.");for(let i=0;i<5;i++){const u=selected[i],p=round(prices[i]*1.08);api.ensureQuota(s,"sale");s.inventory=s.inventory.filter(x=>x!==u);s.cash+=p;s.sales++;s.dailySales++;s.weekSales++;s.revenue+=p;s.profit+=p-u.cost;api.noteSale(s,p,u.cost,0,"physical",getItem(u.modelId),{unit:u,price:p,counterparty:b.customer754});if(b.customer754)noteClient72(s,getItem(u.modelId),p,u.cost,{name:b.customer754},now);noteSpecialty(s,getItem(u.modelId));}s.xp+=250;finishBulk752(s,now);return;}
 default:throw Error("Operação inválida.");
 }
}
