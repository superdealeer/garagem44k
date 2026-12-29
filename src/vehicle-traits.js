// Classificações e critérios compartilhados por negociação, catálogo e busca.
// Valores técnicos não catalogados nunca satisfazem uma exigência técnica.
const norm=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
export const BODY_SEGMENTS=["Sedan","Hatchback","Coupé","SUV","Picape","Conversível","Esportivo","Perua","Van","Minivan","Protótipo de corrida","Motocicleta esportiva","Motocicleta naked"];
const broad=new Set(["Populares","Clássicos","Sedãs e hatches","SUVs e picapes","Esportivos","Luxo","CarPass","VIP","Fragmentos","Leilão","Supercoleção","Exclusivo de eventos","Em breve"]);
const classifyBody=b=>{const t=norm(b);if(/motocicleta naked|naked/.test(t))return "Motocicleta naked";if(/motocicleta|superbike|moto esportiva/.test(t))return "Motocicleta esportiva";if(/prototipo|hypercar de corrida|lmdh|lmh/.test(t))return "Protótipo de corrida";if(/hatch/.test(t))return "Hatchback";if(/sedan|seda|saloon/.test(t))return "Sedan";if(/cupe|coupe/.test(t))return "Coupé";if(/picape|pickup/.test(t))return "Picape";if(/suv|crossover/.test(t))return "SUV";if(/conversivel|roadster|spyder|spider|cabrio/.test(t))return "Conversível";if(/perua|wagon|touring|avant/.test(t))return "Perua";if(/liftback/.test(t))return "Hatchback";return null;};
export function segmentOf(c={}){
 if(c.segment&&!broad.has(c.segment))return classifyBody(c.segment)||c.segment;
 const body=classifyBody(c.specs?.body||c.baseSpecs?.body);if(body)return body;
 const name=norm(c.model);
 if(/sedan|seda|corolla (xei|altis)|civic|fusion|voyage|siena|prisma|jetta|320i|c 200|s 500|fl[uú]ence|city sedan|virtus|santana|logan|mercedes.*classe/.test(name))return "Sedan";
 if(/hilux(?! sw)|ranger|strada|saveiro|montana|toro|triton|s10|amarok|ram 1500/.test(name))return "Picape";
 if(/hr-v|cr-v|compass|tiguan|xc60|xc90|q[3578] |x[13567] |defender|range rover|cayenne|urus|purosangue|bentayga|cullinan|dbx|creta|t-cross|tracker|kicks|nivus|territory|corolla cross|renegade|duster|fortuner|bronco|haval|2008/.test(name))return "SUV";
 if(/uno|onix(?! plus)|hb20(?!s)|argo|sandero|polo|golf|focus|a3 sportback|fusca|ka se|\bka\b|palio|celta|corsa hatch|fiesta|mobi|fox|gol|kwid|fit|208|206|clio|dolphin|seagull/.test(name))return "Hatchback";
 if(/cabrio|spyder|spider|roadster|boxster/.test(name))return "Conversível";
 if(c.category==="Esportivos"||c.segment==="Esportivos")return "Esportivo";
 return c.segment||c.category||"";
}
export function segmentsFor(c){const x=segmentOf(c);const out=new Set([x,c.segment].filter(Boolean));if(["Coupé","Conversível","Protótipo de corrida"].includes(x)&&(/Esportiv|Superesportiv|Hipercarro|Competição/.test([c.category,c.collection,...(c.categories||[])].join(" "))||c.power>=300))out.add("Esportivo");return [...out];}
export const transmissionOf=c=>{
 const precise=c.specs?.gearbox||c.baseSpecs?.gearbox;
 if(precise&&!/não informado|não catalogado/i.test(precise))return String(precise).trim();
 if(/fusca|beetle 1300/i.test(c.model))return "Manual";
 const t=String(c.transmission||"").trim();
 return !t||/não informado|não catalogado|manual \/ automática|automática \/ esportiva/i.test(t)?"":t;
};
export function accelerationSeconds(c){const raw=c.specs?.acceleration??c.baseSpecs?.acceleration??(c.id==="v29"?"4,4 s":"");const m=String(raw).match(/^\s*(?:≈|~|<\s*)?(\d+(?:[,.]\d+)?)/);const n=m?Number(m[1].replace(",",".")):NaN;return Number.isFinite(n)&&n>0&&n<60?n:null;}
export function criteriaMatch(c,r={}){
 if(!c)return false;
 if(r.minYear&&c.year<Number(r.minYear)||r.minPower&&c.power<Number(r.minPower)||r.fuel&&c.fuel!==r.fuel)return false;
 if(r.scope==="brand"&&c.brand!==r.brand||r.scope==="category"&&c.category!==r.category||r.segment&&!segmentsFor(c).includes(r.segment)||r.transmission&&transmissionOf(c)!==r.transmission)return false;
 if(r.maxAcceleration&&(accelerationSeconds(c)===null||accelerationSeconds(c)>Number(r.maxAcceleration)))return false;
 if((r.scope==="model"&&!r.allowAlternatives||r.scope==="unit")&&c.id!==r.modelId)return false;
 if(r.scope==="model"&&r.allowAlternatives&&c.id!==r.modelId&&c.category!==r.category)return false;
 return true;
}
export function filtersForRequest(r){return {minYear:r.minYear,minPrice:r.minAmount,maxPrice:r.maxAmount,...(r.scope==="brand"?{brand:r.brand}:{}),...(r.scope==="category"||r.scope==="model"&&r.allowAlternatives?{category:r.category,requestCategory:r.category}:{}),...(r.scope==="model"&&!r.allowAlternatives||r.scope==="unit"?{modelId:r.modelId}:{}),...(r.fuel?{fuel:r.fuel}:{}),...(r.minPower?{minPower:r.minPower}:{}),...(r.segment?{segment:r.segment}:{}),...(r.transmission?{transmission:r.transmission}:{}),...(r.maxAcceleration?{maxAcceleration:r.maxAcceleration}:{}),requestMode:true};}
