import {esc} from "./ui.js";
export const FLOATING_PAGES=["bank","collection","pilot","salvage","investigation","exhibitions","empirestaff","magnate","rewards","store","club","mail","events","progression","rank","favorites","transport","garage"];
export const floatingPage=p=>FLOATING_PAGES.includes(p);
export function floatingMarkup(page,title,body){
 return '<div class="floating-backdrop" data-action="panel-backdrop"><section class="floating-panel workspace" data-screen="'+esc(page)+'" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><header class="floating-header"><div><span class="eyebrow orange">GARAGEM 44K</span><strong>'+esc(title)+'</strong></div><button type="button" class="close floating-close" data-action="close-panel" aria-label="Fechar painel">×</button></header><div class="content floating-content">'+body+'</div></section></div>';
}
