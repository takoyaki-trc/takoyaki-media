(()=>{
 const title=document.getElementById('plazaTitle407'),foot=document.getElementById('plazaFoot407');
 const panel=document.createElement('dialog');
 panel.id='plaza407';panel.setAttribute('aria-label','タコ民交流広場');
 panel.innerHTML='<section><div><button type="button"></button><strong>タコ民交流広場</strong><button type="button" class="avatar426">アバター変更</button><span role="status"></span></div></section>';
 document.body.append(panel);
 const area=panel.querySelector('section'),back=panel.querySelector('button'),note=panel.querySelector('span');
 const session=window.CreatorCardSession;
 let frame=null,ready=false,busy=false,again=false,lastToken='',player='',social=false,gift=false,visit=false;
 const sales=[[],[]],shown=new Set();
 function redraw(){
  const fresh=new Set();
  sales.forEach((ids,i)=>{
   if(!ids.length||!player)return;
   const key='chronicle-407-sales-'+player+'-'+i;
   let seen=[];
   try{seen=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(seen))seen=[]}catch{}
   const unseen=ids.filter(id=>!seen.includes(id));
   for(const id of unseen)fresh.add(i+':'+id);
   if(ready&&panel.open&&unseen.length)try{localStorage.setItem(key,JSON.stringify([...new Set([...ids,...seen])].slice(0,500)))}catch{}
  });
  if(ready&&panel.open)for(const id of fresh)shown.add(id);
  const n=ready&&panel.open?shown.size:fresh.size;
  const list=[n?'売れたカード '+n+'枚':'',gift?'手土産':'',visit?'訪問':'',social&&!gift&&!visit?'交流の新着':''].filter(Boolean);
  for(const b of [title,foot]){
   b.classList.toggle('hasNews407',list.length>0);
   b.setAttribute('aria-label',b.dataset.name+(list.length?'、'+list.join('、'):''));
  }
  if(panel.open&&ready)note.textContent=list.join('・');
 }
 async function refresh(){
  if(document.hidden||!session)return;
  if(busy){again=true;return}
  const token=session.get();
  if(token!==lastToken){lastToken=token;player='';social=gift=visit=false;sales[0]=[];sales[1]=[];shown.clear();redraw()}
  if(!token)return;
  busy=true;
  const get=path=>session.request('/pilot/'+path,token);
  try{
   const [inbox,me,history,official]=await Promise.allSettled([get('social-interactions'),player?null:get('me'),get('history'),get('official-market')]);
   if(token!==session.get()){again=true;return}
   player=me.value?.player?.player_id||player;
   const d=inbox.value;
   if(Array.isArray(d?.inbox)){
    const unread=d.inbox.filter(e=>!e.read_at);
    gift=unread.some(e=>e.kind==='gift')||Number(d.stats?.pending_gifts)>0;
    visit=unread.some(e=>e.kind==='visit');social=Number(d.stats?.unread)>0;
   }
   if(player)[history,official].forEach(({value},i)=>{
    if(Array.isArray(value?.transactions))sales[i]=value.transactions.filter(t=>t.seller_id===player||(!t.seller_id&&t.buyer_id&&t.buyer_id!==player)).map(t=>String(t.transaction_id||t.listing_id||[t.created_at,t.buyer_id,t.card_id||t.official_id,t.price].join('/')));
   });
   redraw()
  }finally{busy=false;if(again){again=false;refresh()}}
 }
 const avatarButton=area.querySelector('.avatar426');
 let headerObserver;
 function resetHeader(){
  headerObserver?.disconnect();
  headerObserver=null;
  panel.classList.remove('atPlaza426');
  avatarButton.onclick=null;
  panel.classList.remove('market427','tower483');
  area.querySelector('strong').textContent='タコ民交流広場';
  avatarButton.textContent='アバター変更';
  avatarButton.removeAttribute('aria-label');
 }
 function bindHeader(main){
  const header=main.querySelector('header'),avatar=main.querySelector('#socialAvatarButton');
  if(!header||!avatar)return;
  const sync=()=>{
   const active=main.classList.contains('plazaMode');
   panel.classList.toggle('atPlaza426',active);
   header.style.display=active?'none':'';
  };
  avatarButton.textContent='⚙️ 設定';
  avatarButton.setAttribute('aria-label','広場の設定');
  avatarButton.onclick=()=>settings430({
   avatar446:()=>avatar.click(),
   saved446:()=>{
    if(main.isConnected&&panel.open){
     main.dispatchEvent(new Event('profileSaved446'));
     avatarButton.focus();
    }
   }
  });
  headerObserver=new MutationObserver(sync);
  headerObserver.observe(main,{attributes:true,attributeFilter:['class']});
  sync();
 }
 function bindMarket(doc){
  if(!doc?.getElementById('fairGround'))return;
  const link=doc.querySelector('main>header a'),avatar=doc.getElementById('socialAvatarButton'),wallet=doc.querySelector('main>.wallet');
  if(!link||!avatar||!wallet)return;
  const go=link.cloneNode(true);
  go.id='plazaLink427';
  wallet.prepend(go);
  const style=doc.createElement('style');
  style.textContent=`
   #plazaLink427{display:none}
   body:not(.inShop) main>header,body:not(.inShop) #marketWalletLabel{display:none!important}
   body:not(.inShop) main>.wallet{gap:5px;padding-inline:6px}
   body:not(.inShop) #plazaLink427{display:grid;place-items:center;flex:none;min-height:34px;padding:0 7px;color:#fff1c6;background:#69402d;border:1px solid #e6b869;border-radius:8px;font:bold 12px system-ui;text-decoration:none}
   @media(max-width:360px){body:not(.inShop) #wallet{font-size:14px}body:not(.inShop) #plazaLink427{padding-inline:4px}}
  `;
  doc.head.append(style);
  const sync=()=>{
   const fair=!doc.body.classList.contains('inShop');
   panel.classList.toggle('market427',fair);
   panel.classList.toggle('atPlaza426',fair);
  };
  area.querySelector('strong').textContent='青空フリマ';
  avatarButton.textContent='⚙️';
  avatarButton.setAttribute('aria-label','アバター変更');
  avatarButton.onclick=()=>avatar.click();
  headerObserver=new MutationObserver(sync);
  headerObserver.observe(doc.body,{attributes:true,attributeFilter:['class']});
  sync();
 }
 function enter(fromTitle){
  if(panel.open||frame)return;
  back.textContent=fromTitle?'◀ タイトルに戻る':'◀ 育成ルームへ';
  note.textContent='';
  ready=false;shown.clear();
  const child=document.createElement('iframe');frame=child;
  child.title='交流広場・青空フリマ';child.allow='clipboard-write';
  child.onload=()=>{
   if(frame!==child)return;
   resetHeader();
   try{const main=child.contentDocument?.getElementById('socialMain');if(main){bindHeader(main);ready=true;window.BeginnerGuide?.visit('plaza',child.contentDocument);redraw();refresh()}else if(child.contentDocument?.getElementById('towerMain')||child.contentDocument?.body?.classList.contains('tower-battle')||(child.contentDocument?.getElementById('towerBattleNotice')&&new URL(child.contentWindow.location.href).searchParams.has('tower'))){panel.classList.add('tower483')}else {bindMarket(child.contentDocument);if(child.contentDocument?.getElementById('fairGround'))window.BeginnerGuide?.visit('market',child.contentDocument)}}catch{}
  };
  child.src='./social-preview.html?v=503';
  area.append(child);panel.showModal();back.focus();
 }
 title.onclick=()=>enter(true);foot.onclick=()=>enter(false);
 let questTraining=false;
 function resumeTraining(){const resume=document.getElementById('chronicleContinue');if(window.__chronicleTitleActive&&resume&&!resume.disabled)resume.click()}
 window.PlazaQuestOpenTraining=()=>{if(!panel.open)return;questTraining=true;panel.close()};
 if(location.hash==='#quest-training') {history.replaceState(null,'',location.pathname+location.search);window.addEventListener('load',resumeTraining,{once:true})}
 back.onclick=()=>panel.close();
 panel.onclose=()=>{
  resetHeader();ready=false;frame?.remove();frame=null;redraw();
  if(window.__chronicleTitleActive)chronicleWalletRefresh();else render();
  refresh();if(questTraining){questTraining=false;resumeTraining()}
 };
 window.addEventListener('pageshow',refresh);
 document.addEventListener('visibilitychange',refresh);
 window.addEventListener('storage',e=>{if(e.key?.startsWith('chronicle-407-sales-')&&!panel.open)redraw()});
 setInterval(()=>{if(!panel.open)refresh()},120000);
})();