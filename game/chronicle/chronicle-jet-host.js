
(function(){const b=document.getElementById('globalBack'),o=document.getElementById('overlay');
 const refresh=()=>{if(!b||!o)return;const shown=!o.classList.contains('hidden');const inRace=!!document.getElementById('raceField')||!!document.querySelector('#dxGameHost.on')||!!document.querySelector('#jetPracticeChooser:not([hidden])');const isPending=typeof state!=='undefined'&&state.eventPending;b.style.display=shown&&!isPending&&!inRace?'block':'none'};
 b.onclick=()=>{if(typeof state!=='undefined'&&state.eventPending)return;if(state.setup==='room'&&state.gachaPracticeResult){showGachaPracticeResult();return;}document.getElementById('closePanel')?.click();if(!o.classList.contains('hidden')&&typeof close==='function')close();refresh()};
 new MutationObserver(refresh).observe(o,{attributes:true,attributeFilter:['class']});
 new MutationObserver(refresh).observe(document.getElementById('panel'),{childList:true,subtree:false});refresh();
})();

/* document: chronicle-jet-document.js */
let jetHostScroll=0,jetHostBodyTop='',jetHostOverflow='';
const jetIOS=(/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1));
const jetMobile=jetIOS||/Android/i.test(navigator.userAgent);
function lockJETPage(){jetHostScroll=window.scrollY;jetHostBodyTop=document.body.style.top;jetHostOverflow=document.body.style.overflow;if(jetMobile){const h=$('dxGameHost');h.style.setProperty('--jet-fixed-height',Math.floor(window.visualViewport?.height||innerHeight)+'px');h.classList.add('iphonePinned');document.documentElement.classList.add('iosJetLock');}document.body.style.top=jetMobile?'0px':-jetHostScroll+'px';document.body.style.overflow='hidden';document.documentElement.classList.add('jetHostLocked');document.body.classList.add('jetHostLocked');}
function unlockJETPage(){$('dxGameHost').classList.remove('iphonePinned');document.documentElement.classList.remove('iosJetLock');document.documentElement.classList.remove('jetHostLocked');document.body.classList.remove('jetHostLocked');document.body.style.top=jetHostBodyTop;document.body.style.overflow=jetHostOverflow;window.scrollTo(0,jetHostScroll);}
function cancelJETBrowserGesture(e){if(!document.documentElement.classList.contains('iosJetLock')||!e.cancelable)return;if(e.type==='touchstart'&&e.target?.closest?.('#dxGameHost button'))return;e.preventDefault();}
for(const target of [window,document])for(const type of ['touchstart','touchmove','gesturestart','gesturechange','wheel','contextmenu'])target.addEventListener(type,cancelJETBrowserGesture,{capture:true,passive:false});
window.addEventListener('scroll',()=>{if(document.documentElement.classList.contains('iosJetLock')&&(window.scrollY||window.scrollX))window.scrollTo(0,0)},{passive:true});

