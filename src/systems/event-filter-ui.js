import {parseFilterScope764,encodeFilterScope764} from "../event-target743.js";
import {scopeValues} from "../event-goals743.js";
import {esc} from "../ui.js";
const select=(name,vals,value)=>'<select name="'+name+'"><option value="">Qualquer</option>'+vals.map(([v,l])=>'<option value="'+esc(v)+'" '+(String(value??"")===String(v)?"selected":"")+'>'+esc(l)+'</option>').join("")+'</select>';
const channels=[["physical","Negociação presencial"],["supplier","Fornecedores"],["marketplace","Marketplace"],["auction","Leilão"],["salvage","Ferro-velho"]];
export function extraEventFilters(prefix="",scope="",primary=""){
 const f=parseFilterScope764(scope),labels={brand:"Marca adicional",collection:"Coleção",segment:"Segmento",category:"Categoria",color:"Cor"};
 const input=(key,label)=>'<label>'+label+'<input type="number" min="0" name="'+prefix+'filter_'+key+'" value="'+esc(f[key]??"")+'"></label>';
 const field=(key,label,opts)=>'<label>'+label+select(prefix+"filter_"+key,opts,f[key])+'</label>';
 const check=(key,label)=>'<label><input type="checkbox" name="'+prefix+'filter_'+key+'" value="true" '+(f[key]?"checked":"")+'>'+label+'</label>';
 return '<details class="panel" '+(scope.startsWith("multi:")?"open":"")+'><summary>Filtros combináveis (todos devem ser atendidos)</summary><div class="filter-fields">'+
 Object.entries(labels).map(([key,label])=>'<label>'+label+select(prefix+"filter_"+key,scopeValues(key),key===primary?"":f[key])+'</label>').join("")+
 input("minYear","Ano mínimo")+input("maxYear","Ano máximo")+input("minPrice","Valor base mínimo (R$)")+input("maxPrice","Valor base máximo (R$)")+
 input("minLevel","Nível mínimo do modelo")+input("maxLevel","Nível máximo do modelo")+
 field("channel","Canal da operação",channels)+field("origin","Origem do exemplar",[...channels,["trade","Entrada por troca"],["reward","Recompensa"]])+
 field("state","Estado do exemplar",[["original","Original"],["tuned","Tunado"],["painted","Pintado"],["restored","Restaurado"]])+
 input("minTicket","Valor da negociação (R$) mínimo")+input("discountPct","Compra abaixo do valor-base (%)")+input("premiumPct","Venda acima do valor-base (%)")+
 field("company","Empresa (somente Bolsa)",[["log","44K Log"],["bank","Banco Central"],["salvage","Ferro-velho"],["auction","Casa de Leilões"],["workshop","Oficina e Estética"],["detran","Detran"],["garage","Garagem 44K"]])+
 field("procedure","Procedimento (somente Detran)",[["inspection","Vistoria"],["documentation","Documentação"],["transfer","Transferência"],["plate","Emplacamento"]])+
 field("service","Serviço (somente Oficina)",[["paint","Pintura"],["tuning","Tuning"],["mechanic","Mecânica"],["clean","Detalhamento"]])+
 check("profitable","Somente vendas com lucro positivo realizado")+check("uniqueCounterparty","Não repetir contraparte identificada (até 200 por objetivo)")+
 '</div><small>Escolha somente filtros compatíveis com a condição. Filtros avançados começam a contar após a primeira sincronização do objetivo.</small></details>';
}
export function combinedScope764(values){
 const f=parseFilterScope764(values.scope||"");
 if(values.scopeType&&values.scopeValue)f[values.scopeType]=values.scopeValue;
 for(const [key,value] of Object.entries(values))if(key.startsWith("filter_")&&value!==""){const name=key.slice(7);if(f[name]!=null&&String(f[name])!==String(value))throw Error("Dois valores conflitantes para "+name+".");f[name]=value;}
 return encodeFilterScope764(f);
}

const METRIC_GROUPS765=[
 ["Comércio e negociação",["sales","purchases","revenue","profit","safeSales","popularSales","bestMargin","positiveSales765","positiveStreak765","noRejectStreak765","discountBuys765","premiumSales765","tradeIns765","tradeResold765","preparedSales765","marketBuy","marketSell","brands"]],
 ["Banco e crédito",["finance","customerFinanceVolume764","dealerFinanceCount763","dealerFinanceVolume763","debtFreeDays765","lotteryWins765","lotteryCash765"]],
 ["Oficina, logística e Detran",["workshopServices764","workshopPaint764","workshopTuning764","customerPaint764","customerDelivery764","detranProcess764","detranRescue763","noPound765"]],
 ["Leilão, restauro e coleção",["auctionBuy","auctionSell","salvage","stock","luxury","classics","collection","collectionCount","collectionComplete","distinctColors765","exhibitions"]],
 ["Bolsa e expansão",["sharesBought763","dividends763","companyPosition765","staffActive765","branches765","xp"]],
 ["Comunidade e carreira",["registered","lifetimeProfit","lifetimeRevenue","lifetimeSales"]]
];
export function metricOptions765(metrics,value){
 const used=new Set(),option=key=>'<option value="'+esc(key)+'" '+(key===value?"selected":"")+'>'+esc(metrics[key])+'</option>';
 const groups=METRIC_GROUPS765.map(([label,keys])=>{const applicable=keys.filter(k=>Object.hasOwn(metrics,k));applicable.forEach(k=>used.add(k));return applicable.length?'<optgroup label="'+esc(label)+'">'+applicable.map(option).join("")+'</optgroup>':"";}).join("");
 const more=Object.keys(metrics).filter(k=>!used.has(k));return groups+(more.length?'<optgroup label="Outras condições">'+more.map(option).join("")+'</optgroup>':"");
}
