// Interface only: links into existing simulation, no domain or permission mutations.
import {esc,compact} from "../ui.js";
import {submenus757} from "../telemetry756.js";
import {transitCount} from "../transport.js";
import {icon758} from "./icons758.js";
export const groups758=[
 ["management","Gerenciamento",[["sales","Vendas"],["market","Fornecedores"],["store","Concessionária"],["bank","Banco Central"],["salvage","Ferro-velho"],["auctions","Leilão"],["workshop","Oficina e Estética"],["detran","Detran"]]],
 ["progression","Progressão",[["events","Eventos"],["club","Clube"],["updates","Atualizações"],["profile","Perfil"]]],
 ["admin","Administração",[["admin","Administração"],["studio","Studio 44K"]]]
];
const salesTabs=[["deal","Negociar"],["contracts","Fabricantes"],["orders","Encomendas"],["clients","Clientes"],["goals","Metas"],["operations","Cotas e avisos"]];
const names=Object.fromEntries(groups758.flatMap(g=>g[2]));
Object.assign(names,{stock:"Pátio",chat:"Marketplace",hub758:"Central de operações"});
export function organizeCockpit758(sidebar,page,group){
 if(!sidebar)return;
 const nav=sidebar.querySelector("nav"),doc=sidebar.ownerDocument;
 if(!nav)return;
 if(!nav.dataset.cockpit758){
  const items=[...nav.querySelectorAll(".nav-item[data-page]")],studio=sidebar.querySelector(".studio-side-link");
  nav.replaceChildren();nav.dataset.cockpit758="1";
  for(const [id,label,modules] of groups758){
   const visible=modules.filter(([key])=>key==="studio"?studio:items.some(b=>b.dataset.page===key));if(!visible.length)continue;
   const section=doc.createElement("section");section.className="nav-group758";
   const heading=doc.createElement("button");heading.className="group758";heading.dataset.action="hub758";heading.dataset.group=id;heading.textContent=label;section.append(heading);
   for(const [key,name] of visible){
    const b=key==="studio"?studio:items.find(x=>x.dataset.page===key);
    if(key==="studio"){b.innerHTML=icon758(key)+'<span>'+name+'</span><span>↗</span>';b.classList.add("nav-item");}
    section.append(b);
   }
   nav.append(section);
  }
 }
 for(const b of nav.querySelectorAll(".nav-item[data-page]")){
  const key=b.dataset.page;b.querySelector(".nav-icon").innerHTML=icon758(key);
  b.querySelector(".nav-label").textContent=names[key]||key;
  b.classList.toggle("active",key===page||key==="store"&&page==="stock"||key==="sales"&&page==="chat");
 }
 for(const b of nav.querySelectorAll(".group758"))b.classList.toggle("active",page==="hub758"&&group===b.dataset.group);
 for(const b of sidebar.querySelectorAll(".side-bottom .nav-icon"))b.innerHTML=icon758(b.closest(".install-game")?"updates":"bell");
}
const route=(target,tab,label,active=false)=>'<button class="context-tab758 '+(active?'active':'')+'" data-action="route757" data-page="'+target+'" data-tab="'+tab+'"'+(active?' aria-current="page"':'')+'>'+esc(label)+'</button>';
export function cockpitContext758(page,role,settings={}){
 const {salesPane="deal",marketPane="catalog",group="management",tab="",focus=false,telemetry=null}=settings;
 let links="";
 if(page==="sales") links=salesTabs.map(([key,label])=>'<button class="context-tab758 '+(salesPane===key?'active':'')+'" data-action="sales-pane758" data-pane="'+key+'">'+label+'</button>').join("")+route("chat","","Marketplace")+route("stock","vehicles","Pátio");
 else if(page==="market"||page==="stock"&&(!tab||tab==="vehicles"))links=[["catalog","Showroom"],["showroom","Destaque individual"]].map(([key,label])=>'<button class="context-tab758 '+(marketPane===key?'active':'')+'" data-action="market-pane758" data-pane="'+key+'">'+label+'</button>').join("")+(page==="stock"?route("stock","transport","Entregas")+route("workshop","paint","Oficina"):route("stock","vehicles","Pátio"));
 else if(page==="hub758")links=groups758.filter(g=>g[0]!=="admin"||role==="admin"||role==="gm"||role==="mod").map(([key,label])=>'<button class="context-tab758 '+(key===group?'active':'')+'" data-action="hub758" data-group="'+key+'">'+label+'</button>').join("");
 else if(page==="stock")links=[["vehicles","Veículos"],["paint","Pinturas"],["transport","Entregas"],["displayed","Coleção"],["bills","Contas"],["favorites","Favoritos"],["showroom","Garagem 3D"]].map(([key,label])=>route("stock",key,label,key===tab)).join("");
 else links=(submenus757[page]||[]).filter(([_,key])=>page!=="admin"||role==="admin"||["accounts","cars","events"].includes(key)).map(([target,key,label])=>route(target,key,label,target===page&&key===tab)).join("");
 return '<div class="context758"><div class="context-title758">'+icon758(page)+'<b>'+esc(names[page]||page)+'</b></div><nav aria-label="Atividades do módulo">'+links+'</nav><div class="context-actions758"><button data-action="cockpit-focus758" title="Modo foco" aria-label="Modo foco" aria-pressed="'+focus+'">'+icon758("focus")+'</button><button data-action="cockpit-telemetry758" title="Telemetria" aria-label="Telemetria" aria-pressed="'+(telemetry??false)+'">'+icon758("telemetry")+'</button></div></div>';
}
export function cockpitHub758(s,group,role){
 const g=groups758.find(x=>x[0]===group)||groups758[0];
 const count=s.proposals?.length||0,stock=s.inventory?.length||0;
 const specs={sales:["hero-sales.webp",count+" propostas na fila"],market:["hero-market.webp","Explorar o catálogo"],store:["hero-market.webp",stock+" veículos · "+transitCount(s)+" em trânsito"],bank:["hero-rank.webp",compact(s.cash)+" em caixa"],salvage:["classics-showroom.webp","Projetos e achados"],auctions:["hero-auction.webp","Disputas ao vivo"],workshop:["hero-market.webp","Preparação e pintura"],detran:["hero-market.webp","Documentação, tributos e pátio"],events:["hero-events.webp","Campanhas e temporadas"],club:["hero-club.webp","Benefícios e cooperação"],updates:["hero-rank.webp","Notas de versão"],profile:["hero-market.webp",s.name],admin:["hero-rank.webp","Gestão e auditoria"],studio:["collection-3d.webp","Edição de catálogo e cenários"]};
 return '<section class="hub758"><header><h1>'+g[1]+'</h1><small>Escolha a operação</small></header><div class="hub-grid758">'+g[2].filter(([key])=>key!=="admin"&&key!=="studio"||role==="admin"||["gm","mod"].includes(role)&&key==="admin").map(([key,label])=>{const [art,metric]=specs[key];return '<article class="hub-module758" style="--hub-art:url(assets/'+art+')"><div class="hub-module-top758">'+icon758(key)+'<h2>'+label+'</h2></div><strong>'+esc(metric)+'</strong><div class="hub-links758">'+(key==="studio"?'<a href="studio.html" target="_blank" rel="noopener">Abrir Studio ↗</a>':(submenus757[key]||[[key,"","Abrir módulo"]]).filter(([_,t])=>key!=="admin"||role==="admin"||["accounts","cars","events"].includes(t)).slice(0,4).map(([target,tab,label])=>route(target,tab,label)).join(""))+'</div></article>';}).join("")+'</div></section>';
}
