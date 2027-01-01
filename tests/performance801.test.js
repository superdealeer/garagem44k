import test from "node:test";
import assert from "node:assert/strict";
import {ActionBatch801} from "../src/action-batch801.js";
import {Performance801} from "../src/performance801.js";
import {lotteryBuyBatch801,lotteryBuy767,newDraw767,drawWindow767} from "../src/systems/bank/lottery767.js";
import {newSalvage,salvageParts801,salvageStep} from "../src/systems/salvage/salvage.js";
import {newGame,buyBatch762} from "../src/engine.js";
import {market} from "../src/views.js";
import {getItem} from "../src/catalog.js";
test("8.0.1: five consecutive taps produce one batch; another target remains isolated",async()=>{
 const calls=[],complete=[];
 const q=new ActionBatch801({delay:10000,onComplete:(e,r)=>complete.push(r.count)});
 const args={limit:5,send:async n=>{calls.push(n);return {count:n}},context:{}};
 for(let i=0;i<5;i++)assert(q.add("a",args));
 assert.equal(q.add("a",args),false);assert(q.add("b",args));
 await q.flush("a");await q.flush("b");assert.deepEqual(calls,[5,1]);assert.deepEqual(complete,[5,1]);assert(!q.pending);
});
test("8.0.1: active batch permits bounded trailing clicks, never competing same target",async()=>{
 let resolve;const calls=[],q=new ActionBatch801({delay:10000});
 const args={limit:3,context:{},send:n=>{calls.push(n);return new Promise(r=>resolve=r);}};
 q.add("a",args);const first=q.flush("a");q.add("a",args);q.add("a",args);assert(!q.add("a",args));await q.flush("a");assert.deepEqual(calls,[1]);
 resolve({count:1});await first;const second=q.flush("a");assert.deepEqual(calls,[1,2]);resolve({count:2});await second;assert(!q.pending);
});
test("8.0.1: lottery batch equivalent to individual paid tickets, bounded by funds and cap",()=>{
 const now=Date.now(),a=newGame(),b=structuredClone(a),d=newDraw767(drawWindow767("cash",now)),e=structuredClone(d);
 a.cash=b.cash=160000;const result=lotteryBuyBatch801(d,a,"a",5,false,now,()=>1234);
 for(let i=0;i<3;i++)lotteryBuy767(e,b,"a",false,now,()=>1234);
 assert.equal(result.count,3);assert.equal(result.price,150000);assert.equal(a.cash,10000);assert.deepEqual(d,e);assert.deepEqual(a,b);
 a.cash=1000000;assert.equal(lotteryBuyBatch801(d,a,"a",5,false,now,()=>9).count,2);
 assert.throws(()=>lotteryBuyBatch801(d,a,"a",1,false,now),/Limite/);
 assert.throws(()=>lotteryBuyBatch801(d,a,"a",5,true,now),/Quantidade/);
});
test("8.0.1: restored parts preserve original rounding and stop before assembly",()=>{
 const now=1000000,offer={id:"o",modelId:"v1",base:111111,cost:5555,duration:10000};
 const v=newSalvage(offer,"v",now-100000),w=structuredClone(v);let paid=0,expected=0;
 const a=salvageParts801(v,now,10,()=>true,c=>paid+=c);for(let i=0;i<10;i++)salvageStep(w,now,c=>expected+=c);
 assert.equal(a.count,10);assert.equal(v.phase,1);assert.equal(v.missing,0);assert.equal(paid,expected);assert.deepEqual(v,w);
 assert.throws(()=>salvageParts801(v,now,1,()=>true,()=>{}),/concluída/);
 const x=newSalvage(offer,"x",now-100000);let left=10000;
 const r=salvageParts801(x,now,10,n=>left>=n,n=>left-=n);assert.equal(r.count,3);assert.equal(x.phase,0);
});
test("8.0.1: actual catalog pages have distinct bounded cards",()=>{
 const s=newGame();s.level=100;s.tutorialComplete=true;
 const ids=p=>[...market(s,"all","Todas","",p,false,{},12).matchAll(/data-vehicle-key="market:([^"]+)"/g)].map(x=>x[1]);
 const a=ids(1),b=ids(2);assert.equal(a.length,12);assert.equal(b.length,12);assert(!b.some(x=>a.includes(x)));
});
test("8.0.1: partial batch opt-in retains accepted orders, default retains atomic rollback",()=>{
 const s=newGame();s.tutorialComplete=true;s.level=100;s.cash=1e9;
 const valid=getItem("v1"),blocked={id:"not-a-model",quantity:1};
 const rows=[{id:valid.id,quantity:1},{...blocked}];
 const before=structuredClone(s);assert.throws(()=>buyBatch762(s,rows));assert.deepEqual(s,before);
 const result=buyBatch762(s,rows,{partial:true});assert.equal(result.count,1);assert.equal(result.rows[1].count,0);assert(s.cash<before.cash);
});
test("8.0.1: monitoring separates retry attempts, writes, snapshots and groups",()=>{
 const p=new Performance801();p.read(3);p.attempts+=2;p.transaction(100,true,2);p.transaction(20,false);p.snapshot({metadata:{fromCache:true}});p.snapshot({docChanges:()=>[1,2]});p.group(5,3);
 const r=p.report();assert.equal(r.reads,3);assert.equal(r.writes,2);assert.equal(r.snapshotDocs,2);assert.equal(r.failures,1);assert.equal(r.averageMs,60);assert.equal(r.groupConfirmed,3);
});

test("8.0.1: scoped listeners survive navigation only for actual reserved listings",async()=>{
 const {FirebaseStore}=await import("../src/storage.js");
 const s=new FirebaseStore(),active=new Map(),closed=[],events=[];
 s.user={uid:"player"};s.db={};s.d={
  doc:(_db,c,id)=>({path:c+"/"+id}),
  collection:(_db,c)=>({path:c}),
  query:(c)=>c,orderBy:()=>null,limit:()=>null,where:()=>null,
  onSnapshot:(ref,cb)=>{active.set(ref.path,cb);return()=>{closed.push(ref.path);active.delete(ref.path)}}
 };
 s.watch((kind,value)=>events.push([kind,value]));
 assert.deepEqual([...active.keys()].sort(),["players/player","roles/player","world/current"]);
 s.setTradeScope801({listings:true,offers:true,reservations:["bid","bid"]});
 assert.equal(s.performance801.report().watchers,6);
 s.setTradeScope801({listings:true,offers:true,reservations:["bid"]});assert.equal(closed.length,0);
 active.get("listings/bid")({data:()=>({status:"sold"}),metadata:{fromCache:false}});
 assert.deepEqual(events.at(-1),["reservation801",{id:"bid",status:"sold"}]);
 s.setTradeScope801({reservations:["bid"]});assert(!active.has("listings"));assert(!active.has("offers"));assert(active.has("listings/bid"));
 s.stopWatch();assert.equal(active.size,0);assert.equal(s.performance801.report().watchers,0);
});
