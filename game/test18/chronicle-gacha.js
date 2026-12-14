function takominGachaStage(){
 const sparks=Array.from({length:24},(_,i)=>'<i style="--dx:'+Math.round(Math.cos(i*Math.PI/12)*(i%2?145:92))+'px;--dy:'+Math.round(Math.sin(i*Math.PI/12)*(i%2?137:86))+'px;--delay:'+((i%12)*.09)+'s"></i>').join('');
 return '<div id="rouletteWindow" class="tgScene" data-rank="N" data-phase="idle"><div class="tgHeading">TAKOMIN GATE ／ 召喚の広場</div><div class="tgGate" aria-hidden="true"><img class="tgGateArt" src="./opening-summon-gate-v349.webp" alt=""><div class="tgAperture"><div class="tgPeekClip"><img class="tgPeek" alt=""></div><div class="tgDoor tgDoorL"></div><div class="tgDoor tgDoorR"></div><div class="tgSeam"></div></div></div><div class="tgParticles" aria-hidden="true">'+sparks+'</div><div class="tgBeam" aria-hidden="true"></div><img class="tgArrival" alt="" hidden><div id="tgStatus" class="tgStatus" aria-live="polite">ゲートの向こうから<br>どんなタコ民が来るかな？</div></div>';
}
function takominGachaChime(rank,phase){
 try{const a=trainingResultAudio;if(!a||a.state!=='running')return;const high=['LR','UR','SCR'].includes(rank);
 const notes=phase==='charge'?[330,392]:phase==='omen'?[440,587]:phase==='ascend'?[523,659,880]:phase==='open'?[392,523,659]:phase==='peek'?[659,784]:rank==='SCR'?[392,523,659,784,1047,1319]:high?[523,659,784,1047]:[523,659,784];
 notes.forEach((f,i)=>{const t=a.currentTime+i*.095,o=a.createOscillator(),g=a.createGain();o.type=phase==='charge'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.043,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.23)});
 }catch(e){}
}
function takominGachaNew(ch){
 const key='test18_gacha_seen:'+ch.id;
 try{const seen=localStorage.getItem(key)==='1'||(isSCR(ch.id)&&scrDiscovered(ch.id))||Object.values(jetBookRead()).some(x=>x?.characterId===ch.id);localStorage.setItem(key,'1');return !seen;}catch(e){return false;}
}
function playTakominGacha(cost){
 const stage=$('rouletteWindow'),owner=state,go=$('gachaGo'),price=$('gachaPrice');
 if(!stage||go.disabled||state.setup!=='character')return;
 go.disabled=true;price.disabled=true;
 const rank=chooseCharacterRank(),pool=CHARACTERS.filter(x=>x.rarity===rank),picked=pool[Math.floor(Math.random()*pool.length)]||CHARACTERS[Math.floor(Math.random()*CHARACTERS.length)];
 const isNew=takominGachaNew(picked);
 state.octo-=cost;state.characterId=picked.id;state.characterName=picked.name;unlockSCR(picked.id);state.rarity=picked.rarity;state.growth=picked.growth;state.personality=picked.personality;state.characterCost=cost;state.setup='room';state.stats=initialStats(picked.id);state.specialSkillLevel=1;state.jetBossOrder=[];state.jetAllies=[];state.gachaPracticeResult=true;state.gachaNewArrival=isNew;
 save();render();prepareTrainingResultAudio();
 const peek=stage.querySelector('.tgPeek'),arrival=stage.querySelector('.tgArrival'),status=$('tgStatus');
 peek.src=picked.url;arrival.src=picked.url;
 const skip=document.createElement('button');skip.type='button';skip.className='option tgSkip';skip.textContent='演出をスキップ ▶';go.after(skip);go.textContent='召喚中…';
 let done=false,timers=[];const valid=()=>!done&&state===owner&&state.characterId===picked.id&&stage.isConnected;
 function finish(){if(done)return;done=true;timers.forEach(clearTimeout);if(state===owner&&state.characterId===picked.id&&state.gachaPracticeResult&&stage.isConnected)showGachaPracticeResult();}
 skip.onclick=finish;
 const high=['UR','LR','SCR'].includes(picked.rarity),fake=high&&Math.random()<.38;
 let statusTimer;
 function phase(name,shown,message,sound){if(!valid())return;stage.dataset.phase=name;stage.dataset.rank=shown;
  clearTimeout(statusTimer);
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){status.textContent=message;}
  else{status.classList.add('tgStatusChanging');statusTimer=setTimeout(()=>{if(valid()){status.textContent=message;status.classList.remove('tgStatusChanging')}},130);timers.push(statusTimer)}
  if(sound)takominGachaChime(shown,sound);
 }
 function emergeFromGate(){
  arrival.hidden=false;
  const a=peek.getBoundingClientRect(),b=arrival.getBoundingClientRect(),w=peek.naturalWidth||1,h=peek.naturalHeight||1;
  const ps=Math.min(a.width/w,a.height/h),as=Math.min(b.width/w,b.height/h);
  if(ps>0&&as>0){
   arrival.style.setProperty('--tg-from-x',(a.left+a.width/2-b.left-b.width/2)+'px');
   arrival.style.setProperty('--tg-from-y',(a.top+h*ps/2-b.top-b.height/2)+'px');
   arrival.style.setProperty('--tg-from-scale',String(ps/as));
  }
  phase('emerge',picked.rarity,'タコ民が飛び出してきた！！','reveal');
 }
 function later(ms,fn){timers.push(setTimeout(()=>{if(valid())fn()},ms))}
 phase('charge','N','コン、コン…… 扉の向こうに気配が！','charge');
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){later(500,finish);return;}
 later(850,()=>phase('omen',fake?'N':high?'R':picked.rarity,fake?'いつも通りの光……？':high?'いつもと違う気配がする……！':'扉の隙間から光が……！','omen'));
 let openAt=1900;
 if(high){later(1700,()=>phase('ascend',picked.rarity==='SCR'?'LR':picked.rarity,fake?'……！？ 光が変わった！！':'ゲートの力が高まっていく！！','ascend'));openAt=3000;}
 if(picked.rarity==='SCR'){later(2650,()=>phase('hush','SCR','…………。'));later(3650,()=>phase('ascend','SCR','未知の反応！！ 扉が……！','ascend'));openAt=4700;}
 later(openAt,()=>phase('open',picked.rarity,'ギギギ…… 扉が開いていく！','open'));
 later(openAt+1100,()=>phase('peek',picked.rarity,'……ひょこっ！','peek'));
 later(openAt+2450,()=>phase('inside',picked.rarity,'こっちに来るみたい……！'));
 later(openAt+3500,emergeFromGate);
 later(openAt+4750,()=>phase('land',picked.rarity,picked.rarity==='SCR'?'SECRET!!':picked.name+' がやってきた！'));
 later(openAt+5850,finish);
}

