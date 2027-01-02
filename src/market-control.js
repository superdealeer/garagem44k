import {collectionsFor} from "./vehicle-taxonomy804.js";
// Overrides loaded from the existing staff-controlled catalog document.
let control={groups:{},news:null};
export const setMarketControl=v=>{control=v&&typeof v==="object"?v:{groups:{},news:null};};
export const marketControl=()=>control;
export const controlGroups=c=>[c.category,c.marketClass,c.legacySegment,c.legacyCollection,c.segment,...collectionsFor(c),c.fuel==="Elétrico"?"Elétricos":null].filter(Boolean);
export const blockedCategory=c=>controlGroups(c).some(k=>control.groups?.[k]?.blocked);
export const categoryEffect=groups=>groups.reduce((n,k)=>n+(Number(control.groups?.[k]?.delta)||0),0);
