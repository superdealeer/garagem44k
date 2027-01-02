import {gameNow} from "../../server-clock806.js";
import {logSeats767} from "../../exchange762.js";
import {currentTruckSeats767,LOG_CHANNELS804,routeCount804,routeLimit804} from "../../transport.js";
import {getItem} from "../../catalog.js";
import {inTransit,transitCount,queueCount,queueLimit762} from "../../transport.js";
import {esc,compactImg,btn,BRL,clock,progress} from "../../ui.js";
export function deliveryBadge(s){return '<span class="transport-indicator">🚛 '+transitCount(s)+'</span>';}
const orderedTrips=s=>[...(s.transportTrips||[])].sort((a,b)=>Number(a.delivered)-Number(b.delivered)||(a.delivered?a.returnAt-b.returnAt:a.arrival-b.arrival));
const destination=t=>t.cargo.some(x=>x.toDetran)?"Detran":"Garagem";
const carrier=t=>t.market?"44K Log":t.manufacturer?"Cegonha "+t.manufacturer:"Cegonha própria";
const countdown=(t,now)=>t?'<span data-countdown="'+t+'">'+clock(t-now)+'</span>':"—";
const date=t=>new Date(t).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"});
export function transportPage(s,now=gameNow()){
 const trips=orderedTrips(s),active=trips.filter(t=>!t.delivered),yard=s.inventory.filter(u=>u.detranYard766).length,own=trips.filter(t=>!t.market&&!t.manufacturer),market=trips.filter(t=>t.market||t.manufacturer),next=[100,400,1000].find(x=>x>(s.purchases||0)),purchases=s.purchases||0;
 return '<section class="transport-status"><div><h2>44K Log — Transportes</h2><p>Próxima entrega do mercado: '+countdown(market.find(t=>!t.delivered)?.arrival,now)+'</p><p>Próxima entrega própria: '+countdown(own.find(t=>!t.delivered)?.arrival,now)+'</p><p>Próxima melhoria: '+(next?'+1 vaga · '+purchases+'/'+next+' compras':'Frota no limite')+'</p></div><div><strong>'+queueCount(s)+'</strong><span>Veículos a caminho</span></div><div><strong>'+trips.filter(t=>t.start<=now&&t.returnAt>now).length+'</strong><span>Viagens em andamento</span></div><div><strong>'+currentTruckSeats767(s)+'/'+(5+logSeats767(s,now))+'</strong><span>Vagas da cegonha própria</span></div></section>'+
 '<section class="panel"><h3>Filas de fornecedores · 44K Log</h3><div class="feature-grid">'+Object.keys(LOG_CHANNELS804).map(k=>'<div><b>'+esc(k)+'</b><p>'+routeCount804(s,k)+' / '+routeLimit804(s,k,now)+' veículos na fila</p></div>').join("")+'</div></section>'+
 '<section class="panel split"><div><b>'+yard+' veículo(s) no Detran</b><small> · fila própria: '+own.filter(t=>!t.delivered).reduce((n,t)=>n+t.cargo.length,0)+'/'+queueLimit762(s)+'</small></div>'+btn("Abrir pátio do Detran","nav",'data-page="detran"',"primary")+'</section>'+
 ((s.deliveryEntitlements?.length||0)?'<p class="panel">'+s.deliveryEntitlements.length+' unidades de benefícios aguardam uma vaga na fila.</p>':"")+
 (trips.length?'<div class="transport-timeline">'+trips.map((t,i)=>{
 const phase=t.delivered?"Retornando":now<t.start?"Carregando":"A caminho",end=t.delivered?t.returnAt:now<t.start?t.start:t.arrival,from=t.delivered?t.arrival:now<t.start?now:t.start;
 const dest=destination(t),origin=t.cargo.some(x=>x.pickup)?"Detran":t.market?t.channel804||"Mercado":t.manufacturer||"Origem";
 return '<article class="panel transport-trip"><header class="split"><div><span class="tag">'+phase+'</span><h3>Viagem '+(i+1)+' · '+esc(carrier(t))+' · '+esc(origin)+' → '+dest+'</h3></div><strong class="transport-clock">'+countdown(end,now)+'</strong></header><div class="route-line"><span>'+esc(t.delivered?dest:origin)+'</span><div>'+progress(Math.max(0,now-from),Math.max(1,end-from))+'</div><span>'+(t.delivered?"Base":dest)+'</span></div><div class="transport-cargo">'+t.cargo.map((x,j)=>{const c=getItem(x.unit.modelId);return '<div class="route-card766 transport-car">'+compactImg(c)+'<div class="route-detail766"><h3>'+esc((c?.brand||"")+" · "+(c?.model||x.unit.modelId))+'</h3><small>'+esc([c?.year,x.unit.color].filter(Boolean).join(" · "))+'</small><dl><dt>Origem</dt><dd>'+esc(x.source)+'</dd><dt>Valor do veículo</dt><dd>'+BRL(x.price??x.unit.purchaseCost74??x.unit.cost??0)+'</dd><dt>Frete</dt><dd>'+BRL(x.fee||0)+'</dd></dl></div><div class="route-slot766"><strong>Slot '+(j+1)+'</strong><small>'+countdown(end,now)+'</small></div></div>';}).join("")+'</div><p class="muted">Entrega: '+date(t.arrival)+' · retorno: '+date(t.returnAt)+'</p></article>';
 }).join("")+'</div>':'<div class="panel transport-empty"><h3>Nenhuma entrega pendente</h3>'+btn("Explorar mercado","nav",'data-page="market"',"primary")+'</div>')+
 ((s.transportHistory||[]).length?'<h2>Últimas entregas</h2><div class="panel">'+s.transportHistory.slice(0,12).map(x=>'<div class="transport-history route-card766">'+compactImg(getItem(x.modelId))+'<div><b>'+esc(getItem(x.modelId)?.model||x.modelId)+'</b><small>'+esc(x.source)+' · '+date(x.at)+'</small></div><span class="tag good">'+esc(x.destination||"Garagem")+'</span></div>').join("")+'</div>':"");
}
