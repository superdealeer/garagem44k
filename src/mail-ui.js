import {gameNow} from "./server-clock806.js";
import {activeMail,MAIL_TYPES} from "./mail.js";
import {rewardFields,rewardChips} from "./campaign-ui.js";
import {hasCampaignReward} from "./campaign-rewards.js";
import {getItem} from "./catalog.js";
import {esc,btn,head,clock,img} from "./ui.js";
export function mailPage(s,w={},role){
 const list=activeMail({...w,mail:[...(w.mail||[]),...(s.empire?.mail||[])]}),when=t=>new Date(t).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"});
 return head("Correio da Garagem","Comunicados, notas de atualização e presentes.",btn("Ler e coletar tudo","mail-all","","primary"))+
 (role==="admin"?'<div class="mail-admin-link"><a class="btn outline" href="studio.html#mail" target="_blank" rel="noopener">Escrever mensagem no Studio ↗</a></div>':"")+
 '<div class="mail-list">'+(list.length?list.map(m=>{const read=s.mailRead?.includes(m.id),claimed=s.mailClaims?.includes(m.id);return '<article class="panel mail-card '+(!read?"mail-unread":"")+'"><div class="mail-meta"><span class="tag">'+esc(m.type)+'</span><small>'+esc(when(m.start))+' · '+(read?"Lida":"Nova")+'</small></div><h2>'+esc(m.title)+'</h2><p class="mail-text">'+esc(m.body)+'</p><small>Disponível por <b data-countdown="'+m.end+'">'+clock(m.end-gameNow())+'</b></small>'+(m.exhibition?btn("Aceitar convite · −50% no frete","invite-expo",'data-id="'+esc(m.id)+'"',"primary"):"")+(m.reward?.carId?'<div class="mail-reward-art">'+img(getItem(m.reward.carId))+'</div>':"")+(hasCampaignReward(m.reward)||m.reward?.medal||m.reward?.carIds?.length?rewardChips(m.reward)+btn(claimed?"✓ Presente resgatado":"Resgatar presente","claim-mail",'data-id="'+esc(m.id)+'" '+(claimed?"disabled":""),"primary"):"")+(!read?btn("Marcar como lida","read-mail",'data-id="'+esc(m.id)+'"',"outline small"):"")+'</article>';}).join(""):'<div class="panel empty"><h3>Caixa de entrada vazia</h3><p>Novidades e presentes enviados pela Garagem aparecerão aqui.</p></div>')+'</div>';
}
export function mailForm(m={}){
 const date=t=>t?new Date(t-3*3600000).toISOString().slice(0,16):"";
 return (m.id?'<input type="hidden" name="id" value="'+esc(m.id)+'">':"")+'<label>Tipo<select name="type">'+MAIL_TYPES.map(t=>'<option '+(t===m.type?"selected":"")+'>'+esc(t)+'</option>').join("")+'</select></label><label>Título<input name="title" required maxlength="100" value="'+esc(m.title||"")+'"></label><label>Mensagem<textarea name="body" required maxlength="2500" rows="8">'+esc(m.body||"")+'</textarea></label><div class="create-model-fields"><label>Início (BRT, opcional)<input type="datetime-local" name="start" value="'+date(m.start)+'"></label><label>Fim (BRT, opcional)<input type="datetime-local" name="end" value="'+date(m.end)+'"></label></div>'+rewardFields(m.reward||{},"Presentes anexos (opcional)")+'<button class="btn primary">'+(m.id?"Salvar mensagem":"Enviar para todos os jogadores")+'</button>';
}
