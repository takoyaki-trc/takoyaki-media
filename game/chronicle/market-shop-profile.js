/* Public appearance only; no wallet or card mutations. */
(function(){
 "use strict";
 const API="https://takomin-chronicle-api.japan47pixel.workers.dev";
 let queue=Promise.resolve();
 function save(fields){
  const payload={...fields};
  const job=queue.catch(()=>{}).then(async()=>{
   const {token}=await window.CreatorCardSession.ensure();
   const res=await fetch(API+"/pilot/shop-profile",{method:"POST",cache:"no-store",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(payload)});
   let d;try{d=await res.json();}catch{throw Error("お店の設定を同期できませんでした");}
   if(!res.ok||!d.saved)throw Error(d.error||"お店の設定を同期できませんでした");
   return true;
  });
  queue=job;return job;
 }
 function avatar(){return save({avatar_id:window.SOCIAL_AVATAR.current().id});}
 function market(){return save({avatar_id:window.SOCIAL_AVATAR.current().id,speech:window.MARKET_VENDOR_SPEECH.read()});}
 window.MarketShopProfile={save,avatar,market};
})();
