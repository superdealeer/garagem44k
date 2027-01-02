import {gameNow} from "./server-clock806.js";
import {state70,routes70,challenges70,contractReward70,franchises70,competitionScore70,serial70} from "./expansion70.js";
import {careerLevel} from "./progression.js";
import {getItem} from "./catalog.js";
import {BRL,esc,btn,clock,progress,img} from "./ui.js";
const action=(t,op,id="",disabled=false)=>btn(t,"expansion70-action",'data-op="'+op+'" data-id="'+esc(id)+'" '+(disabled?"disabled":""),"primary");
const card=(t,b)=>'<article class="panel empire-card"><h2>'+esc(t)+'</h2>'+b+'</article>';
export function expansion70Page(s,clubs=[],uid="",part="all"){
 const e=state70(s),l=careerLevel(s),f=franchises70[e.franchise||0],r=e.competition,b=e.barn,bc=getItem(b?.offer?.modelId);
 const own=clubs.find(x=>x.id===e.clubId),week=e.week;const network=own?card(own.name,"<p>"+Object.keys(own.members||{}).length+" / 25 membros · "+Object.values(own.members||{}).filter(m=>m.week===week).reduce((a,m)=>a+m.score,0)+" vendas registradas nesta semana</p>"+progress(Math.min(100,Object.values(own.members||{}).filter(m=>m.week===week).reduce((a,m)=>a+m.score,0)),100)+"<p>Meta coletiva: 100 vendas</p>"+Object.values(own.members||{}).sort((a,b)=>b.score-a.score).map(m=>"<p>"+esc(m.name)+" · "+(m.week===week?m.score:0)+" vendas</p>").join("")+btn("Registrar minhas vendas","club70-action",'data-op="clubContribute70"',"primary")+btn("Sair / dissolver","club70-action",'data-op="clubLeave70"',"outline")):e.clubId?card("Meu clube","<p>Atualize a lista para consultar os membros.</p>"):card("Fundar clube",'<form data-club70-create><label>Nome<input name="name" required maxlength="50"></label><button class="btn primary" type="submit">Criar clube</button></form>')+clubs.map(c=>card(c.name,"<p>"+Object.keys(c.members||{}).length+" / 25 membros</p>"+btn("Participar","club70-action",'data-op="clubJoin70" data-id="'+esc(c.id)+'"',"outline"))).join("");
 const stock=s.inventory.filter(u=>!u.service&&!u.exhibition&&!u.displayed&&!u.warrantyLoan&&!u.branch72&&!u.history?.quarantine).slice(0,18);
 const strategy='<h2 class="section-title">Estratégia da concessionária</h2><div class="empire-grid">'+Object.entries(routes70).map(([id,x])=>card(x.name,'<p>'+esc(x.description)+'</p>'+(e.route===id?'<b class="positive">Estratégia ativa</b>':action("Escolher","route",id,e.routeChanged&&gameNow()-e.routeChanged<86400000)))).join("")+'</div><h2 class="section-title">Franquias</h2>'+card("Rede de lojas · "+(e.franchise||0)+"/3",f?'<p>Nível '+f.level+' · '+BRL(f.cost)+' · +'+f.slots+' vagas permanentes</p>'+action("Adquirir franquia","franchise","",l<f.level||s.cash<f.cost):'<p>Rede completa.</p>');
 const loyalty='<details class="panel" '+(part==="clients"?'':'')+'><summary><b>Clientes recorrentes</b> · '+Object.keys(e.clients).length+' contatos</summary><div class="empire-grid">'+(Object.entries(e.clients).sort((a,b)=>b[1].n-a[1].n).slice(0,12).map(([name,v])=>card(name,'<p>'+v.n+' negócio(s) · '+esc(v.brand)+'</p>')).join("")||'<p>Conclua vendas para formar sua carteira.</p>')+'</div></details>';
 const club='<h2 class="section-title">Clubes de concessionárias</h2><p>Trabalhe com outros jogadores e acompanhe a meta semanal compartilhada.</p>'+btn("Atualizar clubes","club70-refresh","","outline")+'<div class="empire-grid">'+network+'</div>';
 const contest='<h2 class="section-title">Concurso de conservação</h2><p>Prepare um veículo e compare sua pontuação com a meta. Resultado em 15 minutos, sem sorteio. Uma inscrição a cada 6h.</p>'+
 (r?card("Inscrito · "+esc(getItem(r.modelId)?.model||""),'<p>Pontuação '+r.score+' / '+r.target+'</p><b data-countdown="'+r.end+'">'+clock(r.end-gameNow())+'</b>'):'<div class="empire-grid">'+stock.map(u=>{const c=getItem(u.modelId);if(!c)return "";return card(c.brand+" "+c.model,img(c)+'<p>Pontuação '+(competitionScore70(u)+(e.route==="collector"?25:0))+' · taxa '+BRL(Math.max(500,Math.min(25000,Math.round(c.price*.001))))+'</p>'+action("Inscrever","compete",u.id,l<3||e.lastCompetition&&gameNow()-e.lastCompetition<21600000));}).join("")+'</div>')+
 '<div class="empire-grid">'+e.results.slice(0,3).map(x=>card(x.won?"Meta atingida":"Meta não atingida",'<p>'+esc(getItem(x.modelId)?.model||"Veículo")+' · '+x.score+' / '+x.target+'</p><b>'+BRL(x.prize)+'</b>')).join("")+'</div>';
 if(part==="strategy")return strategy;
 if(part==="clients")return loyalty;
 if(part==="clubs")return club;
 if(part==="contest")return contest;
 // Route used by saved shortcuts only: point to the natural navigation of each system.
 return '<section class="empire-hero expansion70-hero"><div><h1>Império 44K</h1><p>As atividades agora estão nos respectivos menus.</p></div></section><div class="empire-grid">'+[["Contratos de fabricantes","brand-contracts"],["Achados de galpão","barn-explore"],["Gestão da loja","store"],["Clubes","club"],["Eventos e competições","events"]].map(([name,p])=>card(name,btn("Acessar","nav",'data-page="'+p+'"',"primary"))).join("")+'</div>';

}
export function history70UI(u){
 const c=getItem(u.modelId);return '<div class="panel"><h2>'+esc(c?.brand+" "+c?.model)+'</h2>'+img(c)+'<p><b>Registro 44K:</b> '+esc(serial70(u))+'</p><p>Condição '+u.condition+'% · limpeza '+(u.cleanliness??100)+'% · custo '+BRL(u.cost)+'</p><p>'+esc(u.history?.label||"Sem ocorrência registrada")+'</p><h3>Histórico a partir desta versão</h3>'+((u.provenance70||[]).map(x=>'<p>'+esc(x.action)+' · '+new Date(x.at).toLocaleString("pt-BR")+'</p>').join("")||'<p>Sem operações registradas desde a atualização.</p>')+'</div>';
}
