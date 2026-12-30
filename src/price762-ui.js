import {BRL} from "./ui.js";
export function priceDelta762(car,price){
 const base=Number(car?.editableBasePrice??car?.basePrice??car?.price),delta=Math.round(Number(price)-base);
 if(!Number.isFinite(base)||base<=0||!Number.isFinite(delta))return "";
 return '<small class="price-delta762 '+(delta>0?'negative':delta<0?'positive':'muted')+'">'+(delta>0?'↑ ':delta<0?'↓ ':'= ')+BRL(Math.abs(delta))+' '+(delta>0?'acima da base':delta<0?'abaixo da base':'de diferença')+'</small>';
}