// v3.29: balance experiment is isolated to the free 18-character practice mode.
const JET_BALANCE_TEST_TARGETS=[100000,125000,150000,300000,380000,480000];
const JET_BALANCE_TEST_ROAD=[60,60,60,80,100,120];
const JET_BALANCE_TEST_FEATURES=['基本ステージ','基本ステージ','基本ステージ','大編隊ラッシュ','通常敵ラッシュ','中ボス＋最終ボス'];
function buildJETBalanceTestDocument(original){
 let d=original;
 const swap=(a,b)=>{if(d.split(a).length!==2)throw Error('JETバランステストの対応箇所: '+a.slice(0,60));d=d.replace(a,b);};
 swap('const JET_BOSS_HP=[140,165,190,220,250,290];','const JET_BOSS_HP=[140,165,190,300,360,450];');
 swap('const JET_STAGE=Math.max(0,Math.min(5,Math.floor(Number(JET_CFG.race)||0)));',
 'const JET_STAGE=Math.max(0,Math.min(5,Math.floor(Number(JET_CFG.race)||0)));const JET_ROAD_SECONDS=[60,60,60,80,100,120][JET_STAGE];let balanceRoadTime=0,balanceMidStarted=false,balanceMidActive=false,balanceEnemyRush=false,balanceFormationRush=false;');
 swap('🔥 FINAL BOSS <span id="bossPhase">','<span id="balanceBossLabel">🔥 FINAL BOSS</span> <span id="bossPhase">');
 swap('赤い爆弾気球は接触注意。撃破で周囲の敵を巻き込む。60秒後にボス戦。','赤枠の敵は撃つか回避。防衛戦ごとに道中の長さが変わります。');
 swap("function reset(){jetPauseReset();","function reset(){jetPauseReset();balanceRoadTime=0;balanceMidStarted=false;balanceMidActive=false;balanceEnemyRush=false;balanceFormationRush=false;$('time').textContent=JET_ROAD_SECONDS.toFixed(1);$('balanceBossLabel').textContent='🔥 FINAL BOSS';");
 swap("if(elapsed>=60&&!goal){summonBoss()}","if(!goal){balanceRoadTime=Math.min(JET_ROAD_SECONDS,balanceRoadTime+dt);if(JET_STAGE===5&&!balanceMidStarted&&balanceRoadTime>=60){balanceMidStarted=true;balanceMidActive=true;summonBoss();}else if(balanceRoadTime>=JET_ROAD_SECONDS){balanceMidActive=false;summonBoss();}}");
 swap("boss?'BOSS':Math.max(0,60-elapsed).toFixed(1)","boss?(balanceMidActive?'MID BOSS':'BOSS'):Math.max(0,JET_ROAD_SECONDS-balanceRoadTime).toFixed(1)");
 swap("Math.min(1,elapsed/60)","Math.min(1,balanceRoadTime/JET_ROAD_SECONDS)");
 swap("const max=JET_BOSS_HP[JET_STAGE],weak=15+JET_STAGE*3;","const max=balanceMidActive?200:JET_BOSS_HP[JET_STAGE],weak=balanceMidActive?14:15+JET_STAGE*3;$('balanceBossLabel').textContent=balanceMidActive?'⚡ MID BOSS':'🔥 FINAL BOSS';");
 swap("pop(JET_STAGE===0?'⚠️ 鉄鋏ガニ 出現！':JET_STAGE===1?'⚠️ 爆裂フグ 出現！':JET_STAGE===2?'⚠️ イカさま大王 出現！':JET_STAGE===3?'⚠️ 空中要塞タコヤキラー 出現！':JET_STAGE===4?'⚠️ 炎の巨像タコゴーレム 出現！':'⚠️ GIANT BOSS!');","pop(JET_STAGE===0?'⚠️ 鉄鋏ガニ 出現！':JET_STAGE===1?'⚠️ 爆裂フグ 出現！':JET_STAGE===2?'⚠️ イカさま大王 出現！':JET_STAGE===3?'⚠️ 空中要塞タコヤキラー 出現！':JET_STAGE===4?'⚠️ 炎の巨像タコゴーレム 出現！':balanceMidActive?'⚠️ MID BOSS!':'⚠️ GIANT BOSS!');");
 swap("if(!boss||boss.dead)return;boss.dead=true;bossVictory=true;bossShots=[];", "if(!boss||boss.dead)return;if(balanceMidActive){const defeated=boss;boss.dead=true;bossShots=[];score+=20000;floatingScore(20000,boss.x-75,boss.y,'MID BOSS BONUS');burst(boss.x,boss.y,'#b9d7ff',85,2.2);shake=.8;pop('✨ MID BOSS +20,000!');jetGameDelay(()=>{if(playing&&boss===defeated){boss=null;balanceMidActive=false;goal=false;bossVictory=false;bossWarning=0;$('bossHUD').hidden=true;spawnT=.25;spawnO=2;wildTimer=2.5;formationClock=5;hazardClock=6;inv=Math.max(inv,1.5);pop('🚀 FINAL ROUTE!');}},1.4);return;}boss.dead=true;bossVictory=true;bossShots=[];");
 swap("if(bossArt.complete&&bossArt.naturalWidth)c.drawImage(bossArt,-152,-158,304,304);","if(bossArt.complete&&bossArt.naturalWidth){if(balanceMidActive)c.filter='hue-rotate(160deg)';c.drawImage(bossArt,-152,-158,304,304);c.filter='none';}");
 swap("const id=++formationSeq,center=rand(230,570),count=5;","const rush=JET_STAGE===3&&balanceRoadTime>=45;const id=++formationSeq,center=rand(210,480),count=rush?9:5;");
 swap("for(let k=0;k<count;k++)formationEnemies.push({id,x:1040+k*67,y:center+Math.abs(k-2)*48,baseY:center+Math.abs(k-2)*48,r:25,hp:1,dead:false,age:0});","for(let k=0;k<count;k++){const y=center+Math.abs(k-(count-1)/2)*(rush?36:48);formationEnemies.push({id,x:1040+k*(rush?54:67),y,baseY:y,r:25,hp:1,dead:false,age:0});}");
 swap("pop('🐦 CROW FORMATION!');","pop(rush?'🐦 MEGA FORMATION!':'🐦 CROW FORMATION!');");
 swap("if(!goal&&JET_CFG.race>=1){formationClock-=dt;if(formationClock<=0){spawnFormation();formationClock=rand(JET_CFG.race>=3?9:12,JET_CFG.race>=3?13:17)}}","if(!goal&&JET_CFG.race>=1){const rush=JET_STAGE===3&&balanceRoadTime>=45;if(rush&&!balanceFormationRush){balanceFormationRush=true;formationClock=Math.min(formationClock,.25);pop('🐦 FORMATION RUSH!');}formationClock-=dt;if(formationClock<=0){spawnFormation();formationClock=rush?rand(5,7):rand(JET_CFG.race>=3?9:12,JET_CFG.race>=3?13:17)}}");
 swap("if(!goal){wildTimer-=dt;if(wildTimer<=0){spawnWildEnemy();wildTimer=rand(1.35,2.7)}}","if(!goal){const rush=JET_STAGE===4&&balanceRoadTime>=60&&balanceRoadTime<90;if(rush&&!balanceEnemyRush){balanceEnemyRush=true;wildTimer=Math.min(wildTimer,.25);pop('⚡ ENEMY RUSH!');}wildTimer-=dt;if(wildTimer<=0){spawnWildEnemy();wildTimer=rush?rand(.65,1.25):rand(1.35,2.7)}}");
 swap("boss.attack=[0,1.15,.83,.66][boss.phase]*(1-JET_STAGE*.05)","boss.attack=[0,1.15,.83,.66][boss.phase]*(1-JET_STAGE*.05)*(JET_STAGE>=3?(balanceMidActive?.95:.88):1)");
 return d;
}

