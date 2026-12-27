// Atlas autoral: quatro artes distintas por modelo, sem tintura CSS.
// IDs derivados do cadastro original; a ficha e a data vêm da conta administrativa.
const presets=[
 {match:c=>/jaguar/i.test(c.brand)&&/\bxe\b.*r[ -]?sport/i.test(c.model),file:"assets/jaguar-xe-74.webp",colors:["Prata","Verde britânico","Preto","Vermelho"]},
 {match:c=>/byd/i.test(c.brand)&&/dolphin.*gt/i.test(c.model)&&Number(c.year)===2027,file:"assets/dolphin-gt-74.webp",colors:["Prata","Branco","Azul","Preto"]}
];
const art=(file,index)=>({render:{file,index,cols:2,rows:2},illustrative:true});
export function addArt74(cars,overrides){
 for(const p of cars.filter(c=>!c.variantOf&&!c.color74)){
  const preset=presets.find(x=>x.match({...p,...overrides[p.id]?.config}));if(!preset)continue;
  const original={...p.original};p.baseMedia=art(preset.file,0);p.color=preset.colors[0];p.original={...original,color:p.color};p.art74=true;p.artColor74=preset.colors[0];
  for(let i=1;i<preset.colors.length;i++){
   const id="color74-"+p.id+"-"+i,color=preset.colors[i];
   const existing=cars.find(v=>v.id!==p.id&&v.brand===p.brand&&v.model===p.model&&v.year===p.year&&String(v.color||"").toLowerCase()===color.toLowerCase());
   if(existing){existing.baseMedia=art(preset.file,i);existing.art74=true;continue;}
   const baseMedia=art(preset.file,i);const v={...p,id,dynamic:false,color74:true,color73:true,art74:true,color,variantOf:p.id,variantListed:false,variantVisibility:"visible",baseMedia,media:baseMedia,original:{...p.original,color,variantOf:p.id,variantListed:false,variantVisibility:"visible"},baseSpecs:{...(p.baseSpecs||{}),...(overrides[p.id]?.specs||{})}};
   cars.push(v);
  }
 }
}
