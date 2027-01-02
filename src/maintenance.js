import {gameNow} from "./server-clock806.js";
// Launch gate: default closed in production, explicit administrator decision reopens it.
export const maintenanceDefault=true;
export const CURRENT_RELEASE="9.1.1";
export const isAdminRole=role=>role==="admin";
export const maintenanceEnabled=(world={},fallback=maintenanceDefault)=>typeof world?.maintenance?.enabled==="boolean"?world.maintenance.enabled:!!fallback;
export const maintenanceBlocked=(world,role,fallback=maintenanceDefault)=>!isAdminRole(role)&&maintenanceEnabled(world,fallback);
export const MAINTENANCE_MESSAGE="Garagem 44K está em manutenção. A equipe está preparando a próxima expansão.";
export function maintenanceConfig(a,now=gameNow(),actor=""){
 return {enabled:a.enabled===true||a.enabled==="true",message:String(a.message||MAINTENANCE_MESSAGE).trim().slice(0,350),updated:now,actor,release:CURRENT_RELEASE};
}
export function assertPlayable(world,role,fallback=false){
 if(maintenanceBlocked(world,role,fallback))throw Error("Jogo em manutenção. Somente administradores podem jogar.");
}
