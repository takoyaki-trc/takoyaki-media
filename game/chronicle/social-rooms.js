/* Social appearance only. Read existing gacha/roster records without changing them. */
(function(){
 "use strict";
 const KEY="test18_social_room_v1",BOOK="test18_chronicle_room_collection_v1",ACTIVE="test18_takoyaki_life_v44_shared_octo";
 const API="https://takomin-chronicle-api.japan47pixel.workers.dev",catalog=window.SOCIAL_ROOMS,byId=new Map(catalog.map(r=>[r.id,r]));
 const defaultRoom={id:null,name:"初期の内装",url:byId.get(1).url,rarity:""};
 const valid=id=>Number.isInteger(id)&&byId.has(id);
 function read(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}}
 function known(){
  const ids=new Set(),book=read(BOOK);
  if(book&&typeof book==="object"&&!Array.isArray(book))for(const r of catalog)if(book[String(r.id)]&&typeof book[String(r.id)]==="object")ids.add(r.id);
  const add=c=>{if(valid(c?.roomId))ids.add(c.roomId);else if(c?.room){const r=catalog.find(r=>r.url===c.room);if(r)ids.add(r.id);}};
  for(const k of [ACTIVE,"test18_takoyaki_life_manual_save_v1","test18_chronicle_previous_career_v1"])add(read(k));
  const roster=read("test18_takoyaki_life_roster_v1");if(Array.isArray(roster))roster.forEach(add);
  return ids;
 }
 function selected(){
  const ids=known(),saved=read(KEY),active=read(ACTIVE)?.roomId;
  if(saved&&Object.hasOwn(saved,"id")&&(saved.id===null||ids.has(saved.id)))return saved.id;
  return ids.has(active)?active:catalog.find(r=>ids.has(r.id))?.id??null;
 }
 function current(){return byId.get(selected())||defaultRoom}
 function choose(id){if(id!==null&&!known().has(id))throw Error("未獲得の内装です");localStorage.setItem(KEY,JSON.stringify({id,pending:true}));}
 let queue=Promise.resolve(),players=[],status="";
 async function request(t,path,method="GET",data){
  const r=await fetch(API+path,{method,cache:"no-store",headers:{Authorization:"Bearer "+t,...(data?{"Content-Type":"application/json"}:{})},...(data?{body:JSON.stringify(data)}:{})});
  let d;try{d=await r.json()}catch{throw Error("マイホームを同期できません")};if(!r.ok)throw Error(d.error||"マイホームを同期できません");return d;
 }
 async function snapshot(t){
  const d=await request(t,"/pilot/social-rooms");
  if(d.room_version!==1||!Array.isArray(d.players))throw Error("マイホームに接続できません");
  const av=window.SOCIAL_AVATAR.catalog();
  players=d.players.flatMap(p=>{
   if(typeof p.player_id!=="string"||!/^pilot-player-[a-f0-9-]{36}$/.test(p.player_id)||typeof p.username!=="string"||(p.room_id!==null&&!valid(p.room_id)))return [];
   const a=av.find(c=>c.id===p.avatar_id&&c.url)||av.find(c=>c.id==="TN-054"),r=byId.get(p.room_id)||defaultRoom;
   return a?[{key:p.player_id,player:window.TakoNames444?.display(p.username,p.player_id)??p.username,id:a.id,name:a.name,url:a.url,room:r.url,online:true,activeAt:Number.isFinite(p.inactive)?Date.now()-1000*p.inactive:0}]:[];
  });
  return d.self;
 }
 function sync(){
  const job=queue.catch(()=>{}).then(async()=>{
   try{
    const {token}=await window.CreatorCardSession.ensure();window.pingPlaza?.(token);const server=await snapshot(token),saved=read(KEY);
    // A locally selected pending room wins. Otherwise use the same account's
    // confirmed choice, but only if present in the local earned-room collection.
    if(!saved?.pending&&server&&(server.room_id===null||known().has(server.room_id)))localStorage.setItem(KEY,JSON.stringify({id:server.room_id,pending:false}));
    const id=selected(),avatar=window.SOCIAL_AVATAR.current().id;
    if(!server||saved?.pending||server.room_id!==id||server.avatar_id!==avatar){
     const d=await request(token,"/pilot/social-rooms","POST",{room_id:id,avatar_id:avatar,unlocked:[...known()]});
     if(d.saved!==true||d.room_id!==id)throw Error("模様替えを保存できません");
     if(selected()===id)localStorage.setItem(KEY,JSON.stringify({id,pending:false}));
    }
    status="";return players;
   }catch(e){status=e.message||"マイホームを同期できません";throw e;}
  });
  queue=job;return job;
 }
 function open(onChange){
  const existing=document.getElementById("socialRoomDialog");if(existing?.open)return;if(existing)existing.remove();
  const make=(t,c,v)=>{const e=document.createElement(t);if(c)e.className=c;if(v!==undefined)e.textContent=v;return e;};
  const d=make("dialog","socialRoomDialog");d.id="socialRoomDialog";d.setAttribute("aria-labelledby","socialRoomHeading");
  const top=make("div","socialRoomTop"),h=make("h2","","マイホームの模様替え");h.id="socialRoomHeading";
  const close=make("button","socialRoomClose","×");close.type="button";close.setAttribute("aria-label","閉じる");close.onclick=()=>d.close();top.append(h,close);
  const ids=known(),active=selected();
  d.append(top,make("p","socialRoomCount",ids.size+" / "+catalog.length+" 種類 獲得済み"),make("p","socialRoomHint","お部屋ガチャで獲得した内装に無料で変更できます。育成ルームの内装・家賃・能力倍率は変わりません。"));
  const grid=make("div","socialRoomGrid");
  for(const r of [defaultRoom,...catalog]){
   const unlocked=r.id===null||ids.has(r.id),used=r.id===active;
   const tile=make("button","socialRoomTile"+(used?" active":unlocked?" owned":" locked"));tile.type="button";tile.disabled=!unlocked||used;
   const pic=make("div","socialRoomPic");
   if(unlocked){const img=make("img");img.src=r.url;img.alt=r.name;img.loading="lazy";pic.append(img);}
   else{pic.append(make("span","socialRoomSilhouette","?"));}
   tile.append(pic,make("b","",unlocked?r.name:"？？？"),make("small","",used?"使用中":unlocked?(r.id===null?"無料":r.rarity+" ／ 獲得済み"):"未獲得"));
   tile.onclick=()=>{try{choose(r.id);d.close();onChange?.();}catch(e){msg.textContent=e.message;}};
   grid.append(tile);
  }
  const msg=make("p","socialRoomHint","");msg.setAttribute("role","status");d.append(grid,msg);document.body.append(d);d.showModal();
 }
 window.SocialRooms={known,selected,current,choose,sync,open,players:()=>players.slice(),status:()=>status};
})();