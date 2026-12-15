/* Independent local collection. No game save or OCTO writes. */
(function(){
 let opening;
 const database=()=>opening||(opening=new Promise((resolve,reject)=>{const r=indexedDB.open("takomin_custom_collection_v1",1);r.onupgradeneeded=()=>r.result.createObjectStore("cards",{keyPath:"id"});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error("database blocked"));}).catch(e=>{opening=null;throw e;}));
 async function save(card){
  if(!card||typeof card.image!=="string"||!card.image.startsWith("data:image/jpeg;base64,")||card.image.length>3000000)return false;
  const id=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(card.image))),x=>x.toString(16).padStart(2,"0")).join("");
  const item={id,title:String(card.title||"無題のトレカ"),score:Number(card.score),rarity:String(card.cardMeta?.rarity||card.rarity||"N"),cardMeta:card.cardMeta||{},image:card.image,createdAt:card.createdAt||new Date().toISOString()};
  const db=await database();return new Promise((resolve,reject)=>{const t=db.transaction("cards","readwrite"),st=t.objectStore("cards"),get=st.get(id);get.onsuccess=()=>{if(!get.result)st.add(item);};t.oncomplete=()=>resolve(true);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error||Error("save aborted"));});
 }
 async function capture(cards){let failed=0;for(const card of Array.isArray(cards)?cards:[]){try{if(!await save(card))failed++;}catch{failed++;}}return failed;}
 async function migrate(){let failed=0;for(const key of ["test18_takoyaki_life_v44_shared_octo","test18_takoyaki_life_manual_save_v1","test18_takoyaki_life_v40_demo_only","test18_takoyaki_life_v39_demo_only","test18_takoyaki_life_v35_demo_only","test18_takoyaki_life_v31_demo_only","test18_takoyaki_life_v26_demo_only"]){try{const x=JSON.parse(localStorage.getItem(key)||"null");const cards=x?.madeCards||x?.state?.madeCards;if(Array.isArray(cards))failed+=await capture(cards);}catch{failed++;}}return failed;}
 async function all(){const db=await database();return new Promise((resolve,reject)=>{const r=db.transaction("cards","readonly").objectStore("cards").getAll();r.onsuccess=()=>resolve(r.result.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))));r.onerror=()=>reject(r.error);});}
 window.TakominCollection={save,capture,migrate,all};
})();
