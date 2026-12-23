/* v4.91 Quest board: server owns progress and rewards. */
(function(g){"use strict";
 const api="https://takomin-chronicle-api.japan47pixel.workers.dev/pilot/tower-quests";
 const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!=null)x.textContent=txt;return x;};
 const button=(cls,txt,fn)=>{const b=el("button",cls,txt);b.type="button";b.onclick=fn;return b;};
 const icons={check:"📜",visit:"🏡",stamp:"💬",gift:"🎁",battle:"⚔",active:"📅",friends:"🤝",fighter:"🏆",train:"💪",market:"🛍",coach:"💪",shopper:"🏪"};
 const weekdays="日月火水木金土";
 const md=d=>String(d||"").slice(5).replace("-","/");
 function endWeek(day){const d=new Date(day+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+6);return d.toISOString().slice(0,10)}
 async function request(action,fields={}){const token=(await g.CreatorCardSession.ensure()).token;
  const res=await fetch(api,{method:"POST",cache:"no-store",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({action,...fields})});
  let x;try{x=await res.json()}catch{throw Error("クエストサーバーに接続できません");}
  if(!res.ok||x.questVersion!==1||!Array.isArray(x.daily)||!Array.isArray(x.weekly))throw Error(x.error||"クエストサーバーの更新を確認してください");return x;
 }
 function create(){const b=button("plazaQuestBoard","",e=>{e.stopPropagation();open()});b.setAttribute("aria-label","クエスト掲示板を開く");b.append(el("span","plazaQuestSign","クエスト"));return b;}
 function open(){
  if(document.getElementById("questBoard489"))return;
  const d=el("dialog","questBoard489");d.id="questBoard489";d.setAttribute("aria-labelledby","qbTitle489");
  let data=null,tab="daily",busy=false,message="";
  const head=el("header","qbHead"),titles=el("div","qbTitles"),h=el("h2","","クエスト掲示板");h.id="qbTitle489";titles.append(h,el("small","","たこ焼きすごろくタワー"));
  const close=button("qbClose","×",()=>d.close());close.setAttribute("aria-label","閉じる");head.append(titles,close);
  const body=el("div","qbBody"),status=el("p","qbStatus");status.setAttribute("role","status");
  d.append(head,body,status);d.addEventListener("close",()=>d.remove());document.body.append(d);d.showModal();
  function go(item){
   if(["train","coach"].includes(item.id)){try{if(g.parent!==g&&typeof g.parent.PlazaQuestOpenTraining==="function"){g.parent.PlazaQuestOpenTraining();return}}catch{}location.href="./index.html?v=493#quest-training";return}
   if(["market","shopper"].includes(item.id)){location.href="./market-preview.html?v=493";return}
   if(["battle","fighter"].includes(item.id)){if(g.TowerUnlock?.isUnlocked()){location.href="./takoyaki-tower-test.html?v=493&from=plaza";return}return}
   if(["visit","stamp","gift","friends"].includes(item.id)){d.close();g.PlazaQuests.openDirectory?.()}
  }
  function destination(id){if(["train","coach"].includes(id))return "育成ルームへ ›";if(["market","shopper"].includes(id))return "青空フリマへ ›";if(["battle","fighter"].includes(id))return g.TowerUnlock?.isUnlocked()?"タワーへ ›":"育成後に解放";if(["visit","stamp","gift","friends"].includes(id))return "みんなの家へ ›";return null}
  function render(){
   if(!d.isConnected)return;const offset=body.scrollTop;body.replaceChildren();
   if(data){
    const wallet=el("div","qbWallet"),w=el("div","qbWalletInfo");w.append(el("small","","所持サイコロ"),el("strong","",Number(data.remaining).toLocaleString("ja-JP")+" 個"));wallet.append(el("span","qbDice","🎲"),w);body.append(wallet);
    const tabs=el("div","qbTabs");for(const [key,label] of [["daily","デイリー"],["weekly","ウィークリー"]]){const b=button("qbTab",label,()=>{tab=key;body.scrollTop=0;render()});b.setAttribute("aria-pressed",String(tab===key));b.disabled=busy;tabs.append(b)}body.append(tabs);
    const items=data[tab],max=data.caps?.[tab]??(tab==="daily"?15:30),claimed=items.filter(x=>x.claimed).reduce((n,x)=>n+x.reward,0);
    const summary=el("div","qbSummary"),line=el("div","qbSummaryLine");line.append(el("span","",tab==="daily"?md(data.date)+"（"+(weekdays[data.weekday]||weekdays[new Date(data.date+"T00:00:00Z").getUTCDay()])+"） 本日の報酬":md(data.week)+"〜"+md(endWeek(data.week))+" 今週の報酬"),el("strong","",claimed+" / "+max+" 個"));
    const bar=el("progress","qbProgress");bar.max=max;bar.value=claimed;bar.setAttribute("aria-label","受取済みサイコロ");summary.append(line,bar);body.append(summary);if(tab==="daily"){const theme=el("div","qbTheme");theme.append(el("strong","",data.theme||"自由行動の日"),el("small","","曜日ごとにクエストが変わります"));body.append(theme)}body.append(el("p","qbNote",tab==="daily"?items.length+"種類から好きな5件を受け取れます。":"5種類から好きな3件を受け取れます。"));
    const list=el("div","qbList");for(const item of items){
     const done=item.progress>=item.target,card=el("article","qbMission"+(item.claimed?" qbClaimed":done?" qbReady":"")),main=el("div","qbMissionMain"),info=el("div","qbMissionInfo");info.append(el("h3","",item.title),el("p","",item.desc));main.append(el("span","qbMissionIcon",icons[item.id]||"🎲"),info,el("span","qbReward","🎲 ×"+item.reward));card.append(main);
     const line=el("div","qbMissionBottom"),tracking=el("div","qbTracking"),count=el("b","",item.progress+" / "+item.target),meter=el("progress","qbProgress");meter.max=item.target;meter.value=item.progress;meter.setAttribute("aria-label",item.title+"の達成状況");tracking.append(count,meter);
     const dest=destination(item.id),navigate=!item.claimed&&!done&&claimed<max&&!!dest,locked=dest==="育成後に解放";
     const claim=button("qbClaim"+(navigate&&!locked?" qbNavigate":""),item.claimed?"受取済み":claimed>=max?"上限到達":done?"受け取る":dest||(item.id==="active"?"次の日に確認":"挑戦中"),()=>navigate?go(item):load("claim",{group:tab,id:item.id,period:tab==="daily"?data.date:data.week}));claim.disabled=busy||item.claimed||claimed>=max||(!done&&(!navigate||locked));line.append(tracking,claim);card.append(line);list.append(card);
    }body.append(list);
    body.append(el("p","qbNote","毎日0時・毎週月曜0時更新（日本時間）。未受取の報酬は期限まで。所持サイコロは月末まで繰り越せます。週の報酬はデイリーとは別枠です。"));
    if(g.TowerUnlock?.isUnlocked()){const go=el("a","qbGo","すごろくタワーへ ▶");go.href="./takoyaki-tower-test.html?v=493&from=plaza";body.append(go)}
    const refresh=button("qbRefresh","↻ 更新",()=>load("view"));refresh.disabled=busy;body.append(refresh);
   }else{body.append(el("p","qbLoading",busy?"クエストを確認中…":"クエストを取得できませんでした。"));const refresh=button("qbRefresh","再試行",()=>load("view"));refresh.disabled=busy;body.append(refresh)}
   status.textContent=message;status.hidden=!message;body.scrollTop=offset;
  }
  async function load(action,fields={}){if(busy)return;busy=true;message="";render();try{if(action==="view")await g.QuestActivity?.flush();const x=await request(action,fields);data=x;if(action==="claim")message=x.received?"サイコロ "+x.received+" 個を手に入れた！":"報酬は受け取り済みです。";}catch(e){message=e.message||"通信エラー";}finally{busy=false;render()}}
  void load("view");
 }
 g.PlazaQuests={create,open};
})(globalThis);
