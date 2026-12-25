import {imageFields} from "./visual-admin-ui.js";
import {cars} from "./catalog.js";
import {esc,btn,img,compactImg,compact,clock,progress} from "./ui.js";
import {CHANNELS,SEGMENTS,SPEC_FIELDS,launchVisible,launchActive,launchStatus,DAY_MS} from "./launches.js";
const select=(title,name,list)=>'<label>'+title+'<select name="'+name+'">'+list.map(v=>'<option>'+esc(v)+'</option>').join("")+'</select></label>';
const field=(title,name,type="text",attrs="")=>'<label>'+title+'<input name="'+name+'" type="'+type+'" '+attrs+'></label>';
export function createVehicleForm(){
 return '<section class="panel create-model-panel"><h2>Novo veículo</h2><p>Cadastre seu modelo e programe a estreia. Sem data escolhida, lançamento em 30 dias e campanha nos últimos 15 dias. Horário de Brasília.</p><form class="admin-form create-model-form" data-admin-operation="createVehicle"><div class="create-model-fields">'+field("Marca","brand","text","required maxlength=100")+field("Modelo / versão","model","text","required maxlength=100")+field("Ano","year","number","required min=1886 max=2100 value=2027")+select("Segmento","segment",SEGMENTS)+select("Coleção / acesso","channel",CHANNELS)+field("Nome da coleção (opcional)","collection","text","maxlength=100")+field("Potência em cv","power","number","min=0 max=10000 value=0")+field("Combustível","fuel","text","placeholder=Gasolina")+field("Lugares","seats","number","min=1 max=100 value=2")+field("Nível mínimo","levelRequired","number","min=1 max=50 value=1")+field("Fragmentos (se exclusivo)","fragments","number","min=1 value=10")+field("Lançamento (opcional, BRT)","release","datetime-local")+field("Preço de lançamento (R$ do jogo)","launchPrice","number","required min=1 max=1000000000000")+field("Preço-base após 15 dias (R$ do jogo)","normalPrice","number","required min=1 max=1000000000000")+'</div><details open><summary>Imagens do veículo</summary>'+imageFields()+'</details><details><summary>Ficha técnica completa</summary><div class="create-model-fields">'+SPEC_FIELDS.map(([k,label])=>field(label,k,"text","maxlength=180")).join("")+'</div></details><button type="submit" class="btn primary">Cadastrar veículo e programar lançamento</button></form></section>';
}
export function launchBanner(s,now=Date.now()){
 const active=cars.filter(c=>launchActive(c,now)).sort((a,b)=>a.releaseAt-b.releaseAt);
 if(!active.length)return "";
 return '<section class="panel launch-banner"><div class="split"><div><span class="eyebrow orange">PRÓXIMAS ESTREIAS</span><h2>'+esc(active[0].brand+" "+active[0].model)+'</h2><p>Conquiste peças e receba um exemplar no lançamento.</p><strong class="launch-clock" data-countdown="'+active[0].releaseAt+'">'+clock(active[0].releaseAt-now)+'</strong></div><div class="launch-banner-image">'+compactImg(active[0])+'</div></div><div class="split"><b>'+launchStatus(s,active[0],now).parts+' / 10 peças'+(active.length>1?" · +"+(active.length-1)+" estreias":"")+'</b>'+btn("Ver campanhas","nav",'data-page="events"',"primary")+'</div></section>';
}
export function launchEvents(s,now=Date.now()){
 const list=cars.filter(c=>launchVisible(c,now)&&(launchActive(c,now)||s.launchEvents?.[c.id])).sort((a,b)=>a.releaseAt-b.releaseAt);
 if(!list.length)return "";
 return '<h2 class="section-title">Campanhas de lançamento</h2><div class="feature-grid">'+list.map(c=>{
  const r=launchStatus(s,c,now);
  return '<article class="panel launch-event"><div class="event-art">'+compactImg(c)+'</div><span class="eyebrow orange">'+(r.active?"EM CAMPANHA":r.delivered?"EXEMPLAR ENTREGUE":"CAMPANHA ENCERRADA")+'</span><h2>'+esc(c.brand+" "+c.model)+'</h2><p>'+esc(c.category)+' · '+compact(c.launchPrice)+'</p>'+(r.active?'<strong class="launch-clock" data-countdown="'+c.releaseAt+'">'+clock(c.releaseAt-now)+'</strong>':"")+'<div class="split"><b>'+r.parts+' / 10 peças</b><small>'+esc(new Date(c.releaseAt).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"}))+' BRT</small></div>'+progress(r.parts,10)+r.tasks.map(t=>'<div class="launch-task"><span>'+esc(t.label)+'<small>'+t.progress+' / '+t.goal+'</small></span><b class="'+(t.done?"positive":"")+'">'+(t.done?"✓ ":"+")+t.parts+' peças</b></div>').join("")+'<p>'+ (r.delivered?"Seu veículo já foi entregue ao estoque.":r.active?"As peças são creditadas automaticamente. Complete as metas para receber o veículo na estreia.":"O prazo para conquistar peças terminou.")+'</p></article>';
 }).join("")+'</div>';
}
export function adminLaunchList(){
 const list=cars.filter(c=>c.dynamic).sort((a,b)=>a.releaseAt-b.releaseAt);
 return list.length?'<section class="panel"><h2>Calendário de veículos cadastrados</h2>'+list.map(c=>'<div class="split launch-task"><div><b>'+esc(c.brand+" "+c.model)+'</b><small>'+esc(c.collection)+' · '+esc(new Date(c.releaseAt).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"}))+' BRT · '+compact(c.launchPrice)+' → '+compact(c.normalPrice)+'</small></div>'+'<div class="split">'+btn("Editar imagens","admin-images",'data-id="'+esc(c.id)+'"',"outline small")+btn("Editar ficha","admin-catalog",'data-id="'+esc(c.id)+'"',"outline small")+'</div>'+'</div>').join("")+'</section>':"";
}
