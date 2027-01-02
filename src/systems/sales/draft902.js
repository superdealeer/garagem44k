// A desk is a transient view, not a custody reservation or financial action.
// No player state is changed until the atomic commercial command is executed.
import {proposalDeal902,acceptProposal,selectNegotiationUnit,previewListing903,contactListing} from "../../engine.js";
import {selectUnit,selectedStock} from "../../negotiation.js";
import {lotUnits900} from "./motor900.js";
export const localSale902=c=>!!(c?.sales900&&c.type==="sell"&&!c.rivalId);
export const sourceDeal902=(s,id)=>s.chat?.find(c=>c.id===id&&c.status==="open")||s.proposals?.find(p=>p.id===id)||null;
export function previewDeal902(s,id,unitId){
 const source=sourceDeal902(s,id);
 if(!localSale902(source))throw Error("Proposta indisponível.");
 const kind=source.status==="open"?"chat":"proposal";
 const deal=kind==="chat"?structuredClone(source):proposalDeal902(s,source);
 if(deal.lot900?.length){
  const units=lotUnits900(s,deal);if(units.some(u=>!u))throw Error("Reúna todos os exemplares solicitados.");
  // An opened lot may already reserve particular exemplars. Never silently swap them.
  if(kind==="chat"&&deal.lotUnitIds900?.some((id,i)=>id!==units[i]?.id))throw Error("O estoque do lote mudou. Reabra a proposta.");
 }else{
  if(unitId&&unitId!==deal.unitId)selectUnit(s,deal,unitId);
  if(!selectedStock(s,deal))throw Error("Exemplar indisponível. Escolha outro veículo.");
 }
 return {kind,deal};
}
export function draftArgs902(draft){
 const c=draft.deal;
 return {prepare902:true,source902:draft.kind,...(draft.kind==="listing"?{rival902:c.rivalId,model902:c.modelId}:{}),unit902:c.unitId,offer902:c.offer,attempts902:c.attempts||0,...(c.lot900?.length?{lotUnits902:[...c.lotUnitIds900]}:{})};
}
// Revalidate the draft against fresh Firestore state BEFORE applying any changes.
// This runs in the same transaction as the chosen sale/counteroffer.
export function commitDraft902(s,id,args){
 if(args.source902==="listing"){
  const p=previewListing903(s,args.rival902,args.model902);
  if(p.id!==id||Number(args.offer902)!==p.offer||Number(args.attempts902)!==(p.attempts||0))throw Error("O anúncio mudou. Revise a proposta.");
  return contactListing(s,args.rival902,args.model902);
 }
 const preview=previewDeal902(s,id,args.unit902);
 const expected=draftArgs902(preview);
 if(args.source902!==expected.source902||args.unit902!==expected.unit902||Number(args.offer902)!==expected.offer902||Number(args.attempts902)!==expected.attempts902||JSON.stringify(args.lotUnits902||[])!==JSON.stringify(expected.lotUnits902||[]))
  throw Error("A proposta ou o estoque mudou. Revise as condições antes de confirmar.");
 const c=preview.kind==="proposal"?acceptProposal(s,id):s.chat.find(x=>x.id===id&&x.status==="open");
 if(!c.lot900?.length&&c.unitId!==args.unit902)selectNegotiationUnit(s,id,args.unit902);
 return c;
}
