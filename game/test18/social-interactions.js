/* Online social UI. Bento gifts can be used in training. */
(function(){
 "use strict";
 const API="https://takomin-chronicle-api.japan47pixel.workers.dev/pilot/social-interactions";
 const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
 const button=(txt,cls,fn)=>{const b=make("button",cls,txt);b.type="button";b.onclick=fn;return b;};
 const stampKinds=["hello","like","bye"],labels={visit:"遊びに来ました",hello:"こんにちは！",like:"すてきな家！",bye:"また来るね！",gift:"たこ焼きの手土産"},icons={visit:"🏠",hello:"😊",like:"❤️",bye:"👋",gift:"🎁"};
 const messages={visit:"遊びに来ました！",hello:"こんにちは！ 来てくれてありがとう！",like:"気に入ってくれてありがとう！",bye:"また遊びに来てね！",gift:"たこ焼きありがとう！"};
 const catalog=window.SocialBentoCatalog,flavor=id=>catalog.find(f=>f.id===id)||catalog.find(f=>f.id==="plain");
 function foodImg(f){const img=make("img","bentoSprite");img.src=f.img;img.alt=f.name;return img;}
 const fmt=n=>Number(n||0).toLocaleString("ja-JP");
 async function call(suffix="",data){
  const {token}=await window.CreatorCardSession.ensure();
  const r=await fetch(API+suffix,{method:data?"POST":"GET",cache:"no-store",headers:{Authorization:"Bearer "+token,...(data?{"Content-Type":"application/json"}:{})},...(data?{body:JSON.stringify(data)}:{})});
  let d;try{d=await r.json()}catch{throw Error("交流サーバーに接続できません")};if(!r.ok)throw Error(d.error||"交流の通信に失敗しました");return d;
 }
 async function snapshot(target){const d=await call(target?"?target="+encodeURIComponent(target):"");if(d.interaction_version!==1||!Array.isArray(d.inbox)||!Array.isArray(d.gifts)||!Array.isArray(d.today)||!Array.isArray(d.ranking)||!Array.isArray(d.outgoing)||!d.stats)throw Error("交流データを読み込めません");return d;}
 function animate(scene,mine,host,kind){
  const mark=make("div","socialReaction reaction-"+kind,kind==="gift"?"🎁":icons[kind]);mark.setAttribute("aria-hidden","true");scene.append(mark);
  if(kind==="like"){for(let i=0;i<4;i++){const heart=make("span","socialFloatingHeart","♥");heart.style.setProperty("--i",String(i));mark.append(heart);}}
  const actor=kind==="gift"?host:mine;if(actor){actor.classList.remove("socialReactJump","socialReactBow","socialReactWave");void actor.offsetWidth;actor.classList.add(kind==="hello"?"socialReactBow":kind==="bye"?"socialReactWave":"socialReactJump");}
  setTimeout(()=>{mark.remove();actor?.classList.remove("socialReactJump","socialReactBow","socialReactWave");},1700);
 }
 const guideLines={
  "SCR-070":{welcome:"……いらっしゃい。そこ、座って。",hello:"……来てくれたんだ。イカ墨のお茶、飲む？",like:"……ありがと。あの絵、じつは墨で描いたの。",bye:"……またね。次は白い服、やめときな。"},
  "SCR-071":{welcome:"いらっしゃい！ 一枚引いてく？",hello:"こんにちは！ 今日の運勢は……たこ吉！",like:"うれしい！ 模様替えもおみくじで決めたの。",bye:"またね！ 帰り道の運勢は……大吉っ！"},
  "SCR-072":{welcome:"待ってたたこ！ 今ちょうど焼けたたこ！",hello:"やっほー！ 最初の一個、あげるたこ！",like:"照れるたこ！ 押し入れは開けちゃダメたこ！",bye:"また来るたこ！ 次は大盛りで焼くたこ！"}
 };
 function visit(root,p,scene,mine,host,bubble,toast){
  const box=make("section","socialInteractionPanel"),status=make("p","socialFeedback",""),row=make("div","stamps"),bottom=make("div","row");status.setAttribute("role","status");
  if(!p.online){
   const lines=guideLines[p.id];if(!lines)return;
   bubble.setAttribute("aria-live","polite");bubble.textContent=lines.welcome;
   for(const kind of stampKinds){
    row.append(button(icons[kind]+" "+labels[kind].replace(/！$/,""),"stamp",()=>{
     bubble.textContent=lines[kind];animate(scene,host,mine,kind);
    }));
   }
   box.append(row);root.append(box);return;
  }
  let busy=false,ready=false,today=new Set();
  const buttons=new Map();
  function draw(){
   const stamped=stampKinds.find(k=>today.has(k));
   for(const [k,b] of buttons){b.disabled=busy||!ready||(k==="gift"?today.has("gift"):!!stamped);b.textContent=k==="gift"?(today.has("gift")?"🎁 手土産 済み":"🎁 手土産を渡す"):icons[k]+" "+(stamped===k?"送信済み":labels[k].replace(/！$/,""));}
  }
  async function send(kind,chosen){
   if(busy||!ready)return;busy=true;draw();status.textContent="送信中…";
   try{
    const d=await call("",{recipient_id:p.key,kind,...(chosen?{flavor:chosen.id}:{})});
    if(d.saved!==true)throw Error("送信結果を確認できません");
    today.add(d.kind);
    if(d.created&&box.isConnected){bubble.textContent=messages[d.kind];animate(scene,mine,host,d.kind);toast(kind==="gift"?(chosen?.name||"たこ焼き")+"を届けました！":"スタンプを届けました！");if(kind==="gift"&&chosen){const mark=make("div","socialReaction");mark.append(foodImg(chosen));scene.append(mark);setTimeout(()=>mark.remove(),1700);}}
    status.textContent=d.created?"相手の家に届きました！":"今日はすでに送信済みです。";
   }catch(e){status.textContent=e.message+"。更新して再試行してください。";ready=false;}finally{busy=false;draw();}
  }
  for(const kind of stampKinds){const b=button("","stamp",()=>send(kind));buttons.set(kind,b);row.append(b);}
  const gift=button("","primary",()=>{if(busy||!ready||today.has("gift"))return;const d=modal("bentoGiftPicker","手土産を選ぶ");if(!d)return;d.append(make("p","socialRoomHint","7種類から1個。体力＋20・味ごとの能力アップ。贈るのも食べるのも無料。"));const grid=make("div","socialRoomGrid");for(const f of catalog){const tile=button("","socialRoomTile owned",()=>{d.close();void send("gift",f)});tile.append(foodImg(f),make("b","",f.name),make("small","","体力＋20"),make("small","",window.SocialBentoBonusText(f)));grid.append(tile);}d.append(grid);});buttons.set("gift",gift);bottom.append(gift);
  window.RoomNotebook?.mountVisit(bottom,p);
  const refresh=button("更新","secondary visitRefresh",load),statusRow=make("div","visitStatusRow");refresh.setAttribute("aria-label","交流情報を更新");statusRow.append(status,refresh);box.append(row,bottom,statusRow);root.append(box);
  async function load(){
   if(busy)return;busy=true;ready=false;draw();status.textContent="交流情報を確認中…";
   try{

    const v=await call("",{recipient_id:p.key,kind:"visit"});if(v.saved!==true)throw Error("訪問を記録できません");
    const d=await snapshot(p.key);today=new Set(d.today);ready=true;status.textContent="スタンプ・手土産 各1回／日（同じ相手・日本時間）";
   }catch(e){status.textContent=e.message+"。更新で再試行できます。";}finally{busy=false;draw();}
  }
  draw();void load();
 }
 const displayName=(name,id)=>window.TakoNames444?.display(name,id)||name||"タコ民";
 const eventText=e=>icons[e.kind]+" "+displayName(e.sender_name,e.sender_id)+"さんが"+({visit:"遊びに来ました！",hello:"挨拶してくれました！",like:"マイホームを気に入りました！",bye:"また来るね、と伝えてくれました！",gift:flavor(e.flavor).name+"を届けてくれました！"}[e.kind]||"交流しました。");
 function dateText(v){const d=new Date(String(v||"").replace(" ","T")+"Z");return Number.isNaN(+d)?"":d.toLocaleString("ja-JP",{timeZone:"Asia/Tokyo",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});}
 function modal(id,title){
  const old=document.getElementById(id);if(old?.open)return null;if(old)old.remove();const d=make("dialog","socialRoomDialog");d.id=id;
  const top=make("div","socialRoomTop"),h=make("h2","",title);h.id=id+"Title";d.setAttribute("aria-labelledby",h.id);top.append(h,button("×","socialRoomClose",()=>d.close()));d.append(top);document.body.append(d);d.showModal();return d;
 }
 function pages(parent,all,draw){
  if(!all.length)return;
  const box=make("div");parent.append(box);
  function show(n){
   box.replaceChildren();
   for(const e of all.slice(n*5,n*5+5))draw(e,box);
   const count=Math.ceil(all.length/5);if(count<=1)return;
   const nav=make("div","row"),prev=button("◀ 前へ","secondary",()=>show(n-1)),next=button("次へ ▶","secondary",()=>show(n+1));
   prev.disabled=n===0;next.disabled=n+1===count;
   nav.append(prev,make("b","",(n+1)+" / "+count),next);box.append(nav);
  }
  show(0);
 }
 function inbox(scene,actor,toast,onChange){
  const d=modal("socialInbox","お留守番中のお知らせ");if(!d)return;
  const root=make("div","socialInboxList");d.append(root);let busy=false;
  async function render(){
   root.replaceChildren(make("p","socialRoomHint","読み込み中…"));
   try{
    const data=await snapshot();if(!d.open)return;
    const stats=make("div","ui512-inboxStats");for(const [label,value,unit] of [["🔔 新着",data.stats.unread,"件"],["🎁 未受取の手土産",data.stats.pending_gifts,"個"]]){const tile=make("div","",label);tile.append(make("strong","",fmt(value)+unit));stats.append(tile);}root.replaceChildren(stats,make("p","socialRoomHint","受け取った手土産："+fmt(data.stats.received_gifts)+"パック（育成用のお弁当）"));
    const msg=make("p","socialFeedback","");msg.setAttribute("role","status");
    const all=[...new Map([...data.inbox,...data.gifts].map(e=>[e.event_id,e])).values()];
    const pending=e=>e.kind==="gift"&&!e.claimed_at;
    const gifts=all.filter(pending),events=all.filter(e=>!pending(e)).sort((a,b)=>Number(!!a.read_at)-Number(!!b.read_at));
    function draw(e,target){
     const item=make("article","socialNotice"+(!e.read_at?" unread":""),undefined),text=make("div");text.append(make("b","",eventText(e)),make("small","",dateText(e.created_at)));item.append(text);
     if(e.kind==="gift"){const f=flavor(e.flavor);item.prepend(foodImg(f));text.append(make("small","","体力＋20 ／ "+window.SocialBentoBonusText(f)));}
     if(e.kind==="gift"&&!e.claimed_at){const b=button("受け取る","primary",async()=>{if(busy)return;busy=true;b.disabled=true;try{const result=await call("/claim",{event_id:e.event_id});if(!result.claimed)throw Error("受け取りを確認できません");if(scene?.isConnected&&actor?.isConnected){animate(scene,actor,actor,"gift");}toast(flavor(e.flavor).name+"を受け取りました！ 育成で使用できます。");onChange?.();d.close();}catch(err){msg.textContent=err.message;b.disabled=false;}finally{busy=false;}});item.append(b);}
     else if(e.kind==="gift")item.append(make("small","socialReceived","受取済み"));
     if(!e.read_at){item.dataset.unread=e.event_id;text.prepend(make("small","ui512-new","NEW"));}
     target.append(item);
    }
    if(gifts.length){root.append(make("h3","","🎁 未受取のお弁当"));pages(root,gifts,draw);}
    if(events.length){root.append(make("h3","","交流履歴"));pages(root,events,draw);}
    if(!all.length)root.append(make("p","socialRoomHint","まだお知らせはありません。"));
    const unread=all.filter(e=>!e.read_at);
    if(unread.length)root.append(button("表示した通知を既読にする","secondary",async()=>{if(busy)return;busy=true;try{await call("/read",{event_ids:Array.from(root.querySelectorAll("[data-unread]"),el=>el.dataset.unread)});onChange?.();await render();}catch(e){msg.textContent=e.message;}finally{busy=false;}}));
    root.append(msg);
   }catch(e){root.replaceChildren(make("p","socialFeedback",e.message),button("再読み込み","secondary",render));}
  }
  void render();
 }
 function ranking(){
  const d=modal("socialRanking","月間マイホームランキング");if(!d)return;
  const root=make("div","socialRankRoot");d.append(root);let category="visitors";
  async function load(){
   root.replaceChildren(make("p","socialRoomHint","読み込み中…"));
   try{const data=await snapshot();if(!d.open)return;const names={visitors:"訪問者数",likes:"いいね数",gifts:"手土産数"};
    function draw(){root.replaceChildren(make("p","socialRoomCount",data.month.replace("-","年")+"月 ／ 日本時間"),make("p","socialRoomHint","訪問者数は月内の異なる訪問者の人数。いいね・手土産は当月の合計です。"));
     const tabs=make("div","stamps");for(const k of Object.keys(names)){const b=button(names[k],k===category?"primary":"secondary",()=>{category=k;draw()});b.setAttribute("aria-pressed",String(k===category));tabs.append(b);}root.append(tabs);
     const rows=data.ranking.filter(r=>Number(r[category])>0).sort((a,b)=>Number(b[category])-Number(a[category])||String(a.player_id).localeCompare(String(b.player_id)));
     let rank=0,prev=-1;rows.slice(0,10).forEach((r,i)=>{const n=Number(r[category]);if(n!==prev)rank=i+1;prev=n;const item=make("div","socialRankRow");if(rank<=3)item.dataset.podium=String(rank);item.append(make("b","",rank+"位"),make("span","",window.TakoNames444?.display(r.username,r.player_id)??r.username),make("strong","",fmt(n)+(category==="visitors"?"人":category==="gifts"?"個":"件")));root.append(item);});
     if(!rows.length)root.append(make("p","socialRoomHint","まだランキングに記録がありません。"));
    }draw();
   }catch(e){root.replaceChildren(make("p","socialFeedback",e.message),button("再読み込み","secondary",load));}
  }void load();
 }
 function home(root,scene,actor,toast){
  const box=make("section","socialHomePanel"),summary=make("p","socialRoomCount","交流情報を確認中…"),stats=make("p","socialRoomHint",""),row=make("div","row");
  async function refresh(){try{const data=await snapshot();if(!box.isConnected)return;summary.textContent="お留守番中のお知らせ：新着 "+fmt(data.stats.unread)+"件";stats.textContent="❤️ 累計いいね "+fmt(data.stats.likes)+" ／ 🎁 未受取 "+fmt(data.stats.pending_gifts)+"個 ／ 受取済み "+fmt(data.stats.received_gifts)+"個";}catch(e){summary.textContent=e.message;stats.textContent="更新で再試行できます。";}}
  row.append(button("お知らせ","primary",()=>inbox(scene,actor,toast,refresh)),button("月間ランキング","secondary",ranking),button("更新","secondary",refresh));box.append(summary,stats,row);root.append(box);window.RoomNotebook?.mountHome(root);void refresh();
 }
 function history(root,scene,actor,toast){
  const box=make("section","socialHomePanel"),row=make("div","row"),list=make("div");row.append(button("届いたお知らせ","primary",()=>inbox(scene,actor,toast,load)),button("月間ランキング","secondary",ranking),button("更新","secondary",load));box.append(row,list);root.append(box);
  async function load(){list.replaceChildren(make("p","socialRoomHint","読み込み中…"));try{const d=await snapshot();if(!box.isConnected)return;list.replaceChildren(make("h3","","自分が行った交流"));if(!d.outgoing.length)list.append(make("p","socialRoomHint","まだ交流の記録はありません。"));pages(list,d.outgoing,(e,target)=>{const item=make("div","socialNotice");item.append(make("b","",icons[e.kind]+" "+displayName(e.recipient_name,e.recipient_id)+"さんへ："+(e.kind==="gift"?flavor(e.flavor).name:labels[e.kind])),make("small","",dateText(e.created_at)));target.append(item);});}catch(e){list.replaceChildren(make("p","socialFeedback",e.message));}}
  void load();
 }
 window.SocialInteractions={visit,home,history,ranking};
})();