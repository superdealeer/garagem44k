/* Sorteio independente de 12 h. Somente créditos virtuais, adesão gratuita,
 * sem compra obrigatória, resgate em dinheiro ou troca por dinheiro real. */
const randomInt=max=>Math.floor(Math.random()*max); // sorteio de créditos virtuais; não é criptográfico nem auditável.
export const DRAW_MS=12*3600000;
export function lotteryWindow(now=Date.now()){return Math.floor(now/DRAW_MS);}
export function chooseLottery(players,pot,random=randomInt){
 if(!players.length||pot<1)return null;
 const pick=players[random(players.length)], percentage=5+random(21);
 return {uid:pick.uid,percentage,prize:Math.min(pot,Math.floor(pot*percentage/100))};
}
