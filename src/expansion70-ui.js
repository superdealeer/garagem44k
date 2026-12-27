import {state70,routes70,challenges70,contractReward70,franchises70,competitionScore70,serial70} from "./expansion70.js";
import {careerLevel} from "./progression.js";
import {getItem} from "./catalog.js";
import {BRL,esc,btn,clock,progress,img} from "./ui.js";
const action=(t,op,id="",disabled=false)=>btn(t,"expansion70-action",'data-op="'+op+'" data-id="'+esc(id)+'" '+(disabled?"disabled":""),"primary");
const card=(t,b)=>'<article class="panel empire-card"><h2>'+esc(t)+'</h2>'+b+'</article>';
export function expansion70Page(s){
 const e=state70(s),l=careerLevel(s),f=franchises70[e.franchise||0],r=e.competition;
 const contracts=challenges70.map(c=>{const p=e.contracts[c.id];return card(c.title,'<p>'+c.goal+' '+({sale:"vendas de balcão",sport:"vendas de veículos de performance",loyal:"vendas a clientes recorrentes"}[c.kind])+' · nível '+c.level+'</p><strong>'+BRL(contractReward70(s,c))+'</strong>'+progress(p?.progress||0,c.goal)+'<small>'+ (p?.progress||0)+' / '+c.goal+'</small>'+ (p?.claimed?'<p class="positive">Resgatado</p>':p?action("Resgatar","claim",c.id,p.progress<c.goal):action("Aceitar contrato","contract",c.id,l<c.level)));}).join("");
 const partners=Object.entries(s.empire?.soldBrands||{}).sort((a,b)=>b[1]-a[1]).slice(0,16).map(([b,n])=>card(b,'<p>'+n+' / 20 vendas · +2 p.p. nas novas propostas da marca</p>'+progress(Math.min(20,n),20)+(e.partners[b]?'<b class="positive">Parceiro oficial</b>':action("Firmar parceria","partner",b,n<20)))).join("");
 const stock=s.inventory.filter(u=>!u.service&&!u.exhibition&&!u.displayed&&!u.warrantyLoan&&!u.history?.quarantine).slice(0,18);
 return '<section class="empire-hero expansion70-hero"><div><span>IMPÉRIO 44K</span><h1>Uma carreira. Muitas estratégias.</h1><p>Negocie contratos, conquiste marcas e leve sua concessionária a novos mercados.</p></div></section>'+
 '<h2 class="section-title">Sua estratégia</h2><div class="empire-grid">'+Object.entries(routes70).map(([id,x])=>card(x.name,'<p>'+esc(x.description)+'</p>'+ (e.route===id?'<b class="positive">Estratégia ativa</b>':action("Escolher","route",id,e.routeChanged&&Date.now()-e.routeChanged<86400000)))).join("")+'</div>'+
 '<h2 class="section-title">Contratos da semana</h2><p>As metas começam ao aceitar o contrato. Novos contratos toda semana.</p><div class="empire-grid">'+contracts+'</div>'+
 '<h2 class="section-title">Franquias</h2>'+card("Rede de lojas · "+(e.franchise||0)+"/3",f?'<p>Nível '+f.level+' · '+BRL(f.cost)+' · +'+f.slots+' vagas permanentes</p>'+action("Adquirir franquia","franchise","",l<f.level||s.cash<f.cost):'<p>Rede completa.</p>')+
 '<h2 class="section-title">Parcerias de fábrica</h2><div class="empire-grid">'+(partners||'<p>Realize suas primeiras vendas para desbloquear marcas.</p>')+'</div>'+
 '<h2 class="section-title">Clientes recorrentes</h2><div class="empire-grid">'+(Object.entries(e.clients).sort((a,b)=>b[1].n-a[1].n).slice(0,12).map(([name,v])=>card(name,'<p>'+v.n+' negócio(s) · '+esc(v.brand)+'</p>')).join("")||'<p>Conclua vendas para formar sua carteira.</p>')+'</div>'+
 '<h2 class="section-title">Concurso de conservação</h2><p>Prepare um veículo e compare sua pontuação com a meta. Resultado em 15 minutos, sem sorteio. Uma inscrição a cada 6h.</p>'+
 (r?card("Inscrito · "+esc(getItem(r.modelId)?.model||""),'<p>Pontuação '+r.score+' / '+r.target+'</p><b data-countdown="'+r.end+'">'+clock(r.end-Date.now())+'</b>'):'<div class="empire-grid">'+stock.map(u=>{const c=getItem(u.modelId);if(!c)return "";return card(c.brand+" "+c.model,img(c)+'<p>Pontuação '+(competitionScore70(u)+(e.route==="collector"?25:0))+' · taxa '+BRL(Math.max(500,Math.min(25000,Math.round(c.price*.001))))+'</p>'+action("Inscrever","compete",u.id,l<3||e.lastCompetition&&Date.now()-e.lastCompetition<21600000));}).join("")+'</div>')+
 '<div class="empire-grid">'+e.results.slice(0,3).map(x=>card(x.won?"Meta atingida":"Meta não atingida",'<p>'+esc(getItem(x.modelId)?.model||"Veículo")+' · '+x.score+' / '+x.target+'</p><b>'+BRL(x.prize)+'</b>')).join("")+'</div>';
}
export function history70UI(u){
 const c=getItem(u.modelId);return '<div class="panel"><h2>'+esc(c?.brand+" "+c?.model)+'</h2>'+img(c)+'<p><b>Registro 44K:</b> '+esc(serial70(u))+'</p><p>Condição '+u.condition+'% · limpeza '+(u.cleanliness??100)+'% · custo '+BRL(u.cost)+'</p><p>'+esc(u.history?.label||"Sem ocorrência registrada")+'</p><h3>Histórico a partir desta versão</h3>'+((u.provenance70||[]).map(x=>'<p>'+esc(x.action)+' · '+new Date(x.at).toLocaleString("pt-BR")+'</p>').join("")||'<p>Sem operações registradas desde a atualização.</p>')+'</div>';
}
