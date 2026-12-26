import {financeConfig} from "./final-2026.js";
import {careerLevel} from "./progression.js";
import {launchBanner} from "./launch-ui.js";
/* Central de vendas e mesa de negociação. Toda regra é importada do motor:
   a interface apenas apresenta estoques, valores e probabilidade. */
import { cars, getItem } from "./catalog.js";
import { compatibleUnits, requestFor, quoteFor, profileFor, negotiationMetrics, IPVA_COST, IPVA_BONUS, worth, preferredModelId, modelBonusPercent, modelBonus, matchesRequest } from "./engine.js";
import { tradeCredit, offerTrade, negotiationBounds, saleSettlement } from "./negotiation.js";
import { purchaseBlock } from "./season.js";
import { avatar, btn, compact, BRL, esc, img, compactImg, head, empty, progress, num } from "./ui.js";

const signed = n => (n>0?"+":"")+n+"%";
const tone = n=>n>=75?"high":n>=45?"medium":"low";
const profileTag = p=>'<span class="deal-profile-tag">'+esc(profileFor(p).title)+'</span>';
const criterion = (symbol,text)=>'<li><span aria-hidden="true">'+symbol+'</span><b>'+esc(text)+'</b></li>';
export function salesDesk(s) {
  const bulk=s.tutorialComplete&&s.empire?.bulk&&!s.empire.bulk.dismissed&&s.sales%3===0?s.empire.bulk:null;
  const p=s.proposals[0],car=p&&getItem(p.modelId),units=p?compatibleUnits(s,p):[];
  let body="";
  if(bulk){const models=bulk.models.map(getItem),total=models.reduce((n,c)=>n+c.price,0);body='<div class="sales-swipe-wrap"><div class="swipe-stage"><article id="swipe-card" class="swipe-card client-request-card vip-client" data-id="bulk" tabindex="0"><div id="swipe-stamp" class="swipe-stamp"></div><div class="request-head"><span class="eyebrow">CLIENTE VIP • COMPRA EM LOTE</span><h2>Cinco veículos, uma negociação</h2></div><ul>'+models.map(c=>criterion("◇",c.brand+" "+c.model)).join("")+'</ul><p><b>'+BRL(total)+'</b> · bônus de 8% sobre o lote</p><p>Expira em <span data-countdown="'+bulk.expiry+'"></span></p></article></div><div class="deal-swipe-controls">'+btn("Dispensar","reject",'data-id="bulk"',"outline")+btn("Atender","accept",'data-id="bulk"',"primary")+'</div></div>';} else if(p&&car) {
    const req=requestFor(p), sell=p.type==="sell", u=units.find(x=>x.id===p.unitId)||units.find(x=>x.modelId===preferredModelId(p))||units[0];
    const quote=u?quoteFor(p,u).target:p.target;
    const desired=getItem(preferredModelId(p));
    const margin=sell?(u?saleSettlement(s,p,u,quote,offerTrade(p)).margin:null):Math.round(car.price*(p.condition||100)/100)-quote;
    const ask=sell?
      (req.scope==="brand"?"Marca: "+req.brand:req.scope==="category"||req.allowAlternatives?"Categoria: "+req.category:req.scope==="fuel"?"Combustível: "+req.fuel:req.scope==="power"?"Potência mínima: "+req.minPower+" cv":req.scope==="any"?"Qualquer modelo dentro da faixa":car.brand+" "+car.model):
      car.brand+" "+car.model;
    const reqs=sell?
      criterion("◷","Ano "+req.minYear+" ou mais novo")+criterion("◇",ask)+
      (req.minPower&&req.scope!=="power"?criterion("⌁","Pelo menos "+req.minPower+" cv"):"")+
      (req.fuel&&req.scope!=="fuel"?criterion("◇",req.fuel):"")+
      criterion("R$","Faixa: "+compact(req.minAmount)+" a "+compact(req.maxAmount)):
      criterion("◇","Oferece "+ask)+criterion("◷","Ano "+car.year+" · condição "+p.condition+"%")+criterion("R$","Oferta inicial: "+compact(p.target));
    const risk=Number(p.defaultRisk||0);
    const riskLabel=risk===0?"Confiável":risk<=5?"Risco baixo":risk<=9?"Atenção":"Risco alto";
    const exact=desired?units.filter(v=>v.modelId===desired.id).length:0;
    const preference=sell&&desired?'<section class="request-preference" data-preferred-model="'+esc(desired.id)+'"><div class="preference-top"><span class="request-label">Modelo favorito</span><b class="preference-bonus">+'+modelBonusPercent(p,desired.id)+'% na oferta</b></div><div class="preference-art">'+compactImg(desired)+'</div><div class="preference-bottom"><div><strong>'+esc(desired.brand+' '+desired.model)+'</strong><small class="'+(exact?'positive':'muted')+'">'+(exact?exact+' disponível(is) no estoque':'Bônus opcional · sem exemplar disponível')+'</small></div>'+btn("Ficha","detail",'data-id="'+esc(desired.id)+'"',"outline small")+'</div></section>':"";
    body='<div class="sales-swipe-wrap"><div class="swipe-stage"><div class="swipe-ghost"></div>'+
      '<article class="swipe-card client-request-card" id="swipe-card" data-id="'+esc(p.id)+'" tabindex="0" aria-label="Arraste para a esquerda para dispensar, direita para atender.">'+
      '<div class="swipe-stamp" id="swipe-stamp"></div><div class="request-head">'+avatar(p.name)+
      '<div class="request-name"><span class="eyebrow">'+(sell?"CLIENTE · QUER COMPRAR":"CLIENTE · QUER VENDER")+'</span><h2>'+esc(p.name)+'</h2></div>'+profileTag(p)+'<small class="proposal-clock">'+(sell?"Procura":"Oferta")+' acaba em <span data-countdown="'+p.expiresAt+'"></span></small>'+(s.lastDiscarded&&(s.club||s.undoDay!==new Date().toISOString().slice(0,10))?btn("↶ Voltar","undo","","outline small"):"")+'</div>'+
      '<section class="request-main"><div class="request-criteria"><div class="request-label">'+(sell?"O que o cliente procura":"Veículo oferecido")+'</div><ul>'+reqs+'</ul>'+
      (p.wantsFinance?'<p class="request-trade">Cliente gostaria de financiamento.</p>':"")+(p.tradeId?'<p class="request-trade">Aceita troca: '+esc(getItem(p.tradeId).model)+' · '+compact(p.tradeValue)+'</p>':'')+'</div>'+
      (sell?preference:'<div class="request-vehicle">'+compactImg(car)+'</div>')+'</section>'+
      '<div class="request-insights"><div><span class="'+(margin===null?"muted":margin>=0?"positive":"negative")+'">'+(margin===null?"Sem estoque":margin>=0?"Margem positiva":"Margem negativa")+'</span><strong>'+(p.tutorialProfit?("+"+p.tutorialProfit+"%"):margin===null?"—":compact(margin))+'</strong><small>'+(sell?"Lucro estimado":"Diferença para referência")+'</small></div><div><span>Pagamento</span><strong class="'+(risk>=10?'negative':risk<=5?'positive':'')+'">'+riskLabel+'</strong><small>'+risk+"% de risco de calote"+'</small></div><div><span>'+(sell?"Disponibilidade":"Condição")+'</span><strong>'+(sell?units.length+(units.length===1?" compatível":" compatíveis"):p.condition+"%")+'</strong><small>'+(sell?"Veículos em estoque":"Estado do veículo")+'</small></div></div></article></div>'+
      (sell&&!units.length?'<div class="panel missing-stock"><h3>Sem estoque compatível</h3><p>Adquira o modelo solicitado ou procure outro que satisfaça o pedido. O cliente permanece na fila.</p><div class="split">'+btn("Ver Mercado","find-request",'data-id="'+esc(p.id)+'"',"primary")+btn("Ver leilão","nav",'data-page="auctions"',"outline")+'</div>'+(cars.filter(v=>v.id!==car.id&&matchesRequest(p,{id:"catalog:"+v.id,modelId:v.id,condition:100})&&!purchaseBlock(v,s)).slice(0,3).map(v=>btn(esc(v.brand+" "+v.model)+" · "+compact(v.price),"find-car",'data-id="'+esc(v.id)+'"',"outline small")).join(""))+'</div>':'')+
      '<div class="deal-swipe-controls"><button class="btn outline dismiss-deal" data-action="reject" data-id="'+esc(p.id)+'" aria-label="Dispensar cliente"><span aria-hidden="true">×</span> Dispensar</button><span>Arraste para decidir</span><button class="btn primary attend-deal" data-action="accept" data-id="'+esc(p.id)+'" '+(sell&&!units.length?'disabled':'')+' aria-label="Atender cliente"><span aria-hidden="true">✓</span> Atender</button></div></div>';
  } else body=empty("Sem propostas","Atualize a fila para encontrar clientes.",btn("Buscar clientes","refresh-proposals","","primary"));
  return head("Central de vendas","",btn("Novas propostas","refresh-proposals","","outline"))+
    '<div class="sales-stage">'+(s.tutorialComplete?launchBanner(s):'')+'<section class="sales-goal"><div><div class="goal-label"><b>Meta de 50 vendas</b><span>'+num(Math.min(s.sales,50))+' / 50</span></div>'+progress(s.sales,50)+'</div>'+
    ""+'</section>'+
    '<div class="sales-queue"><span>'+s.proposals.length+' propostas na fila</span><button class="text-button" data-action="nav" data-page="chat">Conversas abertas ('+s.chat.filter(c=>c.status==="open").length+')</button></div>'+
    body+'<div class="sales-kpis"><div><small>Patrimônio</small><b>'+compact(worth(s))+'</b></div><div><small>Lucro acumulado</small><b>'+compact(s.profit)+'</b></div><div><small>Estoque</small><b>'+s.inventory.length+' / '+s.capacity+'</b></div></div></div>';
}
function stockOptions(s,c) {
  const car=getItem(c.modelId);
  if(c.type==="buy") return '<div class="deal-stock-item selected"><div class="deal-stock-art">'+compactImg(car)+'</div><div><strong>'+esc(car.brand+" "+car.model)+'</strong><small>'+car.year+' · '+c.condition+'% de condição</small><small>Oferta do vendedor: '+compact(c.offer)+'</small></div></div>';
  const units=compatibleUnits(s,c);
  if(!units.length) return '<p class="deal-empty">Nenhum veículo compatível no estoque.</p>';
  return [...units].sort((a,b)=>Number(b.id===c.unitId)-Number(a.id===c.unitId)).map(u=>{
    const v=getItem(u.modelId), q=quoteFor(c,u), selected=c.unitId===u.id;
    const value=selected?c.offer:q.target, bonus=modelBonusPercent(c,u.modelId), margin=saleSettlement(s,c,u,value,offerTrade(c)).margin;
    return '<button type="button" class="deal-stock-item '+(selected?"selected":"")+'" data-action="deal-unit" data-id="'+esc(c.id)+'" data-unit="'+esc(u.id)+'" aria-pressed="'+selected+'"><div class="deal-stock-art">'+compactImg(v)+'</div><span class="deal-stock-text"><strong>'+esc(v.brand+" "+v.model)+' <small>'+v.year+'</small> '+(bonus?'<span class="stock-bonus">+'+bonus+'% favorito</span>':'')+'</strong><small>Custo: '+compact(u.cost)+' · '+u.condition+'% de condição</small><small>Oferta: <b '+(selected?'data-unit-price':'')+'>'+compact(value)+'</b> · <b class="'+(margin>=0?"positive":"negative")+'" '+(selected?'data-unit-margin':'')+'>'+compact(margin)+'</b> de margem</small></span><span class="deal-stock-check" aria-hidden="true">'+(selected?"✓":"")+'</span></button>';
  }).join("");
}
export function negotiationDesk(s,c,{inline=false}={}) {
  const car=getItem(c.modelId), sell=c.type==="sell", amount=c.offer,
    trade=offerTrade(c), m=negotiationMetrics(s,c,amount,false,trade),
    {min,max}=negotiationBounds(c,trade,car.price),
    attrs='data-id="'+esc(c.id)+'"', desired=getItem(preferredModelId(c)), actionAttrs=attrs+(m.stockAvailable?"":" disabled");
  return '<div class="deal-desk '+(inline?"deal-inline":"")+'" data-deal-id="'+esc(c.id)+'">'+
    '<div class="deal-form"><div class="deal-section-head"><h3>'+(sell?"Escolha no estoque":"Veículo do vendedor")+'</h3>'+btn("Mercado","market-tab-go",'data-tab="all" data-id="'+esc(car.id)+'"',"ghost small")+'</div><div class="deal-stock-list">'+stockOptions(s,c)+'</div>'+
    (sell&&desired?'<div class="deal-preference-note"><div class="deal-preference-thumb">'+compactImg(desired)+'</div><div><b>'+esc(desired.brand+' '+desired.model)+'</b><small>'+(m.bonusPercent?'Bônus aplicado à proposta: +'+m.bonusPercent+'%':'Modelo favorito: +'+modelBonusPercent(c,desired.id)+'% ao selecionar um exemplar compatível')+'</small></div></div>':'')+
    (!m.stockAvailable?'<div class="deal-stock-warning" role="status">Selecione um exemplar disponível em estoque para vender. '+(!compatibleUnits(s,c).length?'Compre um veículo compatível no mercado.':'')+'</div>':'')+
    '<div class="deal-amount"><label for="offer-input">Valor total da proposta <b data-deal-formatted>'+compact(amount)+'</b></label><div class="deal-amount-row"><button type="button" class="btn outline" data-action="deal-step" data-id="'+esc(c.id)+'" data-value="-1">−</button><input id="offer-input" data-deal-input type="text" inputmode="decimal" min="1" max="'+(s.tutorialComplete?car.price*15:1e12)+'" step="1" value="'+amount+'" aria-label="Valor da proposta em reais"><button type="button" class="btn outline" data-action="deal-step" data-id="'+esc(c.id)+'" data-value="1">+</button><span data-deal-delta class="deal-delta">'+signed(m.delta)+'</span></div><div class="deal-amount-caption"><span>Oferta inicial</span><b>'+compact(c.target)+'</b></div>'+
    '<input id="offer-slider" data-deal-slider type="range" min="'+min+'" max="'+Math.max(min+1,max)+'" step="1" value="'+amount+'" aria-label="Ajustar proposta">'+
    '<label class="deal-probability-control">Ajuste fino da chance (1 p.p.)<input data-probability-slider type="range" min="0" max="100" step="1" value="'+m.probability+'" aria-label="Escolher chance de fechar"></label><div class="deal-presets">'+[[-10000,"− R$10 mil"],[-5000,"− R$5 mil"],[5000,"+ R$5 mil"],[10000,"+ R$10 mil"]].map(([delta,label])=>'<button type="button" class="btn outline small" data-action="deal-preset" data-id="'+esc(c.id)+'" data-delta="'+delta+'">'+label+'</button>').join("")+'</div></div>'+
    '<div class="deal-mobile-preview"><div><small>Chance de fechar</small><strong data-mobile-chance>'+m.probability+'%</strong></div><div><small>'+m.label+'</small><strong data-mobile-margin class="'+(m.margin>=0?"positive":"negative")+'">'+compact(m.margin)+'</strong></div></div>'+
    (sell&&c.tradeId?'<label class="deal-toggle"><input type="checkbox" id="trade-check" data-deal-trade '+(trade?"checked":"")+'><span><b>Aceitar veículo de entrada</b><small>'+esc(getItem(c.tradeId).model)+' · '+compact(tradeCredit(c))+'</small><small data-deal-payment>'+(trade?'O cliente paga somente a diferença.':'Sem entrada: cliente precisa pagar o total; chance diminui.')+'</small></span></label>':'')+
    (sell?'<label class="deal-toggle deal-ipva"><input type="checkbox" data-deal-boost '+((s.ipvaTokens||0)<1&&s.pistons<IPVA_COST?"disabled":"")+'><span><b>Bônus IPVA pago <em>+'+IPVA_BONUS+' p.p.</em></b><small>'+(s.ipvaTokens>0?s.ipvaTokens+" bônus disponíveis":IPVA_COST+" pistões por tentativa")+'</small></span></label>':'')+
    (sell?'<label class="deal-toggle deal-super"><input type="checkbox" data-deal-super '+((s.superTokens||0)<1?"disabled":"")+'><span><b>⚡ Super Venda <em>2× recebimento</em></b><small>'+num(s.superTokens||0)+' disponíveis · consumida na tentativa</small></span></label>':'')+
    (sell&&s.tutorialComplete&&careerLevel(s)>=3&&financeConfig(s).enabled?'<label class="deal-toggle"><input type="checkbox" data-deal-finance><span><b>Financiamento (+30 p.p.)</b><small>Parcelas a cada 12h · risco de atraso e apreensão</small></span></label><label>Entrada (%)<select data-deal-down>'+Array.from({length:financeConfig(s).maxPercent},(_,i)=>100-financeConfig(s).maxPercent+i).map(n=>'<option>'+n+'</option>').join("")+'</select></label><label>Parcelas<select data-deal-installments>'+Array.from({length:financeConfig(s).installments},(_,i)=>'<option '+(i===financeConfig(s).installments-1?"selected":"")+'>'+(i+1)+'</option>').join("")+'</select></label><p data-finance-summary></p><label class="deal-toggle"><input type="checkbox" data-deal-warranty><span>Garantia estendida (+2,5%)</span></label>':"")+(sell?'<p class="deal-risk-text">Risco de pagamento parcial: '+(c.defaultRisk||0)+'% · orçamento de referência: '+compact(c.ceiling)+'</p>':'')+
    (c.attempts>0?'<div class="deal-reply"><b>Última resposta</b><p>'+esc(c.messages.filter(x=>x.by==="npc").at(-1)?.text||"")+'</p></div>':'')+'</div>'+
    '<aside class="deal-outcome" data-deal-tone="'+tone(m.probability)+'"><div class="deal-outcome-top">'+profileTag(c)+'<span>'+esc(profileFor(c).detail)+'</span></div><div class="deal-probability"><span>CHANCE DE FECHAR</span>'+ (c.expiresAt?'<small>Proposta termina em <span data-countdown="'+c.expiresAt+'"></span></small>':"")+' <strong id="chance-value" data-deal-chance>'+m.probability+'%</strong>'+
    '<div class="deal-chance-track" role="progressbar" aria-label="Chance estimada de fechar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+m.probability+'">'+Array.from({length:12},(_,i)=>'<i style="--fill:'+Math.max(0,Math.min(100,(m.probability/100*12-i)*100))+'%"></i>').join("")+'</div><small data-deal-risk>'+(m.probability>=75?"Alta chance":m.probability>=45?"Chance moderada":"Baixa chance")+'</small></div>'+
     '<div class="deal-metrics"><div><span>Valor do veículo</span><b>'+compact(car.price)+'</b></div><div><span>Valor da '+(sell?"venda":"compra")+'</span><b data-deal-formatted>'+compact(amount)+'</b></div>'+(sell&&desired?'<div><span>Bônus pelo favorito</span><b class="positive" data-deal-bonus>'+(m.bonus?"+"+compact(m.bonus):"—")+'</b></div>':'')+(sell&&tradeCredit(c)?'<div><span>Valor do veículo de entrada</span><b data-deal-exchange>'+compact(m.exchange)+'</b></div>':'')+(sell?'<div><span>Valor restante (após entrada)</span><b data-deal-due>'+compact(m.customerDue)+'</b></div><div><span>Bônus adicionais</span><b data-deal-game-bonus>'+compact(m.gameBonus)+'</b></div>':'')+(sell?'<div><span>Valor total da venda</span><b data-deal-gross>'+compact(m.stockAvailable?m.gross:0)+'</b></div>':'')+'<div><span>'+m.label+'</span><b data-deal-margin class="'+(m.margin>=0?"positive":"negative")+'">'+compact(m.margin)+'</b></div><div><span>'+(sell?"Recebimento em dinheiro":"Total a pagar")+'</span><b data-deal-cash>'+compact(m.cash)+'</b></div>'+(sell&&tradeCredit(c)?'<div><span>Margem incluindo a troca</span><b data-deal-asset-margin>'+compact(m.assetMargin)+'</b></div>':'')+'</div>'+(sell?'<small class="deal-accounting-note">Lucro em dinheiro = recebimento em dinheiro menos o custo do veículo vendido. O carro de entrada entra no patrimônio separadamente. Valores antes de eventual calote.</small>':'')+
    btn("Enviar contraproposta","negotiate",actionAttrs,"primary deal-submit")+btn("Aceitar oferta do cliente","accept-price",actionAttrs,"outline")+
    '<div class="deal-secondary">'+(inline?"":btn("Abrir conversa","deal-chat",attrs,"ghost small"))+btn("Encerrar negociação","close-chat",attrs,"ghost small")+'</div></aside></div>';
}
export function chatDealSummary(s,c) {
  if(c.status!=="open")return '<aside class="negotiate deal-chat-summary"><h3>'+(c.status==="done"?"Negócio concluído":"Negociação encerrada")+'</h3><p class="muted">'+(c.status==="done"?"Estoque e caixa atualizados.":"Este cliente não está mais negociando.")+'</p>'+btn("Voltar às vendas","nav",'data-page="sales"',"outline")+'</aside>';
  const m=negotiationMetrics(s,c,c.offer,false,offerTrade(c));
  if(!s.tutorialComplete&&s.tutorial===2) return '<aside class="negotiate deal-tutorial">'+negotiationDesk(s,c,{inline:true})+'</aside>';
  return '<aside class="negotiate deal-chat-summary"><div class="eyebrow">NEGOCIAÇÃO</div><h2>Oferta atual</h2><strong class="chat-deal-price">'+compact(c.offer)+'</strong><div class="chat-deal-stats"><div><small>Chance estimada</small><b>'+m.probability+'%</b></div><div><small>'+m.label+'</small><b class="'+(m.margin>=0?"positive":"negative")+'">'+compact(m.margin)+'</b></div></div>'+btn("Negociar preço","deal-open",'data-id="'+esc(c.id)+'"',"primary")+btn("Encerrar conversa","close-chat",'data-id="'+esc(c.id)+'"',"ghost")+'</aside>';
}
