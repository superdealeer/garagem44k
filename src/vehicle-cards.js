import {colorById,TUNING,COLORS,civilDay} from "./garage-evolution.js";
import {vipRequired,fragmentLevel} from "./season.js";
import { purchaseBlock, availableAt, requiredLevel, releaseAt } from "./season.js";
/* Cartões de duas faces. Não executam compras nem lances: as ações continuam
   passando pelo controlador e pelo motor existentes. A chave distingue unidades
   de estoque e lotes diferentes do mesmo modelo. */
import {getItem} from "./catalog.js";
import { esc, img, compact, clock, btn, progress } from "./ui.js";
import { nextBid } from "./engine.js";

// Dados adicionais informados na referência do projeto. Os demais modelos
// mantêm os dados do catálogo: não inventamos números de desempenho.
const technicalExtras = {
  v29: {
    engine: "V6 2.9 biturbo + motor elétrico", displacement: "2.894 cm³",
    cylinders: "6", torque: "700 Nm", gearbox: "PDK · 8 marchas",
    drive: "Integral", weight: "2.210 kg (DIN)", acceleration: "4,4 s",
    speed: "280 km/h", body: "Liftback",
  },
};
// O valor bruto é separado do valor formatado; somente administradores podem abrir o editor.
const spec = (label, value, wide = false, edit = null) =>
  '<div class="vehicle-spec'+(wide?' wide':'')+'"><small>'+esc(label)+'</small><b'+(edit?' class="inline-spec" tabindex="0" role="button" title="Editar campo" data-inline-model="'+esc(edit.id)+'" data-inline-key="'+esc(edit.key)+'" data-inline-value="'+esc(edit.raw??"")+'" data-inline-variant="'+!!edit.variant+'"':"")+'>'+esc(value ?? "Não catalogado")+'</b></div>';
export const isFavorite = (s, id) => Array.isArray(s.favoriteCars) && s.favoriteCars.includes(id);
export function toggleFavorite(s, id) {
  const ids = new Set(Array.isArray(s.favoriteCars) ? s.favoriteCars : []);
  if (ids.has(id)) ids.delete(id); else ids.add(id);
  s.favoriteCars = [...ids];
  return ids.has(id);
}
export const favoriteFilter = (active, action) =>
  '<button type="button" class="btn outline favorite-filter'+(active?' active':'')+'" data-action="'+esc(action)+'" aria-pressed="'+active+'">'+(active?'♥':'♡')+' Favoritos</button>';

