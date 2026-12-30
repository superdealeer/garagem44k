import {SYSTEMS,disabledSystems} from "./registry.js";
import {esc} from "../ui.js";
export function systemMaintenancePanel(world){
 const config=disabledSystems(world);
 return '<details class="panel"><summary><b>Manutenção individual de departamentos</b></summary><p>Bloqueia novas operações para jogadores comuns, mantendo liquidações, pagamentos, veículos e trabalhos em andamento. Administradores podem testar normalmente.</p><div class="system-maintenance-grid">'+Object.entries(SYSTEMS).map(([id,label])=>'<form class="admin-form panel" data-admin-operation="systemMaintenance764"><input type="hidden" name="system" value="'+id+'"><b>'+esc(label)+'</b><label>Estado<select name="paused"><option value="false" '+(!config[id]?.paused?'selected':'')+'>Disponível</option><option value="true" '+(config[id]?.paused?'selected':'')+'>Em manutenção</option></select></label><label>Mensagem ao jogador<input name="message" maxlength="240" value="'+esc(config[id]?.message||"")+'"></label><button type="submit" class="btn outline">Salvar</button></form>').join("")+'</div></details>';
}
