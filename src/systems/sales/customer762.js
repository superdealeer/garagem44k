// Histórico individual coerente: o carro anterior limita a próxima faixa de compra.
// Nunca inventar um carro de troca quando não há modelo compatível com o orçamento.
import {getItem} from "../../catalog.js";
export const refPrice762=c=>Number(c?.editableBasePrice??c?.basePrice??c?.price)||0;
export function tradeCompatible762(target,trade){
 const a=refPrice762(target),b=refPrice762(trade);
 return a>0&&b>=a*.22&&b<=a*.72&&target.id!==trade.id;
}
export function customerCompatible762(record,c){
 const previous=getItem(record?.model);
 if(!previous||!c)return false;
 const a=refPrice762(previous),b=refPrice762(c);
 return a>0&&b>=a*.7&&b<=a*1.65&&c.year>=previous.year-3;
}