function startJETRace(idx,name,required,ally=-1,practice=false,chosenCharacter=null){
 if(practice||window.__jetPending||window.__gachaPractice)return false;
 const attempt=practice?0:reserveJETAttempt(idx,ally);if(!practice&&!attempt)return false;
 const current=CHARACTERS.find(ch=>ch.id===state.characterId);
 const names=["ナビタコ民","札束タコ民","人生寄り道タコ民","3カウントタコ民","法廷タコ民","ドリフトタコ民","返し職人タコ民","防水タコ民","未開封保護タコ民","即バリタコ民","タコにゃん","踏破タコ民","さきがけタコ民","せばだばタコ民","舌判定タコ民","潮見カキ民","覚悟タコ民・護","覚悟タコ民・盛","かすみぴ","みこぴ","たこぴ"];
 const me=practice&&chosenCharacter!==null?chosenCharacter:Math.max(0,names.indexOf(current?.name));
 const target=practice?JET_BALANCE_TEST_TARGETS[idx]:JET_SCORE_TARGETS[idx];
 document.getElementById('jetHostTarget').textContent=(practice?'':attempt+'/3回・')+['草原','海岸','砂漠','雪山','夜の都市','火山'][idx]+' / '+target.toLocaleString()+' PTS';
 const raceStats=practice?Object.fromEntries(ABILITY_KEYS.map(k=>[k,Math.max(0,Math.min(999,Number(document.getElementById('jetPracticeStat')?.value)||0))])):state.stats;
 const cfg=new URLSearchParams({character:me,practice:practice?1:0,speed:raceStats.speed,power:raceStats.power,tech:raceStats.tech,stamina:raceStats.stamina,guts:raceStats.guts,special:specialLevel(raceStats),race:idx,bossIndex:jetBossIndex(idx,practice),ally:ally<0?-1:names.indexOf(CHARACTERS[ally]?.name),target});
 const frame=document.getElementById('dxGameFrame');
 const raceConfig=Object.fromEntries(cfg.entries());
 for(const key of ['character','speed','power','tech','stamina','guts','special','race','bossIndex','ally','target'])raceConfig[key]=Number(raceConfig[key]);
 raceConfig.practice=practice;raceConfig.attempt=attempt;
 frame.name=cfg.toString();
 frame.srcdoc=(practice?buildJETBalanceTestDocument(JET_RACE_DOCUMENT):JET_RACE_DOCUMENT).replace('__JET_CONFIG__',JSON.stringify(raceConfig));
 document.getElementById('dxGameHost').classList.add('on');lockJETPage();window.__jetPending={idx,name,required,practice,attempt,result:null};$('jetResultReturn').hidden=true;document.getElementById('jetPracticeExit').hidden=!practice;if(!practice)close();
}
// Gacha-only practice. It never calls startJETRace or finishJETRace.
function gachaPracticeCharacter(){return state.setup==='room'&&state.gachaPracticeResult?CHARACTERS.find(c=>c.id===state.characterId):null;}
function goRoomAfterGacha(){if(!gachaPracticeCharacter()||window.__gachaPractice)return;delete state.gachaPracticeResult;delete state.gachaNewArrival;save();close();roulette('room');}
function showGachaPracticeResult(){
 const ch=gachaPracticeCharacter();if(!ch)return;
 const room='<button class="option gachaGo" id="gachaJetRoom">🏠 お部屋ガチャへ進む ▶</button>';
 open('🎰 タコ民ガチャ結果','<div class="rouletteWindow tgResult" data-rank="'+escapeCardText(ch.rarity)+'">'+(state.gachaNewArrival?'<span class="tgNew">NEW!</span>':'')+'<span class="tgResultLabel">'+(ch.rarity==='SCR'?'SECRET ／ 特別な出会い':'WELCOME ／ タコ民がやってきた！')+'</span><img src="'+escapeCardText(ch.url)+'" alt="'+escapeCardText(ch.name)+'"><strong data-character-rarity="'+escapeCardText(ch.rarity)+'">'+escapeCardText(ch.name)+'　【'+escapeCardText(ch.rarity)+'】</strong></div><div class="tgVoice">「'+escapeCardText(characterVoice(ch.id).reply)+'」</div><p class="notice">成長：'+GROWTH_NAMES[ch.growth]+'／性格：'+PERSONALITIES[ch.personality].name+'</p><p class="notice">所持 '+state.octo.toLocaleString()+' OCTO</p><div class="gachaPracticeActions">'+room+'</div>');
 $('closePanel').style.display='none';$('gachaJetRoom').onclick=goRoomAfterGacha;
}
function buildGachaPracticeDocument(original,cfg){
 let d=original;
 const swap=(a,b)=>{if(!d.includes(a))throw Error('JET練習の対応箇所がありません: '+a.slice(0,60));d=d.replace(a,b);};
 swap('__JET_CONFIG__',JSON.stringify(cfg));
 swap('spawnT=.1;spawnO=rand(3,5);','spawnT=.1;spawnO=5.1;');
 swap('wildTimer=3.2;formationEnemies=[];formationClock=8;','wildTimer=5.2;formationEnemies=[];formationClock=8;');
 swap("if(elapsed>=60&&!goal){summonBoss()}","if(elapsed>=30){end(true);return;}");
 swap('updateFormation(dt);updateHazards(dt);','if(elapsed>=5){updateFormation(dt);updateHazards(dt);}');
 swap('if(hp<=0)end(false)','if(hp<=0){hp=maxHP;inv=1.8;}');
 swap('Math.max(0,60-elapsed).toFixed(1)','Math.max(0,30-elapsed).toFixed(1)');
 swap('Math.min(1,elapsed/60)','Math.min(1,elapsed/30)');
 swap('id="time">60.0','id="time">30.0');
 swap('赤い爆弾気球は接触注意。撃破で周囲の敵を巻き込む。60秒後にボス戦。','最初の5秒は敵なし。30秒で練習終了。');
 const begin=d.indexOf('function end(clear){'),finish=d.indexOf('const crabAtlas=new Image();',begin);
 if(begin<0||finish<=begin)throw Error('JET終了関数がありません');
 d=d.slice(0,begin)+"function end(clear){if(finished)return;jetPauseReset();$('jetPause').disabled=true;playing=false;finished=true;resetControls();parent.postMessage({type:'takoyaki-gacha-practice-finished',token:JET_CFG.practiceToken},'*');}\n"+d.slice(finish);
 // Hide the embedded character chooser from the first paint, including the initial 200ms.
 d=d.replace('</head>','<style>html,body{overflow:hidden!important;overscroll-behavior:none;touch-action:none}#overlay{display:none!important}.jetHelp{display:none!important}.controls,.pad,.btns,.action,#game{touch-action:none!important}body{user-select:none;-webkit-user-select:none}</style></head>');
 return d;
}
function startGachaJETPractice(){return false;}
function retiredGachaJETPractice(){
 const ch=gachaPracticeCharacter();if(!ch||window.__jetPending||window.__gachaPractice)return;
 const me=JET_TEST_ROSTER.findIndex(c=>c.name===ch.name);if(me<0)return;
 const cfg={character:me,practice:true,speed:Number(state.stats.speed)||0,power:Number(state.stats.power)||0,tech:Number(state.stats.tech)||0,stamina:Number(state.stats.stamina)||0,guts:Number(state.stats.guts)||0,special:Math.max(1,specialLevel(state.stats)),race:0,bossIndex:-1,ally:-1,target:0,practiceToken:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)};
 let doc;try{doc=buildGachaPracticeDocument(JET_RACE_DOCUMENT,cfg);}catch(e){alert('練習を読み込めませんでした。');return;}
 const oldFrame=$('dxGameFrame'),host=$('dxGameHost'),exit=$('jetPracticeExit');
 const frame=oldFrame.cloneNode(false);frame.removeAttribute('src');frame.removeAttribute('srcdoc');frame.srcdoc=doc;
 window.__gachaPractice={token:cfg.practiceToken,characterId:ch.id,owner:state};
 $('jetPracticeChooser').hidden=true;host.classList.add('gachaPracticeHost','on');$('jetHostTarget').textContent='練習 30秒';exit.textContent='練習を終える';exit.hidden=false;
 close();lockJETPage();oldFrame.replaceWith(frame);
}
function finishGachaJETPractice(){
 const task=window.__gachaPractice;if(!task)return;
 window.__gachaPractice=null;const frame=$('dxGameFrame'),host=$('dxGameHost'),exit=$('jetPracticeExit');host.classList.remove('on','gachaPracticeHost');const blank=frame.cloneNode(false);blank.removeAttribute('src');blank.removeAttribute('srcdoc');frame.replaceWith(blank);exit.hidden=true;exit.textContent='テスト終了';unlockJETPage();
 if(state!==task.owner||state.characterId!==task.characterId||!gachaPracticeCharacter())return;
 const ch=gachaPracticeCharacter();
 open('🚀 JET練習終了','<div class="rouletteWindow"><img src="'+escapeCardText(ch.url)+'" alt=""><strong>'+escapeCardText(ch.name)+'</strong></div><p class="notice">おつかれさま！ 練習による育成データ・OCTOの変動はありません。</p><div class="gachaPracticeActions"><button class="option gachaGo" id="gachaPracticeRoom">🏠 お部屋ガチャへ</button><button class="option gachaPracticeAlt" id="gachaPracticeAgain">🚀 もう一度練習する</button><button class="option gachaPracticeAlt" id="gachaPracticeBack">← ガチャ結果に戻る</button></div>');
 $('closePanel').style.display='none';$('gachaPracticeRoom').onclick=goRoomAfterGacha;$('gachaPracticeAgain').onclick=startGachaJETPractice;$('gachaPracticeBack').onclick=showGachaPracticeResult;
}
window.addEventListener('message',e=>{const task=window.__gachaPractice;if(task&&e.source===$('dxGameFrame').contentWindow&&e.data?.type==='takoyaki-gacha-practice-finished'&&e.data.token===task.token)finishGachaJETPractice();});

