import test from 'node:test';
import assert from 'node:assert/strict';
import {RequestGate,operationKey,OperationTimeout,deadline,revision} from '../src/operation-control.js';
import {FirebaseStore} from '../src/storage.js';
test('toques iguais compartilham execução; tentativa incerta retoma o mesmo recibo',async()=>{
 let finish,firstId,calls=0;const gate=new RequestGate(),key=operationKey('buy',{id:'v1'});
 const first=gate.run(key,id=>{firstId=id;calls++;return new Promise(resolve=>finish=resolve);});
 const duplicate=gate.run(key,()=>{calls++;});assert.equal(duplicate,first);await Promise.resolve();finish('ok');assert.equal(await first,'ok');assert.equal(calls,1);
 let uncertain;await assert.rejects(gate.run(key,id=>{uncertain=id;throw new OperationTimeout();}));assert.notEqual(firstId,uncertain);
 assert.equal(await gate.run(key,id=>id),uncertain);assert(!gate.busy);
});
test('timeout de leitura não prende a fila; resposta obsoleta não retrocede o estado',async()=>{
 await assert.rejects(deadline(new Promise(()=>{}),15),e=>e.uncertain);
 const a=new FirebaseStore();a.user={uid:'p'};assert(a.adoptState({syncRevision:10,cash:200}));assert(!a.adoptState({syncRevision:9,cash:0}));assert.equal(a.state.cash,200);assert.equal(revision(a.state),10);
});
