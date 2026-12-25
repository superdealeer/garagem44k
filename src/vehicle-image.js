/* Tratamento local: preserva a imagem original (sem barras embutidas)
   e, para transparência real, mantém o canal alfa de PNG/WebP. */
export async function optimizeVehicleImage(file,{compact=false}={}){
 if(!file||!/^image\/(jpeg|png|webp|avif|bmp)$/.test(file.type)||file.size>15000000)throw Error("Selecione uma imagem JPG, PNG, WebP ou AVIF de até 15 MB.");
 const src=URL.createObjectURL(file);
 try{
  const image=new Image();image.src=src;await image.decode();
  const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d",{willReadFrequently:true});
  // Recorta margens realmente transparentes, sem remover partes escuras do carro.
  let sx=0,sy=0,sw=image.naturalWidth,sh=image.naturalHeight;
  if(compact){
   const scale=Math.min(1,512/Math.max(sw,sh));canvas.width=Math.max(1,Math.round(sw*scale));canvas.height=Math.max(1,Math.round(sh*scale));ctx.drawImage(image,0,0,canvas.width,canvas.height);
   const {data}=ctx.getImageData(0,0,canvas.width,canvas.height);
   let x0=canvas.width,y0=canvas.height,x1=-1,y1=-1,alpha=false;
   for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){let a=data[(y*canvas.width+x)*4+3];if(a<240)alpha=true;if(a>32){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}}
   if(alpha&&x1>=x0&&y1>=y0){sx=Math.max(0,(x0-2)/scale);sy=Math.max(0,(y0-2)/scale);sw=Math.min(image.naturalWidth-sx,(x1-x0+5)/scale);sh=Math.min(image.naturalHeight-sy,(y1-y0+5)/scale);}
  }
  const limit=compact?28000:60000;
  for(const max of (compact?[400,320,256,200]:[640,560,480,400])){
   const scale=Math.min(1,max/Math.max(sw,sh));
   canvas.width=Math.max(1,Math.round(sw*scale));canvas.height=Math.max(1,Math.round(sh*scale));ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,sx,sy,sw,sh,0,0,canvas.width,canvas.height);
   for(const q of [.88,.8,.7,.6,.45,.32]){const data=canvas.toDataURL("image/webp",q);if(data.startsWith("data:image/webp;")&&data.length<=limit)return data;}
  }
  throw Error("Não foi possível otimizar. Use uma imagem menor ou uma URL HTTPS.");
 }finally{URL.revokeObjectURL(src);}
}

/* Remoção conservadora de fundo conectado às bordas. Funciona melhor para
   fundos lisos/estúdio. Não é segmentação semântica por IA: o preview e a
   sensibilidade permitem decidir se o recorte é adequado antes de salvar. */
