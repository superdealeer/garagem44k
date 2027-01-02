import {gameNow} from "../../server-clock806.js";
import {elapsedBatchHours,HOUR_MS} from "../../systems/scheduler.js";
import {STAFF_FIRST762} from "../../progression762.js";
// Cargos e salários persistidos sem substituir os IDs de funcionários legados.
export const STAFF_ROLES={
 marketing762:{group:"sales",level:5,wage:3500},taxClerk762:{group:"management",level:50,wage:2700},
 financeSeller750:{group:"sales",level:7,wage:1400},
 buyer74:{group:"acquisition",level:5,wage:1200},
 detailer:{group:"care",level:1,wage:700},mechanic:{group:"care",level:1,wage:550},painter:{group:"care",level:10,wage:900},
 seller:{group:"sales",level:1,wage:850},analyst:{group:"sales",level:1,wage:950},advisor:{group:"sales",level:5,wage:950},seniorSeller:{group:"sales",level:10,wage:1600},
 legal:{group:"management",level:5,wage:650},manager:{group:"management",level:10,wage:1800},director:{group:"management",level:20,wage:2900},
};
export const STAFF_GROUPS={acquisition:"Aquisições",care:"Preparação e oficina",sales:"Comercial e vendas",management:"Gestão e administração"};
export function staffLimit(level,group){
 return group==="acquisition"?(level>=5?1:0):group==="management"?(level>=20?3:level>=10?2:level>=5?1:0):group==="care"?(level>=10?3:level>=1?2:0):level>=10?5:level>=7?4:level>=5?3:level>=1?2:0;
}
export const staffRole=id=>STAFF_ROLES[id];
export const staffWage=(s,id)=>Number(s.empire?.staffWages?.[id]??STAFF_ROLES[id]?.wage??0);
export function staffHappiness(s,id){if(s.staffSlots762&&s.staffSlots762.some(x=>x.role===id)&&!s.staffSlots762.some(x=>x.role===id&&!x.paused&&x.hours<24))return 0;const base=STAFF_ROLES[id]?.wage||1;return Math.round(Math.max(0,Math.min(100,50+(staffWage(s,id)/base-1)*100)));}
export const employed=(s,id)=>(s.staff||[]).includes(id)&&!(s.empire?.staffPaused||[]).includes(id)&&(!s.staffSlots762||s.staffSlots762.some(x=>x.role===id&&!x.paused&&x.hours<24));
export function staffEfficiency(s,id){
 if(!employed(s,id))return 0;
 if(s.staffSlots762){const list=s.staffSlots762.filter(x=>x.role===id&&!x.paused&&x.hours<24),base=STAFF_ROLES[id]?.wage||1;return list.reduce((n,x)=>n+Math.min(1.5,.25+Math.max(0,Math.min(100,50+(x.wage/base-1)*100))*.0125),0);}
 // Gestores satisfeitos coordenam os demais cargos: até 10% a mais de produtividade.
 const coordination=STAFF_ROLES[id]?.group!=="management"?Math.max(0,...["manager","director"].map(k=>employed(s,k)?staffHappiness(s,k)/100:0))*.1:0;
 return Math.min(1.5,(.25+staffHappiness(s,id)*.0125)*(1+coordination));
}
export const salesTeam=s=>["seller","seniorSeller","financeSeller750"].filter(id=>employed(s,id));
export function staffHireBlock(s,id,level){const role=STAFF_ROLES[id];if(!role)return "Cargo inválido.";const required=s.tutorialComplete?(STAFF_FIRST762[id]??role.level):role.level;if(level<required)return "Desbloqueia no nível "+required;const used=(s.staff||[]).filter(k=>STAFF_ROLES[k]?.group===role.group).length;return used>=staffLimit(level,role.group)?"Limite do setor atingido":"";}
export function setStaffWage(s,id,value){const base=STAFF_ROLES[id]?.wage,n=Number(value);if(!base||!(s.staff||[]).includes(id)||!Number.isSafeInteger(n)||n<Math.ceil(base*.5)||n>base*3)throw Error("Salário deve ficar entre 50% e 300% da referência.");(s.empire.staffWages??={})[id]=n;return n;}
export function staffSalePrice(s,id,market,condition,random=.5){const h=staffHappiness(s,id)/100;return Math.round(market*(condition/100)*(1+(.005+.19*h*h)*(.65+.7*Math.max(0,Math.min(1,random)))));}

