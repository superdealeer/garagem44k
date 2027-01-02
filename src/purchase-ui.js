import {dealerTerms762} from "./dealer-credit762.js";
import {priceDelta762} from "./price762-ui.js";
import {brandDiscount,supplierPrice} from "./contracts71.js";
import {licensing} from "./vehicle-groups.js";
import {cars,getItem} from "./catalog.js";
import {purchaseFamily,colorGroup,colorName,variantLocked} from "./variants.js";
import {purchaseBlock,availableAt} from "./season.js";
import {marketListed} from "./market-schedule.js";
import {discount762} from "./exchange762.js";
import {requiresDelivery,deliveryQuote,supplierDelivery760,queueLimit762,queueCount,routeLimit804,routeCount804} from "./transport.js";
import {esc,img,BRL,btn,clock} from "./ui.js";
const canChoose=(c,s)=>!variantLocked(c)&&marketListed(c)&&availableAt(c,s)&&!["Leilão","Supercoleção","Coleção","Em breve"].includes(c.category)&&(!s.tutorialComplete||!purchaseBlock(c,s))&&(c.category!=="CarPass"||s.pass)&&(c.category!=="VIP"||s.vip);
export function purchaseOptions(c,s){
 const list=purchaseFamily(c,cars).filter(x=>canChoose(x,s));
 const groups=[];
 for(const x of list){
  const same=colorGroup(x,list);
  if(!groups.some(g=>g.some(y=>y.id===x.id)))groups.push(same);
 }
 return groups;
}
const itemCard=(c,action,label,s={})=>'<article class="purchase-choice"><div class="purchase-choice-art">'+img(c)+'</div><div><small>'+esc(c.brand)+' · '+c.year+'</small><h3>'+esc(c.model)+'</h3><span>'+esc(c.color||"Arte original")+'</span><div class="purchase-specs"><b>'+esc(c.power||"—")+' cv</b><b>'+esc(c.fuel||"—")+'</b><b>'+esc(c.transmission||"—")+'</b></div><strong>'+ (c.category==="Fragmentos"?c.fragments+' fragmentos':BRL(supplierPrice(s,c)))+'</strong>'+priceDelta762(c,supplierPrice(s,c))+btn(label,action,'data-id="'+esc(c.id)+'"',"primary")+'</div></article>';
export function versionChooser(c,s){
 const groups=purchaseOptions(c,s);if(groups.length<2)return null;
 return '<p>Compare as versões disponíveis. Cada uma tem preço, arte e ficha próprios.</p><div class="purchase-grid">'+groups.map(g=>itemCard(g.find(v=>v.id===c.id)||g[0],"choose-version","Escolher versão"+(g.length>1?" · "+g.length+" cores":""),s)).join("")+'</div>';
}
export function colorChooser(c,s){
 const group=colorGroup(c,purchaseFamily(c,cars)).filter(x=>canChoose(x,s));if(group.length<2)return null;
 return '<p>Escolha a pintura disponível. A imagem corresponde ao veículo cadastrado, não a um efeito de cor.</p><div class="purchase-grid">'+group.map(v=>itemCard(v,"choose-color","Selecionar "+(colorName(v)||"original"),s)).join("")+'</div>';
}
import {fragmentQuote903} from "./garage-evolution.js";
export function purchaseSummary(c,s={},stock=null){
 const price=Math.round(supplierPrice(s,c)*(1+(stock?.scarcity||0))),raw=supplierDelivery760(s,c,price),q=raw?{...raw,fee:Math.round(raw.fee*(1-discount762(s,"log")))}:null,special=!!q,fragment=c.category==="Fragmentos",discount=fragment?0:brandDiscount(s,c);
 return (stock?'<div class="panel"><b>Estoque compartilhado: '+stock.remaining+'/'+stock.capacity+'</b><p>Reposições às 00h e 12h BRT · limite individual diário '+stock.personal+' · escassez +'+Math.round(stock.scarcity*100)+'%</p><p>O preço de cada unidade aumenta conforme as vendas; cotação revalidada ao confirmar. Compras automáticas em fornecedores ficam pausadas enquanto o estoque compartilhado está ativo.</p></div>':"")+'<div class="purchase-summary"><div class="purchase-choice-art">'+img(c)+'</div><h2>'+esc(c.brand+" "+c.model)+'</h2>'+priceDelta762(c,price)+(c.color?'<p>Cor: '+esc(c.color)+'</p>':"")+'<div class="split"><span>'+ (fragment?"Fragmentos do modelo":"Veículo")+'</span><b>'+(fragment?fragmentQuote903(s,c).needed+" peças":BRL(price))+'</b></div>'+(fragment?'<p>Consumo por unidade: '+fragmentQuote903(s,c).specific+' peças específicas + '+fragmentQuote903(s,c).missing+' livres (saldo livre '+fragmentQuote903(s,c).free+').</p>':"")+(discount?'<div class="split"><span>Preço de tabela</span><b>'+BRL(c.price)+'</b></div><div class="split positive"><span>Contrato da marca −'+discount+'%</span><b>−'+BRL(c.price-price)+'</b></div>':"")+(special?'<div class="split"><span>Frete da cegonha</span><b>'+BRL(q.fee)+'</b></div><div class="split"><span>Viagem de ida (após embarque)</span><b>'+clock(q.duration)+'</b></div><p>'+(q.manufacturer?'Cegonha da fabricante: 5 veículos por viagem, frete grátis e 25% menos tempo.':q.toDetran?'44K Log entrega no Detran; após quitar os encargos e documentos, retire com sua própria cegonha. Frete de retirada e taxas serão cobrados separadamente.':q.market?'Cegonha do mercado: entrega expressa.':'Cegonha da concessionária: '+q.capacity+' veículos por viagem.')+' A fila e o retorno podem aumentar o prazo.</p>':'<p>Entrega imediata no estoque.</p>')+(licensing(c,price)?'<div class="split"><span>Licenciamento</span><b>'+BRL(licensing(c,price))+'</b></div>':'')+'<div class="split purchase-total"><strong>Total em dinheiro virtual</strong><strong>'+BRL(price+(special?q.fee:0)+licensing(c,price))+'</strong></div>'+(s.ownerUid&&s.tutorialComplete?'<label>Unidades (total disponível na fila: '+Math.max(0,raw?.channel804?routeLimit804(s,raw.channel804)-routeCount804(s,raw.channel804):queueLimit762(s)-queueCount(s))+')<input type="number" data-buy-quantity762 min="1" max="'+Math.max(1,Math.min(15,raw?.channel804?routeLimit804(s,raw.channel804)-routeCount804(s,raw.channel804):queueLimit762(s)-queueCount(s)))+'" value="1"></label><small>Preço exibido por unidade. Limites, vagas, fragmentos e saldo serão verificados em conjunto.</small>':"")+(s.ownerUid&&dealerTerms762(s).allowed?'<label>Pagamento<select data-buy-finance762><option value="0">À vista</option>'+Array.from({length:dealerTerms762(s).maxParts},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+' parcelas · entrada '+Math.round(dealerTerms762(s).down*100)+'%</option>').join("")+'</select></label><small>Juros totais '+Math.round(dealerTerms762(s).rate*100)+'% sobre o saldo financiado.</small>':"")+'</div>';
}
