import {gameNow} from "../server-clock806.js";
import {bulkPlan808,bulkTitle808} from "../bulk-plan808.js";
import {btn,esc,BRL} from "../ui.js";
export function bulkButton808(s,kind,phase=null,now=gameNow(),only="",label=""){
 if(!s.ownerUid||!s.tutorialComplete)return "";
 const rows=bulkPlan808(s,kind,phase,now,only);
 if(!rows.length)return "";
 const count=rows.reduce((n,r)=>n+r.quantity,0),cost=rows.reduce((n,r)=>n+r.cost,0);
 const args={kind,phase,items:rows.map(({id,quantity,cost})=>({id,quantity,cost}))};
 return btn((label||bulkTitle808(kind,phase))+" · "+count+" · "+(cost?BRL(cost)+(s.cash<cost?" (até o saldo)":""):"sem custo"),"bulk808",'data-bulk808="'+esc(JSON.stringify(args))+'" title="'+esc(s.cash<cost?"Executa os itens que couberem no caixa, respeitando limites.":"Executa os itens elegíveis em um único lote.")+'"',"outline");
}
export const bulkBar808=buttons=>{const html=buttons.filter(Boolean).join("");return html?'<div class="bulk-actions808">'+html+'</div>':"";};
