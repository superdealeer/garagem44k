import {RELEASE_LOG} from "./official-2026.js";
export const DEFAULT_UPDATES751=[{id:"755",title:"7.5.5 · Catálogo e academia 44K",description:"91 estreias em intervalos de 24 horas, fichas com fontes verificadas, classificação e progressão reequilibradas e treinamento prático com os menus do jogo."},{id:"754",title:"7.5.4 · Império comercial",description:"Economia por modelo, marca e região, temporadas com objetivos coletivos, especializações de filiais, clientes recorrentes e coleções temáticas. Showroom administrativo, entregas exclusivas e catálogo JSON editável."},{id:"753",title:"7.5.3 · Gestão da rede",description:"Administração por matriz ou filial, entregas selecionadas em massa e calendário de saída de modelos CarPass para o mercado a cada 45 dias."},{id:"752",title:"7.5.2 · Central imersiva",description:"Vendas em modo imersivo, chances estimadas na busca, pedidos VIP persistentes com entrega acompanhada e novas artes originais Street 44K."},{id:"751",title:"7.5.1 · Fluidez e expansão",description:"Central de vendas priorizada, notícias recolhíveis, franquias com aporte controlado, rankings mais vivos, novos carros de eventos e ferramentas administrativas."},{id:"750",title:"7.5.0 · Rede de concessionárias",description:"Filiais independentes, transporte entre unidades e progressão até o nível 100."},...RELEASE_LOG.map(([title,description],i)=>({id:"legacy-"+i,title,description}))];
export const updates751=world=>Array.isArray(world.updates751)?world.updates751:DEFAULT_UPDATES751;
export function updateCards751(world,a,uid){
 const rows=updates751(world).map(x=>({...x})),old=rows.find(x=>x.id===a.id);
 if(a.operation==="deleteUpdate751"){if(!old)throw Error("Card inexistente.");return rows.filter(x=>x.id!==a.id);}
 const title=String(a.title||"").trim(),description=String(a.description||"").trim();if(!title||!description||title.length>100||description.length>3000)throw Error("Título e descrição obrigatórios (100 e 3.000 caracteres).");
 if(a.id&&!old)throw Error("Card inexistente.");
 if(old){Object.assign(old,{title,description});return rows;}
 if(rows.length>=80)throw Error("Limite de 80 cards.");return [{id:uid(),title,description},...rows];
}
