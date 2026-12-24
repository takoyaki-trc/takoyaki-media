/* Room guestbook, no polling. */
(()=>{
"use strict";
const API="https://takomin-chronicle-api.japan47pixel.workers.dev/pilot/room-notebook-private";
const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x;};
const btn=(txt,cls,fn)=>{const b=el("button",cls,txt);b.type="button";b.onclick=fn;return b;};
async function api(target,data,summary=false){
 const {token}=await window.CreatorCardSession.ensure();
 const query=new URLSearchParams();if(target)query.set("target",target);if(summary)query.set("summary","1");
 const r=await fetch(API+(query.size?"?"+query:""),{method:data?"POST":"GET",cache:"no-store",headers:{Authorization:"Bearer "+token,...(data?{"Content-Type":"application/json"}:{})},...(data?{body:JSON.stringify(data)}:{})});
 const d=await r.json().catch(()=>null);if(!r.ok||!d)throw Error(d?.error||"お手紙ノートに接続できません。更新の反映をお待ちください。");
 if(!data&&d.privacy!=="participants")throw Error("非公開設定を確認できないため、ノートを開けません。");
 if(!data){
  const name=(v,id)=>window.TakoNames444?.display(v,id)||v||"タコ民";
  if(d.room)d.host=name(d.host,d.room);
  if(Array.isArray(d.entries))for(const n of d.entries)n.username=name(n.username,n.author_id);
  if(Array.isArray(d.notifications))for(const n of d.notifications){n.username=name(n.username,n.author_id);n.room_name=name(n.room_name,n.room_id);}
  if(Array.isArray(d.blocks))for(const b of d.blocks)b.username=name(b.username,b.blocked_id);
 }
 return d;
}
const date=t=>new Date(t*1000).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});
function open(target,after){
 if(document.getElementById("roomNotebook")?.open)return;
 const d=el("dialog","socialRoomDialog rn-dialog");d.id="roomNotebook";
 const header=el("div","socialRoomTop"),h=el("h2","","📖 お手紙ノート");h.id="rn-title";d.setAttribute("aria-labelledby",h.id);
 header.append(h,btn("×","socialRoomClose",()=>d.close()));d.append(header);
 const content=el("div","rn-content"),status=el("p","socialFeedback");status.setAttribute("role","status");d.append(content,status);
 document.body.append(d);d.addEventListener("close",()=>{d.remove();after?.();},{once:true});d.showModal();
 let room=target,reply=null,draft="",busy=false,request=null;
 const lock=async fn=>{if(busy)return;busy=true;status.textContent="通信中…";try{await fn();}catch(e){status.textContent=e.message;}finally{busy=false;}};
 async function load(){
  const data=await api(room);if(!d.open)return;if(data.version!==1)throw Error("お手紙ノートを読み込めません");
  draw(data);status.textContent="";
 }
 function go(next){room=next;reply=null;draft="";request=null;content.replaceChildren();void lock(load);}
 function draw(data){
  content.replaceChildren();h.textContent="📖 "+(data.room===data.self?"マイホーム":data.host+"さん")+"のお手紙ノート";
  const tools=el("div","rn-actions");tools.append(btn("更新","secondary",()=>lock(load)));
  if(data.room!==data.self){tools.append(btn("自分のノート","secondary",()=>go(null)),btn("この人をブロック","secondary",async()=>{if(await GameDialog405.ask("ブロック確認",data.host+"さんとのお手紙ノートをブロックしますか？","ブロックする",true)&&d.open)void lock(async()=>{await api(null,{action:"block",target:data.room});room=null;reply=null;draft="";request=null;await load();status.textContent="ブロックしました。";});}));}
  content.append(tools,el("p","rn-hint","お手紙は部屋の持ち主と書いた本人だけが読めます。通報された場合は管理者が確認します。個人情報・連絡先・URLは書かないでください。"));
  if(data.room===data.self){
   const notices=el("details","rn-details"),summary=el("summary","","🔔 新着コメント・返信 "+data.unread+"件");notices.append(summary);if(data.notifications.length)notices.open=true;
   for(const n of data.notifications){const item=el("div","rn-notice");item.append(el("b","",n.username+"さん ・ "+date(n.created_at)),el("p","",n.body));if(n.room_id!==data.self)item.append(btn(n.room_name+"さんのノートを見る","secondary",()=>go(n.room_id)));notices.append(item);}
   if(data.notifications.length)notices.append(btn("表示した通知を既読にする","secondary",()=>lock(async()=>{await api(null,{action:"read",ids:data.notifications.map(n=>n.note_id)});await load();})));
   else notices.append(el("p","rn-hint","新着はありません。"));
   content.append(notices);
   const blocks=el("details","rn-details");blocks.append(el("summary","","ブロック管理"));
   if(!data.blocks.length)blocks.append(el("p","rn-hint","ブロック中のユーザーはいません。"));
   for(const b of data.blocks){const row=el("div","rn-actions");row.append(el("span","",b.username),btn("解除","secondary",()=>lock(async()=>{await api(null,{action:"unblock",target:b.blocked_id});await load();})));blocks.append(row);}
   content.append(blocks);
  }
  const form=el("form","rn-form"),label=el("label","",data.room===data.self?"お手紙に返信する":"お手紙を書く"),input=el("textarea","");input.id="rn-comment";label.htmlFor=input.id;input.rows=3;input.placeholder=data.room===data.self?"下のお手紙から返信相手を選んでください":"遊びに来たよ！";input.value=draft;input.setAttribute("enterkeyhint","done");
  const count=el("small","rn-hint"),send=btn("書き込む","primary",()=>{});
  const replyLine=el("div","rn-reply");
  function showReply(){replyLine.replaceChildren();if(reply)replyLine.append(el("span","",reply.username+"さんへの返信"),btn("解除","secondary",()=>{reply=null;request=null;showReply();}));replyLine.hidden=!reply;input.disabled=data.room===data.self&&!reply;update();}
  function update(){const n=Array.from(input.value.trim()).length;count.textContent=n+" / 100文字";send.disabled=!n||n>100||(data.room===data.self&&!reply);}
  input.addEventListener("input",()=>{draft=input.value;request=null;update();});
  send.type="submit";send.onclick=null;form.append(label,replyLine,input,count,send);showReply();update();
  form.onsubmit=ev=>{ev.preventDefault();if(busy||send.disabled)return;const body=input.value.trim(),reply_to=reply?.note_id||null;if(!request||request.body!==body||request.reply_to!==reply_to)request={action:"post",room:data.room,note_id:crypto.randomUUID(),body,reply_to};void lock(async()=>{send.disabled=true;try{await api(null,request);draft="";reply=null;request=null;await load();status.textContent="お手紙ノートに書き込みました！";}finally{update();}});};
  content.append(form,el("h3","",data.room===data.self?"届いたお手紙・返信（最新30件）":"この部屋でのやり取り（最新30件）"));
  const list=el("div","rn-list"),byId=new Map(data.entries.map(n=>[n.note_id,n]));
  for(const n of data.entries){
   const item=el("article","rn-entry"),head=el("div","rn-entry-head");head.append(el("strong","",n.username+(n.author_id===data.room?" 👑":"")),el("small","",date(n.created_at)));item.append(head);
   if(n.reply_to)item.append(el("small","rn-reply-text",byId.has(n.reply_to)?"↪ "+byId.get(n.reply_to).username+"さんへの返信":"↪ 以前のコメントへの返信"));
   item.append(el("p","",n.body));const row=el("div","rn-actions");
   if(n.author_id!==data.self)row.append(btn("返信","secondary",()=>{reply=n;request=null;showReply();input.focus();}));
   if(n.author_id===data.self||data.room===data.self)row.append(btn("削除","secondary",async()=>{if(await GameDialog405.ask("削除確認","このコメントを削除しますか？","削除する",true)&&d.open)void lock(async()=>{await api(null,{action:"delete",note_id:n.note_id});await load();});}));
   if(n.author_id!==data.self){
    row.append(btn("通報","secondary",async()=>{if(await GameDialog405.ask("通報確認","不適切なコメントとして管理者へ通報しますか？","通報する",true)&&d.open)void lock(async()=>{await api(null,{action:"report",note_id:n.note_id});status.textContent="管理者に通報しました。";});}));
    row.append(btn("ブロック","secondary",async()=>{if(await GameDialog405.ask("ブロック確認",n.username+"さんをお手紙ノートでブロックしますか？","ブロックする",true)&&d.open)void lock(async()=>{await api(null,{action:"block",target:n.author_id});if(n.author_id===data.room){room=null;reply=null;draft="";request=null;}await load();status.textContent="ブロックしました。";});}));
   }
   item.append(row);list.append(item);
  }
  if(!data.entries.length)list.append(el("p","rn-hint","まだお手紙はありません。"));
  content.append(list,el("p","rn-hint","投稿は15秒間隔・24時間で全体30件、同じ部屋10件まで。"));
 }
 content.append(el("p","rn-hint","読み込み中…"),btn("再読み込み","secondary",()=>lock(load)));void lock(load);
}
function mountVisit(root,p){root.append(btn("📖 お手紙ノート","primary rn-visit-button",()=>open(p.key)));}
function mountHome(root){const box=el("section","rn-launch"),b=btn("📖 マイホームのお手紙ノート","primary",()=>open(null,refresh)),hint=el("small","rn-hint","自分宛てのお手紙や返信を確認できます。");box.append(b,hint);root.append(box);
 async function refresh(){try{const data=await api(null,undefined,true);if(box.isConnected)b.textContent="📖 マイホームのお手紙ノート"+(data.unread?" 🔴 新着"+data.unread+"件":"");}catch{if(box.isConnected)hint.textContent="ノートを開いて新着を確認できます。";}}
 void refresh();
}
window.RoomNotebook={mountVisit,mountHome};
})();
