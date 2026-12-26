import {firebaseConfig} from "./firebase-config.js";
let prompt=null;
export function initPWA(){
 window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();prompt=e;});
 window.addEventListener("appinstalled",()=>{prompt=null;});
 if("serviceWorker" in navigator&&!firebaseConfig.emulator&&(location.protocol==="https:"||new URLSearchParams(location.search).has("pwa-test")&&["localhost","127.0.0.1"].includes(location.hostname)))navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(e=>console.warn("Instalação:",e.message));
}
export async function installApp(notify){
 if(matchMedia("(display-mode: standalone)").matches||navigator.standalone)return notify("Garagem 44K já está instalada.");
 if(prompt){const p=prompt;prompt=null;try{await p.prompt();await p.userChoice;}catch{notify("Use o menu do navegador para instalar.");}return;}
 const apple=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
 notify(apple?"No Safari, toque em Compartilhar → Adicionar à Tela de Início.":"Abra o menu do navegador (⋮) e escolha Instalar aplicativo ou Adicionar à tela inicial.");
}
