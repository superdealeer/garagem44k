import {gameNow} from "../../server-clock806.js";
import {getItem} from "../../catalog.js";
import {esc,BRL,btn,clock} from "../../ui.js";
import {drawWindow767,LOTTERIES767,lotteryPool767,numbers767,day767,newDraw767,lotteryVehicle767} from "./lottery767.js";
import {ownership762} from "./exchange762.js";
const time=t=>new Date(t).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
const action=(label,op,id,extra="",disabled=false)=>btn(label,"empire-action",'data-op="'+op+'" data-id="'+esc(id)+'" '+extra+(disabled?" disabled":""),"primary");
export function lotteryPage767(s,world={},now=gameNow()){
 if(s.branchId750)return '<div class="panel">Participação apenas pela matriz.</div>';
 const view=s.lottery767View||{},uid=s.ownerUid;
 return '<section class="panel"><h2>Loteria do Banco Central</h2><p>Somente dinheiro e bens virtuais, sem conversão em dinheiro real. Bilhetes limitados por conta; 20% queimados e 10% receita do Banco Central. Os sorteios são apurados por uma sessão autorizada, depois do horário de Brasília.</p>'+action("Atualizar sorteios","lotteryRefresh767","all")+'</section>'+Object.entries(LOTTERIES767).map(([type,c])=>{
  const w=drawWindow767(type,now),d=view[w.id]||newDraw767(w),previous=view[s.lottery767Heads?.[type]!==w.id?s.lottery767Heads?.[type]:d.carryFrom||w.previous],entry=d.entries[uid]||{tickets:[],free:0},eligible=type!=="vehicle"||s.lastSaleDay767===day767(now)&&s.salesOnDay767>0,free=ownership762(s,"bank",now)===100&&!entry.free,canBuy=entry.tickets.length<c.cap&&eligible;
  const pending=previous?.status==="open",max=Math.max(0,Math.min(c.cap-entry.tickets.length,Math.floor(s.cash/c.price)));
  const shownPool=lotteryPool767(d)+(type==="auction"?(world.lotteryAuctionFund767||0):0);
  return '<article class="panel bank-card767 lottery-card767"><div class="split"><h2>'+c.name+'</h2><span class="tag">'+(pending?"Apuração anterior pendente":"Inscrições")+'</span></div><div class="bank-due767"><div><small>Premiação '+(type==="vehicle"?"":"estimada")+'</small><h2>'+(type==="vehicle"?esc(getItem(d.prizeCarId)?.model||"Veículo especial"):BRL(shownPool))+'</h2></div><div><small>Sorteio · '+time(w.end)+'</small><b data-countdown="'+w.end+'">'+clock(w.end-now)+'</b></div></div><p>Bilhete '+BRL(c.price)+' · '+entry.tickets.length+'/'+c.cap+' da sua conta · '+d.sold+' emitidos nesta rodada.</p>'+(c.numbers?'<p>4 dezenas de 1 a 30. Sem acerto de quatro dezenas, o prêmio acumula; se houver empate, um bilhete vencedor é sorteado.</p>':"")+(type==="vehicle"?'<p>Exige pelo menos uma venda no dia. '+(eligible?"✓ Requisito atendido":"Venda pendente")+'</p>':"")+(entry.tickets.length?'<p>Seus bilhetes: '+entry.tickets.map(n=>numbers767(n).join(" · ")).join(" | ")+'</p>':"")+action("Comprar bilhete","lotteryBuy767",w.id,'data-batch801="ticket" data-max801="'+Math.max(0,c.cap-entry.tickets.length)+'"',!canBuy||s.cash<c.price||pending)+(max>1?action("Comprar "+max+" bilhetes · "+BRL(max*c.price),"lotteryBuy767",w.id,'data-quantity="'+max+'"',!canBuy||pending):"")+(free?action("Usar bilhete grátis","lotteryBuy767",w.id,'data-free="true"',!canBuy||pending):"")+(previous?.status==="closed"?'<p>Último resultado: '+(previous.winnerName?esc(previous.winnerName):"ACUMULOU! "+BRL(previous.rollover||0))+(previous.prize?" · "+BRL(previous.prize):"")+'</p>':"")+(s.uiRole==="admin"&&pending?action("Apurar sorteio encerrado","lotteryResolve767",previous.id):"")+'</article>';
 }).join("")+'<section class="panel"><h2>Meus prêmios pendentes</h2>'+Object.values(view).filter(d=>d.status==="closed"&&!d.claimed&&d.winner===uid).map(d=>'<div class="bank-row767"><b>'+LOTTERIES767[d.type].name+' · '+(d.carId?"Veículo":BRL(d.prize))+'</b>'+action("Resgatar","lotteryClaim767",d.id)+'</div>').join("")+'</section>';
}
// Public news never claims an exact pool without a current quote. A resolved
// jackpot belongs to its own modality, not whichever draw happens next.
export function lotteryHeadline767(world={},now=gameNow(),view={},resultNotice=false){
 const latest=world.lastLottery767,windows=Object.keys(LOTTERIES767).map(t=>drawWindow767(t,now)).sort((a,b)=>a.end-b.end);
 const resultType=latest&&LOTTERIES767[latest.type]?latest.type:"";
 const next=(resultNotice&&resultType?windows.find(w=>w.type===resultType):windows[0]),c=LOTTERIES767[next.type],draw=view?.[next.id];
 const previous=world.lottery767Results?.[next.type]||(resultType===next.type?latest:null);
 let prize;
 if(next.type==="vehicle")prize="Prêmio: "+(getItem(draw?.prizeCarId||lotteryVehicle767(next.end))?.model||"veículo exclusivo");
 else {
  const fund=next.type==="auction"?(world.lotteryAuctionFund767||0):0;
  const amount=(draw?.status==="open"?lotteryPool767(draw):c.base+Math.max(0,previous?.rollover||0))+fund;
  prize=draw?.status==="open"?"Premiação estimada: "+BRL(amount):"Premiação a partir de "+BRL(amount)+" + 70% dos bilhetes pagos";
 }
 const schedule=c.name+" · "+time(next.end)+" (Brasília)";
 const result=resultType&&latest?.rollover>0?"ACUMULOU! "+LOTTERIES767[resultType].name+" · "+BRL(latest.rollover):resultNotice&&resultType&&latest.winnerName?"Resultado: "+LOTTERIES767[resultType].name+" · "+latest.winnerName:"";
 return {title:result||"Próximo sorteio: "+schedule,description:(result?"Próxima disputa: "+schedule+" · ":"")+prize};
}
