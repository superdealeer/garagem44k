// Lançamentos Garagem 44K. Preços, níveis e fichas preliminares são parâmetros do jogo.
const JAN=Date.parse("2027-01-01T00:00:00-03:00"),MAR=Date.parse("2027-03-01T00:00:00-03:00");
const E="Exclusivo de eventos",P="CarPass",V="VIP",M="Mercado";
const race=[
 ["amg-p1","Mercedes-AMG","GT Black Series P1 Edition",2021,E,"Coupé","Superesportivo",["Edição Limitada","Project One"],730,6500000,"V8 4.0 biturbo","DCT · 7 marchas",3.2,325,45],
 ["488-pista","Ferrari","488 Pista",2020,E,"Coupé","Superesportivo",["Edição Especial","Competição"],720,5200000,"V8 3.9 biturbo","DCT · 7 marchas",2.85,340,42],
 ["911-gt3-rs-38","Porsche","911 GT3 RS 3.8",2011,E,"Coupé","Superesportivo",["Clássico","Competição"],450,2400000,"Boxer 6 · 3.8 aspirado","Manual · 6 marchas",4,310,34],
 ["9x8","Peugeot","9X8 LMH",2024,E,"Protótipo de corrida","Le Mans",["Competição","Hypercar"],680,12500000,"V6 2.6 biturbo híbrido","Sequencial · 7 marchas",null,null,45],
 ["v-series-r","Cadillac","V-Series.R GTP",2023,E,"Protótipo de corrida","Le Mans",["Competição","LMDh"],680,14000000,"V8 5.5 híbrido","Sequencial · 7 marchas",null,null,46],
 ["sc63","Lamborghini","SC63",2024,E,"Protótipo de corrida","Le Mans",["Competição","LMDh"],680,16000000,"V8 3.8 biturbo híbrido","Sequencial · 7 marchas",null,null,47],
 ["963","Porsche","963",2023,E,"Protótipo de corrida","Le Mans",["Competição","LMDh"],680,15000000,"V8 4.6 biturbo híbrido","Sequencial · 7 marchas",null,null,47],
 ["haval-gt-flex","GWM Haval","H6 GT Flex",2027,M,"SUV","SUVs",["Híbrido"],393,289000,"1.5 turbo flex híbrido","Automática híbrida",null,null,15],
];
const road=[
 ["fusion-titanium","Ford","Fusion Titanium",2019,M,"Sedan","Sedãs",[],248,115000,"2.0 EcoBoost","Automática · 6 marchas",7.5,240,8],
 ["territory","Ford","Territory",2026,M,"SUV","SUVs",[],169,209000,"1.5 turbo","DCT · 7 marchas",null,null,12],
 ["ka-sedan","Ford","Ka Sedan SE",2020,M,"Sedan","Populares",[],85,54000,"1.0 aspirado","Manual · 5 marchas",null,null,3],
 ["nx350h","Lexus","NX 350h",2027,M,"SUV","Luxo",["Híbrido"],242,395000,"2.5 híbrido","e-CVT",null,null,20],
 ["is","Lexus","IS",2027,M,"Sedan","Luxo",[],245,360000,"2.0 turbo","Automática · 8 marchas",null,null,18],
 ["2008","Peugeot","2008",2026,M,"SUV","SUVs",[],130,145000,"1.0 turbo flex","CVT",null,null,8],
];
const pagani=[
 ["zonda-r","Pagani","Zonda R",2009,P,"Coupé","Hipercarro",["Competição","Edição Limitada"],750,24000000,"V12 6.0 aspirado","Sequencial · 6 marchas",2.7,350,43],
 ["huayra-coupe","Pagani","Huayra Coupé",2015,P,"Coupé","Hipercarro",["Edição Limitada"],730,18000000,"V12 6.0 biturbo","Automatizada · 7 marchas",3.2,370,42],
 ["utopia","Pagani","Utopia",2024,P,"Coupé","Hipercarro",["Edição Limitada"],864,29000000,"V12 6.0 biturbo","Manual · 7 marchas",null,null,46],
 ["zonda-revolucion","Pagani","Zonda Revolucion",2013,V,"Coupé","Hipercarro",["Competição","Edição Limitada"],800,36000000,"V12 6.0 aspirado","Sequencial · 6 marchas",null,null,50],
];
const motos=[
 ["ninja-h2","Kawasaki","Ninja H2",2027,M,"Motocicleta esportiva","Superbikes",[],231,180000,"4 cilindros · 998 cm³ supercharged","Manual · 6 marchas",null,null,16],
 ["ninja-h2r","Kawasaki","Ninja H2R",2027,M,"Motocicleta esportiva","Superbikes",["Competição"],310,330000,"4 cilindros · 998 cm³ supercharged","Manual · 6 marchas",null,null,23,"ninja-h2"],
 ["panigale-v4r","Ducati","Panigale V4 R",2027,M,"Motocicleta esportiva","Superbikes",[],218,270000,"V4 · 998 cm³","Manual · 6 marchas",null,null,20],
 ["panigale-v4s","Ducati","Panigale V4 S",2027,M,"Motocicleta esportiva","Superbikes",[],216,220000,"V4 · 1.103 cm³","Manual · 6 marchas",null,null,17,"panigale-v4r"],
 ["rsv4-factory","Aprilia","RSV4 Factory",2027,P,"Motocicleta esportiva","Superbikes",[],220,230000,"V4 · 1.099 cm³","Manual · 6 marchas",null,null,22],
 ["m1000rr","BMW","M 1000 RR",2027,V,"Motocicleta esportiva","Superbikes",["Competição"],218,275000,"4 cilindros · 999 cm³","Manual · 6 marchas",null,null,23],
 ["fireblade-sp","Honda","CBR1000RR-R Fireblade SP",2027,E,"Motocicleta esportiva","Superbikes",["Competição"],217,210000,"4 cilindros · 1.000 cm³","Manual · 6 marchas",null,null,20],
 ["streetfighter-v4s","Ducati","Streetfighter V4 S",2027,E,"Motocicleta naked","Superbikes",[],214,190000,"V4 · 1.103 cm³","Manual · 6 marchas",null,null,18],
 ["s1000rr","BMW","S 1000 RR",2027,M,"Motocicleta esportiva","Superbikes",[],210,150000,"4 cilindros · 999 cm³","Manual · 6 marchas",null,null,13],
 ["brutale-1000rr","MV Agusta","Brutale 1000 RR",2027,E,"Motocicleta naked","Superbikes",["Edição Especial"],208,220000,"4 cilindros · 998 cm³","Manual · 6 marchas",null,null,21],
];
const build=(arr,file,cols,rows,release)=>arr.map(([slug,brand,model,year,channel,segment,collection,categories,power,price,engine,gearbox,acceleration,speed,levelRequired,parent],index)=>{
 const fuel=/híbrido/i.test(engine)?"Híbrido":/flex/i.test(engine)?"Flex":"Gasolina";
 const category=channel!==M?channel:segment==="SUV"?"SUVs e picapes":segment==="Sedan"?(collection==="Populares"?"Populares":"Sedãs e hatches"):segment;
 const seats=segment.startsWith("Motocicleta")?2:segment==="Protótipo de corrida"?1:segment==="SUV"||segment==="Sedan"?5:2;
 return {id:"p61-"+slug,brand,model,year,category,segment,collection,categories,power,price,fuel,transmission:gearbox,seats,fragments:0,levelRequired,customRelease:true,releaseAt:release,announceAt:release-15*86400000, ...(parent?{variantOf:"p61-"+parent,variantListed:false}:{}),...(channel===V?{vipRequired:slug==="zonda-revolucion"?3:2}:{}),
 baseSpecs:{engine,gearbox,body:segment,...(acceleration?{acceleration:acceleration+" s"}:{}),...(speed?{speed:speed+" km/h"}:{}),notes:"Ficha ilustrativa do jogo; valores e versões 2027 podem ser preliminares."},
 media:{render:{file:"assets/"+file,index,rows,cols},illustrative:true}};
});
export const patch61Cars=[...build(race,"patch61-race.webp",4,2,JAN),...build(road,"patch61-road.webp",4,2,JAN),...build(pagani,"patch61-pagani.webp",2,2,JAN),...build(motos,"patch61-motos.webp",4,3,MAR)];
