// Native dialog supplies focus containment and Android Back handling.
// Decisions are resolved by an explicit button only. Escape always cancels.
const GameDialog405=(()=>{
 const queue=[];
 let active=false;
 function next(){
  if(active||!queue.length)return;
  active=true;
  const {title,message,label,danger,mode,value,resolve}=queue.shift();
  const box=document.createElement('dialog');
  box.id='gameQuestion405';
  box.setAttribute('aria-labelledby','gqTitle405');box.setAttribute('aria-describedby','gqText405');
  box.innerHTML=`<style>
  #gameQuestion405{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(91vw,396px);height:fit-content;max-height:86vh;max-height:86dvh;overflow:auto;overscroll-behavior:contain;background:#452330;color:#492a20;border:3px solid #ffda81;border-radius:18px;padding:6px;box-shadow:0 0 0 4px #301b21,0 8px 0 #24101b,0 18px 45px #17091988;font:700 16px/1.65 system-ui,sans-serif;letter-spacing:normal;text-align:center;z-index:2147483647}
  #gameQuestion405::backdrop{background:rgba(19,11,28,.72)}
  #gameQuestion405 article{background:#fff5d9;border:2px solid #bc8b4d;border-radius:10px;padding:0 13px 16px}
  #gameQuestion405 header{background:#893937;color:#ffe8a9;border-bottom:3px solid #daa151;font-size:17px;margin:0 -13px;padding:11px 2px;border-radius:8px 8px 0 0;text-shadow:0 2px #572923;display:flex;align-items:center;justify-content:center;gap:10px}
  #gameQuestion405 header:before,#gameQuestion405 header:after{content:'◆';font-size:12px;color:#ffce6c}
  #gameQuestion405 p{margin:18px 0;color:#482b20;font:inherit;white-space:pre-line;overflow-wrap:anywhere;text-align:center}
  #gameQuestion405 strong{display:block;font-size:17px;line-height:1.55}
  #gameQuestion405 small{display:block;color:#765139;font-weight:600;font-size:14px;margin-top:9px}
  #gameQuestion405 footer{display:flex;gap:10px;flex-wrap:wrap;position:static}
  #gameQuestion405 button{box-sizing:border-box;flex:1 1 116px;width:auto;min-height:48px;margin:0;border:2px solid #ac804e;border-radius:11px;background:#fffaf0;color:#492918;box-shadow:0 3px #97734f;font:800 16px/1.35 system-ui;padding:10px 4px;cursor:pointer;touch-action:manipulation}
  #gameQuestion405 button:last-child{background:linear-gradient(#ffe695,#ffad40);border-color:#a56424;box-shadow:0 3px #8a4d24}
  #gameQuestion405 button.danger:last-child{background:linear-gradient(#c95040,#98332e);border-color:#812c25;box-shadow:0 3px #65211e;color:white}
  #gameQuestion405 button:active{transform:translateY(2px);box-shadow:none}
  #gameQuestion405 button:focus-visible{outline:3px solid #336a98;outline-offset:2px}
  #gameQuestion405 textarea{box-sizing:border-box;width:100%;font:16px/1.5 system-ui;resize:vertical;padding:8px;border:2px solid #c39153;border-radius:8px;margin:0 0 12px;background:#fff;color:#3b241a;user-select:text}
  </style><article><header id="gqTitle405"></header><p id="gqText405"><strong></strong><small></small></p><footer><button type="button">やめる</button><button type="button"></button></footer></article>`;
  const get=q=>box.querySelector(q),[no,yes]=box.querySelectorAll('button');
  get('header').textContent=title;
  const parts=message.split(/(?<=[？?])\s+/);
  get('strong').textContent=parts.shift();
  if(parts.length)get('small').textContent=parts.join(' ');else get('small').remove();
  if(mode==='notice'||mode==='copy')no.remove();
  else if(title==='スポンサー契約')no.textContent='選び直す';
  yes.textContent=label;
  if(danger)yes.className='danger';
  let field;
  if(mode==='url'||mode==='copy'){
   field=document.createElement('textarea');field.rows=mode==='copy'?5:2;
   field.readOnly=mode==='copy';field.value=value;field.setAttribute('aria-label',title);
   if(mode==='url'){field.inputMode='url';field.placeholder='https://…'}
   get('footer').before(field)
  }
  let finished=false;
  function end(ok){
   if(finished)return;finished=true;
   const answer=mode==='url'?(ok?field.value.trim():null):ok;
   if(box.open)box.close();box.remove();active=false;resolve(answer);queueMicrotask(next)
  }
  no.onclick=()=>end(false);yes.onclick=()=>end(true);
  box.oncancel=e=>{e.preventDefault();end(false)};
  box.onclose=()=>end(false);
  box.addEventListener('keydown',e=>e.stopPropagation());
  document.body.append(box);
  if(typeof box.showModal==='function')box.showModal();else box.setAttribute('open','');
  (field||(no.isConnected?no:yes)).focus({preventScroll:true});
  if(mode==='copy')field.select()
 }
 function show(title,message,label,danger=false,mode='ask',value=''){
  return new Promise(resolve=>{queue.push({title,message:String(message),label,danger,mode,value,resolve});next()})
 }
 return {ask:show,notice:m=>show('お知らせ',m,'閉じる',false,'notice'),url:m=>show('カード画像',m,'設定する',false,'url'),copy:(m,v)=>show('投稿文のコピー',m,'閉じる',false,'copy',v)}
})();
// All informational alerts on the game page use the same queue.
window.alert=message=>{void GameDialog405.notice(message)};

