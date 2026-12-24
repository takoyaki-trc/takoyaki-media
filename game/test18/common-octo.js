/* Shared legacy OCTO bridge. The market ledger is server-side; old gameplay
 * remains locally calculated. Journal before network and before local writes. */
(function(){
 "use strict";
 const API="https://takomin-chronicle-api.japan47pixel.workers.dev",BAL="roten_v1_octo",KEY="takomin_common_octo_bridge_v1",MAX=999999999999;
 const valid=n=>Number.isSafeInteger(n)&&n>=0&&n<=MAX;
 const token=()=>{try{return localStorage.getItem("takomin_creator_device_v1")||sessionStorage.getItem("takomin_creator_session_v1")||"";}catch{return "";}};
 function current(){const n=Number(localStorage.getItem(BAL)||0);if(!valid(n))throw Error("OCTO残高の形式を確認できません");return n;}
 function record(t){const raw=localStorage.getItem(KEY);if(!raw)return {identity:t,anchor:null};const x=JSON.parse(raw);if(x.identity!==t)throw Error("端末のOCTO同期情報が異なります");return x;}
 function save(x){localStorage.setItem(KEY,JSON.stringify(x));}
 function write(x,after,anchor,extra={}){
  const before=current();if(!valid(after)||!valid(anchor))throw Error("残高の同期に矛盾があります");
  const next={...x,...extra,anchor};delete next.apply;
  save({...x,apply:{before,after,next}});
  localStorage.setItem(BAL,String(after));save(next);
  if(before!==after){window.dispatchEvent(new Event("octo-wallet-updated"));try{window.dispatchEvent(new StorageEvent("storage",{key:BAL,oldValue:String(before),newValue:String(after),storageArea:localStorage}));}catch{}}
  return next;
 }
 function recover(x){if(!x.apply)return x;const a=x.apply,n=current();if(n!==a.before&&n!==a.after)throw Error("中断されたOCTO同期と端末の残高が一致しません");if(n!==a.after)localStorage.setItem(BAL,String(a.after));save(a.next);return a.next;}
 async function post(t,path,d,signal){const r=await fetch(API+path,{signal,method:"POST",cache:"no-store",headers:{Authorization:"Bearer "+t,"Content-Type":"application/json"},body:JSON.stringify(d)});let v;try{v=await r.json();}catch{throw Error("OCTOサーバーに接続できません");}return {ok:r.ok,status:r.status,v};}
 async function finishBuy(t,x){
  if(!x.buy)return {x,out:null};
  const p=x.buy,res=await post(t,"/pilot/listings/"+p.listing+"/buy",{price:p.price});
  if(!(res.ok&&res.v.committed===true)&&res.v.committed!==false)throw Error("購入結果を確認できません。残高を確保しています。再接続してください。");
  const next={...x};delete next.buy;save(next);
  return {x:next,out:res};
 }
 async function syncInside(t){
  let x=recover(record(t)),buyResult=null;
  if(x.buy){const z=await finishBuy(t,x);x=z.x;buyResult=z.out;}
  if(!x.pending){const observed=current(),initial=x.anchor===null,delta=initial?observed:observed-x.anchor;if(!Number.isSafeInteger(delta)||Math.abs(delta)>MAX)throw Error("残高差分が不正です");
   x={...x,pending:{operation_id:crypto.randomUUID(),delta,initial,observed}};save(x);
  }
  const p=x.pending,res=await post(t,"/pilot/wallet/sync",{operation_id:p.operation_id,delta:p.delta,initial:p.initial});
  if(!res.ok||res.v.applied!==true||!valid(res.v.balance)){
   if(res.v.applied===false){const next={...x};delete next.pending;save(next);}
   throw Error(res.v.error||"共通OCTOを同期できません");
  }
  const after=res.v.balance+(current()-p.observed);
  x=write(x,after,res.v.balance,{pending:null});
  return {balance:after,buyResult};
 }
 function lock(fn){if(!navigator.locks?.request)throw Error("このブラウザでは安全な残高同期を利用できません");return navigator.locks.request("takomin-common-octo",fn);}
 async function sync(t=token()){if(!/^[a-f0-9]{64}$/.test(t))throw Error("OCTOの端末識別がありません");return lock(()=>{if(token()!==t)throw Error('端末の本人情報が変更されました');return syncInside(t);});}
 async function buy(t,listing,price){
  if(!/^(?:(?:pilot|official)-list-[a-f0-9-]{36}|skin-list-[a-z]+)$/.test(listing)||!valid(price)||price<1)throw Error("出品情報が不正です");
  return lock(async()=>{
   await syncInside(t);let x=recover(record(t));const balance=current();if(balance<price||x.anchor<price)throw Error("OCTOが不足しています");
   // Keep the price reserved locally even if the connection is interrupted.
   x=write(x,balance-price,x.anchor-price,{buy:{listing,price}});
   const done=await finishBuy(t,x);
   try{await syncInside(t);}catch(e){if(done.out?.v.committed===true)return {purchased:true,syncPending:true};throw e;}
   if(!done.out?.ok)throw Error(done.out?.v.error||"購入できませんでした");
   return {purchased:true};
  });
 }
 let autoBusy=false;
 function auto(){if(autoBusy||!token()||document.hidden||!navigator.locks?.request)return;autoBusy=true;sync().catch(e=>console.warn("OCTO sync:",e.message)).finally(()=>{autoBusy=false;});}
 async function welcome(signal){
  return lock(async()=>{
   signal?.throwIfAborted();
   const {token:t}=await CreatorCardSession.ensure();
   let x=recover(record(t));
   if(x.welcomeDone)return false;
   await syncInside(t);
   x=recover(record(t));
   signal?.throwIfAborted();
   if(!x.welcomeOp&&current()>50000)return false;
   if(!x.welcomeOp){x.welcomeOp=crypto.randomUUID();save(x);}
   const before=current();
   const r=await post(t,"/pilot/wallet/sync",{support:"welcome-v1",operation_id:x.welcomeOp},signal);
   const {support,balance}=r.v;
   if(!r.ok||!valid(balance)||!["credited","received","above"].includes(support))throw Error("支援金を確認できません");
   write(x,balance+current()-before,balance,{welcomeDone:support!=="above",welcomeOp:null});
   return support==="credited";
  });
 }
 async function beginnerReward(){
  return lock(async()=>{
   const {token:t}=await CreatorCardSession.ensure();
   let x=recover(record(t));await syncInside(t);x=recover(record(t));
   if(!x.beginnerOp){x.beginnerOp=crypto.randomUUID();save(x);}
   const before=current();
   const r=await post(t,"/pilot/wallet/sync",{support:"beginner-v1",operation_id:x.beginnerOp,completed:63});
   const {support,balance}=r.v;
   if(!r.ok||!valid(balance)||!["credited","received"].includes(support))throw Error(r.v.error||"報酬を確認できません。時間をおいて再試行してください。");
   write(x,balance+current()-before,balance,{beginnerOp:null});
   return support;
  });
 }
 function supportDue(){
  try{
   const x=record(token());
   return !x.welcomeDone&&(!!x.welcomeOp||current()<=50000);
  }catch{return false;}
 }
 // Tower transactions mutate only the server ledger. Pull it under the same lock as the market.
 let towerInitialized=false;
 async function tower(t,work,mutating){
  return lock(async()=>{
   if(token()!==t)throw Error("端末の本人情報が変更されました");
   if(mutating||!towerInitialized){await syncInside(t);towerInitialized=true;}
   const result=await work();
   if(result?.wallet&&valid(result.wallet.balance)){
    try{const x=recover(record(t));if(x.anchor!==result.wallet.balance||x.pending||current()!==x.anchor)await syncInside(t);}
    catch(e){result.walletSyncPending=true;console.warn("Tower OCTO sync:",e.message);}
   }
   return result;
  });
 }
 window.CommonOcto={sync,buy,current,auto,welcome,supportDue,tower,beginnerReward};
 if(!document.querySelector('script[src*="market-online.js"]')&&!location.pathname.endsWith("/market-preview.html")){window.addEventListener("pageshow",auto);document.addEventListener("visibilitychange",()=>{if(!document.hidden)auto();});if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",auto,{once:true});else auto();}
})();
