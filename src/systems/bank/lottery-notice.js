import {gameNow} from "../../server-clock806.js";
// Presentation and scheduling of in-game announcements. No new Firestore reads,
// timers in the domain or changes to drawing, tickets, odds and rewards.
import {getItem} from "../../catalog.js";
import {BRL,clock,esc,img} from "../../ui.js";
import {icon758} from "../../presentation/icons758.js";
import {day767,drawWindow767,LOTTERIES767,lotteryPool767,lotteryVehicle767} from "./lottery767.js";

const INTERVAL=30*60000,MIN_GAP=60000;
const names={cash:"Sorteio de Caixa",auction:"Sorteio da Casa de Leilões",vehicle:"Sorteio de Veículo Exclusivo"};
const symbols={cash:"cash",auction:"auctions",vehicle:"stock"};
const windows=now=>Object.keys(LOTTERIES767).map(type=>drawWindow767(type,now)).sort((a,b)=>a.end-b.end);
export function lotteryNoticeAllowed768(context){
 return Boolean(context.uid&&context.stage==="game"&&context.complete&&!context.hidden&&!context.branch&&!context.blocked&&
  !["sales","admin","studio","chat"].includes(context.page)&&!context.lotteryPage&&!context.floating&&!context.modal&&!context.negotiating&&!context.swipe&&!context.busy&&!context.pointer&&!context.interacting&&!context.editing&&!context.menu);
}
export function lotteryNoticeDecision768(state={},world={},now=gameNow()){
 const latest=world.lastLottery767,round=windows(now)[0],result=latest&&LOTTERIES767[latest.type]&&latest.id!==state.result;
 if(state.at&&now-state.at<MIN_GAP)return null;
 if(result)return {kind:"result",round:round.id,result:latest.id};
 if(state.round!==round.id||!state.at||now-state.at>=INTERVAL)return {kind:"upcoming",round:round.id,result:state.result||""};
 return null;
}
const hhmm=ms=>new Intl.DateTimeFormat("pt-BR",{timeZone:"America/Sao_Paulo",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(ms).replace(":","h");
const date=ms=>new Intl.DateTimeFormat("pt-BR",{timeZone:"America/Sao_Paulo",day:"2-digit",month:"2-digit"}).format(ms);
const schedule=(ms,now)=>(day767(ms)===day767(now)?"Hoje":day767(ms)===day767(now)+1?"Amanhã":date(ms))+" às "+hhmm(ms)+" BRT";
export function lotteryNoticeData768(s={},world={},now=gameNow(),kind="upcoming"){
 const latest=world.lastLottery767;
 const hasResult=kind==="result"&&latest&&LOTTERIES767[latest.type];
 const jackpot=Boolean(hasResult&&latest.rollover>0),winner=Boolean(hasResult&&!jackpot&&latest.winnerName);
 const next=hasResult?windows(now).find(w=>w.type===latest.type):windows(now)[0],type=next.type,c=LOTTERIES767[type],draw=s.lottery767View?.[next.id],head=s.lottery767View?.[s.lottery767Heads?.[type]];
 const pending=Boolean(head?.status==="open"&&head.end<=now);
 const confirmed=draw?.status==="open"&&!pending;
 const previous=world.lottery767Results?.[type]||(latest?.type===type?latest:null);
 const fund=type==="auction"?Math.max(0,Number(world.lotteryAuctionFund767)||0):0;
 const amount=winner&&type!=="vehicle"?Math.max(0,Number(latest.prize)||0):
  (confirmed?lotteryPool767(draw):c.base+Math.max(0,Number(previous?.rollover)||0))+fund;
 const car=type==="vehicle"?getItem(winner?latest.carId:draw?.prizeCarId||lotteryVehicle767(next.end)):null;
 const title=jackpot?"Acumulou!":winner?"Resultado divulgado":pending?"Apuração pendente":confirmed?"Novo sorteio disponível":"Próximo sorteio";
 const label=winner?"Prêmio sorteado":type==="vehicle"?"Grande prêmio":confirmed?"Premiação estimada":"Premiação a partir de";
 const note=jackpot?"O prêmio anterior de "+BRL(latest.rollover)+" foi acumulado para a próxima disputa.":winner?"Vencedor: "+latest.winnerName+". Consulte a loteria para verificar prêmios pendentes.":pending?"A rodada anterior aguarda apuração autorizada.":!confirmed&&type!=="vehicle"?"Inclui a base e o saldo conhecido; 70% dos bilhetes pagos aumentam o prêmio.":"";
 return {type,title,label,name:names[type],icon:symbols[type],jackpot,winner,pending,confirmed,car,amount,c,end:next.end,schedule:schedule(next.end,now),note};
}
export function lotteryNoticeMarkup768(data,now=gameNow()){
 const {type,car,c,end}=data;
 const art=type==="vehicle"?'<div class="lottery-notice-vehicle768">'+(car?img(car):'<div class="lottery-notice-symbol768">'+icon758("stock")+'</div>')+'</div>':'<div class="lottery-notice-symbol768" aria-hidden="true">'+icon758(type==="auction"?"auctions":"trophy")+'</div>';
 const model=car?[car.brand,car.model,car.year].filter(Boolean).join(" "):"Veículo exclusivo";
 const requirement=BRL(c.price)+" · "+(type==="vehicle"?"1 venda realizada no dia":c.cap+" bilhetes por conta");
 const prize=type==="vehicle"?'<div><small>'+esc(data.label)+'</small><strong>'+esc(model)+'</strong><small>Entrega pela cegonha</small></div>'+(car&&Number.isFinite(car.price)?'<div class="lottery-valuation768"><small>Valor de referência</small><b>'+BRL(car.price)+'</b></div>':""):'<div><small>'+esc(data.label)+'</small><strong class="lottery-prize-value768">'+BRL(data.amount)+'</strong><small>Créditos virtuais da Garagem 44K</small></div>';
 return '<aside class="lottery-notice768 '+(data.jackpot?"jackpot768":"")+'" aria-label="Comunicado da loteria" data-lottery-notice768>'+
 '<button type="button" class="lottery-notice-close768" aria-label="Fechar notificação" data-action="lottery-notice-dismiss">×</button>'+
 '<header class="lottery-notice-heading768"><p class="lottery-notice-kicker768">'+icon758("bell")+'44K News · Banco Central</p><h2>'+esc(data.title)+'</h2></header>'+
 '<section class="lottery-notice-prize768"><div class="lottery-notice-type768">'+icon758(data.icon)+esc(data.name)+'</div>'+art+'<div class="lottery-notice-amount768">'+prize+'</div></section>'+
 '<div class="lottery-notice-meta768"><div class="lottery-notice-line768">'+icon758("events")+'<span>Próxima disputa: '+esc(data.schedule)+'</span></div><div class="lottery-notice-line768">'+icon758("ticket")+'<span>Bilhete: '+esc(requirement)+'</span></div><div class="lottery-notice-time768"><small>Tempo restante</small><b aria-live="off" data-countdown="'+end+'">'+clock(end-now)+'</b></div></div>'+
 (data.note?'<p class="lottery-notice-note768">'+esc(data.note)+'</p>':"")+
 '<button type="button" class="btn lottery-notice-open768" data-action="lottery-notice-open">'+icon758("ticket")+'Ir para Loteria</button></aside>';
}