function prepareRoomRoulette(stage){
 stage.className='rgScene';stage.dataset.phase='idle';stage.replaceChildren();
 const heading=document.createElement('div');heading.className='rgHeading';heading.textContent='TAKOMIN ROOM ／ お部屋探し';
 const viewport=document.createElement('div');viewport.className='rgViewport';
 const track=document.createElement('div');track.className='rgTrack';viewport.append(track);
 const pointer=document.createElement('div');pointer.className='rgPointer';pointer.setAttribute('aria-hidden','true');pointer.textContent='▼';viewport.append(pointer);
 const road=document.createElement('div');road.className='rgRoad';road.setAttribute('aria-hidden','true');
 const runner=document.createElement('div');runner.className='rgRunner';const sprite=document.createElement('img');sprite.alt='';
 const ch=CHARACTERS.find(c=>c.id===state.characterId);
 let ride='';try{ride=jetBookAssets()[ch?.name]?.ride||''}catch(e){}
 if(ride){sprite.src=ride;sprite.onerror=()=>{sprite.onerror=null;sprite.src=portrait();runner.classList.remove('rgJet')};runner.classList.add('rgJet')}else sprite.src=portrait();
 runner.append(sprite);road.append(runner);
 for(let n=0;n<5;n++){const dust=document.createElement('i');dust.className='rgDust';dust.style.setProperty('--d',n);road.append(dust)}
 const status=document.createElement('div');status.className='rgStatus';status.setAttribute('aria-live','polite');status.textContent='どんなお部屋があるかな？';
 stage.append(heading,viewport,road,status);
 const width=Math.max(1,viewport.clientWidth),cardWidth=Math.max(1,Math.round(width*.44)),start=(width-cardWidth)/2;
 const cardCount=15;
 for(let n=0;n<cardCount;n++){
  const room=ROOMS[n%ROOMS.length],card=document.createElement('div');card.className='rgCard';card.style.width=cardWidth+'px';
  const img=document.createElement('img');img.src=room.url;img.alt='';img.decoding='async';
  const name=document.createElement('span');name.textContent=room.name+' 【'+room.rarity+'】';card.append(img,name);track.append(card);
 }
 track.style.setProperty('--rg-start',start+'px');
 status.textContent='どんなお部屋に出会えるかな？';
}