// Contract slots retain the original role IDs used by the automation engine.
export function staffSlotLimit762(level,id){
 const first=STAFF_FIRST762[id]??STAFF_ROLES[id]?.level??999;
 if(level<first)return 0;
 if(id==="director"||id==="taxClerk762")return 1;
 if(id==="manager")return 1+Number(level>=75)+Number(level>=100);
 if(id==="marketing762")return 1+Number(level>=50)+Number(level>=100);
 const order=Math.max(0,Math.floor((first-15)/3));
 return 1+Number(level>=Math.min(75,50+Math.floor(order/2)*5))+Number(level>=Math.min(100,75+Math.floor(order/2)*5));
}
export function staffSlots762(s,now=gameNow()){
 const list=s.staffSlots762??=[];
 for(const id of s.staff||[])if(!list.some(x=>x.role===id)&&STAFF_ROLES[id])list.push({id:id+"-1",role:id,wage:staffWage(s,id),due:0,hours:0,clock:now,margin:null,model:""});
 return list;
}
export function accrueStaff762(s,now=gameNow()){
 if(!s.ownerUid||!s.tutorialComplete)return;
 for(const x of staffSlots762(s,now)){const hours=elapsedBatchHours(x.clock,now,24-x.hours);if(hours){x.hours+=hours;x.due+=hours*x.wage;s.empire.salaryDue=(s.empire.salaryDue||0)+hours*x.wage;x.clock+=hours*HOUR_MS;}if(x.hours>=24)x.clock=now;}
}
export function staffContract762(s,args,level,now=gameNow()){
 const list=staffSlots762(s,now),role=args.role,one=list.find(x=>x.id===args.id);
 if(args.op==="staffHire762"){
  if(!STAFF_ROLES[role]||list.filter(x=>x.role===role).length>=staffSlotLimit762(level,role))throw Error("Vaga ainda bloqueada.");
  const fee=Number(args.fee);if(!Number.isSafeInteger(fee)||fee<1||s.cash<fee)throw Error("Saldo insuficiente.");
  s.cash-=fee;let i=1;while(list.some(x=>x.id===role+"-"+i))i++;
  list.push({id:role+"-"+i,role,wage:STAFF_ROLES[role].wage,due:0,hours:0,clock:now,margin:null,model:""});if(!s.staff.includes(role))s.staff.push(role);return;
 }
 if(!one)throw Error("Funcionário indisponível.");
 if(args.op==="staffFire762"){if(one.due)throw Error("Quite os salários antes de demitir.");list.splice(list.indexOf(one),1);if(!list.some(x=>x.role===one.role))s.staff=s.staff.filter(x=>x!==one.role);return;}
 const wage=Number(args.wage),margin=args.margin===""?null:Number(args.margin),base=STAFF_ROLES[one.role].wage;if(!Number.isSafeInteger(wage)||wage<Math.ceil(base*.5)||wage>base*3||margin!==null&&(!Number.isFinite(margin)||margin< -100||margin>1500))throw Error("Configuração inválida.");
 one.wage=wage;one.margin=margin;one.model=String(args.model||"").slice(0,100);one.channel=["supplier","marketplace","auction","salvage"].includes(args.channel)?args.channel:"";one.paused=args.paused==="true"||args.paused===true;
}
export function settleStaff762(s,now=gameNow()){for(const x of staffSlots762(s,now)){x.due=0;x.hours=0;x.clock=now;}}
export const staffCanRole762=(s,role,u,price)=>!s.staffSlots762||s.staffSlots762.some(x=>x.role===role&&!x.paused&&x.hours<24&&(!x.model||u.modelId===x.model)&& (x.margin==null||(price-u.cost)/Math.max(1,u.cost)*100>=x.margin));
