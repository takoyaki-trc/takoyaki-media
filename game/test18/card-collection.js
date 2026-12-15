(function(){
 const $=id=>document.getElementById(id),API="https://takomin-chronicle-api.japan47pixel.workers.dev";
 let key="",me=null,busy=false,epoch=0;const urls=new Set();
 function status(s){$("status").textContent=s;}
 async function api(path,method="GET",data){
  const r=await fetch(API+path,{method,cache:"no-store",headers:{Authorization:"Bearer "+key,...(data?{"Content-Type":"application/json"}:{})},...(data?{body:JSON.stringify(data)}:{})});
  let x;try{x=await r.json();}catch{throw Error("API未配信または通信エラー");}if(!r.ok)throw Error(x.error||"通信エラー");return x;
 }
 function node(tag,text,parent){const e=document.createElement(tag);if(text!=null)e.textContent=text;if(parent)parent.append(e);return e;}
 function button(parent,label,fn){const e=node("button",label,parent);e.type="button";e.onclick=()=>run(fn);return e;}
 async function run(fn){if(busy)return;busy=true;const controls=[...document.querySelectorAll("button")];for(const e of controls)e.disabled=true;try{await fn();}catch(e){status(e.message||"処理できませんでした");}finally{busy=false;for(const e of controls)e.disabled=false;}}
 function wipe(){epoch++;for(const u of urls)URL.revokeObjectURL(u);urls.clear();for(const id of ["owned","listings","history"])$(id).replaceChildren();}
 function tile(parent,c,local){const box=node("article",null,parent);box.className="tile";const img=node("img",null,box);img.alt=c.title;img.loading="lazy";
  if(local)img.src=c.image;else{const t=epoch,k=key;fetch(API+"/pilot/cards/"+encodeURIComponent(c.card_id)+"/image",{headers:{Authorization:"Bearer "+k},cache:"no-store"}).then(r=>{if(!r.ok)throw Error();return r.blob();}).then(b=>{if(t!==epoch||!box.isConnected)return;const u=URL.createObjectURL(b);urls.add(u);img.src=u;}).catch(()=>{if(box.isConnected)img.alt="画像未保存／取得不可";});}
  node("strong",c.title,box);node("small",c.rarity+" ／ "+c.score+"点",box);if(c.creator_name)node("small","制作者："+c.creator_name,box);if(c.createdAt||c.created_at)node("small",String(c.createdAt||c.created_at).slice(0,10),box);return box;
 }
 async function local(){const failed=await TakominCollection.migrate(),cards=await TakominCollection.all();$("local").replaceChildren();if(!cards.length)node("p","まだ保存された作品はありません。",$("local"));
  for(const c of cards){const b=tile($("local"),c,true);const a=node("a","画像を保存",b);a.href=c.image;a.download="takomin-"+c.id.slice(0,12)+".jpg";
   if(me)button(b,"クラウドへ登録",async()=>{if(!confirm("この作品を試験用クラウドに登録しますか？"))return;const r=await api("/pilot/cards","POST",{title:c.title,rarity:c.rarity,score:c.score,cardMeta:c.cardMeta,image:c.image});await online();status(r.transferred?"登録済み・所有権移動済み":r.already_imported?"登録済み":"クラウド登録完了");});}
  if(failed)status("一部の作品を取り込めませんでした。元のセーブは変更していません。");else status(cards.length+"枚の作品を端末に保存");
 }
 async function online(){const a=await api("/pilot/me");const [o,l,h]=await Promise.all([api("/pilot/cards"),api("/pilot/listings"),api("/pilot/history")]);me=a.player;wipe();$("account").textContent=me.username+" ／ "+Number(me.octo).toLocaleString()+" 試験OCTO";$("online").hidden=false;
  for(const c of o.cards){const b=tile($("owned"),c,false);if(c.listing_id){node("small","出品中 "+Number(c.price).toLocaleString()+" OCTO",b);button(b,"出品を取り消す",async()=>{await api("/pilot/listings/"+c.listing_id,"DELETE");await online();status("出品を取り消しました");});}else{const n=node("input",null,b);n.type="number";n.min="1";n.max="999999999999";n.step="1";n.placeholder="出品価格";n.setAttribute("aria-label","出品価格");button(b,"出品",async()=>{const price=Number(n.value);if(!Number.isSafeInteger(price)||price<1||price>999999999999)throw Error("正しい価格を入力してください");if(!confirm(price.toLocaleString()+" 試験OCTOで出品？"))return;await api("/pilot/listings","POST",{card_id:c.card_id,price});await online();status("出品しました");});}}
  for(const c of l.listings){const b=tile($("listings"),c,false);node("small","販売者："+c.seller_name,b);node("strong",Number(c.price).toLocaleString()+" 試験OCTO",b);if(c.seller_id!==me.player_id)button(b,"購入",async()=>{if(!confirm(c.title+"を"+Number(c.price).toLocaleString()+"試験OCTOで購入しますか？"))return;await api("/pilot/listings/"+c.listing_id+"/buy","POST",{price:c.price});await online();status("購入しました");});else node("small","自分の出品",b);}
  for(const t of h.transactions)node("p",(t.buyer_id===me.player_id?"購入":"販売")+"："+t.title+" ／ "+Number(t.price).toLocaleString()+" OCTO ／ "+t.created_at,$("history"));
  for(const id of ["owned","listings","history"])if(!$(id).children.length)node("p","まだありません。",$(id));
 }
 function clear(){window.CreatorCardSession.clear();key="";me=null;wipe();$("online").hidden=true;$("account").textContent="";}
 $("refresh").onclick=()=>run(local);$("reload").onclick=()=>run(online);
 $("login").onclick=()=>run(async()=>{if(!/^[a-f0-9]{64}$/.test($("key").value.trim()))throw Error("64文字の招待キーを入力してください");clear();key=$("key").value.trim();$("key").value="";try{await online();window.CreatorCardSession.set(key);await local();status("試験アカウントに接続しました");}catch(e){clear();await local().catch(()=>{});throw e;}});
 $("logout").onclick=()=>run(async()=>{clear();await local();status("ログアウトしました");});const remembered=window.CreatorCardSession.get();if(remembered){key=remembered;run(async()=>{try{await online();await local();}catch(e){clear();await local();throw e;}});}else run(local);
})();