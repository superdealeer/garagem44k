import {draft913,liveEntries913,normalizeEvent913,exportEvent913,editDraft913,publishEvent913,resetEvent913,reconcileEventEpoch913,EVENT_STATUS913,validateKind913,eventSize913,signature913} from "./systems/events/studio913.js";
import {CatalogCache911} from "./systems/suppliers/catalog-cache911.js";
import {supplierContractCommand910} from "./systems/suppliers/contracts910.js";
import {config910,plan910,stock910,stockDoc910,validate910,slot910} from "./systems/suppliers/policy910.js";
import {rows910,purchase910,reserve910,remember910,dueRestocks911,migrateRestocks911,reconcileStock911,earlyRestock911} from "./systems/suppliers/stock910.js";
import {bankTransfer900,bankVolume900} from "./systems/bank/account900.js";
import {config900} from "./systems/sales/config900.js";
import {adminOffer900} from "./systems/sales/motor900.js";
import {validateConfig900} from "./systems/sales/config900.js";
import {executeBulk808} from "./bulk-executor808.js";
import {executeLocalBatch806} from "./local-commands806.js";
import {gameNow,serverClock806,CLOCK_REFRESH806} from "./server-clock806.js";
import {stockRows804,stockPlan804,stockState804,stockSlot804,scarcity804,purchaseStock804} from "./supplier-stock804.js";
import {normalizeTaxonomy,canonicalSegment,collectionsFor} from "./vehicle-taxonomy804.js";
import {PlayerStorage803,path803,applyPlayerPatch803,modular803,archiveRef803} from "./player-storage803.js";
import {executeLocalBatch802} from "./local-commands802.js";
import {persistPlayer802,hydrateWorld802} from "./player-persistence802.js";
import {Performance801} from "./performance801.js";
import {advanceEmptyRound769} from "./exchange762.js";
import {editAuctionSchedule769} from "./systems/auctions/house73.js";
import {expediteTimers769} from "./systems/admin/timers769.js";
import {lotteryOperation767} from "./systems/bank/lottery-storage.js";
import {countOperation763} from "./event-counters763.js";
import {localMail} from "./empire.js";
import {updateDebtStreak765} from "./systems/events/event-facts765.js";
import {assertSystem,assertSystems,systemForCommand,systemForExchange,setModuleMaintenance,disabledSystems} from "./systems/registry.js";
import {globalMaintenanceDue,MAINTENANCE_MS} from "./systems/scheduler.js";
import {advanceDetran762,detranAuctionEligible762,poundCost762,detranBlocked762} from "./detran762.js";
import {companyIds762,newCompany762,exchangeQuote762,tradeCompany762,COMPANIES762,round762,companyKey762} from "./exchange762.js";
import {offlineSnapshot757,settleOffline757} from "./systems/offline.js";
import {aggregateEconomy754,setEconomy754} from "./economy754.js";
import {adminDeliveryRows753,adminCompleteDeliveries753} from "./admin-deliveries753.js";
import {updateCards751} from "./updates751.js";
import {ensureBranches,activeProfile,visibleProfile,purchaseBranchTruck,queueBranchTransfer,advanceBranchTrips,publicBranches,transferBranchCash751} from "./branches750.js";
import {normalizeSalesGoal744,settleSalesGoal744} from "./sales-goal744.js";
import {normalizeSchedule744,duration744} from "./event-schedule744.js";
import {normalizeScope,validateStageScopes} from "./event-goals743.js";
import {LEMANS_DEFAULT,LEMANS_IDS} from "./lemans743.js";
import {buyerCan74,buyerDone74,buyerLocal74} from "./buyer74.js";
import {auctionQuote,requiresDelivery,deliveryQuote} from "./transport.js";
import {normalizeBalance73} from "./balance73.js";
import {houseSchedule,shareholderSchedule767,houseStanding,restrictedAuction,activePlayerListing,requireAuctionWindow762,auctionWindow762} from "./house73.js";
import {maintenanceDefault,maintenanceBlocked,maintenanceEnabled,maintenanceConfig,assertPlayable} from "./maintenance.js";
import {advanceLogin,editTrack,claimTrack} from "./event-tracks.js";
import {prepareMilestones,updateMilestones,editMilestone,claimMilestone,milestoneEntries,certifyMilestone763,awardCertifiedMilestones763} from "./milestones763.js";
import {MARKET_NEWS,DISASTERS,MACRO_EVENTS72,vehicleGroups} from "./vehicle-groups.js";
import {initRank64} from "./rank64.js";
import {deadline,OperationTimeout,receiptFor,rememberReceipt,revision} from "./operation-control.js";
import {eventOnly,normalizeStages,exclusiveRewardRegistry,EVENT_METRICS} from "./admin-events.js";
import {normalizeTheme,themeImage} from "./theme.js";
import {makeMail,mailAll,mailAction,processMailVehicles} from "./mail.js";
import {marketSchedule} from "./market-schedule.js";
import {variantConfig,colorConfig} from "./variants.js";
import {normalizeCampaignReward,hasCampaignReward} from "./campaign-rewards.js";
import {makeSegment,changeSegment,customSegments,sceneId,segmentNames,registerClassifications} from "./studio.js";
import {visualPatch} from "./visual-assets.js";
import {makeAnnouncement,retiredTestAnnouncement771} from "./announcements.js";
import { createVehiclePair,CHANNELS,normalizeLaunchCampaign } from "./launches.js";
/* Edição Spark: Authentication + Firestore diretamente, sem Cloud Functions.
   Cliente é responsável pelo motor; Firestore protege UID, papéis e custódia,
   mas não consegue provar que um jogador não modificou seu próprio JS/save. */
