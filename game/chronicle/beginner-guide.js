/* First-career guide. A separate record never replaces the career or wallet. */
(()=>{
 "use strict";
 const KEY="test18_takoyaki_life_v44_shared_octo:beginner_v1", bits={character:1,room:2,train:4,card:8,plaza:16,market:32};
 const tasks=[["character","仲間を迎えよう","タコ民ガチャを1回引こう。"],["room","お部屋を決めよう","お部屋ガチャを1回引こう。"],["train","強くなろう","トレーニングを1回行おう。"],["card","世界に1枚のカード","WEEK 03の制作イベントで絵を描いてカードを完成させよう。"],["plaza","交流広場へ","広場ボタンから遊びに行こう。"],["market","青空フリマへ","広場のフリマを訪れよう。購入は不要！"]];
 const read=()=>{try{const r=JSON.parse(localStorage.getItem(KEY)||"null");return r?.v===1?r:null}catch{return null}};
 const write=r=>{try{localStorage.setItem(KEY,JSON.stringify(r));return true}catch{return false}};
 const current=()=>{try{return state}catch{return null}};
 const matches=(r,s)=>!!(r?.career&&s?.sponsorCareerId===r.career&&s.beginnerEarlyCard);
 const eligible=(r,s)=>matches(r,s)&&["active","skipped"].includes(r.status)&&(!s.evicted&&!s.careerEnded||r.mask===63);
 const count=r=>tasks.filter(([k])=>(r?.mask||0)&bits[k]).length;
 const next=r=>tasks.find(([k])=>!((r?.mask||0)&bits[k]));
 function begin(s,old){
  const r=read();if(r){if(eligible(r,old)){r.status="abandoned";write(r)}return}
  let legacy=!!old;try{legacy=legacy||!!localStorage.getItem("test18_chronicle_previous_career_v1")||!!localStorage.getItem("test18_takoyaki_life_manual_save_v1")}catch{return}
  if(legacy){write({v:1,status:"legacy",mask:0});return}
  if(write({v:1,career:s.sponsorCareerId,status:"active",mask:0}))s.beginnerEarlyCard=true;
 }
 function mark(k,s=current()){
  const r=read();if(!eligible(r,s)||!bits[k]||(r.mask&bits[k]))return false;
  r.mask|=bits[k];return write(r);
 }
 function sync(){
  const s=current(),r=read();if(!eligible(r,s))return r;
  if(s.characterId)mark("character",s);
  if(s.setup==="ready"&&s.roomId)mark("room",s);
  if(s.madeCards?.length)mark("card",s);
  return read();
 }
 let bar,dialog,busy=false,message="",last="",highlight=null,gachaNote=null;
 function element(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el}
 function button(txt,fn,cls){const b=element("button",cls,txt);b.type="button";b.onclick=fn;return b}
 function clearHighlight(){if(highlight){highlight.classList.remove("bg497-glow");highlight=null}}
 function setHighlight(el){if(el===highlight)return;clearHighlight();if(el&&!el.disabled&&!el.hidden){highlight=el;el.classList.add("bg497-glow")}}
 function closeDialog(){if(dialog?.open)dialog.close()}
 function setStatus(status){const r=read();if(!eligible(r,current())||busy)return;r.status=status;if(write(r)){message="";closeDialog();refresh()}}
 async function claim(){
  const r=read(),s=current();if(busy||!eligible(r,s)||r.mask!==63)return;
  busy=true;message="報酬を確認中…";drawDialog();
  try{
   if(!window.CommonOcto?.beginnerReward)throw Error("通信の準備ができていません。再試行してください。");
   const result=await window.CommonOcto.beginnerReward();
   const latest=read();if(latest?.career===r.career){latest.status="complete";if(!write(latest))throw Error("端末に完了記録を保存できません。再試行してください。")}
   message=result==="credited"?"冒険スタート報酬 3,000 OCTO を受け取りました！":"このプレイヤーの報酬は受取済みです。";
  }catch(e){message=e?.message||"通信エラー。再試行できます。"}
  finally{busy=false;drawDialog();refresh()}
 }
 function preview(){window.open("./beginner-guide-preview.html","_blank","noopener")}
 function drawDialog(){
  if(!dialog)return;const r=sync(),s=current(),live=eligible(r,s);
  dialog.replaceChildren();
  const header=element("div","bg497-header");header.append(element("strong","","🐙 はじめての冒険"),button("×",closeDialog,"bg497-close"));dialog.append(header);
  const body=element("div","bg497-body");dialog.append(body);
  body.append(element("p","bg497-intro",live?"たこぴ：ひとつずつ遊んで、この街を冒険するたこ！":"タコ民クロニクルの基本を確認しよう。"));
  const ol=element("ol","bg497-list");
  for(const [k,title,desc] of tasks){const done=!!(r?.mask&bits[k]),li=element("li",done?"done":"");li.append(element("span","bg497-check",done?"✓":"○"));const words=element("div");words.append(element("b","",title),element("small","",desc));li.append(words);ol.append(li)}
  body.append(ol);
  body.append(element("p","bg497-intro","次の目標：育成終了記録とクリエイターズカード5枚で、すごろくタワーへ。所持15,000 OCTO以上が目安だよ。"));
  if(live||r?.status==="complete")body.append(element("p","bg497-reward",r?.status==="complete"?"🎁 3,000 OCTO 報酬受取済み":"🎁 6つ達成で 3,000 OCTO（一度限り）"));
  if(message)body.append(element("p","bg497-message",message));
  const controls=element("div","bg497-controls");
  if(live&&r.mask===63){const b=button(busy?"確認中…":"3,000 OCTO を受け取る",claim,"primary");b.disabled=busy;controls.append(b)}
  if(live&&r.status==="skipped")controls.append(button("冒険ガイドを再開",()=>setStatus("active"),"primary"));
  if(live&&r.status==="active"&&r.mask!==63){controls.append(button("冒険に戻る",closeDialog,"primary"),button("ガイドをスキップ",()=>setStatus("skipped")))}
  controls.append(button("操作ガイドを見直す（練習）",preview),button("閉じる",closeDialog));
  body.append(controls);
 }
 function openGuide(){
  if(!dialog){dialog=element("dialog","bg497-dialog");dialog.id="beginnerGuide497";dialog.setAttribute("aria-label","はじめての冒険");document.body.append(dialog)}
  drawDialog();if(!dialog.open)dialog.showModal()
 }
 function refresh(){
  const r=sync(),s=current(),active=eligible(r,s)&&r.status==="active",title=window.__chronicleTitleActive;
  const actions=document.querySelector(".mainActions"),panel=document.getElementById("panel"),overlay=document.getElementById("overlay"),gacha=document.getElementById("gachaGo"),gachaVisible=!!(gacha&&panel?.contains(gacha)&&!overlay?.classList.contains("hidden"));
  const task=next(r),k=task?.[0],txt=!task?"全クエスト達成！ 3,000 OCTO を受け取ろう":k==="card"?(s?.day>3?"次のカード制作イベントでカードを完成させよう。":"WEEK 03のカード制作へ。次の週へ進もう！"):task[2];
  if(!bar&&actions){bar=element("aside","bg497-bar");bar.setAttribute("aria-label","初心者クエスト");actions.before(bar)}
  if(bar){
   bar.hidden=!active||!!title||s?.setup!=="ready";
   const sig=active?count(r)+":"+txt:"";
   if(last!==sig){last=sig;bar.replaceChildren();if(active){const info=element("div");info.append(element("b","","🐙 冒険クエスト "+count(r)+"/6"),element("small","",txt));bar.append(info,button(task?"詳細":"報酬",openGuide,"bg497-detail"));}}
  }
  if(active&&!title&&gachaVisible&&["character","room"].includes(k)){
   if(!gachaNote?.isConnected){gachaNote=element("div","bg497-gacha");gachaNote.append(element("span"),button("詳細・スキップ",openGuide,"bg497-detail"));gacha.before(gachaNote)}
   const hint="🐙 "+count(r)+"/6　"+task[2];if(gachaNote.firstChild.textContent!==hint)gachaNote.firstChild.textContent=hint;
   setHighlight(gacha);
  }else{
   if(gachaNote?.isConnected)gachaNote.remove();gachaNote=null;
   let target=null;
   if(active&&!title&&!dialog?.open&&!document.getElementById("plaza407")?.open&&overlay?.classList.contains("hidden")&&s?.setup==="ready"){
    target=document.getElementById(k==="train"?(s.done?"next":"train"):k==="card"?"next":k==="plaza"||k==="market"?"plazaFoot407":"");
   }
   setHighlight(target);
  }
 }
 function visit(k,doc){
  const r=sync(),s=current();if(!eligible(r,s))return;
  mark(k,s);
  if(k==="plaza"&&r.status==="active"&&!(r.mask&bits.market)){
   const link=doc.getElementById("marketLink");
   if(link){link.style.outline="3px solid #ffda79";link.style.outlineOffset="2px";link.style.boxShadow="0 0 14px #ffca44";link.title="冒険クエスト：青空フリマへ"}
  }
  refresh();
 }
 window.BeginnerGuide={begin,mark,visit,open:openGuide};
 document.getElementById("beginnerGuideSettings")?.addEventListener("click",()=>{document.getElementById("settings430")?.close();message="";openGuide()});
 window.addEventListener("storage",e=>{if(e.key===KEY)refresh()});
 // Existing game renders many animated nodes; a bounded poll avoids a subtree observer.
 setInterval(refresh,400);refresh();
})();