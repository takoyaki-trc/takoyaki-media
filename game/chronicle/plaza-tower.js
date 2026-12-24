/* Plaza landmark and entry requirements. */
(function(g){'use strict';
 const URL='./takoyaki-tower-test.html?v=501&from=plaza',MIN_CARDS=5,RECOMMENDED=15000;
 const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
 const button=(cls,txt,fn)=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b};
 const balance=()=>{try{return g.CommonOcto?.current()??null}catch{return null}};
 const money=n=>Number(n).toLocaleString('ja-JP')+' OCTO';
 function condition(icon,title,desc,status,kind){
  const row=el('div','towerEntryRow '+kind),symbol=el('span','towerEntryIcon',icon),info=el('div','towerEntryInfo');
  info.append(el('strong','',title),el('small','',desc));row.append(symbol,info,el('span','towerEntryStatus',status));return row;
 }
 function openEntry(){
  const old=document.getElementById('plazaTowerEntry494');if(old?.open)return;if(old)old.remove();
  const d=el('dialog','towerEntryDialog');d.id='plazaTowerEntry494';d.setAttribute('aria-labelledby','towerEntryTitle494');
  const head=el('header','towerEntryHead'),img=el('img','');img.src='./plaza-tower-v484.webp';img.alt='';
  const heading=el('div','');const h=el('h2','','すごろくタワー');h.id='towerEntryTitle494';heading.append(h,el('p','','挑戦前に参加条件を確認'));head.append(img,heading);
  const body=el('div','towerEntryBody'),message=el('p','towerEntryMessage'),rows=el('div','towerEntryRows'),note=el('p','towerEntryNote','バトルに敗れるとOCTOを支払うため、最低でも15,000 OCTO程度を用意してから挑戦するのがおすすめです。'),actions=el('div','towerEntryActions');
  message.setAttribute('role','status');body.append(message,rows,note,actions);d.append(head,body);
  d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();
  const back=()=>d.close();
  function render(trained,count,state,error){
   if(!d.open)return;
   const octo=balance(),enough=count!==null&&count>=MIN_CARDS,low=octo!==null&&octo<RECOMMENDED;
   message.textContent=state==='checking'?'カードの所持情報を確認しています…':state==='error'?'オンラインの所持情報を確認できませんでした。':!trained||!enough?'まだタワーに挑戦できません。':low?'OCTOが少なめです。準備してからの挑戦をおすすめします。':'挑戦の準備ができました。';
   rows.replaceChildren(
    condition('🐙','育成を1回終了','育成終了記録のあるタコ民が必要',trained?'達成':'未達成',trained?'ok':'missing'),
    condition('🃏','クリエイターズカード 5枚以上','オンライン登録済みのバトル対応カード',count===null?(state==='checking'?'確認中':'必要 5枚'):count+' / 5枚',count===null?'unknown':enough?'ok':'missing'),
    condition('🪙','推奨所持額 15,000 OCTO','入場条件ではありません',octo===null?'確認できません':money(octo),octo===null?'unknown':low?'caution':'ok'));
   if(error)message.textContent+=' '+error;
   actions.replaceChildren(button('towerEntryBack','← 広場へ戻る',back));
   if(state==='error')actions.append(button('towerEntryRetry','再確認',check));
   if(state==='ready'&&trained&&enough)actions.append(button('towerEntryGo','タワーへ進む ▶',()=>{if(d.open)location.href=URL}));
  }
  async function check(){
   const trained=g.TowerUnlock.isUnlocked();if(!trained){render(false,null,'ready');return}
   render(true,null,'checking');
   try{
    if(typeof TowerOnline==='undefined')throw Error('接続機能を読み込めません。');
    const cards=await TowerOnline.cards();if(!d.open||!d.isConnected)return;
    const count=new Set(cards.map(c=>c.id).filter(Boolean)).size,octo=balance();
    if(count>=MIN_CARDS&&octo!==null&&octo>=RECOMMENDED){location.href=URL;return}
    render(true,count,'ready');
   }catch(e){if(d.open)render(true,null,'error',e.message)}
  }
  check();
 }
 function create(){
  const open=g.TowerUnlock.isUnlocked(),b=el('button','plazaTower'+(open?'':' towerLocked'));b.type='button';
  b.setAttribute('aria-label','たこ焼きすごろくタワーの参加条件を確認');
  const stack=el('span','plazaTowerStack');stack.setAttribute('aria-hidden','true');
  const sprite=el('img','plazaTowerSprite');sprite.src='./plaza-tower-v484.webp';sprite.alt='';sprite.draggable=false;stack.append(sprite);
  const sign=el('span','plazaTowerSign');for(const t of ['たこ焼き','すごろくタワー'])sign.append(el('strong','',t));b.append(stack,sign);
  if(!open){const lock=el('span','plazaTowerLock');lock.append(el('span','','🔒'),el('small','','タップで参加条件を確認'));b.append(lock)}
  b.onclick=ev=>{ev.stopPropagation();openEntry()};return b;
 }
 g.PlazaTower={create,openEntry};
})(globalThis);
