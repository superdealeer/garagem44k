// Count only completed in-game operations, never grants or previews.
export const OPERATION_METRICS763={dealerFinanceCount763:"Compras financiadas pela concessionária",dealerFinanceVolume763:"Valor financiado pela concessionária",detranRescue763:"Veículos resgatados do Detran",sharesBought763:"Ações adquiridas na Bolsa",dividends763:"Dividendos recebidos",customerFinanceVolume764:"Volume de crédito aprovado a clientes",workshopServices764:"Serviços de Oficina e Estética concluídos",workshopPaint764:"Pinturas concluídas",workshopTuning764:"Stages concluídos",customerPaint764:"Trocas de cor para clientes concluídas",customerDelivery764:"Entregas preparadas a clientes",detranProcess764:"Procedimentos do Detran concluídos"};
export function countOperation763(s,key,amount=1){
 if(!Object.hasOwn(OPERATION_METRICS763,key)||!Number.isSafeInteger(amount)||amount<=0)return;
 const counters=s.eventCounters763??={};counters[key]=Math.min(Number.MAX_SAFE_INTEGER,(counters[key]||0)+amount);
}
