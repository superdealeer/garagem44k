import {supplierInsights911} from "./systems/suppliers/insights911.js";
import {viewStock910} from "./systems/suppliers/stock910.js";
import {price910,plan910,hash910,slot910,config910} from "./systems/suppliers/policy910.js";
import {fragmentQuote903} from "./garage-evolution.js";
import {gameNow} from "./server-clock806.js";
import {stockPlan804,preorderAt804} from "./supplier-stock804.js";
import {collectionsFor,MOTO_SEGMENTS} from "./vehicle-taxonomy804.js";
import {detranBlocked762} from "./detran762.js";
import {priceDelta762} from "./price762-ui.js";
import {family74,variantReason74,paintOptions74} from "./variants74.js";
import {marketArt73,modelRoot73} from "./color73.js";
import {restrictedAuction} from "./house73.js";
import {auctionQuote} from "./transport.js";
import {dossierPanel72} from "./career72-ui.js";
import {dossier72,historyValue72} from "./identity72.js";
import {brandDiscount,supplierPrice} from "./contracts71.js";
import {vehicleValue} from "./official-2026.js";
import {segmentOf} from "./vehicle-traits.js";
import {eventOnly} from "./admin-events.js";
import {currentStage761} from "./workshop761.js";
import {variantLocked,variantHidden,variantsOf} from "./variants.js";
import {vipRequired,fragmentLevel} from "./season.js";
import { purchaseBlock, availableAt, requiredLevel, releaseAt } from "./season.js";
/* Cartões de duas faces. Não executam compras nem lances: as ações continuam
   passando pelo controlador e pelo motor existentes. A chave distingue unidades
   de estoque e lotes diferentes do mesmo modelo. */
import {getItem,cars} from "./catalog.js";
import { esc, img, compact, clock, btn, progress, BRL } from "./ui.js";
import { nextBid } from "./engine.js";

