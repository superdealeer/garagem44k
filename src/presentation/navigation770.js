// Navigation data; internal route keys remain stable for existing links and saves.
import {esc} from "../ui.js";
import {icon758} from "./icons758.js";
export const MENU770={
 sales:[["deal","Negociar","sales","sales"],["vip","Encomendas","trophy","sales"],["clients","Clientes, Metas e Limites","profile","sales"],["","Marketplace","chat","chat"]],
 market:[["regular","Mercado","market"],["fragments","Fragmentos","salvage"],["eventOnly","Eventos","events"],["pass","CarPass","ticket"],["vip","VIP","club"],["favorites","Favoritos","heart"]],
 store:[["vehicles","Meus Veículos","stock","stock"],["transport","Transporte de Veículos","log","stock"],["staff","Funcionários","profile"],["strategy","Especializações e Filiais","store"]],
 bank:[["overview","Visão Geral","bank"],["account","Conta Bancária","cash"],["bills","Contas a Pagar","cash"],["exchange","Bolsa de Valores","progression"],["credit","Linhas de Créditos","ticket"],["lottery","Loteria","trophy"],["insurance","Seguradora","admin"]],
 auctions:[["active","Ativos e Encerrados","auctions"],["mine","Meus lotes e Lances","stock"]],
 profile:[["overview","Perfil","profile"],["rank","Ranking","trophy"],["collection","Colecionáveis","club"],["mail","Correio","bell"],["showroom","Garagem 3D","stock"]],
 events:[["events","Sistema","events"],["launches","Novos Lançamentos","stock"],["season","Campanhas & Marcos","trophy"],["contracts","Marcas","market"]],
 workshop:[["repair","Consertos","workshop"],["stage","Tuning","pistons"],["paint","Pintura","paint"],["jobs","Em serviço","clock"]],
 salvage:[["projects","Restaurações","workshop"],["explore","Achados de galpão","stock"]],
 club:[["all","Loja e benefícios","club"],["community","Clubes de jogadores","profile"]]
};
export const STOCK770=[["vehicles","Todos"],["displayed","Em Coleção"],["favorites","Favoritos"]];
export const eventGroup770=tab=>["launches"].includes(tab)?"launches":["season","milestones","campaigns"].includes(tab)?"season":["contracts","expo","collection"].includes(tab)?"contracts":"events";
export const mainMenu770=page=>({stock:"store",chat:"sales",transport:"store",staff:"store",bills:"bank",rank:"profile",rewards:"events",progression:"profile",garage:"profile",favorites:"market","brand-contracts":"events"})[page]||page;
export function activeMenu770(page,tab,salesPane){
 if(page==="chat")return "";
 if(page==="sales")return ["contracts","orders","vip"].includes(salesPane)?"vip":["clients","goals","operations"].includes(salesPane)?"clients":"deal";
 if(page==="stock")return tab==="transport"?"transport":"vehicles";
 if(page==="bank")return ["credit","clients","loans","emergency","expansion"].includes(tab)?"credit":tab||"overview";
 if(page==="events")return eventGroup770(tab);
 if(page==="auctions")return tab==="mine"?"mine":"active";
 if(page==="market")return ["all","upcoming","auction"].includes(tab)?"regular":tab;
 return tab;
}
const route=(page,id,label,icon,active)=>'<button type="button" class="context-tab758 hud-tab770 '+(active?"active":"")+'" data-action="route757" data-page="'+esc(page)+'" data-tab="'+esc(id)+'"'+(active?' aria-current="page"':"")+'>'+icon758(icon)+'<span>'+esc(label)+'</span></button>';
export function menuTabs770(page,tab,salesPane,ready=0){
 const module=mainMenu770(page),active=activeMenu770(page,tab,salesPane),rows=MENU770[module];
 if(!rows)return "";
 return rows.map(([id,label,icon,target])=>route(target||module,id,id==="vip"&&module==="sales"?label+" • "+ready+"/5":label,icon,id===active&&(module!=="sales"||target===page))).join("")+(module==="market"?'<button type="button" class="context-tab758 hud-cart770" data-action="cart762-open" aria-label="Carrinho de compras" title="Carrinho de compras">'+icon758("cart")+'</button>':"");
}
export function stockTabs770(tab){return '<nav class="stock-tabs770" aria-label="Filtros dos meus veículos">'+STOCK770.map(([id,label])=>'<button type="button" class="btn '+(tab===id?"active":"outline")+'" data-action="route757" data-page="stock" data-tab="'+id+'"'+(tab===id?' aria-current="page"':"")+'>'+label+'</button>').join("")+'</nav>';}
export function viewSelect770(label,action,rows,active){return '<label class="view-select770">'+esc(label)+'<select data-view770="'+esc(action)+'">'+rows.map(([id,name])=>'<option value="'+esc(id)+'" '+(id===active?"selected":"")+'>'+esc(name)+'</option>').join("")+'</select></label>';}
