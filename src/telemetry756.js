// Global presentation flag, independent of game state and server privileges.
export const EDITIONS756=["preview","public","traditional"];
export const editionMode756=theme=>EDITIONS756.includes(theme?.edition756)?theme.edition756:"preview";
export const telemetryEnabled756=(theme,role,authenticated)=>!!authenticated&&(editionMode756(theme)==="public"||editionMode756(theme)==="preview"&&role==="admin");
const groups=[
 ["management","Gerenciamento",["sales","market","store","bank","salvage","auctions","chat","stock","staff","bills","transport"]],
 ["progression","Progressão",["events","club","updates","profile","rank","rewards","mail"]],
 ["admin","Administração",["admin","studio"]]
];
export function toggleGroup756(sidebar,id){
 for(const group of sidebar?.querySelectorAll("[data-group756]")||[]){
  const open=group.dataset.group756===id&&group.querySelector("button")?.getAttribute("aria-expanded")!=="true";
  group.querySelector("[data-group-toggle756]").setAttribute("aria-expanded",String(open));
  group.querySelector("[data-group-items756]").hidden=!open;
 }
}
export function organizeSidebar756(sidebar,page){
 if(!sidebar)return;
 const nav=sidebar.querySelector("nav");if(!nav)return;
 const doc=sidebar.ownerDocument;
 if(!nav.dataset.telemetry756){
  const items=[...nav.querySelectorAll(".nav-item[data-page]")],studio=sidebar.querySelector(".studio-side-link");
  nav.replaceChildren();nav.dataset.telemetry756="true";
  for(const [id,label,pages] of groups){
   const selected=items.filter(n=>pages.includes(n.dataset.page));
   if(id==="admin"&&studio)selected.push(studio);
   if(!selected.length)continue;
   const section=doc.createElement("section");section.dataset.group756=id;
   const toggle=doc.createElement("button");toggle.type="button";toggle.className="side-group756";toggle.dataset.groupToggle756="true";toggle.dataset.action="edition-group756";toggle.dataset.id=id;toggle.textContent=label;toggle.setAttribute("aria-expanded","false");
   const list=doc.createElement("div");list.dataset.groupItems756="true";list.hidden=true;
   list.append(...selected);section.append(toggle,list);nav.append(section);
  }
 }
 const label=nav.querySelector('[data-page="store"] .nav-label');if(label)label.textContent="Concessionária";
 const group=groups.find(([, , pages])=>pages.includes(page))?.[0]||"management";
 if(nav.dataset.activePage756!==page){
  nav.dataset.activePage756=page;
  for(const section of nav.querySelectorAll("[data-group756]")){
   const open=section.dataset.group756===group;
   section.querySelector("[data-group-toggle756]").setAttribute("aria-expanded",String(open));
   section.querySelector("[data-group-items756]").hidden=!open;
  }
 }
}
