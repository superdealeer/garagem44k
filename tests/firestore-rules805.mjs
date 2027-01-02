// Dedicated isolated security-rule regression; never connect to production.
// Start a fresh Firestore emulator, bound to 127.0.0.1, on port 18081.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {initializeTestEnvironment,assertFails} from "@firebase/rules-unit-testing";
import {doc,getDoc,setDoc,writeBatch} from "firebase/firestore";
import {round762,newCompany762,companyKey762} from "../src/exchange762.js";
import {trade767,orderCost767,governanceFee767} from "../src/systems/bank/exchange767.js";
if(process.env.FIRESTORE_EMULATOR_HOST!=="127.0.0.1:18081")throw Error("Exclusivo do emulador local de teste na porta 18081.");
const env=await initializeTestEnvironment({projectId:"demo-garagem44k-805",firestore:{host:"127.0.0.1",port:18081,rules:readFileSync(new URL("../firestore.rules",import.meta.url),"utf8")}});
const seed=async cb=>env.withSecurityRulesDisabled(ctx=>cb(ctx.firestore()));
const now=Date.now(),round=round762(now),state=(uid)=>({ownerUid:uid,name:"Dealer "+uid,cash:1000000000,inventory:[]});
const company=(id)=>newCompany762(id,round,2);
const player=(uid)=>env.authenticatedContext(uid).firestore();
const transact=async (db,uid,id,n,args={})=>{
 const pref=doc(db,"players",uid),cref=doc(db,"companies762",companyKey762(id,round)),p=(await getDoc(pref)).data(),c=(await getDoc(cref)).data();
 const prior=p.state.cash,receipt=trade767(c,uid,p.state,{op:"buy",quantity:n},Date.now());
 if(args.badDebit)p.state.cash++;
 const batch=writeBatch(db);batch.set(pref,p);batch.set(cref,c);await batch.commit();return {prior,receipt,p,c};
};
try{
 await seed(async db=>{
   await setDoc(doc(db,"world","current"),{maintenance:{enabled:false}});
   for(const uid of ["member","admin"]){await setDoc(doc(db,"players",uid),{state:state(uid),updated:now});}
   await setDoc(doc(db,"roles","admin"),{role:"admin",banned:false});
   for(const id of ["log","bank","workshop","salvage"])await setDoc(doc(db,"companies762",companyKey762(id,round)),company(id));
 });
 const check=async(uid,id)=>{
   const db=player(uid);
   await transact(db,uid,id,99);
   console.log(uid,id,"99% adquirido");
   const before=(await getDoc(doc(db,"companies762",companyKey762(id,round)))).data();
   await assertFails(transact(db,uid,id,1,{badDebit:true}));
   const final=await transact(db,uid,id,1);
   assert.equal(final.c.owners[uid].qty,100);assert.equal(final.c.available,0);
   assert.equal(final.receipt.cost,orderCost767(before,1));
   assert.equal(final.receipt.governance,governanceFee767({...before,available:0}));
   assert.equal(final.p.state.cash,final.prior-final.receipt.cost-final.receipt.governance);
   console.log(uid,id,"100% adquirido com governança, débito íntegro");
 };
 await check("member","log");await check("admin","bank");
 const single=await transact(player("member"),"member","workshop",100);assert.equal(single.c.available,0);console.log("Compra direta de 100% aprovada");
 // Test simultaneous final-share writes and ensure only one succeeds.
 await transact(player("member"),"member","salvage",99);
 const results=await Promise.allSettled([transact(player("member"),"member","salvage",1),transact(player("admin"),"admin","salvage",1)]);assert.equal(results.filter(x=>x.status==="fulfilled").length,1);
 console.log("Disputa da última ação protegida");
 const db=player("member"),slot=Math.floor((Date.now()-10800000)/43200000),stockRef=doc(db,"supplierStock804","v1");
 const data={id:"v1",slot,capacity:36,remaining:35,actor:"member",updatedAt:Date.now()};
 await setDoc(stockRef,data);await setDoc(stockRef,{...data,remaining:34});await assertFails(setDoc(stockRef,{...data,remaining:35}));await assertFails(setDoc(stockRef,{...data,slot:slot+1,remaining:33}));console.log("Slot de estoque e decremento validados");
}finally{await env.cleanup();}
