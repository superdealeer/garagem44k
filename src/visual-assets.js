import {modernAsset766} from "./presentation/asset-aliases.js";
import {sceneId} from "./studio.js";
/* Schema compartilhado entre painel, catálogo e persistência.
   Nenhuma imagem é executada como HTML, SVG ou script. */
export const defaultFrame=Object.freeze({zoom:100,x:50,y:50,fit:"cover"});
const range=(v,min,max,fallback)=>{const n=Number(v);return Number.isFinite(n)&&v!==""&&v!=null?Math.round(Math.min(max,Math.max(min,n))):fallback;};
export function normalizeFrame(a={}){
 return {zoom:range(a.zoom,70,220,100),x:range(a.x,0,100,50),y:range(a.y,0,100,50),fit:a.fit==="contain"?"contain":"cover"};
}
export function imageReference(value,max=60000){
 const v=modernAsset766(String(value||"").trim());
 if(/^assets\/[a-zA-Z0-9_-]+\.(webp|png|jpe?g)$/.test(v))return v;
 if(/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(v)&&v.length<=max)return v;
 if(v.length<=2000){try{const u=new URL(v);if(u.protocol==="https:"&&!u.username&&!u.password)return u.href;}catch{}}
 throw Error("Selecione uma imagem WebP otimizada ou uma URL HTTPS válida.");
}
// Overrides parciais: mudar o recorte ou a miniatura não substitui a imagem principal.
export function visualPatch(a){
 const patch={};
 if(a.image)patch.image=imageReference(a.image);
 if(a.compactImage)patch.compactImage=imageReference(a.compactImage,28000);
 if(a.clearCompact===true||a.clearCompact==="on")patch.compactImage=null;
 if(a.resetImage===true||a.resetImage==="on")patch.image=null;
 if(Object.hasOwn(a,"background"))patch.background=sceneId(a.background);
 if(Object.hasOwn(a,"layered"))patch.layered=a.layered==="on"||a.layered===true;
 if(patch.layered&&!patch.background)throw Error("Escolha um cenário para o card principal.");
 if(patch.layered&&!a.compactImage&&!a.existingCompact)throw Error("Selecione um render recortado para compor o cenário.");
 patch.frame=normalizeFrame(a);
 return patch;
}
export function materializeMedia(base={},patch={}){
 const media={...base};
 if(patch.image){delete media.render;delete media.local;media.image=modernAsset766(patch.image);media.custom=true;media.illustrative=true;}
 if(Object.hasOwn(patch,"compactImage")){if(patch.compactImage)media.compactImage=modernAsset766(patch.compactImage);else delete media.compactImage;}
 if(Object.hasOwn(patch,"background"))media.background=patch.background;
 if(Object.hasOwn(patch,"layered"))media.layered=patch.layered;
 if(patch.frame)media.frame=normalizeFrame(patch.frame);
 if(patch.paintImages)media.paintImages={...(base.paintImages||{}),...patch.paintImages};
 return media;
}
// Um arquivo legado exportado no 3.5 já tinha barras laterais embutidas.
// A nova apresentação quadrada recorta essas barras sem alterar o arquivo.
export function imageFrame(media={}){
 return normalizeFrame(media.frame||defaultFrame);
}
export const visualKey=c=>c?.media?.render?c.media.render.file+":"+c.media.render.index:c?.media?.image||c?.media?.local||c?.id;
