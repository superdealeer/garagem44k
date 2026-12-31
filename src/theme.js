import {modernAsset766} from "./presentation/asset-aliases.js";
// Configuração visual, sem HTML/CSS arbitrário. Dados do jogador e ações não são editáveis por tema.
export const SCREENS={
 updates:["Atualizações","Atualizações","Histórico oficial da Garagem 44K","market"],
 detran:["Detran","Detran","Documentação e regularização.","market"],
 workshop:["Oficina e Estética","Oficina e Estética","Preparação e pintura.","market"],
 bank:["Banco 44K & Bolsa","Banco 44K & Bolsa","Patrimônio virtual e crédito.","rank"],collection:["Coleção","Coleção","Exposição de modelos.","market"],pilot:["Meu piloto","Meu piloto","Personalização.","rank"],salvage:["Ferro-velho","Ferro-velho","Restauração de veículos.","market"],investigation:["Investigação","Investigação","Histórico documental.","market"],exhibitions:["Exposições","Exposições","Inscrições e resultados.","events"],empirestaff:["Gestão da equipe","Gestão da equipe","Funcionários e margens.","sales"],magnate:["Ranking Magnata","Ranking Magnata","Patrimônio líquido.","rank"],
 transport:["Entregas","Central de logística","Acompanhe suas aquisições do carregamento à garagem.","market"],sales:["Vendas","Central de vendas","","sales"],chat:["Marketplace","44K Marketplace","Seu navegador interno de negócios, clientes e classificados.","sales"],market:["Mercado","Mercado de veículos","Encontre o próximo ativo da sua concessionária.","market"],stock:["Garagem","Garagem","Organize seus veículos, manutenção e transporte.","market"],auctions:["Leilão","Leilão ao vivo","Lotes exclusivos e veículos de lojistas. Disputas de 80% a 1.500% do valor-base.","auction"],store:["Concessionária","Minha concessionária","Administre caixa, patrimônio, operação e equipe.","sales"],progression:["Evolução","Árvore de evolução","Carreira, tecnologias e expansão da sua concessionária.","events"],rank:["Ranking","Ranking de concessionárias","Competição de 24 horas · cinco melhores sobem; cinco últimos descem.","rank"],events:["Eventos","Eventos & exposições","Desafios para sua concessionária e sorteios de créditos virtuais.","events"],club:["Clube 44K","Clube 44K","Adquira pistões pelo atendimento; resgate os demais benefícios com pistões.","club"],rewards:["Missões","Missões","Sua evolução, suas recompensas.","events"],garage:["Showroom VIP","Showroom VIP","Personalize sua exposição particular.","club"],profile:["Perfil","Perfil de jogador","Sua identidade, patrimônio e coleção.","rank"],favorites:["Favoritos","Meus favoritos","Encontre os modelos curtidos e anuncie procura para jogadores reais.","market"],mail:["Correio","Correio da Garagem","Comunicados, notas de atualização e presentes.","club"],admin:["Administração","Central administrativa","","rank"]
};
export const SECTIONS={
 empireLaunch:{name:"Campanha de expansão",selector:".empire-launch",eyebrow:".eyebrow",title:"h2",description:"p",image:".empire-launch-art",defaults:{}},
 launch:{name:"Próximas estreias",selector:".launch-banner",eyebrow:".eyebrow",title:"h2",description:"p",action:".btn",image:".launch-banner-image",defaults:{eyebrow:"PRÓXIMAS ESTREIAS",description:"Conquiste peças e receba um exemplar no lançamento.",action:"Ver campanhas"}},
 march:{name:"Temporada de março",selector:".march-hero:has(.season-countdown)",eyebrow:".eyebrow",title:"h2",description:"p",action:".btn",image:".march-art",defaults:{eyebrow:"TEMPORADA MARÇO 2027",title:"O futuro chegou à Garagem.",description:"8 lançamentos em 01/03/2027. CarPass antecipa em 15 dias, Passe VIP em 10 dias. Uma unidade de cada modelo aos membros elegíveis no lançamento.",action:"Explorar lançamentos"}},
 career:{name:"Painel da carreira",selector:".career-hero",eyebrow:".eyebrow",defaults:{eyebrow:"CARREIRA 44K"}},
 missions:{name:"Pista de missões",selector:".mission-board-hero",eyebrow:".eyebrow",title:"h2",description:"p",defaults:{eyebrow:"TRILHA DE EVOLUÇÃO",title:"Pista de conquistas 44K",description:"Ganhe XP com vendas, compras e eventos."}},
 profile:{name:"Capa do perfil",selector:".profile-banner",defaults:{}},
 unlocks:{name:"Desbloqueios da carreira",selector:".career-hero + .section-title + .unlock-grid",defaults:{}},
 benefits:{name:"Benefícios do Clube",selector:".promo-banner",title:"h2",description:"p",eyebrow:".eyebrow",defaults:{}},
};
export const THEME_COLORS={bg:"#f3f6fb",sidebar:"#0e1420",panel:"#ffffff",panel2:"#eff4fc",text:"#162035",muted:"#52657d",accent:"#1767ed",accent2:"#1054c4",line:"#dbe3ef",green:"#13845e",red:"#c9364f"};
const clean=(v,n=200)=>String(v??"").trim().slice(0,n);
export function themeImage(v){
 const s=modernAsset766(clean(v,60000));if(!s)return "";
 if(/^assets\/[a-zA-Z0-9_-]+\.(webp|png|jpe?g|svg)$/.test(s)||/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(s)&&s.length<=60000)return s;
 try{const u=new URL(s);if(s.length<=2000&&u.protocol==="https:"&&!u.username&&!u.password)return u.href;}catch{}
 throw Error("Use imagem da biblioteca, WebP otimizado ou URL HTTPS.");
}
export function normalizeTheme(input={}){
 if(!input||typeof input!=="object"||Array.isArray(input))throw Error("Tema inválido.");
 const out={...( ["preview","public","traditional"].includes(input.edition757)?{edition757:input.edition757}:{}),edition756:["preview","public","traditional"].includes(input.edition756)?input.edition756:"preview",colors:{},screens:{},sections:{},labels:{},content:{salvage:{models:[],titles:{}},events:{},pages:{}},brand:clean(input.brand,40),management:clean(input.management,40),progression:clean(input.progression,40),tagline:clean(input.tagline,60),logo:themeImage(input.logo),animation:input.animation!==false,radius:Math.min(30,Math.max(0,Number(input.radius??16)||0))};
 for(const [k,v] of Object.entries(input.colors||{}))if(k in THEME_COLORS){if(!/^#[0-9a-f]{6}$/i.test(v))throw Error("Cor inválida.");out.colors[k]=v;}
 for(const [k,v] of Object.entries(input.screens||{}))if(k in SCREENS)out.screens[k]={nav:clean(v.nav,35),icon:clean(v.icon,8),title:clean(v.title,90),description:clean(v.description,300),action:clean(v.action,55),image:themeImage(v.image),position:["center","left center","right center","center top","center bottom"].includes(v.position)?v.position:"center",height:Math.max(100,Math.min(440,Number(v.height)||158)),hidden:k==="admin"||k==="sales"||k==="mail"?false:v.hidden===true};
 for(const [k,v] of Object.entries(input.sections||{}))if(k in SECTIONS)out.sections[k]={eyebrow:clean(v.eyebrow,80),title:clean(v.title,90),description:clean(v.description,500),action:clean(v.action,55),image:themeImage(v.image),background:themeImage(v.background)};
 const content=input.content||{},salv=content.salvage||{};
 const safeId=k=>typeof k==="string"&&/^[a-zA-Z0-9_:.-]{1,150}$/.test(k)&&!["__proto__","constructor","prototype"].includes(k);
 out.content.salvage={title:clean(salv.title,90),description:clean(salv.description,500),models:[...new Set(Array.isArray(salv.models)?salv.models.filter(safeId):[])].slice(0,4),titles:{}};
 for(const [k,v] of Object.entries(salv.titles||{}).slice(0,100))if(safeId(k))out.content.salvage.titles[k]=clean(v,90);
 for(const [k,v] of Object.entries(content.events||{}).slice(0,100))if(safeId(k)&&v&&typeof v==="object")out.content.events[k]={title:clean(v.title,90),description:clean(v.description,500),image:themeImage(v.image)};
 for(const [k,v] of Object.entries(content.pages||{}))if(Object.hasOwn(SCREENS,k)&&!["market","stock","admin"].includes(k)&&v)out.content.pages[k]={title:clean(v.title,90),description:clean(v.description,500),image:themeImage(v.image)};
 // Static headings/labels keyed by page and original text; never replace dynamic numbers, input values or action IDs.
 for(const [k,v] of Object.entries(input.labels||{}).slice(0,250))if(/^[a-z]+\|[^\n]{1,150}$/.test(k)&&k.split("|")[0] in SCREENS)out.labels[k]=clean(v,150);
 return out;
}
const cssImage=v=>'url("'+themeImage(v).replace(/["\\\n\r]/g,c=>encodeURIComponent(c))+'")';
function replaceText(el,value){if(!el||!value)return;el.textContent=value;}
export function applyTheme(root,raw={},screen=null){
 let t;try{t=normalizeTheme(raw);}catch{t=normalizeTheme();}
 const host=root.matches?.(".workspace,.floating-panel")?root:root.querySelector?.(".workspace")||root;
 const palette=root.closest?.(".studio-preview")||root.ownerDocument?.documentElement||host;
 for(const k of Object.keys(THEME_COLORS)){if(t.colors[k])palette.style.setProperty("--"+k,t.colors[k]);else palette.style.removeProperty("--"+k);}
 palette.style.setProperty("--radius",t.radius+"px");palette.classList.toggle("theme-custom-colors",Object.keys(t.colors).length>0);palette.classList.toggle("theme-reduce-motion",!t.animation);
 for(const nav of root.querySelectorAll?.(".nav-item[data-page]")||[]){const k=nav.dataset.page,v=t.screens[k]||{};nav.hidden=!!v.hidden;if(v.icon)replaceText(nav.querySelector(".nav-icon"),v.icon);if(v.nav)replaceText(nav.querySelector(".nav-label"),v.nav);}
 const groups=root.querySelectorAll?.(".side-section")||[];if(t.management)replaceText(groups[0],t.management);if(t.progression)replaceText(groups[1],t.progression);
 if(t.brand){replaceText(root.querySelector?.(".brand-name"),t.brand);replaceText(root.querySelector?.(".top-brand b"),t.brand);}
 if(t.tagline)replaceText(root.querySelector?.(".brand-tagline"),t.tagline);
 if(t.logo){const logo=root.querySelector?.(".top-brand .logo,.side-brand .logo");if(logo){logo.textContent="";const im=root.ownerDocument.createElement("img");im.src=t.logo;im.alt="";logo.append(im);}}
 const p=screen||host.dataset.screen;if(!p)return;
 const v=t.screens[p]||{},heading=host.querySelector(".page-heading");
 if(v.title)replaceText(heading?.querySelector("h1"),v.title);if(v.action)replaceText(heading?.querySelector(".btn"),v.action);
 if(v.description&&heading){let el=heading.querySelector("p");if(!el){el=root.ownerDocument.createElement("p");heading.querySelector("div")?.append(el);}replaceText(el,v.description);}
 if(v.image)host.style.setProperty("--screen-hero",cssImage(v.image));else host.style.removeProperty("--screen-hero");
 if(heading){if(v.image){heading.style.backgroundImage="linear-gradient(90deg,#101721e8,#10172133),"+cssImage(v.image);heading.style.backgroundSize="cover";heading.style.padding="24px";heading.style.borderRadius=t.radius+"px";}if(v.position)heading.style.backgroundPosition=v.position;if(v.height)heading.style.minHeight=v.height+"px";}
 if(v.nav)replaceText(root.querySelector?.(".breadcrumb-label"),v.nav);
 for(const [k,s] of Object.entries(SECTIONS)){const q=t.sections[k];if(!q)continue;for(const el of host.querySelectorAll(s.selector)){for(const f of ["eyebrow","title","description","action"])if(s[f]&&q[f])replaceText(el.querySelector(s[f]),q[f]);
  if(q.background)el.style.backgroundImage="linear-gradient(90deg,#101721e8,#10172144),"+cssImage(q.background);
  if(q.image&&s.image){const box=el.querySelector(s.image);if(box){box.textContent="";const im=root.ownerDocument.createElement("img");im.className="theme-art";im.src=q.image;im.alt="";box.append(im);}}
 }}
 // Editorial content only; never change event goals, payouts or vehicle IDs.
 const create=(tag,cls,text)=>{const el=root.ownerDocument.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;};
 for(const el of host.querySelectorAll("[data-event-id]")){
  const q=t.content.events[el.dataset.eventId]||t.content.events[el.dataset.eventTemplate];if(!q)continue;
  if(q.title)replaceText(el.querySelector(".event-overlay h2,.split h2"),q.title);
  if(q.description){let desc=el.querySelector(".studio-event-description")||(el.classList.contains("launch-banner")?el.querySelector("p"):null);if(!desc){desc=create("p","studio-event-description");el.querySelector(".event-visual")?.after(desc);}replaceText(desc,q.description);}
  if(q.image){const art=el.querySelector(".event-art,.launch-banner-image");if(art){const im=create("img","theme-art");im.src=q.image;im.alt="";art.replaceChildren(im);}}
 }
 const block=t.content.pages[p];host.querySelector(".studio-content-block")?.remove();
 if(block&&(block.title||block.description||block.image)&&heading){const el=create("section","panel studio-content-block"),copy=create("div");if(block.title)copy.append(create("h2","",block.title));if(block.description)copy.append(create("p","",block.description));el.append(copy);if(block.image){const im=create("img");im.src=block.image;im.alt="";el.append(im);}heading.after(el);}
 for(const el of host.querySelectorAll("h2.section-title,.unlock-grid > .panel > b,.side-section,.mission-track-head > span")){
  const key=p+"|"+el.textContent.trim();if(t.labels[key])el.textContent=t.labels[key];
 }
}
