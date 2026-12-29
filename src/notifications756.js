// Passive, device-local notification inbox. Never mutate the financial/game state.
export const NOTICE_TYPES756={delivery:"Chegada de veículos",sales:"Pontos de venda totalmente recuperados",buys:"Pontos de compra totalmente recuperados",launch:"Novos veículos",event:"Novos eventos",mail:"Correio e comunicados",mission:"Missões disponíveis"};
export const defaults756=()=>Object.fromEntries(Object.keys(NOTICE_TYPES756).map(k=>[k,true]));
export function readNoticeState756(store,uid,branch=""){
 const get=key=>{try{return JSON.parse(store.getItem(key)||"null");}catch{return null;}};
 return {prefs:{...defaults756(),...(get("44k-notice-prefs756:"+uid)||{})},data:get("44k-notice-inbox756:"+uid+":"+branch)||{items:[],seen:[],at:0}};
}
export function saveNoticeState756(store,uid,branch,state){
 try{store.setItem("44k-notice-prefs756:"+uid,JSON.stringify(state.prefs));store.setItem("44k-notice-inbox756:"+uid+":"+branch,JSON.stringify(state.data));}catch{}
}
export function collectNotices756(previous,prefs,snapshot,now){
 const old=previous||{},items=[...(old.items||[])],seen=new Set(old.seen||[]),fresh=[];
 const add=(type,id,title)=>{const key=type+":"+id;if(seen.has(key))return;seen.add(key);if(prefs[type]!==false){const n={id:key,type,title,at:now,read:false};items.unshift(n);fresh.push(n);}};
 for(const d of snapshot.deliveries||[])add("delivery",d.id,d.title);
 if(old.at){
  for(const [type,used] of Object.entries(snapshot.quota||{}))if(old.quota?.[type]>0&&used===0)add(type,now,NOTICE_TYPES756[type]);
  for(const l of snapshot.launches||[])if(l.at>old.at&&l.at<=now)add("launch",l.id,l.title);
  for(const e of snapshot.events||[])if(!old.events?.includes(e.id))add("event",e.id,e.title);
  if(snapshot.mail>(old.mail||0))add("mail",now,"Novas mensagens no correio");
 }
 return {data:{items:items.slice(0,80),seen:[...seen].slice(-500),at:now,quota:snapshot.quota,events:(snapshot.events||[]).map(e=>e.id),mail:snapshot.mail||0},fresh};
}
