import test from "node:test";
import assert from "node:assert/strict";
import {normalizeTheme,themeImage} from "../src/theme.js";
import {marketSchedule,marketListed} from "../src/market-schedule.js";
import {makeMail,mailAction,unreadMail} from "../src/mail.js";
import {floatingPage,floatingMarkup} from "../src/floating.js";
test("Tema valida cores e URLs e não permite ocultar vendas, administração ou correio",()=>{
 const t=normalizeTheme({brand:"44K",screens:{sales:{hidden:true},mail:{hidden:true},market:{hidden:true,image:"assets/hero-market.webp"}},colors:{accent:"#ffffff"}});
 assert.equal(t.screens.sales.hidden,false);assert.equal(t.screens.mail.hidden,false);assert.equal(t.screens.market.hidden,true);assert.equal(themeImage(t.screens.market.image),"assets/hero-market.webp");
 assert.throws(()=>themeImage("javascript:alert(1)"));assert.throws(()=>normalizeTheme({colors:{accent:"red"}}));
});
test("Exposição semanal e diária volta a abrir automaticamente, sem mudar ID ou lançamento",()=>{
 const q=marketSchedule({marketMode:"weekly",marketStart:"2027-01-01T12:00",marketEnd:"2027-01-01T16:00"}),c={id:"v1",marketSchedule:q};
 assert(!marketListed(c,q.start-1));assert(marketListed(c,q.start));assert(!marketListed(c,q.end));assert(marketListed(c,q.start+7*86400000));assert.equal(c.id,"v1");
 assert.throws(()=>marketSchedule({marketMode:"daily",marketStart:"2027-01-01T12:00",marketEnd:"2027-01-03T12:00"}));
});
test("Correio respeita calendário e idempotência, painel renderizado com rótulo escapado",()=>{
 const s={},m=makeMail({title:"Teste",body:"Mensagem",type:"Presente"},1000,"mail-1",{pistons:4}),w={mail:[m]};
 assert.equal(unreadMail(w,s,1000),1);const grant=(s,r)=>s.pistons=(s.pistons||0)+r.pistons;mailAction(s,w,m.id,"claimMail",grant,1000);assert.equal(s.pistons,4);assert.throws(()=>mailAction(s,w,m.id,"claimMail",grant,1000));assert.equal(unreadMail(w,s,1000),0);assert(floatingPage("rewards"));assert(floatingPage("club"));assert(!floatingPage("market"));assert(floatingMarkup("mail","<teste>","").includes("&lt;teste&gt;"));
});