function playRoomRoulette(stage,picked,onFinish){
 const owner=state,go=$('gachaGo'),price=$('gachaPrice');
 const valid=()=>state===owner&&owner.setup==='room'&&stage.isConnected;
 let done=false,timers=[];
 const skip=document.createElement('button');skip.type='button';skip.className='option tgSkip';skip.textContent='演出をスキップ ▶';go.after(skip);
 function finish(){if(done)return;done=true;timers.forEach(clearTimeout);skip.remove();if(!valid())return;
  stage.className='rouletteWindow';stage.removeAttribute('data-phase');stage.replaceChildren();
  const img=document.createElement('img'),label=document.createElement('strong');img.src=picked.url;img.alt=picked.name;label.textContent=picked.name+'　【'+picked.rarity+'】';stage.append(img,label);onFinish();
 }
 skip.onclick=finish;go.textContent='お部屋を探しています…';
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){timers.push(setTimeout(finish,300));return;}
 const viewport=stage.querySelector('.rgViewport'),track=stage.querySelector('.rgTrack'),status=stage.querySelector('.rgStatus');
 status.textContent='どんなお部屋があるかな？';
 const width=Math.max(1,viewport.clientWidth),cardWidth=Math.max(1,Math.round(width*.44)),gap=10,firstStop=8,step=cardWidth+gap;
 const ranks=['N','R','UR','LR'],lower=ROOMS.filter(r=>ranks.indexOf(r.rarity)>=0&&ranks.indexOf(r.rarity)<ranks.indexOf(picked.rarity));
 const reverse=lower.length>0&&Math.random()<.35;
 const fakeRoom=reverse?lower[Math.floor(Math.random()*lower.length)]:picked,target=firstStop+(reverse?4:0);
 const chosen=Math.max(0,ROOMS.indexOf(picked));
 for(let n=0;n<track.children.length;n++){
  const card=track.children[n];card.style.width=cardWidth+'px';card.classList.toggle('rgTarget',n===target);card.classList.toggle('rgFirst',n===firstStop);
  // The initial visible cards stay exactly as they were before pressing the button.
  if(n<3)continue;
  const room=n===target?picked:n===firstStop?fakeRoom:ROOMS[(chosen+n-target+ROOMS.length*10)%ROOMS.length];
  card.querySelector('img').src=room.url;card.querySelector('span').textContent=room.name+' 【'+room.rarity+'】';
 }
 const start=(width-cardWidth)/2,end=start-firstStop*step;
 track.style.setProperty('--rg-start',start+'px');track.style.setProperty('--rg-slow',(start+(end-start)*.10)+'px');track.style.setProperty('--rg-brake',(start+(end-start)*.84)+'px');track.style.setProperty('--rg-end',end+'px');
 // Start the existing animations on the very same screen.
 void track.offsetWidth;stage.dataset.phase='run';
 function later(ms,fn){timers.push(setTimeout(()=>{if(valid()&&!done)fn()},ms))}
 later(1050,()=>{stage.dataset.phase='dash';status.textContent='たこ焼きJET、全速前進！！';takominGachaChime('N','charge')});
 later(3900,()=>{stage.dataset.phase='brake';status.textContent='おっ！？ このお部屋は……！';takominGachaChime('N','omen')});
 later(5400,()=>{track.style.transform='translate3d('+end+'px,0,0)';track.style.animation='none';stage.dataset.phase=reverse?'hold':'stop';status.textContent='ここに決めた！！';takominGachaChime(fakeRoom.rarity,'reveal')});
 if(!reverse){later(7400,finish);return;}
 later(7400,()=>{stage.dataset.phase='slip';status.textContent='……！？ まだ止まらない！！';track.style.transition='transform .28s cubic-bezier(.18,.8,.25,1)';takominGachaChime('R','charge')});
 for(let n=1;n<=4;n++)later(7400+n*340,()=>{track.style.transform='translate3d('+(end-n*step)+'px,0,0)';status.textContent='逆転チャンス！ '+n+' / 4';takominGachaChime('R','peek')});
 later(9100,()=>{stage.dataset.phase='stop';status.textContent='グレードアップ！！ '+fakeRoom.rarity+' → '+picked.rarity;takominGachaChime(picked.rarity,'reveal')});
 later(11100,finish);
}