const fieldRows=(c,t)=>[
 ["Motor",t.engine,true,"engine"],["Cilindrada",t.displacement,false,"displacement"],["Cilindros",t.cylinders,false,"cylinders"],
 ["Potência",c.power?c.power+" cv":null,false,"power",c.power],["Torque",t.torque,false,"torque"],
 ["Câmbio",t.gearbox||c.transmission,true,"gearbox"],["Tração",t.drive,false,"drive"],["Combustível",c.fuel,false,"fuel"],
 ["Peso",t.weight,false,"weight"],["0–100 km/h",t.acceleration,false,"acceleration"],["Velocidade máxima",t.speed,false,"speed"],
 ["Ano",c.year,false,"year"],["Carroceria",t.body,false,"body"],["Lugares",c.seats,false,"seats"],["Categoria",c.category,true,null],
 ...[["Porta-malas","trunk"],["Consumo","consumption"],["Bateria","battery"],["Autonomia elétrica","range"],["Produção","production"],["Dimensões","dimensions"],["Notas","notes"]].filter(([,k])=>t[k]).map(([l,k])=>[l,t[k],true,k])
];
export function technicalPanel(c,s={},variant=false){
 const t=variant?(c.variant?.specs||{}):{...(technicalExtras[c.id]||{}),...(c.baseSpecs||{}),...(c.specs||{})};
 const rows=fieldRows(c,t).filter(r=>!variant||!["power","fuel","year","seats",null].includes(r[3]));
 return '<div class="vehicle-spec-grid">'+rows.map(([label,value,wide,key,raw])=>spec(label,value,wide,s.uiRole==="admin"&&key?{id:c.id,key,raw:raw??value,variant}:null)).join("")+'</div>';
}
function specifications(c,s) {
 const t={...(technicalExtras[c.id]||{}),...(c.specs||{})};
 const quick=spec("Potência",c.power?c.power+" cv":null,false,s.uiRole==="admin"?{id:c.id,key:"power",raw:c.power}:null)+
 (t.speed?spec("Velocidade máxima",t.speed,false,s.uiRole==="admin"?{id:c.id,key:"speed",raw:t.speed}:null):spec("Combustível",c.fuel,false,s.uiRole==="admin"?{id:c.id,key:"fuel",raw:c.fuel}:null));
 return '<div class="vehicle-spec-grid" data-spec-quick>'+quick+'</div>'+
 '<div class="vehicle-full-spec" data-spec-full hidden>'+technicalPanel(c,s)+
 '<p class="vehicle-spec-note">Ficha ilustrativa; campos ausentes não foram catalogados. Modelos futuros podem ter dados preliminares.</p>'+
 (c.media?.wiki?'<a class="vehicle-source" href="'+esc(c.media.wiki)+'" target="_blank" rel="noopener noreferrer">Consultar referência do modelo</a>':'')+
 '</div><button type="button" class="vehicle-expand" data-flip-control="expand" aria-expanded="false">Ficha completa <span aria-hidden="true">⌄</span></button>';
}
export function variantInfo(c,s={}){
 const actual=c.variantId?getItem(c.variantId):null;
 if(actual){
  const item=actual,block=purchaseBlock(item,s);
  const action=!availableAt(item,s)?'<p class="muted">Lançamento em '+esc(new Date(item.releaseAt).toLocaleDateString("pt-BR",{timeZone:"America/Sao_Paulo"}))+'</p>':item.category==="CarPass"&&!s.pass?btn("Desbloquear CarPass","pack",'data-id="pass"',"primary"):item.category==="VIP"&&!s.vip?btn("Ativar Passe VIP","pack",'data-id="vip"',"primary"):block?'<p class="muted">'+esc(block)+'</p>':btn(item.category==="Fragmentos"?"Resgatar · "+item.fragments+" fragmentos":"Comprar variante","buy",'data-id="'+esc(item.id)+'"',"primary");
  return '<div class="detail-image">'+img(item)+'</div><span class="tag">Variante cadastrada</span><h2>'+esc(item.brand+" "+item.model)+'</h2><strong class="orange">'+compact(item.price)+'</strong>'+technicalPanel(item,s)+action+(s.uiRole==="admin"?btn("Editar imagens da variante","admin-images",'data-id="'+esc(item.id)+'"',"outline"):"");
 }
 const v=c.variant||{name:"Configuração alternativa",price:Math.round(c.price*1.08),level:Math.max(2,requiredLevel(c)+1),specs:{}};
 const e=(key,raw)=>s.uiRole==="admin"?{id:c.id,key,raw,variant:true}:null;
 return '<div class="detail-image variant-obscured">'+img(c)+'<span class="variant-lock">VERSÃO EM DESENVOLVIMENTO</span></div><h2>Configuração em desenvolvimento</h2><p>Variante ilustrativa; não está à venda nem pode ser entregue como uma unidade.</p><div class="vehicle-spec-grid">'+spec("Versão",v.name,true,e("name",v.name))+spec("Valor estimado",compact(v.price),false,e("price",v.price))+spec("Nível sugerido",v.level,false,e("level",v.level))+'</div>'+technicalPanel(c,s,true);
}
// Uma única apresentação serve mercado, estoque, CarPass, VIP e leilão.
export function vehicleCard(c, s, { key, price=c.price, priceLabel="Preço no jogo", badge=c.category,
  action="", frontMeta="", backMeta="", extraActions="", status="", frontAction="", color="original" }={}) {
  const favorite = isFavorite(s,c.id);
  const name = c.brand+" "+c.model,paint=c.media?.paintImages?.[color],artItem=paint?{...c,media:{...c.media,render:null,local:null,image:paint,layered:false,custom:true}}:c;
  return '<article class="car-card vehicle-flip-card" data-vehicle-key="'+esc(key || "market:"+c.id)+'" data-model-id="'+esc(c.id)+'" data-paint="'+(paint?"original":colorById(color).id)+'">'+
    '<div class="vehicle-flip-inner">'+
      '<button type="button" class="vehicle-face vehicle-front" data-flip-control="open" aria-expanded="false" aria-label="Girar cartão: '+esc(name)+'">'+
        '<span class="vehicle-front-art">'+img(artItem)+'</span>'+
        '<span class="vehicle-front-top"><span class="vehicle-category">'+(favorite?'♥ ':'')+esc(badge)+'</span><span class="vehicle-info" aria-hidden="true">i</span></span>'+
        '<span class="vehicle-front-content"><span class="vehicle-brand">'+esc(c.brand)+' · '+esc(c.year)+'</span><strong class="vehicle-name">'+esc(c.model)+'</strong>'+
        frontMeta+'<span class="vehicle-front-price"><small>'+esc(priceLabel)+'</small><b>'+compact(price)+'</b></span>'+
        (status?'<span class="vehicle-status">'+esc(status)+'</span>':'')+
        '<span class="vehicle-front-hint">Ficha e detalhes <span aria-hidden="true">⟳</span></span></span>'+
      '</button>'+
      '<section class="vehicle-face vehicle-back" aria-label="Ficha de '+esc(name)+'" aria-hidden="true" inert>'+
        '<div class="vehicle-back-art" aria-hidden="true">'+img(artItem)+'</div>'+
        '<header class="vehicle-back-head"><div><span class="vehicle-brand">'+esc(c.brand)+'</span><h3>'+esc(c.model)+'</h3></div>'+
          '<div class="vehicle-back-controls"><button type="button" class="vehicle-round vehicle-favorite" data-flip-control="favorite" aria-pressed="'+favorite+'" aria-label="'+(favorite?'Remover dos favoritos':'Adicionar aos favoritos')+'">'+(favorite?'♥':'♡')+'</button>'+
          '<button type="button" class="vehicle-round" data-flip-control="close" aria-label="Voltar à frente do cartão">×</button></div></header>'+
        '<div class="vehicle-back-price"><div><small>'+esc(priceLabel)+'</small><strong>'+compact(price)+'</strong></div>'+action+'</div>'+
        '<div class="vehicle-back-scroll" data-flip-scroll>'+backMeta+extraActions+(s.uiRole==="admin"?spec("Preço-base do modelo",compact(c.editableBasePrice??c.basePrice??c.price),true,{id:c.id,key:"price",raw:c.editableBasePrice??c.basePrice??c.price}):"")+(s.uiRole&&["admin","gm"].includes(s.uiRole)?btn("Editar ficha","admin-catalog",'data-id="'+esc(c.id)+'"',"outline"):"")+(s.uiRole==="admin"?btn("Editar imagens","admin-images",'data-id="'+esc(c.id)+'"',"outline"):"")+specifications(c,s)+btn(c.variantId?"Ver versão alternativa":"Ver versão alternativa · bloqueada","variant-detail",'data-id="'+esc(c.id)+'"',"outline")+'</div>'+
      '</section>'+
    '</div>'+(frontAction?'<div class="vehicle-quick-action">'+frontAction+'</div>':'')+'</article>';
}

