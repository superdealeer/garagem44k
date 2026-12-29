import test from "node:test";
import assert from "node:assert/strict";
import {offlineSnapshot757,settleOffline757} from "../src/systems/offline.js";
const H=3600000, t=1700000000000;
const profile=()=>({cash:1000,xp:0,empire:{taxDue:500,collectionTaxDue:100},inventory:[{id:"one",modelId:"v1",condition:90}]});
const cost=(s,u,missing)=>missing*100;
test("offline: migration initializes without retroactive rewards",()=>{const s=profile();let r=settleOffline757(s,offlineSnapshot757(s,t),cost);assert.equal(r,null);assert.equal(s.offline757.lastActiveAt,t);});
test("offline XP counts only full half-hours; 12h gate applies to cash",()=>{const s=profile();s.offline757={lastActiveAt:t};const snapshot=offlineSnapshot757(s,t+11.75*H);s.inventory[0].condition=80;s.empire.taxDue+=1000;const r=settleOffline757(s,snapshot,cost);assert.equal(r.xp,575);assert.equal(r.cash,0);assert.equal(s.cash,1000);});
test("offline 12h: refunds incremental wear and newly assessed IPVA, not old debt; once per account",()=>{const s=profile();s.offline757={lastActiveAt:t};s.branchProfiles750={b:profile()};const snapshot=offlineSnapshot757(s,t+12.5*H);s.inventory[0].condition=80;s.empire.taxDue+=1000;s.branchProfiles750.b.inventory[0].condition=88;s.branchProfiles750.b.empire.collectionTaxDue+=200;const r=settleOffline757(s,snapshot,cost);assert.equal(r.xp,625);assert.equal(r.repair,300);assert.equal(r.ipva,120);assert.equal(s.cash,1350);assert.equal(s.branchProfiles750.b.cash,1070);assert.equal(s.branchProfiles750.b.xp,0);assert.equal(settleOffline757(s,snapshot,cost),null);assert.equal(s.xp,625);});
test("offline: rollback clock cannot move cursor backward",()=>{const s=profile();s.offline757={lastActiveAt:t};assert.equal(settleOffline757(s,offlineSnapshot757(s,t-H),cost),null);assert.equal(s.offline757.lastActiveAt,t);});
import {telemetryEnabled757} from "../src/telemetry756.js";
test("new layout requires explicit public release even if prior theme was public",()=>{
 assert.equal(telemetryEnabled757({edition756:"public"},null,true),false);
 assert.equal(telemetryEnabled757({edition757:"public"},null,true),true);
 assert.equal(telemetryEnabled757({}, "admin",true),true);
 assert.equal(telemetryEnabled757({edition757:"traditional"},"admin",true),false);
});
