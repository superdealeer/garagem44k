// Global issuance: 100 indivisible percentage points per company. Never import
// simulated legacy shares into this ledger. Company documents are authoritative.
export const COMPANIES762=Object.freeze({log:{name:"44K Log",base:250000},bank:{name:"Banco Central",base:400000},salvage:{name:"Ferro-velho",base:150000},auction:{name:"Casa de Leilões",base:350000},workshop:{name:"Oficina e Estética",base:180000},detran:{name:"Detran",base:230000},garage:{name:"Garagem 44K",base:250000000}});
export const companyIds762=Object.keys(COMPANIES762);
export const newCompany762=id=>({id,available:100,owners:{},revenue:0,operations:0,minimum:250000000});
export const position762=(company,uid)=>company?.owners?.[uid]||{qty:0,index:0,lastRevenue:0};
export const dividendIndex762=c=>Math.floor(c.revenue/500);
export function sharePrice762(c,s){return c.id==="garage"?Math.floor((s.revenue||0)*8/10):COMPANIES762[c.id].base+(100-c.available)*1000+Math.floor(c.revenue/100000);}
export function exchangeQuote762(c,uid,s){const p=position762(c,uid);return {available:c.available,qty:p.qty,price:sharePrice762(c,s),dividend:c.id==="garage"?0:Math.max(0,(dividendIndex762(c)-p.index)*p.qty),minimum:c.minimum,lastRevenue:p.lastRevenue,revenue:c.revenue,operations:c.operations};}
export function tradeCompany762(c,uid,s,args){
 if(!c||!COMPANIES762[c.id]||!uid)throw Error("Empresa indisponível.");
 const p=position762(c,uid),q=exchangeQuote762(c,uid,s),revenue=s.revenue||0;
 if(args.op==="claim"){
  if(!q.dividend)throw Error("Não há dividendos disponíveis.");
  s.cash+=q.dividend;c.owners[uid]={...p,index:dividendIndex762(c)};return {cash:q.dividend,qty:p.qty};
 }
 const n=Number(args.quantity);
 if(args.op!=="buy"||!Number.isSafeInteger(n)||n<1||n>c.available)throw Error("Participação indisponível.");
 if(c.id==="garage"&&(n!==1||q.price<c.minimum||p.lastRevenue&&revenue*10<p.lastRevenue*11))throw Error("Exigências de faturamento ou preço mínimo não atingidas.");
 const cost=q.price*n;if(!Number.isSafeInteger(cost)||s.cash<cost)throw Error("Caixa insuficiente.");
 // Pay accrued dividends before changing the quantity; no retroactive returns.
 s.cash+=q.dividend-cost;c.available-=n;c.owners[uid]={qty:p.qty+n,index:dividendIndex762(c),lastRevenue:c.id==="garage"?revenue:0};
 if(c.id==="garage")c.minimum=Math.floor((c.minimum*13+9)/10);
 return {cost,dividend:q.dividend,qty:p.qty+n};
}
export function noteService762(s,id,amount){if(!COMPANIES762[id]||id==="garage"||!Number.isSafeInteger(amount)||amount<=0)return;const a=s.serviceTotals762??={};a[id]=Math.min(1e12,(a[id]||0)+amount);}
export const ownership762=(s,id)=>Math.max(0,Math.min(100,Number(s.market762View?.[id]?.qty)||0));
export const discount762=(s,id)=>{const n=ownership762(s,id);if(id==="detran")return n===100?.8:n>=75?.75:n>=25?.5:0;return n===100?.5:Math.floor(n/10)*.025;};
export const garageDiscount762=(s,car)=>{const n=ownership762(s,"garage");return ["VIP","CarPass","Fragmentos"].includes(car.category)?(n>=50?.025:0):Math.floor(Math.min(n,50)/5)*.025;};
