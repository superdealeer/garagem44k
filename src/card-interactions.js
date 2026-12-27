import { auctionVehicleCard } from "./vehicle-cards.js";
import { getItem } from "./catalog.js";
/* Interface apenas: rotação, expansão e recuperação da face aberta quando
   o simulador atualiza preços, cronômetros e o DOM. */
export function setFlipped(card, open, focus = false) {
  const front=card.querySelector(".vehicle-front"), back=card.querySelector(".vehicle-back");
  card.classList.toggle("is-flipped",open);
  front.inert=open;
  back.inert=!open;
  front.setAttribute("aria-expanded",String(open));
  front.setAttribute("aria-hidden",String(open));
  back.setAttribute("aria-hidden",String(!open));
  if(focus) (open ? back.querySelector('[data-flip-control="close"]') : front).focus({preventScroll:true});
}

// Atualiza apenas os dados dinâmicos sem substituir os controles do verso.
// Um lote encerrado mantém o resultado visível até o usuário fechar o cartão.
export function syncAuctionCards(root,s) {
  const lots=new Map(s.auctions.map(a=>["auction:"+a.id,a]));
  const template=document.createElement("template");
  for(const card of root.querySelectorAll(".vehicle-flip-card")) {
    const a=lots.get(card.dataset.vehicleKey);
    if(!a) continue;
    template.innerHTML=auctionVehicleCard(getItem(a.modelId),s,a);
    const fresh=template.content;
    for(const selector of [".vehicle-front-meta",".vehicle-front-price",".vehicle-status",
      ".vehicle-back-price>div",".vehicle-auction-info"]) {
      const old=card.querySelector(selector), next=fresh.querySelector(selector);
      if(old&&next&&old.innerHTML!==next.innerHTML) old.innerHTML=next.innerHTML;
    }
    const quick=card.querySelector(".vehicle-quick-action"),freshQuick=fresh.querySelector(".vehicle-quick-action");if(quick&&!freshQuick)quick.remove();else if(quick&&freshQuick&&quick.innerHTML!==freshQuick.innerHTML)quick.innerHTML=freshQuick.innerHTML;else if(!quick&&freshQuick)card.append(freshQuick.cloneNode(true));
    const button=card.querySelector(".vehicle-back-price>[data-action]");
    const freshButton=fresh.querySelector(".vehicle-back-price>[data-action]");
    if(button&&freshButton&&button.textContent!==freshButton.textContent) {
      button.textContent=freshButton.textContent;
      button.className=freshButton.className;button.dataset.action=freshButton.dataset.action; if(freshButton.dataset.autoMinimum)button.dataset.autoMinimum=freshButton.dataset.autoMinimum;else delete button.dataset.autoMinimum;
    }
  }
}
export function setExpanded(card, expanded) {
  card.querySelector("[data-spec-quick]").hidden=expanded;
  card.querySelector("[data-spec-full]").hidden=!expanded;
  const button=card.querySelector('[data-flip-control="expand"]');
  button.setAttribute("aria-expanded",String(expanded));
  button.innerHTML=expanded?'Mostrar menos <span aria-hidden="true">⌃</span>':'Ficha completa <span aria-hidden="true">⌄</span>';
  if(!expanded) card.querySelector("[data-flip-scroll]").scrollTop=0;
}
export function captureCards(root) {
  const active=document.activeElement;
  return [...root.querySelectorAll(".vehicle-flip-card.is-flipped")].map(card=>({
    key:card.dataset.vehicleKey,
    expanded:!card.querySelector("[data-spec-full]").hidden,
    scroll:card.querySelector("[data-flip-scroll]").scrollTop,
    focus:card.contains(active)?(active.dataset.flipControl||null):null,
  }));
}
export function restoreCards(root, states) {
  const byKey=new Map(states.map(x=>[x.key,x]));
  for(const card of root.querySelectorAll(".vehicle-flip-card")) {
    const state=byKey.get(card.dataset.vehicleKey);
    if(!state) continue;
    card.classList.add("restoring");
    setFlipped(card,true);
    setExpanded(card,state.expanded);
    card.querySelector("[data-flip-scroll]").scrollTop=state.scroll;
    if(state.focus) [...card.querySelectorAll("[data-flip-control]")].find(x=>x.dataset.flipControl===state.focus)?.focus({preventScroll:true});
    // Sem animação a cada atualização automática do jogo.
    requestAnimationFrame(()=>requestAnimationFrame(()=>card.classList.remove("restoring")));
  }
}
