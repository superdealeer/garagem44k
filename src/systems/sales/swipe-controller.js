let swipeBinding;
export function bindSalesSwipe({card,stamp,stage,onDrag,onRefresh,onAction,onError}) {
 swipeBinding?.abort();swipeBinding=new AbortController();const listen=(el,event,fn)=>el.addEventListener(event,fn,{signal:swipeBinding.signal});
 if(!card||!stamp||!stage)return;
 let pointer=null,x=0,y=0,dx=0,axis=null,frame=0,start=0;
 const opened=card.dataset.swipeMode==="open",rightAction=opened?"deal-open":"accept",leftAction=opened?"close-chat":"reject";
 const canAccept=()=>opened||!card.hasAttribute("data-accept-disabled")&&!card.closest(".sales-swipe-wrap")?.querySelector('[data-action="accept"]')?.disabled;
 const draw=()=>{frame=0;if(axis!=="x")return;const move=Math.max(-card.clientWidth,Math.min(card.clientWidth,dx));
   card.style.transform="translate3d("+move+"px,0,0) rotate("+Math.max(-8,Math.min(8,move/26))+"deg)";
   const label=dx>0?(canAccept()?(opened?"RETOMAR":"ATENDER"):"SEM ESTOQUE"):"RECUSAR",cls="swipe-stamp "+(dx>0?"stamp-accept":"stamp-reject");
   if(stamp.textContent!==label)stamp.textContent=label;if(stamp.className!==cls)stamp.className=cls;
   stamp.style.opacity=Math.min(1,Math.abs(dx)/65);
 };
 const reset=()=>{const id=pointer;pointer=null;axis=null;if(frame)cancelAnimationFrame(frame);frame=0;onDrag(false);
   card.classList.remove("dragging");card.style.transform="";stamp.style.opacity=0;
   if(id!==null&&stage.hasPointerCapture(id))stage.releasePointerCapture(id);onRefresh();
 };
 listen(stage,"pointerdown",e=>{if(card.dataset.pending901||pointer!==null||e.button!==0||!e.isPrimary||!card.contains(e.target)||e.target.closest("button,a,input,select,textarea,summary"))return;
   pointer=e.pointerId;x=e.clientX;y=e.clientY;dx=0;axis=null;start=performance.now();onDrag(true);
   try{stage.setPointerCapture(pointer);}catch{}
 });
 listen(stage,"pointermove",e=>{if(e.pointerId!==pointer)return;dx=e.clientX-x;const dy=e.clientY-y;
   if(!axis&&Math.max(Math.abs(dx),Math.abs(dy))>7){
     if(Math.abs(dx)>Math.abs(dy)*1.07){axis="x";card.classList.add("dragging");}
     else if(Math.abs(dy)>Math.abs(dx)*1.15){reset();return;}
   }
   if(axis==="x"&&!frame)frame=requestAnimationFrame(draw);
 });
 listen(stage,"pointerup",e=>{if(pointer!==e.pointerId)return;dx=e.clientX-x;
   const velocity=Math.abs(dx)/Math.max(1,performance.now()-start),threshold=Math.min(65,Math.max(32,card.clientWidth*.14));
   const complete=axis==="x"&&(Math.abs(dx)>=threshold||Math.abs(dx)>26&&velocity>.38),right=dx>0;
   reset();if(!complete)return;if(right&&!canAccept()){onError(card.dataset.id==="bulk"?"Aguarde a entrega dos cinco modelos antes de atender.":"Compre um veículo compatível antes de atender.");return;}
   try{onAction(right?rightAction:leftAction,{id:card.dataset.id});}catch(err){onError(err.message);}
 });
 listen(stage,"pointercancel",e=>{if(e.pointerId===pointer)reset();});
 listen(stage,"lostpointercapture",e=>{if(e.pointerId===pointer)reset();});
 listen(card,"keydown",e=>{if(card.dataset.pending901||!["ArrowLeft","ArrowRight"].includes(e.key)||e.target!==card)return;e.preventDefault();if(e.key==="ArrowRight"&&!canAccept())return;try{onAction(e.key==="ArrowRight"?rightAction:leftAction,{id:card.dataset.id});}catch(err){onError(err.message);}});
}
