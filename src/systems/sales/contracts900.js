import {gameNow} from "../../server-clock806.js";
import {getItem,cars} from "../../catalog.js";
import {careerLevel} from "../../progression.js";
import {config900,tier900} from "./config900.js";
import {commercial900,available900} from "./motor900.js";
import {bankTransfer900,bankVolume900,salesFees900} from "../bank/account900.js";
import {modelRoot73} from "../../color73.js";
import {acquisition752} from "../../sales752.js";
import {pickupQuote766} from "../../transport.js";
import {detranTax762,importTax762,detranOffer762} from "../../detran762.js";
import {quotaLimit,quotaReserved761} from "../../beta.js";
import {quotaView743} from "../../quota743.js";
import {noteService762} from "../../exchange762.js";
const r=Math.round;
const key=now=>Math.floor((now-10800000)/86400000);
// Price the complete contract before accepting it; the same locked gross
// amounts are transferred at settlement. Fees and costs are shown separately.
export function contractQuote903(s,order){
 const used=new Set();
 return order.items.map((id,i)=>{
  const c=getItem(id),u=s.inventory.find(x=>!used.has(x.id)&&available900(x)&&modelRoot73(x.modelId)===modelRoot73(id));
  if(u)used.add(u.id);
  const sample={modelId:id,cost:c.price,detranYard766:{price:c.price}};const reference=Math.max(c.price,Math.ceil(acquisition752(s,c)*1.20)+detranOffer762(s,sample,4)+detranTax762(sample)+importTax762(sample)+(pickupQuote766(s,sample)?.fee||0));
  const cost=Math.max(reference,u?.cost||0),unit=u||{modelId:id};
  let price=Math.ceil(cost*1.10);
  for(let n=0;n<12;n++){const required=Math.ceil(cost*1.10+salesFees900(s,unit,price).total);if(required<=price)break;price=required;}
  price=Math.max(price,order.quotes903?.[i]?.price||0);
  return {id,price,cost,fees:salesFees900(s,unit,price).total};
 });
}
function quoteOrder903(s,c){
 if(c.quotes903?.length===c.items.length)return;
 c.quotes903=contractQuote903(s,c);c.value=c.quotes903.reduce((n,x)=>n+x.price,0);
 c.bonus=Math.max(c.bonus||0,r(c.value*config900(s).contractBonus));
 if(c.status==="offered")c.deposit=r(Math.min(c.bonus*config900(s).depositBonus,c.value*config900(s).depositLot));
}
export function contracts900(s,now=gameNow()){
 const e=commercial900(s);e.contracts??=[];for(const c of e.contracts)if(c.status==="active"&&c.due<=now){c.status="expired";e.reputation=Math.max(tier900(careerLevel(s)).reputation,e.reputation-2);}
 const day=key(now);if(e.contractDay!==day){e.contractDay=day;e.contracts=e.contracts.filter(c=>c.status==="active").slice(0,5);const t=tier900(careerLevel(s)),cfg=config900(s),stock=[...new Map(s.inventory.filter(available900).map(u=>[modelRoot73(u.modelId),getItem(u.modelId)])).values()].filter(Boolean);if(stock.length){const n=Math.min(3,Math.max(1,Math.floor(careerLevel(s)/25)+1));for(let i=0;i<n;i++){const c=stock[(day+i)%stock.length],group=[c,...stock.filter(x=>x.brand===c.brand&&x.id!==c.id)].slice(0,Math.min(5,1+Math.floor(careerLevel(s)/20)));const value=group.reduce((n,x)=>n+x.price,0),bonus=r(value*cfg.contractBonus);e.contracts.push({id:"order900-"+day+"-"+i,items:group.map(x=>x.id),value,bonus,deposit:r(Math.min(bonus*cfg.depositBonus,value*cfg.depositLot)),status:"offered",title:"Encomenda de "+c.brand});}}}
 for(const c of e.contracts)if(["active","offered"].includes(c.status))quoteOrder903(s,c);
 return e.contracts;
}
export function orderAction900(s,a,api,now=gameNow()){
 const e=commercial900(s),c=contracts900(s,now).find(c=>c.id===a.id);if(!c)throw Error("Encomenda indisponível.");
 if(a.mode==="refuse"&&c.status==="offered"){c.status="refused";return;}
 if(a.mode==="accept"&&c.status==="offered"){bankTransfer900(s,-c.deposit,"Caução de contrato",c.title);c.status="active";c.due=now+24*3600000;return;}
 if(c.status!=="active")throw Error("Contrato não está em andamento.");
 if(a.mode==="cancel"){c.status="cancelled";e.reputation=Math.max(tier900(careerLevel(s)).reputation,e.reputation-2);return;}
 if(a.mode!=="complete")throw Error("Ação inválida.");
 const used=new Set(),units=c.items.map(id=>{const u=s.inventory.find(u=>!used.has(u.id)&&available900(u)&&modelRoot73(u.modelId)===modelRoot73(id)&&!s.chat.some(x=>x.status==="open"&&x.unitId===u.id));if(u)used.add(u.id);return u;});if(units.some(u=>!u))throw Error("Reúna os veículos solicitados.");
 const available=quotaLimit(s,"physical","sale")-quotaView743(s,"physical:sale",now).used-quotaReserved761(s,"physical","sale");
 if(available<units.length)throw Error("Limite de vendas insuficiente para concluir o lote.");
 c.status="done";for(let i=0;i<units.length;i++)api.sellCareer72(s,units[i],c.quotes903[i].price);bankTransfer900(s,c.deposit+c.bonus,"Contrato concluído",c.title);s.profit+=c.bonus;s.revenue+=c.bonus;bankVolume900(s,c.bonus);e.reputation=Math.min(100,e.reputation+2);
}
export function creditDefault900(s,l,now){
 const e=commercial900(s);e.recoveries??=[];const p=config900(s).defaultPolicy,t=tier900(careerLevel(s)),fee=r(Math.max(t.floor,l.remaining*p.seizureFeePct)),condition=Math.max(10,r(l.unit.condition*(1-p.recoveryConditionPenaltyPct)));
 e.recoveries.push({id:l.id,unit:l.unit,client:l.name,status:"default",remaining:l.remaining,retained:l.sale900.entry+l.paid,fee,condition,at:now});s.defaults=(s.defaults||0)+1;s.defaultLoss=(s.defaultLoss||0)+l.remaining;l.remaining=0;
}
export function recover900(s,a,now=gameNow()){
 const x=commercial900(s).recoveries?.find(x=>x.id===a.id);if(!x)throw Error("Contrato não encontrado.");
 if(a.op==="creditSeize900"&&x.status==="default"){x.status="seized";x.seizedAt=now;return;}
 if(a.op!=="creditRedeem900"||x.status!=="seized")throw Error("Acione a busca e apreensão antes de resgatar.");
 const daily=Math.max(100,r(x.fee*.03)),fee=x.fee+daily*Math.max(1,Math.ceil((now-x.seizedAt)/86400000));if(s.inventory.length>=s.capacity)throw Error("Libere uma vaga para a retomada.");
 bankTransfer900(s,-fee,"Detran · resgate",getItem(x.unit.modelId)?.model||"Veículo");noteService762(s,"detran",fee,now);
 const residual=Math.max(0,x.unit.cost-x.retained);s.profit+=residual;const u={...x.unit,cost:residual+fee,condition:x.condition,displayed:false,exhibition:null,service:null,wearAt:now,detranYard766:{at:now,price:residual+fee},detran762:{step:3,steps:3,tax:0,import:0,finish:0},retaken900:true};s.inventory.push(u);x.status="recovered";x.recoveredAt=now;x.recoveryPaid=fee;
}
