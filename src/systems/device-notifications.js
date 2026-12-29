// Real OS notifications through the installed service worker. No Web Push sender
// is available on static GitHub Pages; delivery is limited to a running web client.
export function devicePermission757(){return typeof Notification==="undefined"||!globalThis.navigator?.serviceWorker?"unsupported":Notification.permission;}
export async function requestDevicePermission757(){
 if(devicePermission757()==="unsupported")return "unsupported";
 return Notification.requestPermission();
}
export async function deviceNotify757(items,registration=null){
 if(devicePermission757()!=="granted"||!items?.length)return false;
 try{
  const reg=registration||await navigator.serviceWorker.getRegistration();if(!reg?.active)return false;
  for(const item of items.slice(0,8))await reg.showNotification("Garagem 44K",{body:item.title,tag:"44k:"+item.id,icon:new URL("assets/app-icon-192.png",location.href).href,badge:new URL("assets/app-icon-192.png",location.href).href,data:{url:new URL("./",location.href).href}});
  return true;
 }catch(e){console.warn("Notificação do dispositivo:",e.message);return false;}
}
