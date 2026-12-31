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

export function revealActiveTabs(root){
 for(const strip of root.querySelectorAll(".tabs,.hud-navigation770 nav")){
  const active=strip.querySelector(".btn.active,.hud-tab770.active");if(!active||strip.scrollWidth<=strip.clientWidth)continue;
  const a=active.getBoundingClientRect(),b=strip.getBoundingClientRect();
  if(a.left<b.left)strip.scrollLeft-=b.left-a.left+5;else if(a.right>b.right)strip.scrollLeft+=a.right-b.right+5;
 }
}