import { requireFeature,careerLevel } from "./progression.js";
import { firebaseConfig } from "./firebase-config.js";
import { applyCatalog,getItem,cars,collectibles } from "./catalog.js";
import * as E from "./engine.js";
import { leagueDayKey,dayKey,publicSummary,leagueCuts,leagueRivals,eventTemplates,updateEventBaselines,ensureQuota,metricValue } from "./beta.js";
import { execute,adminEdit,privileged,staffRole,sanitizeName } from "./domain-commands.js";
import { virtualReply } from "./broadcast.js";
import { lotteryWindow,chooseLottery,dailyPot74,lotteryDay74 } from "./lottery.js";
import { reserve,reservations,finalListing,settleReservation,acceptWant } from "./shared-trade.js";
const KEY="garagem44k-v3-tutorial";
export const localGuest=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}};
export const saveGuest=s=>localStorage.setItem(KEY,JSON.stringify(s));
export const removeGuest=()=>localStorage.removeItem(KEY);
const plain=x=>JSON.parse(JSON.stringify(x??null));
const ID=x=>{if(typeof x!=="string"||!x||x.length>128||x.includes("/"))throw Error("Identificador inválido.");return x;};
const int=(x,max=1e12)=>{const n=Number(x);if(!Number.isSafeInteger(n)||n<0||n>max)throw Error("Valor inválido.");return n;};
const eventRewardLookup=(id,kind)=>(kind==="car"?cars:kind==="fragment"?cars.filter(c=>c.category==="Fragmentos"):collectibles).some(c=>c.id===id);
const rewardLookup=(id,kind)=>eventRewardLookup(id,kind)&&(kind!=="car"||!eventOnly(getItem(id)));
const privilegedReward754=(a,role,explicit=false)=>({...normalizeCampaignReward(a,role==="admin"?eventRewardLookup:rewardLookup),...(role==="admin"&&(!explicit||a.adminOverride754===true||a.adminOverride754==="true")?{adminOverride754:true}:{})});
const adminRewardOverrides754=(next,input,role)=>{if(role!=="admin")return next;const enabled=x=>x?.adminOverride754===true||x?.adminOverride754==="true";if(enabled(input))next.adminOverride754=true;for(let i=0;i<(next.stages||[]).length;i++){const r=next.stages[i],src=input.stages?.[i];if(enabled(src?.reward))r.reward.adminOverride754=true;for(let j=0;j<(r.conditions||[]).length;j++)if(enabled(src?.conditions?.[j]?.reward))r.conditions[j].reward.adminOverride754=true;}return next;};
const publicSignature754=summary=>{const raw=JSON.stringify(summary,(k,v)=>["updated","wealth"].includes(k)?undefined:v);let a=2166136261,b=0;for(let i=0;i<raw.length;i++){a=Math.imul(a^raw.charCodeAt(i),16777619);b=Math.imul(b+raw.charCodeAt(i),31);}return a+":"+b+":"+raw.length;};
const eventRegistry743=world=>{const r={...(world.eventExclusiveAwards||{})};for(const e of world.events||[])for(const award of [e,...(e.stages||[]).flatMap(t=>[t.reward,...(t.conditions||[]).map(c=>c.reward)])])if(award?.carId&&eventOnly(getItem(award.carId)))r[award.carId]??=e.id;for(const id of LEMANS_IDS)r[id]??="template-lemans";return r;};
const canonical=x=>JSON.stringify(x,(_k,v)=>v&&typeof v==="object"&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
class BackgroundDeferred extends Error {}
const notBanned=r=>{if(r?.banned)throw Error("Conta suspensa.");};
function prepare(s,w,now){
  s.supplierConfig910=w.system70?.supplierConfig910||{};s.supplier910Enabled=config910(s).enabled&&s.tutorialComplete; s.salesConfig900=w.system70?.salesConfig900||{};s.stock804Enabled=w.system70?.stock804Enabled===true;s.lottery767Active=!!w.lottery767Active;s.auctionSchedule769=w.system70?.auctionSchedule769||null;s.marketClock769=w.system70?.marketClock769||null;s.pausedSystems764=Object.entries(disabledSystems(w)).filter(([,v])=>v.paused===true).map(([id])=>id);initRank64(s);reconcileEventEpoch913(s,w,now,metricValue);advanceLogin(s,now);setEconomy754(w.leagueCuts?._economy754);applyCatalog(now,w.catalog||{},true);s.salesGoalSettings744=w.salesGoal744||{};s.adminEvents=w.events||[];s.eventRewardOverrides=w.eventRewardOverrides||{};s.launchCampaigns=w.launchCampaigns||{};s.missionRewards=w.missionRewards||{};s.salvageSettings=w.theme?.content?.salvage||{};E.migrate(s,now);updateDebtStreak765(s,now);updateEventBaselines(s,now);prepareMilestones(s,milestoneEntries(w),now,metricValue);reservations(s);return s;
}
class FirebaseStore {
 maintenanceFallback=false; publicMaintenance=null; mode="firebase-spark";user=null;role=null;world={};state=null;online=false;configured=false;
 clockTask806=null;clockOwner806=null;clockProbe806=-Infinity;
 catalogCache911=new CatalogCache911();playerStorage803=new PlayerStorage803(this);queue=Promise.resolve();unsubs=[];tradeWatch801=new Map();performance801=new Performance801();lastClock=0;syncTask=null;foreground=0;foregroundEpoch=0;lastPassiveSync=0;transactionTimeout=18000;session=0;rankCache=null;rankTask=null;
 async init(){
  const {enabled,emulator,...config}=firebaseConfig;
  if(!enabled||!config.apiKey||!config.projectId)return null;
  this.maintenanceFallback=maintenanceDefault&&!emulator;
  // SDK oficial Firebase 12.6.0 servido junto ao site: evita falha de CDN externa.
  const base="./vendor/firebase/";
  const [app,auth,db]=await Promise.all(["app","auth","firestore"].map(x=>import(base+"firebase-"+x+".js")));
  this.a=auth;this.d=db;this.app=app.initializeApp(config);this.auth=auth.getAuth(this.app);this.db=db.getFirestore(this.app);
  if(emulator){auth.connectAuthEmulator(this.auth,"http://127.0.0.1:9099");db.connectFirestoreEmulator(this.db,"127.0.0.1",8081);}
  this.configured=true;this.maintenanceFallback=maintenanceDefault&&!emulator;try{const cache=localStorage.getItem("44k-player-count");if(cache!==null)this.publicPlayerCount=Number(cache);}catch{}
  await new Promise((resolve,reject)=>{const un=auth.onAuthStateChanged(this.auth,u=>{un();this.user=u;resolve();},reject);});if(!this.user){try{const d=await deadline(this.d.getDoc(this.doc("publicStats","players")),1000);if(d.exists())this.publicPlayerCount=d.data()?.count;}catch{}}await this.refreshAccess();return this.user;
 }
 async refreshServerClock806(force=false){
  if(!this.user||!this.d?.serverTimestamp||!this.d?.setDoc||!this.d?.getDocFromServer)return false;
  const uid=this.user.uid,session=this.session,now=performance.now();
  if(this.clockTask806)return this.clockTask806;
  if(!force&&this.clockOwner806===uid&&!serverClock806.stale)return true;
  // With previous rules, avoid repeated denied requests on each action.
  if(!force&&this.clockOwner806===uid&&now-this.clockProbe806<600000)return false;
  this.clockOwner806=uid;this.clockProbe806=now;
  const ref=this.doc("serverClock806",uid);
  const task=(async()=>{try{
   const sent=performance.now();
   await deadline(this.d.setDoc(ref,{at:this.d.serverTimestamp()}),5000);
   const ack=performance.now();
   this.performance801.writes++;
   const snap=await deadline(this.d.getDocFromServer(ref),5000);this.performance801.read();
   if(this.user?.uid!==uid||this.session!==session)return false;
   const at=snap.data()?.at?.toMillis?.();serverClock806.update(at,sent,ack);return true;
  }catch(e){if(this.user?.uid===uid&&this.session===session)serverClock806.unavailable=true;return false;}
  })().finally(()=>{if(this.clockTask806===task)this.clockTask806=null;});
  this.clockTask806=task;return task;
 }
 async refreshAccess(){
  if(!this.configured)return false;
  if(this.user){const uid=this.user.uid,session=this.session;if(this.state?.ownerUid&&this.state.ownerUid!==uid)this.state=null;const fresh=(c,i)=>this.d.getDocFromServer?deadline(this.d.getDocFromServer(this.doc(c,i)),8000):this.get(c,i);const [role,w]=await Promise.all([fresh("roles",this.user.uid),fresh("world","current")]);if(this.user?.uid!==uid||this.session!==session)throw Error("Sua sessão mudou. Entre novamente.");notBanned(role.data());this.role=role.data()?.role||null;const hydrated=await this.catalogCache911.hydrate(w,ref=>fresh("worldCatalog911",ref.id),this.doc("worldCatalog911","current"));if(this.user?.uid!==uid||this.session!==session)throw Error("Sua sessão mudou. Entre novamente.");this.world=hydrated.data()||{};}
  else {try{const p=await deadline(this.d.getDocFromServer(this.doc("publicStats","maintenance")),1800);this.publicMaintenance=p.data()||null;}catch{this.publicMaintenance=null;}}
  return this.blocked();
 }
 blocked(){return this.user?maintenanceBlocked(this.world,this.role,this.maintenanceFallback):maintenanceEnabled({maintenance:this.publicMaintenance},this.maintenanceFallback);}
 async enter(name){if(await this.refreshAccess())return {maintenance:true,role:this.role,world:this.world,state:null};if(this.role==="admin"&&this.maintenanceFallback&&typeof this.world.maintenance?.enabled!=="boolean"){await this.adminOperation({operation:"maintenance",enabled:true});}return this.command("init",name?{name}:{});}
 check(){if(!this.configured)throw Error("Firebase ainda não configurado.");if(!this.user)throw Error("Entre na sua conta.");}
 doc(c,i){return this.d.doc(this.db,c,ID(i));}
 col(c){return this.d.collection(this.db,c);}
 auto(c){return this.d.doc(this.col(c));}
 async get(c,i){const read=async ref=>{this.performance801.read();return deadline(this.d.getDoc(ref),8000,"Não foi possível consultar o servidor. Verifique a conexão e tente novamente.");};const snap=await read(this.doc(c,i));return c==="players"?(await this.playerStorage803.hydrate(snap,read)).snapshot:c==="world"&&i==="current"?this.catalogCache911.hydrate(snap,read,this.doc("worldCatalog911","current")):snap;}
 async stockQuote910(model){this.check();const c=getItem(model);if(!c)throw Error("Veículo indisponível.");const p=plan910(c,this.state),snap=await this.get("supplierStock910",p.id),q=stock910(c,snap.data(),this.state,gameNow());q.known911=snap.exists()&&snap.data()?.slot===q.slot;q.known=true;remember910(this.user.uid,q);return q;}
 async stockQuote804(model){this.check();const c=getItem(model);if(!c)throw Error("Veículo indisponível.");const plan=stockPlan804(c),snap=await this.get("supplierStock804",plan.id),q=stockState804(c,snap.data(),gameNow());return {...q,scarcity:scarcity804(q)};}
 async historyPage803(before=null,branch=this.activeBranch750||""){
  this.check();const d=this.d,uid=this.user.uid,ref=d.collection(this.db,"players",uid,"history803");
  const q=d.query(ref,d.where("branch","==",branch||"matriz"),d.orderBy("rev","desc"),d.limit(1),...(before==null?[]:[d.startAfter(before)]));
  const snap=await deadline(d.getDocs(q),8000);this.performance801.read(Math.max(1,snap.docs.length));
  const doc=snap.docs[0];return doc?{rows:doc.data().rows||[],next:doc}: {rows:[],next:null};
 }

 tx(fn){
  const expires=performance.now()+this.transactionTimeout,uid=this.user?.uid,session=this.session,started=performance.now(),metrics=this.performance801;let expired=false,committedWrites=0,committedCallbacks=[],callbackMs=0;
  const guard=()=>{if(expired||performance.now()>=expires||(uid!==this.user?.uid||session!==this.session))throw new OperationTimeout();};
  const work=this.d.runTransaction(this.db,async tx=>{
   guard();metrics.attempts++;const start=performance.now(),loaded=new Map(),afterCommit=[];let writes=0,world=this.world||{},reading=0,readStart=0,readWall=0;
   const rawGet=async ref=>{metrics.read();if(reading++===0)readStart=performance.now();try{return await tx.get(ref);}finally{if(--reading===0)readWall+=performance.now()-readStart;}};
   const raw={get:rawGet,set:(...args)=>{writes++;return tx.set(...args);},update:(...args)=>{writes++;return tx.update(...args);},delete:(...args)=>{writes++;return tx.delete(...args);}};
   const catalogPatch=(ref,value)=>{
    if(ref.path!=="world/current"||!Object.hasOwn(value,"catalog")||!world.catalogRef911)return value;
    const version=world.catalogRef911+1;
    raw.set(this.doc("worldCatalog911","current"),{version,catalog:value.catalog});
    const {catalog,...patch}=value;world={...world,catalog,catalogRef911:version};
    afterCommit.push(()=>{if(!this.catalogCache911.entry||this.catalogCache911.entry.version<=version)this.catalogCache911.entry={version,catalog};});
    return {...patch,catalogRef911:version};
   };
   const measured={
    get:async ref=>{let snap=await rawGet(ref);if(ref.path==="world/current"){snap=await this.catalogCache911.hydrate(snap,rawGet,this.doc("worldCatalog911","current"));world=snap.data()||{};}const target=path803(ref);if(!target)return snap;const hyd=await this.playerStorage803.hydrate(snap,rawGet);loaded.set(target,hyd);return hyd.snapshot;},
    set:(ref,value,...args)=>{const target=path803(ref);if(target&&value?.state&&this.playerStorage803.write(raw,ref,value.state,loaded.get(target),world,value.updated||gameNow(),afterCommit))return;return raw.set(ref,catalogPatch(ref,value),...args);},
    update:(ref,value,...args)=>{const target=path803(ref);if(target&&loaded.has(target)){const l=loaded.get(target);if(modular803(l.raw)||world.system70?.storage803Enabled||world.system70?.storage803Pilots?.includes(target)){const next=applyPlayerPatch803(l,value);if(this.playerStorage803.write(raw,ref,next.state,l,world,next.updated||gameNow(),afterCommit))return;}}return raw.update(ref,catalogPatch(ref,value),...args);},
    persist803:(ref,state,now)=>this.playerStorage803.write(raw,ref,state,loaded.get(path803(ref)),world,now,afterCommit),
    afterCommit:fn=>afterCommit.push(fn),delete:raw.delete
   };
   try{const result=await fn(measured);guard();committedWrites=writes;committedCallbacks=afterCommit;return result;}
   finally{const elapsed=performance.now()-start;callbackMs+=elapsed;metrics.phase803("read",readWall);metrics.phase803("process",Math.max(0,elapsed-readWall));}
  },{maxAttempts:3});
  return deadline(work,this.transactionTimeout).then(r=>{if(uid===this.user?.uid&&session===this.session)for(const f of committedCallbacks)f();metrics.phase803("commit",Math.max(0,performance.now()-started-callbackMs));metrics.transaction(performance.now()-started,true,committedWrites);return r;},e=>{expired=true;metrics.transaction(performance.now()-started,false);throw e;});
 }
 adoptState(state,uid=this.user?.uid){if(!state||!uid||uid!==this.user?.uid||state.ownerUid&&state.ownerUid!==uid)return false;if(this.rootState750?.ownerUid===uid&&revision(state)<revision(this.rootState750))return false;if(this.rootState750?.ownerUid!==uid)this.activeBranch750="";this.rootState750={...state,ownerUid:uid};if(this.activeBranch750&&!state.branchProfiles750?.[this.activeBranch750])this.activeBranch750="";this.state=hydrateWorld802(visibleProfile(this.rootState750,this.activeBranch750),this.world);this.state.pausedSystems764=Object.entries(disabledSystems(this.world)).filter(([,v])=>v.paused===true).map(([id])=>id);return true;}
 async selectBranch750(id=""){this.check();if(this.foreground)throw Error("Aguarde a operação atual.");if(id&&!this.rootState750?.branchProfiles750?.[id])throw Error("Filial indisponível.");const previous=this.activeBranch750;this.activeBranch750=id;try{const r=await this.command("init",{switch751:true});return r;}catch(e){this.activeBranch750=previous;if(this.rootState750)this.adoptState(this.rootState750);throw e;}}
 
 async register(email,password,name){
  if(!this.configured)throw Error("Configure o Firebase antes de criar contas.");
  if(this.blocked())throw Error("Cadastros fechados durante a manutenção.");const label=sanitizeName(typeof name==="string"?name:name?.name);
  try{this.user=(await this.a.createUserWithEmailAndPassword(this.auth,email.trim(),password)).user;}catch(e){if(e.code!=="auth/email-already-in-use")throw e;this.user=(await this.a.signInWithEmailAndPassword(this.auth,email.trim(),password)).user;}
  try{if(this.a.updateProfile)await this.a.updateProfile(this.user,{displayName:label});return await this.enter(label);}
  catch(e){this.stopWatch();e.gameAccess914=true;throw e;}
 }
 async google(link=false){
  if(!this.configured)throw Error("Firebase não configurado.");
  const provider=new this.a.GoogleAuthProvider();
  const result=link&&this.user?await this.a.linkWithPopup(this.user,provider):await this.a.signInWithPopup(this.auth,provider);
  this.user=result.user;
  let r;try{r=await this.enter(this.user.displayName||"Minha Garagem");}catch(e){this.stopWatch();e.gameAccess914=true;throw e;}if(r.maintenance)return r;
  if(this.user.providerData?.some(p=>p.providerId==="google.com")&&!r.state.googleLinkedReward)return this.command("googleLink",{});
  return r;
 }
 async login(email,password){
  if(!this.configured)throw Error("Configure o Firebase antes de entrar.");
  const signed=(await this.a.signInWithEmailAndPassword(this.auth,email.trim(),password)).user;
  if(this.user?.uid!==signed.uid){this.session++;this.stopWatch();this.state=null;this.rootState750=null;this.activeBranch750="";this.role=null;this.world={};this.playerStorage803.clear();this.queue=Promise.resolve();this.foreground=0;this.rankCache=null;this.rankTask=null;this.clockOwner806=null;}
  this.user=signed;
  try{return await this.enter();}catch(e){this.stopWatch();e.gameAccess914=true;throw e;}
 }
 async resetPassword(email){
  if(!this.configured)throw Error("Firebase indisponível.");
  const address=String(email||"").trim();if(!address)throw Error("Informe seu e-mail.");
  try{await this.a.sendPasswordResetEmail(this.auth,address);}catch(e){if(!["auth/user-not-found","auth/invalid-credential"].includes(e?.code))throw e;}
  return true;
 }
 enqueue(fn){const uid=this.user?.uid,session=this.session,queuedAt=performance.now();this.foreground++;this.foregroundEpoch++;const p=this.queue.catch(()=>{}).then(()=>{if(uid!==this.user?.uid||session!==this.session)throw Error("Sua sessão mudou. Entre novamente.");if(typeof navigator!=="undefined"&&navigator.onLine===false)throw Error("Sem conexão. Reconecte para continuar.");this.performance801.phase803("queue",performance.now()-queuedAt);return fn();}).finally(()=>{if(session===this.session)this.foreground=Math.max(0,this.foreground-1);});this.queue=p;return p;}
 background(fn){if(this.syncTask)return this.syncTask;const p=Promise.resolve().then(fn).finally(()=>{if(this.syncTask===p)this.syncTask=null;});this.syncTask=p;return p;}
 writePlayer(tx,uid,s,now,root=s,before=null){s.ownerUid=uid;advanceDetran762(s,now);E.settleAdminEvents(s,now);E.grantLaunchRewards(s,now);settleSalesGoal744(s,cars,(car,target)=>{E.deliverGrant(s,car,"Meta de vendas",now);},now);advanceDetran762(s,now);ensureBranches(root,E.newGame,now);advanceBranchTrips(root,now);root.ownerUid=uid;updateDebtStreak765(s,now);updateMilestones(s,now,metricValue);if(this.user?.uid===uid){const registered=Date.parse(this.user.metadata?.creationTime||"");if(Number.isFinite(registered))root.registeredAt763=registered;root.verified763=this.user.emailVerified===true;root.googleLinked802=this.user.providerData?.some(p=>p.providerId==="google.com")===true;}root.syncRevision=revision(root)+1;const safe=plain(root);delete safe.uiRole;for(const p of Object.values(safe.branchProfiles750||{})){delete p.uiRole;delete p.exhibitionPeers;for(const k of ["salesGoalSettings744","adminEvents","eventRewardOverrides","launchCampaigns","missionRewards","salvageSettings"]){if(s[k]!==undefined)safe[k]=plain(s[k]);delete p[k];}}const summary={...publicSummary(safe,uid,now),branches750:publicBranches(safe,uid,publicSummary,now)},signature=publicSignature754(summary);if(safe.publicWrite754?.signature!==signature||now-(safe.publicWrite754?.at||0)>=900000){safe.publicWrite754={signature,at:now};tx.set(this.doc("leaderboard",uid),summary);}return persistPlayer802(tx,this.doc("players",uid),safe,now,before);}
 async listClubs70(){this.check();if(this.blocked())throw Error("Jogo em manutenção.");const d=this.d,snap=await deadline(d.getDocs(d.query(this.col("clubs70"),d.limit(30))),5000);const rows=snap.docs.map(doc=>({id:doc.id,...doc.data()}));const own=this.state?.expansion70?.clubId;if(own&&!rows.some(x=>x.id===own)){const c=await this.get("clubs70",own);if(c.exists())rows.unshift({id:own,...c.data()});}if(own){const club=rows.find(x=>x.id===own);if(club){try{const [detail,messages,contributions]=await deadline(Promise.all([d.getDoc(d.doc(this.db,"clubs70",own,"details","profile")),d.getDocs(d.query(d.collection(this.db,"clubs70",own,"messages"),d.orderBy("at","desc"),d.limit(30))),d.getDocs(d.collection(this.db,"clubs70",own,"contributions"))]),5000);club.details=detail.data()||{};club.messages=messages.docs.map(x=>x.data()).reverse();club.contributions=contributions.docs.filter(x=>club.members?.[x.id]).map(x=>({uid:x.id,...x.data()}));}catch{club.extrasUnavailable=true;}}}return rows;}
 async profile(uid){this.check();const [owner,branch]=uid.split("~");const snap=await this.get("leaderboard",owner);if(!snap.exists())throw Error("Perfil indisponível.");const p=snap.data();if(!branch)return p;const b=p.branches750?.find(x=>x.uid===uid);if(!b)throw Error("Filial indisponível.");return b;}
 async rank(fresh=false){if(!this.user)return [];const uid=this.user.uid,session=this.session;
  if(!fresh&&this.rankCache?.uid===uid&&gameNow()-this.rankCache.at<900000)return this.rankCache.rows;
  if(this.rankTask)return this.rankTask;const d=this.d,task=deadline(d.getDocs(this.col("leaderboard")),5000,"Ranking temporariamente indisponível.").then(s=>{this.performance801.read(Math.max(1,s.docs.length));const rows=s.docs.map(x=>x.data());if(this.publicPlayerCount!==rows.length&&this.d.setDoc){this.d.setDoc(this.doc("publicStats","players"),{count:rows.length,updated:gameNow()}).catch(()=>{});}this.publicPlayerCount=rows.length;try{localStorage.setItem("44k-player-count",String(rows.length));}catch{}if(this.user?.uid===uid&&this.session===session)this.rankCache={uid,at:gameNow(),rows};return rows;}).finally(()=>{if(this.rankTask===task)this.rankTask=null;});this.rankTask=task;return task;
 }
 // Relógio compartilhado: só um cliente vence a transação de cada rodada.
 // Sem jogadores conectados, a próxima abertura recupera a rodada pendente.
 async worldPulse(now,guard=()=>{}){
  guard();if(!globalMaintenanceDue(this.lastClock,now))return;const uid=this.user?.uid;
  const worldRef=this.doc("world","current"),old=(await deadline(this.d.getDoc(worldRef),4000)).data()||{};
  guard();const day=leagueDayKey(now),draw=lotteryWindow(now),slot=Math.floor(now/300000);
  const needsCut=old.leagueDay!==day,needsDraw=!old.lottery767Active&&old.lastDraw!==draw;
  if(!needsCut&&!needsDraw){this.lastClock=now;return;}
  const players=needsCut||needsDraw?await this.rank(true):[];
  guard();if(uid!==this.user?.uid)return;
  const winnerRef=this.doc("lotteryDraws","draw-"+draw);
  await this.tx(async tx=>{
    guard();const w=(await tx.get(worldRef)).data()||{},patch={};guard();
    // O relógio de corte é calculado com o último período de cada resumo.
    if(w.leagueDay!==day&&needsCut){
      const previousTime=Date.parse(day+"T00:00:00-03:00")-1,previousDay=leagueDayKey(previousTime);
      const prior=players.map(p=>({...p,league:p.roundDay===previousDay?p.league:p.previousRound?.league??p.league,roundScore:p.roundDay===previousDay?p.roundScore:p.previousRound?.day===previousDay?p.previousRound.score:0}));
      patch.leagueDay=day;patch.leagueCuts={...leagueCuts(prior),_economy754:aggregateEconomy754(players,now)};
    }
    let prize=null;
    if(w.lastDraw!==draw&&needsDraw){
      const pot=dailyPot74(w,now);patch.lastDraw=draw;patch.lotteryPot=pot;const pick=chooseLottery(players,pot);
      if(pick?.prize){const winner=players.find(p=>p.uid===pick.uid);prize={...pick,draw,claimed:false,name:winner.name,at:now};patch.lotteryPot=Math.max(0,pot-pick.prize);patch.lastWinner={name:winner.name,prize:pick.prize,percentage:pick.percentage,at:now};}
    }
    if(Object.keys(patch).length)tx.set(worldRef,patch,{merge:true});
    if(prize)tx.set(winnerRef,prize);
  });
  this.lastClock=now;
 }
 async pendingPrizes(uid){const d=this.d;const list=await deadline(d.getDocs(d.query(this.col("lotteryDraws"),d.where("uid","==",uid),d.where("claimed","==",false),d.limit(20))),4000);this.performance801.read(Math.max(1,list.docs.length));return list.docs.map(x=>x.ref);}
 command(command,args={}){
  this.check();const uid=this.user.uid,session=this.session,branch=this.activeBranch750||"";
  if(command==="empire"&&["lotteryRefresh767","lotteryBuy767","lotteryClaim767","lotteryResolve767"].includes(args.op))return this.enqueue(async()=>{await this.refreshServerClock806();return lotteryOperation767(this,args,branch);});
  if(command==="empire"&&["marketRefresh762","marketBuy762","marketClaim762","marketInit762","marketClose762","marketTake767","marketGovernance767"].includes(args.op))return this.enqueue(async()=>{await this.refreshServerClock806();return this.marketOperation762(args,branch);});
  const run=async()=>{
   await this.refreshServerClock806();const now=gameNow();if(this.user?.uid!==uid||this.session!==session)throw Error("Sua sessão mudou.");assertPlayable(this.world,this.role,this.maintenanceFallback);
   // Only passive reconciliation and entry perform global queries. User actions
   // still validate fresh role, world, player, custody and receipts atomically.
   const passive=command==="sync",recon=command==="reconcile911",maintenance=passive||command==="init",epoch=this.foregroundEpoch;
   const guard=()=>{if(this.user?.uid!==uid||this.session!==session)throw Error("Sua sessão mudou.");if((passive||recon)&&(this.foreground||this.foregroundEpoch!==epoch))throw new BackgroundDeferred();};
   try{
   guard();let prizes=[],prizesChecked=false,peers=[],peersChecked=false,preview=this.state?.ownerUid===uid&&((this.state.branchId750||"")===branch)?this.state:null;
   if(passive){
    // Entry needs the existing exhibition history; gameplay never waits on rank.
    const loadPreview=command==="init"&&!preview?this.get("players",uid).then(x=>x.data()?.state).catch(()=>null):Promise.resolve(preview);
    const pulse=deadline(this.worldPulse(now,guard),command==="init"?2200:1200).catch(e=>{if(!(e instanceof BackgroundDeferred))console.warn("Relógio compartilhado:",e.message);});
    preview=await loadPreview;guard();
    const rankTask=preview?.empire?.exhibitions?.some(x=>!x.done&&x.start+1800000<=now)?deadline(this.rank(),1000).then(rows=>{peers=rows;peersChecked=true;}).catch(e=>console.warn("Exposições:",e.message)):Promise.resolve();
    // Claim only after pulse had the opportunity to produce the current draw.
    await pulse;guard();
    const prizeTask=command==="init"||now-(this.lastPrizeCheck||0)>=MAINTENANCE_MS?deadline(this.pendingPrizes(uid),1200).then(rows=>{prizes=rows;prizesChecked=true;}).catch(e=>console.warn("Sorteio:",e.message)):Promise.resolve();
    await Promise.all([prizeTask,rankTask]);guard();
   }
   const milestoneRows=command==="milestoneClaim763"?await this.rank(true):[];guard();
   const r=await this.tx(async tx=>{
    guard();
    // Prefetch known custody references in the first read wave. Cached IDs are
    // merely hints: the fresh player document determines what is settled.
    const hintedIds=[...new Set((preview?.sharedReservations||[]).map(r=>r.listingId))].filter(id=>typeof id==="string"&&id.length&&id.length<=128&&!id.includes("/")).slice(0,20);
    const [p,roleSnap,w,hintedLots,rewards]=await Promise.all([tx.get(this.doc("players",uid)),tx.get(this.doc("roles",uid)),tx.get(this.doc("world","current")),Promise.all(hintedIds.map(id=>tx.get(this.doc("listings",id)))),Promise.all(prizes.map(ref=>tx.get(ref)))]);guard();
    const prefetched=new Map(hintedIds.map((id,i)=>[id,hintedLots[i]]));
    notBanned(roleSnap.data());const role=roleSnap.data()?.role||null,world=w.data()||{};assertPlayable(world,role,this.maintenanceFallback);
    const beforePlayer=p.data()?.state;let root=beforePlayer?plain(beforePlayer):null;
    const requestId=typeof args.requestId==="string"&&args.requestId.length<=100?args.requestId:null,receipt=receiptFor(root?(branch?root.branchProfiles750?.[branch]||{}:root):{},requestId,command);
    if(receipt)return {state:plain(root),result:command==="bulk808"?{...receipt.result,spent:0,gained:0,replayed:true}:receipt.result,role,world,now};
    assertSystems(world,command,args,role);
    if(!root){if(command!=="init"||branch)throw Error("Crie sua concessionária primeiro.");root=E.newGame(sanitizeName(args.name||this.user?.displayName||"Minha concessionária"));root.tutorialComplete=true;root.tutorial=14;}
    const currentRound767=round762(now,world.system70?.marketClock769);
    const heldIds767=companyIds762.filter(id=>root.market762Tickets?.[companyKey762(id,currentRound767)]);
    if(heldIds767.length&&(!passive||now-(root.market767CheckedAt||0)>=MAINTENANCE_MS)){
      const quotes=await Promise.all(heldIds767.map(id=>tx.get(this.doc("companies762",companyKey762(id,currentRound767)))));
      root.market762View??={};for(let i=0;i<heldIds767.length;i++){const c=quotes[i].data();if(c)root.market762View[heldIds767[i]]=exchangeQuote762(c,uid,root,now);}
      root.market767CheckedAt=now;
    }
    ensureBranches(root,E.newGame,now);reconcileEventEpoch913(root,world,now,metricValue);const offlineBefore=offlineSnapshot757(root,now);advanceBranchTrips(root,now);let s=prepare(activeProfile(root,branch),world,now);s.ownerUid=uid;if(command==="init")root.catalogVersion910=config910(s).catalogVersion;advanceDetran762(s,now);if(branch&&command==="init"&&!s.proposals?.length)E.fillProposals(s);if(peers.length)s.exhibitionPeers=peers.flatMap(p=>(p.exhibitions||[]).map(x=>({...x,uid:p.uid}))).slice(0,800);
    // Todas as leituras precedem as gravações, inclusive custódias.
    const ids=[...new Set(reservations(s).map(r=>r.listingId))];
    const lots=await Promise.all(ids.map(id=>prefetched.get(id)||tx.get(this.doc("listings",id))));guard();
    // Consolidated turnover from already recorded service charges. No scan of players.
    const serviceUpdates=[];
    const marketRound=round762(now,world.system70?.marketClock769);
    if((passive||command==="init")&&(root.servicePostedRound762!==marketRound||now-(root.lastMarketPost762||0)>=MAINTENANCE_MS)){
     if(root.servicePostedRound762!==marketRound){root.servicePostedRound762=marketRound;root.servicePosted762={};}
     const totals=Object.fromEntries(companyIds762.filter(id=>id!=="garage").map(id=>[id,[root,...Object.values(root.branchProfiles750||{})].reduce((n,p)=>n+(p.serviceRound762===marketRound?(p.serviceTotals762?.[id]||0):0),0)]));
     const pending=Object.entries(totals).filter(([id,n])=>n>(root.servicePosted762?.[id]||0));
     const snapshots=await Promise.all(pending.map(([id])=>tx.get(this.doc("companies762",companyKey762(id,marketRound)))));
     for(let i=0;i<pending.length;i++){const [id,total]=pending[i],d=snapshots[i].data();if(!d)continue;const delta=Math.min(1e12,total-(root.servicePosted762?.[id]||0));if(delta<=0)continue;serviceUpdates.push([companyKey762(id,marketRound),{...d,revenue:d.revenue+delta,operations:d.operations+1}]);(root.servicePosted762??={})[id]=(root.servicePosted762[id]||0)+delta;}
     root.lastMarketPost762=now;
    }
    const map=new Map(lots.map((snap,i)=>[ids[i],snap.data()]));
    const closed=[];
    for(const [id,l] of map){const f=finalListing(l,now);if(l&&f.status!==l.status){closed.push([id,f.status]);map.set(id,f);}}
    if(command==="earlyRestock911"&&!s.supplier910Enabled)throw Error("Antecipação indisponível.");
    const modernStock=!!s.supplier910Enabled,stockEnabled=modernStock||world.system70?.stock804Enabled===true,stockBuy=stockEnabled&&["buy","buyBatch762","reserve910","earlyRestock911"].includes(command),stockRows=stockBuy?(modernStock?rows910(command==="earlyRestock911"?"reserve910":command,args,s):stockRows804(command,args)):null,stockDocs=new Map();
    if(stockRows){const models=new Map(stockRows.map(row=>{const c=getItem(row.id);if(!c)throw Error("Veículo indisponível.");return [(modernStock?plan910(c,s):stockPlan804(c)).id,c];}));await Promise.all([...models].map(async ([id,c])=>{const snap=await tx.get(this.doc(modernStock?"supplierStock910":"supplierStock804",id));if(modernStock){let legacy=null;if(!snap.exists()&&world.system70?.stock804Enabled){const v=(await tx.get(this.doc("supplierStock804",id))).data();if(v?.slot===stockSlot804(now))legacy=v;}const q=stock910(c,snap.data(),s,now,legacy);q.known911=snap.exists()&&snap.data()?.slot===q.slot;stockDocs.set(id,q);}else stockDocs.set(id,stockState804(c,snap.data(),now));}));}
    const reconciled=[];
    if(recon&&modernStock){
     migrateRestocks911(root,now);
     const due=dueRestocks911(root,now);
     const snaps=await Promise.all(due.map(id=>tx.get(this.doc("supplierStock910",id))));
     for(let i=0;i<due.length;i++){const q=reconcileStock911(root,s,due[i],snaps[i].data(),now);if(q)reconciled.push(q);}
     if(reconciled.length)s.lastRestock910={slot:slot910(now),units:reconciled.reduce((n,q)=>n+q.restockUnits,0),revenue:reconciled.reduce((n,q)=>n+q.delta,0),at:now};
    }
    const stockCompanies=(stockBuy||reconciled.length)?await Promise.all((modernStock&&!recon?["log","bank","detran"]:["log"]).map(async id=>[id,await tx.get(this.doc("companies762",companyKey762(id,marketRound)))])):[];
    const beforeHouse=s.houseSpent||0;for(const reserve of [...reservations(s)]){const l=map.get(reserve.listingId);if(settleReservation(s,reserve,l,now)&&reserve.kind==="bid"&&l?.house73&&l.status==="sold"&&l.bidId===reserve.id)s.houseSpent=(s.houseSpent||0)+reserve.price;}
    let claimed=[];
    for(const prize of rewards){const v=prize.data();if(v&&v.uid===uid&&!v.claimed&&Number.isSafeInteger(v.prize)&&v.prize>0){root.cash+=v.prize;countOperation763(root,"lotteryWins765");countOperation763(root,"lotteryCash765",v.prize);claimed.push(prize.ref);}}
    if(world.leagueDay&&world.leagueDay!==s.lastLeagueCut){
      if(Number.isInteger(world.leagueCuts?.[uid]))s.league=world.leagueCuts[uid];
      s.lastLeagueCut=world.leagueDay;
    }

    if(command!=="bid")E.tick(s,now,false,{deferExhibitions:!peersChecked});processMailVehicles(s,E.grantCampaignReward);delete s.exhibitionPeers;if(command==="sync")buyerLocal74(s,{buy:stockEnabled?()=>{throw Error("Compra automática indisponível com estoque compartilhado.");}:E.buyCar,salvage:(state,id)=>execute(state,"empire",{op:"salvage",id},role)},now);
    if(command==="sync"||offlineBefore.duration>=12*3600000){
     for(const p of [root,...Object.values(root.branchProfiles750||{})])if(p!==s&&now-(p.lastTick||0)>=300000){
      prepare(p,world,now);E.tick(p,now,false,{deferExhibitions:true});buyerLocal74(p,{buy:stockEnabled?()=>{throw Error("Compra automática indisponível com estoque compartilhado.");}:E.buyCar,salvage:(state,id)=>execute(state,"empire",{op:"salvage",id},role)},now);
      E.settleAdminEvents(p,now);settleSalesGoal744(p,cars,car=>E.deliverGrant(p,car,"Meta de vendas",now),now);
     }
    }
    if(command!=="bid")settleOffline757(root,offlineBefore,E.repairCost757);
    let result=null;
    if(branch&&["googleLink","claimNotice"].includes(command))throw Error("Acesse a matriz para resgatar benefícios da conta.");
    if(command==="branchTransfer750"){if(branch)throw Error("Gerencie transferências na matriz.");result=queueBranchTransfer(root,args,E.reservedSlots,now);}
    else if(command==="branchCapital751"){if(branch)throw Error("Aportes pela matriz.");result=transferBranchCash751(root,args.branch,args.amount,now);}
    else if(command==="branchTruck750"){if(branch)throw Error("Gerencie a frota na matriz.");purchaseBranchTruck(root,args.branch,now);result=true;}
    else if(command==="career72"&&["branchAssign","branchReturn","branchSell","branchHire"].includes(args.op))throw Error("Use a nova gestão de filiais.");
    else if(command==="career72"&&args.op==="branch"&&branch)throw Error("Abra novas filiais pela matriz.");
    else if(command==="milestoneClaim763"){if(branch)throw Error("Resgate pela matriz.");result=claimMilestone(root,milestoneEntries(world)?.[ID(args.id)],milestoneRows,uid,now,E.grantCampaignReward);}
    else if(command==="eventTrack"){result=claimTrack(s,ID(args.id),world.catalog?.__eventTracks||{},metricValue,E.grantCampaignReward,now);}
    else if(command==="mailAll"){result=mailAll(s,branch?{...world,mail:[]}:world,E.grantCampaignReward,now);}
    else if(command==="claimMail"||command==="readMail"){result=mailAction(s,branch?{...world,mail:[]}:world,ID(args.id),command,E.grantCampaignReward,now);}
    else if(command==="googleLink"){if(!this.user?.providerData?.some(p=>p.providerId==="google.com"))throw Error("Vincule sua conta Google.");if(!s.googleLinkedReward){s.googleLinkedReward=true;s.pistons+=250;result=true;}}
    else if(command==="claimNotice"){
     const notice=(world.announcements||[]).find(a=>a.id===ID(args.id));if(retiredTestAnnouncement771(notice)||!hasCampaignReward(notice?.reward))throw Error("Nenhuma recompensa disponível.");
     E.claimNotice(s,notice,now);result=true;
    }else if(command==="bulk808")result=executeBulk808(s,args,world,role,now);
    else if(command==="localBatch806")result=executeLocalBatch806(s,args,world,role,now);
    else if(command==="localBatch802")result=executeLocalBatch802(s,args,world,role);
    else if(stockBuy||recon){
      if(command==="earlyRestock911"&&!modernStock)throw Error("Antecipação indisponível.");
      const {stockWrites,...bought}=recon?{stockWrites:reconciled,count:reconciled.length}:modernStock?(command==="earlyRestock911"?earlyRestock911(root,s,getItem(args.id),stockDocs.get(plan910(getItem(args.id),s).id),args,now):command==="reserve910"?reserve910(root,s,getItem(args.id),stockDocs.get(plan910(getItem(args.id),s).id),now):purchase910(root,s,stockRows,stockDocs,now,E.buyCar,args)):purchaseStock804(root,s,stockRows,stockDocs,now,E.buyCar,{partial:command==="buyBatch762"&&(args.partial===true||args.partial==="true")});
      for(const q of stockWrites){tx.set(this.doc(modernStock?"supplierStock910":"supplierStock804",q.id),modernStock?stockDoc910(q,uid,now):{id:q.id,slot:q.slot,capacity:q.capacity,remaining:q.remaining,actor:uid,updatedAt:now});if(modernStock)tx.afterCommit(()=>remember910(uid,q));}
      if(root.servicePostedRound762!==marketRound){root.servicePostedRound762=marketRound;root.servicePosted762={};}
      for(const [id,snap] of stockCompanies){if(!snap.exists())continue;const company=snap.data(),total=[root,...Object.values(root.branchProfiles750||{})].reduce((n,p)=>n+(p.serviceRound762===marketRound?(p.serviceTotals762?.[id]||0):0),0),delta=Math.min(1e12,total-(root.servicePosted762?.[id]||0));
       if(delta>0){tx.set(this.doc("companies762",companyKey762(id,marketRound)),{...company,revenue:company.revenue+delta,operations:company.operations+1});(root.servicePosted762??={})[id]=(root.servicePosted762[id]||0)+delta;}
      }
      result=["reserve910","earlyRestock911","reconcile911"].includes(command)?bought:command==="buy"?(bought.requested===1?null:bought.count):args.partial===true||args.partial==="true"?bought:bought.count;
    }else if(command==="supplierContract910"){result=supplierContractCommand910(s,args,now);
    }else if(command==="eventClaim910"){const entry=s.eventEntitlements910?.[args.id],car=getItem(args.id);if(!entry||entry.status!=="available"||!car)throw Error("Recompensa indisponível.");E.deliverGrant(s,car,"Lançamento",now);entry.status="claimed";entry.claimedAt=now;result=true;
    }else if(command!=="init"&&command!=="sync")result=execute(s,command,args,role);
    // Publish at most one impounded eligible vehicle in an open session; auction
    // custody prevents duplicate publication even if two clients sync concurrently.
    if(passive&&auctionWindow762(now,s.auctionSchedule769).open&&now+600000<=auctionWindow762(now,s.auctionSchedule769).next&&reservations(s).length<20){
     const u=s.inventory.find(u=>detranAuctionEligible762(s,u,now));if(u){const c=getItem(u.modelId),ref=this.auto("listings"),debt=poundCost762(s,u,now),price=Math.max(1,Math.round((c.basePrice||c.price)*.4));
      s.inventory=s.inventory.filter(v=>v.id!==u.id);
      reservations(s).push({kind:"listing",channel:"auction",id:ref.id,listingId:ref.id,modelId:u.modelId,vehicle:plain(u),detran762:true});
      tx.set(ref,{uid,branch750:branch,name:"Detran 44K",modelId:u.modelId,unitId:u.id,vehicle:plain(u),price,basePrice:c.basePrice||c.price,description:"Apreensão · regularização adicional R$ "+debt,advertisedCondition:u.condition,kind:"auction",status:"open",at:now,end:now+600000,leader:null,bidCount:0,detran762:true,detranDebt762:debt});
     }
    }
    guard();for(const [id,data] of serviceUpdates)tx.set(this.doc("companies762",id),data);for(const [id,status] of closed)tx.update(this.doc("listings",id),{status});
    for(const ref of claimed)tx.update(ref,{claimed:true,claimedAt:now});
    if((s.houseSpent||0)>beforeHouse&&world.lottery767Active){const fee=Math.round((s.houseSpent-beforeHouse)*.05*.7);const fund=(world.lotteryAuctionFund767||0)+fee;root.lotteryAuctionPosted767=(root.lotteryAuctionPosted767||0)+fee;tx.set(this.doc("world","current"),{lotteryAuctionFund767:fund},{merge:true});world.lotteryAuctionFund767=fund;}else if((s.houseSpent||0)>beforeHouse){const pot=Math.round(dailyPot74(world,now)+s.houseSpent-beforeHouse);tx.set(this.doc("world","current"),{lotteryPot:pot,...(lotteryDay74(world.lastDraw)!==lotteryDay74(lotteryWindow(now))?{lastDraw:lotteryWindow(now)}:{})},{merge:true});world.lotteryPot=pot;if(lotteryDay74(world.lastDraw)!==lotteryDay74(lotteryWindow(now)))world.lastDraw=lotteryWindow(now);}
    const registered=Date.parse(this.user?.metadata?.creationTime||"");for(const t of awardCertifiedMilestones763(root,milestoneEntries(world),registered,now,E.grantCampaignReward))localMail(root,"Marco concluído · "+t.title,"A comunidade alcançou a meta! Seu prêmio foi creditado na matriz.",{},now,"milestone-delivery-"+t.id);
    const safeResult=plain(result);rememberReceipt(s,requestId,command,safeResult,now);const safe=this.writePlayer(tx,uid,s,now,root,beforePlayer);guard();
    return {state:safe,result:safeResult,role,world,now};
   });
   if(this.user?.uid===uid&&this.session===session){this.world=r.world;const accepted=this.adoptState(r.state,uid);if(accepted){this.role=r.role;this.now=r.now;setEconomy754(r.world.leagueCuts?._economy754);applyCatalog(r.now,r.world.catalog||{},true);}this.online=true;if(maintenance){this.lastPassiveSync=now;if(prizesChecked)this.lastPrizeCheck=now;}}
   if(!recon&&this.user?.uid===uid&&this.state?.supplier910Enabled&&dueRestocks911(this.rootState750||r.state,now).length&&!this.restockTask911){
    this.restockTask911=true;
    setTimeout(()=>{if(this.user?.uid!==uid||this.session!==session||this.foreground||this.syncTask){this.restockTask911=false;return;}
     this.command("reconcile911").catch(e=>console.warn("Reposição pendente:",e.message)).finally(()=>{this.restockTask911=false;});
    },100);
   }
   return {...r,state:this.user?.uid===uid?this.state:r.state,world:this.user?.uid===uid?this.world:r.world};
   }catch(e){if(e instanceof BackgroundDeferred)return {deferred:true,state:this.state,world:this.world,role:this.role,result:null};throw e;}
  };
  return ["sync","reconcile911"].includes(command)?this.background(run):this.enqueue(run);
 }
 // Separate transaction: exactly the share debit/credit plus ownership change.
 async marketOperation762(args,branch=""){
  if(branch)throw Error("Ações são administradas pela matriz.");
  const uid=this.user.uid,session=this.session,now=gameNow();
  let round=round762(now,this.world.system70?.marketClock769);const refresh=["marketRefresh762","marketInit762"].includes(args.op);
  let docs={},archive={};
  if(refresh){
   // Quotes are read separately: the rules expression budget is shared by
   // transactional reads/writes. Never put fourteen companies in a trade.
   const [p,r,w]=await Promise.all([this.get("players",uid),this.get("roles",uid),this.get("world","current")]);
   const root=p.data()?.state,role=r.data()?.role||null;
   notBanned(r.data());assertPlayable(w.data()||{},role,this.maintenanceFallback);
   if(!root)throw Error("Conta indisponível.");
   assertSystem(w.data()||{},"exchange",role);const clock=w.data()?.system70?.marketClock769;round=round762(now,clock);
   if(args.op==="marketInit762"&&role!=="admin")throw Error("Somente administrador.");
   const current=await Promise.all(companyIds762.map(async id=>{
    const key=companyKey762(id,round),existing=(await this.get("companies762",key)).data();
    if(existing||careerLevel(root)<20&&role!=="admin")return existing||null;
    return this.tx(async tx=>{const ref=this.doc("companies762",key),snap=await tx.get(ref);if(snap.data())return snap.data();const fresh=newCompany762(id,round,2,clock);tx.set(ref,fresh);return fresh;});
   }));
   docs=Object.fromEntries(companyIds762.map((id,i)=>[id,current[i]]));
   const keys=new Set(Object.keys(root.market762Tickets||{}).filter(k=>/^\d+-(log|bank|salvage|auction|workshop|detran|garage)$/.test(k)&&Number(k.split("-")[0])<round).slice(0,35));
   for(const id of companyIds762)keys.add(companyKey762(id,round-1));
   archive=Object.fromEntries(await Promise.all([...keys].map(async key=>[key,(await this.get("companies762",key)).data()||null])));
  }
  const r=await this.tx(async tx=>{
   const [p,r,w]=await Promise.all([tx.get(this.doc("players",uid)),tx.get(this.doc("roles",uid)),tx.get(this.doc("world","current"))]);
   notBanned(r.data());const role=r.data()?.role||null,world=w.data()||{};assertPlayable(world,role,this.maintenanceFallback);
   const priorPlayer=p.data()?.state,root=plain(priorPlayer);if(!root)throw Error("Conta indisponível.");
   const clock=world.system70?.marketClock769,actualRound=round762(now,clock);if(refresh&&round!==actualRound)throw Error("Rodada alterada. Atualize as cotações.");round=actualRound;root.marketClock769=clock||null;
   const existing=receiptFor(root,args.requestId,"market762");if(existing)return {state:root,result:existing.result,role,world,now};
   assertSystem(world,systemForCommand("empire",args),role);
   root.adminEvents=world.events||[];root.eventRewardOverrides=world.eventRewardOverrides||{};root.launchCampaigns=world.launchCampaigns||{};reconcileEventEpoch913(root,world,now,metricValue);for(const b of Object.values(root.branchProfiles750||{}))reconcileEventEpoch913(b,world,now,metricValue);updateEventBaselines(root,now);prepareMilestones(root,milestoneEntries(world),now,metricValue);const tickets=root.market762Tickets??={};let result=true;
   if(refresh){
    root.market762View=Object.fromEntries(companyIds762.filter(id=>docs[id]).map(id=>[id,exchangeQuote762(docs[id],uid,root,now)]));
    root.market762Previous=Object.values(archive).filter(c=>c?.round===round-1).map(c=>exchangeQuote762(c,uid,root,now));
    root.market762Closed=Object.values(archive).filter(c=>c&&(c.owners[uid]?.qty||c.owners[uid]?.held||c.owners[uid]?.credit)&&!c.owners[uid]?.settled).map(c=>exchangeQuote762(c,uid,root,now));
    root.market762ViewedAt=now;
   }else{
    const closing=args.op==="marketClose762",id=ID(args.id),targetRound=closing?Number(args.round):round;
    if(!COMPANIES762[id]||!Number.isSafeInteger(targetRound)||targetRound<0||closing&&targetRound>=round)throw Error("Rodada inválida.");
    if(!closing&&careerLevel(root)<20&&role!=="admin")throw Error("Bolsa liberada no nível 20.");
    if(!closing&&args.round!=null&&Number(args.round)!==round)throw Error("A rodada encerrou. Atualize as cotações.");
    const key=companyKey762(id,targetRound),ref=this.doc("companies762",key),company=(await tx.get(ref)).data();
    if(!company)throw Error("Atualize as cotações para abrir a nova rodada.");
    result=tradeCompany762(company,uid,root,{op:closing?"close":args.op==="marketBuy762"?"buy":args.op==="marketTake767"?"take":args.op==="marketGovernance767"?"governance":"claim",quantity:Number(args.quantity),target:args.target},now);
    if(args.op==="marketBuy762"&&args.maxCost808!=null&&(!Number.isSafeInteger(Number(args.maxCost808))||Number(args.maxCost808)<0||(result.cost||0)+(result.governance||0)>Number(args.maxCost808)))throw Error("Cotação alterada; atualize antes da compra máxima.");
    if(closing){delete tickets[key];root.market762Closed=(root.market762Closed||[]).filter(q=>q.id!==id||q.round!==targetRound);}
    else{if(root.market762Round!==round)root.market762View={};(root.market762View??={})[id]=exchangeQuote762(company,uid,root,now);if(["marketBuy762","marketTake767"].includes(args.op))tickets[key]=true;}
    tx.set(ref,company);
   }
   updateMilestones(root,now,metricValue);root.market762Round=round;root.syncRevision=revision(root)+1;rememberReceipt(root,args.requestId,"market762",plain(result),now);
   const safe=persistPlayer802(tx,this.doc("players",uid),root,now,priorPlayer);
   return {state:safe,result,role,world,now};
  });
  if(this.user?.uid===uid&&this.session===session){this.world=r.world;this.adoptState(r.state,uid);this.role=r.role;}
  return {...r,state:this.state};
 }
 async load(){return (await this.command("init")).state;}
 admin(args){this.check();const uid=this.user.uid,session=this.session;return this.enqueue(async()=>{await this.refreshServerClock806();const r=await this.adminOperation(args);if(uid!==this.user?.uid||session!==this.session)throw Error("Sua sessão mudou. Entre novamente.");if(r.state&&r.stateUid===uid&&args.operation!=="inspect")this.adoptState(r.state,uid);if(r.system70){this.world={...this.world,system70:r.system70};if(this.state)hydrateWorld802(this.state,this.world);}if(r.catalog){let w={...this.world,catalog:r.catalog};try{w=(await this.get("world","current")).data()||w;}catch{};// O commit já foi confirmado; mudanças de terceiros não invalidam uma gravação concluída.
    if(uid!==this.user?.uid||session!==this.session)throw Error("Sua sessão mudou. Entre novamente.");this.world=w;setEconomy754(w.leagueCuts?._economy754);applyCatalog(gameNow(),w.catalog||{},true);return {...r,catalog:w.catalog||{}};}return r;});}
 async adminOperation(a){
  const uid=this.user.uid,op=a.operation,now=gameNow(),caller=(await this.get("roles",uid)).data()||{},role=caller.role;
  notBanned(caller);if(!privileged(role))throw Error("Acesso administrativo restrito.");if(role!=="admin")assertPlayable((await this.get("world","current")).data()||{},role,this.maintenanceFallback);
  if(op==="list")return {players:await this.rank(true)};
  if(op==="audit"){if(role!=="admin")throw Error("Somente administrador.");const q=this.d.query(this.col("audit"),this.d.orderBy("at","desc"),this.d.limit(100));return {audit:(await this.d.getDocs(q)).docs.map(d=>d.data())};}
  if(op==="inspect"){const target=ID(a.uid),branch=a.branchId?ID(a.branchId):"";const [p,r]=await Promise.all([this.get("players",target),this.get("roles",target)]);if(!p.exists())throw Error("Jogador inexistente.");const root=p.data().state;ensureBranches(root,E.newGame,now);const profile=activeProfile(root,branch),{branchProfiles750,branchTrips750,...inspected}=profile;const branches=(root.career72?.branches||[]).map(b=>({id:b.id,name:root.branchProfiles750?.[b.id]?.name||b.name,cash:root.branchProfiles750?.[b.id]?.cash||0,level:root.branchProfiles750?.[b.id]?.level||1}));return {inspectedState:{...inspected,ownerUid:target},targetUid:target,branchId:branch,ownerName:root.name,branches,deliveries:adminDeliveryRows753(root,branch),networkPending:["",...branches.map(b=>b.id)].reduce((n,id)=>n+adminDeliveryRows753(root,id).length,0),role:r.data()?.role||null,banned:!!r.data()?.banned};}
  if(["ban","unban","setRole"].includes(op)){
   if(a.branchId)throw Error("Permissões pertencem à matrícula da conta, não à filial.");
   const target=ID(a.uid);if(target===uid)throw Error("Não altere a própria permissão.");
   if(op==="setRole"&&(role!=="admin"||![null,"admin","gm","mod"].includes(a.role)))throw Error("Somente administrador pode atribuir papéis.");
   return this.tx(async tx=>{
    const [c,t]=await Promise.all([tx.get(this.doc("roles",uid)),tx.get(this.doc("roles",target))]);notBanned(c.data());if(c.data()?.role!==role)throw Error("Permissão alterada.");
    if(t.data()?.role==="admin"&&role!=="admin")throw Error("Administrador protegido.");
    if(role==="mod"&&t.data()?.role)throw Error("Moderador não pode suspender a equipe.");
    tx.set(this.doc("roles",target),op==="setRole"?{role:a.role}:{banned:op==="ban"},{merge:true});tx.set(this.auto("audit"),{actor:uid,target,op,at:now});return {ok:true};
   });
  }
  if(!staffRole(role))throw Error("Permissão insuficiente.");
  if(op==="adminTimerBatch769"){
   if(role!=="admin")throw Error("Somente administrador.");
   const targets=[...new Set(Array.isArray(a.uids)?a.uids.map(ID):[])];if(!targets.length||targets.length>20)throw Error("Selecione de 1 a 20 contas.");
   const batch=[];let state=null;for(const target of targets){try{const result=await this.adminOperation({operation:"adminTimer769",uid:target,timerType:a.timerType});batch.push({uid:target,count:result.expeditedCount||0});if(target===uid)state=result.state;}catch(e){batch.push({uid:target,error:String(e.message).slice(0,150)});}}
   return {ok:true,batch,state,stateUid:state?uid:null,expeditedCount:batch.reduce((n,x)=>n+(x.count||0),0)};
  }
  const worldRef=this.doc("world","current");
  if(op==="eventStudio913"){
   if(role!=="admin")throw Error("Somente administrador.");
   const kind=validateKind913(a.kind),action=String(a.action||"load"),ref=this.doc("eventStudio913",kind);
   return this.tx(async tx=>{
    const [w,r,ds]=await Promise.all([tx.get(worldRef),tx.get(this.doc("roles",uid)),tx.get(ref)]);
    notBanned(r.data());if(r.data()?.role!=="admin")throw Error("Permissão alterada.");
    const world=w.data()||{},live=liveEntries913(world,kind),d=draft913(world,kind,ds.data(),now);
    const response=(next,current=live,epoch=world.system70?.eventEpochs913?.[kind]||null)=>({draft:next,live:exportEvent913(kind,current),draftExport:exportEvent913(kind,next.entries),epoch});
    if(action==="load")return {ok:true,eventStudio913:response(d)};
    if(action!=="edit"&&Number(a.expectedRevision)!==d.revision)throw Error("O rascunho mudou. Abra novamente o editor.");
    let patch={},current=live,epoch=world.system70?.eventEpochs913?.[kind]||null;
    if(action==="import"){
     d.entries=normalizeEvent913(kind,a.payload,eventRewardLookup,now);d.status="Construção";d.base=signature913(live);
    }else if(action==="edit"){
     if(d.base!==signature913(live))throw Error("O evento publicado mudou. Reimporte o modelo atualizado.");
     d.entries=editDraft913(kind,d,a,eventRewardLookup,now);d.status="Construção";
    }else if(action==="status"){
     if(!EVENT_STATUS913.includes(a.status))throw Error("Status inválido.");
     if(a.status==="Completo")normalizeEvent913(kind,exportEvent913(kind,d.entries),eventRewardLookup,now);
     d.status=a.status;
    }else if(action==="publish"){
     const {entries,...changes}=publishEvent913(world,kind,d,eventRewardLookup,now,{allowEmpty:a.allowEmpty===true});
     patch=changes;current=entries;d.entries=entries;d.base=signature913(entries);d.publishedAt=now;
    }else if(action==="hygiene"){
     if(a.confirm!=="HIGIENIZAR")throw Error("Confirmação necessária.");
     const reset=resetEvent913(world,kind,now);patch={system70:reset.system70};epoch=reset.epoch;current=liveEntries913({...world,...patch},kind);
     if(d.base===signature913(live))d.base=signature913(current);
     if(kind==="milestones")d.entries=Object.fromEntries(Object.entries(d.entries).map(([id,t])=>{const {certified,...row}=t;return [id,row];}));
    }else throw Error("Operação inválida.");
    d.revision+=1;d.updatedAt=now;
    if(eventSize913(d)>700000)throw Error("Rascunho excede o limite do Firestore.");
    if(Object.keys(patch).length){
     const merged={...world,...patch};
     if(world.catalogRef911){const {catalog,...rest}=merged;if(eventSize913(rest)>760000||eventSize913(catalog||{})>760000)throw Error("Limite dos documentos compartilhados.");}
     else if(eventSize913(merged)>760000)throw Error("Limite do documento compartilhado.");
     if(w.exists())tx.update(worldRef,patch);else tx.set(worldRef,patch);
    }
    tx.set(ref,d);tx.set(this.auto("audit"),{actor:uid,op,action,kind,at:now,revision:d.revision,status:d.status,count:Object.keys(d.entries).length});
    return {ok:true,...patch,eventStudio913:response(d,current,epoch)};
   });
  }
  if(op==="adminMarketAdvance769"){
   if(role!=="admin")throw Error("Somente administrador.");
   try{return await this.tx(async tx=>{
    const [w,r]=await Promise.all([tx.get(worldRef),tx.get(this.doc("roles",uid))]);notBanned(r.data());if(r.data()?.role!=="admin")throw Error("Permissão alterada.");
    const world=w.data()||{},before=world.system70?.marketClock769||null,round=round762(now,before);
    const current=await Promise.all(companyIds762.map(id=>tx.get(this.doc("companies762",companyKey762(id,round)))));
    const after=advanceEmptyRound769(before,current.map(x=>x.data()),a.expectedRound,now);
    const next=await Promise.all(companyIds762.map(id=>tx.get(this.doc("companies762",companyKey762(id,after.round)))));
    if(next.some(x=>x.exists()))throw Error("A próxima rodada já existe. Atualize as cotações.");
    const system70={...world.system70,marketClock769:after};if(w.exists())tx.update(worldRef,{system70});else tx.set(worldRef,{system70});
    for(const id of companyIds762)tx.set(this.doc("companies762",companyKey762(id,after.round)),newCompany762(id,after.round,2,after));
    tx.set(this.auto("audit"),{actor:uid,op,at:now,before,after,previousRound:round});return {ok:true,system70};
   });}catch(e){if(String(e.code||"").includes("permission-denied"))throw Error("As regras atuais do Firestore ainda não permitem avanço antecipado. Nenhum dado foi alterado; publique as regras 7.6.8.");throw e;}
  }
  if(op==="adminAuctionSchedule769"){
   if(role!=="admin")throw Error("Somente administrador.");
   return this.tx(async tx=>{const [w,r]=await Promise.all([tx.get(worldRef),tx.get(this.doc("roles",uid))]);notBanned(r.data());if(r.data()?.role!=="admin")throw Error("Permissão alterada.");const world=w.data()||{},before=world.system70?.auctionSchedule769||null,after=editAuctionSchedule769(before,a,now),system70={...world.system70,auctionSchedule769:after};if(w.exists())tx.update(worldRef,{system70});else tx.set(worldRef,{system70});tx.set(this.auto("audit"),{actor:uid,op,at:now,before,after});return {ok:true,system70};});
  }
  if(op==="supplierPlayer910"){
   if(role!=="admin")throw Error("Somente administrador.");
   const target=ID(a.uid),branch=a.branchId?ID(a.branchId):"";
   return this.tx(async tx=>{const ref=this.doc("players",target),[p,r]=await Promise.all([tx.get(ref),tx.get(this.doc("roles",uid))]);notBanned(r.data());if(r.data()?.role!=="admin"||!p.exists())throw Error("Conta indisponível.");const root=p.data().state;ensureBranches(root,E.newGame,now);const profile=activeProfile(root,branch),before={pistonPurchases910:root.pistonPurchases910||null,supplierPersonal910:root.supplierPersonal910||null,manufacturerAffinity910:profile.manufacturerAffinity910||null};
    if(a.resetLimits==="true"){delete root.supplierPersonal910;delete root.pistonPurchases910;}
    if(a.model&&a.affinity!==""){const car=getItem(ID(a.model)),n=Number(a.affinity);if(!car||!Number.isFinite(n)||n<0||n>100)throw Error("Afinidade inválida.");(profile.manufacturerAffinity910??={})[car.brand]=n;}
    persistPlayer802(tx,ref,root,now);tx.set(this.auto("audit"),{actor:uid,target,branch,op,at:now,before,after:{pistonPurchases910:root.pistonPurchases910||null,supplierPersonal910:root.supplierPersonal910||null,manufacturerAffinity910:profile.manufacturerAffinity910||null}});return {ok:true,state:root,stateUid:target};
   });
  }
  if(op==="catalogSplit911"){
   if(role!=="admin")throw Error("Somente administrador.");
   await this.get("catalogSchemas911","available");
   return this.tx(async tx=>{
    const [w,r]=await Promise.all([tx.get(worldRef),tx.get(this.doc("roles",uid))]);
    notBanned(r.data());if(r.data()?.role!=="admin")throw Error("Permissão alterada.");
    const world=w.data()||{};if(world.catalogRef911)return {ok:true,catalog:world.catalog||{}};
    const catalog=world.catalog||{},version=1;
    tx.set(this.doc("worldCatalog911","current"),{version,catalog});
    tx.update(worldRef,{catalog:this.d.deleteField(),catalogRef911:version});
    tx.set(this.auto("audit"),{actor:uid,op,at:now,version});
    return {ok:true,catalog};
   });
  }
  if(["supplierConfig910","supplierStock910","supplierInspect910"].includes(op)){
   if(role!=="admin")throw Error("Somente administrador.");
   return this.tx(async tx=>{const [w,r]=await Promise.all([tx.get(worldRef),tx.get(this.doc("roles",uid))]);notBanned(r.data());if(r.data()?.role!=="admin")throw Error("Permissão alterada.");const world=w.data()||{},before=world.system70?.supplierConfig910||{},state={supplierConfig910:before};
    if(op==="supplierConfig910"){const after=validate910(a,before),system70={...world.system70,supplierConfig910:after};tx.set(worldRef,{system70},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now,before,after});return {ok:true,system70};}
    const car=getItem(ID(a.model));if(!car)throw Error("Modelo inválido.");const plan=plan910(car,state),ref=this.doc("supplierStock910",plan.id),snap=await tx.get(ref),q=stock910(car,snap.data(),state,now);
    if(op==="supplierInspect910")return {ok:true,supplierStock910:q};
    const capacity=a.capacity===""||a.capacity==null?q.capacity:Number(a.capacity),remaining=a.remaining===""||a.remaining==null?capacity:Number(a.remaining);
    if(!Number.isInteger(capacity)||!Number.isInteger(remaining)||capacity<1||capacity>100||remaining<0||remaining>capacity||remaining<Object.values(q.reservations).filter(x=>x.slot===q.slot).length)throw Error("Estoque inválido ou abaixo das reservas.");
    const after=stockDoc910({...q,capacity,remaining},uid,now);tx.set(ref,after);tx.set(this.auto("audit"),{actor:uid,op,at:now,model:plan.id,before:snap.data()||null,after});remember910(uid,after);return {ok:true,supplierStock910:after};
   });
  }
  if(op==="stock804"||op==="sanitizeCatalog804"){
   if(role!=="admin")throw Error("Somente administrador.");
   if(op==="stock804"&&(a.enabled===true||a.enabled==="true"))await deadline(this.d.getDoc(this.doc("stockSchemas804","available")),5000,"Publique primeiro as novas regras do Firestore.");
   return this.tx(async tx=>{const [w,r]=await Promise.all([tx.get(worldRef),tx.get(this.doc("roles",uid))]);notBanned(r.data());if(r.data()?.role!=="admin")throw Error("Permissão alterada.");const world=w.data()||{};
    if(op==="stock804"){const before=world.system70||{},system70={...before,stock804Enabled:a.enabled===true||a.enabled==="true"};tx.set(worldRef,{system70},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now,before:!!before.stock804Enabled,after:system70.stock804Enabled});return {ok:true,system70};}
    const catalog={...world.catalog};let count=0;
    for(const [id,row] of Object.entries(catalog)){
     if(id.startsWith("__")||!row||typeof row!=="object"||Array.isArray(row))continue;
     const base=getItem(id),fixed={...row};if(!base&&!row.definition)continue;
     if(row.definition)fixed.definition=normalizeTaxonomy(row.definition);
     if(row.config&&["segment","category","collection","collections","categories","futureCategory"].some(k=>Object.hasOwn(row.config,k))){
      const src={...(base?.original||base||row.definition),...row.config};
      if(row.config.collection!==undefined&&!row.config.collections)src.collections=[row.config.collection,...(row.config.categories||[])];
      if(row.config.segment&&!canonicalSegment(row.config.segment))delete src.taxonomy804;
      const next=normalizeTaxonomy(src),config={...row.config};
      for(const k of ["segment","category","collections","collection","futureCategory","marketClass","legacyCategory","legacySegment","legacyCollection","taxonomy804","bodyDetail"])if(next[k]!==undefined)config[k]=next[k];
      delete config.categories;fixed.config=config;
     }
     if(JSON.stringify(fixed)!==JSON.stringify(row)){catalog[id]=fixed;count++;}
    }
    tx.update(worldRef,{catalog});tx.set(this.auto("audit"),{actor:uid,op,at:now,count});return {ok:true,catalog,count};
   });
  }
  if(op==="storage803"){
   if(role!=="admin")throw Error("Somente administrador.");
   const mode=String(a.mode||"");
   if(!["pilot","all","pause"].includes(mode))throw Error("Modo de migração inválido.");
   if(mode!=="pause")await deadline(this.d.getDoc(this.doc("storageSchemas803","available")),5000,"Publique primeiro as novas regras do Firestore.");
   return this.tx(async tx=>{
    const [w,r]=await Promise.all([tx.get(worldRef),tx.get(this.doc("roles",uid))]);notBanned(r.data());if(r.data()?.role!=="admin")throw Error("Permissão alterada.");
    const world=w.data()||{},before=world.system70||{},system70={...before,storage803Enabled:mode==="all",storage803Pilots:mode==="pilot"?[ID(a.pilot||uid)]:[]};
    tx.set(worldRef,{system70},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now,before:{enabled:before.storage803Enabled||false,pilots:before.storage803Pilots||[]},after:{mode,pilots:system70.storage803Pilots}});return {ok:true,system70};
   });
  }
  if(op==="systemMaintenance764"){
   if(role!=="admin")throw Error("Somente administrador.");
   return this.tx(async tx=>{const [w,r]=await Promise.all([tx.get(worldRef),tx.get(this.doc("roles",uid))]);notBanned(r.data());if(r.data()?.role!=="admin")throw Error("Permissão alterada.");const world=w.data()||{},system70=setModuleMaintenance(world,a,now,uid);tx.set(worldRef,{system70},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,system:a.system,at:now,after:system70.pausedSystems764[a.system]});return {ok:true,system70};});
  }
  if(op==="certifyMilestone763"){
   if(role!=="admin")throw Error("Somente administrador.");
   const rows=await this.rank(true),id=ID(a.id);
   return this.tx(async tx=>{const [w,r]=await Promise.all([tx.get(worldRef),tx.get(this.doc("roles",uid))]);notBanned(r.data());if(r.data()?.role!=="admin")throw Error("Permissão alterada.");const world=w.data()||{},entries=milestoneEntries(world),next=certifyMilestone763(entries[id],rows,now),system70={...world.system70,milestones763:{...entries,[id]:next}};tx.set(worldRef,{system70},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now,after:next.certified,id});return {ok:true,system70};});
  }
  if(op==="maintenance"){
   if(role!=="admin")throw Error("Somente administrador.");
   const cfg=maintenanceConfig(a,now,uid);
   const result=await this.tx(async tx=>{
    const [w,c]=await Promise.all([tx.get(worldRef),tx.get(this.doc("roles",uid))]);notBanned(c.data());if(c.data()?.role!=="admin")throw Error("Permissão alterada.");
    const previous=w.data()||{},mode=a.appearance==="traditional"?"traditional":a.appearance==="cockpit"?"public":previous.theme?.edition757==="traditional"?"traditional":"public";
    const theme=normalizeTheme({...previous.theme,edition756:mode,edition757:mode});
    tx.set(worldRef,{maintenance:cfg,theme},{merge:true});
    tx.set(this.doc("publicStats","maintenance"),{enabled:cfg.enabled,message:cfg.message,updated:now});
    tx.set(this.auto("audit"),{actor:uid,op,at:now,before:previous.maintenance||null,after:cfg,appearance:mode});
    return {ok:true,maintenance:cfg,theme,publicStatus:true};
   });
   this.world={...this.world,maintenance:cfg,theme:result.theme};return result;
  }
  if(["adminSalesConfig900","edition756","saveUpdate751","deleteUpdate751","saveEventTemplate751","deleteEventTemplate751","salesGoal744","balance73","editTrack","editMilestone763","marketControl","manualNews","theme","sendMail","editMail","archiveMail","vehicleFull","createVehicle","vehicleConfig","createSegment","editSegment","deleteSegment","catalog","vehicleMedia","announcement","editAnnouncement","endAnnouncement","purgeTestAnnouncement771","event","editEvent","editEventReward","editBuiltInReward","editBuiltInEvent","editMissionReward","eventToggle74","endEvent","startEvent","archiveEvent","editLaunchCampaign"].includes(op)){
   return this.tx(async tx=>{
    const [w,r]=await Promise.all([tx.get(worldRef),tx.get(this.doc("roles",uid))]);notBanned(r.data());if(!staffRole(r.data()?.role))throw Error("Permissão alterada.");
    const world=w.data()||{};
    setEconomy754(world.leagueCuts?._economy754);applyCatalog(now,world.catalog||{},true);
    if(op==="adminSalesConfig900"){if(r.data()?.role!=="admin")throw Error("Somente administrador.");const before=world.system70?.salesConfig900||{},after=validateConfig900(a,before),system70={...world.system70,salesConfig900:after};tx.set(worldRef,{system70},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now,before,after});return {ok:true,system70};}
    if(op==="edition756"){
     if(r.data()?.role!=="admin")throw Error("Somente administrador.");
     if(!["preview","public","traditional"].includes(a.mode))throw Error("Modo visual inválido.");
     const theme=normalizeTheme({...world.theme,edition756:a.mode,edition757:a.mode});
     tx.set(worldRef,{theme},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now,before:world.theme?.edition756||"preview",after:a.mode});return {ok:true,theme};
    }
    if(["saveUpdate751","deleteUpdate751","saveEventTemplate751","deleteEventTemplate751"].includes(op)){
     if(r.data()?.role!=="admin")throw Error("Somente administrador.");let patch;
     if(op==="saveUpdate751"||op==="deleteUpdate751")patch={updates751:updateCards751(world,a,E.uid)};
     else {let rows=[...(world.eventTemplates751||[])];if(op==="deleteEventTemplate751"){if(!rows.some(t=>t.id===a.id))throw Error("Modelo inexistente.");rows=rows.filter(t=>t.id!==a.id);}
      else{const title=String(a.title||"").trim().slice(0,100),metric=String(a.metric||""),goal=int(a.goal),hours=Number(a.durationHours||(a.end-a.start)/3600000||24);if(!title||!Object.hasOwn(EVENT_METRICS,metric)||!Number.isFinite(hours)||hours<1/60||hours>8760)throw Error("Modelo inválido.");const stages=validateStageScopes(normalizeStages(a.stages||[],eventRewardLookup,null,E.uid));if(!goal&&!stages.length||stages.reduce((n,t)=>n+t.duration,0)>hours*3600000)throw Error("Metas ou duração inválidas.");const row={id:a.templateId751||"tpl-"+E.uid(),title,description:String(a.description||"").slice(0,500),metric,goal,scope:normalizeScope(metric,a.scope),durationHours:hours,stages,image:themeImage(a.image),artModelId:a.artModelId?ID(a.artModelId):null,background:sceneId(a.background),...normalizeCampaignReward(a,eventRewardLookup)};adminRewardOverrides754(row,a,"admin");if(row.artModelId&&!getItem(row.artModelId))throw Error("Veículo inválido.");if(a.templateId751&&!rows.some(t=>t.id===a.templateId751))throw Error("Modelo inexistente.");rows=[row,...rows.filter(t=>t.id!==row.id)];if(rows.length>40)throw Error("Limite de 40 modelos salvos.");}
      patch={eventTemplates751:rows};
     }
     if(new TextEncoder().encode(JSON.stringify({...world,...patch})).length>760000)throw Error("Limite do documento compartilhado.");tx.set(worldRef,patch,{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now});return {ok:true,...patch};
    }
    if(op==="salesGoal744"){if(r.data()?.role!=="admin")throw Error("Somente administrador.");const cfg=normalizeSalesGoal744(a,cars,now);tx.set(worldRef,{salesGoal744:cfg},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now,before:world.salesGoal744||{},after:cfg});return {ok:true,salesGoal744:cfg};}
    if(op==="balance73"){if(r.data()?.role!=="admin")throw Error("Somente administrador.");const catalog={...(world.catalog||{})},before=catalog.__balance73||{};catalog.__balance73=normalizeBalance73(a,now);tx.set(worldRef,{catalog},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now,before,after:catalog.__balance73});return {ok:true,catalog};}
    if(op==="editMilestone763"){if(r.data()?.role!=="admin")throw Error("Somente administrador.");const system70={...(world.system70||{})},before=milestoneEntries(world),id=Number(a.year)+"-"+Number(a.index);system70.milestones763=editMilestone(before,a,eventRewardLookup,now);if(new TextEncoder().encode(JSON.stringify({...world,system70})).length>760000)throw Error("Limite do documento compartilhado.");if(w.exists())tx.update(worldRef,{system70});else tx.set(worldRef,{system70});tx.set(this.auto("audit"),{actor:uid,op,at:now,before:before[id]||null,after:system70.milestones763[id]||null});return {ok:true,system70};}
    if(op==="editTrack"){if(r.data()?.role!=="admin")throw Error("Somente administrador.");const catalog={...(world.catalog||{})},before=catalog.__eventTracks||{};catalog.__eventTracks=editTrack(before,a,eventRewardLookup);const track754=catalog.__eventTracks[a.kind+":"+a.index+":"+a.tier];if(track754?.reward)track754.reward.adminOverride754=true;if(new TextEncoder().encode(JSON.stringify({...world,catalog})).length>760000)throw Error("Limite do documento.");tx.set(worldRef,{catalog},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now,before:before[a.kind+":"+a.index+":"+a.tier]||null,after:catalog.__eventTracks[a.kind+":"+a.index+":"+a.tier]||null});return {ok:true,catalog};}
    if(["marketControl","manualNews"].includes(op)){
     if(r.data()?.role!=="admin")throw Error("Somente administrador.");
     const catalog={...(world.catalog||{})},before=catalog.__marketControl||{groups:{},news:null},next=plain(before);
     if(op==="marketControl"){const group=String(a.group||"");if(!cars.some(c=>vehicleGroups(c).includes(group)))throw Error("Categoria inválida.");const delta=Number(a.delta);if(!Number.isFinite(delta)||delta< -90||delta>100)throw Error("Variação entre -90% e +100%.");next.groups??={};next.groups[group]={delta:delta/100,blocked:a.blocked==="true"};}
     else {const news=[...MARKET_NEWS,...DISASTERS,...MACRO_EVENTS72][Number(a.news)];if(a.news==="auto"){next.news=null;next.story=null;}else {if(!news)throw Error("Notícia inválida.");if(news.description){next.story={...news,start:now,end:now+21600000};next.news=null;}else next.news={...news,start:now};}}
     catalog.__marketControl=next;tx.set(worldRef,{catalog},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now,before,after:next});return {ok:true,catalog};
    }
    if(["theme","sendMail","editMail","archiveMail"].includes(op)){
     if(r.data()?.role!=="admin")throw Error("Somente administrador.");
     let patch;
     if(op==="theme")patch={theme:normalizeTheme({...a.theme,edition756:world.theme?.edition756||"preview",edition757:world.theme?.edition757})};
     else {let mail=(world.mail||[]).filter(m=>m.end>now);
      if(op==="sendMail"){if(mail.length>=100)throw Error("Limite de 100 mensagens ativas/programadas.");mail.push(makeMail(a,now,"mail-"+E.uid(),privilegedReward754(a,r.data()?.role)));}
      else if(op==="editMail"){const i=mail.findIndex(m=>m.id===a.id);if(i<0)throw Error("Mensagem inexistente.");mail[i]={...makeMail(a,now,a.id,privilegedReward754(a,r.data()?.role)),createdAt:mail[i].createdAt};}
      else {if(!mail.some(m=>m.id===a.id))throw Error("Mensagem inexistente.");mail=mail.filter(m=>m.id!==a.id);}
      patch={mail};
     }
     if(new TextEncoder().encode(JSON.stringify({...world,...patch})).length>760000)throw Error("Limite do documento compartilhado. Use imagens por URL.");
     if(w.exists())tx.update(worldRef,patch);else tx.set(worldRef,patch);
     tx.set(this.auto("audit"),{actor:uid,op,at:now});return {ok:true,...patch};
    }
    if(op==="editLaunchCampaign"){
     if(r.data()?.role!=="admin")throw Error("Somente administrador.");
     const id=ID(a.id),c=getItem(id),prev=world.launchCampaigns?.[id]||{};let next,registry=eventRegistry743(world);
     if(a.advanced==="true"){
      if(!c||c.lemans743||!Number.isFinite(c.releaseAt))throw Error("Campanha de lançamento inválida.");
      const start=int(a.start,9e12),end=int(a.end,9e12);if(start<c.announceAt-60000||end<=start||end>c.releaseAt)throw Error("A campanha deve ficar dentro da janela de anúncio e estreia.");
      const metric=a.metric;if(!Object.hasOwn(EVENT_METRICS,metric)||!String(a.title||"").trim())throw Error("Título e objetivo obrigatórios.");
      next={advanced:true,title:String(a.title).trim().slice(0,100),description:String(a.description||"").slice(0,500),image:themeImage(a.image),start,end,metric,goal:int(a.goal),scope:normalizeScope(metric,a.scope),disabled:a.disabled==="true",artModelId:a.artModelId?ID(a.artModelId):id,background:sceneId(a.background),...normalizeCampaignReward(a,eventRewardLookup),stages:validateStageScopes(normalizeStages(a.stages||[],eventRewardLookup,prev.stages||[],E.uid))};
      if(!getItem(next.artModelId)||!next.goal&&!next.stages.length||next.stages.reduce((n,t)=>n+t.duration,0)>end-start)throw Error("Arte, meta ou duração de etapas inválida.");
      adminRewardOverrides754(next,a,"admin");registry=exclusiveRewardRegistry(registry,world.events||[],{...next,id:"launch-stages-"+id},getItem);
     }else{if(prev.advanced)throw Error("A campanha já usa o editor completo; edite ou oculte nesse modo para preservar prêmios.");next=normalizeLaunchCampaign(a,c);next.image=themeImage(a.image);}
     const launchCampaigns={...(world.launchCampaigns||{}),[id]:next};
     if(new TextEncoder().encode(JSON.stringify({...world,launchCampaigns,eventExclusiveAwards:registry})).length>760000)throw Error("Limite do documento compartilhado.");
     tx.set(worldRef,{launchCampaigns,eventExclusiveAwards:registry},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,id,at:now,before:world.launchCampaigns?.[id]||null,after:next});return {ok:true,launchCampaigns};
    }
    if(["editBuiltInReward","editBuiltInEvent","editMissionReward","eventToggle74"].includes(op)){
     if(r.data()?.role!=="admin")throw Error("Somente administrador.");
     const key=op==="editMissionReward"?"missionRewards":"eventRewardOverrides",rawId=ID(a.id),id=rawId.startsWith("lemans-")?"template-lemans":rawId;
     if(op==="editMissionReward"&&!/^[fp][1-9][0-9]{0,3}$/.test(id)||op==="editMissionReward"&&Number(id.slice(1))>E.MAX_REWARD_LEVEL)throw Error("Missão inválida.");
     if(op!=="editMissionReward"&&!/^(novice-|career-|season-|period-|lemans-|template-)/.test(id))throw Error("Evento inválido.");
     const old=world[key]?.[id]||(id==="template-lemans"?LEMANS_DEFAULT:{});
     let details={};if(op==="editBuiltInEvent"){if(!Object.hasOwn(EVENT_METRICS,a.metric)||!String(a.title||"").trim())throw Error("Título e objetivo obrigatórios.");details={title:String(a.title).trim().slice(0,100),description:String(a.description||"").slice(0,500),metric:a.metric,scope:normalizeScope(a.metric,a.scope),goal:int(a.goal),durationHours:int(a.durationHours??old.durationHours??0,8760),stages:validateStageScopes(normalizeStages(a.stages??(old.stages||[]),eventRewardLookup,old.stages||[],E.uid)),image:themeImage(a.image),artModelId:a.artModelId?ID(a.artModelId):null,background:sceneId(a.background),disabled74:a.disabled==="true"};if(details.artModelId&&!getItem(details.artModelId))throw Error("Veículo inválido.");if(a.scheduleMode744){Object.assign(details,normalizeSchedule744(a,old,now));if(details.scheduleMode744==="scheduled")details.durationHours=Number(a.durationHours);}details.autoRewards=details.scheduleMode744==="scheduled"||!!details.scope||details.stages.length>0||id==="template-lemans";if(!details.goal&&!details.stages.length)throw Error("Informe a meta principal ou adicione etapas.");if(details.durationHours&&details.stages.reduce((n,t)=>n+t.duration,0)>details.durationHours*3600000)throw Error("A duração das etapas ultrapassa o período do evento.");}
     const entries={...(world[key]||{}),[id]:op==="eventToggle74"?{...old,disabled74:a.disabled==="true"}:{...old,...(op==="editBuiltInEvent"?{...normalizeCampaignReward(a,eventRewardLookup),...(r.data()?.role==="admin"&&a.adminOverride754==="true"?{adminOverride754:true}:{})}:privilegedReward754(a,r.data()?.role)),...details,edited74:true}};
     let registry=eventRegistry743(world);if(op==="editBuiltInEvent"){adminRewardOverrides754(entries[id],a,"admin");registry=exclusiveRewardRegistry(registry,world.events||[],{...entries[id],id},getItem);}
     if(new TextEncoder().encode(JSON.stringify({...world,[key]:entries,eventExclusiveAwards:registry})).length>760000)throw Error("Limite do documento compartilhado.");
     tx.set(worldRef,{[key]:entries,eventExclusiveAwards:registry},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,id,at:now});return {ok:true,[key]:entries};
    }
    if(["createSegment","editSegment","deleteSegment"].includes(op)){
     if(r.data()?.role!=="admin")throw Error("Somente administrador.");
     const old=customSegments.find(x=>x.name===a.originalName);let catalog;
     if(op==="createSegment"){const entry=makeSegment(a.name,a.background,customSegments,a.description,a.image);catalog={...(world.catalog||{}),__segments:{entries:[...customSegments,entry]}};}
     else {
      if(!old)throw Error("Categoria personalizada inexistente.");
      const others=customSegments.filter(x=>x.name!==old.name);
      if(op==="editSegment"){const entry=makeSegment(a.name,a.background,others,a.description,a.image);const entries=customSegments.map(x=>x.name===old.name?entry:x);catalog=changeSegment(world.catalog||{},cars,entries,old.name,entry.name);}
      else {const replacement=String(a.replacement||"");if(replacement===old.name||!segmentNames().includes(replacement))throw Error("Selecione a categoria de destino.");catalog=changeSegment(world.catalog||{},cars,others,old.name,replacement);}
     }
     if(new TextEncoder().encode(JSON.stringify({...world,catalog})).length>760000)throw Error("Limite do documento compartilhado.");
     if(w.exists())tx.update(worldRef,{catalog});else tx.set(worldRef,{catalog});tx.set(this.auto("audit"),{actor:uid,op,at:now});return {ok:true,catalog};
    }
    if(op==="createVehicle"){
     if(r.data()?.role!=="admin")throw Error("Somente administrador pode criar veículos.");
     const classifications=registerClassifications(a,world.catalog||{},cars);
     const id="custom-"+E.uid(),variantId="custom-"+E.uid(),pair=createVehiclePair(classifications.input,now,id,variantId,cars,classifications.allowed),catalog={...classifications.catalog,...pair};
     // Firestore limita cada documento a 1 MiB. Reserve margem para eventos e overhead.
     if(new TextEncoder().encode(JSON.stringify({...world,catalog})).length>760000)throw Error("Limite do catálogo compartilhado. Use URL de imagem HTTPS ou reduza as imagens enviadas.");
     tx.set(worldRef,{catalog},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,model:id,at:now});return {ok:true,id,catalog};
    }
    if(op==="vehicleConfig"||op==="vehicleFull"){
     if(r.data()?.role!=="admin")throw Error("Somente administrador.");
     const c=getItem(ID(a.modelId));if(!cars.includes(c))throw Error("Modelo inválido.");
     const classifications=registerClassifications(a,world.catalog||{},cars);a=classifications.input;
     const cfg=variantConfig(a,cars,c.id);
     const name=k=>String(a[k]||"").trim().slice(0,100);
     const brand=name("brand"),model=name("model");if(!brand||!model)throw Error("Informe marca e modelo.");
     const price=Number(a.price),launchPrice=Number(a.launchPrice||a.price);
     if(!Number.isSafeInteger(price)||price<1||price>1e12||!Number.isSafeInteger(launchPrice)||launchPrice<1||launchPrice>1e12)throw Error("Preço inválido.");
     const old=world.catalog?.[c.id]||{};
     const config={...(old.config||{}),...cfg,brand,model,launchPrice,normalPrice:price};
     if(a.channel&&a.channel!=="keep"){
      if(!CHANNELS.includes(a.channel)||!classifications.allowed.includes(a.segment))throw Error("Categoria inválida.");
      config.category=a.channel;config.segment=canonicalSegment(a.segment)||c.segment;config.taxonomy804=1;
     }else if(a.segment&&classifications.allowed.includes(a.segment))config.segment=canonicalSegment(a.segment)||c.segment;
     if(world.eventExclusiveAwards?.[c.id]&&!eventOnly({...c,...config}))throw Error("Este modelo já foi reservado como prêmio exclusivo e não pode voltar a outros canais.");
     if(a.color!==undefined)config.color=colorConfig(a.color);
     if(a.collection!==undefined||a.categories!==undefined||a.collections!==undefined){config.collection=name("collection")||c.collection;config.collections=[config.collection,...String(a.collections??a.categories??"").slice(0,500).split(",").map(x=>x.trim()).filter(Boolean)].slice(0,20);delete config.categories;}
     const tax=normalizeTaxonomy({...c,...config,taxonomy804:1});for(const k of ["category","segment","collection","collections","taxonomy804"])config[k]=tax[k];
     if(a.levelRequired!==undefined){const n=Number(a.levelRequired);if(a.levelRequired!==""&&(!Number.isSafeInteger(n)||n<1||n>100))throw Error("Nível inválido.");config.levelRequired=a.levelRequired===""?null:n;}
     if(a.fragments!==undefined){const n=Number(a.fragments);if(!Number.isSafeInteger(n)||n<0||n>100000)throw Error("Fragmentos inválidos.");config.fragments=n;}

     if(a.releaseMode==="now"||a.releaseMode==="date"){
      const releaseAt=a.releaseMode==="now"?0:Date.parse(String(a.release)+"-03:00");
      if(!Number.isFinite(releaseAt)||releaseAt<0||releaseAt>now+3650*86400000)throw Error("Data de lançamento inválida.");
      Object.assign(config,{releaseAt,announceAt:Math.max(0,releaseAt-15*86400000),customRelease:true});
     }
     let extra={};
     if(op==="vehicleFull"){
      if(a.marketMode!==undefined)config.marketSchedule=marketSchedule(a);
      const bounded=(key,min,max)=>{const n=Number(a[key]);if(a[key]===""||!Number.isSafeInteger(n)||n<min||n>max)throw Error("Campo inválido: "+key);return n;};
      extra={year:bounded("year",1886,2100),power:bounded("power",0,10000),seats:bounded("seats",1,100),fuel:name("fuel")||"Não informado",transmission:name("transmission")||"Não informado"};
      extra.specs={...(old.specs||{}),...Object.fromEntries(["engine","displacement","cylinders","torque","gearbox","drive","weight","acceleration","speed","body","trunk","consumption","battery","range","production","dimensions","notes"].map(k=>[k,String(a[k]??"").trim().slice(0,180)]))};
      if(a.image||a.compactImage||a.resetImage||a.clearCompact||a.background!==undefined){
       extra.media={...(old.media||{}),...visualPatch({...a,background:a.background??c.media?.background??"",existingCompact:!!c.media?.compactImage&&!a.clearCompact,...(a.clearCompact?{layered:false}:{})})};
      }
     }
     const catalog={...classifications.catalog,[c.id]:{...old,...extra,price,config}};
     if(new TextEncoder().encode(JSON.stringify({...world,catalog})).length>760000)throw Error("Limite do catálogo compartilhado.");
     if(w.exists())tx.update(worldRef,{catalog});else tx.set(worldRef,{catalog});tx.set(this.auto("audit"),{actor:uid,op,model:c.id,at:now});return {ok:true,catalog};
    }
    if(op==="vehicleMedia"){
     if(r.data()?.role!=="admin")throw Error("Somente administrador pode alterar imagens.");
     const c=getItem(ID(a.model));if(!c)throw Error("Modelo inválido.");
     const previous=world.catalog?.[c.id]||{},patch=visualPatch({...a,background:a.background??c.media?.background??"",...(a.clearCompact?{layered:false}:{}),existingCompact:!!c.media?.compactImage&&!a.clearCompact});
     if(a.image&&a.resetImage)throw Error("Escolha uma nova imagem ou restaure a original.");
     if(a.compactImage&&a.clearCompact)throw Error("Escolha um render ou remova o render antigo.");
     const catalog={...(world.catalog||{}),[c.id]:{...previous,media74:true,media:{...(c.art74&&!previous.media74?{}:previous.media||{}),...patch}}};
     if(new TextEncoder().encode(JSON.stringify({...world,catalog})).length>760000)throw Error("Limite do catálogo compartilhado. Use URL HTTPS para as imagens.");
     if(w.exists())tx.update(worldRef,{catalog});else tx.set(worldRef,{catalog});tx.set(this.auto("audit"),{actor:uid,op,model:c.id,at:now});return {ok:true,catalog};
    }
    if(op==="purgeTestAnnouncement771"){
     if(r.data()?.role!=="admin")throw Error("Somente administrador pode remover o comunicado de teste.");
     const previous=world.announcements||[],removed=previous.filter(retiredTestAnnouncement771);
     const announcements=previous.filter(a=>!retiredTestAnnouncement771(a));
     if(removed.length){tx.set(worldRef,{announcements},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now,removed:removed.map(({id,title})=>({id,title}))});}
     return {ok:true,announcements,removedCount:removed.length};
    }
    if(["announcement","editAnnouncement","endAnnouncement"].includes(op)){
     if(r.data()?.role!=="admin")throw Error("Somente administrador pode publicar comunicados.");
     let announcements=[...(world.announcements||[])];
     if(op!=="endAnnouncement"){
      if(op==="announcement"&&announcements.filter(x=>x.end>now).length>=20)throw Error("Até 20 comunicados simultâneos ou programados. Encerre um antes de publicar.");
      const reward=privilegedReward754(a,r.data()?.role),eventId=String(a.eventId||"");
      if(eventId&&!(world.events||[]).some(e=>e.id===eventId&&e.end>now))throw Error("Evento vinculado indisponível.");
      const item=makeAnnouncement(a,now,op==="editAnnouncement"?a.id:"notice-"+E.uid(),id=>!!getItem(id),{...(hasCampaignReward(reward)?{reward}:{}),...(eventId?{eventId}:{}),image:themeImage(a.image)});
      if(retiredTestAnnouncement771(item))throw Error("O comunicado de teste Fim de Ano Milionário foi retirado.");
      if(op==="editAnnouncement"){const i=announcements.findIndex(x=>x.id===a.id);if(i<0)throw Error("Comunicado indisponível.");announcements[i]={...item,createdAt:announcements[i].createdAt,updatedAt:now};}else announcements.push(item);
     }else {if(!announcements.some(x=>x.id===a.id))throw Error("Comunicado indisponível.");announcements=announcements.filter(x=>x.id!==a.id);}
     if(new TextEncoder().encode(JSON.stringify({...world,announcements})).length>760000)throw Error("Limite do documento compartilhado.");
     tx.set(worldRef,{announcements},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now});return {ok:true,announcements};
    }
    if(op==="catalog"){
     const c=getItem(ID(a.model));if(!cars.includes(c))throw Error("Modelo inválido.");
     const patch={};if(a.variant===true){if(r.data()?.role!=="admin")throw Error("Somente administrador.");const previous=world.catalog?.[c.id]?.variant||{};const fields=["name","price","level","engine","displacement","cylinders","torque","gearbox","drive","weight","acceleration","speed","body"];const key=a.field;if(!fields.includes(key))throw Error("Campo inválido.");const value=["price","level"].includes(key)?Math.max(1,int(a.value)):String(a.value).slice(0,100);patch.variant=["name","price","level"].includes(key)?{...previous,[key]:value}:{...previous,specs:{...(c.variant?.specs||{}),...(previous.specs||{}),[key]:value}};}else{if(a.price!==""&&a.price!=null)patch.price=Math.max(1,int(a.price));if(a.power!==""&&a.power!=null)patch.power=int(a.power,10000);if(a.year!==""&&a.year!=null)patch.year=int(a.year,2100);if(a.seats!==""&&a.seats!=null)patch.seats=int(a.seats,100);
     for(const k of ["fuel","transmission"])if(a[k])patch[k]=String(a[k]).slice(0,80);
     patch.specs={...(world.catalog?.[c.id]?.specs||{}),...Object.fromEntries(["engine","displacement","cylinders","torque","gearbox","drive","weight","acceleration","speed","body","trunk","consumption","battery","range","production","dimensions","notes"].filter(k=>a[k]).map(k=>[k,String(a[k]).slice(0,80)]))};
     }
     const catalog={...(world.catalog||{}),[c.id]:{...(world.catalog?.[c.id]||{}),...patch}};tx.set(worldRef,{catalog},{merge:true});tx.set(this.auto("audit"),{actor:uid,op,at:now});return {ok:true,catalog};
    }else{
     let events=(world.events||[]).filter(e=>e.end>now-7*86400000);
     let e=events.find(e=>e.id===a.id);
     let registry=eventRegistry743(world);
     if(op==="archiveEvent"){if(!e)throw Error("Evento inexistente.");e.archived=true;e.end=Math.min(now,e.end);}else if(op==="endEvent"){if(!e)throw Error("Evento inexistente.");if(e.autoRewards)e.end=Math.min(now,e.end);else events=events.filter(v=>v.id!==e.id);}
     else if(op==="startEvent"){if(!e||e.start<=now)throw Error("Somente eventos programados podem ser iniciados.");const duration=Math.max(60000,e.end-e.start);e.start=now;e.end=now+duration;}
     else if(op==="editEventReward"){if(!e)throw Error("Evento inexistente.");if(e.end<=now)throw Error("Evento encerrado.");Object.assign(e,normalizeCampaignReward(a,eventRewardLookup),{adminOverride754:r.data()?.role==="admin"&&(a.adminOverride754==="true"||a.adminOverride754===true)});registry=exclusiveRewardRegistry(registry,events,e,getItem);}
     else{
      if(op==="editEvent"&&!e)throw Error("Evento inexistente.");
      if(e&&(e.archived||e.end<=now))throw Error("Evento encerrado. Crie outro evento para evitar repetir prêmios.");
      const t=eventTemplates.find(x=>x.id===a.template);
      if(!e&&!t&&!a.title)throw Error("Informe o título do evento.");
      const start=e&&e.start<=now?e.start:int(a.start,9e12),end=a.durationHours!==undefined?start+duration744(a.durationHours):int(a.end,9e12);if(end<=start||end<=now)throw Error("Período inválido.");
      const artModelId=a.artModelId?ID(a.artModelId):null;if(artModelId&&!cars.some(c=>c.id===artModelId))throw Error("Veículo inválido.");
      const metric=a.metric||t?.metric||e?.metric||"sales";if(!Object.hasOwn(EVENT_METRICS,metric))throw Error("Objetivo inválido.");
      const next={id:e?.id||"admin-"+E.uid(),title:String(a.title||e?.title||t?.title||"Evento").slice(0,100),description:String(a.description||"").slice(0,500),image:themeImage(a.image),metric,scope:normalizeScope(metric,a.scope),goal:int(a.goal),...normalizeCampaignReward(a,eventRewardLookup),artModelId,background:sceneId(a.background),start,end,autoRewards:!!a.scope||!!e?.autoRewards||Array.isArray(a.stages),stages:validateStageScopes(normalizeStages(a.stages||[],eventRewardLookup,e?e.stages||[]:null,E.uid))};
      if(!next.goal&&!next.stages.length)throw Error("Informe a meta principal ou adicione etapas.");if(next.stages.reduce((n,t)=>n+t.duration,0)>end-start)throw Error("A duração das etapas ultrapassa o período do evento.");
      adminRewardOverrides754(next,a,r.data()?.role);registry=exclusiveRewardRegistry(registry,events,next,getItem);
      if(e)events=events.map(v=>v.id===e.id?next:v);else{if(events.length>=60)throw Error("Limite de 60 eventos recentes ou programados.");events.push(next);}
     }
     if(new TextEncoder().encode(JSON.stringify({...world,events,eventExclusiveAwards:registry})).length>760000)throw Error("Limite do documento compartilhado.");
     tx.set(worldRef,{events,eventExclusiveAwards:registry},{merge:true});
     tx.set(this.auto("audit"),{actor:uid,op,at:now});return {ok:true,events};

    }
    tx.set(this.auto("audit"),{actor:uid,op,at:now});return {ok:true};
   });
  }
  if(op==="draw"){
   if(role!=="admin")throw Error("Sorteios administrativos exclusivos do administrador.");
   const reward=privilegedReward754(a,"admin"),pack=String(a.pack||""),tier=int(a.vipTier||0,3),days=tier?int(a.vipDays,3650):0;
   if(tier&&!days)throw Error("Informe dias VIP.");
   const lot=[];for(let i=0;i<8;i++){const id=String(a["lotId"+i]||"");if(!id)continue;const quantity=int(a["lotQty"+i]||1,50);if(!quantity||!eventRewardLookup(id,"car"))throw Error("Modelo de lote inválido.");lot.push({carId:id,carQuantity:quantity,adminOverride754:true});}
   if(lot.reduce((n,r)=>n+r.carQuantity,0)>100)throw Error("Limite de 100 veículos por sorteio.");
   if(!hasCampaignReward(reward)&&!pack&&!days&&!lot.length)throw Error("Informe um prêmio.");
   const players=(await this.rank(true)).filter(p=>a.eligibility!=="online"||now-(p.updated||0)<=120000);if(!players.length)throw Error("Nenhum jogador elegível.");
   // Embaralhar e excluir suspensos, inclusive se a suspensão ocorrer durante o sorteio.
   for(let i=players.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[players[i],players[j]]=[players[j],players[i]];}
   for(const winner of players){const target=ID(winner.uid),result=await this.tx(async tx=>{
    const [p,w,r,caller]=await Promise.all([tx.get(this.doc("players",target)),tx.get(worldRef),tx.get(this.doc("roles",target)),tx.get(this.doc("roles",uid))]);
    notBanned(caller.data());if(caller.data()?.role!=="admin")throw Error("Permissão alterada.");if(r.data()?.banned||!p.exists())return null;
    const world=w.data()||{},state=prepare(p.data().state,world,now),before={cash:state.cash,pistons:state.pistons,inventoryCount:state.inventory.length,vipUntil:state.vipUntil||0};
    E.grantCampaignReward(state,reward);for(const item of lot)E.grantCampaignReward(state,item);if(pack)adminEdit(state,{operation:"pack",pack},"admin");if(days)adminEdit(state,{operation:"adminVip",tier,days},"admin");
    this.writePlayer(tx,target,state,now);tx.set(this.auto("audit"),{actor:uid,target,op,reward,pack,tier,days,lot,at:now,before,after:{cash:state.cash,pistons:state.pistons,inventoryCount:state.inventory.length,vipUntil:state.vipUntil||0}});
    if(a.announce==="true"){const mail=(world.mail||[]).filter(m=>m.end>now);if(mail.length>=100)throw Error("Caixa de comunicados cheia.");mail.push(makeMail({type:"Anúncio",title:"Resultado do sorteio",body:"Parabéns, "+String(state.name).slice(0,50)+"! Os prêmios foram entregues à conta sorteada."},now,"draw-"+E.uid(),{}));tx.set(worldRef,{mail},{merge:true});}
    return {winner:state.name,state:target===uid?plain(state):null,stateUid:target===uid?uid:null};
   });if(result)return result;}
   throw Error("Nenhum jogador elegível.");
  }
  const target=ID(a.uid);
  return this.tx(async tx=>{
   const [p,w,r,c]=await Promise.all([tx.get(this.doc("players",target)),tx.get(worldRef),tx.get(this.doc("roles",target)),tx.get(this.doc("roles",uid))]);
   notBanned(c.data());if(!staffRole(c.data()?.role))throw Error("Permissão alterada.");if(r.data()?.role==="admin"&&role!=="admin")throw Error("Administrador protegido.");
   if(!p.exists())throw Error("Jogador inexistente.");const world=w.data()||{},root=p.data().state,branch=a.branchId?ID(a.branchId):"";ensureBranches(root,E.newGame,now);advanceBranchTrips(root,now);const s=prepare(activeProfile(root,branch),world,now);const fields=["cash","pistons","fragments","level","capacity","xp","score","quotaSales","quotaPurchases","financeCount","channelQuota","adminQuotaLimits","bills","vipLevel","vipUntil","name"];const snapshot=x=>plain({...Object.fromEntries(fields.map(k=>[k,x[k]??null])),inventoryCount:x.inventory.length,unit:a.unit?x.inventory.find(u=>u.id===a.unit)||null:null,finance:{marketingDue:x.empire?.marketingDue||0,salaryDue:x.empire?.salaryDue||0,debt:x.empire?.debt||0}});const before=snapshot(s);let delivered=null,expedited=null,generated=null;if(op==="adminSalesOffer900"){if(c.data()?.role!=="admin")throw Error("Somente administrador.");generated=adminOffer900(s,a,now);}else if(op==="adminTimer769"){if(c.data()?.role!=="admin")throw Error("Somente administrador.");expedited=expediteTimers769(s,a,now);}else if(op==="adminCompleteDeliveries753"){if(c.data()?.role!=="admin")throw Error("Somente administrador.");delivered=adminCompleteDeliveries753(root,branch,{ids:a.units,all:a.mode==="all"||a.mode==="network",network:a.mode==="network"},now);}else{adminEdit(s,a,role);if(branch&&op==="rename"){const b=root.career72?.branches?.find(x=>x.id===branch);if(b)b.name=s.name;}}const safe=this.writePlayer(tx,target,s,now,root);tx.set(this.auto("audit"),{actor:uid,target,branchId:branch,op,at:now,before,after:snapshot(s),...(delivered?{deliveredCount:delivered.count,deliveredIds:delivered.ids}: {}),...(expedited?{expedited}: {}),...(generated?{offer:generated}: {})});return {ok:true,state:target===uid?safe:null,stateUid:target===uid?uid:null,...(delivered?{deliveredCount:delivered.count}: {}),...(expedited?{expeditedCount:expedited.length}: {})};
  });
 }
 exchange(a){this.check();const uid=this.user.uid;return this.enqueue(async()=>{await this.refreshServerClock806();const r=await this.exchangeOperation(a);if(r.world)this.world=r.world;if(r.state)this.adoptState(r.state,uid);return {...r,state:this.user?.uid===uid?this.state:r.state};});}
 async exchangeOperation(a){
  const uid=this.user.uid,now=gameNow(),op=a.operation,branch=this.activeBranch750||"";
  return this.tx(async tx=>{
   const [p,r,w]=await Promise.all([tx.get(this.doc("players",uid)),tx.get(this.doc("roles",uid)),tx.get(this.doc("world","current"))]);notBanned(r.data());
   assertPlayable(w.data()||{},r.data()?.role,this.maintenanceFallback);if(!p.exists())throw Error("Crie sua conta.");const priorPlayer=p.data().state,raw=plain(priorPlayer),requestId=typeof a.requestId==="string"&&a.requestId.length<=100?a.requestId:null,kind="exchange:"+op,receipt=receiptFor(branch?raw.branchProfiles750?.[branch]||{}:raw,requestId,kind);
   if(receipt)return {...receipt.result,state:plain(raw)};
   assertSystem(w.data()||{},systemForExchange(op),r.data()?.role);
   if(branch&&op.startsWith("club"))throw Error("A associação ao clube é gerenciada pela matriz.");ensureBranches(raw,E.newGame,now);advanceBranchTrips(raw,now);const s=prepare(activeProfile(raw,branch),w.data()||{},now);
   const finish=result=>{rememberReceipt(s,requestId,kind,result,now);const safe=this.writePlayer(tx,uid,s,now,raw,priorPlayer);return {...result,state:safe,world:w.data()||{}};};
   if(["clubProfile72","clubMessage72","clubResearch72","clubRole72","clubClaim72"].includes(op)){
    const clubId=s.expansion70?.clubId;if(!clubId)throw Error("Você não possui clube.");const clubRef=this.doc("clubs70",clubId),club=(await tx.get(clubRef)).data();if(!club?.members?.[uid])throw Error("Associação indisponível.");
    const d=this.d,profile=d.doc(this.db,"clubs70",clubId,"details","profile"),detail=(await tx.get(profile)).data()||{};
    if(op==="clubProfile72"||op==="clubRole72"){if(club.owner!==uid)throw Error("Somente fundador.");const next={logo:detail.logo||"🏁",theme:detail.theme||"Azul",headquarters:detail.headquarters||"Sede 44K",roles:detail.roles||{}};
     if(op==="clubProfile72"){next.logo=["🏁","🏎️","🛡️","🏆","⚡","🔧"].includes(a.logo)?a.logo:"🏁";next.theme=["Azul","Ouro","Racing","Carbono"].includes(a.theme)?a.theme:"Azul";next.headquarters=String(a.headquarters||"Sede 44K").trim().slice(0,50)||"Sede 44K";}
     else{if(a.member===uid||!club.members[a.member])throw Error("Membro inválido.");if(!["Vice-presidente","Diretor","Membro"].includes(a.role))throw Error("Cargo inválido.");next.roles={...next.roles,[a.member]:a.role};next.roles=Object.fromEntries(Object.entries(next.roles).filter(([id])=>club.members[id]));}tx.set(profile,next);return finish({ok:true});}
    if(op==="clubMessage72"){const text=String(a.text||"").trim().slice(0,300);if(!text)throw Error("Escreva uma mensagem.");tx.set(d.doc(d.collection(this.db,"clubs70",clubId,"messages")),{uid,name:s.name,text,at:now});return finish({ok:true});}
    const refs=Object.keys(club.members).map(id=>d.doc(this.db,"clubs70",clubId,"contributions",id)),entries=await Promise.all(refs.map(r=>tx.get(r))),own=entries.find(e=>e.id===uid)?.data()||{};
    const week=Math.floor((now+3*86400000)/604800000);
    if(op==="clubResearch72"){const points=Math.min(100,Math.max(0,Number(s.career72?.stats?.research||0)*5+Math.max(0,(s.sales||0)-club.members[uid].startSales)));const model=s.inventory.find(u=>u.id===a.unit);if(!model||!getItem(model.modelId))throw Error("Escolha um veículo próprio.");tx.set(d.doc(this.db,"clubs70",clubId,"contributions",uid),{uid,name:s.name,week,points,modelId:model.modelId,at:now});return finish({ok:true});}
    if(op==="clubClaim72"){const total=entries.reduce((n,e)=>{const x=e.data();return n+(x?.week===week?x.points:0);},0);if(total<100||own.week!==week||own.points<=0)throw Error("Meta coletiva ainda não alcançada.");s.clubClaims72??=[];const key=clubId+":"+week;if(s.clubClaims72.includes(key))throw Error("Prêmio já resgatado.");s.clubClaims72=[...s.clubClaims72,key].slice(-30);s.cash+=10000;s.xp+=100;return finish({ok:true});}
   }
   if(["clubCreate70","clubJoin70","clubLeave70","clubContribute70"].includes(op)){
    s.expansion70??={};const e=s.expansion70,member={name:s.name,joined:now,startSales:s.sales||0,week:Math.floor((now+3*86400000)/604800000),score:0};
    if(op==="clubCreate70"){if(e.clubId)throw Error("Saia do clube atual primeiro.");const name=sanitizeName(a.name);const ref=this.auto("clubs70");tx.set(ref,{name,owner:uid,created:now,members:{[uid]:member}});e.clubId=ref.id;return finish({ok:true});}
    const ref=this.doc("clubs70",ID(op==="clubJoin70"?a.id:e.clubId)),c=(await tx.get(ref)).data();if(!c)throw Error("Clube indisponível.");const members={...c.members},current=members[uid];if(op==="clubJoin70"){if(e.clubId||current||Object.keys(members).length>=25)throw Error("Clube cheio ou associação já ativa.");members[uid]=member;e.clubId=ref.id;}
    else{if(!current||e.clubId!==ref.id)throw Error("Você não participa deste clube.");if(op==="clubLeave70"){if(c.owner===uid&&Object.keys(members).length>1)throw Error("O fundador só pode dissolver o clube quando for o único membro.");delete e.clubId;delete members[uid];if(c.owner===uid){tx.delete(ref);return finish({ok:true});}}
    else{const week=member.week,baseline=current.week===week?current.startSales:(s.sales||0);members[uid]={...current,name:s.name,week,startSales:baseline,score:Math.max(0,(s.sales||0)-baseline)};}}
    tx.update(ref,{members});return finish({ok:true});
   }
   if(op==="broadcastReply"||op==="megaphone")throw Error("Megafone descontinuado.");
   if(op==="houseBid73"){
    requireFeature(s,"auctions",now);const ref=this.doc("listings",ID(a.id)),snap=await tx.get(ref),persisted=snap.data(),current=persisted?.house73?{...persisted,id:ref.id}:[...houseSchedule(cars,now,s.auctionSchedule769),...shareholderSchedule767(cars,now)].find(x=>x.id===a.id&&x.at<=now&&now<x.end);if(!current||current.at>now||current.end<=now)throw Error("Rodada encerrada.");
    if(current.shareholder767){const eq=(await tx.get(this.doc("companies762",companyKey762("auction",round762(now,s.marketClock769))))).data(),q=eq?exchangeQuote762(eq,uid,s,now):null;if(q?.qty!==100||q.governance>0)throw Error("Controle integral da Casa de Leilões e governança em dia necessários.");}
    const l=snap.exists()?snap.data():current;if(!l.house73||l.status!=="open"||l.end<=now||l.modelId!==current.modelId)throw Error("Lote indisponível.");
    const stand=houseStanding(l,now);if(stand.leader===uid)throw Error("Você já está liderando.");const price=stand.next,id=E.uid();if(current.shareholder767&&price>current.basePrice*15)throw Error("Limite de 1500% do valor-base.");if(a.buyer74){const c=getItem(l.modelId),total=auctionQuote(c,price).total;if(!buyerCan74(s,c,"auction",total,now))throw Error("A oportunidade excede as regras de aquisição.");buyerDone74(s,c,"auction",total,now);}if(l.leader===uid){const previous=s.sharedReservations.find(r=>r.kind==="bid"&&r.id===l.bidId);if(previous){s.cash+=previous.total||previous.price;s.sharedReservations=s.sharedReservations.filter(r=>r!==previous);}}reserve(s,{kind:"bid",id,listingId:ref.id,price,modelId:l.modelId});const change={leader:uid,leaderName:s.name,price,bidId:id,bidCount:(l.bidCount||0)+1,bidHistory:[...(l.bidHistory||[]),{name:s.name,amount:price,at:now}].slice(-30)};
    if(snap.exists())tx.update(ref,change);else {const {id:_,...data}=current;tx.set(ref,{...data,...change});}return finish({ok:true});
   }
   if(op==="auctionLot73"){
    requireAuctionWindow762(now,3600000,s.auctionSchedule769);requireFeature(s,"auctions",now);if(activePlayerListing(s))throw Error("Já existe um anúncio ativo.");
    const ids=[...new Set(Array.isArray(a.units)?a.units:[])];if(ids.length<2||ids.length>5)throw Error("Escolha 2 a 5 veículos.");
    const units=ids.map(id=>s.inventory.find(u=>u.id===id)),models=units.map(u=>getItem(u?.modelId));if(units.some((u,i)=>!u||restrictedAuction(models[i])||u.service||u.displayed||u.exhibition||u.warrantyLoan||u.branch72||u.history?.quarantine))throw Error("Veículo não pode ser leiloado.");
    const basePrice=models.reduce((n,c)=>n+(c.editableBasePrice||c.basePrice||c.price),0),price=int(a.price);if(price<Math.round(basePrice*.8)||price>basePrice*15)throw Error("Lance inicial entre 80% e 1500% do valor-base.");
    const ref=this.auto("listings"),vehicles=[];for(const u of units){const r=reserve(s,{kind:"listing",channel:"auction",id:E.uid(),listingId:ref.id,unitId:u.id,modelId:u.modelId,lot73:true,price});r.vehicle.lotBase73=getItem(u.modelId).editableBasePrice||getItem(u.modelId).basePrice||getItem(u.modelId).price;vehicles.push(r.vehicle);}
    tx.set(ref,{uid,branch750:branch,name:s.name,modelId:vehicles[0].modelId,unitId:vehicles[0].id,vehicle:vehicles[0],vehicles,lot73:true,price,basePrice,description:"Coleção de "+vehicles.length+" veículos",kind:"auction",status:"open",at:now,end:now+3600000,bidCount:0});return finish({id:ref.id});
   }
   if(["want","offerCar","auctionCar"].includes(op)){
    requireFeature(s,op==="auctionCar"?"auctions":"connect",now);
    if(op!=="auctionCar"&&!s.club&&!staffRole(r.data()?.role))throw Error("Publicar classificados exige Super Concessionária.");
    const model=ID(a.model),c=getItem(model),price=int(a.price);if(!cars.includes(c)||eventOnly(c)||price<1||price>c.price*(op==="auctionCar"&&c.category==="VIP"?30:15))throw Error("Modelo ou preço inválido.");
    const kind=op==="want"?"want":op==="auctionCar"?"auction":"sell";if(kind!=="auction"&&s.marketPrivacy&&s.marketPrivacy!=="public")throw Error("Altere a privacidade do Marketplace para receber ofertas.");const quantity=kind==="sell"?int(a.quantity||1,10):1;
    if(quantity<1)throw Error("Quantidade inválida.");
    if(kind==="auction")requireAuctionWindow762(now,120000,s.auctionSchedule769);if(kind==="auction"&&(restrictedAuction(c,now)||activePlayerListing(s)))throw Error("Categoria exclusiva ou anúncio já ativo.");
    if(kind==="auction"&&price<Math.round(c.price*(c.category==="VIP"?1.1:.8)))throw Error("Lance inicial mínimo: "+(c.category==="VIP"?"110%":"80%")+" do valor-base.");
    if(kind==="auction"&&c.category==="Supercoleção")throw Error("Supercoleção somente em negociação direta.");
    const units=kind==="want"?[]:s.inventory.filter(u=>u.modelId===model&&!u.service);
    const selected=kind==="want"?null:units.find(u=>u.id===a.unit);
    if(kind!=="want"&&(!selected||units.length<quantity))throw Error("Unidades indisponíveis.");
    const available=selected?[selected,...units.filter(u=>u.id!==selected.id)]:[],ids=[];
    if(kind==="sell"&&s.tutorialComplete){const fee=Math.round(price*config900(s).listFee)*quantity;bankTransfer900(s,-fee,"Marketplace · listagem",c.model);bankVolume900(s,0,fee);}
    for(let i=0;i<quantity;i++){
      const lot=this.auto("listings");let vehicle=null,unitId=null;
      if(kind!=="want"){unitId=available[i].id;vehicle=reserve(s,{kind:"listing",channel:kind==="auction"?"auction":"marketplace",id:lot.id,listingId:lot.id,unitId,modelId:model}).vehicle;}
      tx.set(lot,{uid,branch750:branch,name:s.name,modelId:model,unitId,vehicle,price,basePrice:c.price,description:String(a.description||"").slice(0,400),advertisedCondition:Math.max(0,Math.min(100,Number(a.advertisedCondition??vehicle?.condition??100)||0)),kind,status:"open",at:now,end:now+(kind==="auction"?120000:7*86400000),bidCount:0});ids.push(lot.id);
    }
    return finish({id:ids[0],ids});
   }
   // A proposta de lote contém reservas independentes: cada unidade pode ser aceita
   // pelo vendedor sem transferir saldo ou veículo antes do aceite.
   if(op==="bulkOffer"){
    requireFeature(s,"connect",now);const ids=[...new Set(String(a.ids||"").split(",").filter(Boolean).map(ID))];const quantity=int(a.quantity,10),price=int(a.price);
    if(!quantity||quantity>ids.length||!price)throw Error("Quantidade ou preço inválido.");
    const docs=await Promise.all(ids.slice(0,quantity).map(id=>tx.get(this.doc("listings",id))));const first=docs[0].data();if(first){const profile=(await tx.get(this.doc("leaderboard",first.uid))).data();if(profile?.marketPrivacy&&profile.marketPrivacy!=="public")throw Error("Este jogador não recebe propostas.");}
    if(!first||eventOnly(getItem(first.modelId))||docs.some(d=>{const l=d.data();return !l||l.uid!==first.uid||l.modelId!==first.modelId||l.uid===uid||l.status!=="open"||l.kind!=="sell"||l.end<=now||price>(l.basePrice||getItem(l.modelId).price)*15;}))throw Error("Lote mudou; abra o perfil novamente.");
    for(const d of docs){const l=d.data(),ref=this.auto("offers");reserve(s,{kind:"offerCash",id:ref.id,listingId:d.id,price,modelId:l.modelId});tx.set(ref,{listingId:d.id,from:uid,to:l.uid,modelId:l.modelId,unitId:null,vehicle:null,price,name:s.name,status:"open",at:now});}
    return finish({ok:true});
   }
   const listing=this.doc("listings",ID(a.id)),snap=await tx.get(listing),l=snap.data();
   if(!l||l.status!=="open"||l.end<=now)throw Error("Anúncio encerrado.");
   if(op==="cancel"){if(l.detran762)throw Error("Lote em custódia do Detran.");if(l.uid!==uid||(l.branch750||"")!==branch||l.leader)throw Error("Não é possível cancelar este lote.");tx.update(listing,{status:"closed"});for(const reserve of [...reservations(s)])if(reserve.listingId===listing.id)settleReservation(s,reserve,{...l,status:"closed"},now);return finish({ok:true});}
   if(eventOnly(getItem(l.modelId)))throw Error("Exclusivo de eventos: não negociável.");
   if(op==="makeOffer"){
    if(l.house73)throw Error("Use o lance da Casa 44K.");if(l.kind==="auction")requireAuctionWindow762(now,0,s.auctionSchedule769);if(l.kind==="auction"&&(restrictedAuction(getItem(l.modelId),now)||(l.vehicles||[]).some(v=>restrictedAuction(getItem(v.modelId),now))))throw Error("Categoria exclusiva.");
    if(l.kind!=="auction"){const profile=(await tx.get(this.doc("leaderboard",l.uid))).data();if(profile?.marketPrivacy&&profile.marketPrivacy!=="public")throw Error("Este jogador não recebe propostas.");}
    requireFeature(s,l.kind==="auction"?"auctions":"connect",now);
    if(l.uid===uid)throw Error("Seu próprio anúncio.");const price=l.kind==="auction"&&a.autoMinimum==="true"?(l.leader?l.price+Math.max(100,Math.round(l.price*.035)):l.price):int(a.price);if(price<1||price>(l.basePrice||getItem(l.modelId).price)*(l.kind==="auction"&&getItem(l.modelId)?.category==="VIP"?30:15))throw Error("Valor inválido.");
    if(a.buyer74){const c=getItem(l.modelId),channel=l.kind==="auction"?"auction":"marketplace",total=channel==="auction"?auctionQuote(c,price).total:price+(requiresDelivery(c)?deliveryQuote(c,price).fee:0);if(l.lot73||!["auction","sell"].includes(l.kind)||!buyerCan74(s,c,channel,total,now))throw Error("A oportunidade excede as regras de aquisição.");buyerDone74(s,c,channel,total,now);}
    if(l.kind==="auction"){
     if(l.leader===uid)throw Error("Você já lidera.");if(price<(l.leader?l.price+Math.max(100,Math.round(l.price*.035)):l.price))throw Error("Lance abaixo do mínimo.");
     const id=E.uid();reserve(s,{kind:"bid",id,listingId:listing.id,price,modelId:l.modelId,detranDebt762:l.detranDebt762||0,...(l.lot73?{vehicles:l.vehicles,lot73:true}:{})});
     tx.update(listing,{leader:uid,leaderName:s.name,price,bidId:id,bidCount:(l.bidCount||0)+1,bidHistory:[...(l.bidHistory||[]),{name:s.name,amount:price,at:now}].slice(-30)});
    }else{
     const ref=this.auto("offers");let vehicle=null,unitId=null;
     if(l.kind==="want"){unitId=ID(a.unit);vehicle=reserve(s,{kind:"offerVehicle",id:ref.id,listingId:listing.id,unitId,modelId:l.modelId,price}).vehicle;}
     else reserve(s,{kind:"offerCash",id:ref.id,listingId:listing.id,price,modelId:l.modelId});
     tx.set(ref,{listingId:listing.id,from:uid,to:l.uid,modelId:l.modelId,unitId,vehicle,price,name:s.name,status:"open",at:now});
    }
    return finish({ok:true});
   }
   if(op==="acceptOffer"){
    if(l.uid!==uid||(l.branch750||"")!==branch||l.kind==="auction")throw Error("Oferta indisponível.");
    const ref=this.doc("offers",ID(a.offer)),o=(await tx.get(ref)).data();
    if(!o||o.listingId!==listing.id||o.to!==uid||o.status!=="open")throw Error("Oferta indisponível.");
    if(l.kind==="want")acceptWant(s,o.vehicle,o.price);else{
     const escrow=reservations(s).find(x=>x.kind==="listing"&&x.listingId===listing.id);if(!escrow)throw Error("Veículo não está reservado.");settleReservation(s,escrow,{...l,status:"sold",price:o.price,acceptedOffer:ref.id},now);
    }
    tx.update(ref,{status:"accepted"});tx.update(listing,{status:"sold",price:o.price,acceptedOffer:ref.id});return finish({ok:true});
   }
   throw Error("Operação desconhecida.");
  });
 }
 watch(handler){
  this.stopWatch();if(!this.user)return;const d=this.d,uid=this.user.uid,session=this.session,active=()=>this.user?.uid===uid&&this.session===session;
  this.watchHandler801=handler;
  const subscribe=(ref,key,transform=x=>x.data())=>this.unsubs.push(d.onSnapshot(ref,s=>{if(active()){this.performance801.snapshot(s);handler(key,transform(s));}},e=>{if(active())handler("error",e.message);}));
  if(!this.blocked())this.unsubs.push(d.onSnapshot(this.doc("players",uid),async snap=>{if(!active()||snap.metadata?.hasPendingWrites)return;this.performance801.snapshot(snap);
   try{const h=await this.playerStorage803.hydrate(snap,async ref=>{this.performance801.read();return deadline(d.getDoc(ref),8000);});if(active()&&this.adoptState(h.state,uid))handler("state",this.state);}
   catch(e){if(active())console.warn("Módulos em atualização:",e.message);}
  },e=>{if(active())handler("error",e.message);}));
  subscribe(this.doc("roles",uid),"role",s=>s.data()||{});
  let worldSeq911=0;
  this.unsubs.push(d.onSnapshot(this.doc("world","current"),async snap=>{
   if(!active())return;const seq=++worldSeq911;this.performance801.snapshot(snap);
   try{const h=await this.catalogCache911.hydrate(snap,ref=>{this.performance801.read();return deadline(d.getDoc(ref),8000);},this.doc("worldCatalog911","current"));if(active()&&seq===worldSeq911)handler("world",h.data()||{});}
   catch(e){if(active()&&seq===worldSeq911)console.warn("Catálogo:",e.message);}
  },e=>{if(active())handler("error",e.message);}));

  this.countWatch801();
 }
 countWatch801(){this.performance801.watchers=this.unsubs.length+this.tradeWatch801.size+(this.detranUnsub?1:0);}
 setTradeScope801({listings=false,offers=false,reservations=[]}={}){
  if(!this.user||!this.watchHandler801||this.blocked()){for(const f of this.tradeWatch801.values())f();this.tradeWatch801.clear();this.countWatch801();return;}
  const d=this.d,uid=this.user.uid,session=this.session,handler=this.watchHandler801,desired=new Map(),rows=s=>s.docs.map(x=>({id:x.id,...x.data()}));
  if(listings)desired.set("listings",{ref:()=>d.query(this.col("listings"),d.orderBy("at","desc"),d.limit(100)),key:"listings",transform:rows});
  if(offers)desired.set("offers",{ref:()=>d.query(this.col("offers"),d.where("to","==",uid),d.limit(100)),key:"offers",transform:rows});
  // Custody stays live even outside marketplace/auctions, including listings
  // that fall out of the 100 most recent shared rows.
  for(const id of [...new Set(reservations)].filter(id=>typeof id==="string"&&id.length&&id.length<=128&&!id.includes("/")).slice(0,20)){
   desired.set("reservation:"+id,{ref:()=>this.doc("listings",id),key:"reservation801",transform:s=>({id,...(s.data()||{status:"missing"})})});
  }
  for(const [key,unsub] of this.tradeWatch801)if(!desired.has(key)){unsub();this.tradeWatch801.delete(key);}
  for(const [key,config] of desired)if(!this.tradeWatch801.has(key)){
   const active=()=>this.user?.uid===uid&&this.session===session&&this.tradeWatch801.has(key);
   const unsub=d.onSnapshot(config.ref(),snap=>{if(active()){this.performance801.snapshot(snap);handler(config.key,config.transform(snap));}},e=>{if(active())handler("error",e.message);});
   this.tradeWatch801.set(key,unsub);
  }
  this.countWatch801();
 }
 watchDetran(handler){
  this.stopDetran();if(!this.user||this.blocked())return;
  const d=this.d,uid=this.user.uid,session=this.session,q=d.query(this.col("listings"),d.where("detran762","==",true),d.where("status","==","open"),d.limit(50));
  this.detranUnsub=d.onSnapshot(q,s=>{if(this.user?.uid===uid&&this.session===session){this.performance801.snapshot(s);handler(s.docs.map(x=>({id:x.id,...x.data()})));}},e=>console.warn("Detran:",e.message));this.countWatch801();
 }
 stopDetran(){this.detranUnsub?.();this.detranUnsub=null;this.countWatch801();}
 stopWatch(){this.stopDetran();for(const f of this.unsubs)f();this.unsubs=[];for(const f of this.tradeWatch801.values())f();this.tradeWatch801.clear();this.watchHandler801=null;this.countWatch801();}
 async logout(){this.session++;this.clockOwner806=null;this.clockProbe806=-Infinity;this.playerStorage803.clear();this.stopWatch();if(this.configured)await this.a.signOut(this.auth);this.user=null;this.role=null;this.state=null;this.rootState750=null;this.activeBranch750="";this.lastClock=0;this.lastPrizeCheck=0;this.lastPassiveSync=0;this.foregroundEpoch++;this.syncTask=null;this.queue=Promise.resolve();this.foreground=0;this.rankCache=null;this.rankTask=null;this.world={};this.performance801=new Performance801();await this.refreshAccess().catch(()=>{});}
}
export { FirebaseStore };
export const storage=new FirebaseStore();
