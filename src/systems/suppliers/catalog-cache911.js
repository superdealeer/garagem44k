// Only the world pointer is read for each transaction. The immutable catalog
// document is fetched on first access or a changed pointer. Never trust a
// stale cache if the pointer has advanced.
export class CatalogCache911 {
 constructor(){this.entry=null;}
 async hydrate(snap,read,ref){
  const w=snap.data()||{},version=w.catalogRef911;
  if(!Number.isSafeInteger(version)||version<1)return snap;
  let entry=this.entry;
  if(entry?.version!==version){
   const d=(await read(ref)).data();
   if(!d||d.version!==version||!d.catalog||typeof d.catalog!=="object")throw Error("Catálogo em atualização. Tente novamente.");
   entry={version,catalog:d.catalog};
   if(!this.entry||this.entry.version<=version)this.entry=entry;
  }
  return {ref:snap.ref,id:snap.id,metadata:snap.metadata,exists:()=>snap.exists(),data:()=>({...w,catalog:entry.catalog})};
 }
}
