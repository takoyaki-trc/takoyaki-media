/* Invited online custom-card market. Never use the shared local OCTO wallet. */
(function(){
 "use strict";
 const API="https://takomin-chronicle-api.japan47pixel.workers.dev",MAX=999999999999,$=id=>document.getElementById(id);
 const state={enabled:false,me:null,owned:[],listings:[],history:[],local:[]};
 let key="",busy=false,epoch=0,redraw=()=>{},notify=()=>{},enter=()=>{},localError=false;
 const cache=new Map(),urls=new Set();
 const money=n=>Number(n).toLocaleString("ja-JP");
 const create=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x;};
 function clearImages(){epoch++;for(const u of urls)URL.revokeObjectURL(u);urls.clear();cache.clear();}
 async function call(path,method="GET",data,token=key){
  const r=await fetch(API+path,{method,cache:"no-store",headers:{Authorization:"Bearer "+token,...(data?{"Content-Type":"application/json"}:{})},...(data?{body:JSON.stringify(data)}:{})});
  let d;try{d=await r.json();}catch{throw Error("オンラインAPIに接続できません");}
  if(!r.ok)throw Error(d.error||"通信に失敗しました");return d;
 }
 async function snapshot(token=key){
  const [m,c,l,h]=await Promise.all([call("/pilot/me","GET",null,token),call("/pilot/cards","GET",null,token),call("/pilot/listings","GET",null,token),call("/pilot/history","GET",null,token)]);
  if(!m.test||!m.player||!Array.isArray(c.cards)||!Array.isArray(l.listings)||!Array.isArray(h.transactions))throw Error("試験アカウントの情報が不正です");
  return {me:m.player,owned:c.cards,listings:l.listings,history:h.transactions};
 }
 async function readLocal(){
  localError=false;try{const failed=await window.TakominCollection.migrate();state.local=await window.TakominCollection.all();if(state.me){const owned=await window.CreatorCardSession.request("/pilot/collection",key);state.local=await window.CreatorCardSession.unregistered(state.local,state.me.player_id,owned.created);}localError=!!failed;}catch{localError=true;state.local=[];}
 }
 function banner(){
  $("marketMode").textContent=state.enabled?"オンラインクリエイターズカード区画（招待制）":"通常カード・ローカル試遊区画";
  $("marketModeToggle").textContent=state.enabled?"通常の試遊区画へ":"クリエイターズカード・オンライン区画へ";
  $("marketOnlineRefresh").hidden=!state.enabled;
  $("marketTestNote").textContent=state.enabled?"招待制TEST・クラウドの試験OCTOで取引します。実ゲームのOCTO・通常カードとは別です。採点・レア度は未検証。":"TEST 3.5・仮の通常カードと残高を使用。売買の仮データは再読み込みで初期化。アバターとひと言は保存されます。";
  $("marketWalletLabel").textContent=state.enabled?"オンライン試験残高":"テスト所持金";
 }
 async function refresh(){Object.assign(state,await snapshot());clearImages();await readLocal();banner();redraw();}
 async function run(action){if(busy)return;busy=true;$("marketModeToggle").disabled=true;$("marketOnlineRefresh").disabled=true;try{await action();}catch(e){notify(e.message||"処理できませんでした");$("marketOnlineStatus").textContent=e.message||"処理できませんでした";}finally{busy=false;$("marketModeToggle").disabled=false;$("marketOnlineRefresh").disabled=false;}}
 function reset(){window.CreatorCardSession.clear();key="";state.enabled=false;state.me=null;state.owned=[];state.listings=[];state.history=[];state.local=[];clearImages();$("marketOnlineStatus").textContent="";banner();enter();}
 function bind(callbacks){
  redraw=callbacks.redraw;notify=callbacks.notify;enter=callbacks.enter;
  const login=$("marketOnlineLogin"),input=$("marketOnlineKey"),err=$("marketOnlineError");
  $("marketModeToggle").onclick=()=>{if(busy)return;if(state.enabled){reset();return;}err.textContent="";input.value=window.CreatorCardSession.get();if(!login.open)login.showModal();};
  $("marketOnlineCancel").onclick=()=>{if(!busy)login.close();};
  login.addEventListener("cancel",e=>{if(busy)e.preventDefault();});
  $("marketOnlineForm").onsubmit=e=>{e.preventDefault();if(busy)return;const candidate=input.value.trim();if(!/^[a-f0-9]{64}$/.test(candidate)){err.textContent="64文字の招待キーを入力してください";return;}
   input.value="";err.textContent="接続中…";$("marketOnlineConnect").disabled=true;
   void run(async()=>{try{const next=await snapshot(candidate);key=candidate;window.CreatorCardSession.set(key);Object.assign(state,next);await readLocal();state.enabled=true;clearImages();banner();$("marketOnlineStatus").textContent=state.me.username+" として接続中";login.close();enter();}catch(ex){err.textContent=ex.message||"接続できません";}finally{$("marketOnlineConnect").disabled=false;}});
  };
  $("marketOnlineRefresh").onclick=()=>run(async()=>{await refresh();$("marketOnlineStatus").textContent="オンラインの棚を更新しました";});
  banner();
 }
 function canonicalId(id){return id==="me"?state.me?.player_id:id;}
 function name(id){const pid=canonicalId(id);return pid===state.me?.player_id?state.me.username:(state.listings.find(l=>l.seller_id===pid)?.seller_name||"出店者");}
 function booths(avatar){
  const unique=new Map();for(const l of state.listings)if(l.seller_id!==state.me.player_id&&!unique.has(l.seller_id))unique.set(l.seller_id,l.seller_name);
  // Remote avatar/skin metadata is not synchronized yet; use a standard mascot.
  const neutral=window.SOCIAL_AVATAR.catalog().find(x=>x.id==="TN-054")||avatar;
  return [...unique].map(([id,n])=>({id,name:n,url:neutral.url,characterId:neutral.id,color:"rust"})).concat([{id:"me",name:state.me.username,url:avatar.url,characterId:avatar.id,compact:["TN-055","TN-056"].includes(avatar.id),color:"gold"}]);
 }
 function asCard(c){return {id:c.card_id||c.id,name:c.title,rarity:c.rarity,onlineId:c.card_id||null,img:c.image||"",score:c.score,creator:c.creator_name||"自分の作品"};}
 function offers(id){const pid=canonicalId(id);return state.listings.filter(l=>l.seller_id===pid).map(l=>({card:asCard(l),price:l.price}));}
 function fetchImage(img,id){
  const e=epoch,t=key;
  const load=()=>{
   if(e!==epoch||!img.isConnected)return;
   let promise=cache.get(id);
   if(!promise){promise=fetch(API+"/pilot/cards/"+encodeURIComponent(id)+"/image",{headers:{Authorization:"Bearer "+t},cache:"no-store"}).then(r=>{if(!r.ok)throw Error("image");return r.blob();}).then(blob=>{if(e!==epoch)throw Error("stale");const u=URL.createObjectURL(blob);urls.add(u);return u;});cache.set(id,promise);}
   promise.then(u=>{if(e===epoch&&img.isConnected)img.src=u;}).catch(()=>{if(img.isConnected)img.alt="画像取得不可";});
  };
  if(typeof IntersectionObserver==="function"){const observer=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting)){observer.disconnect();load();}},{rootMargin:"150px"});observer.observe(img);setTimeout(()=>observer.disconnect(),60000);}else requestAnimationFrame(load);
 }
 function priceDialog(title){
  const d=$("marketOnlinePrice"),input=$("marketOnlinePriceInput");if(d.open)return Promise.resolve(null);$("marketOnlinePriceTitle").textContent=title+" を出品";input.value="";$("marketOnlinePriceError").textContent="";
  return new Promise(resolve=>{let value=null;const finish=()=>{d.removeEventListener("close",finish);$("marketOnlinePriceForm").onsubmit=null;$("marketOnlinePriceCancel").onclick=null;resolve(value);};d.addEventListener("close",finish);
   $("marketOnlinePriceForm").onsubmit=e=>{e.preventDefault();const n=Number(input.value);if(!Number.isSafeInteger(n)||n<1||n>MAX){$("marketOnlinePriceError").textContent="1以上の整数を入力してください";return;}value=n;d.close();};
   $("marketOnlinePriceCancel").onclick=()=>d.close();d.showModal();});
 }
 async function sell(c,local){
  const price=await priceDialog(c.title);if(price===null)return;
  let id=c.card_id;
  if(local){
   if(!confirm("自作作品をクラウドに登録し、出品しますか？ 他の招待参加者が画像を閲覧できます。"))return;
   const r=await call("/pilot/cards","POST",{title:c.title,rarity:c.rarity,score:c.score,image:c.image,cardMeta:c.cardMeta});
   if(r.transferred)throw Error("この作品の所有権はすでに移動しています。作品控えから再出品できません。");
   id=r.card_id;
  }
  try{await call("/pilot/listings","POST",{card_id:id,price});}catch(e){await refresh().catch(()=>{});throw e;}
  await refresh();notify("出品しました！ "+money(price)+" 試験OCTO");$("marketOnlineStatus").textContent="自分の屋台に出品しました";
 }
 async function cancel(l){if(!confirm(l.title+" の出品を取り消しますか？"))return;await call("/pilot/listings/"+l.listing_id,"DELETE");await refresh();notify("出品を取り消しました");}
 async function buy(l){if(!confirm(l.title+" を "+money(l.price)+" 試験OCTOで購入しますか？"))return;await call("/pilot/listings/"+l.listing_id+"/buy","POST",{price:l.price});await refresh();notify("購入しました！ トレカ図鑑のクリエイターズカードに追加されました");}
 function renderShelf(tab,seller,ui){
  const {list,rowCard,btn,match}=ui;
  const add=(c,lines,actions)=>{const card=asCard(c);if(tab!=="history"&&!match(card))return;list.append(rowCard(card,lines,actions));};
  const score=c=>["meta","クリエイターズカード ／ "+c.score+"点 ／ 制作者："+(c.creator_name||"自分")];
  const action=(title,cls,fn)=>btn(title,cls,()=>run(fn));
  if(tab==="buy"){
   let rows=state.listings.filter(x=>x.seller_id!==state.me.player_id&&(!seller||x.seller_id===canonicalId(seller)));
   if($("sort").value==="cheap")rows=rows.slice().sort((a,b)=>a.price-b.price);if($("sort").value==="expensive")rows=rows.slice().sort((a,b)=>b.price-a.price);
   for(const c of rows){const b=action("購入する","primary",()=>buy(c));b.disabled=state.me.octo<c.price;add(c,[score(c),["meta","販売者："+c.seller_name],["price",money(c.price)+" OCTO"]],[b]);}
  }else if(tab==="mine"){
   for(const c of state.listings.filter(x=>x.seller_id===state.me.player_id))add(c,[score(c),["meta","出品中・1枚"],["price",money(c.price)+" OCTO"]],[action("取り消す","secondary",()=>cancel(c))]);
  }else if(tab==="sell"){
   for(const c of state.owned.filter(x=>!x.listing_id))add(c,[score(c),["meta","クラウド所有カード"]],[action("出品する","primary",()=>sell(c,false))]);
   for(const c of state.local)add(c,[score(c),["meta","端末の作品控え（登録済み・売却済みの場合はサーバーで確認）"]],[action("登録して出品する","primary",()=>sell(c,true))]);
   if(localError)list.append(create("p","empty","端末の作品を一部読み込めませんでした。"));
  }else{
   for(const t of state.history){const row=create("article","cardRow"),info=create("div","info");info.append(create("h3","",t.title),create("p","meta",(t.buyer_id===state.me.player_id?"購入":"販売")+" ／ "+t.created_at),create("p","price",money(t.price)+" 試験OCTO"));row.append(info);list.append(row);}
  }
 }
 window.MARKET_ONLINE={state,bind,booths,name,offers,fetchImage,renderShelf};
})();