export function marketVehicleCard(c,s) {
  let label="Comprar veículo", action="buy", id=c.id, status="";
  if(!availableAt(c,s)) { label="Em breve · indisponível"; action="";status=c.season===2? "Temporada 2 · 01/01/2027 (BRT)":c.releaseAt?"Lançamento · "+new Date(c.releaseAt).toLocaleDateString("pt-BR",{timeZone:"America/Sao_Paulo"}):"Lançamento futuro"; }
  else if(c.category==="CarPass" && !s.pass) { label="Desbloquear CarPass"; action="pack"; id="pass"; }
  else if(c.category==="VIP" && !s.vip) { label="Conhecer Passe VIP"; action="vip-info"; id=c.id; }
  else if(purchaseBlock(c,s)&&s.tutorialComplete) {label=purchaseBlock(c,s);action="";}
  else if(c.category==="Fragmentos") { label="Resgatar · "+c.fragments+" peças"; status=(s.modelFragments?.[c.id]||0)+"/"+c.fragments+" peças do modelo"; }
  else if(c.category==="CarPass" && s.passGrants.includes(c.id)) { label="Comprar outra unidade"; status="Presente entregue"; }
  if(c.category==="VIP")status="VIP "+vipRequired(c)+" · "+(status||"acesso exclusivo");
  if(c.category==="Fragmentos")status="Nível "+fragmentLevel(c)+" · "+(s.modelFragments?.[c.id]||0)+"/"+c.fragments+" peças";
  const color=s.tutorialComplete?COLORS[(civilDay()+[...c.id].reduce((n,ch)=>n+ch.charCodeAt(0),0))%COLORS.length].id:"original";
  return vehicleCard(c,s,{key:"market:"+c.id,status,color,
    action: action ? btn(label,action,'data-id="'+esc(id)+'"',"primary") : '<button type="button" class="btn outline" disabled>'+esc(label)+'</button>',
    extraActions:c.category==="Fragmentos"?btn("Converter fragmentos livres","fragment-convert",'data-id="'+c.id+'"',"outline"):"",
    frontMeta:'<span class="vehicle-front-meta">'+(c.power?esc(c.power)+" cv · ":"")+esc(c.fuel)+(s.tutorialComplete?' · '+esc(colorById(color).name):'')+'</span>'});
}

