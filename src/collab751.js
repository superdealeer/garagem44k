// Original 44K street editions, not replicas of any other game's assets.
// Performance and prices are simulation balance, not official manufacturer data.
const street=[
 ["golf","Volkswagen","Golf GTI",2005,175000,260,"Marfim e roxo","Hatchback","2.0 turbo",["wheels","aero","suspension","engine"]],
 ["is300","Lexus","IS 300",2005,240000,320,"Petróleo e cobre","Sedan","3.0 seis cilindros",["wheels","aero","suspension","engine"]],
 ["supra","Toyota","Supra",1998,680000,580,"Laranja e grafite","Coupé","3.0 biturbo preparado",["wheels","aero","turbo","engine","brakes"]],
 ["rx8","Mazda","RX-8",2005,235000,270,"Ameixa e branco","Coupé","Rotativo 1.3",["wheels","aero","suspension","engine"]],
 ["eclipse","Mitsubishi","Eclipse GT",2006,215000,330,"Lima e grafite","Coupé","V6 3.8",["wheels","aero","suspension","engine"]],
 ["cayman","Porsche","Cayman S",2006,680000,350,"Azul marinho e prata","Coupé","Boxer 3.4",["wheels","aero","brakes","suspension"]],
 ["evo8","Mitsubishi","Lancer Evolution VIII",2004,480000,450,"Cinza e laranja","Sedan","2.0 turbo",["wheels","aero","turbo","engine","suspension"]],
 ["mustang","Ford","Mustang GT",2005,410000,430,"Vermelho e branco","Coupé","V8 4.6",["wheels","aero","engine","brakes"]],
 ["clk","Mercedes-Benz","CLK 500",2005,390000,380,"Champanhe e azul","Coupé","V8 5.0",["wheels","aero","engine","suspension"]],
 ["gallardo","Lamborghini","Gallardo",2005,1700000,570,"Violeta e menta","Coupé","V10 5.0",["wheels","aero","brakes","engine"]],
 ["corvette","Chevrolet","Corvette C6",2005,810000,520,"Azul e amarelo","Coupé","V8 6.0",["wheels","aero","engine","brakes"]],
 ["viper","Dodge","Viper SRT10",2005,1250000,620,"Grafite e lima","Coupé","V10 8.3",["wheels","aero","engine","brakes"]],
 ["db9","Aston Martin","DB9",2005,1400000,530,"Verde e dourado","Coupé","V12 5.9",["wheels","aero","engine","suspension"]],
 ["slr","Mercedes-Benz","SLR McLaren",2005,5200000,720,"Branco e azul gelo","Coupé","V8 5.4 compressor",["wheels","aero","engine","brakes"]],
 ["m3gtr","BMW","M3 GTR (E46)",2001,8400000,500,"Cobalto e cobre","Coupé","V8 4.0 de competição",["wheels","aero","engine","brakes","weight"]]
];
const channel="Exclusivo de eventos";
export const collab751Cars=street.map(([slug,brand,model,year,price,power,color,body,engine,initialTuning],index)=>({id:"street751-"+slug,brand,model:model+" · Street 44K",year,price,category:channel,collection:"Colaborações",segment:"Corrida urbana 44K",categories:["Preparados",body],custom:true,initialTuning,power,fuel:"Gasolina",transmission:"Esportiva",color,seats:2,fragments:0,baseSpecs:{engine,body,notes:"Preparação e pintura originais 44K · dados ilustrativos de jogo, sem associação oficial a outras franquias."},media:{render:{file:"assets/street752.webp",index,cols:5,rows:3},illustrative:true}}));
for(const [index,model,color,price,power] of [[0,"44K GP-44 Azure","Azul e branco",18000000,1000],[1,"44K GP-04 Noir","Preto e dourado",23000000,1020]])collab751Cars.push({id:"formula751-"+index,brand:"Garagem 44K",model,year:2027,price,category:channel,collection:"Garagem 44k",segment:"Fórmula 1",categories:["Garagem 44k","Competição"],custom:true,initialTuning:["aero","engine","brakes","suspension","weight"],power,fuel:"Híbrido",transmission:"Sequencial · 8 marchas",color,seats:1,fragments:0,baseSpecs:{engine:"V6 turbo híbrido",body:"Monoposto",notes:"Protótipo fictício de competição, identidade visual exclusiva 44K."},media:{render:{file:"assets/formula751.webp",index,cols:2,rows:1},illustrative:true}});
