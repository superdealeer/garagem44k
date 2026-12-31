import {symbol757} from "./presentation/hud.js";
// Global presentation flag, independent of game state and server privileges.
export const EDITIONS756=["preview","public","traditional"];
export const editionMode756=theme=>EDITIONS756.includes(theme?.edition756)?theme.edition756:"preview";
export const telemetryEnabled756=(theme,role,authenticated)=>!!authenticated&&(editionMode756(theme)==="public"||editionMode756(theme)==="preview"&&role==="admin");
// Require an explicit new release authorization; a previous public 7.5.6 does not opt in players.
export const editionMode757=theme=>EDITIONS756.includes(theme?.edition757)?theme.edition757:theme?.edition756==="traditional"?"traditional":"preview";
export const telemetryEnabled757=(theme,role,authenticated)=>!!authenticated&&(editionMode757(theme)==="public"||editionMode757(theme)==="preview"&&role==="admin");
// 7.6: a manutenção é o único controle de acesso. A interface tradicional é um rollback visual.
export const telemetryEnabled760=(theme,authenticated)=>!!authenticated&&editionMode757(theme)!=="traditional";
const groups=[
 ["management","Gerenciamento",["sales","market","store","bank","salvage","auctions","workshop","chat","stock","staff","bills","transport"]],
 ["progression","Progressão",["events","club","updates","profile","rank","rewards","mail"]],
 ["admin","Administração",["admin","studio"]]
];
export function toggleGroup756(sidebar,id){
 for(const group of sidebar?.querySelectorAll("[data-group756]")||[]){
  const open=group.dataset.group756===id&&group.querySelector("button")?.getAttribute("aria-expanded")!=="true";
  group.querySelector("[data-group-toggle756]").setAttribute("aria-expanded",String(open));
  group.querySelector("[data-group-items756]").hidden=!open;
 }
}
export function organizeSidebar756(sidebar,page){
 if(!sidebar)return;
 const nav=sidebar.querySelector("nav");if(!nav)return;
 const doc=sidebar.ownerDocument;
 if(!nav.dataset.telemetry756){
  const items=[...nav.querySelectorAll(".nav-item[data-page]")],studio=sidebar.querySelector(".studio-side-link");
  nav.replaceChildren();nav.dataset.telemetry756="true";
  for(const [id,label,pages] of groups){
   const selected=items.filter(n=>pages.includes(n.dataset.page));
   if(id==="admin"&&studio)selected.push(studio);
   if(!selected.length)continue;
   const section=doc.createElement("section");section.dataset.group756=id;
   const toggle=doc.createElement("button");toggle.type="button";toggle.className="side-group756";toggle.dataset.groupToggle756="true";toggle.dataset.action="edition-group756";toggle.dataset.id=id;toggle.textContent=label;toggle.setAttribute("aria-expanded","false");
   const list=doc.createElement("div");list.dataset.groupItems756="true";list.hidden=true;
   list.append(...selected);section.append(toggle,list);nav.append(section);
  }
 }
 const label=nav.querySelector('[data-page="store"] .nav-label');if(label)label.textContent="Concessionária";
 const group=groups.find(([, , pages])=>pages.includes(page))?.[0]||"management";
 if(nav.dataset.activePage756!==page){
  nav.dataset.activePage756=page;
  for(const section of nav.querySelectorAll("[data-group756]")){
   const open=section.dataset.group756===group;
   section.querySelector("[data-group-toggle756]").setAttribute("aria-expanded",String(open));
   section.querySelector("[data-group-items756]").hidden=!open;
  }
 }
}