export function matteEdgeBackground(rgba,w,h,tolerance=26){
 const data=new Uint8ClampedArray(rgba),seen=new Uint8Array(w*h),queue=new Int32Array(w*h);
 let head=0,tail=0;const d=(i,j)=>Math.hypot(data[i*4]-data[j*4],data[i*4+1]-data[j*4+1],data[i*4+2]-data[j*4+2]);
 const eligible=i=>{if(data[i*4+3]<32)return true;const x=i%w,y=Math.floor(i/w),samples=[y*w,y*w+w-1,x,(h-1)*w+x];return samples.some(j=>d(i,j)<=tolerance);};
 const add=i=>{if(i<0||i>=w*h||seen[i]||!eligible(i))return;seen[i]=1;queue[tail++]=i;};
 for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}
 for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}
 while(head<tail){const i=queue[head++],x=i%w,y=Math.floor(i/w);if(x>0)add(i-1);if(x<w-1)add(i+1);if(y>0)add(i-w);if(y<h-1)add(i+w);}
 let x0=w,y0=h,x1=-1,y1=-1;
 for(let i=0;i<w*h;i++){
  if(seen[i])data[i*4+3]=0;
  else if(data[i*4+3]>32){const x=i%w,y=Math.floor(i/w);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
 }
 // Não salve uma silhueta ausente ou praticamente eliminada.
 if(x1<x0||y1<y0||((x1-x0+1)*(y1-y0+1))<w*h*.08)throw Error("O recorte removeu demais. Reduza a sensibilidade ou use uma imagem transparente.");
 return {data,bounds:{x:Math.max(0,x0-3),y:Math.max(0,y0-3),right:Math.min(w,x1+4),bottom:Math.min(h,y1+4)}};
}
export async function renderAutomaticCutout(source,atlas,tolerance=26){
 const image=new Image();
 if(/^https:\/\//.test(source))image.crossOrigin="anonymous";
 image.src=source;
 try{await image.decode();}catch{throw Error("A origem não permite processar a imagem. Baixe-a e envie o arquivo para gerar o recorte.");}
 const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d",{willReadFrequently:true});
 const sw=atlas?image.naturalWidth/atlas.cols:image.naturalWidth,sh=atlas?image.naturalHeight/atlas.rows:image.naturalHeight;
 const sx=atlas?(atlas.index%atlas.cols)*sw:0,sy=atlas?Math.floor(atlas.index/atlas.cols)*sh:0,scale=Math.min(1,400/Math.max(sw,sh));
 canvas.width=Math.max(1,Math.round(sw*scale));canvas.height=Math.max(1,Math.round(sh*scale));ctx.drawImage(image,sx,sy,sw,sh,0,0,canvas.width,canvas.height);
 const pixels=ctx.getImageData(0,0,canvas.width,canvas.height);
 let transparent=0;for(let i=3;i<pixels.data.length;i+=4)if(pixels.data[i]<32)transparent++;
 const result=transparent>canvas.width*canvas.height*.08?{data:pixels.data,bounds:{x:0,y:0,right:canvas.width,bottom:canvas.height}}:matteEdgeBackground(pixels.data,canvas.width,canvas.height,Math.max(8,Math.min(80,Number(tolerance)||26)));
 pixels.data.set(result.data);ctx.putImageData(pixels,0,0);
 const b=result.bounds,output=document.createElement("canvas"),out=output.getContext("2d");
 for(const max of [380,320,256,200]){const factor=Math.min(1,max/Math.max(b.right-b.x,b.bottom-b.y));output.width=Math.max(1,Math.round((b.right-b.x)*factor));output.height=Math.max(1,Math.round((b.bottom-b.y)*factor));out.drawImage(canvas,b.x,b.y,b.right-b.x,b.bottom-b.y,0,0,output.width,output.height);for(const q of [.85,.7,.55,.4]){const data=output.toDataURL("image/webp",q);if(data.startsWith("data:image/webp;")&&data.length<=28000)return data;}}
 throw Error("O recorte está muito grande. Envie uma miniatura menor.");
}

// Exporta exclusivamente a célula do modelo na prancha, sem mudar a arte.
export async function originalCanvas(source,atlas,max=1024){
 const image=new Image();if(/^https:\/\//.test(source))image.crossOrigin="anonymous";image.src=source;
 try{await image.decode();}catch{throw Error("Não foi possível ler a imagem. Envie o arquivo local se a URL impedir processamento.");}
 const sw=atlas?image.naturalWidth/atlas.cols:image.naturalWidth,sh=atlas?image.naturalHeight/atlas.rows:image.naturalHeight;
 const sx=atlas?(atlas.index%atlas.cols)*sw:0,sy=atlas?Math.floor(atlas.index/atlas.cols)*sh:0,scale=Math.min(1,max/Math.max(sw,sh));
 const c=document.createElement("canvas");c.width=Math.max(1,Math.round(sw*scale));c.height=Math.max(1,Math.round(sh*scale));
 c.getContext("2d").drawImage(image,sx,sy,sw,sh,0,0,c.width,c.height);return c;
}
export async function canvasCutoutData(canvas){
 // Trim, encode, and keep the original high-res mask available for download.
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
 return optimizeVehicleImage(new File([blob],"render.png",{type:"image/png"}),{compact:true});
}