function roomGachaPriceUI(){
 const opts=ROOM_PRICES.map((n,i)=>'<option value="'+i+'">'+n.toLocaleString()+' OCTO</option>').join('');
 const buttons=ROOM_PRICES.map((n,i)=>'<button type="button" class="rgPriceOption" data-room-price="'+i+'" aria-pressed="'+(i===0)+'"><b>'+n.toLocaleString()+'</b></button>').join('');
 return '<fieldset class="rgPricePanel" id="rgPricePanel"><legend>ガチャ料金 <small>OCTO</small></legend><select id="gachaPrice" hidden aria-hidden="true" tabindex="-1">'+opts+'</select><div class="rgPriceGrid">'+buttons+'</div><div class="rgChance"><div class="rgChanceHead"><b>UR・LR獲得チャンス</b><strong id="rgHighChance"></strong></div><table class="rgOddsTable"><thead><tr><th scope="col">レア度</th>'+RANKS.map(rank=>'<th scope="col" data-rank="'+rank+'">'+rank+'</th>').join('')+'</tr></thead><tbody><tr><th scope="row">排出率</th>'+RANKS.map(rank=>'<td><strong data-room-odds="'+rank+'"></strong></td>').join('')+'</tr><tr><th scope="row">育成</th>'+RANKS.map(rank=>'<td>×'+ROOM_BONUS[rank].toFixed(2)+'</td>').join('')+'</tr><tr><th scope="row">家賃/4週</th>'+RANKS.map(rank=>'<td>'+RENT[rank].toLocaleString()+'</td>').join('')+'</tr></tbody></table></div><div class="rgPriceBalance" id="rgPriceBalance" aria-live="polite"></div><p class="rgRule">引き直し不可・家賃未払いで育成終了</p></fieldset>';
}
function bindRoomGachaPrice(){
 const select=$('gachaPrice'),panel=$('rgPricePanel'),go=$('gachaGo');
 const fmt=n=>Number(n).toLocaleString('ja-JP',{maximumFractionDigits:2});
 function update(){
  const idx=Number(select.value),cost=ROOM_PRICES[idx],odds=ODDS[idx],high=odds[2]+odds[3];
  for(const button of panel.querySelectorAll('[data-room-price]'))button.setAttribute('aria-pressed',String(Number(button.dataset.roomPrice)===idx));
  $('rgHighChance').textContent=fmt(high)+'%';
  for(const item of panel.querySelectorAll('[data-room-odds]'))item.textContent=fmt(odds[RANKS.indexOf(item.dataset.roomOdds)])+'%';
  const balance=state.octo-cost;
  $('rgPriceBalance').textContent=balance>=0?'残り '+fmt(balance)+' OCTO':'あと '+fmt(-balance)+' OCTO 必要';
  $('rgPriceBalance').classList.toggle('rgInsufficient',balance<0);
  go.innerHTML='<span>🎰 ルーレットを回す！</span><small>'+fmt(cost)+' OCTO 消費</small>';
 }
 for(const button of panel.querySelectorAll('[data-room-price]'))button.onclick=()=>{if(select.disabled||go.disabled)return;select.value=button.dataset.roomPrice;update();};
 update();
}

