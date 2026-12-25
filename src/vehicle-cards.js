import { purchaseBlock, availableAt, requiredLevel, releaseAt } from "./season.js";
/* Cartões de duas faces. Não executam compras nem lances: as ações continuam
   passando pelo controlador e pelo motor existentes. A chave distingue unidades
   de estoque e lotes diferentes do mesmo modelo. */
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
const spec = (label, value, wide = false) =>
  '<div class="vehicle-spec'+(wide?' wide':'')+'"><small>'+esc(label)+'</small><b>'+esc(value || "Não catalogado")+'</b></div>';
export const isFavorite = (s, id) => Array.isArray(s.favoriteCars) && s.favoriteCars.includes(id);
export function toggleFavorite(s, id) {
  const ids = new Set(Array.isArray(s.favoriteCars) ? s.favoriteCars : []);
  if (ids.has(id)) ids.delete(id); else ids.add(id);
  s.favoriteCars = [...ids];
  return ids.has(id);
}
export const favoriteFilter = (active, action) =>
  '<button type="button" class="btn outline favorite-filter'+(active?' active':'')+'" data-action="'+esc(action)+'" aria-pressed="'+active+'">'+(active?'♥':'♡')+' Favoritos</button>';

function specifications(c) {
  const t = {...(technicalExtras[c.id] || {}),...(c.specs||{})};
  const quick = spec("Potência", c.power ? c.power+" cv" : null) +
    (t.speed ? spec("Velocidade máxima", t.speed) : spec("Combustível", c.fuel));
  const all = [
    ["Motor", t.engine, true], ["Cilindrada", t.displacement], ["Cilindros", t.cylinders],
    ["Potência", c.power ? c.power+" cv" : null], ["Torque", t.torque],
    ["Câmbio", t.gearbox || c.transmission, true], ["Tração", t.drive],
    ["Combustível", c.fuel], ["Peso", t.weight], ["0–100 km/h", t.acceleration],
    ["Velocidade máxima", t.speed], ["Ano", c.year], ["Carroceria", t.body],
    ["Lugares", c.seats], ["Categoria", c.category, true],
  ].map(([label,value,wide])=>spec(label,value,wide)).join("");
  return '<div class="vehicle-spec-grid" data-spec-quick>'+quick+'</div>'+
    '<div class="vehicle-full-spec" data-spec-full hidden><div class="vehicle-spec-grid">'+all+'</div>'+
    '<p class="vehicle-spec-note">Ficha ilustrativa. Campos sem dados permanecem não catalogados.</p>'+
    (c.media?.wiki ? '<a class="vehicle-source" href="'+esc(c.media.wiki)+'" target="_blank" rel="noopener noreferrer">Consultar referência do modelo</a>' : '')+
    '</div><button type="button" class="vehicle-expand" data-flip-control="expand" aria-expanded="false">Ficha completa <span aria-hidden="true">⌄</span></button>';
}

// Uma única apresentação serve mercado, estoque, CarPass, VIP e leilão.
export function vehicleCard(c, s, { key, price=c.price, priceLabel="Preço no jogo", badge=c.category,
  action="", frontMeta="", backMeta="", extraActions="", status="" }={}) {
  const favorite = isFavorite(s,c.id);
  const name = c.brand+" "+c.model;
  return '<article class="car-card vehicle-flip-card" data-vehicle-key="'+esc(key || "market:"+c.id)+'" data-model-id="'+esc(c.id)+'">'+
    '<div class="vehicle-flip-inner">'+
      '<button type="button" class="vehicle-face vehicle-front" data-flip-control="open" aria-expanded="false" aria-label="Girar cartão: '+esc(name)+'">'+
        '<span class="vehicle-front-art">'+img(c)+'</span>'+
        '<span class="vehicle-front-top"><span class="vehicle-category">'+(favorite?'♥ ':'')+esc(badge)+'</span><span class="vehicle-info" aria-hidden="true">i</span></span>'+
        '<span class="vehicle-front-content"><span class="vehicle-brand">'+esc(c.brand)+' · '+esc(c.year)+'</span><strong class="vehicle-name">'+esc(c.model)+'</strong>'+
        frontMeta+'<span class="vehicle-front-price"><small>'+esc(priceLabel)+'</small><b>'+compact(price)+'</b></span>'+
        (status?'<span class="vehicle-status">'+esc(status)+'</span>':'')+
        '<span class="vehicle-front-hint">Ficha e detalhes <span aria-hidden="true">⟳</span></span></span>'+
      '</button>'+
      '<section class="vehicle-face vehicle-back" aria-label="Ficha de '+esc(name)+'" aria-hidden="true" inert>'+
        '<div class="vehicle-back-art" aria-hidden="true">'+img(c)+'</div>'+
        '<header class="vehicle-back-head"><div><span class="vehicle-brand">'+esc(c.brand)+'</span><h3>'+esc(c.model)+'</h3></div>'+
          '<div class="vehicle-back-controls"><button type="button" class="vehicle-round vehicle-favorite" data-flip-control="favorite" aria-pressed="'+favorite+'" aria-label="'+(favorite?'Remover dos favoritos':'Adicionar aos favoritos')+'">'+(favorite?'♥':'♡')+'</button>'+
          '<button type="button" class="vehicle-round" data-flip-control="close" aria-label="Voltar à frente do cartão">×</button></div></header>'+
        '<div class="vehicle-back-price"><div><small>'+esc(priceLabel)+'</small><strong>'+compact(price)+'</strong></div>'+action+'</div>'+
        '<div class="vehicle-back-scroll" data-flip-scroll>'+backMeta+extraActions+(s.uiRole&&["admin","gm"].includes(s.uiRole)?btn("Editar ficha","admin-catalog",'data-id="'+esc(c.id)+'"',"outline"):"")+specifications(c)+'</div>'+
      '</section>'+
    '</div></article>';
}

