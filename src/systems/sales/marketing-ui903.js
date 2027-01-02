import {channels903,adQuote903,factor903} from "./marketing903.js";
import {getItem} from "../../catalog.js";
import {PROFILES900} from "./config900.js";
import {availableUnit} from "../../empire.js";
import {esc,BRL,btn,num,compactImg,img,clock} from "../../ui.js";
import {gameNow} from "../../server-clock806.js";
const labels={economico:"Econômico",pragmatico:"Pragmático",agressivo:"Agressivo",urgente:"Urgente",premium:"Premium",entusiasta:"Entusiasta",colecionador:"Colecionador"};
const profileText=p=>p.map(x=>labels[x]||x).join(" · ");
const row=(name,v)=>'<div class="media903-row"><span>'+name+'</span><strong>'+BRL(v)+'</strong></div>';
export function adPreview903(s,u,plan,asking,budget,target){
 try{const q=adQuote903(s,u,plan,asking,budget,target);return '<div class="media903-quote"><h3>Margem líquida prevista</h3>'+row("Preço anunciado",q.asking)+row("Custo do veículo",-u.cost)+row("Listagem",-q.listFee)+row("Taxa de venda",-q.fees.platform)+row("Outros encargos da venda",-(q.fees.total-q.fees.platform))+row(q.custom?"Teto de mídia":"Custo de mídia",-q.media)+'<div class="media903-total '+(q.net<0?"negative":"positive")+'">'+BRL(q.net)+'</div><small>Alcance potencial: '+num(q.reach)+' · Fator Tier '+q.tier+': '+q.factor+'×</small>'+(q.expensive||q.net<0?'<p class="media903-warning">Custo de mídia acima da margem do veículo. Considere Vitrine Orgânica ou Classificados.</p>':"")+(q.overpriced?'<p class="media903-warning">Preço acima de 130% da referência reduz drasticamente a conversão.</p>':"")+'</div>';}catch(e){return '<p class="media903-warning">'+esc(e.message)+'</p>';}
}
export function adForm903(s,u,c,preset=null){
 const factor=factor903(c.price),tier=[1,3,10,40,150].indexOf(factor)+1;
 const choices=channels903.filter(p=>!(p.minTier>tier)).map(p=>p.id).concat("custom"),plan=choices.includes(preset?.planId)?preset.planId:"organic",asking=Math.round(Math.min(c.price*15,Math.max(Math.round(c.price*.8),Number(preset?.asking)||c.price))),budget=Math.max(500*factor,Number(preset?.budget)||500*factor),target=Object.hasOwn(labels,preset?.target)?preset.target:"all";
 return '<form id="ad-form" class="media903-form" data-id="'+esc(u.id)+'"><div class="media903-vehicle">'+compactImg(c)+'<div><h2>'+esc(c.model)+'</h2><small>Tier '+tier+' · referência '+BRL(c.price)+'</small></div></div>'+(preset?'<p class="muted">Uma nova campanha será criada com os custos atuais de mídia e listagem. O histórico e as conversas do anúncio anterior serão preservados.</p>':"")+'<label>Preço anunciado (R$)<input name="asking" type="number" required min="'+Math.round(c.price*.8)+'" max="'+c.price*15+'" value="'+asking+'"></label><label>Canal de publicidade<select name="plan">'+channels903.map(p=>'<option value="'+p.id+'"'+(p.minTier>tier?" disabled":"")+(plan===p.id?" selected":"")+'>'+p.name+' · '+BRL(p.cost*factor)+(p.minTier>tier?" (Tier 3+)":"")+'</option>').join("")+'<option value="custom"'+(plan==="custom"?" selected":"")+'>Campanha personalizada</option></select></label><div data-custom903 '+(plan==="custom"?"":"hidden")+'><label>Teto de orçamento (R$)<input name="reach" type="number" min="'+500*factor+'" value="'+budget+'"></label><label>Público<select name="target"><option value="all">Amplo · R$ 1,50 / bloco</option>'+Object.entries(labels).map(([id,label])=>'<option value="'+id+'"'+(id===target?" selected":"")+'>'+label+' · R$ 3 / bloco</option>').join("")+'</select></label><small>10 impressões por bloco · saldo não consumido devolvido ao encerrar.</small></div><div data-ad-preview903>'+adPreview903(s,u,plan,asking,budget,target)+'</div><button class="btn primary" type="submit">'+(preset?"Confirmar nova campanha":"Publicar anúncio")+'</button></form>';
}
export const campaignStatus914=(a,now=gameNow())=>a.closed||a.ends>0&&a.ends<=now?"closed":a.paused?"paused":"active";
const amount914=n=>Math.max(0,Number(n)||0);
const mediaUsed914=a=>amount914(a.marketing903&&a.planId==="custom"?a.spent:a.cost);
export function campaignSummary914(ads,now=gameNow()){
 return (ads||[]).reduce((r,a)=>{r.total++;if(campaignStatus914(a,now)==="active")r.active++;else if(campaignStatus914(a,now)==="paused")r.paused++;r.leads+=amount914(a.leads);r.refunded+=amount914(a.refund903);r.invested+=mediaUsed914(a);return r;},{total:0,active:0,paused:0,leads:0,refunded:0,invested:0});
}
const status914={closed:"Encerrado",paused:"Pausado",active:"Ativo"};
const planName914=a=>channels903.find(p=>p.id===a.planId)?.name||({custom:"Personalizada",social:"Anunciar no Jornal",boost:"Anunciar na Televisão",campaign:"Redes sociais"})[a.planId]||a.planId||"Campanha";
const statusBadge914=status=>'<span class="ad914-status '+status+'"><span aria-hidden="true"></span>'+status914[status]+'</span>';
const attributes914=a=>'data-id="'+esc(a.id)+'"';
export function canReactivate914(s,a,now=gameNow()){
 return !!(campaignStatus914(a,now)==="closed"&&s.club&&availableUnit(s.inventory?.find(u=>u.id===a.unitId))&&getItem(a.modelId)&&!(s.ads||[]).some(x=>x.id!==a.id&&x.unitId===a.unitId&&campaignStatus914(x,now)!=="closed"));
}
function adMoneyRows914(a){
 const custom=a.marketing903&&a.planId==="custom",status=campaignStatus914(a),spent=mediaUsed914(a),budget=amount914(a.budget),refunded=amount914(a.refund903);
 return (custom?row("Consumido",spent)+row("Teto",budget)+(status==="closed"?a.refunded903||a.refund903!=null?'<div class="media903-row"><span>Devolvido</span><strong class="ad914-refund">'+BRL(refunded)+'</strong></div>':'<div class="media903-row"><span>Devolução</span><small>Aguardando conciliação</small></div>':row("Saldo reservado",Math.max(0,budget-spent))):row("Mídia",spent))+row("Listagem",amount914(a.listFee));
}
function budgetBar914(a){
 if(!a.marketing903||a.planId!=="custom")return '<div class="ad914-budget"><span>'+ (mediaUsed914(a)?"Mídia contratada":"Sem custo de mídia")+'</span><strong>'+BRL(mediaUsed914(a))+'</strong></div>';
 const budget=amount914(a.budget),spent=mediaUsed914(a),pct=budget?Math.min(100,spent/budget*100):0;
 return '<div class="ad914-budget"><span>Consumo: <b>'+BRL(spent)+'</b></span><span>Teto: <b>'+BRL(budget)+'</b></span></div><div class="ad914-progress" role="progressbar" aria-label="Orçamento consumido" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(pct)+'"><span style="width:'+pct.toFixed(2)+'%"></span></div>';
}
function campaignActions914(s,a,detail=false){
 const status=campaignStatus914(a),custom=a.marketing903&&a.planId==="custom",attrs=attributes914(a),buttons=[];
 if(!detail)buttons.push(btn("Ver detalhes","ad-details914",attrs,"outline"));
 if(status==="closed"){
  buttons.push(btn("Reativar","ad-reactivate914",attrs+(canReactivate914(s,a)?"":' disabled title="Exige veículo disponível no estoque, Super Concessionária e nenhum anúncio ativo para o exemplar."'),"primary"));
 }else if(custom){
  buttons.push(btn(status==="paused"?"Ajustar teto":"Impulsionar","ad-control903",attrs+' data-op="budget"',"primary"));
  if(detail)buttons.push(btn(status==="paused"?"Retomar":"Pausar","ad-control903",attrs+' data-op="'+(status==="paused"?"resume":"pause")+'"',"outline"));
 }else if(!detail)buttons.push(btn("Encerrar","ad-control903",attrs+' data-op="end"',"outline"));
 if(detail&&status!=="closed")buttons.push(btn("Encerrar","ad-control903",attrs+' data-op="end"',"outline"));
 return '<div class="ad914-actions">'+buttons.join("")+'</div>';
}
function adMetrics914(a){
 return '<div class="ad914-metrics"><div><small>Visualizações</small><strong>'+num(amount914(a.views))+'</strong></div><div><small>Leads</small><strong>'+num(amount914(a.leads))+'</strong></div></div>';
}
function adCard914(s,a){
 const c=getItem(a.modelId),status=campaignStatus914(a);
 return '<article class="ad914-card '+status+'"><div class="ad914-art">'+img(c,"ad914-photo")+'</div><div class="ad914-name"><h3>'+esc(c?.model||"Veículo")+'</h3>'+statusBadge914(status)+'</div><small class="ad914-channel">'+esc(planName914(a))+'</small><strong class="ad914-price">'+BRL(amount914(a.asking))+'</strong>'+adMetrics914(a)+(status==="active"&&a.ends>0?'<small class="ad914-timer">Termina em <span data-countdown="'+a.ends+'">'+clock(a.ends-gameNow())+'</span></small>':"")+budgetBar914(a)+'<div class="ad914-money">'+adMoneyRows914(a)+'</div>'+campaignActions914(s,a)+'</article>';
}
export function adDetails914(s,a){
 const c=getItem(a.modelId),status=campaignStatus914(a),chats=(s.chat||[]).filter(x=>x.adId903===a.id),date=t=>new Date(t).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"});
 return '<section class="ad914-card ad914-detail '+status+'"><div class="ad914-art">'+img(c,"ad914-photo")+'</div><div class="ad914-name"><h3>'+esc(c?.model||"Veículo")+'</h3>'+statusBadge914(status)+'</div><small>'+esc(planName914(a))+'</small><strong class="ad914-price">'+BRL(amount914(a.asking))+'</strong>'+adMetrics914(a)+budgetBar914(a)+'<div class="ad914-money">'+adMoneyRows914(a)+'</div>'+(a.created?'<small>Publicação: '+esc(date(a.created))+'</small>':"")+(a.ends?'<small>Fim programado: '+esc(date(a.ends))+'</small>':"")+(chats.length?'<div class="ad914-chat-list"><strong>Conversas geradas</strong>'+chats.map(c=>btn(esc(c.name||"Cliente")+' · '+(c.status==="open"?"Aberta":c.status==="done"?"Negócio concluído":"Encerrada"),"ad-chat914",'data-id="'+esc(c.id)+'"',"outline")).join("")+'</div>':"")+campaignActions914(s,a,true)+'</section>';
}
export function adPanel903(s){
 const now=gameNow(),ads=[...(s.ads||[])],summary=campaignSummary914(ads,now),order={active:0,paused:1,closed:2},ordered=ads.sort((a,b)=>order[campaignStatus914(a,now)]-order[campaignStatus914(b,now)]||(b.created||0)-(a.created||0));
 const stat=(label,value,cls="")=>'<div class="ad914-summary-stat '+cls+'"><small>'+label+'</small><strong>'+value+'</strong></div>';
 return '<section class="marketplace903"><header class="media903-head"><div><h2>44K Media</h2><p>Escolha o canal de divulgação conforme o veículo e sua margem.</p></div>'+btn("Selecionar veículo","market-tab-go",'data-tab="stock"',"primary")+'</header><div class="media903-grid">'+channels903.map(p=>'<article class="media903-card '+(p.minTier?"media903-premium":"")+'"><h3>'+esc(p.name)+'</h3><strong>'+BRL(p.cost)+'</strong><small>Base Tier 1'+(p.minTier?" · liberado no Tier 3":"")+'</small><p>'+num(p.reach)+' de alcance · '+(p.duration?p.duration/60000+" min":"Contínuo")+'</p><small>'+profileText(p.profiles)+'</small></article>').join("")+'<article class="media903-card"><h3>Campanha personalizada</h3><strong>A partir de R$ 500</strong><small>Orçamento por Tier · público amplo ou segmentado</small><p>Controle de gastos e pausas; sem prazo fixo.</p></article></div><section class="ad914-board"><header class="ad914-header"><div><h2>Meus anúncios <span aria-hidden="true"></span></h2><p>Campanhas e desempenho de vendas</p></div><div class="ad914-summary">'+stat("Ativos / anúncios",summary.active+" / "+summary.total,"active")+stat("Total de leads",num(summary.leads))+stat("Devolvido total",BRL(summary.refunded),"refund")+stat("Mídia investida",BRL(summary.invested))+'</div></header>'+(summary.paused?'<div class="ad914-paused">'+num(summary.paused)+' campanha(s) pausada(s)</div>':"")+(ordered.length?'<div class="ad914-grid">'+ordered.map(a=>adCard914(s,a)).join("")+'</div>':'<div class="panel">Você ainda não publicou anúncios.</div>')+'</section></section>';
}
