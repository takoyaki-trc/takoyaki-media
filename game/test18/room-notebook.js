/* Room guestbook, no polling. */
(()=>{
"use strict";
const API="https://takomin-chronicle-api.japan47pixel.workers.dev/pilot/room-notebook";
const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x;};
const btn=(txt,cls,fn)=>{const b=el("button",cls,txt);b.type="button";b.onclick=fn;return b;};
async function api(target,data,summary=false){
 const {token}=await window.CreatorCardSession.ensure();
 const query=new URLSearchParams();if(target)query.set("target",target);if(summary)query.set("summary","1");
 const r=await fetch(API+(query.size?"?"+query:""),{method:data?"POST":"GET",cache:"no-store",headers:{Authorization:"Bearer "+token,...(data?{"Content-Type":"application/json"}:{})},...(data?{body:JSON.stringify(data)}:{})});
 const d=await r.json().catch(()=>null);if(!r.ok||!d)throw Error(d?.error||"交流ノートに接続できません");return d;
}
const date=t=>new Date(t*1000).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});
function open(target,after){
 if(document.getElementById("roomNotebook")?.open)return;
 const d=el("dialog","socialRoomDialog rn-dialog");d.id="roomNotebook";
 const header=el("div","socialRoomTop"),h=el("h2","","📖 交流ノート");h.id="rn-title";d.setAttribute("aria-labelledby",h.id);
 header.append(h,btn("×","socialRoomClose",()=>d.close()));d.append(header);
 const content=el("div","rn-content"),status=el("p","socialFeedback");status.setAttribute("role","status");d.append(content,status);
 document.body.append(d);d.addEventListener("close",()=>{d.remove();after?.();},{once:true});d.showModal();
 let room=target,reply=null,draft="",busy=false,request=null;
 const lock=async fn=>{if(busy)return;busy=true;status.textContent="通信中…";try{await fn();}catch(e){status.textContent=e.message;}finally{busy=false;}};
 async function load(){
  const data=await api(room);if(!d.open)return;if(data.version!==1)throw Error("交流ノートを読み込めません");
  draw(data);status.textContent="";
 }
 function go(next){room=next;reply=null;draft="";request=null;content.replaceChildren();void lock(load);}
 function draw(data){
  content.replaceChildren();h.textContent="📖 "+(data.room===data.self?"マイホーム":data.host+"さん")+"の交流ノート";
  const tools=el("div","rn-actions");tools.append(btn("更新","secondary",()=>lock(load)));
  if(data.room!==data.self){tools.append(btn("自分のノート","secondary",()=>go(null)),btn("この人をブロック","secondary",()=>{if(confirm(data.host+"さんとの交流ノートをブロックしますか？"))void lock(async()=>{await api(null,{action:"block",target:data.room});room=null;reply=null;draft="";request=null;await load();status.textContent="ブロックしました。";});}));}
  content.append(tools,el("p","rn-hint","公開ノートです。ほかの訪問者も読めます。個人情報・連絡先・URLは書かないでください。"));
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
  const form=el("form","rn-form"),label=el("label","","コメントを書く"),input=el("textarea","");input.id="rn-comment";label.htmlFor=input.id;input.rows=3;input.placeholder="遊びに来たよ！";input.value=draft;input.setAttribute("enterkeyhint","done");
  const count=el("small","rn-hint"),send=btn("書き込む","primary",()=>{});
  const replyLine=el("div","rn-reply");
  function showReply(){replyLine.replaceChildren();if(reply)replyLine.append(el("span","",reply.username+"さんへの返信"),btn("解除","secondary",()=>{reply=null;request=null;showReply();}));replyLine.hidden=!reply;}
  function update(){const n=Array.from(input.value.trim()).length;count.textContent=n+" / 100文字";send.disabled=!n||n>100;}
  input.addEventListener("input",()=>{draft=input.value;request=null;update();});
  send.type="submit";send.onclick=null;form.append(label,replyLine,input,count,send);showReply();update();
  form.onsubmit=ev=>{ev.preventDefault();if(busy||send.disabled)return;const body=input.value.trim(),reply_to=reply?.note_id||null;if(!request||request.body!==body||request.reply_to!==reply_to)request={action:"post",room:data.room,note_id:crypto.randomUUID(),body,reply_to};void lock(async()=>{send.disabled=true;try{await api(null,request);draft="";reply=null;request=null;await load();status.textContent="交流ノートに書き込みました！";}finally{update();}});};
  content.append(form,el("h3","","みんなのコメント（最新30件）"));
  const list=el("div","rn-list"),byId=new Map(data.entries.map(n=>[n.note_id,n]));
  for(const n of data.entries){
   const item=el("article","rn-entry"),head=el("div","rn-entry-head");head.append(el("strong","",n.username+(n.author_id===data.room?" 👑":"")),el("small","",date(n.created_at)));item.append(head);
   if(n.reply_to)item.append(el("small","rn-reply-text",byId.has(n.reply_to)?"↪ "+byId.get(n.reply_to).username+"さんへの返信":"↪ 以前のコメントへの返信"));
   item.append(el("p","",n.body));const row=el("div","rn-actions");
   row.append(btn("返信","secondary",()=>{reply=n;request=null;showReply();input.focus();}));
   if(n.author_id===data.self||data.room===data.self)row.append(btn("削除","secondary",()=>{if(confirm("このコメントを削除しますか？"))void lock(async()=>{await api(null,{action:"delete",note_id:n.note_id});await load();});}));
   if(n.author_id!==data.self){
    row.append(btn("通報","secondary",()=>{if(confirm("不適切なコメントとして管理者へ通報しますか？"))void lock(async()=>{await api(null,{action:"report",note_id:n.note_id});status.textContent="管理者に通報しました。";});}));
    row.append(btn("ブロック","secondary",()=>{if(confirm(n.username+"さんを交流ノートでブロックしますか？"))void lock(async()=>{await api(null,{action:"block",target:n.author_id});if(n.author_id===data.room){room=null;reply=null;draft="";request=null;}await load();status.textContent="ブロックしました。";});}));
   }
   item.append(row);list.append(item);
  }
  if(!data.entries.length)list.append(el("p","rn-hint","まだコメントはありません。"));
  content.append(list,el("p","rn-hint","投稿は15秒間隔・24時間で全体30件、同じ部屋10件まで。"));
 }
 content.append(el("p","rn-hint","読み込み中…"),btn("再読み込み","secondary",()=>lock(load)));void lock(load);
}
function mountVisit(root,p){const box=el("section","rn-launch");box.append(btn("📖 交流ノートを書く・読む","primary",()=>open(p.key)),el("small","rn-hint","留守中でもコメントを残せます。"));root.append(box);}
function mountHome(root){const box=el("section","rn-launch"),b=btn("📖 マイホームの交流ノート","primary",()=>open(null,refresh)),hint=el("small","rn-hint","コメントや返信を確認できます。");box.append(b,hint);root.append(box);
 async function refresh(){try{const data=await api(null,undefined,true);if(box.isConnected)b.textContent="📖 マイホームの交流ノート"+(data.unread?" 🔴 新着"+data.unread+"件":"");}catch{if(box.isConnected)hint.textContent="ノートを開いて新着を確認できます。";}}
 void refresh();
}
window.RoomNotebook={mountVisit,mountHome};
})();
