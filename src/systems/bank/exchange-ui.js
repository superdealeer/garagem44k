import {COMPANIES762,round762,roundStart762,discount762,ownership762} from "../../exchange762.js";
import {BRL,esc,btn,clock} from "../../ui.js";
const pct=n=>Math.round(n*10000)/100+"%";
const benefits={
 bank:"Desconto no pagamento de contas da concessionária: 10% com 34 ações, 20% com 67, 30% com 100.",
 log:"Desconto no frete: 2,5% a cada 10 ações; 50% com 100.",
 salvage:"Desconto nas etapas de restauração: 2,5% a cada 10 ações; 50% e limite de projetos liberado com 100.",
 workshop:"Desconto nos serviços da oficina: 2,5% a cada 10 ações; 50% com 100.",
 detran:"25% das ações: 50% de desconto; 50%: despachante; 75%: 75% de desconto e proteção contra leilão; 100%: 80% de desconto e proteção contra apreensão.",
 auction:"Dividendos sobre taxas dos arremates contabilizadas. Nenhum desconto de arremate está disponível nesta versão.",
 garage:"2,5% de desconto a cada 5 ações até 50%; com 50%: 2,5% também em VIP, CarPass e Fragmentos. Não paga dividendos."
};
const act=(label,op,id="",extra="")=>btn(label,"empire-action",'data-op="'+op+'" data-id="'+esc(id)+'" '+extra,"outline");
export function exchangePanel762(s,level,now=Date.now()){
 const round=round762(now),view=s.market762Round===round?s.market762View||{}:{},end=roundStart762(round+1);
 if(s.branchId750)return '<p>Gerencie participações pela matriz.</p>';
 if(level<20&&s.uiRole!=="admin")return '<p class="locked">Disponível no nível 20.</p>';
 return '<div class="exchange-intro766"><b data-countdown="'+end+'">'+clock(end-now)+'</b><p>Compre ações virtuais das empresas do Garagem44K. As rodadas duram 48h, alinhadas à meia-noite de Brasília. As participações e benefícios expiram no encerramento; o capital não é devolvido.</p><p>Dividendos já acumulados podem ser resgatados depois que a rodada terminar. A movimentação é consolidada em ciclos de até 8 horas.</p>'+act("Atualizar cotações","marketRefresh762")+'</div>'+
 Object.entries(COMPANIES762).map(([id,c])=>{const q=view[id];if(!q)return '<section class="exchange-company766"><h3>'+esc(c.name)+'</h3><p>Aguardando cotação.</p></section>';
 const max=id==="garage"?1:Math.min(q.available,Math.max(0,Math.floor((s.cash||0)/Math.max(1,q.price)))),owned=ownership762(s,id,now);
 return '<section class="exchange-company766"><div class="split"><h3>'+esc(c.name.toUpperCase())+'</h3><strong class="positive">'+BRL(q.dividend)+' dividendos</strong></div><div class="split"><span>'+owned+'% da empresa · '+q.available+'% disponíveis</span><b>'+owned+'/100%</b></div><progress value="'+owned+'" max="100"></progress><small>Movimentação: '+BRL(q.revenue)+' · preço por 1%: '+BRL(q.price)+'</small>'+(q.winner?'<p>Controle total: <b>'+esc(q.winner)+'</b></p>':"")+
 (id==="garage"?'<p>Preço mínimo: '+BRL(q.minimum)+' · faturamento anterior: '+BRL(q.lastRevenue)+'</p>':"")+
 (q.available?'<form class="empire-form exchange-order766" data-empire-op="marketBuy762" data-share-order766 data-price="'+q.price+'"><input type="hidden" name="id" value="'+id+'"><input type="hidden" name="round" value="'+round+'"><label>Participação a comprar (%)<input data-share-quantity766 name="quantity" type="number" min="1" max="'+Math.max(1,max)+'" value="1" required '+(max?"":"disabled")+'></label><input data-share-range766 type="range" aria-label="Participação a comprar" min="1" max="'+Math.max(1,max)+'" value="1" '+(max>1?"":"disabled")+'><div class="split"><span>Total da compra</span><b data-share-total766>'+BRL(q.price)+'</b></div><button type="submit" class="btn primary" '+(max?"":"disabled")+'>Comprar participação</button></form>':"")+
 '<div class="exchange-benefit766"><b>Benefício ativo: '+(id==="garage"?owned+"% de participação":id==="auction"?"Dividendos":pct(discount762(s,id,now))+" de desconto")+'</b><p>'+benefits[id]+'</p></div>'+(q.dividend?act("Resgatar "+BRL(q.dividend),"marketClaim762",id):"")+'</section>';}).join("")+
 '<h3>Rodadas encerradas</h3>'+((s.market762Closed||[]).filter(q=>q.round<round).map(q=>'<div class="empire-line"><b>'+esc(COMPANIES762[q.id].name)+' · Rodada '+q.round+'</b><small>'+q.qty+'% expirados · dividendos finais '+BRL(q.dividend)+'</small>'+act(q.dividend?"Resgatar dividendos finais":"Confirmar encerramento","marketClose762",q.id,'data-round="'+q.round+'"')+'</div>').join("")||'<p class="muted">Nenhum encerramento pendente.</p>');
}
export function syncShareOrder766(target){
 const form=target.closest("[data-share-order766]");if(!form)return;
 const qty=form.querySelector("[data-share-quantity766]"),range=form.querySelector("[data-share-range766]");
 if(target===range)qty.value=range.value;else if(target===qty)range.value=qty.value;else return;
 const n=Number(qty.value);form.querySelector("[data-share-total766]").textContent=BRL(n*Number(form.dataset.price));
}
