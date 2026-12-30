import {STAFF_FIRST762} from "./progression762.js";
// Cargos e salários persistidos sem substituir os IDs de funcionários legados.
export const STAFF_ROLES={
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
export function staffHappiness(s,id){const base=STAFF_ROLES[id]?.wage||1;return Math.round(Math.max(0,Math.min(100,50+(staffWage(s,id)/base-1)*100)));}
export const employed=(s,id)=>(s.staff||[]).includes(id)&&!(s.empire?.staffPaused||[]).includes(id);
export function staffEfficiency(s,id){
 if(!employed(s,id))return 0;
 // Gestores satisfeitos coordenam os demais cargos: até 10% a mais de produtividade.
 const coordination=STAFF_ROLES[id]?.group!=="management"?Math.max(0,...["manager","director"].map(k=>employed(s,k)?staffHappiness(s,k)/100:0))*.1:0;
 return Math.min(1.5,(.25+staffHappiness(s,id)*.0125)*(1+coordination));
}
export const salesTeam=s=>["seller","seniorSeller","financeSeller750"].filter(id=>employed(s,id));
export function staffHireBlock(s,id,level){const role=STAFF_ROLES[id];if(!role)return "Cargo inválido.";const required=STAFF_FIRST762[id]??role.level;if(level<required)return "Desbloqueia no nível "+required;const used=(s.staff||[]).filter(k=>STAFF_ROLES[k]?.group===role.group).length;return used>=staffLimit(level,role.group)?"Limite do setor atingido":"";}
export function setStaffWage(s,id,value){const base=STAFF_ROLES[id]?.wage,n=Number(value);if(!base||!(s.staff||[]).includes(id)||!Number.isSafeInteger(n)||n<Math.ceil(base*.5)||n>base*3)throw Error("Salário deve ficar entre 50% e 300% da referência.");(s.empire.staffWages??={})[id]=n;return n;}
export function staffSalePrice(s,id,market,condition,random=.5){const h=staffHappiness(s,id)/100;return Math.round(market*(condition/100)*(1+(.005+.19*h*h)*(.65+.7*Math.max(0,Math.min(1,random)))));}
