/* Shared creator-card ownership view; independent of career save and OCTO. */
(function(){
 "use strict";
 const API="https://takomin-chronicle-api.japan47pixel.workers.dev",SESSION="takomin_creator_session_v1",DEVICE="takomin_creator_device_v1";
 const valid=t=>typeof t==="string"&&/^[a-f0-9]{64}$/.test(t);
 let connecting=null;
 function get(){try{const old=sessionStorage.getItem(SESSION),t=localStorage.getItem(DEVICE);return valid(t)?t:valid(old)?old:"";}catch{return "";}}
 function set(t){if(!valid(t))throw Error("端末キーが不正");localStorage.setItem(DEVICE,t);}
 // Never discard a durable identity on a transient error.
 function clear(){try{sessionStorage.removeItem(SESSION);}catch{}}
 async function request(path,t=get()){if(!t)throw Error("オンライン未接続");const r=await fetch(API+path,{cache:"no-store",headers:{Authorization:"Bearer "+t}});if(!r.ok)throw Error("オンライン所有情報を確認できません");return r.json();}
 async function ensure(){
  if(connecting)return connecting;
  connecting=(async()=>{
   let t=get();if(!t)t=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,"0")).join("");
   set(t); // persist before server call, so retry cannot mint a second account
   let name="タコ民";try{name=JSON.parse(localStorage.getItem("test18_jet_profile_v1")||"null")?.name||name;}catch{}
   const response=await fetch(API+"/pilot/device",{method:"POST",cache:"no-store",headers:{Authorization:"Bearer "+t,"Content-Type":"application/json"},body:JSON.stringify({name})});
   let x;try{x=await response.json();}catch{throw Error("オンライン接続に失敗しました");}
   if(!response.ok||!x.test||!x.player)throw Error(x.error||"オンライン接続に失敗しました");return {token:t,player:x.player};
  })().finally(()=>{connecting=null;});
  return connecting;
 }
 const hash=async v=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",typeof v==="string"?new TextEncoder().encode(v):v)),n=>n.toString(16).padStart(2,"0")).join("");
 async function cloudId(c,player){const s=c.image;if(typeof s!=="string"||!s.startsWith("data:image/jpeg;base64,"))return "";return "pilot-card-"+await hash(player+":"+await hash(Uint8Array.from(atob(s.slice("data:image/jpeg;base64,".length)),ch=>ch.charCodeAt(0))));}
 async function unregistered(cards,player,created){const ids=new Set(created.map(c=>c.card_id));const keep=[];for(const c of cards){try{if(!ids.has(await cloudId(c,player)))keep.push(c);}catch{}}return keep;}
 function profileName(){return window.TakominCollection?.profileName?.()||"タコ民";}
 function cardNumber(c){const n=c.creation_number||c.cardMeta?.number||"";return /^(?:CC-\d{8}-(?:\d{3,8}|T\d{13})|OC-\d{5})$/.test(n)?n:"";}
 function cardDate(c){const value=c.produced_at||c.createdAt;if(!value||!Number.isFinite(Date.parse(value)))return "";return new Date(Date.parse(value)+9*3600000).toISOString().slice(0,10);}
 function sorted(cards){return cards.slice().sort((a,b)=>{const ad=cardDate(a)||"9999-99-99",bd=cardDate(b)||"9999-99-99";return ad.localeCompare(bd)||String(a.creator_name||profileName()).localeCompare(String(b.creator_name||profileName()),"ja")||cardNumber(a).localeCompare(cardNumber(b),"ja",{numeric:true})||String(a.card_id||a.id||"").localeCompare(String(b.card_id||b.id||""));});}
 const node=(tag,cls,text,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;if(parent)parent.append(e);return e;};
 function section(root,title){node("h3","creatorHeading",title,root);return node("div","creatorGrid",undefined,root);}
 function tile(root,c,me,history,token,local){
  const d=node("details","creatorTile",undefined,root),summary=node("summary","",undefined,d),img=node("img","",undefined,summary);img.alt=c.title;img.loading="lazy";
  node("strong","",c.title||"無題のカード",summary);node("small","",(c.rarity||"N")+" ／ "+(Number.isFinite(Number(c.score))?c.score+"点":"採点不明"),summary);
  if(local)img.src=c.image;else{
   // Fetch only visible card images. Data URLs are not stored in the career.
   const load=()=>{if(!img.isConnected)return;fetch(API+"/pilot/cards/"+encodeURIComponent(c.card_id)+"/image",{cache:"no-store",headers:{Authorization:"Bearer "+token}}).then(r=>{if(!r.ok)throw Error();return r.blob();}).then(b=>new Promise((resolve,reject)=>{const f=new FileReader();f.onload=()=>resolve(f.result);f.onerror=reject;f.readAsDataURL(b);})).then(src=>{if(img.isConnected&&get()===token)img.src=src;}).catch(()=>{if(img.isConnected)img.alt="画像を取得できません";});};
   if(typeof IntersectionObserver==="function"){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();load();}},{rootMargin:"120px"});observer.observe(img);setTimeout(()=>observer.disconnect(),60000);}else requestAnimationFrame(load);
  }
  const number=cardNumber(c);if(number)node("small","",number,summary);
  node("p","", "制作者："+(c.creator_name||(local?profileName():"不明")),d);
  node("p","", "現在の所有者："+(local?"未登録・端末作品":(c.owner_name||me?.username||"不明")),d);
  node("p","", "制作日："+(cardDate(c)||"不明（旧カード）"),d);
  if(!cardDate(c)&&c.created_at)node("p","","クラウド登録日："+String(c.created_at).slice(0,10),d);
  if(c.listing_id)node("p","","出品中："+Number(c.price).toLocaleString()+" 試験OCTO",d);
  if(!local){node("b","","取引履歴",d);const rows=history.filter(t=>t.card_id===c.card_id);if(!rows.length)node("p","","取引記録なし",d);for(const t of rows)node("p","",String(t.created_at||"").slice(0,10)+" ／ "+(t.buyer_name||"購入者")+" ← "+(t.seller_name||"販売者")+" ／ "+Number(t.price).toLocaleString()+" OCTO",d);}
 }
 async function mount(root,career){
  if(!root)return;const seq=String((Number(root.dataset.creatorSeq)||0)+1);root.dataset.creatorSeq=seq;const alive=()=>root.isConnected&&root.dataset.creatorSeq===seq;
  root.replaceChildren();node("p","creatorNotice","所持カードを確認中…",root);
  let cards=[],localFailed=false;try{const failed=await TakominCollection.capture(career);const migrated=await TakominCollection.migrate();cards=await TakominCollection.all();localFailed=!!(failed||migrated);}catch{localFailed=true;cards=(Array.isArray(career)?career:[]).filter(c=>typeof c.image==="string"&&c.image.startsWith("data:image/jpeg;base64,")).map(c=>({...c,rarity:c.cardMeta?.rarity||"N"}));}
  let token=get();let cloud=null,history=[];try{token=(await ensure()).token;}catch{}
  if(token){try{const x=await request("/pilot/collection",token);if(!x.player||!Array.isArray(x.owned)||!Array.isArray(x.created)||!Array.isArray(x.history))throw Error();cloud=x;history=x.history;cards=await unregistered(cards,x.player.player_id,x.created);}catch{cloud=null;}}
  if(!alive()||get()!==token&&get())return;
  root.replaceChildren();
  if(cloud){node("p","creatorNotice",cloud.player.username+" ／ 所持 "+(cloud.owned.length+cards.length)+"枚（オンライン "+cloud.owned.length+"枚・未登録 "+cards.length+"枚）",root);const grid=section(root,"所持クリエイターズカード（クラウド）");if(!cloud.owned.length)node("p","","まだ所持カードはありません。",grid);for(const c of sorted(cloud.owned))tile(grid,c,cloud.player,history,token,false);const draft=section(root,"未登録の制作カード");for(const c of sorted(cards))tile(draft,c,cloud.player,[],token,true);if(!cards.length)node("p","","未登録カードはありません。",draft);}
  else{node("p","creatorNotice",token?"通信できないため、オンラインの所有権は確認できません。":"オンライン未接続。購入・売却済みカードの所有権は接続時に確認します。",root);const grid=section(root,"端末の制作記録（所持未確認）");for(const c of sorted(cards))tile(grid,c,null,[],"",true);if(!cards.length)node("p","","まだ制作カードはありません。",grid);}
  if(localFailed)node("p","creatorNotice","一部の端末作品を読み込めませんでした。元のセーブは維持されています。",root);
  if(root.id!=="creatorCollection"){const a=node("a","option","クリエイターズカードの管理",root);a.href="./card-collection.html?v=14";}
  const b=node("button","option","所持カードを更新",root);b.type="button";b.onclick=()=>mount(root,career);
 }
 window.CreatorCardSession={get,set,clear,request,unregistered,ensure};
 window.CreatorCardBook={mount};
})();
