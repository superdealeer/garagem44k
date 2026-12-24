/* Cada célula é uma imagem conceitual gerada para o jogo (não uma fotografia oficial).
   CSS exibe apenas a célula correspondente, sem deformar suas proporções. */
const sheet=(name, keys, rows=4, cols=4) => Object.fromEntries(keys.map((key,index)=>[key,{file:"assets/"+name+".webp",index,rows,cols}]));
// Os IDs abaixo pertencem à versão 1; a associação por ID diferencia
// gerações e acabamentos que compartilham a mesma página de referência.
const legacyKeys = (first, count) => Array.from({length:count}, (_,i) => "legacy:v"+(first+i));
export const renderAtlas={
  ...sheet("heritage-popular-showroom",legacyKeys(1,16)),
  ...sheet("heritage-premium-showroom",legacyKeys(17,16)),
  ...sheet("heritage-exotics-showroom",legacyKeys(33,14)),
  ...sheet("legends-showroom",["Ford_Fiesta","Volkswagen_Fox","Fiat_Siena","Chevrolet_Classic","Chevrolet_Opala","Chevrolet_Chevette","Chevrolet_Monza","Volkswagen_Santana","Volkswagen_Voyage","Ford_Escort","Honda_Fit","Peugeot_206","Corsa_Sedan","Fiat_Mobi","Chevrolet_Montana","Hyundai_HB20"]),
  ...sheet("vip-showroom",["Range_Rover_(L460)","Audi_Q8","Porsche_911_(992)","BMW_M5"],2,2),
  ...sheet("custom-showroom",["tune0","tune1","tune2","tune3","tune4","tune5","tune6","tune7","tune8","tune9","Volkswagen_Beetle","Volkswagen_Gol"],3),
  ...sheet("luxury-showroom",["Ferrari_SF90_Stradale","Ferrari_296","Ferrari_Roma","Ferrari_Purosangue","Lamborghini_Revuelto","Lamborghini_Urus","Lamborghini_Aventador","McLaren_Artura","McLaren_765LT","McLaren_Senna","Porsche_Taycan","Porsche_718_Boxster_and_Cayman","Porsche_Cayenne","Aston_Martin_DB12","Aston_Martin_Vantage_(2018)","Aston_Martin_DBX"]),
  ...sheet("prestige-showroom",["Bentley_Bentayga","Bentley_Flying_Spur_(2019)","Rolls-Royce_Cullinan","Rolls-Royce_Ghost","Rolls-Royce_Spectre","Mercedes-AMG_GT","Mercedes-Benz_G-Class","BMW_M8","BMW_XM","Audi_R8","Audi_e-tron_GT","Maserati_MC20","Maserati_GranTurismo","Lotus_Emira","Lexus_LC","Mercedes-Benz_S-Class_(W223)"]),
  ...sheet("classics-showroom",["Fiat_Palio","Fiat_Uno","Chevrolet_Celta","Opel_Corsa","Volkswagen_Type_2","Ford_Ka","Fiat_Strada","Volkswagen_Saveiro","Chevrolet_Tracker_(2019)","Hyundai_Creta","Fiat_Pulse","Fiat_Fastback","Ferrari_250_GTO","McLaren_F1","Bugatti_Type_57","Volkswagen_Nivus"]),
  ...sheet("mainstream-showroom",["Volkswagen_T-Cross","Toyota_Corolla_Cross","Nissan_Kicks","Renault_Kwid","Peugeot_208","Citroën_C3","BYD_Seagull","BYD_Seal","Honda_City","Chevrolet_Cruze","Toyota_Yaris","Ford_Bronco_Sport","Mitsubishi_Triton","Toyota_Fortuner","Jeep_Renegade","Ferrari_12Cilindri"])
};
