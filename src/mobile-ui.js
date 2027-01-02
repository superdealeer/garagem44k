import {gameNow} from "./server-clock806.js";
// Preserva consultas em edição quando snapshots do Firestore atualizam a tela.
export function captureDisclosures(root){
 const saved=new Map();
 for(const el of root.querySelectorAll("[data-quick-disclosure][open]")){
  const form=el.querySelector(".filter-form");
  saved.set(el.dataset.quickDisclosure,form?Object.fromEntries(new FormData(form)):null);
 }
 return saved;
}
export function restoreDisclosures(root,saved){
 for(const el of root.querySelectorAll("[data-quick-disclosure]")){
  if(!saved.has(el.dataset.quickDisclosure))continue;
  el.open=true;const draft=saved.get(el.dataset.quickDisclosure);
  if(draft)for(const field of el.querySelectorAll("[data-filter-key]"))if(field.name in draft)field.value=draft[field.name];
 }
}
// Atlases WebP têm várias imagens juntas. Adia a pintura dos cartões distantes;
// imagens comuns já usam loading=lazy. Na ausência de IO, todas aparecem normalmente.
let observer;const observed=new Set();
export function observeCardArt(...roots){
 if(typeof IntersectionObserver==="undefined")return;
 for(const el of observed)if(!el.isConnected){observer?.unobserve(el);observed.delete(el);}
 observer??=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add("art-visible");observer.unobserve(entry.target);observed.delete(entry.target);}
 },{rootMargin:"360px 0px",threshold:0});
 for(const root of roots.filter(Boolean)){
  root.classList.add("lazy-card-art");
  for(const el of root.querySelectorAll(".vehicle-flip-card:not(.art-visible)"))if(!observed.has(el)){observed.add(el);observer.observe(el);}
 }
}

const revealedTabs771=new WeakMap();
const activeTabKey771=active=>active?JSON.stringify([active.dataset.page,active.dataset.tab,active.dataset.action,active.dataset.tab||active.textContent]):null;
const TAB_STRIPS771=".tabs,.hud-navigation770 nav,.stock-tabs770,.view-mode770";
export function activeTabsSnapshot771(root){
 return [...root.querySelectorAll(TAB_STRIPS771)].map(strip=>activeTabKey771(strip.querySelector(".btn.active,.hud-tab770.active")));
}
export function revealActiveTabs(root,previous=null){
 for(const [index,strip] of [...root.querySelectorAll(TAB_STRIPS771)].entries()){
  const active=strip.querySelector(".btn.active,.hud-tab770.active");if(!active)continue;
  const key=activeTabKey771(active);
  if(revealedTabs771.get(strip)===key||previous?.[index]===key&&strip.matches(".hud-navigation770 nav,.stock-tabs770,.view-mode770")){revealedTabs771.set(strip,key);continue;}revealedTabs771.set(strip,key);
  if(strip.scrollWidth<=strip.clientWidth)continue;
  const a=active.getBoundingClientRect(),b=strip.getBoundingClientRect();
  if(a.left<b.left)strip.scrollLeft-=b.left-a.left+5;else if(a.right>b.right)strip.scrollLeft+=a.right-b.right+5;
 }
}

const MENU_SCROLL771=".hud-navigation770 nav,.stock-tabs770,.view-mode770";
export function installMenuScrolling771(doc=document){
 let drag=null, suppress=null;
 const stripFor=target=>target?.closest?.(MENU_SCROLL771);
 doc.addEventListener("pointerdown",e=>{
  suppress=null;
  const strip=stripFor(e.target);
  if(e.pointerType!=="mouse"||e.button!==0||!strip||strip.scrollWidth<=strip.clientWidth+1)return;
  drag={strip,id:e.pointerId,x:e.clientX,left:strip.scrollLeft,moved:false};
 },true);
 doc.addEventListener("pointermove",e=>{
  if(!drag||e.pointerId!==drag.id)return;
  if(!(e.buttons&1)){finish(e);return;}
  const dx=e.clientX-drag.x;
  if(!drag.moved&&Math.abs(dx)<6)return;
  drag.moved=true;drag.strip.classList.add("menu-dragging771");
  drag.strip.scrollLeft=drag.left-dx;e.preventDefault();
 },{capture:true,passive:false});
 function finish(e){
  if(!drag||e&&e.pointerId!==drag.id)return;
  if(drag.moved)suppress={strip:drag.strip,until:gameNow()+400};
  drag.strip.classList.remove("menu-dragging771");drag=null;
 }
 doc.addEventListener("pointerup",finish,true);doc.addEventListener("pointercancel",finish,true);
 doc.defaultView?.addEventListener("blur",()=>finish());
 doc.addEventListener("click",e=>{
  if(suppress&&gameNow()<suppress.until&&suppress.strip.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();suppress=null;}
 },true);
 doc.addEventListener("wheel",e=>{
  const strip=stripFor(e.target);if(!strip||e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;
  const max=strip.scrollWidth-strip.clientWidth;
  if(max<=1||e.deltaY>0&&strip.scrollLeft>=max-1||e.deltaY<0&&strip.scrollLeft<=0)return;
  strip.scrollLeft+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?strip.clientWidth:1);e.preventDefault();
 },{passive:false});
}
