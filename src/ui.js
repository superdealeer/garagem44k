import {getBackground,chooseBackground} from "./studio.js";
import {imageFrame} from "./visual-assets.js";
/* Funções de apresentação: HTML do painel, cartões e modais.
   Dados inseridos pelo jogador são escapados antes de entrar no DOM. */
import { getItem, getDivision } from "./catalog.js";
export const esc = (t) =>
  String(t ?? "").replace(
    /[&<>"']/g,
    (s) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        s
      ],
  );
export const BRL = (n) =>
  Number(n || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
export const num = (n) => Number(n || 0).toLocaleString("pt-BR");
export const compact = (n) =>
  Math.abs(n) >= 1e12 ? "R$ "+(n/1e12).toLocaleString("pt-BR",{maximumFractionDigits:2})+" tri" : Math.abs(n) >= 1e9 ? "R$ "+(n/1e9).toLocaleString("pt-BR",{maximumFractionDigits:2})+" bi" :
  Math.abs(n) >= 1000000
    ? "R$ " +
      (n / 1000000).toLocaleString("pt-BR", { maximumFractionDigits: 2 }) +
      " mi"
    : Math.abs(n) >= 1000
      ? "R$ " +
        (n / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) +
        " mil"
      : BRL(n);
export const clock = ms => {
 const n=Math.max(0,Math.ceil(Number(ms||0)/1000)),pad=x=>String(x).padStart(2,"0");
 return Math.floor(n/86400)+"d "+pad(Math.floor(n/3600)%24)+"h "+pad(Math.floor(n/60)%60)+"m "+pad(n%60)+"s";
};
export const btn = (text, action, attrs = "", tone = "") =>
  '<button class="btn ' +
  tone +
  '" data-action="' +
  action +
  '" ' +
  attrs +
  ">" +
  text +
  "</button>";
export const img = (item, cls = "") => {
  const m=item?.media||{}, r=m.render, f=imageFrame(m);
  if(!item)return '<div class="no-image">Veículo indisponível</div>';
  const style='--photo-zoom:'+(f.zoom/100)+';--photo-x:'+f.x+'%;--photo-y:'+f.y+'%;--photo-fit:'+f.fit;
  if(m.layered&&m.compactImage&&getBackground(m.background))return sceneArt(item,m.background,cls);
  if(r) return '<span class="car-photo car-render '+cls+'" style="'+style+'" data-model-image="'+esc(item.id)+'" role="img" aria-label="'+esc(item.brand+" "+item.model+' • ilustração 3D')+'"><span style="--atlas: url('+esc(r.file)+');--cols:'+r.cols+';--rows:'+r.rows+';--x:'+((r.cols===1?0:(r.index%r.cols)/(r.cols-1))*100)+'%;--y:'+((r.rows===1?0:Math.floor(r.index/r.cols)/(r.rows-1))*100)+'%"></span></span>';
  if((m.local||m.image)&&!m.custom)return '<img class="car-photo '+cls+'" data-model-image="'+esc(item.id)+'" src="'+esc(m.local||m.image)+'" data-remote="'+esc(m.image||"")+'" alt="'+esc(item.brand+" "+item.model)+'" loading="lazy" decoding="async">';
  if(m.local || m.image) return '<span class="vehicle-photo-frame '+(m.custom?'custom-vehicle-frame ':'')+cls+'" style="'+style+'"><img class="car-photo '+(m.custom?'custom-model-photo ':'')+'" data-model-image="'+esc(item.id)+'" src="'+esc(m.local||m.image)+'" data-remote="'+esc(m.image||"")+'" alt="'+esc(item.brand+" "+item.model)+'" loading="lazy" decoding="async"></span>';
  return '<div class="no-image '+cls+'"><span>◈</span><small>'+esc(item.brand+" · "+item.model)+'</small><a target="_blank" rel="noopener" href="'+esc(m.wiki||"#")+'">Consultar referência ↗</a></div>';
};
/* Render composto em tempo real, sem rasterizar nem duplicar os fundos.
   Sem miniatura recortada, mantém a arte original, sem fingir transparência. */
export function sceneArt(item,background="",cls=""){
 if(!item)return img(item,cls);
 const bg=getBackground(background),m=item.media||{},f=imageFrame(m);
 if(!bg)return compactImg(item,cls);
 if(!m.compactImage)return '<span class="studio-scene studio-scene-original '+cls+'"><img class="studio-background" src="'+bg.file+'" alt="" loading="lazy"><span class="studio-scene-subject">'+compactImg(item)+'</span></span>';
 return '<span class="studio-scene '+cls+'"><img class="studio-background" src="'+bg.file+'" alt="" loading="lazy"><span class="studio-scene-subject" style="--photo-zoom:'+(f.zoom/100)+';--photo-x:'+f.x+'%;--photo-y:'+f.y+'%"><img class="car-photo studio-subject" data-model-image="'+esc(item.id)+'" src="'+esc(m.compactImage)+'" alt="'+esc(item.brand+" "+item.model)+'" loading="lazy" decoding="async"></span></span>';
}
// Sem render transparente fornecido pela administração, a arte inteira é reutilizada.
export function compactImg(item,cls=""){
 if(!item)return img(item,cls);
 const m=item.media||{};
 if(m.compactImage)return '<span class="compact-car explicit-cutout '+cls+'"><img class="car-photo" data-model-image="'+esc(item.id)+'" src="'+esc(m.compactImage)+'" alt="'+esc(item.brand+" "+item.model)+'" loading="lazy" decoding="async"></span>';
 return '<span class="compact-car automatic-cutout '+cls+'">'+img({...item,media:{...m,layered:false}})+'</span>';
}
export const imageCredit = (item) => item.media?.custom ? '<span class="credit">Imagem fornecida pela administração · ilustração do jogo</span>' : item.media?.render
  ? '<span class="credit">Render conceitual 3D gerado para Garagem 44K · não é foto oficial</span>'
  : item.media?.file
    ? '<a class="credit" href="'+esc(item.media.file)+'" target="_blank" rel="noopener noreferrer">Foto: '+esc(item.media.author||"Wikimedia Commons")+' · '+esc(item.media.license||"ver licença")+' ↗</a>'
    : '<span class="credit">Imagem de referência indisponível</span>';
export const tag = (text, type = "") =>
  '<span class="tag ' + type + '">' + esc(text) + "</span>";
export const stat = (label, value, sub = "", theme = "") =>
  '<div class="stat ' +
  theme +
  '"><div class="muted label">' +
  label +
  "</div><strong>" +
  value +
  "</strong><small>" +
  sub +
  "</small></div>";
export const head = (title, subtitle = "", right = "") =>
  '<div class="page-heading"><div><h1>' +
  title +
  "</h1>" +
  (subtitle ? "<p>" + subtitle + "</p>" : "") +
  "</div>" +
  right +
  "</div>";
export const empty = (headline, desc, action = "") =>
  '<div class="empty"><span>◇</span><h3>' +
  headline +
  "</h3><p>" +
  desc +
  "</p>" +
  action +
  "</div>";
export const progress = (v, total) =>
  '<div class="progress"><i style="width:' +
  Math.max(0, Math.min(100, (v / Math.max(1, total)) * 100)) +
  '%"></i></div>';
export const carCard = (car, description, action, extra = "") =>
  '<article class="car-card"><button class="photo-btn" data-action="detail" data-id="' +
  car.id +
  '">' +
  img(car) +
  '<span class="photo-label">' +
  esc(car.category) +
  '</span><span class="photo-icon">↗</span></button><div class="car-body"><div class="eyebrow">' +
  esc(car.brand) +
  " <span>·</span> " +
  (car.year || "Coleção") +
  "</div><h3>" +
  esc(car.model) +
  '</h3><div class="car-spec">' +
  (car.power
    ? "<span>" + car.power + " cv</span><span>" + esc(car.fuel) + "</span>"
    : "<span>" + esc(car.category) + "</span>") +
  "</div>" +
  description +
  '<div class="car-price"><strong>' +
  (car.listingUnverified?"Valor sob investigação":compact(car.price)) +
  "</strong>" +
  extra +
  "</div>" +
  action +
  "</div></article>";
export const rankBadge = (s) => tag(getDivision(s).name, "rank");
export const initials = (n) =>
  esc(
    n
      .split(" ")
      .slice(0, 2)
      .map((x) => x[0])
      .join("")
      .toUpperCase(),
  );
export const avatar = (n) => {let h=0;for(const c of String(n))h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;return '<span class="avatar npc-portrait" data-portrait="'+h%6+'" title="'+esc(n)+'">'+initials(n)+'</span>';};
export const itemLine = (u) => {
  const c = getItem(u.modelId);
  return (
    '<div class="item-line">' +
    img(c) +
    "<div><strong>" +
    esc(c.brand + " " + c.model) +
    "</strong><small>" +
    u.condition +
    "% de condição</small></div><b>" +
    compact(c.price) +
    "</b></div>"
  );
};
