import test from "node:test";
import assert from "node:assert/strict";
import {FirebaseStore} from "../src/storage.js";
import {campaignSummary914,campaignStatus914,adPanel903,canReactivate914,adForm903,adDetails914} from "../src/systems/sales/marketing-ui903.js";
import {getItem} from "../src/catalog.js";
test("9.1.4 login separates accepted credentials from a failing game load",async()=>{
 const s=new FirebaseStore(),u={uid:"same-account"};
 let signedOut=0;
 s.configured=true;s.auth={currentUser:u};
 s.a={signInWithEmailAndPassword:async()=>({user:u}),signOut:async()=>{signedOut++;}};
 s.enter=async()=>{throw Object.assign(new Error("Sem acesso ao documento"),{code:"permission-denied"});};
 await assert.rejects(s.login("person@example.test","some-password"),e=>e.gameAccess914===true&&e.code==="permission-denied");
 assert.equal(s.user,u);assert.equal(signedOut,0);
 s.enter=async()=>({state:{ownerUid:u.uid}});assert.equal((await s.enter()).state.ownerUid,u.uid);
 s.a.signInWithEmailAndPassword=async()=>{throw Object.assign(new Error("credentials"),{code:"auth/invalid-credential"});};
 await assert.rejects(s.login("person@example.test","wrong"),e=>e.code==="auth/invalid-credential"&&!e.gameAccess914);
});
test("9.1.4 recovery delegates to Firebase and avoids revealing which e-mail exists",async()=>{
 const s=new FirebaseStore();s.configured=true;s.auth={};let sent;
 s.a={sendPasswordResetEmail:async(_auth,email)=>{sent=email;}};
 assert.equal(await s.resetPassword(" dealer@example.test "),true);assert.equal(sent,"dealer@example.test");
 s.a.sendPasswordResetEmail=async()=>{throw Object.assign(new Error("no such account"),{code:"auth/user-not-found"});};
 assert.equal(await s.resetPassword("dealer@example.test"),true);
});
test("9.1.4 campaign dashboard reports actual spend, leads, refund and active state",()=>{
 const now=Date.now(),a={id:"closed",unitId:"u1",modelId:"v1",asking:8300000,marketing903:true,planId:"custom",closed:true,budget:200000,spent:630,refund903:199370,refunded903:true,listFee:124500,views:2100,leads:2},b={id:"active",unitId:"u2",modelId:"v1",asking:223147,marketing903:true,planId:"portal",cost:7500,views:4500,leads:1,ends:now+50000},p={id:"paused",modelId:"v1",planId:"custom",marketing903:true,paused:true,budget:20000,spent:690};
 assert.deepEqual(campaignSummary914([a,b,p],now),{total:3,active:1,paused:1,leads:3,refunded:199370,invested:8820});
 assert.equal(campaignStatus914(b,now+60000),"closed");
 const state={club:true,ads:[a,b,p],inventory:[{id:"u1",modelId:"v1",condition:100,cost:50000},{id:"u2",modelId:"v1",condition:100,cost:50000}],cash:1e9};
 assert(canReactivate914(state,a,now));assert(!canReactivate914(state,b,now));
 const html=adPanel903(state);assert.match(html,/ad914-art/);assert.match(html,/ad914-summary/);assert.match(html,/ad-reactivate914/);assert.match(html,/ad-details914/);assert.match(html,/ad-control903/);assert.match(html,/8\.300\.000/);
 assert.match(adDetails914(state,p),/Retomar/);
 const form=adForm903(state,state.inventory[0],getItem("v1"),a);assert.match(form,/Confirmar nova campanha/);assert.match(form,/value="custom" selected/);
});