function roulette(kind){
 if(kind==='character'&&state.setup!=='character')return;
 if(kind==='room'&&state.setup!=='room')return;
 if(kind==='character' && state.setup==='character' && startFundsGate())return;
 const isChar=kind==='character',prices=isChar?[1000]:ROOM_PRICES;
 const title=isChar?'STEP 1　タコ民ガチャ':'STEP 2　お部屋ガチャ';
 const opts=prices.map((n,i)=>'<option value="'+i+'">'+n.toLocaleString()+' OCTO</option>').join('');
 const balance='<p class="notice">所持 '+state.octo.toLocaleString()+' OCTO（ゲームの街と共通）</p>';
 const characterPrice='<label>ガチャ料金</label><select id="gachaPrice" class="gachaSelect">'+opts+'</select>';
 const content=isChar?characterPrice+takominGachaStage()+'<button class="option gachaGo" id="gachaGo">ゲートを開く！</button><p class="radarNote">全21種（通常18種＋シークレット3種）・初期能力合計200。<br>'+CHARACTER_ODDS_TEXT+'<br>同じレア度の中では均等確率。育成・覚醒の基本条件は全員共通。</p>':'<div class="rgRoomBody">'+balance+'<div class="rgScene" id="rouletteWindow" data-phase="idle"></div>'+roomGachaPriceUI()+'</div><div class="rgRoomActions"><button class="option gachaGo rgPaidGo" id="gachaGo">🎰 ルーレットを回す！</button></div>';
 open('🎰 '+title,isChar?balance+content:content);
 $('closePanel').style.display='none';
 if(!isChar){prepareRoomRoulette($('rouletteWindow'));bindRoomGachaPrice();}
 $('gachaGo').onclick=()=>{
 const idx=Number($('gachaPrice').value),cost=prices[idx];
 if(isChar && state.octo-cost<ROOM_PRICES[0]){alert('お部屋ガチャ用に最低500 OCTOを残してください。');return}
 if(state.octo<cost){alert('OCTOが足りません');return}
 if(isChar){playTakominGacha(cost);return;}
 $('gachaGo').disabled=true;$('gachaPrice').disabled=true;$('rgPricePanel').disabled=true;
 const stage=$('rouletteWindow'),pool=ROOMS;
 const rank=chooseRank(idx),candidates=pool.filter(x=>x.rarity===rank);
 const picked=candidates[Math.floor(Math.random()*candidates.length)]||pool[Math.floor(Math.random()*pool.length)];
 prepareTrainingResultAudio();
 playRoomRoulette(stage,picked,()=>{
 state.octo-=cost;
 state.roomId=picked.id;state.roomCost=cost;state.setup='ready';roomBookRecord(state,true);
 save();render();
 const desc='育成効果 ×'+roomGrowth(picked,state.characterId).toFixed(2)+(picked.characterId===state.characterId?' ／ PERFECT MATCH!!':'')+' ／ 家賃 '+RENT[picked.rarity].toLocaleString()+' OCTO / 4週';
 const btn=document.createElement('button');btn.className='option gachaGo';btn.textContent='🎮 72週間の育成を始める！';
 btn.onclick=()=>{close();render();msg('育成スタート！');sponsorInit();sponsorOffer()};
 $('rgPricePanel').remove();$('gachaGo').replaceWith(btn);
 const d=document.createElement('p');d.className='notice';d.textContent=desc;stage.after(d);
 });
 };
}
function drawCharacter(){if(state.setup==='character')roulette('character');else if(state.setup==='room'){if(state.gachaPracticeResult)showGachaPracticeResult();else roulette('room');}}
