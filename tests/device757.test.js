import test from "node:test";
import assert from "node:assert/strict";
import {deviceNotify757,devicePermission757} from "../src/systems/device-notifications.js";
test("real device permission gate and service worker API",async()=>{
 const desc=Object.fromEntries(["Notification","navigator","location"].map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
 const set=(k,v)=>Object.defineProperty(globalThis,k,{value:v,configurable:true,writable:true});
 try{
  let calls=[];set("Notification",{permission:"denied"});set("navigator",{serviceWorker:{}});set("location",{href:"https://example.test/game/"});
  const reg={active:{},showNotification:async(...args)=>calls.push(args)};
  assert.equal(await deviceNotify757([{id:"x",title:"Entrega"}],reg),false);assert.equal(calls.length,0);
  Notification.permission="granted";assert.equal(devicePermission757(),"granted");
  assert.equal(await deviceNotify757([{id:"x",title:"Entrega"}],reg),true);
  assert.equal(calls[0][0],"Garagem 44K");assert.equal(calls[0][1].body,"Entrega");assert.equal(calls[0][1].tag,"44k:x");
 }finally{for(const [k,d] of Object.entries(desc))if(d)Object.defineProperty(globalThis,k,d);else delete globalThis[k];}
});