function bindJETReturn(button,action){
 let done=false;const run=e=>{if(done)return;if(e?.cancelable)e.preventDefault();done=true;try{action();}catch(err){done=false;console.error('JET return',err);}};
 button.onclick=run;button.addEventListener('touchend',run,{passive:false});button.addEventListener('pointerup',e=>{if(e.pointerType==='touch')run(e);});
}
function showJETJoin(ch){
 if(!ch)return;document.querySelector('.test18Join')?.remove();
 const layer=document.createElement('div');layer.className='test18Join';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');
 
 const img=document.createElement('img');img.src=ch.url;img.alt=ch.name;
 const label=document.createElement('h2');label.textContent=ch.name+'が仲間になった！';
 const btn=document.createElement('button');btn.textContent='タップして進む';bindJETReturn(btn,()=>layer.remove());
 layer.append(img,label,btn);document.body.append(layer);
}
function finishJETRace(task,data){showJETChallengeResults(task.idx,task.name,task.required);}
function finalizeJETChallenge(idx,name,required){
 if(state.day!==RACE_WEEKS[idx]||state.eventDone||state.careerEnded||window.__jetPending)return;
 const task={idx,name,required},target=JET_SCORE_TARGETS[idx];let r;
 try{r=readJETChallenge(idx);}catch(e){alert('防衛戦記録を読み込めません。');return;}
 const m=jetChallengeSummary(r.attempts,target);if(!m.best||r.attempts.some(a=>a.status==='running')||(!m.passed&&m.remaining>0))return;
 const data=m.best,score=data.score,clear=data.clear,hp=data.hp,passed=m.passed;
 const alreadyFinalized=r.finalized===true;
 if(state.raceResults.some(x=>x.week===state.day&&x.mode==='JET RUSH スコアアタック'))return;
 if(!alreadyFinalized){r.finalized=true;try{writeJETChallenge(idx,r);}catch(e){alert('防衛戦記録を保存できません。もう一度お試しください。');return;}}
 const rank=score>=target*2?'S':score>=target*1.5?'A':score>=target?'B':'C';const rankBonus=passed?({S:1800,A:1000,B:400,C:0}[rank]):0;const raceReward=Math.min(7500,Math.floor(score/12)+(clear?700:0)+(passed?600:0)+rankBonus);const cashOcto=['札束タコ民','みこぴ'].includes(state.characterName)?Math.max(0,Math.floor(Number(data.cashOcto)||0)):0;const reward=raceReward+cashOcto;
 state.raceRuns++;if(passed)state.raceWins++;if(!alreadyFinalized)state.octo+=reward;
 state.raceResults.push({month:monthOf(state.day),week:state.day,name:task.name,place:passed?1:6,reward,cashOcto,score,hp,clear,passed,rank,attemptCount:r.attempts.length,attempts:r.attempts.map(a=>({...a})),mode:'JET RUSH スコアアタック'});jrRecordRace(idx,score,passed);
 state.eventDone=true;state.eventPending=false;
 if(!Array.isArray(state.jetAllies))state.jetAllies=[];
 let unlocked='';
 if(passed&&task.idx<5){const i=jetBossIndex(task.idx);if(i>=0&&!state.jetAllies.includes(i)){state.jetAllies.push(i);unlocked=CHARACTERS[i].name;}}
 
 state.log.unshift('WEEK '+state.day+' '+task.name+'：'+score+'点 / '+(passed?'突破':'敗退')+' / OCTO +'+(alreadyFinalized?0:reward));
 const ending=!passed||task.idx===5;
 if(!passed)state.jetEndingPending=true;
 const sponsorResult=sponsorSettle(passed,ending);
 if(ending)careerEnd((task.idx===5?'最終決戦':'防衛失敗')+' '+score+'点',passed?60:0);else{save();render();}
 collectJETRankRecords();void syncJETRank();
 if(!passed){showJETFailureEnding();return;}
 if(task.idx===5&&typeof window.showJETSuccessEnding514==='function'){
  window.showJETSuccessEnding514({score,target,clear,hp,reward,rank,sponsorResult},()=>{document.querySelector('.test18Join')?.remove();close();rosterScreen(true)});
  return;
 }
 const extra=unlocked?'<p>🤝 <b>'+unlocked+'が仲間になった！</b> 次回の防衛戦で選べます。</p>':'';
 open('🏆 '+task.name+' 結果','<div class="raceScene"><div class="raceTrophy">'+(passed?'🏆':'💥')+'</div><h2>'+score.toLocaleString()+' PTS</h2><p>目標 '+target.toLocaleString()+'点 / '+(passed?'突破！':'未達・育成終了')+'</p><p>挑戦 '+r.attempts.length+' / 3回 ／ '+(passed?'突破確定':'未達')+'</p><p>最高得点の回：ボス '+(clear?'撃破':'未撃破')+' ／ 残り♥ '+hp+'</p>'+jetChallengeRows(r,target)+'<p>🪙 OCTO +'+(alreadyFinalized?0:reward).toLocaleString()+(alreadyFinalized?'（受取済み）':'')+'</p>'+extra+sponsorResult+'<p>'+(ending?'🏁 育成終了':'🚀 次の12週間へ！')+'</p></div><button class="option nextWeekBtn" id="jetFinish">育成画面へ戻る</button>');
 $('closePanel').style.display='none';bindJETReturn($('jetFinish'),()=>{document.querySelector('.test18Join')?.remove();close();if(ending)rosterScreen(true);else{sponsorInit();if(state.sponsorOfferStart&&!sponsorCurrent())sponsorOffer();else render();}});if(unlocked&&!jetIOS)showJETJoin(CHARACTERS.find(c=>c.name===unlocked));
}
function acceptJETResult(task,data){
 if(!task||window.__jetPending!==task||!data)return;
 if(!task.practice&&!storeJETAttempt(task,data)){alert('結果の保存に失敗しました。再度、結果を反映してください。');return;}
 // Consume before touching the UI or granting rewards, so duplicate taps/messages cannot settle twice.
 window.__jetPending=null;
 const frame=$('dxGameFrame'),host=$('dxGameHost');
 $('jetResultReturn').hidden=true;host.classList.remove('on','gachaPracticeHost');
 const blank=frame.cloneNode(false);blank.removeAttribute('src');blank.removeAttribute('srcdoc');frame.replaceWith(blank);
 unlockJETPage();
 if(task.practice)showJETPracticeResult(data);else finishJETRace(task,data);
}
window.addEventListener('message',e=>{
 const frame=$('dxGameFrame'),task=window.__jetPending,data=e.data;
 if(!frame||e.source!==frame.contentWindow||!task||!data)return;
 if(data.type==='takoyaki-jet-practice-choose'&&task.practice){exitJETPractice(true);return;}
 if(data.type==='takoyaki-jet-result-ready'&&!task.practice){
  if(Number(data.race)!==task.idx)return;
  task.result=data;const stored=storeJETAttempt(task,data);if(jetIOS&&stored){acceptJETResult(task,data);return;}$('jetResultReturn').hidden=false;return;
 }
 if(data.type!=='takoyaki-jet-finished'||Number(data.race)!==task.idx)return;
 acceptJETResult(task,task.result||data);
});
