// Modelos ficcionais de catálogo; cada cor possui arte própria e ID persistente.
export const COLOR_RELEASE=Date.parse("2027-03-01T00:00:00-03:00");
const DAY=86400000;
const families=[
 ["camaro-2023","Chevrolet","Camaro SS",2023,435000,"Esportivos","Coupé","Esportivos",461,"Gasolina",4,12,"V8 6.2 aspirado","Automática · 10 marchas","4,2 s","250 km/h",["Preto","Laranja","Amarelo","Vermelho"]],
 ["supra-2026","Toyota","GR Supra",2026,590000,"Esportivos","Coupé","Esportivos",387,"Gasolina",2,14,"6 cilindros em linha · 3.0 turbo","Automática · 8 marchas","4,1 s","250 km/h",["Preto","Vermelho","Azul","Branco"]],
 ["logan-2025","Renault","Logan",2025,86000,"Sedãs e hatches","Sedan","Populares",82,"Flex",5,3,"1.0 aspirado · 3 cilindros","Manual · 5 marchas","14 s","160 km/h",["Prata","Branco","Preto","Azul"]]
];
export const patch64Cars=families.flatMap(([slug,brand,model,year,price,category,segment,collection,power,fuel,seats,levelRequired,engine,transmission,acceleration,speed,colors],row)=>colors.map((color,i)=>{
 const parent="p64-"+slug,releaseAt=COLOR_RELEASE+i*7*DAY;
 return {id:i?parent+"-"+color.toLowerCase():parent,brand,model,year,price,category,segment,collection,power,fuel,seats,levelRequired,transmission,color,fragments:0,categories:[],customRelease:true,releaseAt,announceAt:i?releaseAt:releaseAt-15*DAY,...(i?{variantOf:parent,variantListed:false}:{}),baseSpecs:{engine,gearbox:transmission,acceleration,speed,body:segment,notes:"Especificações e preços ilustrativos de jogo; versões e números não constituem ficha oficial."},media:{render:{file:"assets/patch64-colors.webp",index:row*4+i,rows:3,cols:4},illustrative:true}};
}));