// Submenu entries match the actual existing view routes.
export const submenus757={
 sales:[["sales","","Vendas presenciais"],["chat","","Marketplace"],["stock","","Pátio"]],
 market:[["market","all","Todos os veículos"],["market","regular","Mercado"],["market","pass","CarPass"],["market","vip","VIP"],["market","fragments","Fragmentos"],["market","auction","Leilão"],["market","eventOnly","Eventos"],["market","upcoming","Em breve"],["market","favorites","Favoritos"]],
 store:[["store","summary","Visão geral"],["stock","","Meus veículos"],["store","staff","Funcionários"],["workshop","paint","Pintura"],["store","strategy","Especializações e filiais"],["store","ledger","Extrato"]],
 bank:[["bank","overview","Visão geral"],["bank","bills","Contas a pagar"],["bank","exchange","Bolsa de Valores"],["bank","clients","Financiamento a clientes"],["bank","loans","Proposta de crédito"],["bank","emergency","Crédito de emergência"],["bank","expansion","Financiamento da garagem"],["bank","lottery","Loteria"],["bank","insurance","Seguros"]],
 salvage:[["salvage","projects","Restaurações"],["salvage","explore","Achados de galpão"]],
 workshop:[["workshop","stage","Preparação"],["workshop","paint","Pintura"],["workshop","jobs","Em serviço"]],
 auctions:[["auctions","active","Leilões ativos"],["auctions","super","Supercoleção"],["auctions","shareholder","Acionistas"],["auctions","lots","Lotes"],["auctions","mine","Meus anúncios"]],
 events:[["events","events","Eventos"],["events","contracts","Contratos"],["events","season","Temporada"],["events","milestones","Marcos do Jogo"],["events","daily","Login diário"],["events","expo","Exposições"],["events","collection","Coleções"]],
 club:[["club","all","Loja e benefícios"],["club","community","Clubes e pesquisa cooperativa"]],
 profile:[["profile","overview","Perfil e rede"],["profile","progression","Evolução e pesquisa"],["profile","rewards","Missões"],["profile","rank","Ranking"],["profile","staff","Funcionários"],["profile","collection","Colecionáveis"],["profile","mail","Correio"],["transport","","Entregas"],["workshop","paint","Oficina e pintura"],["stock","showroom","Garagem 3D"]],
 admin:[["admin","accounts","Contas e permissões"],["admin","cars","Veículos"],["admin","events","Eventos"],["admin","categories","Categorias"],["admin","art","Imagens e cenários"],["admin","news","Comunicados"],["admin","draw","Sorteios"],["admin","audit","Auditoria"],["admin","studio","Studio e correio"]]
};
export function organizeSubmenus757(sidebar,page,role){
 if(!sidebar)return;
 const nav=sidebar.querySelector("nav");if(!nav)return;
 for(const item of nav.querySelectorAll(".nav-item[data-page]")){
  const id=item.dataset.page,icon=item.querySelector(".nav-icon");if(icon)icon.innerHTML=symbol757(id);
  if(!submenus757[id])continue;
  let wrap=item.parentElement;if(!wrap.matches(".nav-module757")){
   wrap=sidebar.ownerDocument.createElement("div");wrap.className="nav-module757";item.before(wrap);wrap.append(item);
   const toggle=sidebar.ownerDocument.createElement("button");toggle.className="nav-chevron757";toggle.dataset.action="submenu757";toggle.dataset.id=id;toggle.setAttribute("aria-label","Submenus de "+item.textContent.trim());toggle.setAttribute("aria-expanded","false");toggle.textContent="⌄";wrap.append(toggle);
   const list=sidebar.ownerDocument.createElement("div");list.className="nav-submenu757";list.hidden=true;for(const [target,tab,label] of submenus757[id]){
    if(id==="admin"&&role!=="admin"&&!["accounts","cars","events"].includes(tab))continue;
    const b=sidebar.ownerDocument.createElement("button");b.dataset.action="route757";b.dataset.page=target;b.dataset.tab=tab;b.textContent=label;list.append(b);
   }wrap.append(list);
  }
 }
 if(nav.dataset.module757!==page){nav.dataset.module757=page;const current=nav.querySelector('.nav-item[data-page="'+page+'"]');setSubmenu757(sidebar,current?.dataset.page,true);}
}
export function setSubmenu757(sidebar,id,force=false){
 for(const wrap of sidebar?.querySelectorAll(".nav-module757")||[]){const toggle=wrap.querySelector(".nav-chevron757"),list=wrap.querySelector(".nav-submenu757"),open=toggle.dataset.id===id&&(force||list.hidden);list.hidden=!open;toggle.setAttribute("aria-expanded",String(open));}
}
