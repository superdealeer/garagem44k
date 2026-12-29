// Black Edition presentation. No save mutations or permission decisions here.
import {esc,compact,num} from "../ui.js";
import {careerLevel,xpForLevel,MAX_CAREER_LEVEL} from "../progression.js";
import {quotaView743} from "../quota743.js";
import {quotaLimit} from "../beta.js";
import {activeVIP} from "../season.js";
import {vipTier} from "../garage-evolution.js";
import {worth} from "../engine.js";
import {transitCount} from "../transport.js";
const glyphs={sales:"↔",stock:"▣",market:"◈",auctions:"⚒",store:"▤",bank:"▥",salvage:"⚙",events:"★",progression:"⌁",club:"♛",updates:"↻",profile:"◎",admin:"⚙",studio:"✦",bell:"♧",cash:"R$",pistons:"◉"};
export const symbol757=(id)=>'<span class="hud-glyph757" aria-hidden="true">'+(glyphs[id]||"·")+'</span>';
export function blackHud757(s,notices){
 const lvl=careerLevel(s),base=xpForLevel(lvl),next=xpForLevel(Math.min(MAX_CAREER_LEVEL,lvl+1)),pct=lvl===MAX_CAREER_LEVEL?100:Math.max(0,Math.min(100,Math.floor(100*(s.xp-base)/Math.max(1,next-base))));
 const quota=(kind,label)=>'<span class="hud-quota757" title="'+(kind==="sale"?"Vendas":"Compras")+' utilizadas"><span class="quota-item744" data-quota-key="physical:'+kind+'"><span class="quota-count744"><small>'+label+'</small><strong>'+quotaView743(s,"physical:"+kind).used+'/'+quotaLimit(s,"physical",kind)+'</strong></span></span></span>';
 return '<header class="topbar black-hud757"><button class="mobile-menu" data-action="toggle-menu" aria-label="Abrir menu" aria-expanded="false">☰'+(notices?'<span class="mobile-menu-badge">'+Math.min(99,notices)+'</span>':'')+'</button><div class="hud-brand757"><span class="logo">44K</span><div><b>GARAGEM 44K</b><small>BLACK EDITION</small></div></div><div class="hud-balances757"><div class="hud-pill757 hud-cash757">'+symbol757("cash")+'<div><small>CAIXA</small><strong id="top-cash">'+compact(s.cash)+'</strong></div></div><div class="hud-pill757">'+symbol757("pistons")+'<div><small>PISTÕES</small><strong>'+num(s.pistons)+'</strong></div></div><button class="hud-pill757 hud-xp757" data-action="nav" data-page="progression" aria-label="Nível '+lvl+', '+pct+'% de XP"><div><small>NÍVEL <b>'+lvl+'</b> · '+pct+'%</small><div class="hud-xp-track757"><i style="width:'+pct+'%"></i></div></div></button><div class="hud-pill757 hud-cotas757">'+quota("purchase","C")+quota("sale","V")+'</div><div class="hud-pill757 hud-vip757">'+symbol757("club")+'<div><small>VIP</small><strong>'+(activeVIP(s)?"TIER "+vipTier(s):"LIVRE")+'</strong></div></div><button class="hud-pill757 notices757" data-action="notices756" aria-label="Notificações e entregas">'+symbol757("bell")+'<span data-notice-count756 hidden></span><small>'+transitCount(s)+' em trânsito</small></button><button class="hud-more757" data-action="toggle-balances" aria-label="Mais informações financeiras">⋯</button></div><div class="hud-extra757"><span>Patrimônio <b>'+compact(worth(s))+'</b></span><span>CarPass <b>'+(s.pass?"Ativo":"Livre")+'</b></span></div></header>';
}
export function dock757(page,role){
 const items=[["sales","Vendas","sales"],["stock","Pátio","stock"],["auctions","Leilões","auctions"],["store","Filiais","store","strategy"],["stock","Oficina","stock","paint"],["events","Eventos","events"],["progression","Pesquisa","progression"]];
 if(role==="admin"||role==="gm")items.push(["admin","Admin","admin"]);
 return '<nav class="dock757" aria-label="Ações rápidas">'+items.map(([icon,label,target,tab])=>'<button class="'+(page===target&&!tab?"active":"")+'" data-action="'+(tab?"route757":"nav")+'" data-page="'+target+'"'+(tab?' data-tab="'+tab+'"':'')+'>'+symbol757(icon)+'<span>'+label+'</span></button>').join("")+'<button class="dock-menu757" data-action="toggle-menu">'+symbol757("admin")+'<span>Menu</span></button></nav>';
}
