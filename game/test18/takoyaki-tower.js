'use strict';
(async()=>{
 const fromPlaza=new URLSearchParams(location.search).get('from')==='plaza';
 if(!globalThis.TowerUnlock?.isUnlocked()) {document.getElementById('towerMain').hidden=true;document.getElementById('towerLockedPage').hidden=false;return}
 if(fromPlaza){const back=document.getElementById('towerBack');back.textContent='← 広場へ';back.href='./social-preview.html?v=493'}
 const MAX_FLOOR=TOWER_MAX,PAGE_SIZE=24,demo=TowerOnline;
 const fmt=n=>n.toLocaleString('ja-JP'),mult=f=>(1+demo.floor(f).losses/10).toFixed(1)+'倍';
 const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
 const $tower=id=>document.getElementById(id);
 let current=demo.position,detailFloor=demo.position,pending=null,travelFloor=null,refreshing=false,landingFloor=null,userScrolling=false,scrollTimer=0,renderLo=1,renderHi=24;
 const colorFor=towerColor, floorRank=towerRank;
 readProgress();collectTrainers();const traveler=selectedTrainer();let travelerArt=traveler.art;const preloadTraveler=src=>{if(src){travelerArt=src;const img=new Image();img.src=src}};if(travelerArt)preloadTraveler(travelerArt);else if(traveler.id?.startsWith('SCR-'))secretArtLater();
 function secretArtLater(){queueMicrotask(()=>secretArt(traveler).then(preloadTraveler))}
 function masterFor(f){if(towerJackpot(f))return null;const r=demo.floor(f);return ['mine','other'].includes(r.owner)?TRAINERS.find(t=>t.id===r.trainer)||null:null}
 function masterLabels(f,r,t){const playerOwned=r.owner==='mine'||r.owner==='other';return playerOwned?{name:r.username||t?.name||'タコ民',rank:r.owner==='mine'?'👑 自分':'👑 '+(t?.name||'タコ民')}:{name:'マスター不在',rank:'CPU戦 '+floorRank(f)}}
 let secretPromise=null;
 function secretArt(t){
  if(typeof SCR_POSES!=='undefined')return Promise.resolve(SCR_POSES[t.id.slice(-3)]?.[0]||'');
  if(!secretPromise)secretPromise=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='./chronicle-secret-art.js?v=352';s.onload=resolve;s.onerror=reject;document.head.append(s)}).catch(()=>{secretPromise=null});
  return secretPromise.then(()=>typeof SCR_POSES!=='undefined'?SCR_POSES[t.id.slice(-3)]?.[0]||'':'');
 }
 function avatar(t,visiting=false){
  const wrap=el('div','floor-avatar');wrap.style.setProperty('--trainer-art-scale',trainerArtScale(t?.id));
  function fallback(){wrap.classList.add('fallback');wrap.replaceChildren(el('span','','🐙'))}
  function show(src){if(!src){fallback();return}wrap.classList.remove('fallback');const img=el('img');img.alt='';img.decoding='async';img.loading=visiting?'eager':'lazy';img.onerror=fallback;img.src=src;wrap.replaceChildren(img)}
  if(visiting&&travelerArt)show(travelerArt);else if(t?.art)show(t.art);else if(t){fallback();if(t.id?.startsWith('SCR-'))secretArt(t).then(show)}
  return wrap
 }
 function rowFor(f){
  const jp=towerJackpot(f),c=colorFor(f),r=demo.floor(f),t=masterFor(f),owned=r.owner==='mine',amount=demo.fee(f,c.fee),{name,rank}=jp?{name:'JACKPOT',rank:''}:masterLabels(f,r,t);
  const row=el('button','floor-row');row.type='button';if(jp)row.classList.add('jackpot-row');row.dataset.floor=String(f);row.setAttribute('aria-current',String(f===current));row.dataset.player=String(f===(travelFloor??demo.position));row.dataset.stepping=String(f===travelFloor);row.dataset.landing=String(f===landingFloor);
  row.setAttribute('aria-label',jp?f+'階 ジャックポット 蓄積 '+fmt(demo.jackpot)+' OCTO':f+'階 '+c.name+'フロア 敗北時 '+fmt(amount)+' OCTO '+mult(f)+' '+name);
  row.style.setProperty('--level-color',c.color);row.style.setProperty('--level-light',c.light);
  const info=el('div','floor-info'),master=el('div','master-info'),fee=el('span','floor-fee',fmt(amount));
  fee.append(el('small','','OCTO'));const number=el('div','floor-number-line');number.append(el('strong','floor-num',f+'F'),el('span','floor-color',c.name));
  const cost=el('div','fee-meta');cost.append(el('span','fee-label','敗北時'),el('b',demo.floor(f).losses?'multiplier raised':'multiplier',mult(f)));
  if(jp){
   const total=el('strong','jackpot-total',fmt(demo.jackpot));total.append(el('small','',' OCTO'));
   info.append(number,el('span','jackpot-label','JACKPOT 蓄積'),total);
   master.append(el('span','floor-master','JACKPOT'),el('span','master-status jackpot-status','戦闘なし・40%獲得'));
  }else{info.append(number,cost,fee);
  master.append(el('span','floor-master',name),el('span',owned?'master-status mine-status':'master-status',rank));}
  if(f===(travelFloor??demo.position))master.append(el('span','player-marker','● 現在地'));
  const art=el('div','floor-asset');art.style.setProperty('--atlas-x',c.x);art.style.setProperty('--atlas-y',c.y);
  if(jp)art.classList.add('jackpot-asset');
  if(f===(travelFloor??demo.position)){const v=avatar(traveler,true);v.classList.add('traveler-avatar');art.append(v);if(owned)art.append(el('span','master-crown','👑'))}else if(!jp&&t){art.append(avatar(t));art.append(el('span','master-crown','👑'))}
  row.append(info,art,master);row.onclick=()=>{if(!pending)showDetail(f)};return row
 }
 const bounds=f=>{const lo=Math.max(1,Math.min(MAX_FLOOR-PAGE_SIZE+1,f-11));return [lo,Math.min(MAX_FLOOR,lo+PAGE_SIZE-1)]};
 function hud(){ $tower('ownedCount').textContent=String(demo.ownedFloors.length);$tower('ownedButton').disabled=!demo.ready||!!pending;$tower('playerFloor').textContent=(travelFloor??demo.position)+'F';$tower('diceCount').textContent=String(demo.remaining);$tower('rollDice').disabled=!demo.ready||refreshing||!!pending||demo.remaining===0||demo.position===MAX_FLOOR||!!demo.pending||!!demo.debt;$tower('towerDebt').hidden=!demo.debt;$tower('towerDebtPay').disabled=!!pending||refreshing;$tower('towerDebtAmount').textContent=demo.debt?fmt(demo.debt.amount)+' OCTO':'';$tower('towerChallenge').hidden=!demo.pending||!!demo.debt;$tower('towerChallenge').textContent=demo.pending?demo.pending.floor+'F 対戦へ':'' }
 function setCurrent(f,{scroll=true}={}){
  if(!Number.isInteger(f)||f<1||f>MAX_FLOOR)return;
  userScrolling=false;clearTimeout(scrollTimer);
  const previous=current;current=f;const [lo,hi]=bounds(f),nodes=[];renderLo=lo;renderHi=hi;for(let i=hi;i>=lo;i--)nodes.push(rowFor(i));
  if(lo===1){const base=el('div','tower-foundation'),stone=el('div','tower-start-plinth');base.setAttribute('aria-label','タワーのスタート地点');stone.append(el('span','tower-start-cap'),el('strong','tower-start-plate','START'),el('span','tower-start-step'));base.append(stone);nodes.push(base)}
  $tower('tower').replaceChildren(...nodes);$tower('range').textContent=lo+'～'+hi+'F';$tower('viewFloor').textContent=f+'F';$tower('jumpFloor').value=String(f);
  const zone=towerSky(f);$tower('towerViewport').dataset.sky=String(zone);$tower('zoneName').textContent=TOWER_SKIES[zone][1];
  $tower('up').disabled=f===MAX_FLOOR;$tower('down').disabled=f===1;hud();
  const view=$tower('towerViewport'),tower=$tower('tower');
  const row=tower.querySelector('[data-floor="'+f+'"]');
  if(row){
   // Centerable ends: 999F has sky above, 1F has a solid foundation and ground below.
   const edge=Math.max(10,(view.clientHeight-row.offsetHeight)/2);
   tower.style.paddingTop=(hi===MAX_FLOOR?edge:0)+'px';tower.style.paddingBottom='0px';const base=tower.querySelector('.tower-foundation');if(base)base.style.height=edge+'px';
   const yFor=r=>Math.max(0,r.getBoundingClientRect().top-view.getBoundingClientRect().top-view.clientTop+view.scrollTop-view.clientHeight/2+r.offsetHeight/2);
   if(scroll){const prev=tower.querySelector('[data-floor="'+previous+'"]');if(pending&&prev&&previous!==f){view.scrollTop=yFor(prev);view.scrollTo({top:yFor(row),behavior:reduced?'instant':'smooth'})}else view.scrollTop=yFor(row);}
  }
 }
 function updateDetail(){
  const f=detailFloor,c=colorFor(f),t=masterFor(f),r=demo.floor(f);
  $tower('detailFeeLabel').textContent=towerJackpot(f)?'現在の蓄積額':'次の敗北時の支払額';
  if(towerJackpot(f)){
   const won=demo.last?.floor===f&&demo.last.outcome==='jackpot'&&f===demo.position;
   $tower('floorTitle').textContent=f+'F ／ JACKPOT';$tower('detailName').textContent='ジャックポット';$tower('detailRank').textContent='戦闘なし';
   $tower('detailAmount').textContent=fmt(demo.jackpot)+' OCTO';$tower('detailMultiplier').textContent='';$tower('challengeFloor').hidden=true;
   $tower('detailHint').textContent=won?'獲得完了！ 残りは次のジャックポットへ。':'この階に止まると、蓄積額の40%を獲得できます。';
   $tower('detailResult').textContent=won?'獲得 '+fmt(demo.last.amount)+' OCTO':'現在の獲得予定 '+fmt(Math.floor(demo.jackpot*0.4))+' OCTO';return;
  }
  $tower('floorTitle').textContent=f+'F ／ '+c.name+'フロア';const {name,rank}=masterLabels(f,r,t);$tower('detailName').textContent=name;$tower('detailRank').textContent=rank;
  $tower('detailAmount').textContent=fmt(demo.fee(f,c.fee))+' OCTO';$tower('detailMultiplier').textContent=mult(f);$tower('challengeFloor').hidden=!!demo.debt||f!==demo.position||r.owner==='mine'||!!demo.last&&demo.last.floor===f&&!demo.pending&&f!==999;$tower('detailHint').textContent='勝利報酬 '+fmt(c.fee)+' OCTO。 '+(f!==demo.position?'閲覧中のフロアです。サイコロで止まった階に挑戦できます。':r.owner==='mine'?'自分のフロアです。':demo.last?.floor===f&&!demo.pending&&f!==999?'この階の対戦は終了しました。次のサイコロへ。':r.owner==='other'?'フロアマスターとのカードバトルに挑戦できます。':'マスター不在のため、この階の強さに応じたCPU守護者と対戦します。勝利するとマスターになれます。')
 }
 function showDetail(f){detailFloor=f;current=f;$tower('viewFloor').textContent=f+'F';$tower('jumpFloor').value=String(f);for(const row of $tower('tower').querySelectorAll('.floor-row'))row.setAttribute('aria-current',String(Number(row.dataset.floor)===f));const zone=towerSky(f);$tower('towerViewport').dataset.sky=String(zone);$tower('zoneName').textContent=TOWER_SKIES[zone][1];$tower('detailResult').textContent='';updateDetail();$tower('floorDialog').showModal();loadFloorHistory(f)}
 
 let historyRequest=0;
 async function loadFloorHistory(f){
  const request=++historyRequest,root=$tower('floorHistory'),panel=$tower('floorHistoryPanel');panel.hidden=towerJackpot(f);if(panel.hidden)return;
  root.replaceChildren(el('p','history-empty','戦績を読み込み中…'));
  try{const x=await demo.history(f);if(request!==historyRequest||!$tower('floorDialog').open||detailFloor!==f)return;if(x.season!==demo.season)throw Error('月が変わりました。更新してください');
   if(!x.records.length){root.replaceChildren(el('p','history-empty','まだ戦績がありません（v4.93以降の対戦を記録）'));return}
   root.replaceChildren(...x.records.map(r=>{const item=el('li','history-entry'),top=el('div','history-top'),labels={win:'挑戦者勝利',loss:'防衛成功',draw:'引き分け',stale:'無効'};
    top.append(el('b','history-outcome '+(r.outcome||''),labels[r.outcome]||'終了'),el('time','',new Date(r.date).toLocaleString('ja-JP',{timeZone:'Asia/Tokyo',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})));
    const names=el('div','history-names');names.append(el('span','',r.challenger),el('small','',' VS '),el('span','',r.defender));item.append(top,names);return item}));
  }catch(e){if(request!==historyRequest||!$tower('floorDialog').open||detailFloor!==f)return;const retry=el('button','history-retry','再読み込み');retry.type='button';retry.onclick=()=>loadFloorHistory(f);root.replaceChildren(el('p','history-empty',e.message),retry)}
 }
 function renderOwned(){
  const root=$tower('ownedFloors'),floors=demo.ownedFloors;$tower('ownedSummary').textContent=demo.season+' ／ 保有 '+floors.length+'階';
  if(!floors.length){root.replaceChildren(el('p','history-empty','まだ保有している階はありません。勝利してフロアマスターになろう！'));return}
  root.replaceChildren(...floors.map(f=>{const color=colorFor(f),t=masterFor(f),b=el('button','owned-floor');b.type='button';b.style.setProperty('--owned-color',color.color);const info=el('div','owned-info');info.append(el('strong','',f+'F ／ '+color.name),el('small','',t?.name||'タコ民'));b.append(info,el('span','owned-fee',fmt(demo.fee(f,color.fee))+' OCTO'),el('span','owned-more','戦績 ›'));b.onclick=()=>{$tower('ownedDialog').close();setCurrent(f);showDetail(f)};return b}));
 }
 $tower('ownedButton').onclick=()=>{if(!pending){renderOwned();$tower('ownedDialog').showModal()}};
 $tower('closeOwned').onclick=()=>$tower('ownedDialog').close();
 $tower('floorDialog').addEventListener('close',()=>{historyRequest++});
 $tower('jumpForm').onsubmit=e=>{e.preventDefault();const raw=$tower('jumpFloor').valueAsNumber;if(!pending&&Number.isInteger(raw)&&raw>=1&&raw<=MAX_FLOOR){$tower('searchDialog').close();setCurrent(raw)}};
 $tower('up').onclick=()=>{if(!pending)setCurrent(Math.min(MAX_FLOOR,current+6))};
 $tower('down').onclick=()=>{if(!pending)setCurrent(Math.max(1,current-6))};
 $tower('closeFloor').onclick=()=>$tower('floorDialog').close();
 $tower('centerFloor').onclick=()=>{if(!pending)setCurrent(demo.position)};
 window.addEventListener('resize',()=>{if(!pending)setCurrent(current)});
 const viewport=$tower('towerViewport');
 function nearestFloor(){const midpoint=viewport.getBoundingClientRect().top+viewport.clientHeight/2;let best=current,dist=Infinity;for(const row of $tower('tower').querySelectorAll('.floor-row')){const b=row.getBoundingClientRect(),d=Math.abs(b.top+b.height/2-midpoint);if(d<dist){dist=d;best=Number(row.dataset.floor)}}return best}
 function userStart(){if(!pending){userScrolling=true;clearTimeout(scrollTimer);scrollTimer=setTimeout(finishScroll,900)}}
 function finishScroll(){if(!userScrolling||pending)return;userScrolling=false;const f=nearestFloor();const lo=renderLo,hi=renderHi;if((hi<MAX_FLOOR&&f>=hi-3)||(lo>1&&f<=lo+3)){setCurrent(f);return}current=f;$tower('viewFloor').textContent=f+'F';$tower('jumpFloor').value=String(f);const zone=towerSky(f);viewport.dataset.sky=String(zone);$tower('zoneName').textContent=TOWER_SKIES[zone][1];$tower('up').disabled=f===MAX_FLOOR;$tower('down').disabled=f===1;for(const row of $tower('tower').querySelectorAll('.floor-row'))row.setAttribute('aria-current',String(Number(row.dataset.floor)===f))}
 for(const ev of ['pointerdown','touchstart','wheel','keydown'])viewport.addEventListener(ev,userStart,{passive:true});
 viewport.addEventListener('scroll',()=>{if(userScrolling){clearTimeout(scrollTimer);scrollTimer=setTimeout(finishScroll,140)}},{passive:true});
 for(const [button,dialog,close] of [['settingsButton','settingsDialog','closeSettings'],['searchButton','searchDialog','closeSearch'],['rankingButton','rankingDialog','closeRanking']]){$tower(button).onclick=()=>{if(!pending)$tower(dialog).showModal()};$tower(close).onclick=()=>$tower(dialog).close()}
 const audioBtn=document.querySelector('.top .chronicleBgmButton');if(audioBtn)$tower('towerSoundSlot').append(audioBtn);
 try{if(parent!==window&&parent.document.getElementById('plaza407')){$tower('exitTowerHost').hidden=false;$tower('exitTowerHost').onclick=()=>parent.document.getElementById('plaza407').close()}}catch{}

 async function enterBattle(){if(pending||refreshing||!demo.ready||demo.debt||towerJackpot(demo.position))return;pending={};hud();
  try{const c=demo.pending||await demo.startChallenge();if(!c||!demo.save())throw Error('対戦データを保存できません。');
   if($tower('floorDialog').open)$tower('floorDialog').close();
   setCurrent(demo.position);await window.TowerScene.cutin('BATTLE','battle');
   location.href='./creator-battle-test.html?v=493&tower='+encodeURIComponent(c.id)+(fromPlaza?'&from=plaza':'');
  }catch(e){pending=null;hud();showError(e);$tower('detailResult').textContent=e.message;}
 }
 $tower('challengeFloor').onclick=enterBattle;$tower('towerChallenge').onclick=enterBattle;
 $tower('help').onclick=()=>{$tower('settingsDialog').close();$tower('helpDialog').showModal()};
 $tower('closeHelp').onclick=$tower('helpDone').onclick=()=>$tower('helpDialog').close();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 window.TowerDiceFX.paint($tower('dieCube'),'normal');
 window.TowerDiceFX.face($tower('diceIcon'),'normal',5);
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,reduced?Math.min(ms,70):ms));
 async function animateRetreat(r){
  if(!r?.retreat||!r.id||pending)return;
  const key='takomin_tower_retreat_seen';try{if(sessionStorage.getItem(key)===r.id)return}catch{}
  const move=r.retreat;pending={};hud();const view=$tower('towerViewport'),counter=$tower('moveCounter');travelFloor=move.from;setCurrent(move.from);
  try{
   await window.TowerRetreat?.reveal(move);
   if(!move.angel&&move.from!==move.to){view.dataset.retreat='1';counter.hidden=false;for(let f=move.from-1;f>=move.to;f--){await wait(320);travelFloor=f;counter.textContent='▼ '+(move.from-f)+' / '+(move.from-move.to)+'　'+f+'F';setCurrent(f)}}
   try{sessionStorage.setItem(key,r.id)}catch{}
  }finally{delete view.dataset.retreat;travelFloor=null;pending=null;counter.hidden=true;setCurrent(demo.position);hud()}
 }
 async function announceResult(){const r=demo.last;if(!r)return;const n=$tower('towerNotice');n.hidden=false;const retreat=r.retreat?' ／ '+(r.retreat.angel?'天使！下降なし':r.retreat.die+'×'+r.retreat.multiplier+' → '+r.retreat.to+'F'):'';
 n.textContent=r.outcome==='jackpot'?'🌈 JACKPOT！ '+fmt(r.amount)+' OCTO 獲得':r.outcome==='win'?r.floor+'F 制覇！ +'+fmt(r.amount)+' OCTO ／ フロアマスター！':r.outcome==='loss'?(r.debt?'残高不足：未払い '+fmt(r.debt)+' OCTO':'敗北：−'+fmt(r.paid)+' OCTO ／ 次回 '+r.multiplier.toFixed(1)+'倍'+retreat):r.outcome==='paid'?'支払い完了：−'+fmt(r.paid)+' OCTO'+retreat:r.outcome==='stale'?'対戦中にマスターが交代しました。結果は無効です。':'引き分け：倍率変更なし';
 if(r.delta){pending={};hud();try{await window.TowerWalletUI?.settled(r)}finally{pending=null;hud()}}
 await animateRetreat(r);
 }
 $tower('towerDebtPay').onclick=async()=>{if(pending||refreshing||!demo.debt)return;pending={};hud();try{await demo.call('pay');pending=null;setCurrent(demo.position);await announceResult();renderRanking()}catch(e){pending=null;hud();showError(e)}};
 async function rollAndClimb(){
  if(pending||refreshing||demo.pending||demo.debt||!demo.ready)return;pending={};hud();try{pending=await demo.roll()}catch(e){pending=null;hud();showError(e);await refresh();return}if(!pending)return;hud();$tower('towerNotice').hidden=true;
  const dialog=$tower('diceDialog'),cube=$tower('dieCube'),stage=$tower('diceStage');
  window.TowerDiceFX.orient(cube,pending.die);stage.classList.remove('rolling','landed');$tower('rollResult').textContent='ROLL!';dialog.showModal();
  if(!reduced){void stage.offsetWidth;stage.classList.add('rolling');window.TowerDiceFX.bounces(stage,'nori');await wait(2050)}
  stage.classList.remove('rolling');stage.classList.add('landed');window.TowerDiceFX.burst(stage,'sauce');$tower('rollResult').textContent=pending.die+'！';await wait(900);dialog.close();stage.classList.remove('landed');
  const total=pending.to-pending.from;const counter=$tower('moveCounter');counter.hidden=false;
  travelFloor=pending.from;counter.textContent='0 / '+total;setCurrent(travelFloor);
  for(let i=1;i<=total;i++){await wait(440);travelFloor=pending.from+i;counter.textContent=i+' / '+total+'　'+travelFloor+'F';setCurrent(travelFloor)}
  demo.land(pending);travelFloor=null;landingFloor=demo.position;counter.textContent='到着！ '+demo.position+'F';setCurrent(demo.position);
  await new Promise(resolve=>setTimeout(resolve,1650));
  pending=null;landingFloor=null;counter.hidden=true;setCurrent(demo.position);await announceResult();renderRanking();
  if(!demo.debt&&!towerJackpot(demo.position)&&demo.pending)await enterBattle();
 }
 $tower('rollDice').onclick=rollAndClimb;
 $tower('diceDialog').oncancel=e=>e.preventDefault();
 async function refresh(){if(pending||refreshing||userScrolling||document.hidden)return;refreshing=true;try{await demo.refresh();$tower('onlineStatus').textContent='オンライン '+demo.season;if(!userScrolling)setCurrent(current);if($tower('floorDialog').open){updateDetail();loadFloorHistory(detailFloor)}if($tower('ownedDialog').open)renderOwned();renderRanking()}catch(e){showError(e)}finally{refreshing=false;hud()}}
 function showError(e){$tower('onlineStatus').textContent=e.message;$tower('towerNotice').textContent=e.message;$tower('towerNotice').hidden=false;$tower('rollDice').disabled=true}
 function renderRanking(){const root=$tower('towerRanking');root.replaceChildren(...demo.ranking.map((x,i)=>{const all=x.wins+x.losses+x.draws;return el('li','', x.name+'　'+x.highest+'F　勝率 '+(all?Math.round(100*x.wins/all):0)+'%')}))}
 hud();try{await demo.refresh();current=demo.position;setCurrent(current);await announceResult();renderRanking();$tower('onlineStatus').textContent='オンライン '+demo.season;if(demo.pending)showDetail(demo.position)}catch(e){showError(e)}
 $tower('onlineRefresh').onclick=refresh;setInterval(refresh,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})();
