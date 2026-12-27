import {LOCATIONS,searchSite,lotPreview,lotSlot,barnSlot} from "./barn71.js";
import {getItem} from "./catalog.js";
import {careerLevel} from "./progression.js";
import {state70,week70} from "./expansion70.js";
import {esc,btn,clock,img,BRL,progress,head} from "./ui.js";
const action=(t,op,id="",disabled=false,extra="")=>btn(t,"barn71-action",'data-op="'+op+'" data-id="'+esc(id)+'" '+extra+' '+(disabled?"disabled":""),"primary");
function card(x,now){
 const c=getItem(x.modelId);if(!c)return "";
 return '<article class="barn71-find"><div class="barn71-find-art">'+img(c)+'</div><h3>'+esc(c.brand+" "+c.model)+'</h3><small>'+c.year+' · Carcaça para restauro</small><div class="split"><span>Investimento inicial</span><b>'+BRL(x.cost)+'</b></div><div class="split"><span>Projeto completo</span><b>até '+BRL(Math.floor(x.base*.75))+'</b></div>'+action("Recuperar veículo","recover",x.id)+'</article>';
}
export function barnExplorePage(s,now=Date.now()){
 const b=s.barn71||{},legacy=state70(s,now).barn;
 return '<section class="barn71-hero"><div><span class="eyebrow">Expedições 44K</span><h1>Achados de galpão</h1><p>Explore lugares esquecidos, investigue pistas e recupere veículos até 2025. Cada área recebe novas possibilidades de busca a cada 8 horas.</p></div></section>'+
 '<div class="section-heading"><h2>Escolha onde investigar</h2><span>Rodada: <b data-countdown="'+((barnSlot(now)+1)*8*3600000)+'">'+clock((barnSlot(now)+1)*8*3600000-now)+'</b></span></div>'+
 '<div class="barn71-sites">'+LOCATIONS.map((loc,i)=>{
  const a=searchSite(s,loc.id,now),p=a.search,waiting=p&&p.ready>now,done=p&&p.claimed.length>=p.items.length;
  return '<article class="panel barn71-site"><div class="barn71-location art-'+i+'" aria-label="'+esc(loc.name)+'"><div class="barn71-location-caption"><small>NÍVEL '+a.level+' · '+a.min+'–'+a.max+'</small><h2>'+esc(a.name)+'</h2></div></div><div class="barn71-body"><p>'+esc(a.description)+'</p><div class="barn71-meta"><span>⌕ até '+a.quantity+' achados</span><span>◷ '+a.minutes+' min</span><span>'+BRL(a.fee)+'</span></div>'+
  (a.locked?'<div class="panel muted">Desbloqueie no nível '+a.level+'</div>':p?(waiting?'<div class="barn71-status"><small>Investigação em andamento</small><b data-countdown="'+p.ready+'">'+clock(p.ready-now)+'</b></div>'+progress(Math.max(0,now-p.at),Math.max(1,p.ready-p.at)):done?'<div class="barn71-status positive">Expedição concluída. Próxima busca em <b data-countdown="'+a.ends+'">'+clock(a.ends-now)+'</b></div>':'<div class="barn71-status"><strong>'+p.items.filter(x=>!p.claimed.includes(x.id)).length+' veículo(s) encontrados!</strong><small>Prazo para recuperar: <span data-countdown="'+(p.expires||a.ends)+'">'+clock((p.expires||a.ends)-now)+'</span></small></div><div class="barn71-finds">'+p.items.filter(x=>!p.claimed.includes(x.id)).map(x=>card(x,now)).join("")+'</div>'):action("Investigar local","search",a.id,s.cash<a.fee))+
  '</div></article>';
 }).join("")+'</div>'+
 (legacy&&legacy.week===week70(now)&&!legacy.used?'<details class="panel"><summary>Expedição anterior</summary><p>Você ainda pode aproveitar uma pista iniciada na versão anterior.</p>'+btn("Iniciar restauração","expansion70-action",'data-op="barnBuy" '+(legacy.revealAt>now?"disabled":""),"primary")+'</details>':"");
}
export function barnLotsPage(s,now=Date.now()){
 const p=lotPreview(s,now),l=p.existing,items=l?.items||p.items,min=l?.min||p.min,max=l?.max||p.max,next=l?.status==="bidding"?l.bid+Math.max(1,Math.ceil(min*.05)):min;
 const status=l?.status,locked=careerLevel(s)<3,history=s.barn71?.lotHistory||[];
 return '<section class="barn71-hero barn71-lot-hero"><div><span class="eyebrow">Casa de Leilões · Galpões</span><h1>Leilões de lotes fechados</h1><p>Adquira todos os exemplares de um galpão de uma vez. Consulte os modelos e o custo completo de recuperação antes de disputar o lote com compradores NPC.</p></div></section>'+
 '<section class="panel barn71-lot"><header class="split"><div><small>'+(p.open?"LEILÃO ABERTO":"PRÓXIMO LEILÃO")+'</small><h2>Lote '+(p.slot%10000)+' · '+items.length+' veículos</h2></div><span class="barn71-status"><small>'+(p.open?"Encerra em":"Abertura em")+'</small><b data-countdown="'+(p.open?p.end:p.start)+'">'+clock((p.open?p.end:p.start)-now)+'</b></span></header>'+
 '<div class="barn71-lot-summary"><div><small>Valor-base dos modelos</small><strong>'+BRL(items.reduce((n,x)=>n+x.base,0))+'</strong></div><div><small>Investimento total de restauro</small><strong>Até '+BRL(items.reduce((n,x)=>n+Math.floor(x.base*.75),0))+'</strong></div><div><small>Lance inicial</small><strong>'+BRL(min)+'</strong></div></div>'+
 '<div class="barn71-lot-vehicles">'+items.map(x=>{const c=getItem(x.modelId);return c?'<article>'+img(c)+'<strong>'+esc(c.brand+" "+c.model)+'</strong><small>'+c.year+' · '+BRL(x.base)+'</small></article>':"";}).join("")+'</div>'+
 (status&&status!=="bidding"?'<div class="barn71-status"><strong>'+({won:"Lote conquistado! Confira os projetos de restauração.",lost:"Outro comprador venceu. Saldo reservado devolvido.",refunded:"Lance devolvido: vagas ou limites insuficientes na liquidação."}[status]||"Encerrado")+'</strong></div>':locked?'<p>Desbloqueado no nível 3.</p>':items.length<2?'<p>Nenhum lote disponível para seu nível.</p>':'<p>'+(l?"Seu lance reservado: "+BRL(l.bid)+". A diferença é debitada ao aumentar.":"Você pode registrar um lance antecipado. O resultado é resolvido no encerramento.")+' Se perder, recebe todo o dinheiro reservado de volta. Limite: '+BRL(max)+'.</p><form data-barn71-bid class="barn71-bid"><label>Seu lance (R$ virtuais)<input name="amount" type="number" inputmode="numeric" step="1" min="'+next+'" max="'+max+'" value="'+Math.min(next,max)+'" required></label><button type="submit" class="btn primary" '+(next>max?"disabled":"")+'>'+(l?"Aumentar lance":"Registrar lance")+'</button></form>')+
 '</section><h2 class="section-title">Histórico de lotes</h2>'+(history.length?history.map(h=>'<article class="panel split"><span>'+esc(({won:"Arrematado",lost:"Perdido",refunded:"Reembolsado"}[h.status]||h.status))+' · '+h.items.length+' veículos</span><b>'+BRL(h.bid)+'</b></article>').join(""):'<p class="muted">Nenhum leilão concluído.</p>');
}
