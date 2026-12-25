import {backgroundField} from "./studio-ui.js";
import {getItem} from "./catalog.js";
import {esc,btn,compactImg,sceneArt,clock} from "./ui.js";
import {vehicleOptions} from "./visual-admin-ui.js";
import {ANNOUNCEMENT_TYPES,activeAnnouncements} from "./announcements.js";
const when=t=>new Date(t).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"});
export function announcementAdmin(world={}){
 const now=Date.now(),items=(world.announcements||[]).filter(a=>a.end>now).sort((a,b)=>a.start-b.start);
 return '<section class="panel announcement-admin"><h2>Comunicados do jogo</h2><p>Publique avisos para todos os jogadores, com um veículo escolhido no catálogo. Sem datas, aparece imediatamente por três dias.</p><form class="admin-form announcement-form" data-admin-operation="announcement"><div class="create-model-fields"><label>Tipo<select name="type">'+ANNOUNCEMENT_TYPES.map(t=>'<option>'+esc(t)+'</option>').join("")+'</select></label><label>Veículo em destaque<select name="modelId" data-notice-select required>'+vehicleOptions("","Escolha um veículo")+'</select></label><label>Título<input name="title" required maxlength="90"></label><label>Início (BRT, opcional)<input type="datetime-local" name="start"></label><label>Fim (BRT, opcional)<input type="datetime-local" name="end"></label>'+backgroundField("","background","Cenário padrão do comunicado")+'</div><div class="notice-preview" data-notice-preview hidden></div><label>Mensagem<textarea name="message" required maxlength="500" rows="4" placeholder="Escreva seu aviso aos jogadores"></textarea></label><button type="submit" class="btn primary">Publicar comunicado</button></form>'+
 (items.length?'<h3>Ativos e programados</h3>'+items.map(a=>'<div class="announcement-admin-row"><div><b>'+esc(a.title)+'</b><small>'+esc(a.start>now?"Programado":"Em divulgação")+' · '+esc(when(a.start))+' — '+esc(when(a.end))+' (BRT)</small></div>'+btn("Encerrar","admin-end-announcement",'data-id="'+esc(a.id)+'"',"outline small")+'</div>').join(""):'<p class="muted">Nenhum comunicado ativo ou programado.</p>')+'</section>';
}
export function announcementBanner(world,all=false,now=Date.now()){
 const active=activeAnnouncements(world,now);
 if(!active.length)return "";
 return '<section class="announcement-stack" aria-label="Comunicados oficiais">'+active.slice(0,all?active.length:1).map(a=>{const c=getItem(a.modelId);return '<article class="panel announcement-banner '+(a.type==="Aviso importante"||a.type==="Manutenção"?"announcement-urgent":"")+'"><div class="announcement-copy"><span class="eyebrow orange">'+esc(a.type)+' · Garagem 44K</span><h2>'+esc(a.title)+'</h2><p>'+esc(a.message)+'</p><div class="announcement-footer"><small>Disponível por <b data-countdown="'+a.end+'">'+clock(a.end-now)+'</b></small>'+(c?btn("Ver veículo","detail",'data-id="'+esc(c.id)+'"',"outline small"):"")+'</div></div>'+(c?'<div class="announcement-art">'+sceneArt(c,a.background)+'</div>':"")+'</article>';}).join("")+(!all&&active.length>1?btn("Ver todos os "+active.length+" comunicados","nav",'data-page="events"',"outline small"):"")+'</section>';
}
