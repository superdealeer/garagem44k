// Local interaction only: no catalogue writes, no navigation or network request.
export function mountVariantDeck(root) {
  const deck=root.querySelector("[data-variant-deck]");
  if(!deck||deck.dataset.mounted)return;
  deck.dataset.mounted="true";
  const stage=deck.querySelector("[data-deck-stage]");
  const cards=[...stage.querySelectorAll("[data-deck-card]")];
  const dots=[...deck.querySelectorAll("[data-deck-select]")];
  const count=cards.length;
  if(!count)return;
  deck.closest(".modal")?.classList.add("variant-deck-modal");
  deck.closest(".modal-backdrop")?.classList.add("variant-deck-backdrop");
  let active=0,gesture=null,suppressUntil=0;
  const modulo=i=>(i%count+count)%count;
  const front=card=>{
    card.querySelector("[data-deck-front]").hidden=false;
    card.querySelector("[data-deck-back]").hidden=true;
    card.dataset.deckFace="front";
  };
  const select=(index,focus=false)=>{
    const next=modulo(index);
    if(next!==active)front(cards[active]);
    active=next;
    deck.dataset.deckActive=String(active);
    for(const [i,card] of cards.entries()){
      const delta=modulo(i-active);
      // A two-card deck never renders duplicate copies of the other colour.
      const pos=i===active?"active":count===2?(active===0?"next":"prev"):delta===1?"next":delta===count-1?"prev":"far";
      card.dataset.deckPosition=pos;
      // Priorize somente a foto do veículo ativo; os demais continuam lazy.
      const art=card.querySelector(".deck-art .vehicle-front-art img.car-photo");
      if(art&&pos==="active"){art.loading="eager";art.fetchPriority="high";}
      else if(art)art.fetchPriority="low";
      card.setAttribute("aria-hidden",String(i!==active));
      card.querySelector(".deck-card-content").inert=i!==active;
      dots[i]?.setAttribute("aria-current",String(i===active));
    }
    deck.querySelector("[data-deck-counter]").textContent=(active+1)+" / "+count;
    if(focus)stage.focus({preventScroll:true});
  };
  select(0);
  deck.addEventListener("click",e=>{
    if(performance.now()<suppressUntil){e.preventDefault();e.stopImmediatePropagation();return;}
    const step=e.target.closest("[data-deck-step]"),dot=e.target.closest("[data-deck-select]");
    if(step||dot){select(step?active+Number(step.dataset.deckStep):Number(dot.dataset.deckSelect));return;}
    const card=e.target.closest("[data-deck-card]");
    if(!card)return;
    const index=Number(card.dataset.deckIndex);
    if(index!==active){e.preventDefault();e.stopImmediatePropagation();select(index,true);return;}
    if(e.target.closest("[data-deck-flip]")){
      const back=card.querySelector("[data-deck-back]"),show=back.hidden;
      card.querySelector("[data-deck-front]").hidden=show;
      back.hidden=!show;
      card.dataset.deckFace=show?"back":"front";
      (show?back:card.querySelector("[data-deck-front]")).querySelector("[data-deck-flip]")?.focus({preventScroll:true});
    }
  },true);
  stage.addEventListener("keydown",e=>{
    if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key)||e.target.closest("input,textarea,select,[contenteditable]"))return;
    e.preventDefault();e.stopPropagation();
    select(e.key==="Home"?0:e.key==="End"?count-1:active+(e.key==="ArrowRight"?1:-1));
  });
  stage.addEventListener("pointerdown",e=>{
    if(count<2||e.pointerType==="touch"||!e.isPrimary||e.button!==0||e.target.closest("button,a,input,select,textarea,[data-inline-key],.deck-back-scroll"))return;
    if(!e.target.closest('[data-deck-position="active"] [data-deck-front]'))return;
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dragging:false};
  });
  stage.addEventListener("pointermove",e=>{
    if(!gesture||gesture.id!==e.pointerId)return;
    const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
    if(!gesture.dragging){
      if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){gesture=null;return;}
      if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy))return;
      gesture.dragging=true;
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("is-dragging");
    }
    gesture.dx=dx;
    stage.style.setProperty("--deck-drag",Math.max(-110,Math.min(110,dx))+"px");
    if(e.cancelable)e.preventDefault();
  });
  const end=(e,cancel=false)=>{
    if(!gesture||gesture.id!==e.pointerId)return;
    const g=gesture;gesture=null;
    stage.classList.remove("is-dragging");
    stage.style.removeProperty("--deck-drag");
    if(g.dragging){
      suppressUntil=performance.now()+250;
      if(!cancel&&Math.abs(g.dx)>=38)select(active+(g.dx<0?1:-1));
    }
    if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);
  };
  stage.addEventListener("pointerup",e=>end(e));
  stage.addEventListener("pointercancel",e=>end(e,true));
  stage.addEventListener("lostpointercapture",e=>end(e,true));

  // Native touch events are independent of pointer capture. On touch screens
  // Chrome may coalesce pointer moves and cancel them for native gestures.
  let touch=null;
  stage.addEventListener("touchstart",e=>{
    if(count<2||e.touches.length!==1||e.target.closest("button,a,input,select,textarea,[data-inline-key],.deck-back-scroll")||!e.target.closest('[data-deck-position="active"] [data-deck-front]'))return;
    const t=e.touches[0];touch={id:t.identifier,x:t.clientX,y:t.clientY,dx:0,dragging:false};
  },{passive:true});
  stage.addEventListener("touchmove",e=>{
    if(!touch)return;
    const t=[...e.touches].find(t=>t.identifier===touch.id);
    if(!t||e.touches.length!==1){touch=null;stage.classList.remove("is-dragging");stage.style.removeProperty("--deck-drag");return;}
    const dx=t.clientX-touch.x,dy=t.clientY-touch.y;
    if(!touch.dragging){
      if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){touch=null;return;}
      if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy))return;
      touch.dragging=true;stage.classList.add("is-dragging");
    }
    touch.dx=dx;
    stage.style.setProperty("--deck-drag",Math.max(-110,Math.min(110,dx))+"px");
    if(e.cancelable)e.preventDefault();
  },{passive:false});
  const finishTouch=(e,cancel=false)=>{
    if(!touch)return;
    const t=[...e.changedTouches].find(t=>t.identifier===touch.id);
    if(!t&&!cancel)return;
    const g=touch;touch=null;
    stage.classList.remove("is-dragging");stage.style.removeProperty("--deck-drag");
    const dx=t?t.clientX-g.x:g.dx,dy=t?t.clientY-g.y:0;
    if(g.dragging||Math.abs(dx)>=38&&Math.abs(dx)>Math.abs(dy)){
      suppressUntil=performance.now()+250;
      if(e.cancelable)e.preventDefault();
      if(!cancel&&Math.abs(dx)>=38&&Math.abs(dx)>Math.abs(dy))select(active+(dx<0?1:-1));
    }
  };
  stage.addEventListener("touchend",e=>finishTouch(e),{passive:false});
  stage.addEventListener("touchcancel",e=>finishTouch(e,true),{passive:false});
  stage.addEventListener("dragstart",e=>e.preventDefault());
}
