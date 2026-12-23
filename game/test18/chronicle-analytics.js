/* Chronicle GA4: fixed screen names, no player/card names or game data. */
(()=>{
'use strict';
const script=document.currentScript;
const kind=script?.dataset.screen||'';
if(!kind||window.ChronicleAnalytics)return;
const labels={
 title:'タイトル',opening:'オープニング',training:'育成ルーム',gacha:'ガチャ',training_action:'トレーニング',food:'ごはん・休養',
 creator_workshop:'クリエイターズカード制作',creator_result:'クリエイターズカード完成',pack:'トレカ購入・開封',jet:'たこ焼きJET',ending:'エンディング',
 jet_book:'JET図鑑',room_book:'お部屋図鑑',card_book:'トレカ図鑑',ranking:'月間ランキング',settings:'設定',event:'育成イベント',help:'遊び方',
 plaza:'交流広場',home:'マイホーム',visit:'お宅訪問',social_history:'交流の記録',room_directory:'みんなの家',quests:'クエスト掲示板',statues:'黄金像・奉納',
 market:'青空フリマ',market_shop:'お店',market_own:'自分のお店',market_search:'カード検索',market_sell:'出品',market_history:'売買履歴',market_skin:'店舗模様替え',
 collection_official:'所持カード・第2弾',collection_creator:'所持カード・クリエイターズ',
 tower:'すごろくタワー',tower_locked:'すごろくタワー・解放条件',tower_ranking:'タワーランキング',tower_owned:'保有階一覧',tower_floor:'フロア詳細',
 battle_prepare:'バトル準備',battle_trainer:'出場タコ民選択',battle_deck:'デッキ編成',battle_match:'対戦相手',battle:'カードバトル',battle_result:'バトル結果'
};
const id='G-D3RHSWHL9J';
const base='https://takoyaki-card.com/game/chronicle/';
const urlFor=key=>key==='title'?base:base+'view/'+key.replaceAll('_','-')+'/';
let parentTracker=null;
try{if(window.parent!==window)parentTracker=window.parent.ChronicleAnalytics||null;}catch{}
/* The main document tracks its own embedded opening/jet. */
if(kind==='opening'&&parentTracker)return;
let last='',previous='';
function safeReferrer(){
 try{const u=new URL(document.referrer);return /^https?:$/.test(u.protocol)?u.origin+(u.origin===location.origin&&u.pathname==='/town/'?'/town/':'/') : '';}catch{return '';}
}
function track(key){
 if(!Object.prototype.hasOwnProperty.call(labels,key)||document.hidden)return;
 if(parentTracker){parentTracker.track(key);return;}
 if(last===key)return;
 last=key;
 const page_location=urlFor(key),page_title='タコ民クロニクル｜'+labels[key],page_referrer=previous||safeReferrer();
 previous=page_location;
 try{
  window.gtag('set',{page_location,page_title,page_referrer});
  window.gtag('event','page_view',{send_to:id,page_location,page_title,page_referrer});
 }catch{}
}
window.ChronicleAnalytics={track};
if(!parentTracker){
 window.dataLayer=window.dataLayer||[];
 window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
 window.gtag('js',new Date());
 window.gtag('config',id,{send_page_view:false,page_location:base,page_title:'タコ民クロニクル',page_referrer:safeReferrer(),allow_google_signals:false,allow_ad_personalization_signals:false});
 const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(tag);
}
const get=id=>document.getElementById(id);
const visible=id=>{const e=get(id);return !!e&&!e.hidden&&!e.classList.contains('hidden')&&(e.tagName!=='DIALOG'||e.open)&&e.getClientRects().length>0&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden';};
const open=id=>!!get(id)?.open;
function screen(){
 if(kind==='opening')return 'opening';
 if(kind==='main'){
  if(open('plaza407'))return ''; // iframe reports its own page to this tracker
  if(visible('chronicleOpening'))return 'opening';
  if(visible('jetEndingOverlay'))return 'ending';
  if(visible('jetRankingOverlay'))return 'ranking';
  if(get('dxGameHost')?.classList.contains('on'))return 'jet';
  if(visible('workshop404'))return 'creator_workshop';
  if(visible('overlay')){
   const h=get('panel')?.querySelector('h2')?.textContent||'';
   if(/クリエイターズカード完成/.test(h))return 'creator_result';
   if(/トレカ制作|カード名を決め|カード内容ルーレット|クリエイターズカード制作|お絵描き/.test(h))return 'creator_workshop';
   if(/JET図鑑/.test(h))return 'jet_book';
   if(/お部屋図鑑/.test(h))return 'room_book';
   if(/トレカ図鑑|所持カード/.test(h))return 'card_book';
   if(/ランキング/.test(h))return 'ranking';
   if(/ガチャ|タコ民を迎|お部屋を選|部屋を借/.test(h))return 'gacha';
   if(/トレーニング/.test(h))return 'training_action';
   if(/食事|ごはん|お弁当|休養/.test(h))return 'food';
   if(/パック開封|第2弾トレカ購入|枚目/.test(h))return 'pack';
   if(/設定/.test(h))return 'settings';
   if(/遊び方/.test(h))return 'help';
   // Ignore short confirm/result overlays unless no title is showing.
   if(!visible('chronicleTitle'))return 'event';
  }
  return visible('chronicleTitle')?'title':'training';
 }
 if(kind==='social'){
  if(open('questBoard489'))return 'quests';
  if(open('statueDialog'))return 'statues';
  if(open('socialRoomDirectory'))return 'room_directory';
  const h=get('title')?.textContent||'';
  if(h==='マイホーム')return 'home';
  if(h==='交流の記録')return 'social_history';
  if(h.endsWith('の家'))return 'visit';
  return 'plaza';
 }
 if(kind==='market'){
  if(open('skinShop'))return 'market_skin';
  if(!document.body.classList.contains('inShop'))return 'market';
  const h=get('shopOwner')?.textContent||'';
  if(h==='売買履歴')return 'market_history';
  if(h==='出品する')return 'market_sell';
  if(h==='みんなのカード')return 'market_search';
  return visible('ownerTools')?'market_own':'market_shop';
 }
 if(kind==='collection')return visible('creatorCollection')?'collection_creator':'collection_official';
 if(kind==='tower'){
  if(visible('towerLockedPage')&&!visible('towerMain'))return 'tower_locked';
  if(open('ownedDialog'))return 'tower_owned';
  if(open('rankingDialog'))return 'tower_ranking';
  if(open('floorDialog'))return 'tower_floor';
  return 'tower';
 }
 if(kind==='battle'){
  if(visible('battle'))return visible('final')?'battle_result':'battle';
  if(visible('matchup'))return 'battle_match';
  if(visible('setup'))return 'battle_deck';
  if(visible('trainer'))return 'battle_trainer';
  return 'battle_prepare';
 }
 return '';
}
let timer=0;
function schedule(){
 if(timer)return;
 timer=setTimeout(()=>{timer=0;try{track(screen())}catch{}},80);
}
// Watch only changes that can switch a screen, not every animation frame.
const watched=new Set(['chronicleTitle','chronicleOpening','plaza407','dxGameHost','jetEndingOverlay','jetRankingOverlay','workshop404','overlay','panel','title','questBoard489','statueDialog','socialRoomDirectory','skinShop','shopOwner','ownerTools','creatorCollection','officialCollection','towerLockedPage','towerMain','ownedDialog','rankingDialog','floorDialog','battle','final','matchup','setup','trainer','lobby']);
const dynamic='#jetEndingOverlay,#jetRankingOverlay,#workshop404,#questBoard489,#statueDialog,#socialRoomDirectory';
function boot(){
 const watch=new MutationObserver(records=>{
  for(const r of records){
   const el=r.target.nodeType===1?r.target:r.target.parentElement;
   if(el===document.body||watched.has(el?.id)||el?.closest('#panel>h2,#shopOwner,#title')){schedule();return;}
   if(r.type==='childList'&&[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&(watched.has(n.id)||n.querySelector?.(dynamic)))){schedule();return;}
  }
 });
 watch.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','open','class','style']});
 document.addEventListener('visibilitychange',schedule);
 window.addEventListener('pageshow',schedule);
 window.addEventListener('hashchange',schedule);
 schedule();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();