// Scoped replacements for synchronous browser dialogs in chronicle-core.js v386.
function sponsorOffer(start=state.sponsorOfferStart){
 if(state.setup!=='ready'||state.evicted||state.careerEnded||!start||start>72||sponsorCurrent())return;
 state.sponsorOfferStart=start;state.eventPending=true;save();render();let chosen=null;const end=sponsorContractEnd(start);
 const options=SPONSORS.map(sp=>{const ok=sponsorEligible(sp);return '<button type="button" class="sponsorOffer '+(ok?'':'locked')+'" data-sponsor="'+sp.id+'" '+(ok?'':'disabled')+'>'+sponsorPortrait(sp,'offer')+'<div><b>'+sp.name+'</b><strong>'+sponsorAmount(sp.pay)+' OCTO <small>/ 4週</small></strong><span>'+(ok?STAT_NAMES[sp.focus]+' +'+sp.gain+' で追加 '+sponsorAmount(sp.bonus):'解放：大会突破 '+sp.wins+'回 ＋ '+STAT_NAMES[sp.focus]+' '+sp.min+'以上')+'</span></div><em>'+(ok?'契約可':'未解放')+'</em></button>'}).join('');
 open('🤝 スポンサーオファー','<div class="sponsorHero"><small>NEW SPONSOR OFFER</small><h3>活動を応援したい企業が現れた！</h3><p>契約期間 WEEK '+start+'〜'+end+'<br>支援金は4週ごと・体力消費なし</p></div><div class="sponsorOffers">'+options+'</div><p class="sub">ミッション未達でも返還なし。大会突破と達成で追加ボーナス。</p><button class="option gachaGo" id="sponsorSign" disabled>契約先を選んでください</button><button class="option" id="sponsorSkip">契約せずに進む</button>');$('closePanel').style.display='none';
 document.querySelectorAll('[data-sponsor]').forEach(b=>b.onclick=()=>{chosen=SPONSORS.find(sp=>sp.id===b.dataset.sponsor);if(!chosen||!sponsorEligible(chosen))return;document.querySelectorAll('[data-sponsor]').forEach(x=>x.classList.toggle('selected',x===b));$('sponsorSign').disabled=false;$('sponsorSign').textContent=chosen.name+' と契約する ▶';});
 function after(){state.eventPending=false;save();close();render();resumeWeeklyEvents();}
 $('sponsorSign').onclick=()=>{if(!chosen||!sponsorEligible(chosen))return;state.sponsorContract={id:chosen.id,start:Math.max(start,state.day),end,baseline:Number(state.stats[chosen.focus])||0};sponsorRemember(start,'signed');state.sponsorOfferStart=null;state.log.unshift('WEEK '+state.day+' スポンサー契約：'+chosen.name);state.eventPending=false;save();render();open('🤝 契約成立！','<div class="sponsorHero"><small>CONTRACT SIGNED</small><div class="sponsorCenter">'+sponsorPortrait(chosen)+'</div><h3>スポンサー契約成立!!</h3><p>'+chosen.name+'</p><strong>'+sponsorAmount(chosen.pay)+' OCTO</strong><p>4週間ごとの活動支援金</p></div>'+sponsorMission(chosen)+'<button class="option gachaGo" id="sponsorAccepted">育成を続ける ▶</button>');$('closePanel').style.display='none';$('sponsorAccepted').onclick=after;};
 $('sponsorSkip').onclick=async()=>{if(!await GameDialog405.ask('スポンサー契約','スポンサー契約を見送りますか？ 今の契約期間中はスポンサー詳細から再選択できます。','見送る')||!$('sponsorSkip')||state.sponsorOfferStart!==start)return;sponsorRemember(start,'skipped');state.sponsorContract=null;state.sponsorOfferStart=null;state.log.unshift('WEEK '+state.day+' スポンサー契約を見送り');after();};
}
function savedAthleteScreen(offer=false){
 const all=rosterRead();const rows=all.map((r,i)=>{const total=jetRankRecord({...r,ended:true}).total;return '<div class="jrRosterRow"><img src="'+escapeCardText(r.portrait||'')+'" alt=""><div><b>'+(i+1)+'. '+escapeCardText(r.name)+'</b><small>WEEK '+jetRankValue(r.week,72)+' ／ 能力合計 '+total.toLocaleString()+'</small><small>'+escapeCardText(r.reason)+'</small></div><div><button type="button" class="jrRosterDetail" data-index="'+i+'">詳細</button><button type="button" class="rosterDelete" data-index="'+i+'">削除</button></div></div>';}).join('');
 const canSave=state.careerEnded&&state.characterId&&all.length<10&&!state.registered;
 open('🏅 保存した育成選手','<p>登録 '+all.length+' / 10人。こちらは育成終了時の保存記録です。JET図鑑の解放とは別に管理します。</p>'+(offer?'<div class="notice">'+escapeCardText(state.characterName||'タコ民')+' ／ '+escapeCardText(state.careerReason||'育成終了')+'</div>':'')+(canSave?'<button class="option gachaGo" id="registerAthlete">🏅 この選手を登録する</button>':state.registered?'<p>この選手は登録済みです。</p>':all.length>=10?'<p>登録枠が満員です。不要な選手を削除すると登録できます。</p>':'')+'<button class="option" id="jbLegacyBack">← JET図鑑へ戻る</button><div>'+rows+'</div><button class="option" id="rosterExport">📋 登録選手データをコピー</button>');
 $('jbLegacyBack').onclick=()=>rosterScreen(offer);
 if(canSave)$('registerAthlete').onclick=()=>{
  const current=rosterRead();if(current.length>=10){savedAthleteScreen(true);return}
  current.push({id:'athlete-'+Date.now(),careerId:state.sponsorCareerId,playerName:jetProfile()?.name||'',name:state.characterName,characterId:state.characterId,portrait:portrait(),rarity:state.rarity,growth:state.growth,personality:state.personality,roomId:state.roomId,stats:{...state.stats},hp:state.hp,octo:state.octo,week:state.day,month:monthOf(state.day),reason:state.careerReason,raceResults:state.raceResults.map(x=>({...x})),createdAt:new Date().toISOString()});
  if(rosterWrite(current)){state.registered=true;save();collectJETRankRecords();void syncJETRank();savedAthleteScreen()}else alert('保存に失敗しました。端末の空き容量を確認してください。');
 };
 $('rosterExport').onclick=()=>{const payload=JSON.stringify(rosterRead(),null,2);if(navigator.clipboard?.writeText)navigator.clipboard.writeText(payload).then(()=>alert('選手データをコピーしました')).catch(()=>showRosterExport(payload));else showRosterExport(payload)};
 document.querySelectorAll('.jrRosterDetail').forEach(btn=>btn.onclick=()=>{const r=rosterRead()[Number(btn.dataset.index)];if(!r)return;const m=jetRankRecord({...r,ended:true});open('🏅 選手詳細','<div class="jrAthlete"><img src="'+escapeCardText(r.portrait||'')+'" alt=""><h3>'+escapeCardText(r.name)+'</h3><b>能力合計 '+m.total.toLocaleString()+' / 4,995</b><p>WEEK '+m.week+' ／ 必殺技 LV '+specialLevel(m.stats)+'</p></div><div class="jrStats">'+ABILITY_KEYS.map(k=>'<span>'+STAT_NAMES[k]+' '+m.stats[k]+'</span>').join('')+'</div>'+Object.entries(m.races).map(([k,v])=>'<p>第'+k.slice(3)+'大会：'+v.score.toLocaleString()+' PTS '+(v.passed?'突破':'未達')+'</p>').join('')+'<button class="option" id="jrRosterBack">保存選手へ戻る</button>');$('jrRosterBack').onclick=()=>savedAthleteScreen();});
 document.querySelectorAll('.rosterDelete').forEach(btn=>btn.onclick=async()=>{if(!await GameDialog405.ask('保存選手の削除','この保存選手を削除しますか？ JET図鑑と過去の最高記録は残ります。','削除する',true)||!btn.isConnected)return;jetBookSync();collectJETRankRecords();const a=rosterRead();const ix=Number(btn.dataset.index);if(!a[ix]||JSON.stringify(a[ix])!==JSON.stringify(all[ix])){savedAthleteScreen(offer);return}a.splice(ix,1);if(rosterWrite(a))savedAthleteScreen();else alert('削除を保存できませんでした。');});
}
function saveMenu(){
 const saved=(()=>{try{return JSON.parse(localStorage.getItem(MANUAL_SAVE_KEY)||'null')}catch(e){return null}})();
 const label=saved?'WEEK '+saved.day+' / '+(saved.characterName||'タコ民'):'まだセーブされていません';
 open('💾 中断・セーブ・再開',
 '<div class="notice">育成データとOCTOは別々に保存されます。OCTOはゲームの街と共通です。育成データを戻してもOCTOは戻りません。</div>'+
 '<p class="saveSummary">保存データ：<b>'+escapeCardText(label)+'</b></p>'+
 '<p class="saveSummary">共通OCTO残高：<b>'+sharedOctoRead().toLocaleString()+' OCTO</b></p>'+
 '<div class="pauseTiles"><button class="option saveAction" id="saveNow"><span aria-hidden="true">💾</span><b>セーブ</b><small>今の育成を保存</small></button>'+
 '<button class="option saveAction" id="loadNow" '+(!saved?'disabled':'')+'><span aria-hidden="true">↶</span><b>保存データから再開</b><small>保存した週に戻る</small></button>'+
 '<button class="option saveAction" id="goTown"><span aria-hidden="true">🏘️</span><b>ゲームの街へ</b><small>OCTOを稼ぐ</small></button><button class="option saveAction" id="pauseTitle"><span aria-hidden="true">🏰</span><b>タイトルへ戻る</b><small>セーブして終了</small></button></div>'+
 '<p class="sub">街で獲得したOCTOを使用できます。育成中に獲得・消費したOCTOも街に反映されます。</p>');
 $('pauseTitle').onclick=()=>{if(state.eventPending||window.__jetPending||window.__gachaPractice)return;try{localStorage.setItem(MANUAL_SAVE_KEY,JSON.stringify(state));save();close();chronicleShowTitle();}catch(e){alert('保存に失敗したためタイトルへ移動しませんでした。')}};
 $('saveNow').onclick=()=>{try{localStorage.setItem(MANUAL_SAVE_KEY,JSON.stringify(state));save();close();msg('💾 育成をセーブしたたこ！');render()}catch(e){alert('保存できませんでした。ブラウザの保存設定・容量を確認してください。')}};
 $('goTown').onclick=()=>{try{localStorage.setItem(MANUAL_SAVE_KEY,JSON.stringify(state));save();location.href=TOWN_URL}catch(e){alert('保存に失敗したため移動しませんでした。')}};
 if(saved)$('loadNow').onclick=async()=>{
 if(!await GameDialog405.ask('育成の再開','保存した週から育成を再開しますか？ 現在の育成進行は保存時点に戻ります。OCTO残高と共通図鑑は戻りません。','再開する')||!$('loadNow'))return;
 if(!chronicleBookEnsure()||!chronicleBookEnsure(saved)){alert('共通図鑑への登録に失敗したため、育成データを変更していません。');return;}
 state=attachSharedOcto(JSON.parse(JSON.stringify(saved)));delete state.gender;delete state.ageGroup;
 state.eventPending=false;
 save();close();render();msg('💾 続きから再開！');
 resumeWeeklyEvents();
 };
}
$('saveGame').onclick=saveMenu;
async function chroniclePlayOpening(){
 if(chronicleStarting)return;const old=chronicleContinueData(),dialog=$('chronicleNewDialog');
 if(!old||(old===state&&latestFailedJET())){chronicleStartOpening();return;}
 if(dialog.open)return;
 $('chronicleNewCurrent').textContent=(old.characterName||'育成準備中')+' / WEEK '+String(old.day).padStart(2,'0');
 if(typeof dialog.showModal==='function'){dialog.showModal();$('chronicleNewCancel').focus();}
 else if(await GameDialog405.ask('新しい育成','新しく育成を始めますか？ 現在の育成は終了します。図鑑・ランキング・OCTOは引き継ぎます。','始める',true))chronicleStartOpening();
}
function showTakoyakiPackOpening(){
 const p=pendingTakoyakiPack();if(!p)return;
 if(!chronicleBookEnsure()){chronicleBookRetry(p);return;}
 save();
 const engine=window.TakoyakiPackOpening;
 const fallback=()=>{if(pendingTakoyakiPack()!==p)return;if(p.done){finishTakoyakiPackOpening(p);return;}p.opened=true;save();revealTakoyakiPack();};
 if(!engine||typeof engine.mount!=='function'){fallback();return;}
 p.index=Math.max(0,Math.min(2,Math.floor(Number(p.index)||0)));
 const cards=p.items.map(item=>{const c=CARDS.find(x=>x.id===item.id);return {id:item.id,name:c?c.name:item.id,rarity:c?c.rarity:'',img:c?cardActualImage(c):'',count:item.count};});
 open('🎴 第2弾トレカ パック開封','<div id="takoyakiPackOpening"></div>');
 $('closePanel').style.display='none';
 const host=$('takoyakiPackOpening');
 try{
  engine.mount(host,{receipt:p,cards,onSave:save,onDone:()=>finishTakoyakiPackOpening(p),
   isValid:()=>pendingTakoyakiPack()===p&&host.isConnected,
   onImageSetup:async c=>{const u=await GameDialog405.url(c.id+' の公開画像URLを入力');if(!u||!/^https?:\/\//.test(u))return '';try{let m={};try{m=JSON.parse(localStorage.getItem(CARD_IMAGE_KEY)||'{}')||{}}catch(_){}m[c.id]=u;localStorage.setItem(CARD_IMAGE_KEY,JSON.stringify(m));return u;}catch(_){return '';}}
  });
 }catch(e){console.error('Pack opening animation failed',e);fallback();}
}
function revealTakoyakiPack(){
 const p=pendingTakoyakiPack();if(!p||!p.opened)return;
 const ix=Math.max(0,Math.min(2,Math.floor(Number(p.index)||0))),item=p.items[ix],c=CARDS.find(x=>x.id===item.id);
 const safe=escapeCardText;
 const body=c?'<div class="revealcard '+safe(c.rarity)+'"><div class="rarityflash">'+safe(c.rarity)+'</div><img id="cardImg" alt="'+safe(c.name)+'" src="'+safe(cardActualImage(c))+'"><div class="fallback" id="cardFallback" hidden></div></div><div class="revealname"><b>'+(item.count>1?'ダブり ×'+item.count:'✨ NEW!')+'</b><h3>'+safe(c.name)+'</h3><p>'+safe(c.id)+' / '+safe(c.rarity)+'</p></div>':'<p class="notice">'+safe(item.id)+' を獲得しました。</p>';
 open('🎴 '+(ix+1)+' / 3 枚目',body+'<button class="option gachaGo" id="revealNext">'+(ix===2?'開封結果を閉じる':'次のカードをめくる ▶')+'</button>');
 $('closePanel').style.display='none';
 if(c){
  const img=$('cardImg'),fallback=$('cardFallback');
  const missing=()=>{img.style.display='none';fallback.hidden=false;fallback.innerHTML='🖼️ 画像未登録<br><small>'+safe(c.id)+'<br>'+safe(c.name)+'</small><button class="cardImageSetup" id="setCardImage">画像URLを設定</button>';$('setCardImage').onclick=async()=>{const u=await GameDialog405.url(c.id+' の公開画像URLを入力');if(u&&/^https?:\/\//.test(u)){let m={};try{m=JSON.parse(localStorage.getItem(CARD_IMAGE_KEY)||'{}')}catch(_){}m[c.id]=u;localStorage.setItem(CARD_IMAGE_KEY,JSON.stringify(m));img.style.display='block';fallback.hidden=true;img.src=u;}};};
  img.onerror=missing;if(!cardActualImage(c)||(img.complete&&!img.naturalWidth))missing();
 }
 $('revealNext').onclick=()=>{if(pendingTakoyakiPack()!==p||p.index!==ix)return;if(ix<2){p.index=ix+1;save();revealTakoyakiPack();return;}state.eventDone=true;state.eventPending=false;delete state.pendingTakoyakiPack;state.log.unshift('WEEK '+state.day+' 第2弾トレカ1パック購入（500 OCTO）');save();close();render();msg('新しいカードを3枚手に入れた！ 共通図鑑にも登録したよ！');};
}


function showCustomCardResult(payload){const {title,meta,image,reward,score,tier,gain,effect}=payload;open('🎴 クリエイターズカード完成！','<div class="customCardFinal"><img id="customFinalImg" src="'+image+'" alt="完成したトレカ"><div class="customCardFacts"><b>'+escapeCardText(title)+'</b><p>制作番号：'+escapeCardText(meta.number||'未設定')+'</p><p>レアリティ：'+meta.rarity+' ／ '+meta.attribute+'属性</p><p>攻撃 '+meta.attack+' ／ 防御 '+meta.defense+'</p><p>✨ '+escapeCardText(meta.skill)+'</p><div class="customScoreHero"><small>🐙 たこぴの採点</small><strong>'+score+'<em> / 100 点</em></strong><span>'+tier+'</span></div><div class="takopiReview"><b>🐙 たこぴの総評</b><p>'+escapeCardText(payload.review||'')+'</p></div><p>💰 獲得OCTO（受取済み）：'+reward.toLocaleString()+' OCTO</p><p>📈 '+effect+' +'+gain+'</p></div><div class="cardQuickActions"><button type="button" id="quickSaveCard">📥 画像を保存</button><button type="button" id="quickShareCard">𝕏 投稿する</button></div><button class="option" id="saveCustomCard">📥 完成カードを画像保存</button><button class="option" id="shareCustomCard">𝕏 投稿する（文章をセット）</button><p style="font-size:12px;color:#7a5a34">※ Xへ画像を添付するには、先にカード画像を保存して投稿画面で選択してください。</p><div id="shareFallback" style="display:none;font-size:12px;background:#fff1d1;padding:9px;border-radius:9px">Xが開かない場合は、下のボタンで投稿文をコピーしてXアプリに貼り付けてください。<button type="button" id="copyCustomPost" style="margin-top:6px;padding:8px;border-radius:8px">📋 投稿文をコピー</button></div><button class="option" id="confirmShareCard">🎁 投稿したのでボーナスを受け取る（自己申告・1枚1回）</button><button class="option" id="customDone">🌟 育成に戻る ▶</button></div>');$('panel').classList.add('cardResultPanel');$('panel').scrollTop=0;document.body.classList.add('showingCardResult');$('closePanel').style.display='none';$('saveCustomCard').onclick=()=>{const a=document.createElement('a');a.href=image;a.download='takoyaki-card-'+Date.now()+'.jpg';document.body.appendChild(a);a.click();a.remove()};$('shareCustomCard').onclick=()=>{const post=customCardShareText(title,score);(()=>{const url='https://x.com/intent/post?text='+encodeURIComponent(post);const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';document.body.appendChild(a);a.click();a.remove();const fallback=$('shareFallback');if(fallback)fallback.style.display='block'})()};$('copyCustomPost').onclick=async()=>{const post=customCardShareText(title,score);try{await navigator.clipboard.writeText(post);alert('投稿文をコピーしました')}catch(e){await GameDialog405.copy('この文章をコピーしてください',post)}};$('confirmShareCard').onclick=()=>{const card=Array.isArray(state.madeCards)?state.madeCards.find(c=>c.image===image):null;if(!card){alert('カード保存後にもう一度お試しください');return}if(card.shareBonusClaimed){alert('このカードのボーナスは受取済みです');return}card.shareBonusClaimed=true;const bonus=3;state.stats.tech=Math.min(999,state.stats.tech+bonus);save();$('confirmShareCard').disabled=true;$('confirmShareCard').textContent='✅ 技術 +3 受取済み';alert('技術 +3！ ※投稿確認は行わないサンプル仕様です')};$('quickSaveCard').onclick=()=>$('saveCustomCard').click();$('quickShareCard').onclick=()=>$('shareCustomCard').click();$('customDone').onclick=()=>{document.body.classList.remove('showingCardResult');close();render()}}