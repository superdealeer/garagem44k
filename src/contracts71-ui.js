import {contractOffers,activeContracts,contractReady,contractEnds,brandContract} from "./contracts71.js";
import {state70,challenges70,contractReward70} from "./expansion70.js";
import {brandArt} from "./brand-art.js";
import {esc,btn,clock,progress,BRL} from "./ui.js";
const counter=(t,v,goal)=>'<div class="contract-progress"><div class="split"><span>'+esc(t)+'</span><b>'+v+' / '+goal+'</b></div>'+progress(Math.min(v,goal),Math.max(1,goal))+'</div>';
const action=(t,op,id,disabled=false)=>btn(t,"contract71-action",'data-op="'+op+'" data-id="'+esc(id)+'" '+(disabled?"disabled":""),"primary");
function brandCard(s,o){
 const p=brandContract(s,o.brand),earned=p?.level||0,ready=contractReady(o);
 return '<article class="panel contract71-card"><header class="contract71-title"><div class="contract71-logo">'+brandArt(o.brand)+'</div><div><small>ACORDO DE FORNECIMENTO</small><h2>'+esc(o.brand)+'</h2></div><span class="contract71-discount">−'+o.stage*5+'%</span></header><div class="contract71-steps">'+[1,2,3].map(n=>'<div class="'+(n<=earned?"done":n===o.stage?"active":"")+'"><b>'+n*5+'%</b><small>'+(n<=earned?"Concluído":n===o.stage?"Nível "+n:"Bloqueado")+'</small></div>').join("")+'</div>'+
 counter("Compras da marca",o.buys,o.goal.buys)+(o.goal.sales?counter("Vendas da marca",o.sales,o.goal.sales):"")+(o.goal.collection?counter("Coleção completa exposta",o.collection?.done||0,o.collection?.total||0):"")+
 '<p class="muted">'+(o.active?"O progresso continua mesmo fora da rotação.":earned?"Complete o próximo nível para ampliar o desconto atual.":"Ao aceitar, suas próximas compras e vendas contam para este contrato.")+'</p>'+
 (o.active?action(ready?"Concluir e ativar desconto":"Contrato em andamento","brandClaim",o.brand,!ready):action("Aceitar contrato","brandAccept",o.brand))+"</article>";
}
export function contractsPage(s,now=Date.now()){
 const offers=contractOffers(s,now),other=activeContracts(s,now).filter(o=>!o.available);
 const discounts=Object.entries(s.brandContracts71||{}).filter(([,p])=>p.level>0);
 const old=state70(s,now),legacy=challenges70.filter(c=>old.contracts?.[c.id]&&!old.contracts[c.id].claimed);
 return '<section class="contract71-hero"><div><span class="eyebrow">Relações comerciais</span><h1>Contratos de fabricantes</h1><p>Construa relações com as marcas. Cada nível aumenta o desconto nas compras em Fornecedores, sem reduzir o valor de mercado dos veículos.</p><div class="contract71-count"><small>Próxima rodada de ofertas</small><b data-countdown="'+contractEnds(now)+'">'+clock(contractEnds(now)-now)+'</b></div></div></section>'+
 '<div class="section-heading"><h2>Ofertas disponíveis</h2><span>'+offers.length+' acordos</span></div><div class="contract71-grid">'+(offers.map(o=>brandCard(s,o)).join("")||'<article class="panel">Nenhum acordo novo nesta rodada.</article>')+'</div>'+
 (other.length?'<h2 class="section-title">Seus contratos em andamento</h2><div class="contract71-grid">'+other.map(o=>brandCard(s,o)).join("")+'</div>':"")+
 (discounts.length?'<h2 class="section-title">Descontos conquistados</h2><div class="contract71-benefits">'+discounts.map(([b,p])=>'<div class="panel split"><span>'+esc(b)+'</span><strong class="positive">−'+p.level*5+'%</strong></div>').join("")+'</div>':"")+
 (legacy.length?'<details class="panel"><summary>Contratos anteriores</summary>'+legacy.map(c=>'<p>'+esc(c.title)+' · '+old.contracts[c.id].progress+'/'+c.goal+' · '+BRL(contractReward70(s,c,now))+' '+btn("Resgatar","expansion70-action",'data-op="claim" data-id="'+c.id+'" '+(old.contracts[c.id].progress<c.goal?"disabled":""),"outline")+'</p>').join("")+'</details>':"");
}
export function contractBanner(s,now=Date.now()){
 if(!s?.tutorialComplete)return "";
 const offers=contractOffers(s,now),a=activeContracts(s,now),ready=a.filter(contractReady).length;
 return '<section class="contract71-banner"><div><strong>'+(ready?ready+" contrato(s) pronto(s) para concluir":a.length?a.length+" contrato(s) em andamento":"Contratos de fabricantes")+'</strong><p>'+(ready?"Ative seus descontos em Fornecedores.":a.length?"Compras e vendas contam durante a jogatina.":offers.length+" ofertas rotativas · até 15% de desconto permanente")+'</p></div>'+btn("Ver contratos","nav",'data-page="brand-contracts"',"primary small")+'</section>';
}