export function stockVehicleCard(c,s,u) {
  const attrs='data-id="'+esc(u.id)+'"';
  const servicing=!!u.service;
  const time=servicing?'<p class="service-timer"> '+(u.service.type==="mechanic"?"Na oficina":"Na estética")+' · <b data-countdown="'+u.service.end+'">'+clock(u.service.end-Date.now())+'</b></p>':"";
  return vehicleCard(c,s,{key:"stock:"+u.id,color:u.color,priceLabel:"Valor de mercado",status:u.condition+"% condição · "+(u.cleanliness??100)+"% limpeza",
    action:servicing?'<button disabled class="btn outline">Em atendimento</button>':btn(c.category==="Supercoleção"?"Vender só pelo chat":"Anunciar no Connect","advertise",attrs,"primary"),
    backMeta:'<div class="vehicle-stock-info">'+progress(u.condition,100)+'<small>'+u.condition+'% de condição · Custo '+compact(u.cost)+' · '+esc(colorById(u.color).name)+'</small>'+time+'</div>',
    extraActions:servicing?"":'<div class="vehicle-extra-actions">'+btn("Oferecer a jogadores","real-sell",attrs,"outline")+(c.category==="Supercoleção"?"":btn("Anunciar para leilão","list-auction",attrs,"outline"))+(c.category==="Supercoleção"?"":btn("Leilão de jogadores","real-auction",attrs,"outline"))+btn("Enviar à oficina","repair",attrs,"outline")+btn("Estética automotiva","clean",attrs,"outline")+btn("Tuning · "+(u.tuning?.length||0)+"/"+TUNING.length,"tune-menu",attrs,"outline")+'</div>'});
}

export function auctionVehicleCard(c,s,a) {
  const timer = a.settled ? "Encerrado" : '<span data-countdown="'+a.ends+'">'+clock(a.ends-Date.now())+'</span>';
  const leader = esc(a.leader==="player"?s.name:a.leader||"Sem lances");
  const seller = esc(a.seller==="player"?s.name:a.seller);
  const label = a.settled?"Ver resultado":a.seller==="player"?"Acompanhar":a.leader==="player"?"Acompanhar meu lance":"Dar lance";
  return vehicleCard(c,s,{key:"auction:"+a.id,color:a.color,price:a.bid,priceLabel:"Lance atual",badge:c.category==="Leilão"?"Edição exclusiva":c.category,
    frontMeta:'<span class="vehicle-front-meta">'+timer+' · '+a.bids.length+(a.bids.length===1?' lance':' lances')+'</span>',
    status:Math.round(a.bid/a.base*100)+"% do valor-base · "+colorById(a.color).name,
    frontAction:!a.settled&&a.seller!=="player"&&a.leader!=="player"?btn("Dar lance","auction-detail",'data-id="'+esc(a.id)+'"',"primary"):"",
    action:btn(label,"auction-detail",'data-id="'+esc(a.id)+'"',a.settled||a.seller==="player"?"outline":"primary"),
    backMeta:'<div class="vehicle-auction-info"><div><span>Tempo restante</span><b>'+timer+'</b></div><div><span>Vendedor</span><b>'+seller+'</b></div><div><span>Líder</span><b>'+leader+'</b></div><div><span>Lances</span><b>'+a.bids.length+'</b></div><div><span>Condição</span><b>'+a.condition+'%</b></div>'+
      (!a.settled && a.seller!=="player" && a.leader!=="player"?'<div><span>Próximo lance</span><b>'+compact(nextBid(a))+'</b></div>':'')+'</div>'});
}
