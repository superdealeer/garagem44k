import {gameNow} from "../../server-clock806.js";
import {COMPANIES762,round762,roundStart762,discount762,ownership762} from "../../exchange762.js";
import {BRL,esc,btn,clock} from "../../ui.js";
import {icon758} from "../../presentation/icons758.js";
const pct=n=>Math.round(n*10000)/100+"%";
// Visual identity only. Domain requirements and all commands stay in exchange762/767.
const identities={
 log:{icon:"log",accent:"teal",tiers:[[25,"Frete −15% e +1 vaga"],[50,"Frete −30% e velocidade +25%"],[100,"Frete −50% e +3 vagas próprias"]],note:"Viagens iniciadas permanecem inalteradas."},
 bank:{icon:"bank",accent:"gold",tiers:[[34,"Contas −10% e +1 parcela própria"],[67,"Contas −20% e juros próprios −25%"],[100,"Contas −30%, crédito de emergência e bilhete grátis por sorteio"]]},
 salvage:{icon:"salvage",accent:"orange",tiers:[[25,"Restauro −15% e +1 projeto"],[50,"Restauro −30% e tempo −20%"],[100,"Restauro −50%, projetos sem limite e ofertas 2020+"]]},
 auction:{icon:"auctions",accent:"blue",tiers:[[25,"Prévia dos lotes no minuto anterior"],[50,"Comissão de venda −50%"],[100,"Leilão exclusivo a cada hora, lances de 80% a 1500% da base"]],note:"As taxas desse leilão não alteram a cotação."},
 workshop:{icon:"workshop",accent:"violet",tiers:[[25,"Serviços e pintura −15%"],[50,"Serviços −30% e tempo −25%"],[100,"Serviços −50%, +5 p.p. em ofertas com tuning/pintura e pintura expressa grátis por dia"]]},
 detran:{icon:"detran",accent:"green",tiers:[[25,"Documentação −50%"],[50,"Despachante"],[75,"Desconto −75% e proteção contra leilão"],[100,"Desconto −80%, proteção contra apreensão e documentação −50% de tempo"]]},
 garage:{icon:"store",accent:"slate",tiers:[[5,"Desconto de 2,5% a cada 5 ações, até 50%"],[50,"2,5% também em VIP, CarPass e Fragmentos"]],note:"Regra especial de faturamento, sem dividendos."}
};
const act=(label,op,id="",extra="")=>btn(label,"empire-action",'data-op="'+op+'" data-id="'+esc(id)+'" '+extra,"outline");
const cost=(q,n)=>{let value=0;for(let i=0;i<n;i++){const sold=100-q.available+i;value+=q.version===2?Math.floor(q.basePrice*(sold>=80?2.5:sold>=50?1.5:1)):q.price;}return value;};
export const totalCost=(q,n)=>cost(q,n)+(q.version===2&&q.qty+n===100?Math.floor(q.basePrice*2.5)*2:0);
function companyIdentity(id,c,claim){
 const v=identities[id];return '<div class="exchange-identity768"><span class="exchange-emblem768">'+icon758(v.icon)+'</span><h3>'+esc(c.name.toUpperCase())+'</h3>'+claim+'</div>';
}
function benefitPanel(id,s,now){
 const v=identities[id],owned=ownership762(s,id,now),label=id==="garage"||id==="auction"?owned+"% da empresa":pct(discount762(s,id,now))+" de desconto";
 return '<section class="exchange-benefit766"><h4>Benefício ativo <strong>'+label+'</strong></h4><ul>'+v.tiers.map(([min,description])=>'<li class="'+(owned>=min?"reached768":"")+'"><span class="exchange-tier768" aria-label="'+(owned>=min?"Marco alcançado: ":"Marco: ")+min+' por cento">'+min+'%</span><span>'+esc(description)+'</span></li>').join("")+'</ul>'+(v.note?'<small>'+esc(v.note)+'</small>':"")+'</section>';
}
function metric(label,n){return '<div class="exchange-metric768"><small>'+esc(label)+'</small><strong>'+BRL(n)+'</strong></div>';}
function orderForm(q,id,round,max){
 const range=Math.max(1,max),disabled=max?"":"disabled",title=q.version===2?"Total da compra (com governança se 100%)":"Total da compra";
 return '<form class="empire-form exchange-order766" data-empire-op="marketBuy762" data-share-order766 data-price="'+q.price+'" data-base="'+(q.basePrice||q.price)+'" data-available="'+q.available+'" data-qty="'+(q.qty||0)+'" data-version="'+(q.version||1)+'"><input type="hidden" name="id" value="'+id+'"><input type="hidden" name="round" value="'+round+'"><label class="exchange-qty768" for="share-qty-'+id+'"><span>Participação a comprar (%)</span><input id="share-qty-'+id+'" data-share-quantity766 name="quantity" type="number" inputmode="numeric" min="1" max="'+range+'" value="1" required '+disabled+'></label><input data-share-range766 type="range" aria-label="Participação a comprar em '+esc(COMPANIES762[id].name)+'" min="1" max="'+range+'" value="1" '+(max>1?"":"disabled")+'><div class="exchange-total768"><span>'+title+'</span><b data-share-total766>'+BRL(totalCost(q,1))+'</b></div><button type="submit" class="btn primary exchange-buy768" '+disabled+'>'+icon758("cash")+'Comprar participação</button></form>'+(max?act("Comprar máximo · "+max+"% · "+BRL(totalCost(q,max)),"marketBuy762",id,'data-round="'+round+'" data-quantity="'+max+'" data-max-cost808="'+totalCost(q,max)+'"'):"");
}
function companyCard(id,c,q,s,now,round){
 const v=identities[id],held=q?.qty||0,available=q?.available??0,credit=(q?.dividend||0)+(q?.credit||0);
 if(!q)return '<section class="panel exchange-company766 exchange-'+v.accent+'-768">'+companyIdentity(id,c,"")+'<p class="exchange-wait768">Aguardando cotação. Atualize para consultar suas participações.</p></section>';
 let max=0;const eligible=id!=="garage"||q.price>=q.minimum&&(!q.lastRevenue||(s.revenue||0)*10>=q.lastRevenue*11);if(eligible&&!q.settled)for(let n=1;n<=available&&n<=(id==="garage"?1:100);n++)if(totalCost(q,n)<=s.cash)max=n;
 const owner=q.winner?'<p class="exchange-control768">Controle total: <b>'+esc(q.winner)+'</b></p>':"";
 const stats=q.version===2?'<details class="exchange-valuation768"><summary>Dividendos e avaliação</summary><div class="exchange-metrics768">'+metric("Valor de mercado",q.price*100)+metric("Pool de dividendos",q.pool)+metric("Cota NPC simulada",q.npcVolume||0)+metric("Dividendos estimados",q.projectedDividend)+'</div></details>':'<div class="exchange-rule768"><small>Regra</small><b>Anterior, até encerrar a rodada</b></div>';
 return '<section class="panel exchange-company766 exchange-'+v.accent+'-768">'+companyIdentity(id,c,'<span class="exchange-claim768 '+(credit?"has-credit768":"")+'">'+BRL(credit)+' a resgatar</span>')+
 '<div class="exchange-position768"><span>Sua cota: <b>'+held+'%</b></span><span>Disponível: <b>'+available+'%</b></span></div>'+
 '<div class="exchange-allocation768" role="img" aria-label="Sua cota '+held+'%, outros acionistas '+Math.max(0,100-held-available)+'%, disponível '+available+'%"><span style="width:'+held+'%"></span><i style="width:'+Math.max(0,100-held-available)+'%"></i></div>'+
 '<div class="exchange-metrics768">'+metric("Movimentação real",q.revenue)+metric("Preço por 1%",q.price)+'</div>'+stats+owner+
 (id==="garage"?'<div class="exchange-rule768"><small>Preço mínimo e faturamento anterior</small><b>'+BRL(q.minimum)+' · '+BRL(q.lastRevenue)+'</b></div>':"")+
 (available?orderForm(q,id,round,max):'<p class="exchange-sold768">100% das participações em circulação</p>')+
 (q.version===2&&!available&&q.owners.length?'<form class="empire-form exchange-take768" data-empire-op="marketTake767"><input type="hidden" name="id" value="'+id+'"><input type="hidden" name="round" value="'+round+'"><label>Tomar 1% de<select name="target">'+q.owners.map(p=>'<option value="'+esc(p.uid)+'">'+esc(p.name)+' · '+p.qty+'%</option>').join("")+'</select></label><p>Oferta: '+BRL(q.takePrice)+'; 10% queimados. '+(held===99?" + taxa inicial de "+BRL(q.price*2):"")+'</p><button type="submit" class="btn primary exchange-buy768">Lance de tomada</button></form>':"")+
 (q.governance?'<div class="exchange-governance768"><b>Governança pendente: '+BRL(q.governance)+'</b><small>Benefícios de controle suspensos.</small>'+act("Pagar governança","marketGovernance767",id)+'</div>':"")+
 benefitPanel(id,s,now)+(credit?act("Resgatar "+BRL(credit),"marketClaim762",id):"")+'</section>';
}
export function exchangePanel762(s,level,now=gameNow()){
 const round=round762(now,s.marketClock769),view=s.market762Round===round?s.market762View||{}:{},end=roundStart762(round+1,s.marketClock769);
 if(s.branchId750)return '<p>Gerencie participações pela matriz.</p>';
 if(level<20&&s.uiRole!=="admin")return '<p class="locked">Disponível no nível 20.</p>';
 const active=Object.values(view).filter(q=>q.qty>0).length,closed=(s.market762Closed||[]).filter(q=>q.round<round);
 return '<section class="exchange-terminal768"><header class="exchange-header768"><div class="exchange-title768"><span class="exchange-title-icon768">'+icon758("progression")+'</span><div><h2>Bolsa de Valores <span>· Participações</span></h2><p>Invista nas empresas da Garagem 44K e obtenha dividendos e benefícios.</p></div></div><div class="exchange-header-stats768"><div>'+icon758("cash")+'<span>Seu saldo</span><strong>'+BRL(s.cash)+'</strong></div><div>'+icon758("bank")+'<span>Participações ativas</span><strong>'+active+' / '+Object.keys(COMPANIES762).length+'</strong></div></div></header>'+
 '<div class="exchange-toolbar768"><div><small>Rodada de 48h · encerra em</small><strong data-countdown="'+end+'">'+clock(end-now)+'</strong></div>'+act("Atualizar cotações","marketRefresh762")+'</div><details class="exchange-rules768"><summary>Como funcionam as participações?</summary><p>Rodadas de 48h. Participações expiram sem devolução. Novas rodadas: movimentação real mais cota NPC de R$ 250 mil por consolidação elevam a cotação; sem arrecadação após 8h, −5%. Escassez a partir de 50% (1,5×) e 80% (2,5×). Pool máximo de 30% da avaliação, limitado à receita real, distribuído por tempo de posse no encerramento.</p></details>'+
 '<div class="exchange-grid767">'+Object.entries(COMPANIES762).map(([id,c])=>companyCard(id,c,view[id],s,now,round)).join("")+'</div>'+
 '<section class="exchange-history768"><h3>Rodadas encerradas</h3>'+(closed.map(q=>'<div class="panel empire-line"><b>'+esc(COMPANIES762[q.id].name)+' · Rodada '+q.round+'</b><small>'+q.qty+'% expirados · dividendos e créditos '+BRL((q.dividend||0)+(q.credit||0))+'</small>'+act("Encerrar / resgatar","marketClose762",q.id,'data-round="'+q.round+'"')+'</div>').join("")||'<p class="muted">Nenhum encerramento pendente.</p>')+'</section></section>';
}
export function syncShareOrder766(target){
 const form=target.closest("[data-share-order766]");if(!form)return;
 const qty=form.querySelector("[data-share-quantity766]"),range=form.querySelector("[data-share-range766]");
 if(target===range)qty.value=range.value;else if(target===qty)range.value=qty.value;else return;
 const n=Math.max(0,Math.min(Number(qty.max),Math.trunc(Number(qty.value)||0))),q={price:Number(form.dataset.price),basePrice:Number(form.dataset.base),available:Number(form.dataset.available),version:Number(form.dataset.version),qty:Number(form.dataset.qty)};
 form.querySelector("[data-share-total766]").textContent=BRL(totalCost(q,n));
}
