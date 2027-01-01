import test from "node:test";
import assert from "node:assert/strict";
import {splitPlayer803,joinPlayer803,DOMAINS803,enabled803} from "../src/player-storage803.js";
test("8.0.3: ida e volta preserva campos desconhecidos, filiais, saldo e módulos",()=>{
 const state={name:"Matriz",cash:10,inventory:[{id:"v1"}],empire:{salvage:[{id:"p"}],loans:[],mail:[{id:"m"}],strange:{x:1}},history:[1,2],ledger:[],xp:99,transportTrips:[{id:"t"}],branchProfiles750:{"filial-1":{name:"F",cash:4,inventory:[{id:"f"}],empire:{salvage:[{id:"s"}]},strange:[1]}},unknownFuture:{keep:true}};
 const {root,domains}=splitPlayer803(state);
 assert.equal(root.inventory,undefined);assert.equal(root.empire,undefined);assert.equal(root.cash,10);assert.equal(domains.oficina.state.empire.salvage[0].id,"p");assert.equal(domains.veiculos.branches["filial-1"].inventory[0].id,"f");assert.deepEqual(Object.keys(domains),DOMAINS803);
 assert.deepEqual(joinPlayer803(root,domains),state);
 assert.throws(()=>joinPlayer803(root,{...domains,oficina:undefined}),/ausente/);
 assert.equal(enabled803({system70:{storage803Pilots:["abc"]}},"abc"),true);
});
