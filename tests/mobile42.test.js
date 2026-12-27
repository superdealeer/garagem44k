import test from "node:test";
import assert from "node:assert/strict";
import {newGame} from "../src/engine.js";
import {market,auctions,shell} from "../src/views.js";
import {filtersPanel,sharedAuctions,adminPage} from "../src/beta-ui.js";
import {listPage,listPager,mobileListSize,filterCount,readFilters} from "../src/list-ui.js";
import {sortVehicles} from "../src/season.js";
import {cars,getItem} from "../src/catalog.js";
test("4.2: filtros nas três páginas são fechados por padrão, com contagem e botão aplicar",()=>{
 for(const scope of ["market","stock","auction"]){
  const h=filtersPanel(scope,{query:"Uno",minPrice:"10000",sort:"year-price"});
  assert.match(h,new RegExp('data-filter-scope="'+scope+'"'));
  assert.match(h,/^<details /);assert.doesNotMatch(h,/<details[^>]*\sopen(?:\s|>)/);
  assert.match(h,/2 ativos/);assert.match(h,/Aplicar filtros/);assert.match(h,/name="query"/);
  assert.match(h,/name="maxPrice"/);
 }
 assert.deepEqual(readFilters({query:"  Uno ",sort:"year-price",minPrice:"-1",unknown:"foo"}),{query:"Uno",sort:"year-price"});
 assert.equal(filterCount({sort:"price-desc",brand:"Fiat"}),2);
});
test("4.2: paginação compacta não perde itens e ajusta página inválida",()=>{
 const rows=Array.from({length:21},(_,i)=>i),size=mobileListSize(true,24);
 assert.equal(size,8);assert.equal(mobileListSize(false,24),24);
 const pages=[1,2,3].flatMap(p=>listPage(rows,p,size).rows);
 assert.deepEqual(pages,rows);const last=listPage(rows,12,size);
 assert.equal(last.current,3);assert.match(listPager(last,"auction-page"),/Página 3 de 3/);
 assert.match(listPager(last,"auction-page"),/Página seguinte|Próxima página/);
});
test("4.2: estoque, mercado e leilão respeitam limite sem remover ações",()=>{
 const s=newGame();s.tutorialComplete=true;s.level=50;
 const original=s.inventory[0];s.inventory=Array.from({length:19},(_,i)=>({...original,id:"mobile-"+i}));
 const stock=market(s,"stock","Todas","",2,false,{},8,8);
 assert.match(stock,/data-quick-disclosure="stock-overview"/);assert.match(stock,/data-filter-scope="stock"/);
 assert.match(stock,/data-action="market-more"/);assert.equal((stock.match(/data-vehicle-key="stock:/g)||[]).length,16);
 assert.match(stock,/data-action="advertise"/);assert.match(stock,/data-action="nav" data-page="transport"/);
 const html=market(s,"all","Todas","",1,false,{},8,8);
 assert((html.match(/data-vehicle-key="market:/g)||[]).length<=8);assert.match(html,/data-action="buy"/);
 const listings=Array.from({length:19},(_,i)=>({id:"bid-"+i,kind:"auction",status:"open",end:Date.now()+86400000,modelId:cars[0].id,uid:"other",price:50000+i}));
 const shared=sharedAuctions(s,{listings},{uid:"me"},{},3,8);
 assert.equal((shared.match(/data-vehicle-key="shared:/g)||[]).length,3);
 assert.match(shared,/data-action="offer-listing"/);
 const auc=auctions(s,"active",false,{},1,8);
 assert.match(auc,/data-filter-scope="auction"/);assert((auc.match(/data-vehicle-key="auction:/g)||[]).length<=8);
 assert.match(shell(s,"stock",stock,"firebase",{uid:"me"},""),/aria-label="Mostrar mais saldos"/);
});
test("4.2: catálogo de estoque resolve o modelo uma vez por unidade",()=>{
 const rows=Array.from({length:100},(_,i)=>({id:i,car:getItem(cars[i%cars.length].id)}));let calls=0;
 const result=sortVehicles(rows,"price-asc",row=>{calls++;return row.car;});
 assert.equal(calls,100);assert.equal(result.length,100);
 assert(result.every((r,i)=>i===0||r.car.price>=result[i-1].car.price));
});
test("4.2: administração mantém navegação e só apresenta formulário da categoria selecionada",()=>{
 const s=newGame(); const html=adminPage(s,"admin",{players:[]},{},"accounts");
 assert.match(html,/Categorias/);assert.match(html,/Localizar conta/);assert.doesNotMatch(html,/data-admin-operation="createVehicle"/);
 assert.match(adminPage(s,"admin",{players:[]},{},"categories"),/data-admin-operation="createSegment"/);
});
