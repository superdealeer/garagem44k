/* Central de vendas e mesa de negociação. Toda regra é importada do motor:
   a interface apenas apresenta estoques, valores e probabilidade. */
import { cars, getItem } from "./catalog.js";
import { compatibleUnits, requestFor, quoteFor, profileFor, negotiationMetrics, IPVA_COST, IPVA_BONUS, worth } from "./engine.js";
import { purchaseBlock } from "./season.js";
import { avatar, btn, compact, BRL, esc, img, head, empty, progress, num } from "./ui.js";

const signed = n => (n>0?"+":"")+n+"%";
const tone = n=>n>=75?"high":n>=45?"medium":"low";
const profileTag = p=>'<span class="deal-profile-tag">'+esc(profileFor(p).title)+'</span>';
const criterion = (symbol,text)=>'<li><span aria-hidden="true">'+symbol+'</span><b>'+esc(text)+'</b></li>';
export function salesDesk(s) {
  const p=s.proposals[0],car=p&&getItem(p.modelId),units=p?compatibleUnits(s,p):[];
  let body="";
  if(p&&car) {
    const req=requestFor(p), sell=p.type==="sell", u=units.find(x=>x.id===p.unitId)||units[0];
    const quote=u?quoteFor(p,u).target:p.target;
    const margin=sell?(u?quote-u.cost:quote-car.price):Math.round(car.price*(p.condition||100)/100)-quote;
    const ask=sell?
      (req.scope==="brand"?"Marca: "+req.brand:req.scope==="category"?"Categoria: "+req.category:req.scope==="fuel"?"Combustível: "+req.fuel:req.scope==="power"?"Potência mínima: "+req.minPower+" cv":req.scope==="any"?"Modelos que atendam ao orçamento":(req.allowAlternatives?"Preferência: ":"")+car.brand+" "+car.model):
      car.brand+" "+car.model;
    const reqs=sell?
      criterion("◷","Ano "+req.minYear+" ou mais novo")+criterion("◇",ask)+criterion("R$","Faixa desejada: "+compact(req.minAmount)+" a "+compact(req.maxAmount)):
      criterion("◇","Oferece "+ask)+criterion("◷","Ano "+car.year+" · condição "+p.condition+"%")+criterion("R$","Oferta inicial: "+compact(p.target));
    body='<div class="sales-swipe-wrap"><div class="swipe-stage"><div class="swipe-ghost"></div>'+
      '<article class="swipe-card client-request-card" id="swipe-card" data-id="'+esc(p.id)+'" tabindex="0" aria-label="Arraste para a esquerda para dispensar, direita para atender.">'+
      '<div class="swipe-stamp" id="swipe-stamp"></div><div class="request-head">'+avatar(p.name)+
      '<div class="request-name"><span class="eyebrow">'+(sell?"CLIENTE · QUER COMPRAR":"CLIENTE · QUER VENDER")+'</span><h2>'+esc(p.name)+'</h2></div>'+profileTag(p)+'</div>'+
      '<section class="request-main"><div class="request-criteria"><div class="request-label">'+(sell?"O que o cliente procura":"Veículo oferecido")+'</div><ul>'+reqs+'</ul>'+
      (sell&&p.exactBonus?'<p class="request-trade">Bônus de modelo exato: +'+p.exactBonus+'%</p>':'')+(p.tradeId?'<p class="request-trade">Aceita troca: '+esc(getItem(p.tradeId).model)+' · '+compact(p.tradeValue)+'</p>':'')+'</div>'+
      (!sell?'<div class="request-vehicle">'+img(car)+'</div>':'')+'</section>'+
      '<div class="request-insights"><div><span class="'+(margin>=0?"positive":"negative")+'">'+(margin>=0?"Margem positiva":"Margem negativa")+'</span><strong>'+compact(margin)+'</strong><small>'+(sell?"Lucro estimado":"Diferença para referência")+'</small></div><div><span>Perfil do cliente</span><strong>'+esc(profileFor(p).title)+'</strong><small>'+esc(profileFor(p).detail)+" · Calote "+(p.defaultRisk||0)+"%"+'</small></div><div><span>'+(sell?"Disponibilidade":"Condição")+'</span><strong>'+(sell?units.length+(units.length===1?" compatível":" compatíveis"):p.condition+"%")+'</strong><small>'+(sell?"Veículos em estoque":"Estado do veículo")+'</small></div></div></article></div>'+
      (sell&&!units.length?'<div class="panel missing-stock"><h3>Sem estoque compatível</h3><p>Adquira o modelo solicitado ou procure outro que satisfaça o pedido. O cliente permanece na fila.</p><div class="split">'+btn("Buscar "+esc(car.model),"find-car",'data-id="'+esc(car.id)+'"',"primary")+btn("Ver leilão","nav",'data-page="auctions"',"outline")+'</div>'+(cars.filter(v=>v.id!==car.id&&(req.scope!=="model"||req.allowAlternatives&&v.category===req.category)&&v.year>=req.minYear&&(!req.brand||req.scope!=="brand"||v.brand===req.brand)&&(!req.category||req.scope!=="category"||v.category===req.category)&&(!req.fuel||v.fuel===req.fuel)&&(!req.minPower||v.power>=req.minPower)&&v.price>=req.minAmount&&v.price<=req.maxAmount&&!purchaseBlock(v,s)).slice(0,3).map(v=>btn(esc(v.brand+" "+v.model)+" · "+compact(v.price),"find-car",'data-id="'+esc(v.id)+'"',"outline small")).join(""))+'</div>':'')+
      '<div class="deal-swipe-controls"><button class="btn outline dismiss-deal" data-action="reject" data-id="'+esc(p.id)+'" aria-label="Dispensar cliente"><span aria-hidden="true">×</span> Dispensar</button><span>Arraste para decidir</span><button class="btn primary attend-deal" data-action="accept" data-id="'+esc(p.id)+'" '+(sell&&!units.length?'disabled':'')+' aria-label="Atender cliente"><span aria-hidden="true">✓</span> Atender</button></div></div>';
  } else body=empty("Sem propostas","Atualize a fila para encontrar clientes.",btn("Buscar clientes","refresh-proposals","","primary"));
  return head("Central de vendas","",btn("Novas propostas","refresh-proposals","","outline"))+
    '<div class="sales-stage"><section class="sales-goal"><div><div class="goal-label"><b>Meta de 50 vendas</b><span>'+num(Math.min(s.sales,50))+' / 50</span></div>'+progress(s.sales,50)+'</div>'+
    btn("Ver eventos","nav",'data-page="events"',"outline")+'</section>'+
    '<div class="sales-queue"><span>'+s.proposals.length+' propostas na fila</span><button class="text-button" data-action="nav" data-page="chat">Conversas abertas ('+s.chat.filter(c=>c.status==="open").length+')</button></div>'+
    body+'<div class="sales-kpis"><div><small>Patrimônio</small><b>'+compact(worth(s))+'</b></div><div><small>Lucro acumulado</small><b>'+compact(s.profit)+'</b></div><div><small>Estoque</small><b>'+s.inventory.length+' / '+s.capacity+'</b></div></div></div>';
}
function stockOptions(s,c) {
  const car=getItem(c.modelId);
  if(c.type==="buy") return '<div class="deal-stock-item selected"><div class="deal-stock-art">'+img(car)+'</div><div><strong>'+esc(car.brand+" "+car.model)+'</strong><small>'+car.year+' · '+c.condition+'% de condição</small><small>Oferta do vendedor: '+compact(c.offer)+'</small></div></div>';
  const units=compatibleUnits(s,c);
  if(!units.length) return '<p class="deal-empty">Nenhum veículo compatível no estoque.</p>';
  return [...units].sort((a,b)=>Number(b.id===c.unitId)-Number(a.id===c.unitId)).map(u=>{
    const v=getItem(u.modelId), q=quoteFor(c,u), selected=c.unitId===u.id;
    const value=selected?c.offer:q.target, margin=value-u.cost;
    return '<button type="button" class="deal-stock-item '+(selected?"selected":"")+'" data-action="deal-unit" data-id="'+esc(c.id)+'" data-unit="'+esc(u.id)+'" aria-pressed="'+selected+'"><div class="deal-stock-art">'+img(v)+'</div><span class="deal-stock-text"><strong>'+esc(v.brand+" "+v.model)+' <small>'+v.year+'</small></strong><small>Custo: '+compact(u.cost)+' · '+u.condition+'% de condição</small><small>Oferta: <b '+(selected?'data-unit-price':'')+'>'+compact(value)+'</b> · <b class="'+(margin>=0?"positive":"negative")+'" '+(selected?'data-unit-margin':'')+'>'+compact(margin)+'</b> de margem</small></span><span class="deal-stock-check" aria-hidden="true">'+(selected?"✓":"")+'</span></button>';
  }).join("");
}
export function negotiationDesk(s,c,{inline=false}={}) {
  const car=getItem(c.modelId), sell=c.type==="sell", amount=c.offer,
    trade=!!c.trade&&!!c.tradeId&&sell, m=negotiationMetrics(s,c,amount,false,trade),
    min=Math.max(1,Math.min(Math.floor(c.target*.72),amount)), max=Math.min(car.price*15,Math.max(Math.ceil(c.target*1.38),amount)),
    attrs='data-id="'+esc(c.id)+'"';
  return '<div class="deal-desk '+(inline?"deal-inline":"")+'" data-deal-id="'+esc(c.id)+'">'+
    '<div class="deal-form"><div class="deal-section-head"><h3>'+(sell?"Escolha no estoque":"Veículo do vendedor")+'</h3>'+btn("Mercado","market-tab-go",'data-tab="all"',"ghost small")+'</div><div class="deal-stock-list">'+stockOptions(s,c)+'</div>'+
    '<div class="deal-amount"><label for="offer-input">Sua proposta <b data-deal-formatted>'+compact(amount)+'</b></label><div class="deal-amount-row"><input id="offer-input" data-deal-input type="number" inputmode="numeric" min="1" max="'+car.price*15+'" step="1" value="'+amount+'" aria-label="Valor da proposta em reais"><span data-deal-delta class="deal-delta">'+signed(m.delta)+'</span></div><div class="deal-amount-caption"><span>Oferta inicial</span><b>'+compact(c.target)+'</b></div>'+
    '<input id="offer-slider" data-deal-slider type="range" min="'+min+'" max="'+Math.max(min+1,max)+'" step="1" value="'+amount+'" aria-label="Ajustar proposta">'+
    '<div class="deal-presets">'+[[-5,"−5%"],[0,"Inicial"],[16,"+16%"]].map(([delta,label])=>'<button type="button" class="btn outline small" data-action="deal-preset" data-id="'+esc(c.id)+'" data-value="'+Math.max(1,Math.round(c.target*(1+delta/100)))+'">'+label+'</button>').join("")+'</div></div>'+
    '<div class="deal-mobile-preview"><div><small>Chance de fechar</small><strong data-mobile-chance>'+m.probability+'%</strong></div><div><small>'+m.label+'</small><strong data-mobile-margin class="'+(m.margin>=0?"positive":"negative")+'">'+compact(m.margin)+'</strong></div></div>'+
    (sell&&c.tradeId?'<label class="deal-toggle"><input type="checkbox" id="trade-check" data-deal-trade '+(trade?"checked":"")+'><span><b>Aceitar veículo de entrada</b><small>'+esc(getItem(c.tradeId).model)+' · '+compact(c.tradeValue)+'</small></span></label>':'')+
    (sell?'<label class="deal-toggle deal-ipva"><input type="checkbox" data-deal-boost '+((s.ipvaTokens||0)<1&&s.pistons<IPVA_COST?"disabled":"")+'><span><b>Bônus IPVA pago <em>+'+IPVA_BONUS+' p.p.</em></b><small>'+(s.ipvaTokens>0?s.ipvaTokens+" bônus disponíveis":IPVA_COST+" pistões por tentativa")+'</small></span></label>':'')+
    (sell?'<label class="deal-toggle deal-super"><input type="checkbox" data-deal-super '+((s.superTokens||0)<1?"disabled":"")+'><span><b>⚡ Super Venda <em>2× recebimento</em></b><small>'+num(s.superTokens||0)+' disponíveis · consumida na tentativa</small></span></label>':'')+
    (sell?'<p class="deal-risk-text">Risco de pagamento parcial: '+(c.defaultRisk||0)+'% · teto do cliente: '+compact(c.ceiling)+'</p>':'')+
    (c.attempts>0?'<div class="deal-reply"><b>Última resposta</b><p>'+esc(c.messages.filter(x=>x.by==="npc").at(-1)?.text||"")+'</p></div>':'')+'</div>'+
    '<aside class="deal-outcome" data-deal-tone="'+tone(m.probability)+'"><div class="deal-outcome-top">'+profileTag(c)+'<span>'+esc(profileFor(c).detail)+'</span></div><div class="deal-probability"><span>CHANCE DE FECHAR</span><strong id="chance-value" data-deal-chance>'+m.probability+'%</strong>'+
    '<div class="deal-chance-track" role="progressbar" aria-label="Chance estimada de fechar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+m.probability+'">'+Array.from({length:12},(_,i)=>'<i style="--fill:'+Math.max(0,Math.min(100,(m.probability/100*12-i)*100))+'%"></i>').join("")+'</div><small data-deal-risk>'+(m.probability>=75?"Alta chance":m.probability>=45?"Chance moderada":"Baixa chance")+'</small></div>'+
    '<div class="deal-metrics"><div><span>'+m.label+'</span><b data-deal-margin class="'+(m.margin>=0?"positive":"negative")+'">'+compact(m.margin)+'</b></div><div><span>'+(sell?"Recebimento em dinheiro":"Total a pagar")+'</span><b data-deal-cash>'+compact(m.cash)+'</b></div></div>'+
    btn("Enviar contraproposta","negotiate",attrs,"primary deal-submit")+btn("Aceitar oferta do cliente","accept-price",attrs,"outline")+
    '<div class="deal-secondary">'+(inline?"":btn("Abrir conversa","deal-chat",attrs,"ghost small"))+btn("Encerrar negociação","close-chat",attrs,"ghost small")+'</div></aside></div>';
}
export function chatDealSummary(s,c) {
  if(c.status!=="open")return '<aside class="negotiate deal-chat-summary"><h3>'+(c.status==="done"?"Negócio concluído":"Negociação encerrada")+'</h3><p class="muted">'+(c.status==="done"?"Estoque e caixa atualizados.":"Este cliente não está mais negociando.")+'</p>'+btn("Voltar às vendas","nav",'data-page="sales"',"outline")+'</aside>';
  const m=negotiationMetrics(s,c,c.offer,false,c.trade);
  if(!s.tutorialComplete&&s.tutorial===2) return '<aside class="negotiate deal-tutorial">'+negotiationDesk(s,c,{inline:true})+'</aside>';
  return '<aside class="negotiate deal-chat-summary"><div class="eyebrow">NEGOCIAÇÃO</div><h2>Oferta atual</h2><strong class="chat-deal-price">'+compact(c.offer)+'</strong><div class="chat-deal-stats"><div><small>Chance estimada</small><b>'+m.probability+'%</b></div><div><small>'+m.label+'</small><b class="'+(m.margin>=0?"positive":"negative")+'">'+compact(m.margin)+'</b></div></div>'+btn("Negociar preço","deal-open",'data-id="'+esc(c.id)+'"',"primary")+btn("Encerrar conversa","close-chat",'data-id="'+esc(c.id)+'"',"ghost")+'</aside>';
}
