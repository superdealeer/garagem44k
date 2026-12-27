// Novo ranking competitivo: apenas atividades registradas a partir desta edição.
export const RANK64=[
 ["sales","Vendas",["storeBuy","auctionBuy","salvage","storeSell","auctionSell","salvageSell","sales"]],
 ["profit","Lucro obtido",["bestProfit","profit"]],
 ["auction","Leilão",["auctionBuy","bids","minBid","maxBid","auctionSell"]],
 ["marketplace","Marketplace",["ads","marketBuy","marketBest","marketProfit","marketSell"]],
 ["salvage","Ferro-velho",["salvage","salvageBest","salvageSell","salvageSpent"]],
 ["collectibles","Colecionáveis",["collectibles","yachts","aircraft","property","watches","otherCollectibles"]],
 ["collectionCount","Coleção de veículos",["displayed","completedCollections","collectionTaxPaid","rareCollection"]],
 ["exhibitionCount","Exposições",["expos","expoWins","expoFreight","lastExpo"]],
 ["events","Eventos",["eventCars","eventCash","eventXP","eventPistons","eventCount"]]
];
export const metricLabels={storeBuy:"Compras na loja",auctionBuy:"Arremates",salvage:"Restaurados",storeSell:"Vendas da loja",auctionSell:"Leiloados",salvageSell:"Restaurados vendidos",sales:"Vendas totais",bestProfit:"Maior lucro",profit:"Lucro total",bids:"Lances",minBid:"Menor lance",maxBid:"Maior lance",ads:"Anúncios",marketBuy:"Compras classificadas",marketBest:"Maior lucro",marketProfit:"Lucro Marketplace",marketSell:"Vendas",salvageBest:"Restauro mais caro",salvageSpent:"Gastos",collectibles:"Itens adquiridos",yachts:"Iates",aircraft:"Aeronaves",property:"Imóveis",watches:"Relógios",otherCollectibles:"Outros",displayed:"Expostos",completedCollections:"Coleções concluídas",collectionTaxPaid:"IPVA pago",rareCollection:"Coleção mais valiosa",expos:"Exposições",expoWins:"Vitórias",expoFreight:"Fretes",lastExpo:"Última exposição",eventCars:"Veículos",eventCash:"Dinheiro",eventXP:"XP",eventPistons:"Pistões",eventCount:"Eventos concluídos"};
export const moneyMetrics=new Set(["bestProfit","profit","minBid","maxBid","marketBest","marketProfit","salvageBest","salvageSpent","collectionTaxPaid","rareCollection","expoFreight","eventCash"]);
const metrics=()=>Object.fromEntries(Object.keys(metricLabels).map(k=>[k,0]));
export const rankLabel=n=>n>=20?"Diamante":(["Bronze","Prata","Ouro","Platina"][Math.floor(Math.max(0,n||0)/5)]||"Bronze")+" "+["V","IV","III","II","I"][Math.max(0,n||0)%5];
export function initRank64(s){if(s.rank64?.version!==1){s.rank64={version:1,stats:metrics(),divisions:{},roundBase:{},day:null};s.league=0;}return s.rank64;}
export function rank64Add(s,key,n=1){const q=initRank64(s).stats;if(key in q&&Number.isFinite(n))q[key]+=n;}
export function rank64Max(s,key,n){const q=initRank64(s).stats;if(key in q&&Number.isFinite(n))q[key]=Math.max(q[key],n);}
export function rank64Min(s,key,n){const q=initRank64(s).stats;if(key in q&&Number.isFinite(n)&&n>0)q[key]=q[key]?Math.min(q[key],n):n;}
export function score64(stats,category){const fields=RANK64.find(x=>x[0]===category)?.[2]||[];return Math.round(fields.reduce((n,k)=>n+Math.max(0,stats?.[k]||0)*(k==="lastExpo"?0:moneyMetrics.has(k)?.001:100),0));}
export function rank64Summary(s,day){const r=initRank64(s);const scores=Object.fromEntries(RANK64.map(([k])=>[k,score64(r.stats,k)]));return {version:1,stats:r.stats,divisions:r.divisions,scores,round:Object.fromEntries(RANK64.map(([k])=>[k,Math.max(0,scores[k]-(r.roundBase[k]||0))])),day:r.day||day};}
export function applyRank64Cut(s,day,cut){const r=initRank64(s);if(r.day===day)return;for(const [k] of RANK64)if(Number.isInteger(cut?.[k]))r.divisions[k]=Math.max(0,Math.min(20,cut[k]));r.day=day;r.roundBase=Object.fromEntries(RANK64.map(([k])=>[k,score64(r.stats,k)]));}
export function rank64Cuts(players){const out={};for(const [k] of RANK64){for(let l=0;l<=20;l++){const rows=players.filter(p=>p.rank64?.version===1&&(p.rank64.divisions?.[k]||0)===l).sort((a,b)=>(b.rank64.round?.[k]||0)-(a.rank64.round?.[k]||0)||(b.rank64.scores?.[k]||0)-(a.rank64.scores?.[k]||0)||a.uid.localeCompare(b.uid));rows.forEach((p,i)=>{out[p.uid]??={};out[p.uid][k]=l===20?20:i<3&&((p.rank64.round?.[k]||0)>0)?l+1:i>=3&&i>=rows.length-3&&l>0?l-1:l;});}}return out;}
