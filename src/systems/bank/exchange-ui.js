import {COMPANIES762,round762,roundStart762,discount762,ownership762} from "../../exchange762.js";
import {BRL,esc,btn,clock} from "../../ui.js";
const pct=n=>Math.round(n*10000)/100+"%";
const benefits={
 bank:"34%: contas −10% e +1 parcela própria · 67%: contas −20%, juros próprios −25% · 100%: contas −30%, crédito emergencial e bilhete grátis por sorteio.",
 log:"25%: frete −15%, +1 vaga · 50%: frete −30%, velocidade +25% · 100%: frete −50%, +3 vagas próprias. Viagens já iniciadas são preservadas.",
 salvage:"25%: restauro −15%, +1 projeto · 50%: restauro −30%, tempo −20% · 100%: restauro −50%, projetos sem limite de quantidade e ofertas 2020+.",
 workshop:"25%: serviços −15% · 50%: serviços −30%, tempo −25% · 100%: serviços −50%, +5 p.p. em ofertas com tuning/pintura e pintura expressa grátis por dia.",
 detran:"25%: desconto −50% · 50%: despachante · 75%: desconto −75% e proteção contra leilão · 100%: desconto −80%, proteção contra apreensão e tempo de documentação −50%.",
 auction:"25%: prévia dos lotes no minuto anterior · 50%: comissão de venda −50% · 100%: leilão exclusivo por hora, 80%–1500% da base. Taxas deste leilão não entram na cotação.",
 garage:"2,5% de desconto a cada 5 ações até 50%; com 50%: 2,5% também em VIP, CarPass e Fragmentos. Regra especial de faturamento, sem dividendos."
};
const act=(label,op,id="",extra="")=>btn(label,"empire-action",'data-op="'+op+'" data-id="'+esc(id)+'" '+extra,"outline");
const cost=(q,n)=>{let value=0;for(let i=0;i<n;i++){const sold=100-q.available+i;value+=q.version===2?Math.floor(q.basePrice*(sold>=80?2.5:sold>=50?1.5:1)):q.price;}return value;};
export function exchangePanel762(s,level,now=Date.now()){
 const round=round762(now),view=s.market762Round===round?s.market762View||{}:{},end=roundStart762(round+1);
 if(s.branchId750)return '<p>Gerencie participações pela matriz.</p>';
 if(level<20&&s.uiRole!=="admin")return '<p class="locked">Disponível no nível 20.</p>';
 return '<div class="exchange-intro766"><h2>Bolsa de Valores</h2><b data-countdown="'+end+'">'+clock(end-now)+'</b><p>Rodadas de 48h. Participações expiram sem devolução. Novas rodadas: movimentação real mais cota NPC de R$ 250 mil por consolidação elevam a cotação; sem arrecadação após 8h, −5%. Escassez a partir de 50% (1,5×) e 80% (2,5×). Pool máximo de 30% da avaliação, limitado à receita real, distribuído por tempo de posse no encerramento.</p>'+act("Atualizar cotações","marketRefresh762")+'</div><div class="exchange-grid767">'+
 Object.entries(COMPANIES762).map(([id,c])=>{const q=view[id];if(!q)return '<section class="panel exchange-company766"><h3>'+esc(c.name)+'</h3><p>Aguardando cotação.</p></section>';
 let max=0;for(let n=1;n<=q.available&&n<=(id==="garage"?1:100);n++)if(cost(q,n)+(q.version===2&&q.qty+n===100?Math.floor(q.basePrice*2.5)*2:0)<=s.cash)max=n;
 const owned=ownership762(s,id,now),held=q.qty||0;
 return '<section class="panel exchange-company766"><div class="split"><h3>'+esc(c.name.toUpperCase())+'</h3><strong class="positive">'+BRL(q.dividend||0)+' a resgatar</strong></div><div class="split"><span>'+held+'% da empresa · '+q.available+'% disponíveis</span><b>'+held+'/100%</b></div><progress value="'+held+'" max="100"></progress><small>Movimentação real: '+BRL(q.revenue)+(q.version===2?" · cota NPC simulada "+BRL(q.npcVolume||0):"")+' · preço por 1%: '+BRL(q.price)+'</small>'+(q.version===2?'<p>Valor de mercado: '+BRL(q.price*100)+' · pool: '+BRL(q.pool)+' · participação temporal estimada: '+BRL(q.projectedDividend)+'</p>':'<small>Regra anterior preservada até encerrar esta rodada.</small>')+(q.winner?'<p>Controle total: <b>'+esc(q.winner)+'</b></p>':"")+
 (id==="garage"?'<p>Preço mínimo: '+BRL(q.minimum)+' · faturamento anterior: '+BRL(q.lastRevenue)+'</p>':"")+
 (q.available?'<form class="empire-form exchange-order766" data-empire-op="marketBuy762" data-share-order766 data-price="'+q.price+'" data-base="'+(q.basePrice||q.price)+'" data-available="'+q.available+'" data-qty="'+held+'" data-version="'+(q.version||1)+'"><input type="hidden" name="id" value="'+id+'"><input type="hidden" name="round" value="'+round+'"><label>Participação a comprar (%)<input data-share-quantity766 name="quantity" type="number" min="1" max="'+Math.max(1,max)+'" value="1" required '+(max?"":"disabled")+'></label><input data-share-range766 type="range" aria-label="Participação a comprar" min="1" max="'+Math.max(1,max)+'" value="1" '+(max>1?"":"disabled")+'><div class="split"><span>Total da compra'+(q.version===2?" (inclui governança se 100%)":"")+'</span><b data-share-total766>'+BRL(cost(q,1)+(q.version===2&&held===99?Math.floor(q.basePrice*2.5)*2:0))+'</b></div><button type="submit" class="btn primary" '+(max?"":"disabled")+'>Comprar participação</button></form>':"")+
 (q.version===2&&!q.available&&q.owners.length?'<form class="empire-form" data-empire-op="marketTake767"><input type="hidden" name="id" value="'+id+'"><input type="hidden" name="round" value="'+round+'"><label>Tomar 1% de<select name="target">'+q.owners.map(p=>'<option value="'+esc(p.uid)+'">'+esc(p.name)+' · '+p.qty+'%</option>').join("")+'</select></label><p>Oferta: '+BRL(q.takePrice)+'; 10% queimados. '+(held===99?" + taxa inicial de "+BRL(q.price*2):"")+'</p><button class="btn primary">Lance de tomada</button></form>':"")+
 (q.governance?'<p class="negative">Governança pendente: '+BRL(q.governance)+' · benefícios de controle suspensos.</p>'+act("Pagar governança","marketGovernance767",id):"")+
 '<div class="exchange-benefit766"><b>Benefício ativo: '+(id==="garage"||id==="auction"?owned+"% da empresa":pct(discount762(s,id,now))+" de desconto")+'</b><p>'+benefits[id]+'</p></div>'+(q.dividend||q.credit?act("Resgatar "+BRL((q.dividend||0)+(q.credit||0)),"marketClaim762",id):"")+'</section>';}).join("")+'</div>'+
 '<h3>Rodadas encerradas</h3>'+((s.market762Closed||[]).filter(q=>q.round<round).map(q=>'<div class="panel empire-line"><b>'+esc(COMPANIES762[q.id].name)+' · Rodada '+q.round+'</b><small>'+q.qty+'% expirados · dividendos e créditos '+BRL((q.dividend||0)+(q.credit||0))+'</small>'+act("Encerrar / resgatar","marketClose762",q.id,'data-round="'+q.round+'"')+'</div>').join("")||'<p class="muted">Nenhum encerramento pendente.</p>');
}
export function syncShareOrder766(target){
 const form=target.closest("[data-share-order766]");if(!form)return;
 const qty=form.querySelector("[data-share-quantity766]"),range=form.querySelector("[data-share-range766]");
 if(target===range)qty.value=range.value;else if(target===qty)range.value=qty.value;else return;
 const n=Math.max(0,Math.min(Number(qty.max),Math.trunc(Number(qty.value)||0))),q={price:Number(form.dataset.price),basePrice:Number(form.dataset.base),available:Number(form.dataset.available),version:Number(form.dataset.version)};
 form.querySelector("[data-share-total766]").textContent=BRL(cost(q,n)+(q.version===2&&Number(form.dataset.qty)+n===100?Math.floor(q.basePrice*2.5)*2:0));
}
