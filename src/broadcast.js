import {gameNow} from "./server-clock806.js";
/* Rede virtual: respostas contextuais e identificadas, sem fingir que são
   contas humanas. Não movimenta dinheiro nem gera negócios automaticamente. */
import {cars,leagueNames} from "./catalog.js";
import {auctionNPCAllowed} from "./season.js";
const norm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
export function virtualReply(message,state,now=gameNow()){
 const text=norm(message), buy=/\b(compro|comprar|procuro|busco|quero|preciso|adquirir)\b/.test(text),sell=/\b(vendo|vender|ofereco|oferta|anuncio|disponivel)\b/.test(text);
 if(buy===sell)return null;
 const matches=cars.filter(c=>auctionNPCAllowed(c,now)&&norm(c.model).length>=3&&text.includes(norm(c.model))).sort((a,b)=>b.model.length-a.model.length);
 const c=matches[0]||cars.find(c=>auctionNPCAllowed(c,now)&&text.includes(norm(c.brand)));
 if(!c)return null;
 const rivals=(state.rivals||[]).filter(r=>r.league===state.league||r.league==null);
 const pool=rivals.length?rivals:leagueNames;
 const r=buy?pool.find(r=>r.garage?.some(u=>u.modelId===c.id)):pool.find(r=>r.cash>=c.price*.8);
 if(!r)return null;
 const model=c.brand+" "+c.model;
 return {name:r.name,rivalId:r.id,intent:buy?"sell":"buy",text:buy?"Tenho "+model+" no estoque. Consulte os anúncios no Marketplace.":"Posso avaliar seu "+model+". Qual é a condição e o preço?",virtual:true,at:now+1,modelId:c.id};
}
