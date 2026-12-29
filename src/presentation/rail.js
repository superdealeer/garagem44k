// Telemetry is grounded in the active profile, never fabricated component readings.
import {getItem} from "../catalog.js";
import {esc,compact,btn,progress} from "../ui.js";
import {reputation} from "../progression.js";
import {specialtyTitle} from "../empire.js";
import {leagueLabel} from "../final-2026.js";
import {compatibleUnits} from "../engine.js";
import {transitCount} from "../transport.js";
const bar=(name,value,limit=100)=>'<div class="rail-meter757"><span>'+esc(name)+'</span><b>'+esc(value==null?"Não aferido":value+(limit===100?"%":""))+'</b>'+(value==null?'<div class="rail-unknown757"></div>':progress(value,limit))+'</div>';
export function rail757(s,page){
 const p=s.proposals?.[0],u=(page==="sales"&&p?compatibleUnits(s,p)[0]:null)||s.inventory.find(x=>!x.displayed),c=u&&getItem(u.modelId);
 const rivals=[...(s.rivals||[])].sort((a,b)=>(b.score||0)-(a.score||0)).slice(0,3);
 const niches=Object.entries(s.empire?.specialties||{}).sort((a,b)=>b[1]-a[1]).slice(0,4);
 return '<aside class="rail757" aria-label="Telemetria da concessionária"><details class="rail-mobile757" open><summary>Telemetria da operação</summary><section class="rail-card757"><header><span>01</span><h3>LAUDO TÉCNICO</h3></header>'+(c?'<b>'+esc(c.brand+" "+c.model)+'</b>'+bar("Condição geral",u.condition)+bar("Conservação",u.cleanliness??null)+bar("Mecânica",null)+bar("Elétrica",null)+bar("Lataria",null)+'<small>Documentação: '+(u.dossier72?.certificate?"certificada":"sem certificado registrado")+'</small>'+btn("Abrir dossiê do exemplar","history70",'data-id="'+esc(u.id)+'"',"outline"):'<p>Nenhum exemplar disponível para vistoria.</p>'+btn("Abrir pátio","nav",'data-page="stock"',"outline"))+'</section><section class="rail-card757"><header><span>02</span><h3>RIVAIS ATIVOS</h3></header><small>'+esc(leagueLabel(s.score))+' · disputa virtual</small>'+rivals.map(r=>'<div class="rival757"><span class="rival-mark757">'+esc((r.name||"?").slice(0,2).toUpperCase())+'</span><div><b>'+esc(r.name)+'</b><small>'+esc(r.style||"Competidor")+'</small></div><strong>'+compact(r.cash||0)+'</strong></div>').join("")+btn("Ranking completo","nav",'data-page="rank"',"outline")+'</section><section class="rail-card757"><header><span>03</span><h3>REPUTAÇÃO POR NICHO</h3></header>'+bar("Reputação geral",reputation(s))+niches.map(([v,n])=>bar(v+" · "+specialtyTitle(n),n,Math.max(150,n))).join("")+(!niches.length?'<small>Negocie veículos para desenvolver seus nichos.</small>':'')+'</section><section class="rail-card757 rail-mode757"><header><h3>OPERAÇÃO</h3><span class="rail-live757">● ATIVA</span></header><div><span>Em transporte</span><b>'+transitCount(s)+'</b></div><div><span>Equipe automática</span><b>'+(s.autoSales?"Ativada":"Desativada")+'</b></div>'+btn("Gerenciar entregas","nav",'data-page="transport"',"outline")+'</section></details></aside>';
}
