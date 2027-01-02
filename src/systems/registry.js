// Central module registry. Maintenance pauses new operations, never confiscates
// inventory, cancels existing receipts, blocks paying debts or traps deliveries.
export const SYSTEMS=Object.freeze({
 sales:"Vendas e negociações",suppliers:"Fornecedores",marketplace:"Marketplace",
 auctions:"Leilões",workshop:"Oficina e Estética",salvage:"Ferro-velho e galpão",
 branches:"Filiais e logística",bank:"Banco (novos créditos e seguros)",exchange:"Bolsa de Valores",
 detran:"Detran (novas solicitações)",staff:"Funcionários",events:"Eventos e Marcos",
 clubs:"Clubes e comunidade",research:"Pesquisa",collections:"Coleções e exposições"
});
export const disabledSystems=world=>world?.system70?.pausedSystems764||{};
export const systemPaused=(world,id)=>!!id&&disabledSystems(world)[id]?.paused===true;
export const systemMessage=(world,id)=>disabledSystems(world)[id]?.message||"Este departamento está em manutenção. Suas operações já contratadas serão preservadas.";
export function setModuleMaintenance(world,args,now,actor){
 const id=String(args.system);if(!Object.hasOwn(SYSTEMS,id))throw Error("Departamento inexistente.");
 return {...world.system70,pausedSystems764:{...disabledSystems(world),[id]:{paused:args.paused===true||args.paused==="true",message:String(args.message||"").trim().slice(0,240),updated:now,actor}}};
}
const commandMap={refresh:"sales",reject:"sales",accept:"sales",selectUnit:"sales",negotiate:"sales",chat:"sales",contact:"marketplace",ad:"marketplace",buyerConfig74:"suppliers",buy:"suppliers",buyBatch762:"suppliers",reserve910:"suppliers",earlyRestock911:"suppliers",supplierContract910:"suppliers",eventClaim910:"suppliers",convertFragments:"suppliers",auction:"auctions",bid:"auctions",workshop761:"workshop",paint74:"workshop",repair:"workshop",clean:"workshop",salvageSale761:"salvage",barn71:"salvage",brandContract:"suppliers",branchTransfer750:"branches",branchCapital751:"branches",branchTruck750:"branches",staff:"staff",autoSales:"staff",event:"events",eventTrack:"events",milestoneClaim763:"events",research:"research",collectible:"collections",sellCollectible:"collections",undo:"sales"};
const empireMap={lot900:"sales",salesProspect900:"sales",contract900:"sales",creditSeize900:"bank",creditRedeem900:"detran",campaign900:"sales",marketBuy762:"exchange",marketTake767:"exchange",marketGovernance767:"exchange",emergencyLoan767:"bank",garageLoan767:"bank",lotteryBuy767:"bank",marketInit762:"exchange",loan:"bank",financeConfig:"bank",insurance:"bank",detranStep762:"detran",detranCautelar910:"detran",detranImport770:"detran",detranImportAll770:"detran",detranRedeemOnly770:"detran",deterioration:"workshop",warrantyRepair:"workshop",detranPickup766:"branches",staffHire762:"staff",staffConfig762:"staff",staffToggle:"staff",staffRule:"staff",staffWage:"staff",salvage:"salvage",salvageStep:"salvage",part:"salvage",polish:"salvage",restore:"salvage",branch:"branches",display:"collections",collection:"collections",exhibit:"collections",expoInvite:"collections",bulk:"sales"};
export function systemForCommand(command,args={}){
 if(command==="empire")return empireMap[args.op];
 if(command==="career72")return args.op?.startsWith("branch")?"branches":args.op?.startsWith("research")?"research":["certificate","rarityCertificate754","compete"].includes(args.op)?"collections":args.op?.startsWith("order")?"sales":undefined;
 if(command==="expansion70")return args.op?.startsWith("barn")?"salvage":"clubs";
 return commandMap[command];
}
export function systemsForCommand(command,args={}){
 const ids=new Set([systemForCommand(command,args)]);
 const active=v=>v===true||v==="true";
 if(command==="negotiate"){
  if(active(args.finance)||Number(args.dealerFinanceParts)>0)ids.add("bank");
  if(Number(args.tuningStage)>0||args.paintModel||active(args.delivery))ids.add("workshop");
  if(active(args.delivery))ids.add("branches");
  if(Number(args.detranCoverage)>0||Number(args.detranMask)>0)ids.add("detran");
 }
 if(command==="buy"&&Number(args.financeParts)>0||command==="buyBatch762"&&args.items?.some(x=>Number(x.financeParts)>0))ids.add("bank");
 return [...ids].filter(Boolean);
}
export function assertSystems(world,command,args,role){for(const id of systemsForCommand(command,args))assertSystem(world,id,role);}
export function systemForExchange(op){
 if(["cancel","acceptOffer","claim","settle"].includes(op))return undefined;
 if(String(op).startsWith("club"))return "clubs";
 if(/auction|houseBid|bid/i.test(op))return "auctions";
 return "marketplace";
}
export function assertSystem(world,id,role){if(role!=="admin"&&systemPaused(world,id))throw Error(SYSTEMS[id]+": "+systemMessage(world,id));}
export const pageSystem=(page,tab)=>page==="sales"?"sales":page==="market"?"suppliers":page==="auctions"?"auctions":page==="salvage"?"salvage":page==="workshop"?"workshop":page==="detran"?"detran":page==="chat"?"marketplace":(page==="club"||page==="expansion70")?"clubs":page==="events"&&tab!=="contracts"?"events":page==="bank"&&["stocks","exchange"].includes(tab)?"exchange":null;
// Pages can opt into lazy modules without the loader knowing their domain.
const loaders=new Map();
export function loadSystem(id,loader){if(!loaders.has(id)){const work=Promise.resolve().then(loader).catch(err=>{loaders.delete(id);throw err;});loaders.set(id,work);}return loaders.get(id);}

export const localSystemPaused=(s,id)=>s?.pausedSystems764?.includes(id)===true;
