import {gameNow} from "../../server-clock806.js";
/* Sorteio independente de 8 h. Somente créditos virtuais, adesão gratuita,
 * sem compra obrigatória, resgate em dinheiro ou troca por dinheiro real. */
const randomInt=max=>Math.floor(Math.random()*max); // sorteio de créditos virtuais; não é criptográfico nem auditável.
export const DRAW_MS=8*3600000;
export function lotteryWindow(now=gameNow()){return Math.floor((now-3*3600000)/DRAW_MS);}
export function chooseLottery(players,pot,random=randomInt){
 if(!players.length||pot<1)return null;
 const pick=players[random(players.length)], percentage=5+random(21);
 return {uid:pick.uid,percentage,prize:Math.min(pot,Math.floor(pot*percentage/100))};
}

// Uma janela diária contém três sorteios. O fundo não atravessa o corte de 24h.
export const lotteryDay74=slot=>Number.isInteger(slot)?Math.floor(slot/3):-1;
export const dailyPot74=(world,now=gameNow())=>lotteryDay74(world.lastDraw)===lotteryDay74(lotteryWindow(now))?Math.max(0,world.lotteryPot||0):0;
