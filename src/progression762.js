// Progressão de departamentos. O domínio e a interface consultam a mesma tabela.
export const STAGE_LEVELS762=Object.freeze([0,15,45,75]);
export const PAINT_LEVEL762=10;
export const stageLevel762=stage=>STAGE_LEVELS762[Number(stage)]??Infinity;
export const salvageLimit762=level=>Math.max(1,Math.min(10,1+Math.floor((level-1)/8)));
export const salvageTimeFactor762=level=>Math.max(.65,1-Math.max(0,level-73)*.0125);
export const truckSeats762=purchases=>Math.min(5,2+([100,400,1000].filter(n=>purchases>=n).length));
export const truckQueue762=purchases=>truckSeats762(purchases)*3;
export function customerFinanceLimit762(level){
 if(level<15)return {maxPercent:0,installments:0};
 if(level<30)return {maxPercent:50,installments:3};
 if(level<50)return {maxPercent:60,installments:6};
 if(level<70)return {maxPercent:70,installments:9};
 if(level<100)return {maxPercent:80,installments:12};
 return {maxPercent:90,installments:14};
}
export const BRANCH_LEVELS762=Object.freeze([15,30,50,75,100]);
export const BRANCH_INTERVAL762=7*86400000;
// Contratação inicial em etapas, sem demitir contratados legados.
export const STAFF_FIRST762=Object.freeze({seller:15,painter:18,financeSeller750:21,buyer74:24,detailer:27,mechanic:30,analyst:33,advisor:36,legal:39,seniorSeller:42,manager:45,director:48});
