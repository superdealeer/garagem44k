import {gameNow} from "../../server-clock806.js";
import {currentTruckSeats767} from "../../transport.js";
import {transitCount} from "../../transport.js";
import {btn,clock} from "../../ui.js";
const orderedTrips=s=>[...(s.transportTrips||[])].sort((a,b)=>Number(a.delivered)-Number(b.delivered)||a.arrival-b.arrival);
const countdown=(t,now)=>t?'<span data-countdown="'+t+'">'+clock(t-now)+'</span>':"—";
export function transportSummary(s){
 const count=transitCount(s),trip=orderedTrips(s)[0];
 return '<section class="transport-strip"><div><h3>'+count+' veículo'+(count===1?"":"s")+' em transporte</h3><p>'+(trip?trip.delivered?"Cegonha retornando à base":"Próxima entrega · "+countdown(trip.arrival,gameNow()):"Cegonha livre · "+currentTruckSeats767(s)+" vagas por viagem")+'</p></div>'+btn("Acompanhar entregas","nav",'data-page="transport"',"primary")+'</section>';
}
