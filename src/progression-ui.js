import {gameNow} from "./server-clock806.js";
import {variantLocked} from "./variants.js";
import { cars,getItem,packs } from "./catalog.js";
import { careerLevel,careerTitle,xpForLevel,MAX_CAREER_LEVEL,featureUnlocked,researchNodes,researchBlock,researchPrice,techBonus,reputation,featureLevels } from "./progression.js";
import { requiredLevel,activeVIP,availableAt } from "./season.js";
import { MARCH_RELEASE,MARCH_PASS,MARCH_VIP } from "./march.js";
import { esc,img,BRL,clock,compact,btn,num,progress,head } from "./ui.js";
export function countdown(at,label=""){
 return '<div class="season-countdown"><small>'+esc(label)+'</small><strong data-countdown="'+at+'">'+clock(at-gameNow())+'</strong></div>';
}
export function marchBanner(s,now=gameNow()){
 const upcoming=cars.filter(c=>c.releaseAt>now&&c.season73&&!(c.variantOf&&c.color)).sort((a,b)=>a.releaseAt-b.releaseAt),next=upcoming[0];if(!next)return "";
 const d=new Date(next.releaseAt-10800000),q=Math.floor(d.getUTCMonth()/3)+1,year=d.getUTCFullYear(),season=year===2026?"Encerramento da temporada 1":"Temporada "+(q+1)+" · "+year,rest=upcoming.filter(c=>{const a=new Date(c.releaseAt-10800000);return a.getUTCFullYear()===year&&Math.floor(a.getUTCMonth()/3)+1===q});
 return '<section class="march-hero"><div class="march-copy"><span class="eyebrow neon">'+esc(season.toUpperCase())+'</span><h2>O futuro chegou à Garagem.</h2><p>'+rest.length+' estreias programadas neste trimestre. Próxima: '+esc(next.brand+" "+next.model)+'.</p>'+countdown(next.releaseAt,"Próxima estreia")+'<div class="season-dates">'+esc(rest.slice(0,4).map(c=>c.brand+" "+c.model).join(" · "))+'</div>'+btn("Explorar lançamentos","market-tab-go",'data-tab="upcoming"',"primary")+'</div><div class="march-art">'+img(next)+'</div></section>';
}
export function careerBadge(s){
 const l=careerLevel(s),curr=xpForLevel(l),next=xpForLevel(Math.min(MAX_CAREER_LEVEL,l+1));
 return '<button type="button" class="career-badge" data-action="nav" data-page="progression"><span><b>Nível '+l+'</b> · '+esc(careerTitle(s))+'</span>'+progress(Math.max(0,s.xp-curr),Math.max(1,next-curr))+'<small>'+(l===MAX_CAREER_LEVEL?"Nível máximo":num(Math.max(0,next-s.xp))+" XP até nível "+(l+1))+'</small></button>';
}
export function progressionPage(s){
 const l=careerLevel(s),active=s.researchActive;
 const upcoming=cars.filter(c=>!variantLocked(c)&&requiredLevel(c)>l&&!["Leilão","Supercoleção","Coleção","VIP","CarPass","Fragmentos"].includes(c.category)).sort((a,b)=>requiredLevel(a)-requiredLevel(b)||a.price-b.price).slice(0,8);
 return head("Árvore de evolução","Carreira, tecnologias e expansão da sua concessionária.")+
 '<div class="panel career-hero"><div><span class="eyebrow neon">CARREIRA 44K</span><h2>'+esc(careerTitle(s))+' · nível '+l+'</h2>'+careerBadge(s)+'</div><div><small>Reputação</small><strong>'+reputation(s)+'/100</strong>'+progress(reputation(s),100)+'</div><div><small>Chance adicional de venda</small><strong>+'+techBonus(s,"chance")+' p.p.</strong></div></div>'+
 '<div class="empire-stats"><div class="panel"><small>Vendidos</small><h2>'+num(s.sales)+'</h2></div><div class="panel"><small>Comprados</small><h2>'+num(s.purchases)+'</h2></div><div class="panel"><small>Lucro acumulado</small><h2>'+BRL(s.profit)+'</h2></div></div><details class="panel quick-disclosure"><summary>Veículos liberados ('+cars.filter(c=>availableAt(c,s)&&requiredLevel(c)<=l&&!variantLocked(c)).length+')</summary><div class="unlock-grid">'+cars.filter(c=>availableAt(c,s)&&requiredLevel(c)<=l&&!variantLocked(c)).map(c=>'<article class="panel unlock-car">'+img(c)+'<b>'+esc(c.brand+" "+c.model)+'</b></article>').join("")+'</div></details><h2 class="section-title">Desbloqueios da carreira</h2><div class="unlock-grid">'+Object.entries(featureLevels).map(([k,v])=>'<div class="panel"><b>'+({auctions:"Leilão",connect:"Marketplace",fragments:"Fragmentos",vip:"Mercado VIP"}[k])+'</b><small>'+ (featureUnlocked(s,k)?"Disponível":"Nível "+v)+'</small></div>').join("")+'</div>'+
 '<h2 class="section-title">Próximos veículos</h2><div class="unlock-grid">'+upcoming.map(c=>'<article class="panel unlock-car">'+img(c)+'<b>'+esc(c.brand+" "+c.model)+'</b><small>🔒 Nível '+requiredLevel(c)+' · '+compact(c.price)+'</small></article>').join("")+'</div>'+
 '<h2 class="section-title">Tecnologias & equipamentos</h2>'+(active?'<div class="panel research-active"><b>Em pesquisa: '+esc(researchNodes.find(n=>n.id===active.id)?.name||active.id)+'</b>'+countdown(active.end,"Tempo restante")+'</div>':"")+
 '<div class="research-tree">'+["Comercial","Oficina","Reputação"].map(branch=>'<section class="research-branch"><h3>'+branch+'</h3>'+researchNodes.filter(n=>n.branch===branch).map((n,i)=>{const done=s.researchDone?.includes(n.id),working=active?.id===n.id,block=researchBlock(s,n),p=researchPrice(s,n);return '<article class="research-node '+(done?"done":working?"working":block?"locked":"ready")+'"><div class="research-node-title"><small>'+esc(n.kind)+' · Nível '+n.level+'</small><h3>'+esc(n.name)+'</h3></div><p>'+esc(n.description)+'</p>'+(n.needs.length?'<small>Pré-requisitos: '+n.needs.map(id=>researchNodes.find(x=>x.id===id).name).join(", ")+'</small>':"")+'<div class="research-cost">'+compact(p.cash)+' · '+num(p.pistons)+' ◉ · '+clock(n.seconds*1000)+'</div>'+btn(done?"Concluída":working?"Em andamento":block||"Iniciar", "research",'data-id="'+n.id+'" '+(block?"disabled":""),block?"outline":"primary")+'</article>';}).join("")+'</section>').join("")+'</div>';
}
export const garageOptions={floor:["Concreto","Cerâmica grafite","Mármore"],walls:["Grafite","Painel madeira","Branco gelo"],light:["Neutro","Neon azul","Dourado"],furniture:["Minimalista","Lounge","Exposição"]};
export function vipGarage(s){
 if(!activeVIP(s))return head("Garagem 3D","Personalize sua exposição particular.")+'<div class="march-hero"><div class="march-copy"><h2>Seu acervo merece um showroom.</h2><p>Disponível para membros do Passe VIP.</p>'+btn("Ver benefícios","nav",'data-page="club"',"primary")+'</div><div class="march-art">'+img(getItem("v160"))+'</div></div>';
 const g=s.garageStyle||{},stock=[...s.inventory].sort((a,b)=>(getItem(b.modelId)?.price||0)-(getItem(a.modelId)?.price||0)).slice(0,10);
 return head("Garagem 3D","Cenário em perspectiva para exibir até dez veículos mais valiosos que você possui.")+
 '<div class="vip-garage" data-floor="'+esc(g.floor||"Concreto")+'" data-walls="'+esc(g.walls||"Grafite")+'" data-light="'+esc(g.light||"Neutro")+'" data-furniture="'+esc(g.furniture||"Minimalista")+'"><div class="garage-sign">GARAGEM 44K · '+esc(s.name)+'</div><div class="garage-cars">'+stock.map(u=>'<div class="garage-slot">'+img(getItem(u.modelId))+'<span>'+esc(getItem(u.modelId).model)+'</span></div>').join("")+'</div><div class="garage-floor"></div></div><div class="feature-grid">'+Object.entries(garageOptions).map(([k,opts])=>'<div class="panel"><h3>'+({floor:"Piso",walls:"Paredes",light:"Iluminação",furniture:"Móveis"}[k])+'</h3>'+opts.map((o,i)=>btn(esc(o)+(g[k]===o?" · equipado":i?" · "+(i*150)+" ◉":""),"garage-style",'data-key="'+k+'" data-id="'+esc(o)+'"',"outline")).join("")+'</div>').join("")+'</div>';
}
export function lockedFeature(s,key){
 const label={auctions:"Leilão",connect:"Marketplace",fragments:"Mercado de fragmentos",vip:"Mercado VIP"}[key];
 return '<div class="feature-lock-art">'+img(getItem(key==="auctions"?"v143":"v160"))+'</div><h2>🔒 '+label+'</h2><p>Desbloqueia no nível '+featureLevels[key]+'. Seu nível atual é '+careerLevel(s)+'.</p>'+btn("Ver árvore de evolução","nav",'data-page="progression"',"primary")+' '+btn("Conhecer benefícios","nav",'data-page="club"',"outline");
}
export function packDescription(p,s){
 const pass=cars.filter(c=>!variantLocked(c)&&c.category==="CarPass"&&availableAt(c,s)),eligible=cars.filter(c=>!variantLocked(c)&&(!c.dynamic&&!c.customRelease||c.releaseAt<=gameNow())),all=eligible.length,wealth=list=>compact(list.reduce((sum,c)=>sum+c.price,0));
 if(p.collector)return "5 unidades de cada modelo, inclusive exclusivos; novos cadastros são entregues na estreia: "+num(all*5)+" veículos · patrimônio estimado "+compact(eligible.reduce((sum,c)=>sum+c.price*5,0))+".";
 if(p.pass&&p.vip)return "CarPass completo + Passe VIP por 30 dias. Acesso 15 dias antes em março, +20% XP total e recompensas VIP 30% maiores.";
 if(p.pass)return "Receba "+pass.length+" veículos CarPass já disponíveis (patrimônio estimado "+wealth(pass)+") e futuros lançamentos. +10% de XP e acesso 15 dias antes em março.";
 if(p.vip)return "Acesso exclusivo ao Mercado VIP durante 30 dias, até 100 vendas/compras diárias, showroom personalizável, +30% nas recompensas comuns e 10 dias antecipados em março.";
 if(p.club)return "Limites de vendas conforme assinatura, voltar ilimitado, 2× lucro positivo, +10% XP, Marketplace para anunciar (+20% sobre lucro dobrado e risco máximo de 2% em NPC), equipe automática opcional, +30.000 pistões, 7 dias de Le Mans e 50% de desconto em pacotes de pistões selecionados. Um lançamento de presente.";
 if(p.fragments)return num(p.fragments)+" fragmentos";if(p.ipvaTokens)return num(p.ipvaTokens)+" bônus IPVA";if(p.superTokens)return num(p.superTokens)+" Super Vendas";if(p.megaphones)return num(p.megaphones)+" megafones";return num(p.pistons)+" pistões.";
}

export function publicGarage(p){const list=(p.garagePublic||[]).map(getItem).filter(Boolean);return '<div class="vip-garage public-garage"><div class="garage-sign">'+esc(p.name)+'</div><div class="garage-cars">'+list.map(c=>'<div class="garage-slot">'+img(c)+'<span>'+esc(c.model)+'</span></div>').join("")+'</div><div class="garage-floor"></div></div>'+(!list.length?'<p>Este jogador ainda não expôs veículos.</p>':"");}
