import {DEFAULT_LEADS913} from "./leads913.js";
import {validateModifiers901} from "./modifier-policy901.js";
// Garagem 44K commercial policy. All amounts are virtual BRL, integer units.
export const TIERS900=[
 {name:"Sobrevivência",min:1,max:20,low:20000,high:120000,vip:15,tax:.015,floor:500,import:.03,freight:1500,reputation:10,xp:100,market:.06,commission:.02},
 {name:"Classe Média",min:21,max:40,low:120000,high:450000,vip:25,tax:.018,floor:2000,import:.035,freight:4500,reputation:20,xp:220,market:.065,commission:.025},
 {name:"Executivo",min:41,max:60,low:450000,high:2000000,vip:40,tax:.02,floor:8000,import:.04,freight:15000,reputation:35,xp:450,market:.07,commission:.03},
 {name:"Alta Performance",min:61,max:80,low:2000000,high:12000000,vip:55,tax:.022,floor:35000,import:.045,freight:50000,reputation:50,xp:900,market:.075,commission:.035},
 {name:"Hipercarros",min:81,max:100,low:12000000,high:1e12,vip:70,tax:.025,floor:150000,import:.05,freight:180000,reputation:65,xp:1800,market:.08,commission:.04}
];
const p=(title,pool,weight,rounds,band,condition,preference,segments,detail)=>({title,pool,weight,rounds,band,condition,preference,segments,detail});
export const PROFILES900={
 economico:p("Econômico","base",23,[2,3],[.75,.92],65,"neutral",["hatch","seda","street","perua","picape"],"Busca preço baixo e aceita financiamento."),
 pragmatico:p("Pragmático","base",23,[3,4],[.95,1.08],85,"original",["suv","seda","perua","minivan","hatch","fastback","van","scooter"],"Prioriza documentação e conservação."),
 agressivo:p("Agressivo","base",12,[2,3],[.78,.96],65,"neutral",["hatch","seda","picape","suv","fastback"],"Barganha forte; aceita serviços como cortesia."),
 urgente:p("Urgente","base",12,[1,2],[1,1.15],80,"neutral",["picape","jipe","suv","van","trail","touring","triciclo"],"Valoriza disponibilidade e entrega."),
 premium:p("Premium","base",10,[3,4],[1.05,1.22],90,"original",["seda","suv","cupe","fastback","conversivel","minivan","touring"],"Valoriza garantia, documentação e entrega."),
 entusiasta:p("Entusiasta","base",12,[4,5],[1.05,1.28],90,"tuned",["cupe","esportiva","seda","roadster","hatch","offroad"],"Valoriza preparação e performance."),
 colecionador:p("Colecionador","base",8,[4,5],[1.15,1.40],95,"original",["conversivel","roadster","cupe","seda","jipe","retro","custom"],"Valoriza originalidade, procedência e raridade."),
 achados:p("Caçador de Achados","salvage",45,[2,3],[.80,.93],75,"neutral",["hatch","seda","picape","suv"],"Procura restaurados com custo-benefício."),
 salao:p("Restaurador de Salão","salvage",35,[3,4],[.92,1.05],90,"original",["seda","cupe","hatch","perua"],"Busca restauração completa e documentação."),
 barn:p("Curador de Barn-Find","salvage",20,[4,5],[1,1.15],95,"original",["cupe","roadster","conversivel","jipe"],"Procura raridades recuperadas e preservadas."),
 tecnico:p("Arrematante Técnico","auction",45,[3,4],[.95,1.15],80,"neutral",["seda","suv","picape","cupe"],"Busca origem de leilão e papelada limpa."),
 especulador:p("Especulador de Lote","auction",35,[2,3],[.8,1.02],70,"neutral",["hatch","seda","suv","cupe"],"Busca margem de revenda."),
 exclusivos:p("Colecionador de Exclusivos","auction",20,[4,5],[1.2,1.8],95,"original",["cupe","roadster","conversivel"],"Busca procedência e edições exclusivas.")
};
export const SEGMENTS900={hatch:"Hatch",seda:"Sedã",suv:"SUV",picape:"Picape",perua:"Perua",cupe:"Cupê",fastback:"Fastback",conversivel:"Conversível",roadster:"Roadster",minivan:"Minivan",van:"Van",jipe:"Jipe / Off-road",street:"Street / Naked",esportiva:"Esportiva",touring:"Touring",trail:"Trail / Big Trail",custom:"Custom / Cruiser",scooter:"Scooter / Motoneta",offroad:"Off-road",retro:"Retrô",triciclo:"Triciclos"};
export const DEFAULT900={leads913:DEFAULT_LEADS913,bonusCap:.45,listFee:.015,marketFees:[.05,.065,.07,.075,.08],poolWeights:{base:65,salvage:20,auction:15},cooldownMin:2,cooldownMax:5,coldDiscount:.08,depositBonus:.15,depositLot:.05,contractBonus:.04,bankFee:.002,defaultPolicy:{eligibleMinTier:2,baseDefaultChanceByProfile:{economico:.18,agressivo:.06},downPaymentOrPaidPctRange:[.20,.45],seizureFeePct:.08,recoveryConditionPenaltyPct:.12}};
export const config900=s=>({...DEFAULT900,...s?.salesConfig900,defaultPolicy:{...DEFAULT900.defaultPolicy,...s?.salesConfig900?.defaultPolicy}});
export const tier900=n=>TIERS900.find(t=>n<=t.max)||TIERS900[4];
// The commercial tax bracket follows the transaction, not the player level.
export const saleValueTier902=amount=>TIERS900.find(t=>Number(amount)<t.high)||TIERS900[4];
export const segmentID900=label=>Object.keys(SEGMENTS900).find(k=>SEGMENTS900[k]===label)||"";
export function validateConfig900(a,old={}){
 const val=(k,min,max,def)=>{const n=a[k]===""||a[k]==null?def:Number(a[k]);if(!Number.isFinite(n)||n<min||n>max)throw Error("Parâmetro inválido: "+k);return n;};
 const d={...DEFAULT900,...old},lead={...DEFAULT_LEADS913,...old.leads913},leads913={minutes:val("leadMinutes913",1,1440,lead.minutes),abandon:val("leadAbandon913",0,100,lead.abandon),impatient:val("leadImpatient913",0,100,lead.impatient),stable:val("leadStable913",0,100,lead.stable)};if(Math.abs(leads913.abandon+leads913.impatient+leads913.stable-100)>1e-8)throw Error("As porcentagens de leads devem somar 100%.");const bonusCap=val("bonusCap",0,.45,d.bonusCap),modifiersConfig=validateModifiers901(a,d.modifiersConfig,bonusCap);if(modifiersConfig.extendedWarranty.claimWindowDays[0]>modifiersConfig.extendedWarranty.claimWindowDays[1]||modifiersConfig.extendedWarranty.repairMarginShare[0]>modifiersConfig.extendedWarranty.repairMarginShare[1])throw Error("Intervalo de garantia inválido.");return {...d,leads913,bonusCap,modifiersConfig,listFee:val("listFee",0,.1,d.listFee),marketFees:TIERS900.map((t,i)=>val("market"+i,0,.15,d.marketFees[i])),bankFee:val("bankFee",0,.02,d.bankFee),coldDiscount:val("coldDiscount",.05,.1,d.coldDiscount),defaultPolicy:{...d.defaultPolicy,baseDefaultChanceByProfile:{economico:val("riskEconomico",0,.7,d.defaultPolicy.baseDefaultChanceByProfile.economico),agressivo:val("riskAgressivo",0,.7,d.defaultPolicy.baseDefaultChanceByProfile.agressivo)},seizureFeePct:val("seizureFeePct",.06,.10,d.defaultPolicy.seizureFeePct),recoveryConditionPenaltyPct:val("recoveryConditionPenaltyPct",.05,.20,d.defaultPolicy.recoveryConditionPenaltyPct)}};}
