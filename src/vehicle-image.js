/* Browser-only image preparation, no Storage, API key, AI or paid server.
   The input remains recognizable; dark studio framing matches the existing cards. */
export async function optimizeVehicleImage(file){
 if(!file||!/^image\/(jpeg|png|webp|avif|bmp)$/.test(file.type)||file.size>15000000)throw Error("Selecione uma imagem JPG, PNG, WebP ou AVIF de até 15 MB.");
 const src=URL.createObjectURL(file);
 try{
  const image=new Image();image.src=src;await image.decode();
  const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");
  for(const width of [640,560,480,400]){
   canvas.width=width;canvas.height=Math.round(width*.625);
   const w=canvas.width,h=canvas.height,gradient=ctx.createLinearGradient(0,0,0,h);
   gradient.addColorStop(0,"#3c4148");gradient.addColorStop(.6,"#272c33");gradient.addColorStop(1,"#111519");ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
   const scale=Math.min(w/image.width,h/image.height),iw=image.width*scale,ih=image.height*scale;ctx.drawImage(image,(w-iw)/2,(h-ih)/2,iw,ih);
   const shade=ctx.createRadialGradient(w/2,h/2,h*.2,w/2,h/2,w*.65);shade.addColorStop(0,"transparent");shade.addColorStop(1,"rgba(0,0,0,.26)");ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
   for(const q of [.85,.75,.65,.5,.35]){const data=canvas.toDataURL("image/webp",q);if(data.startsWith("data:image/webp;")&&data.length<=60000)return data;}
  }
  throw Error("Não foi possível otimizar. Use uma imagem menor ou uma URL HTTPS.");
 }finally{URL.revokeObjectURL(src);}
}
