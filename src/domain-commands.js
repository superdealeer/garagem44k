import {adControl903} from "./systems/sales/marketing903.js";
import {commitDraft902} from "./systems/sales/draft902.js";
import {gameNow} from "./server-clock806.js";
import {workshopCommand761} from "./workshop761.js";
import {setQuotaUsed743} from "./quota743.js";
import {buyerConfig74} from "./buyer74.js";
import {editState73} from "./balance73.js";
import {claimAchievement} from "./official-2026.js";
import {command72} from "./career72.js";
import {barnCommand} from "./barn71.js";
import {contractCommand} from "./contracts71.js";
import {command70,noteUnit70} from "./expansion70.js";
import {advanceTransport} from "./transport.js";
import {eventOnly} from "./admin-events.js";
import {empireCommand,availableUnit} from "./empire.js";
import { startResearch } from "./progression.js";
/* API de domínio simulada no cliente. Regras Firestore protegem UID e papel, não a economia. */
import * as E from "./engine.js";
import { getItem,cars,packs } from "./catalog.js";
import { toggleFavorite } from "./vehicle-cards.js";
import { ensureQuota,noteBuy,noteSale,refreshLimits,updateEventBaselines } from "./beta.js";
const id=v=>{if(typeof v!=="string"||!v||v.length>100||v.includes("/"))throw Error("Identificador inválido.");return v;};
const name=v=>{const t=String(v||"").trim().slice(0,50);if(!t)throw Error("Informe o nome.");return t;};
const amount=v=>{const n=Number(v);if(!Number.isSafeInteger(n)||n<0||n>1e12)throw Error("Valor inválido.");return n;};
export const privileged=role=>["admin","gm","mod"].includes(role);
export const staffRole=role=>["admin","gm"].includes(role);
export const sanitizeName=name;
const cosmetics={skin:["Vermelho Competição","Preto Fosco","Azul Oceano","Branco Pérola"],decor:["Iluminação industrial","Piso oficina","Lounge executivo","Painel clássico"]};
export function execute(s,command,args={},role=null){
  refreshLimits(s);updateEventBaselines(s);
  switch(command){
   case "career72":if(args.op==="tuneCash")throw Error("Use a Oficina e Estética para preparar o veículo.");return command72(s,args,{sell:E.sellCareer72,ensureSale:E.ensureSale72,noteQuota:E.noteQuota72,tuneCash:E.tuneCash72});
   case "barn71":return barnCommand(s,args,gameNow(),E);
   case "brandContract":return contractCommand(s,args);
   case "expansion70":return command70(s,args,gameNow(),E);
   case "seenDeliveries":{const seen=new Set(Array.isArray(args.ids)?args.ids:[]);s.deliveryUnread=(s.deliveryUnread||[]).filter(x=>!seen.has(x));return true;}
   case "empire":return empireCommand(s,args,{...E,ensureQuota,noteBuy,noteSale});
   case "refresh":if(!s.tutorialComplete)s.proposals=[];E.fillProposals(s);return true;
   case "reject":return E.discard(s,id(args.id));
   case "accept":return E.acceptProposal(s,id(args.id)).id;
   case "selectUnit":return E.selectNegotiationUnit(s,id(args.id),id(args.unit)).id;
   case "negotiate":if(args.prepare902===true)commitDraft902(s,id(args.id),args);return E.negotiate(s,id(args.id),amount(args.amount),args.trade===true,false,{acceptCurrent:args.acceptCurrent===true,boost:args.boost===true,superSale:args.superSale===true,finance:args.finance===true,down:Number(args.down),installments:Number(args.installments),warranty:args.warranty===true,tuningStage:Number(args.tuningStage)||0,paintModel:args.paintModel?id(args.paintModel):"",delivery:args.delivery===true,dealerFinanceParts:Number(args.dealerFinanceParts)||0,detranCoverage:Number(args.detranCoverage)||0,detranMask:args.detranMask==null?undefined:Number(args.detranMask)});
   case "closeChat":return E.closeChat(s,id(args.id));
   case "chat":return E.chatMessage(s,id(args.id),String(args.text||"").slice(0,300));
   case "contact":return E.contactListing(s,id(args.rival),id(args.id)).id;
   case "ad":return E.publishAd(s,id(args.id),id(args.plan),amount(args.asking),gameNow(),args.reach,args.target)?.id||null;
   case "adControl903":return adControl903(s,id(args.id),id(args.op),args.budget);
   case "buyerConfig74":return buyerConfig74(s,args);
   case "salvageSale761":return E.sellRestored761(s,id(args.id));
   case "workshop761":return workshopCommand761(s,{...args,id:id(args.id)});
   case "paint74":return workshopCommand761(s,{op:"paint",id:id(args.id),model:id(args.model)});
   case "buy":return Number(args.quantity||1)>1?E.buyBatch762(s,[{id:id(args.id),quantity:amount(args.quantity),financeParts:Number(args.financeParts)||0}]):E.buyCar(s,id(args.id),args.color,Number(args.financeParts)||0);
   case "buyBatch762":return E.buyBatch762(s,(Array.isArray(args.items)?args.items:[]).map(x=>({id:id(x.id),quantity:amount(x.quantity),financeParts:Number(x.financeParts)||0})),{partial:args.partial===true||args.partial==="true"});
   case "repair":{const result=E.repair(s,id(args.id));noteUnit70(s.inventory.find(u=>u.id===args.id),"Oficina solicitada");return result;}
   case "clean":{const result=E.cleanCar(s,id(args.id));noteUnit70(s.inventory.find(u=>u.id===args.id),"Estética solicitada");return result;}
   case "tune":throw Error("Use a Oficina e Estética para preparar o veículo.");
   case "convertFragments":return E.convertFragments(s,id(args.id),amount(args.amount));
   case "activateVIP":return E.unlockVIP(s,amount(args.level));
   case "auction":return E.listAuction(s,id(args.id));
   case "bid":return E.bidAuction(s,id(args.id),args.autoMinimum===true?0:amount(args.amount),gameNow(),args.autoMinimum===true);
   case "upgrade":return E.upgrade(s);
   case "staff":if(s.ownerUid)throw Error("Gerencie vagas individuais no painel de funcionários.");return s.staff.includes(args.id)?E.fire(s,id(args.id)):E.hire(s,id(args.id));
   case "bills":return E.payBills(s);
   case "event":return E.claimEvent(s,id(args.id));
   case "garageStyle":{if(!(s.vipUntil>gameNow()))throw Error("Passe VIP necessário.");const options={floor:["Concreto","Cerâmica grafite","Mármore"],walls:["Grafite","Painel madeira","Branco gelo"],light:["Neutro","Neon azul","Dourado"],furniture:["Minimalista","Lounge","Exposição"]};const idx=options[args.key]?.indexOf(args.id)??-1;if(idx<0)throw Error("Opção inválida.");s.garageStyle??={};s.garageOwned??=[];const k=args.key+":"+idx;if(!s.garageOwned.includes(k)){const cost=idx*150;if(s.pistons<cost)throw Error("Pistões insuficientes.");s.pistons-=cost;s.garageOwned.push(k);}s.garageStyle[args.key]=args.id;return true;}
   case "research":return startResearch(s,id(args.id));
   case "undo":return E.undoDiscard(s);
   case "autoSales":if(!s.club)throw Error("Super Concessionária necessária.");s.autoSales=!!args.enabled;return s.autoSales;
   case "purchasePack":return E.buyPack(s,id(args.id));
   case "contactBroadcast":throw Error("Megafone descontinuado.");
   case "pack":if(role!=="admin")throw Error("Solicite o pacote pelo WhatsApp.");return E.simPurchase(s,id(args.id));
   case "redeem":return E.redeemPistons(s,amount(args.amount));
   case "cosmetic":case "equip":{
    const opts=cosmetics[args.type];if(!opts||!opts.includes(args.id))throw Error("Item inválido.");
    return command==="equip"?E.equipCosmetic(s,args.type,args.id):E.cosmetic(s,args.type,args.id,(opts.indexOf(args.id)+1)*2000);
   }
   case "achievement73":return claimAchievement(s,id(args.id));
   case "reward":return E.claimReward(s,amount(args.level),args.premium===true);
   case "collectible":return E.buyCollectible(s,id(args.id));
   case "sellCollectible":return E.sellCollectible(s,id(args.id));
   case "rename":s.name=name(args.name);return s.name;
   case "favorite":if(!cars.some(c=>c.id===args.id))throw Error("Veículo inválido.");return toggleFavorite(s,args.id);
   default:throw Error("Comando não autorizado.");
  }
}
export function adminEdit(s,args,role){
 if(!staffRole(role))throw Error("Permissão insuficiente.");
 if(args.operation.startsWith("admin")&&role!=="admin")throw Error("Somente administrador.");
 switch(args.operation){
  case "adminScalar73":return editState73(s,args.path,args.value);
  case "adminQuota":{const channel=String(args.channel),type=String(args.type);if(!["physical","marketplace","auction","finance","salvage"].includes(channel)||!["sale","purchase"].includes(type)||channel==="finance"&&type!=="sale")throw Error("Canal inválido.");const used=amount(args.used),limit=amount(args.limit);if(limit>100000||used>100000)throw Error("Limites fora da faixa.");s.adminQuotaLimits??={};s.adminQuotaLimits[channel+":"+type]=limit;setQuotaUsed743(s,channel+":"+type,used);return;}
  case "adminUnit":{const u=s.inventory.find(u=>u.id===args.unit);if(!u||u.branchTransfer750)throw Error("Unidade indisponível ou em transferência.");const condition=amount(args.condition),cleanliness=amount(args.cleanliness);if(condition>100||cleanliness>100)throw Error("Percentual inválido.");Object.assign(u,{condition,cleanliness,cost:amount(args.cost)});if(args.protected==="yes"||args.protected==="no")u.staffProtected=args.protected==="yes";return;}
  case "adminBills":{s.bills=amount(args.bills);s.empire??={};for(const k of ["marketingDue","salaryDue","debt","taxDue","collectionTaxDue"])s.empire[k]=amount(args[k]);return;}
  case "adminVip":{const tier=amount(args.tier),days=amount(args.days);if(tier<1||tier>3||days>3650)throw Error("VIP inválido.");const now=gameNow();s.vipHistory??=[];if(s.vipHistory.length)s.vipHistory.at(-1).end=Math.min(now,s.vipHistory.at(-1).end);s.vipLevel=tier;s.vipStartedAt=now;s.vipUntil=days?now+days*86400000:0;s.vip=!!days;if(days)s.vipHistory.push({start:now,end:s.vipUntil});s.vipHistory=s.vipHistory.slice(-12);if(days)E.grantPassCars(s);return;}
  case "adminSalvageRemove":{const list=s.empire?.salvage||[];const i=list.findIndex(v=>v.id===args.item);if(i<0)throw Error("Projeto inexistente.");list.splice(i,1);return;}
  case "pack":return E.simPurchase(s,id(args.pack));
  case "completeTransport":{const t=(s.transportTrips||[]).find(x=>x.id===args.trip);if(!t||t.delivered)throw Error("Viagem indisponível.");if(t!==s.transportTrips.find(x=>!x.delivered))throw Error("Conclua a primeira viagem da fila.");t.arrival=gameNow();advanceTransport(s,gameNow());return;}
  case "resources":for(const k of ["cash","pistons","fragments","level","capacity","xp","score","megaphones","ipvaTokens","superTokens","vipPoints","tuningParts"])if(args[k]!==""&&args[k]!=null)s[k]=amount(args[k]);s.capacity=Math.max(s.capacity,s.inventory.length+E.reservedSlots(s));return;
  case "addCar":{const c=getItem(id(args.model));if(!cars.includes(c)||(eventOnly(c)&&role!=="admin"))throw Error("Modelo exclusivo de eventos ou inválido.");const n=amount(args.quantity);if(n<1||n>50)throw Error("Quantidade entre 1 e 50.");for(let i=0;i<n;i++)E.deliverGrant(s,c,"Entrega administrativa",gameNow(),role==="admin"&&args.delivery!=="transport");s.capacity=Math.max(s.capacity,s.inventory.length+E.reservedSlots(s));return;}
  case "removeCar":{const idx=s.inventory.findIndex(u=>u.id===args.unit);if(idx<0||s.inventory[idx].branchTransfer750)throw Error("Unidade indisponível ou em transferência.");s.inventory.splice(idx,1);E.fillProposals(s);return;}
  case "rename":s.name=name(args.name);return;
  case "vip":s.vipLevel=3;if(s.vipUntil>gameNow())throw Error("VIP já ativo. Revogue antes de conceder novo período.");s.vipStartedAt=gameNow();s.vipUntil=s.vipStartedAt+30*86400000;s.vipHistory??=[];s.vipHistory.push({start:s.vipStartedAt,end:s.vipUntil});s.vipHistory=s.vipHistory.slice(-12);s.vip=true;E.grantPassCars(s);return;
  case "revokeVip":if(s.vipHistory?.length)s.vipHistory.at(-1).end=Math.min(s.vipHistory.at(-1).end,gameNow());s.vipUntil=0;s.vip=false;return;
  default:throw Error("Operação inválida.");
 }
}
export function transferVehicle(seller,buyer,unitId,price){
 ensureQuota(seller,"sale");ensureQuota(buyer,"purchase");price=amount(price);if(price===0)throw Error("Preço precisa ser positivo.");
 const i=seller.inventory.findIndex(u=>u.id===unitId);if(i<0)throw Error("Veículo indisponível.");const u=seller.inventory[i];if(!availableUnit(u))throw Error("Veículo reservado.");
 if(buyer.cash<price||buyer.inventory.length+E.reservedSlots(buyer)>=buyer.capacity)throw Error("Comprador sem saldo ou vagas.");
 seller.inventory.splice(i,1);buyer.inventory.push({...u,cost:price,purchaseCost74:price,detranSpent765:0,origin765:"marketplace",acquired:gameNow()});
 buyer.cash-=price;seller.cash+=price;seller.sales++;seller.dailySales++;seller.weekSales++;buyer.purchases++;buyer.xp+=20;seller.xp+=75;
 seller.revenue+=price;seller.profit+=price-u.cost;noteSale(seller,price,u.cost,0,"marketplace",getItem(u.modelId),{unit:u,price,counterparty:buyer.ownerUid});noteBuy(buyer,"marketplace",getItem(u.modelId),"marketplace",{unit:u,price,origin:"marketplace",counterparty:seller.ownerUid});E.fillProposals(seller);E.fillProposals(buyer);return u;
}
