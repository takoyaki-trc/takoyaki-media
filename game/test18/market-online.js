/* Invited online custom-card market. Never use the shared local OCTO wallet. */
(function(){
 "use strict";
 const API="https://takomin-chronicle-api.japan47pixel.workers.dev",MAX=999999999999,$=id=>document.getElementById(id);
 const state={enabled:false,me:null,owned:[],listings:[],history:[],local:[],officialReady:false,officialError:"",skinReady:false,skinError:"",skin:{owned:["wood"],equipped:"wood",public_equipped:{}}};
 let key="",busy=false,epoch=0,redraw=()=>{},notify=()=>{},enter=()=>{},localError=false,registrationError="";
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
  let official=null,officialError="";
  if(window.OfficialMarket){try{official=await window.OfficialMarket.sync(token);}catch(e){officialError=e.message||"公式カード取引を同期できません";}}
  const officialListings=(official?.listings||[]).filter(x=>window.MARKET_CARDS.some(c=>c.id===x.official_id));
  const history=h.transactions.concat((official?.transactions||[]).map(t=>({...t,title:window.MARKET_CARDS.find(c=>c.id===t.official_id)?.name||t.official_id}))).sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)));
  let skin=state.skin,skinReady=false,skinError="";
  try{
   const v=await call("/pilot/market-skins","GET",null,token);
   if(v.skin_version!==1||!Array.isArray(v.owned)||!v.owned.includes("wood")||!v.owned.includes(v.equipped)||!v.public_equipped||typeof v.public_equipped!=="object"||Array.isArray(v.public_equipped))throw Error("カウンターの情報が不正です");
   const ids=new Set(window.MARKET_SKINS.map(s=>s.id));if(!v.owned.every(id=>ids.has(id)))throw Error("カウンターの情報が不正です");
   skin={owned:v.owned,equipped:v.equipped,public_equipped:v.public_equipped};skinReady=true;
  }catch(e){skinError=e.message||"カウンターの情報を同期できません";}
  const listings=l.listings.concat(officialListings);
  if(window.TakoNames444){
   m.player.username=window.TakoNames444.display(m.player.username,m.player.player_id);
   for(const row of listings)row.seller_name=window.TakoNames444.display(row.seller_name,row.seller_id);
  }
  return {me:m.player,owned:c.cards,listings,history,officialReady:!!official,officialError,skin,skinReady,skinError};
 }
 async function readLocal(){
  localError=false;try{const failed=await window.TakominCollection.migrate();const local=await window.TakominCollection.all();if(state.me){const owned=await window.CreatorCardSession.request("/pilot/collection",key);state.local=await window.CreatorCardSession.unregistered(local,state.me.player_id,owned.created);}else state.local=local;localError=!!failed;}catch{localError=true;if(state.me)state.local=[];}
 }
 function banner(){
  $("marketOnlineStatus").textContent=state.enabled?(state.walletReady?"":"オンライン接続済み・OCTO同期が必要です"):"オンライン接続中（端末作品は表示できます）";
 }
 async function refresh(){Object.assign(state,await snapshot());state.enabled=true;clearImages();await readLocal();banner();redraw();}
 async function connect(){const x=await window.CreatorCardSession.ensure();key=x.token;window.pingPlaza?.(key);state.walletReady=false;let syncError=null;try{await window.CommonOcto.sync(key);state.walletReady=true;}catch(e){syncError=e;}try{await window.MarketShopProfile.market();}catch(e){syncError=e;}registrationError="";try{const result=await window.CreatorCardSession.syncCollection(x);registrationError=result.errors[0]||"";}catch(e){registrationError=e.message||"登録待ちの作品を確認できません";}await refresh();if(syncError)throw syncError;}
 async function run(action){if(busy)return;busy=true;$("marketOnlineRefresh").disabled=true;try{await action();}catch(e){notify(e.message||"処理できませんでした");$("marketOnlineStatus").textContent=e.message||"処理できませんでした";if($("skinShop")?.open)$("skinStatus").textContent=e.message||"処理できませんでした";}finally{busy=false;$("marketOnlineRefresh").disabled=false;}}
 function bind(callbacks){
  redraw=callbacks.redraw;notify=callbacks.notify;enter=callbacks.enter;
  $("marketOnlineRefresh").onclick=()=>run(async()=>{await readLocal();redraw();await connect();});
  banner();void run(async()=>{await readLocal();redraw();await connect();});
 }
 function canonicalId(id){return id==="me"?state.me?.player_id:id;}
 function name(id){const pid=canonicalId(id);return pid===state.me?.player_id?state.me.username:(state.listings.find(l=>l.seller_id===pid)?.seller_name||"出店者");}
 function booths(avatar){
  const unique=new Map();for(const l of state.listings)if(l.seller_id!==state.me.player_id&&!unique.has(l.seller_id))unique.set(l.seller_id,l);
  const catalog=window.SOCIAL_AVATAR.catalog(),neutral=catalog.find(x=>x.id==="TN-054")||avatar;
  return [...unique].map(([id,l])=>{const chosen=catalog.find(x=>x.id===l.seller_avatar_id&&x.url)||neutral;return {id,name:l.seller_name,url:chosen.url,characterId:chosen.id,compact:["TN-055","TN-056"].includes(chosen.id),away:!!l.away,speech:l.seller_speech??"",color:"rust"};}).concat([{id:"me",name:state.me.username,url:avatar.url,characterId:avatar.id,compact:["TN-055","TN-056"].includes(avatar.id),color:"gold"}]);
 }
 function profileName(){try{return String(JSON.parse(localStorage.getItem("test18_jet_profile_v1")||"null")?.name||"タコ民");}catch{return "タコ民";}}
 function cardNumber(c){const n=c.creation_number||c.cardMeta?.number||"";return /^(?:CC-\d{8}-(?:\d{3,8}|T\d{13})|OC-\d{5})$/.test(n)?n:"";}
 function asCard(c){if(c.official_id){const card=window.MARKET_CARDS.find(x=>x.id===c.official_id);if(card)return {...card,isCreator:false};}return {isCreator:true,id:c.card_id||c.id,name:c.title,rarity:c.rarity,onlineId:c.card_id||null,img:c.image||"",score:c.score,creator:c.creator_name||state.me?.username||profileName(),number:cardNumber(c)};}
 function slots(price){return price>=330000?10:price>=145000?8:price>=65000?6:price>=25000?4:price>=5000?3:2;}
 function capacity(){return Math.max(2,...window.MARKET_SKINS.filter(s=>state.skin.owned.includes(s.id)).map(s=>slots(s.price)));}
 function usage(){return state.listings.filter(l=>l.seller_id===state.me?.player_id).length;}
 function checkSlots(){if(state.enabled&&state.skinReady&&state.officialReady&&usage()>=capacity())throw Error("出品枠がいっぱいです。出品を取り下げるか、カウンターで枠を増やせます。");}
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
 function gameConfirm(title,detail,notice,action){
  const d=$("marketCreatorConfirm");if(d.open)return Promise.resolve(false);
  $("marketCreatorConfirmHeading").textContent=title;$("marketCreatorConfirmCurrent").textContent=detail;$("marketCreatorConfirmNotice").textContent=notice;$("marketCreatorConfirmYes").textContent=action;
  return new Promise(resolve=>{let ok=false;const done=()=>{d.removeEventListener("close",done);$("marketCreatorConfirmNo").onclick=null;$("marketCreatorConfirmYes").onclick=null;resolve(ok);};d.addEventListener("close",done);$("marketCreatorConfirmNo").onclick=()=>d.close();$("marketCreatorConfirmYes").onclick=()=>{ok=true;d.close();};d.showModal();});
 }
 function priceDialog(title){
  const d=$("marketOnlinePrice"),input=$("marketOnlinePriceInput");if(d.open)return Promise.resolve(null);$("marketOnlinePriceTitle").textContent=title+" を出品";input.value="";$("marketOnlinePriceError").textContent="";
  return new Promise(resolve=>{let value=null;const finish=()=>{d.removeEventListener("close",finish);$("marketOnlinePriceForm").onsubmit=null;$("marketOnlinePriceCancel").onclick=null;resolve(value);};d.addEventListener("close",finish);
   $("marketOnlinePriceForm").onsubmit=e=>{e.preventDefault();const n=Number(input.value);if(!Number.isSafeInteger(n)||n<1||n>MAX){$("marketOnlinePriceError").textContent="1以上の整数を入力してください";return;}value=n;d.close();};
   $("marketOnlinePriceCancel").onclick=()=>d.close();d.showModal();});
 }
 async function sell(c,local){
  if(!state.enabled)await connect();
  checkSlots();
  const price=await priceDialog(c.title);if(price===null)return;
  if(!await gameConfirm("出品しますか？",c.title+" ／ "+money(price)+" OCTO","作品を棚に並べます。購入されると売上が共通OCTOに入ります。","出品する ▶"))return;
  let id=c.card_id;
  if(local){
   const r=await call("/pilot/cards","POST",{title:c.title,rarity:c.rarity,score:c.score,image:c.image,cardMeta:c.cardMeta,producedAt:c.createdAt});
   if(r.transferred)throw Error("この作品の所有権はすでに移動しています。作品控えから再出品できません。");
   id=r.card_id;
  }
  try{await call("/pilot/listings","POST",{card_id:id,price});}catch(e){await refresh().catch(()=>{});throw e;}
  await refresh();notify("出品しました！");$("marketOnlineStatus").textContent="自分の屋台に並べました";
 }
 async function cancel(l){if(!await gameConfirm("出品を取り消す？",asCard(l).name,"カードを所持カードに戻します。","取り消す ▶"))return;if(l.official_id)await window.OfficialMarket.cancel(key,l.listing_id);else await call("/pilot/listings/"+l.listing_id,"DELETE");await refresh();notify("出品を取り消しました");}
 async function buy(l){if(!await gameConfirm("購入しますか？",asCard(l).name+" ／ "+money(l.price)+" OCTO","購入したカードは共通トレカ図鑑に追加されます。","購入する ▶"))return;const result=await window.CommonOcto.buy(key,l.listing_id,l.price);await refresh();notify(l.official_id&&!state.officialReady?"購入成立済み・カード受取のため更新してください":result.syncPending?"購入済み・残高を再同期してください":"購入しました！ トレカ図鑑に追加されました");}
 async function sellOfficial(c){
  checkSlots();
  if(!state.enabled||!state.officialReady||!state.walletReady)throw Error(state.officialError||"オンライン同期が必要です");
  const price=await priceDialog(c.name);if(price===null)return;
  if(!await gameConfirm("公式カードを出品しますか？",c.name+" ／ 1枚 ／ "+money(price)+" OCTO","図鑑から1枚を取り置きします。取り消すと図鑑に戻ります。","出品する ▶"))return;
  try{await window.OfficialMarket.sell(key,c.id,price);}catch(e){await refresh().catch(()=>{});throw e;}
  await refresh();notify("公式カードを出品しました！");
 }
 function skinFor(id){
  if(id==="me")return state.skin.equipped;
  const map=state.skin.public_equipped;return Object.hasOwn(map,id)?map[id]:"wood";
 }
 async function changeSkin(id){
  const skin=window.MARKET_SKINS.find(s=>s.id===id);
  if(!skin||!state.enabled||!state.skinReady)throw Error(state.skinError||"カウンターの同期が必要です");
  if(state.skin.equipped===id)return;
  if(state.skin.owned.includes(id)){
   await call("/pilot/market-skins/equip","POST",{skin_id:id});
   await refresh();if(!state.skinReady)throw Error("外観変更済み・更新して確認してください");
   notify(skin.name+" に変更しました！");return;
  }
  if(!state.walletReady)throw Error("OCTOの同期が必要です");
  if(!await gameConfirm("カウンターを購入しますか？",skin.name+" ／ "+money(skin.price)+" OCTO","購入後は何度でも無料で着せ替えできます。","購入する ▶"))return;
  let result;try{result=await window.CommonOcto.buy(key,"skin-list-"+id,skin.price);}catch(e){state.walletReady=false;await refresh().catch(()=>{});redraw();throw e;}
  if(result.syncPending)state.walletReady=false;
  await refresh();
  notify(!state.skinReady||result.syncPending?"購入成立済み・更新して確認してください":skin.name+" を購入しました！");
 }
 function renderShelf(tab,seller,ui){
  const {list,rowCard,btn,match}=ui;
  const add=(c,lines,actions)=>{const card=asCard(c);if(tab!=="history"&&!match(card))return;list.append(rowCard(card,lines,actions));};
  const score=c=>c.official_id?["meta","公式トレカ ／ 1枚"]:["meta","クリエイターズカード ／ "+c.score+"点 ／ 制作者："+(c.creator_name||state.me?.username||profileName())];
  const action=(title,cls,fn)=>btn(title,cls,()=>run(fn));
  if(tab==="buy"){
   if(!state.enabled)return;
   let rows=state.listings.filter(x=>x.seller_id!==state.me.player_id&&(!seller||x.seller_id===canonicalId(seller)));
   if($("sort").value==="cheap")rows=rows.slice().sort((a,b)=>a.price-b.price);if($("sort").value==="expensive")rows=rows.slice().sort((a,b)=>b.price-a.price);
   for(const c of rows){const b=action(state.walletReady?"購入する":"残高同期が必要","primary",()=>buy(c));b.disabled=!state.walletReady;add(c,[score(c),["meta","販売者："+c.seller_name],["price",money(c.price)+" OCTO"]],[b]);}
  }else if(tab==="mine"){
   if(!state.enabled)return;
   for(const c of state.listings.filter(x=>x.seller_id===state.me.player_id))add(c,[score(c),["meta","出品中・1枚"],["price",money(c.price)+" OCTO"]],[action("取り消す","secondary",()=>cancel(c))]);
  }else if(tab==="sell"){
   for(const c of state.owned.filter(x=>!x.listing_id).sort((a,b)=>String(b.produced_at||b.created_at).localeCompare(String(a.produced_at||a.created_at))))add(c,[score(c),["meta","所持 1枚"]],[action("出品する","primary",()=>sell(c,false))]);
   if($("cardKind").value!=="official"&&state.local.length){const msg=create("p","empty","登録待ち "+state.local.length+"枚。更新すると自動登録します。"+(registrationError?"（"+registrationError+"）":""));list.append(msg);}
   if(localError)list.append(create("p","empty","端末の作品を一部読み込めませんでした。"));
  }else{
   if(!state.enabled)return;
   for(const t of state.history){
    const buy=t.buyer_id===state.me.player_id,sold=t.seller_id===state.me.player_id;
    const row=create("article","trade411 "+(buy?"bought":sold?"sold":"")),info=create("div","tradeInfo");
    const old=!t.official_id&&!t.transaction_id?.startsWith("live-tx-");
    info.append(create("b","",t.title),create("strong","",(buy?"−":sold?"＋":"")+money(t.price)+" OCTO"),create("small","",t.created_at+(old?"（旧試験取引）":"")));
    row.append(create("span","",buy?"購入":sold?"売却":"取引"),info);list.append(row);
   }
  }
 }
 window.MARKET_ONLINE={slots,capacity,usage,state,bind,booths,name,offers,fetchImage,renderShelf,sellOfficial:c=>run(()=>sellOfficial(c)),skinFor,changeSkin:id=>run(()=>changeSkin(id))};
})();