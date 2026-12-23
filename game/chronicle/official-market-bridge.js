/* Official card escrow bridge. One local journal per device; legacy book is
 * still browser-owned. Never credit an unconfirmed delivery or debit twice. */
(function(){
 "use strict";
 const API="https://takomin-chronicle-api.japan47pixel.workers.dev",BOOK="tf_v1_book",J="takomin_official_escrow_v1";
 const lid=/^official-list-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
 const catalog=new Map(window.MARKET_CARDS.map(c=>[c.id,c]));
 const integer=n=>Number.isSafeInteger(n)&&n>=0;
 function loadBook(){
  const raw=localStorage.getItem(BOOK);if(raw===null)return {ver:1,got:{}};
  const b=JSON.parse(raw);if(!b||typeof b!=="object"||Array.isArray(b)||!b.got||typeof b.got!=="object")throw Error("共通図鑑の保存形式を確認できません");return b;
 }
 function entries(b,id){
  return Object.entries(b.got).flatMap(([k,v])=>{
   if(String(v&&typeof v==="object"&&v.id?v.id:k)!==id)return [];
   const n=Number(v&&typeof v==="object"?(v.count??v.owned??v.qty??1):v);
   if(!integer(n))throw Error("カード枚数が不正です");return [{k,v,n}];
  });
 }
 function total(b,id){const n=entries(b,id).reduce((sum,x)=>sum+x.n,0);if(!integer(n))throw Error("カード枚数が不正です");return n;}
 function change(b,id,delta){
  const c=catalog.get(id);if(!c)throw Error("公式カード番号を確認できません");
  const list=entries(b,id),x=delta<0?list.find(e=>e.n>0):list[0];
  if(!x&&delta<0)throw Error("所持カードがありません");
  const n=(x?.n||0)+delta;if(!integer(n))throw Error("カード枚数が不正です");
  if(n===0){if(Array.isArray(b.got))b.got.splice(Number(x.k),1);else delete b.got[x.k];return;}
  const entry={...(x?.v&&typeof x.v==="object"?x.v:{}),id,name:c.name,img:c.img,rarity:c.rarity,count:n};
  if("owned" in entry)entry.owned=n;if("qty" in entry)entry.qty=n;
  if(delta>0){entry.firstAt=entry.firstAt||Date.now();entry.lastAt=Date.now();}
  if(x)b.got[x.k]=entry;else if(Array.isArray(b.got))b.got.push(entry);else b.got[id]=entry;
 }
 function load(t){const raw=localStorage.getItem(J);if(!raw)return {identity:t,pending:null};const x=JSON.parse(raw);if(x.identity!==t)throw Error("公式カード取引の端末識別が一致しません");return x;}
 function save(x){localStorage.setItem(J,JSON.stringify(x));}
 function writePending(x,p){x.pending=p;save(x);}
 function emit(){window.dispatchEvent(new Event("official-market-book-updated"));}
 function applyLocal(x,delta){
  const p=x.pending;if(!p||!catalog.has(p.cardId)||typeof p.op!=="string")throw Error("カード取引記録が不正です");
  if(p.phase==="written")return;
  let b=loadBook();
  if(p.phase==="prepared"){
   const before=total(b,p.cardId);
   if(delta<0&&before<1){writePending(x,null);throw Error("所持カードがありません");}
   p.before=before;p.phase="writing";save(x);
  }
  if(p.phase!=="writing")throw Error("カード取引記録が不正です");
  if(b.officialMarketOperation!==p.op){
   if(total(b,p.cardId)!==p.before)throw Error("中断されたカード取引と図鑑の枚数が一致しません。取引記録を消さずにご確認ください");
   change(b,p.cardId,delta);b.officialMarketOperation=p.op;
   localStorage.setItem(BOOK,JSON.stringify(b));
  }
  p.phase="written";save(x);emit();
 }
 async function request(t,path,method="GET",body){
  const r=await fetch(API+path,{method,cache:"no-store",headers:{Authorization:"Bearer "+t,...(body?{"Content-Type":"application/json"}:{})},...(body?{body:JSON.stringify(body)}:{})});
  let d;try{d=await r.json();}catch{throw Error("公式カード取引サーバーに接続できません");}return {ok:r.ok,d};
 }
 async function finish(t,x){
  const p=x.pending;if(!p)return;
  if(!lid.test(p.listingId)||!catalog.has(p.cardId))throw Error("カード取引記録が不正です");
  if(p.kind==="deposit"){
   applyLocal(x,-1);
   const r=await request(t,"/pilot/official-market","POST",{listing_id:p.listingId,card_id:p.cardId,price:p.price});
   if(r.ok&&r.d.accepted===true&&r.d.listing_id===p.listingId){writePending(x,null);return;}
   if(r.d.accepted===false){
    writePending(x,{kind:"refund",listingId:p.listingId,cardId:p.cardId,op:"refund:"+p.listingId,phase:"prepared"});
    applyLocal(x,1);writePending(x,null);throw Error(r.d.error||"出品できなかったためカードを戻しました");
   }
   throw Error("出品結果を確認できません。カードは取り置き中です。更新して再試行してください。");
  }
  if(p.kind==="refund"){applyLocal(x,1);writePending(x,null);return;}
  if(p.kind==="delivery"){
   applyLocal(x,1);
   const r=await request(t,"/pilot/official-market/ack","POST",{listing_id:p.listingId});
   if(!r.ok||r.d.acknowledged!==true)throw Error("カードの受取確認が完了していません。更新して再試行してください。");
   writePending(x,null);return;
  }
  throw Error("カード取引記録が不正です");
 }
 async function syncInside(t){
  const x=load(t);await finish(t,x);
  const r=await request(t,"/pilot/official-market");
  if(!r.ok||r.d.official_version!==1||!Array.isArray(r.d.deliveries)||!Array.isArray(r.d.listings)||!Array.isArray(r.d.transactions))throw Error("公式カード取引APIに接続できません");
  for(const d of r.d.deliveries){
   if(!lid.test(d.listing_id)||!catalog.has(d.official_id))throw Error("受取カードの情報が不正です");
   writePending(x,{kind:"delivery",listingId:d.listing_id,cardId:d.official_id,op:"delivery:"+d.listing_id,phase:"prepared"});
   await finish(t,x);
  }
  return r.d;
 }
 function locked(t,fn){if(!/^[a-f0-9]{64}$/.test(t)||!navigator.locks?.request)throw Error("安全なカード取引が利用できません");return navigator.locks.request("takomin-official-market",fn);}
 const sync=t=>locked(t,()=>syncInside(t));
 async function sell(t,cardId,price){
  if(!catalog.has(cardId)||!Number.isSafeInteger(price)||price<1||price>999999999999)throw Error("カード・価格が不正です");
  return locked(t,async()=>{
   await syncInside(t);const x=load(t),listingId="official-list-"+crypto.randomUUID();
   writePending(x,{kind:"deposit",listingId,cardId,price,op:"deposit:"+listingId,phase:"prepared"});
   await finish(t,x);return syncInside(t);
  });
 }
 async function cancel(t,listingId){
  if(!lid.test(listingId))throw Error("出品番号が不正です");
  return locked(t,async()=>{
   await syncInside(t);
   const r=await request(t,"/pilot/official-market/"+listingId,"DELETE");
   if(!r.ok||r.d.cancelled!==true)throw Error(r.d.error||"取り消せませんでした");
   return syncInside(t);
  });
 }
 window.OfficialMarket={sync,sell,cancel};
})();
