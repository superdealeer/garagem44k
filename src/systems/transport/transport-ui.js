import {truckSeats762} from "../../progression762.js";
import {getItem} from "../../catalog.js";
import {inTransit,transitCount,queueCount,queueLimit762} from "../../transport.js";
import {esc,compactImg,btn,BRL,clock,progress,head} from "../../ui.js";
export function deliveryBadge(s){return '<span class="transport-indicator">🚛 '+transitCount(s)+'</span>';}
const orderedTrips=s=>[...(s.transportTrips||[])].sort((a,b)=>Number(a.delivered)-Number(b.delivered)||(a.delivered?a.returnAt-b.returnAt:a.arrival-b.arrival));
export function transportSummary(s){
 const count=transitCount(s),trip=orderedTrips(s)[0];
 return '<section class="transport-strip"><div><span class="eyebrow">LOGÍSTICA 44K</span><h3>'+count+' veículo'+(count===1?"":"s")+' em transporte</h3><p>'+(trip?trip.delivered?"Cegonha retornando à base":"Próxima entrega · "+clock(trip.arrival-Date.now()):"Cegonha livre · "+truckSeats762(s.purchases||0)+" vagas por viagem")+'</p></div>'+btn("Acompanhar entregas","nav",'data-page="transport"',"primary")+'</section>';
}
export function transportPage(s,now=Date.now()){
 const trips=orderedTrips(s),pending=inTransit(s);
 const history=s.transportHistory||[];
 return head("Central de logística","Acompanhe suas aquisições do carregamento à garagem.")+
 '<section class="transport-status"><div><span class="eyebrow">CEGONHA 44K</span><h2>'+(trips.length?(trips[0].delivered?"Retorno à base":now<trips[0].start?"Preparando embarque":"Em trânsito"):"Disponível")+'</h2><p>Frota própria: '+truckSeats762(s.purchases||0)+' lugares · fabricante/mercado: 5 · máximo '+queueLimit762(s)+' na fila.</p></div><div><strong>'+queueCount(s)+' / '+queueLimit762(s)+'</strong><span>Veículos aguardando entrega</span></div><div><strong>'+trips.length+'</strong><span>Viagens programadas</span></div></section>'+
 ((s.deliveryEntitlements?.length||0)?'<p class="panel">'+s.deliveryEntitlements.length+' unidades de benefícios aguardam uma vaga na fila.</p>':"")+(trips.length?'<div class="transport-timeline">'+trips.map((t,i)=>{
  const phase=t.delivered?"Retorno":now<t.start?(i?"Na fila":"Carregando"):"A caminho";
  const end=t.delivered?t.returnAt:t.start>now?t.start:t.arrival;
  const from=t.delivered?t.arrival:t.start>now?now:t.start;
  return '<article class="panel transport-trip '+(!i?"current":"")+'"><header class="split"><div><span class="tag">'+esc(phase)+'</span><h3>Viagem '+(i+1)+(t.market?' · Mercado':t.manufacturer?' · '+esc(t.manufacturer):'')+'</h3></div><strong class="transport-clock" data-countdown="'+end+'">'+clock(end-now)+'</strong></header><div class="route-line"><span>Origem</span><div>'+progress(Math.max(0,now-from),Math.max(1,end-from))+'</div><span>'+(t.delivered?"Base":"Garagem")+'</span></div><div class="transport-cargo">'+t.cargo.map(x=>{const c=getItem(x.unit.modelId);return '<div class="transport-car">'+compactImg(c)+'<div><b>'+esc(c?.brand+" "+c?.model)+'</b><small>'+esc(x.source)+'</small><small>'+ (x.fee?BRL(x.fee)+" de frete":"Frete incluído")+'</small></div></div>';}).join("")+(t.cargo.length<(t.capacity||2)?'<div class="transport-empty-slot">'+((t.capacity||2)-t.cargo.length)+' vaga(s) vazia(s)</div>':"")+'</div><p class="muted">Entrega: '+new Date(t.arrival).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"})+' · retorno: '+new Date(t.returnAt).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"})+'</p></article>';
 }).join("")+'</div>':'<div class="panel transport-empty"><h3>Nenhuma entrega pendente</h3><p>As compras especiais e arrematações aparecem aqui.</p>'+btn("Explorar mercado","nav",'data-page="market"',"primary")+'</div>')+
 (history.length?'<h2 class="section-title">Últimas entregas</h2><div class="panel">'+history.slice(0,12).map(x=>'<div class="transport-history">'+compactImg(getItem(x.modelId))+'<div><b>'+esc(getItem(x.modelId)?.model||x.modelId)+'</b><small>'+esc(x.source)+' · '+new Date(x.at).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"})+'</small></div><span class="tag good">Entregue</span></div>').join("")+'</div>':"");
}
