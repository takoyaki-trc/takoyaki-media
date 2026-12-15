/* Independent local collection. No game save or OCTO writes. */
(function(){
 let opening;
 const database=()=>opening||(opening=new Promise((resolve,reject)=>{const r=indexedDB.open("takomin_custom_collection_v1",1);r.onupgradeneeded=()=>r.result.createObjectStore("cards",{keyPath:"id"});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error("database blocked"));}).catch(e=>{opening=null;throw e;}));
 const jstDay=date=>new Date(new Date(date).getTime()+9*3600000).toISOString().slice(0,10).replace(/-/g,"");
 function profileName(){try{return String(JSON.parse(localStorage.getItem("test18_jet_profile_v1")||"null")?.name||"タコ民");}catch{return "タコ民";}}
 let serialOpening;
 function serialDB(){return serialOpening||(serialOpening=new Promise((resolve,reject)=>{const r=indexedDB.open("takomin_creator_serial_v1",1);r.onupgradeneeded=()=>r.result.createObjectStore("days");r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error("serial blocked"));}).catch(e=>{serialOpening=null;throw e;}));}
 async function reserveNumber(date){
  const day=jstDay(date);
  try{const db=await serialDB();return await new Promise((resolve,reject)=>{const tx=db.transaction("days","readwrite"),st=tx.objectStore("days"),g=st.get(day);let n;g.onsuccess=()=>{n=(Number(g.result)||0)+1;st.put(n,day);};tx.oncomplete=()=>resolve("CC-"+day+"-"+String(n).padStart(3,"0"));tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error("serial aborted"));});}
  catch{return "CC-"+day+"-T"+String(new Date(date).getTime());}
 }
 async function save(card){
  if(!card||typeof card.image!=="string"||!card.image.startsWith("data:image/jpeg;base64,")||card.image.length>3000000)return false;
  const id=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(card.image))),x=>x.toString(16).padStart(2,"0")).join("");
  const item={id,title:String(card.title||"無題のトレカ"),score:Number(card.score),rarity:String(card.cardMeta?.rarity||card.rarity||"N"),cardMeta:card.cardMeta||{},creator_name:card.creator_name||card.creatorName||profileName(),image:card.image,createdAt:card.createdAt||new Date().toISOString()};
  const db=await database();return new Promise((resolve,reject)=>{const t=db.transaction("cards","readwrite"),st=t.objectStore("cards"),get=st.get(id);get.onsuccess=()=>{if(!get.result)st.add(item);};t.oncomplete=()=>resolve(true);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error||Error("save aborted"));});
 }
 async function capture(cards){let failed=0;for(const card of Array.isArray(cards)?cards:[]){try{if(!await save(card))failed++;}catch{failed++;}}return failed;}
 async function migrate(){let failed=0;for(const key of ["test18_takoyaki_life_v44_shared_octo","test18_takoyaki_life_manual_save_v1","test18_takoyaki_life_v40_demo_only","test18_takoyaki_life_v39_demo_only","test18_takoyaki_life_v35_demo_only","test18_takoyaki_life_v31_demo_only","test18_takoyaki_life_v26_demo_only"]){try{const x=JSON.parse(localStorage.getItem(key)||"null");const cards=x?.madeCards||x?.state?.madeCards;if(Array.isArray(cards))failed+=await capture(cards);}catch{failed++;}}return failed;}
 async function all(){const db=await database();return new Promise((resolve,reject)=>{const r=db.transaction("cards","readonly").objectStore("cards").getAll();r.onsuccess=()=>resolve(r.result.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))));r.onerror=()=>reject(r.error);});}
 window.TakominCollection={save,capture,migrate,all,reserveNumber,profileName};
})();
