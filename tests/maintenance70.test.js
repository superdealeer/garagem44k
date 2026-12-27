import test from "node:test";
import assert from "node:assert/strict";
import {maintenanceEnabled,maintenanceBlocked,maintenanceConfig,assertPlayable} from "../src/maintenance.js";
test("manutenção por padrão de lançamento só permite administrador",()=>{
 assert(maintenanceEnabled({}));
 for(const r of [null,"gm","mod","player"])assert(maintenanceBlocked({},r));
 assert(!maintenanceBlocked({},"admin"));
 assert(!maintenanceBlocked({maintenance:{enabled:false}},null));
 assert.throws(()=>assertPlayable({maintenance:{enabled:true}},"gm"));
 assert.doesNotThrow(()=>assertPlayable({maintenance:{enabled:true}},"admin"));
 assert.equal(maintenanceConfig({enabled:"false",message:"OK"},42,"uid").enabled,false);
});
