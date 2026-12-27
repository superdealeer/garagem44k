// Pure rules shared by the interface and the game engine. Values are fictional.
export function vehicleValue(car,condition=100,tuning=0){
 if(!car)return 0;
 const quality=Math.max(0,Math.min(100,Number(condition)||0));
 const base=car.editableBasePrice??car.basePrice??car.price??0;
 const stage=Array.isArray(tuning)?Math.min(6,new Set(tuning).size):Math.min(3,Math.max(0,Math.floor(Number(tuning)||0)));
 return Math.round((quality>90?car.price??base:base)*quality/100*[1,1.03,1.05,1.10,1.13,1.16,1.20][stage]);
}
export function financeBonus(probability,down,installments){
 if(probability<=0)return 0;
 const entry=Math.max(1,Math.min(99,Number(down)||30)),months=Math.max(1,Math.min(14,Number(installments)||6));
 return Math.round(30*((100-entry)/99)*Math.min(1,months/6)*Math.min(1,probability/30));
}
export const RELEASE_LOG=[
 ["Interface","Navegação consolidada, barra de recursos compacta, colecionáveis e correio no perfil, e entregas junto aos veículos."],
 ["Negociação","Financiamento considera entrada e parcelas (até cinco por ciclo de oito horas); propostas inviáveis não ganham chance artificial. Garantia estendida tem retorno, conserto e carro de empréstimo."],
 ["Economia","Patrimônio e cotações de veículos consideram a condição; lançamentos mantêm o preço programado e raridades não desvalorizam abaixo da base."],
 ["44K News","Notícias rotativas com efeito após um minuto, incluindo acontecimentos naturais simulados."],
 ["Missões","500 páginas e 2.500 etapas por trilha, objetivos de atividade após as 385 etapas originais, painel de coleta com recompensas agrupadas e avisos mais claros."],
 ["Estoque e equipe","Exemplares protegidos contra venda automática, regras de marca e modelo, vagas e IPVA de coleção separados."],
 ["Leilão","Lance mínimo em um toque nos lotes NPC; limites por canal de negociação."],
 ["Perfil","50 desafios de conquista com troféus, coleção e correio reunidos."],
 ["Correio","Leitura em massa, resgate parcial conforme capacidade e reserva de prêmios exclusivos."],
 ["Gestão","Campanha de marketing personalizada com limite de crédito e pagamentos separados de marketing, salários e IPVA."],
 ["Marketplace","Classificados de jogadores e NPCs acessíveis na mesma página, condição anunciada, descrições, laudos e restrições de revenda por irregularidade."],
 ["Catálogo","Filtros de carros e motos, cilindrada quando disponível, e melhorias na apresentação."],
 ["Ranking","Rodadas gerais de três dias e cortes de três posições; filtros de ranking por atividade."]
];
export const RANK_METRICS=[
 ["general","Geral"],["sales","Vendas"],["profit","Lucro obtido"],["auction","Leilão"],["marketplace","Marketplace"],["salvage","Ferro-velho"],["collectibles","Colecionáveis"],["collectionCount","Coleção de veículos"],["exhibitionCount","Exposições"],["events","Eventos"],["revenue","Faturamento"]
];
export function achievementMetrics(s){
 const ch=s.lifetimeChannels||{};
 return {sales:s.sales||0,profit:Math.max(0,s.profit||0),revenue:s.revenue||0,purchases:s.purchases||0,auction:(ch["auction:sale"]||0)+(ch["auction:purchase"]||0),marketplace:(ch["marketplace:sale"]||0)+(ch["marketplace:purchase"]||0),salvage:s.salvageCompleted||0,finance:s.financedSales||0,collectibles:s.collection?.length||0,collectionCount:s.inventory?.filter(u=>u.displayed).length||0,exhibitionCount:s.empire?.exhibitions?.length||0,events:s.eventClaims?.length||0,brands:Object.keys(s.empire?.soldBrands||{}).length,bestMargin:s.bestSaleMargin||0};
}
const OBJECTIVES=[
 ["sales","Vendas",2],["purchases","Compras",1],["auction","Negócios em leilão",1],["marketplace","Negócios no Marketplace",1],["salvage","Restaurações concluídas",1],["finance","Vendas financiadas",1],["profit","Lucro acumulado",10000],["events","Eventos concluídos",1],["collectionCount","Veículos expostos",1],["revenue","Faturamento",50000],["brands","Marcas negociadas",1],["bestMargin","Melhor margem de venda (%)",10]
];
export function missionObjective(level,s){
 if(level<=385)return null;
 const index=level-386,round=1+Math.floor(index/OBJECTIVES.length),[key,label,step]=OBJECTIVES[index%OBJECTIVES.length];
 const goal=key==="brands"?Math.min(25,round):key==="bestMargin"?Math.min(1500,round*step):round*step;
 return {key,label,goal,progress:achievementMetrics(s)[key]||0};
}
export function missionEligible(level,s){
 const o=missionObjective(level,s);return (s.xp||0)>=level*100&&(!o||o.progress>=o.goal);
}
export function careerAchievements(s){
 const metrics=achievementMetrics(s);
 return Array.from({length:50},(_,i)=>{
  const [key,label,step]=OBJECTIVES[i%OBJECTIVES.length],tier=1+Math.floor(i/OBJECTIVES.length),goal=step*tier*2,progress=metrics[key]||0;
  return {name:label+" · "+tier,description:label+": "+goal.toLocaleString("pt-BR"),progress,goal,unlocked:progress>=goal,tier:progress>=goal*3?"gold":progress>=goal*2?"silver":"bronze"};
 });
}
export const garageCount=s=>(s.inventory||[]).filter(u=>!u.displayed).length;
