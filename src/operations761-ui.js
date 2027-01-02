import {gameNow} from "./server-clock806.js";
import {quotaView743,quotaInterval751} from "./quota743.js";
import {quotaLimit,channelGoal761,quotaReserved761} from "./beta.js";
import {esc,btn,BRL,img,clock} from "./ui.js";
import {getItem} from "./catalog.js";
import {availableUnit} from "./empire.js";
import {vehicleValue} from "./official-2026.js";
export const CHANNELS761={physical:["Pátio presencial","sales"],marketplace:["Marketplace","chat"],auction:["Leilão","auctions"],salvage:["Ferro-velho","salvage"]};
export function quotaAlternatives761(s,channel="physical",type="sale"){
 return '<div class="quota-next761">'+Object.entries(CHANNELS761).filter(([k])=>k!==channel).map(([k,[label,page]])=>{const q=quotaView743(s,k+":"+type);return btn(label+" · "+Math.max(0,quotaLimit(s,k,type)-q.used-quotaReserved761(s,k,type))+" livres","nav",'data-page="'+page+'"',"outline");}).join("")+'</div>';
}
export function operationPanel761(s,channel,now=gameNow()){
 const [title]=CHANNELS761[channel]||CHANNELS761.physical,states=["purchase","sale"].map(type=>({type,...quotaView743(s,channel+":"+type,now),reserved:quotaReserved761(s,channel,type),limit:quotaLimit(s,channel,type),...channelGoal761(s,channel,type,now)}));
 const full=states.find(x=>x.used+x.reserved>=x.limit);
 if(channel==="physical"&&!full)return "";
 return '<section class="quota-stop761 '+(full?"quota-full761":"")+'"><h3>'+esc(full?"Cota de "+(full.type==="purchase"?"compras":"vendas")+" atingida":title+" · Operação")+'</h3><div class="quota-rows761">'+states.map(q=>'<div class="quota-item744" data-quota-key="'+channel+":"+q.type+'" data-quota-reserved761><span class="quota-count744"><span>'+(q.type==="purchase"?"Compras":"Vendas")+'</span><strong>'+(q.used+q.reserved)+' / '+q.limit+'</strong></span><small class="quota-timer744">'+(q.used&&q.next?'Recarga +1 em <span data-countdown="'+q.next+'" data-countdown-format="short">'+clock(q.next-now)+'</span>':"Todas disponíveis")+'</small>'+(q.goal?'<small>Meta diária: '+Math.min(q.progress,q.goal)+'/'+q.goal+(q.progress>=q.goal?" · +25 XP recebidos":" · +25 XP")+'</small>':'')+'</div>').join("")+'</div>'+(full?'<p>Continue em outro departamento enquanto recupera as cotas. Cada canal tem recarga independente.</p>'+quotaAlternatives761(s,channel,full.type):'<small>Recarga base de 8 min · redução por carreira, VIP e rede quando aplicável.</small>')+'</section>';
}
export function restoredSale761(s){const list=s.inventory.filter(u=>u.salvage&&availableUnit(u)&&!u.branchTransfer750&&!s.chat.some(c=>c.status==="open"&&c.unitId===u.id));return '<section class="quota-stop761"><h3>Revenda de restaurados</h3><p>Venda direta por 92% da avaliação atual, usando apenas as cotas do ferro-velho.</p>'+(list.length?'<div class="workshop-jobs761">'+list.slice(0,30).map(u=>{const c=getItem(u.modelId),price=Math.round(vehicleValue(c,u.condition,u.tuning)*.92);return '<article class="workshop-job761"><div class="workshop-thumb761">'+img(c)+'</div><div><b>'+esc(c.model)+'</b><small>'+BRL(price)+' · margem '+BRL(price-u.cost)+'</small>'+btn("Vender ao ferro-velho","salvage-sale761",'data-id="'+esc(u.id)+'"',"outline")+'</div></article>';}).join("")+'</div>':'<small>Nenhum restaurado disponível no pátio.</small>')+'</section>';}
