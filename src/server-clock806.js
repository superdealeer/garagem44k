// The only time source for game deadlines. The authoritative anchor is a
// Firestore serverTimestamp, not a client-supplied timestamp or local timezone.
export const CLOCK_ZONE806="America/Sao_Paulo";
export const CLOCK_REFRESH806=8*3600000;
const mono=()=>globalThis.performance?.now?.()??Date.now();
export class ServerClock806 {
 constructor({monotonic=mono,wall=()=>Date.now()}={}){this.mono=monotonic;this.wall=wall;this.anchor=null;this.unavailable=false;}
 update(serverEpoch,sent,ack){
  if(!Number.isFinite(serverEpoch)||!Number.isFinite(sent)||!Number.isFinite(ack)||ack<sent)throw Error("Amostra do relógio inválida.");
  this.anchor={epoch:serverEpoch,mono:(sent+ack)/2,checked:this.mono(),checkedWall:this.wall(),uncertainty:Math.ceil((ack-sent)/2)};this.unavailable=false;
  return this.now();
 }
 now(){return Math.floor(this.anchor?this.anchor.epoch+Math.max(0,this.mono()-this.anchor.mono):this.wall());}
 get synchronized(){return !!this.anchor;}
 get stale(){return !this.anchor||this.mono()-this.anchor.checked>=CLOCK_REFRESH806||Math.abs((this.wall()-this.anchor.checkedWall)-(this.mono()-this.anchor.checked))>60000;}
 status(){return {synced:this.synchronized,stale:this.stale,uncertainty:this.anchor?.uncertainty??null,unavailable:this.unavailable};}
}
export const serverClock806=new ServerClock806();
export const gameNow=()=>serverClock806.now();
const formatter=new Intl.DateTimeFormat("pt-BR",{timeZone:CLOCK_ZONE806,hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});
export const brtClock806=(now=gameNow())=>formatter.format(new Date(now));