export function marketVehicleCard(c,s) {
  let label="Comprar veículo", action="buy", id=c.id, status="";
  if(!availableAt(c,s)||c.category==="Em breve") { label="Em breve · indisponível"; action="";status=c.season===2? "Temporada 2 · 01/01/2027 (BRT)":c.releaseAt?"Lançamento · "+new Date(c.releaseAt).toLocaleDateString("pt-BR",{timeZone:"America/Sao_Paulo"}):"Lançamento futuro"; }
  else if(c.category==="CarPass" && !s.pass) { label="Chamar no WhatsApp · CarPass"; action="pack"; id="pass"; }
  else if(c.category==="VIP" && !s.vip) { label="Chamar no WhatsApp · VIP"; action="pack"; id="vip"; }
  else if(purchaseBlock(c,s)&&s.tutorialComplete) {label=purchaseBlock(c,s);action="";}
  else if(c.category==="Fragmentos") { label="Resgatar · "+c.fragments+" ◆"; status=c.fragments+" fragmentos"; }
  else if(c.category==="CarPass" && s.passGrants.includes(c.id)) { label="Comprar outra unidade"; status="Presente entregue"; }
  return vehicleCard(c,s,{key:"market:"+c.id,status,
    action: action ? btn(label,action,'data-id="'+esc(id)+'"',"primary") : '<button type="button" class="btn outline" disabled>'+esc(label)+'</button>',
    frontMeta:'<span class="vehicle-front-meta">'+(c.power?esc(c.power)+" cv · ":"")+esc(c.fuel)+'</span>'});
}

export function stockVehicleCard(c,s,u) {
  const attrs='data-id="'+esc(u.id)+'"';
  return vehicleCard(c,s,{key:"stock:"+u.id,priceLabel:"Valor de mercado",status:u.condition+"% de condição",
    action:btn(c.category==="Supercoleção"?"Vender só pelo chat":"Anunciar no Connect","advertise",attrs,"primary"),
    backMeta:'<div class="vehicle-stock-info">'+progress(u.condition,100)+'<small>'+u.condition+'% de condição · Custo '+compact(u.cost)+'</small></div>',
    extraActions:'<div class="vehicle-extra-actions">'+btn("Oferecer a jogadores","real-sell",attrs,"outline")+(c.category==="Supercoleção"?"":btn("Anunciar para leilão","list-auction",attrs,"outline"))+(c.category==="Supercoleção"?"":btn("Leilão de jogadores","real-auction",attrs,"outline"))+btn("Preparar veículo","repair",attrs,"outline")+'</div>'});
}

export function auctionVehicleCard(c,s,a) {
  const timer = a.settled ? "Encerrado" : '<span data-countdown="'+a.ends+'">'+clock(a.ends-Date.now())+'</span>';
  const leader = esc(a.leader==="player"?s.name:a.leader||"Sem lances");
  const seller = esc(a.seller==="player"?s.name:a.seller);
  const label = a.settled?"Ver resultado":a.seller==="player"?"Acompanhar":a.leader==="player"?"Acompanhar meu lance":"Dar lance";
  return vehicleCard(c,s,{key:"auction:"+a.id,price:a.bid,priceLabel:"Lance atual",badge:c.category==="Leilão"?"Edição exclusiva":c.category,
    frontMeta:'<span class="vehicle-front-meta">'+timer+' · '+a.bids.length+(a.bids.length===1?' lance':' lances')+'</span>',
    status:Math.round(a.bid/a.base*100)+"% do valor-base",
    action:btn(label,"auction-detail",'data-id="'+esc(a.id)+'"',a.settled||a.seller==="player"?"outline":"primary"),
    backMeta:'<div class="vehicle-auction-info"><div><span>Tempo restante</span><b>'+timer+'</b></div><div><span>Vendedor</span><b>'+seller+'</b></div><div><span>Líder</span><b>'+leader+'</b></div><div><span>Lances</span><b>'+a.bids.length+'</b></div><div><span>Condição</span><b>'+a.condition+'%</b></div>'+
      (!a.settled && a.seller!=="player" && a.leader!=="player"?'<div><span>Próximo lance</span><b>'+compact(nextBid(a))+'</b></div>':'')+'</div>'});
}