// Dados adicionais informados na referência do projeto. Os demais modelos
// mantêm os dados do catálogo: não inventamos números de desempenho.
export const technicalExtras = {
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

const classificationBadges=(c,badge=c.category,favorite=false,unit=null,front=false)=>'<span class="vehicle-classification">'+[...new Set([segmentOf(c),badge,...(front?collectionsFor(c,unit).slice(0,2):collectionsFor(c,unit)),eventOnly(c)?"Exclusivo de eventos":null,releaseAt(c)>gameNow()?"Em breve":null].filter(Boolean))].map((v,i)=>'<span class="vehicle-category'+(["Em breve","Exclusivo de eventos","VIP","CarPass","Fragmentos","Leilão"].includes(v)?" access-badge":"")+(v===segmentOf(c)?" segment756":v===c.collection?" collection756":" channel756")+'">'+(favorite&&i===0?"♥ ":"")+esc(v)+'</span>').join("")+'</span>';
const fieldRows=(c,t)=>[
 ["Motor",t.engine,true,"engine"],["Cilindrada",t.displacement,false,"displacement"],["Cilindros",t.cylinders,false,"cylinders"],
 ["Potência",c.power?c.power+" cv":null,false,"power",c.power],["Torque",t.torque,false,"torque"],
 ["Câmbio",t.gearbox||c.transmission,true,"gearbox"],["Tração",t.drive,false,"drive"],["Combustível",c.fuel,false,"fuel"],
 ["Peso",t.weight,false,"weight"],["0–100 km/h",t.acceleration,false,"acceleration"],["Velocidade máxima",t.speed,false,"speed"],
 ["Ano",c.year,false,"year"],["Carroceria",t.body||c.bodyDetail||segmentOf(c),false,"body"],["Lugares",c.seats,false,"seats"],["Categoria",c.category,true,null],
 ...[["Porta-malas","trunk"],["Consumo","consumption"],["Bateria","battery"],["Autonomia elétrica","range"],["Produção","production"],["Dimensões","dimensions"],["Notas","notes"]].filter(([,k])=>t[k]).map(([l,k])=>[l,t[k],true,k])
];
// Verified fields and simulation parameters are intentionally separate. Sources are
// recorded with market/version so numbers in hp, PS and cv are not conflated.
const audited755=c=>!!c.verifiedSpecs755&&!eventOnly(c);
const verifiedPower755=c=>audited755(c)?(c.verifiedSpecs755.fields?.power||(c.power?c.power+" cv · jogo":null)):(c.power?c.power+" cv":null);
function sources755(c){
 if(!audited755(c))return "";
 const v=c.verifiedSpecs755,links=v.sources||[];
 return '<div class="spec-provenance755"><p><b>'+esc(links.length?"Referências consultadas":"Ficha ainda não verificada")+'</b>'+ (v.market?' · '+esc(v.market):'')+'</p><small>Campos sem confirmação permanecem não informados. Preço, raridade e nível são valores do jogo. A potência de simulação, quando não confirmada, não é ficha de fábrica.</small>'+
 links.map((u,i)=>/^https:\/\//.test(u)?'<a class="vehicle-source" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">Fonte '+(i+1)+' · '+esc(new URL(u).hostname.replace(/^www\./,""))+'</a>':"").join("")+'</div>';
}
export function technicalPanel(c,s={},variant=false){
 const audited=audited755(c),verified=c.verifiedSpecs755?.fields||{};
 const t=audited&&!variant?{...verified,body:c.segment}:variant?(c.variant?.specs||{}):{...(technicalExtras[c.id]||{}),...(c.baseSpecs||{}),...(c.specs||{})};
 const displacement=MOTO_SEGMENTS.includes(segmentOf(c))?String(t.engine||"").match(/([\d.]+)\s*(?:cm³|cc)/i)?.[1]:null;
 const sourceCar=audited?{...c,power:null,fuel:verified.fuel||null,seats:verified.seats||null,transmission:verified.gearbox||null}:c;
 const rows=fieldRows(sourceCar,{...t,displacement:t.displacement||(displacement?displacement+" cc":null)}).filter(r=>!variant||!["power","fuel","year","seats",null].includes(r[3]));
 if(audited&&!variant){const p=rows.find(r=>r[3]==="power");if(p){p[1]=verified.power||null;p[4]=c.power;}}
 return '<div class="vehicle-spec-grid">'+rows.map(([label,value,wide,key,raw])=>spec(label,value,wide,s.uiRole==="admin"&&key?{id:c.id,key,raw:raw??(audited?(c.specs?.[key]??c[key]):value),variant}:null)).join("")+'</div>'+sources755(c)+(audited&&Object.keys(c.technicalOverrides755||{}).length?'<details class="spec-provenance755"><summary>Configuração administrativa do jogo</summary>'+Object.entries(c.technicalOverrides755).map(([k,v])=>'<p>'+esc(k)+': '+esc(v)+'</p>').join("")+'</details>':"")+(audited&&c.power&&!verified.power?'<p class="vehicle-spec-note">Potência de simulação: '+esc(c.power)+' cv (não confirmada).</p>':"");
}
function specifications(c,s) {
 const t=audited755(c)?c.verifiedSpecs755.fields||{}:{...(technicalExtras[c.id]||{}),...(c.specs||{})};
 const quick=spec("Potência",verifiedPower755(c),false,s.uiRole==="admin"?{id:c.id,key:"power",raw:c.power}:null)+
 (t.speed?spec("Velocidade máxima",t.speed,false,s.uiRole==="admin"?{id:c.id,key:"speed",raw:t.speed}:null):spec("Combustível",audited755(c)?t.fuel||null:c.fuel,false,s.uiRole==="admin"?{id:c.id,key:"fuel",raw:c.fuel}:null));
 return '<div class="vehicle-spec-grid" data-spec-quick>'+quick+'</div>'+
 '<div class="vehicle-full-spec" data-spec-full hidden>'+technicalPanel(c,s)+
 (!audited755(c)?'<p class="vehicle-spec-note">Ficha ilustrativa; parâmetros do jogo, não dados homologados.</p>':"")+
 '</div><button type="button" class="vehicle-expand" data-flip-control="expand" aria-expanded="false">Ficha completa <span aria-hidden="true">⌄</span></button>';
}
export function variantInfo(c,s={},mode="browse",unit=null){
 const admin=s.uiRole==="admin",family=family74(c,admin),ordered=[c,...family.filter(v=>v.id!==c.id)];
 const deckKey=ordered.map(v=>[v.id,v.price,variantReason74(v,s),v.media?.render,v.color].join("~")).join("|")+(unit?":"+unit.id+":"+unit.condition+":"+unit.cost+":"+unit.staffProtected:"");
 return '<div class="variant-deck" data-variant-deck data-deck-key="'+esc(deckKey)+'"><div class="deck-stage" data-deck-stage tabindex="0" role="region" aria-roledescription="Deck de cartas" aria-label="Versões de '+esc(c.model)+'">'+ordered.map((v,i)=>{
 const reason=variantReason74(v,s),owned=unit?.modelId===v.id,paint=unit&&paintOptions74(c,s).some(x=>x.id===v.id);
 const difference=[["Potência",v.power,c.power," cv"],["Câmbio",v.transmission,c.transmission,""],["Motor",v.specs?.engine,c.specs?.engine,""],["Preço",v.price,c.price,""]].filter(([,x,y])=>x!=null&&y!=null&&x!==y).map(([l,x,y,suffix])=>'<small>'+esc(l)+': '+esc(l==="Preço"?BRL(y):y+suffix)+' → '+esc(l==="Preço"?BRL(x):x+suffix)+'</small>').join("");
 const label=v.id===c.id?"Modelo selecionado":"Variante cadastrada";
 const actions=mode==="stock"?(owned?'<span class="deck-owned744">Seu exemplar · ações abaixo</span>':paint?btn("Abrir Oficina & Pintura","workshop-open770",'data-tab="paint" data-id="'+esc(unit.id)+'"',"primary"):'<span class="deck-unavailable">Versão para comparação</span>'):reason?'<button class="btn outline deck-unavailable" disabled>🔒 '+esc(reason)+'</button>':btn(v.category==="Fragmentos"?"Resgatar variante":"Comprar variante","choose-color",'data-id="'+esc(v.id)+'"',"primary")+(s.ownerUid?btn("Adicionar ao lote","cart762-add",'data-id="'+esc(v.id)+'"',"outline"):"");
 const locked=(reason&&!owned?'<span class="deck-lock">🔒 '+esc(reason)+'</span>':"")+(owned&&unit.staffProtected?'<span class="deck-lock deck-protected744">🔒 Protegido da equipe</span>':"");
 const heading='<div class="deck-model"><small>'+esc(v.brand)+' · '+esc(v.year)+'</small><h3>'+esc(v.model)+'</h3><p>'+esc(v.color||"Arte original")+" · Nv. "+requiredLevel(v)+(owned?' · Seu exemplar':'')+'</p></div>';
 const currentValue=owned?Math.round(vehicleValue(v,unit.condition,unit.tuning)*historyValue72(unit,v)):v.price;
 const gross=owned&&Number.isFinite(unit.cost)?currentValue-unit.cost:null;
 const price='<div class="deck-price"><span>Valor de mercado</span><strong>'+compact(v.price)+'</strong></div>'+priceDelta762(v,v.price)+(gross===null?"":'<small class="margin756 '+(gross>=0?"positive":"negative")+'">Margem bruta estimada · '+compact(gross)+'</small>');
 return '<article class="deck-card" data-deck-card data-deck-position="'+(i===0?"active":i===1?"next":"far")+'" data-deck-id="'+esc(v.id)+'" data-deck-index="'+i+'" aria-label="'+esc(v.model+' · '+(v.color||"Arte original")+' · '+label)+'" aria-hidden="'+(i!==0)+'"><div class="deck-card-content"'+(i!==0?' inert':'')+'>'+
 '<div class="deck-face deck-front" data-deck-front><div class="deck-art"><div class="vehicle-front-art">'+img(v)+'</div><div class="deck-top">'+classificationBadges(v)+locked+'</div>'+heading+'</div><div class="deck-front-body"><p class="deck-spec-preview">'+esc(verifiedPower755(v)||"Potência não catalogada")+' · '+esc(v.transmission||"—")+' · '+esc(v.fuel||"—")+'</p>'+price+'<button type="button" class="deck-details" data-deck-flip aria-label="Ficha técnica de '+esc(v.model)+'">Ficha e detalhes <span aria-hidden="true">⤾</span></button>'+actions+'</div></div>'+
 '<div class="deck-face deck-back" data-deck-back hidden><div class="deck-back-top">'+heading+'<button type="button" class="deck-return" data-deck-flip aria-label="Voltar à imagem">↶</button></div><div class="deck-back-scroll">'+classificationBadges(v)+locked+price+(difference?'<div class="deck-diff"><b>Diferenças em relação ao selecionado</b>'+difference+'</div>':"")+'<h4>Ficha técnica da versão</h4>'+technicalPanel(v,s)+(admin?'<div class="deck-admin">'+btn("Gerenciar variante","admin-vehicle-config",'data-id="'+esc(v.id)+'"',"outline")+btn("Editar imagens","admin-images",'data-id="'+esc(v.id)+'"',"outline")+'</div>':"")+'</div></div></div><button type="button" class="deck-side-hit" tabindex="-1" aria-hidden="true" aria-label="Selecionar esta versão"></button></article>';
 }).join("")+'</div><div class="deck-navigation"><button type="button" class="deck-arrow" data-deck-step="-1" aria-label="Versão anterior"'+(ordered.length<2?' disabled':'')+'>‹</button><div class="deck-navigation-center"><div class="deck-dots" aria-label="Selecionar versão">'+ordered.map((v,i)=>'<button type="button" data-deck-select="'+i+'" aria-label="'+esc(v.model+' · '+(v.color||"Arte original"))+'" aria-current="'+(i===0?"true":"false")+'"></button>').join("")+'</div><span data-deck-counter aria-live="polite">1 / '+ordered.length+'</span></div><button type="button" class="deck-arrow" data-deck-step="1" aria-label="Próxima versão"'+(ordered.length<2?' disabled':'')+'>›</button></div>'+(ordered.length>1?'<p class="deck-hint">Arraste a carta para ver outras versões</p>':'')+'</div>'+(mode==="stock"&&unit?stockShowroomActions744(unit,s):"");
}
// Uma única apresentação serve mercado, estoque, CarPass, VIP e leilão.
export function vehicleCard(c, s, { key, price=c.price, priceLabel="Preço no jogo", badge=c.category,
  action="", frontMeta="", backMeta="", extraActions="", status="", frontAction="",requestMode=false }={}) {
  const favorite = isFavorite(s,c.id);
  const name = c.brand+" "+c.model,artItem=key?.startsWith("market:")&&!requestMode?marketArt73(c,cars):c;
  const parent=c.variantOf?getItem(c.variantOf):c;
  const unit=key?.startsWith("stock:")?s.inventory?.find(u=>u.id===key.slice(6)):null;
  const gross=unit&&Number.isFinite(unit.cost)?price-unit.cost:null;
  const margin756=gross===null?"":'<small class="margin756 '+(gross>=0?"positive":"negative")+'">Margem bruta estimada · '+compact(gross)+'</small>';
  const related=family74(c,s.uiRole==="admin").filter(v=>v.id!==c.id);
  return '<article class="car-card vehicle-flip-card" data-vehicle-key="'+esc(key || "market:"+c.id)+'" data-model-id="'+esc(c.id)+'">'+
    '<div class="vehicle-flip-inner">'+
      '<button type="button" class="vehicle-face vehicle-front" data-flip-control="open" aria-expanded="false" aria-label="Girar cartão: '+esc(name)+'">'+
        '<span class="vehicle-front-art">'+img(artItem)+'</span>'+
        '<span class="vehicle-front-top">'+classificationBadges(c,badge,favorite,unit,true)+(key?.startsWith("stock:")&&s.inventory?.find(u=>u.id===key.slice(6))?.staffProtected?'<span class="stock-lock744" title="Protegido da equipe">🔒</span>':"")+'<span class="vehicle-info" title="Abrir ficha e ações do exemplar" aria-hidden="true">i</span></span>'+
        '<span class="vehicle-front-content"><span class="vehicle-brand">'+esc(c.brand)+' · '+esc(c.year)+'</span><strong class="vehicle-name">'+esc(c.model)+'</strong>'+
        (artItem.color?'<span class="vehicle-front-meta">'+esc(artItem.color)+'</span>':"")+frontMeta+(key?.startsWith("stock:")?"":priceDelta762(c,price))+'<span class="vehicle-front-price"><small>'+esc(priceLabel)+'</small><b>'+compact(price)+'</b></span>'+
        margin756+(status?'<span class="vehicle-status">'+esc(status)+'</span>':'')+
        '<span class="vehicle-front-hint">Ficha e detalhes <span aria-hidden="true">⟳</span></span></span>'+
      '</button>'+
      '<section class="vehicle-face vehicle-back" aria-label="Ficha de '+esc(name)+'" aria-hidden="true" inert>'+
        '<div class="vehicle-back-art" aria-hidden="true">'+img(c)+'</div>'+
        '<header class="vehicle-back-head"><div><span class="vehicle-brand">'+esc(c.brand)+' · '+esc(c.year)+'</span><h3>'+esc(c.model)+'</h3></div>'+
          '<div class="vehicle-back-controls"><button type="button" class="vehicle-round vehicle-favorite" data-flip-control="favorite" aria-pressed="'+favorite+'" aria-label="'+(favorite?'Remover dos favoritos':'Adicionar aos favoritos')+'">'+(favorite?'♥':'♡')+'</button>'+
          '<button type="button" class="vehicle-round" data-flip-control="close" aria-label="Voltar à frente do cartão">×</button></div></header>'+
        '<div class="vehicle-back-price"><div><small>'+esc(priceLabel)+'</small><strong>'+compact(price)+'</strong></div>'+action+'</div>'+
        '<div class="vehicle-back-scroll" data-flip-scroll>'+classificationBadges(c,badge,false,unit)+backMeta+extraActions+(s.uiRole==="admin"?spec("Preço-base do modelo",compact(c.editableBasePrice??c.basePrice??c.price),true,{id:c.id,key:"price",raw:c.editableBasePrice??c.basePrice??c.price}):"")+(s.uiRole&&["admin","gm"].includes(s.uiRole)?btn("Editar ficha","admin-catalog",'data-id="'+esc(c.id)+'"',"outline"):"")+(s.uiRole==="admin"?btn("Editar imagens","admin-images",'data-id="'+esc(c.id)+'"',"outline"):"")+specifications(c,s)+(related.length||key?.startsWith("stock:")?btn("Ver showroom"+(related.length?" · "+(related.length+1)+" versões":""),"variant-detail",'data-id="'+esc(c.id)+'" '+(key?.startsWith("stock:")?'data-unit="'+esc(key.slice(6))+'"':""),"outline"):"")+(s.uiRole==="admin"&&cars.includes(c)?btn("Gerenciar modelo e variantes","admin-vehicle-config",'data-id="'+esc(c.id)+'"',"outline"):"")+'</div>'+
      '</section>'+
    '</div>'+(frontAction?'<div class="vehicle-quick-action">'+frontAction+'</div>':'')+'</article>';
}

export function marketVehicleCard(c,s,{requestMode=false,estimate=null}={}) {
  if(variantLocked(c)&&s.uiRole!=="admin")return '<article class="car-card locked-variant-card"><div class="detail-image variant-obscured">'+img({...c,brand:"Garagem 44K",model:"Versão bloqueada"})+'<span class="variant-lock">VERSÃO BLOQUEADA</span></div><div class="variant-teaser-copy"><h3>Versão em preparação</h3><p>Aguarde a liberação.</p></div></article>';
  let label="Comprar veículo", action="buy", id=c.id, status="";
  if(variantLocked(c)){label="Bloqueado pela administração";action="";status=variantHidden(c)?"Oculto · Admin":"Bloqueado · Admin";}
  else if(eventOnly(c)){label=s.eventEntitlements910?.[c.id]?.status==="available"?"Resgatar prêmio":"Exclusivo de eventos";action=s.eventEntitlements910?.[c.id]?.status==="available"?"supplier-claim910":"";status="Disponível somente como prêmio de evento";}
  else if(!availableAt(c,s)) { label=(s.supplier910Enabled||s.stock804Enabled)&&preorderAt804(c,s)?"Encomendar antecipadamente":"Em breve · indisponível"; action=(s.supplier910Enabled||s.stock804Enabled)&&preorderAt804(c,s)?"preorder804":"";status=c.releaseAt?"Lançamento · "+new Date(c.releaseAt).toLocaleDateString("pt-BR",{timeZone:"America/Sao_Paulo"}):"Lançamento futuro"; }
  else if(c.category==="CarPass" && !s.pass) { label="Desbloquear CarPass"; action="pack"; id="pass"; }
  else if(c.category==="VIP" && !s.vip) { label="Conhecer Passe VIP"; action="vip-info"; id=c.id; }
  else if(purchaseBlock(c,s)&&s.tutorialComplete) {label=purchaseBlock(c,s);action="";}
  else if(c.category==="Fragmentos") { label="Resgatar · "+fragmentQuote903(s,c).needed+" peças"; }
  else if(c.category==="CarPass" && s.passGrants.includes(c.id)) { label="Comprar outra unidade"; status="Presente entregue"; }
  if(s.stock804Enabled&&["Mercado","CarPass","VIP","Fragmentos"].includes(c.futureCategory||c.category)){const plan=stockPlan804(c);status+=(status?" · ":"")+"Até "+plan.capacity+" unidades por reposição · limite diário "+plan.personal;}
  if(c.category==="VIP")status="VIP "+vipRequired(c)+" · "+(status||"acesso exclusivo");
  if(c.category==="Fragmentos"){const q=fragmentQuote903(s,c);status="Nível "+fragmentLevel(c)+" · "+q.own+"/"+q.needed+" específicas · "+q.free+" livres"+(q.available?" · "+q.missing+" livres no resgate":" · faltam "+(q.missing-q.free));}
  if(c.passExitAt753&&!c.formerPass753&&c.category==="CarPass")status+=(status?" · ":"")+"Mercado em "+new Date(c.passExitAt753).toLocaleDateString("pt-BR",{timeZone:"America/Sao_Paulo"});
  const stock910=s.supplier910Enabled&&!eventOnly(c)?viewStock910(s,c):null;if(stock910&&stock910.available<=Math.ceil(stock910.capacity*.2))status+=(status?" · ":"")+"Últimas unidades";if(stock910)status+=(status?" · ":"")+stock910.rarity+" · "+(stock910.known?"":"Est. ")+stock910.available+"/"+stock910.capacity+" disponíveis · limite "+stock910.personal+"/dia";
  const info911=s.supplier910Enabled?supplierInsights911(s,c,stock910):null;
  const indicators911=info911?'<div class="vehicle-front-meta">'+(info911.hot?'<b class="positive">Alta procura · estoque baixo</b>':'')+(info911.rotation?'<span>Marca em alta na rodada</span>':'')+(info911.requested?'<b class="positive">Compatível com pedido de cliente</b>':'')+info911.albums.map(a=>'<div>'+esc(a.name)+' · '+a.exposed+'/'+a.total+' expostos'+(a.missing?' · falta este modelo':' · já exposto')+'</div>').join("")+'</div>':"";
  const cart=s.ownerUid&&action==="buy"?btn("Adicionar ao lote","cart762-add",'data-id="'+esc(c.id)+'"',"outline"):"";
  const discount=action==="buy"&&c.category!=="Fragmentos"?brandDiscount(s,c):0;
  return vehicleCard(c,s,{key:"market:"+c.id,requestMode,price:stock910?price910(s,c,stock910).price:discount?supplierPrice(s,c):c.price,priceLabel:discount?"Preço com contrato −"+discount+"%":"Valor de mercado",status:(discount?"Contrato "+discount+"% de desconto · tabela "+compact(c.price)+(status?" · ":""):"")+status,
    action: action ? btn(label,action,'data-id="'+esc(id)+'"',"primary") : '<button type="button" class="btn outline" disabled>'+esc(label)+'</button>',
    extraActions:cart+(stock910?btn("Comparar","supplier-compare910",'data-id="'+esc(c.id)+'"',"outline"):"")+(estimate?'<div class="guided-chance752"><strong>'+estimate.prob+'%</strong><span>Oferta estimada · '+compact(estimate.offer)+'</span></div>':"")+(c.category==="Fragmentos"?btn("Converter fragmentos livres","fragment-convert",'data-id="'+c.id+'"',"outline"):""),
    frontAction: action ? btn(label,action,'data-id="'+esc(id)+'"',"primary")+cart+(stock910?btn("Comparar","supplier-compare910",'data-id="'+esc(c.id)+'"',"outline"):"")+(c.category==="Fragmentos"?btn("Converter fragmentos","fragment-convert",'data-id="'+esc(c.id)+'"',"outline"):"") : '<button type="button" class="btn outline" disabled>'+esc(label)+'</button>',
    frontMeta:'<span class="vehicle-front-meta">'+(verifiedPower755(c)?esc(verifiedPower755(c))+" · ":"")+esc(audited755(c)?c.verifiedSpecs755.fields?.fuel||"Combustível não confirmado":c.fuel)+'</span>'+indicators911+(estimate?'<span class="guided-chance752 '+(estimate.prob>=70?"good752":estimate.prob>=40?"mid752":"low752")+'"><strong>'+estimate.prob+'%</strong><span>'+ (estimate.bulk?'Chance estimada do lote':'Chance estimada de venda')+'<small>Oferta '+compact(estimate.offer)+(estimate.bulk?" · lote":"")+'</small>'+(!estimate.bulk&&estimate.fit?.length?'<small>'+esc(estimate.fit.filter(x=>x.points>0).sort((a,b)=>b.points-a.points).slice(0,2).map(x=>x.label).join(' · '))+'</small>':'')+'</span></span>':"")});
}

export function stockVehicleCard(c,s,u) {
  const attrs='data-id="'+esc(u.id)+'"';
  const servicing=!!u.service,unavailable=detranBlocked762(u)||servicing||u.displayed||u.exhibition||u.warrantyLoan||u.branch72;
  const time=servicing?'<p class="service-timer"> '+(u.service.type==="mechanic"?"Na oficina mecânica":u.service.type==="tuning761"?"Preparação Stage "+u.service.stage:u.service.type==="paint761"?"Na pintura":"Na estética")+' · <b data-countdown="'+u.service.end+'">'+clock(u.service.end-gameNow())+'</b></p>':"";
  return vehicleCard(c,s,{key:"stock:"+u.id,price:Math.round(vehicleValue(c,u.condition,u.tuning)*historyValue72(u,c)),frontMeta:'<span class="vehicle-front-meta">'+dossier72(u,c).km.toLocaleString("pt-BR")+' km · '+esc(dossier72(u,c).rarity)+'</span>',priceLabel:"Valor de mercado",status:(u.branch72?"Em filial · ":"")+(u.staffProtected?"🔒 Protegido da equipe · ":"")+(u.displayed?"EM COLEÇÃO · ":u.exhibition?"EM EXPOSIÇÃO · ":"")+u.condition+"% condição · "+(u.cleanliness??100)+"% limpeza"+(u.color&&u.color!=="original"?" · "+u.color:""),
    action:eventOnly(c)?'<button disabled class="btn outline">Prêmio exclusivo · não negociável</button>':unavailable?'<button disabled class="btn outline">'+(detranBlocked762(u)?"Pendente no Detran":u.branchTransfer750?"Bloqueado · transporte":u.branch72?"Em filial":servicing?"Em atendimento":u.displayed?"Em coleção":u.warrantyLoan?"Emprestado em garantia":"Em exposição")+'</button>':btn(c.category==="Supercoleção"?"Vender só pelo chat":"Anunciar no Marketplace","advertise",attrs,"primary"),
    backMeta:'<div class="vehicle-stock-info">'+progress(u.condition,100)+'<small>'+u.condition+'% de condição · Custo '+compact(u.cost)+'</small>'+(u.history?'<small>Histórico: '+esc(u.history.label)+'</small>':'')+time+'</div>'+dossierPanel72(u,c,s),
    extraActions:btn("Histórico do exemplar","history70",attrs,"outline")+(unavailable?"":'<div class="vehicle-extra-actions">'+btn(u.staffProtected?"Liberar para equipe":"Proteger da equipe","protect-unit",attrs,"outline")+(eventOnly(c)?"":btn("Oferecer a jogadores","real-sell",attrs,"outline")+(s.ownerUid||restrictedAuction(c)||s.tutorialComplete?"":btn("Anunciar para leilão","list-auction",attrs,"outline")))+(s.ownerUid?btn("Consertar Veículo","workshop-open770",attrs+' data-tab="repair"',"outline"):btn("Consertar Veículo","repair",attrs,"outline"))+'</div>')});
}

export function auctionVehicleCard(c,s,a) {
  const lot=a.unit||{id:"lot-"+a.id,modelId:a.modelId,condition:a.condition,acquired:a.ends};
  const timer = a.settled ? "Encerrado" : '<span data-countdown="'+a.ends+'">'+clock(a.ends-gameNow())+'</span>';
  const leader = esc(a.leader==="player"?s.name:a.leader||"Sem lances");
  const seller = esc(a.seller==="player"?s.name:a.seller);
  const label = a.settled?"Ver resultado":a.seller==="player"?"Acompanhar":a.leader==="player"?"Acompanhar meu lance":"Dar lance";
  return vehicleCard(c,s,{key:"auction:"+a.id,price:a.bid,priceLabel:"Lance atual",badge:c.category==="Leilão"?"Edição exclusiva":c.category,
    frontMeta:'<span class="vehicle-front-meta">'+timer+' · '+a.bids.length+(a.bids.length===1?' lance':' lances')+' · '+dossier72(lot,c).km.toLocaleString("pt-BR")+' km</span>',
    status:!a.settled&&a.seller!=="player"&&a.leader!=="player"?"Reserva total "+BRL(auctionQuote(c,nextBid(a)).total)+" (taxas e frete)":Math.round(a.bid/a.base*100)+"% do valor-base",
    frontAction:!a.settled&&a.seller!=="player"&&a.leader!=="player"?btn("Dar lance · "+BRL(nextBid(a)),"bid",'data-id="'+esc(a.id)+'" data-auto-minimum="true"',"primary"):"",
    action:!a.settled&&a.seller!=="player"&&a.leader!=="player"?btn("Dar lance · "+BRL(nextBid(a)),"bid",'data-id="'+esc(a.id)+'" data-auto-minimum="true"',"primary"):btn(label,"auction-detail",'data-id="'+esc(a.id)+'"',"outline"),extraActions:btn("Ver detalhes do lote","auction-detail",'data-id="'+esc(a.id)+'"',"outline"),
    backMeta:'<div class="vehicle-auction-info"><div><span>Tempo restante</span><b>'+timer+'</b></div><div><span>Vendedor</span><b>'+seller+'</b></div><div><span>Líder</span><b>'+leader+'</b></div><div><span>Lances</span><b>'+a.bids.length+'</b></div><div><span>Condição</span><b>'+a.condition+'%</b></div>'+
      (!a.settled && a.seller!=="player" && a.leader!=="player"?'<div><span>Próximo lance</span><b>'+compact(nextBid(a))+'</b></div>':'')+'</div>'+dossierPanel72(lot,c,s)});
}

function stockShowroomActions744(u,s){
 const c=getItem(u.modelId),attrs='data-id="'+esc(u.id)+'"',busy=!!(detranBlocked762(u)||u.service||u.displayed||u.exhibition||u.warrantyLoan||u.branch72),displayBlocked=!!(detranBlocked762(u)||u.service||u.exhibition||u.warrantyLoan||u.branch72);
 const button=(label,action,blocked=false,extra="",tone="outline")=>btn(label,action,attrs+" "+extra+(blocked?' disabled aria-disabled="true"':""),tone);
 return '<section class="showroom-actions744" data-showroom-unit="'+esc(u.id)+'"><div class="showroom-actions-head744"><div><small>SEU EXEMPLAR</small><h3>'+esc(c.brand+" "+c.model)+(c.color?" · "+esc(c.color):"")+'</h3></div>'+(u.staffProtected?'<span class="showroom-protected744">🔒 Protegido</span>':"")+'</div><div class="showroom-actions-grid744">'+button("Anunciar no Marketplace","advertise",busy||eventOnly(c),"","primary")+button(u.staffProtected?"🔓 Liberar para equipe":"🔒 Proteger da equipe","protect-unit",false,'data-protected="'+!u.staffProtected+'"')+button(u.displayed?"Retirar da coleção":"Expor veículo","showroom-display744",displayBlocked)+btn("Consertar Veículo","workshop-open770",attrs+' data-tab="repair"',"outline")+'</div><small>'+(busy?"Exemplar em atendimento, filial, empréstimo ou exposição. Algumas ações estão indisponíveis. ":eventOnly(c)?"Exclusivo de eventos: não negociável. ":restrictedAuction(c)?"Este modelo não pode ser leiloado por jogadores. ":"")+'A proteção impede vendas pela equipe, mas mantém os serviços de conservação.</small></section>';
}
