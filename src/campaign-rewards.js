/* Prêmios virtuais definidos por staff. Validação independente de HTML,
   compatível com eventos legados que já continham cash/pistons/fragments/carId. */
const fields=[["cash","Dinheiro virtual",1e12],["pistons","Pistões",1000000],["fragments","Fragmentos",1000000],["xp","XP adicional",1000000],["ipvaTokens","IPVAs",100000],["superTokens","Super Vendas",100000],["megaphones","Megafones",100000],["tuningParts","Peças de tuning",100000]];
export const REWARD_FIELDS=fields;
function number(v,max,label){
 const n=Number(v||0);if(!Number.isSafeInteger(n)||n<0||n>max)throw Error(label+" inválido.");return n;
}
export function normalizeCampaignReward(a,lookup){
 const r=Object.fromEntries(fields.map(([k,l,max])=>[k,number(a[k],max,l)]));
 for(const [idKey,nKey,kind] of [["carId","carQuantity","car"],["collectibleId","collectibleQuantity","collectible"]]){
  const id=String(a[idKey]||"").trim();if(id&&!lookup(id,kind))throw Error("Modelo de prêmio inválido.");
  r[idKey]=id||null;r[nKey]=id?number(a[nKey]??1,50,"Quantidade"):0;if(id&&!r[nKey])throw Error("Quantidade mínima: 1.");
 }
 const fid=String(a.fragmentModelId||"");if(fid&&!lookup(fid,"fragment"))throw Error("Modelo de fragmento inválido.");r.fragmentModelId=fid||null;
 return r;
}
export const hasCampaignReward=r=>!!r&&(fields.some(([k])=>Number(r[k])>0)||!!r.carId||!!r.collectibleId);
export function campaignRewardParts(r,lookup,format=n=>String(n)){
 if(!r)return [];
 return [...fields.filter(([k])=>r[k]>0).map(([k,l])=>format(r[k])+" "+l.toLowerCase()+(k==="fragments"&&r.fragmentModelId&&lookup(r.fragmentModelId)?" · "+lookup(r.fragmentModelId).model:"")),...[[r.carId,r.carQuantity],[r.collectibleId,r.collectibleQuantity]].filter(([id])=>id&&lookup(id)).map(([id,n])=>(n||1)+"× "+lookup(id).model)];
}
