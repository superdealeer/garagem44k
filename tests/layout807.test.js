import test from "node:test";
import assert from "node:assert/strict";
import {shell} from "../src/views.js";
import {newGame} from "../src/engine.js";
import {readFileSync} from "node:fs";
const user={uid:"fixture807"};
test("807: every Black Edition department restores content and rail as the only stage children",()=>{
 const s=newGame("Cockpit");s.tutorialComplete=true;s.ownerUid=user.uid;
 for(const page of ["sales","market","stock","bank","salvage","auctions","workshop","detran","events","club","updates","profile","admin","hub758"]){
  const html=shell(s,page,'<section id="fixture807">Conteúdo</section>',"firebase",user,"","admin",0,true);
  assert.match(html,new RegExp('<div class="stage758" data-screen="'+page+'"><main class="content"><section id="fixture807">Conteúdo</section></main><aside class="rail757(?:[ "])'),page);
  assert.doesNotMatch(html,/server-clock806|data-server-clock806|Servidor BRT/,page);
 }
});
test("807: traditional shell also contains no visual server clock; synchronization remains internal",()=>{
 const s=newGame("Tradicional");
 const html=shell(s,"sales","Conteúdo","firebase",user,"",null,0,false);
 assert.match(html,/<main class="content">Conteúdo<\/main>/);
 assert.doesNotMatch(html,/server-clock806|data-server-clock806|Servidor BRT/);
 const app=readFileSync(new URL("../src/app.js",import.meta.url),"utf8");
 const storage=readFileSync(new URL("../src/storage.js",import.meta.url),"utf8");
 assert.match(app,/const now=gameNow\(\);lotteryTick767\(now\)/);
 assert.match(app,/data-countdown/);assert.doesNotMatch(app,/data-server-clock806/);
 assert.match(storage,/async refreshServerClock806/);assert.match(storage,/serverTimestamp\(\)/);
});
