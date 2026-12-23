const creatorPrefs378=(()=>{
 const key='takomin.story.choice.v1';
 let choice='';
 try{const saved=localStorage.getItem(key);if(['ai','normal'].includes(saved))choice=saved}catch{}
 function install(){
  const bake=document.getElementById('bakeCard');
  if(!bake||document.getElementById('storyChoice378'))return;
  const el=document.createElement('details');
  el.id='storyChoice378';el.className='cc378';el.open=!choice;
  el.innerHTML='<summary></summary><p>AI生成では、絵の縮小版・カード名・レアリティをCloudflare Workers AIに送り、物語や総評を作ります。個人情報は入れないでください。</p><p>通常生成ではAIに送りません。どちらも採点・報酬は同じです。AIが使えないときは通常生成になります。</p><div><button type="button" data-mode="ai">AI生成を使う</button><button type="button" data-mode="normal">通常生成を使う</button></div><small>選択はこのブラウザに保存します。</small>';
  const refresh=()=>{
   el.querySelector('summary').textContent=choice?'⚙ 文章設定　'+(choice==='ai'?'AI生成':'通常生成')+'（変更）':'🐙 物語の作り方を選んでね';
   bake.disabled=!choice;
   el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===choice)));
  };
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   choice=b.dataset.mode;
   try{localStorage.setItem(key,choice)}catch{el.querySelector('small').textContent='今回はこの画面を閉じるまで有効です。'}
   refresh();el.open=false;bake.focus({preventScroll:true});
  });
  bake.before(el);refresh();
 }
 const panel=document.getElementById('panel');
 if(panel)new MutationObserver(install).observe(panel,{childList:true,subtree:true});
 install();
 return ()=>choice;
})();
function creatorResult378(story,reason){
 formatTakopi382(document.querySelector('.takopiReview p'));
 const where=document.querySelector('.customCardFacts');
 if(!where)return;
 const note=document.createElement('div');note.className='cc378 ccStatus378';
 note.textContent=story?storyLabel381(story):('通常生成'+(reason?' ・ '+reason:''));
 where.prepend(note);
}
// Loaded after core, replacing only the drawing completion handler.
async function writeCreatorStory(raw,title,rarity,info){
 if(creatorPrefs378()!=='ai')return null;
 info.reason='通信エラー';
 const api="https://takomin-chronicle-api.japan47pixel.workers.dev/creator-ai";
 const controller=new AbortController(),signal=controller.signal;
 let timer;
 try{
  timer=setTimeout(()=>controller.abort(),5000);
  const status=await fetch(api,{signal,cache:"no-store"});
  if(!status.ok)return null;
  const ready=await status.json();
  if(!ready.ok){info.reason=ready.reason==='limit'?'本日のAI枠終了':'AI休止中';return null;}
  clearTimeout(timer);
  return await Promise.race([new Promise(resolve=>{timer=setTimeout(()=>{info.reason="AI応答待ち時間超過";controller.abort();resolve(null)},60000)}),(async()=>{
   const session=window.CreatorCardSession;
   info.reason='端末認証エラー';
   if(!session)return null;
   const token=session.get()||(await session.ensure()).token;
   info.reason='画像変換エラー';
   const img=new Image();img.src=raw;await img.decode();
   const c=document.createElement("canvas");c.width=256;c.height=182;
   const ctx=c.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,256,182);
   ctx.drawImage(img,0,0,256,182);
   const image=c.toDataURL("image/png").split(",")[1];
   info.reason='AI通信エラー';
   const r=await fetch(api,{method:"POST",signal,cache:"no-store",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({title,rarity,image})});
   if(!r.ok)return null;
   const {ok,card,reason}=await r.json();
   info.reason=({limit:'AI利用上限',auth:'端末認証エラー',input:'送信データを確認',model:'AI応答エラー',format:'生成文の形式エラー',unreadable:'AIの返答を読み取れません',language:'日本語の回答なし',incomplete:'AIの文章が不足',safety:'内容確認で除外',service:'サーバー処理エラー'})[reason]||'生成文の確認エラー';
   if(!ok||!card)return null;
   const fields=['skill','effect','sideEffect','flavor','ownerQuote','review','attribute'];
   const usable=Object.fromEntries(fields.filter(k=>typeof card[k]==='string'&&card[k].trim()).map(k=>[k,card[k]]));
   return usable.flavor||usable.skill||usable.review||usable.ownerQuote?usable:null;
  })()]);
 }catch{return null}finally{clearTimeout(timer)}
}
function judgeDrawing(){
 const button=$('bakeCard');
 if(!button||button.disabled)return;
 if(drawStrokes<2){$('makerInfo').textContent='⚠️ もう少し描いてから完成してね（2ストローク以上）';return}
 if(!creatorPrefs378()){const el=$('storyChoice378');if(el)el.open=true;return}
 button.disabled=true;
 const info={reason:''};
 $('storyChoice378')?.querySelectorAll('button').forEach(b=>b.disabled=true);
 const owner=state,week=state.day;
 const topic=assignedCardTopic||CARD_TOPICS[0];
 const effect=CARD_EFFECTS[Math.abs((state.day*17+(state.characterId||'').length))%CARD_EFFECTS.length];
 const cardTitle=(pendingCustomCardTitle.trim()||'無題のトレカ').slice(0,24);
 let evaluation;
 try{evaluation=themeDrawingScore(topic)}catch(e){evaluation={score:Math.min(45,Math.round(drawStrokes*2)),colorMatch:0,coverage:0,structure:0}}
 const score=Number.isFinite(evaluation.score)?evaluation.score:0;
 const tier=score>=88?'大ヒット':score>=72?'ヒット':score>=48?'普通':score>=23?'イマイチ':'失敗';
 const reward=drawCardSalePrice(score);
 const review=takopiCardReview(score,tier,reward);
 const key={'スピード':'speed','パワー':'power','技術':'tech','持久力':'stamina','根性':'guts'}[effect]||'tech';
 const cardBase=tier==='大ヒット'?20:tier==='ヒット'?14:tier==='普通'?8:tier==='イマイチ'?4:0;const gain=cardBase?trainingGain(cardBase,key):0;
 let thumbSrc='';
 try{const thumb=document.createElement('canvas');thumb.width=140;thumb.height=100;thumb.getContext('2d').drawImage(drawCanvas,0,0,140,100);thumbSrc=thumb.toDataURL('image/jpeg',.65)}catch(e){}
 const rawArt=drawCanvas.toDataURL('image/png');
 const payload={title:cardTitle,reward,score,tier,gain,effect,review:takopiDetailedReview(score,tier,reward,evaluation,topic,cardTitle)};
 showTakopiScoreTyping(score,()=>{const meta=customCardRoll(payload.title||'');const aiStart=performance.now();const writing=writeCreatorStory(rawArt,cardTitle,meta.rarity,info);
 showCardBakeReveal(meta,async()=>{
  let game=null;
  const launch=setTimeout(()=>{
   if(state!==owner||state.day!==week||!window.TakoGriddle)return;
   try{game=window.TakoGriddle.start(false)}catch{game=null}
  },350);
  const story=await writing.catch(()=>null).finally(()=>clearTimeout(launch));
  const elapsed=((performance.now()-aiStart)/1000).toFixed(1);
  try{
  if(state!==owner||state.day!==week)return;
  if(!story)shoeStory382(meta,cardTitle);
  if(story){
   for(const k of ['skill','sideEffect','flavor','ownerQuote','attribute'])if(story[k])meta[k]=story[k];
   if(story.effect&&story.skill)meta.skillEffect=story.effect;
   if(story.review)payload.review=story.review;
  }
  const createdAt=new Date().toISOString();
  if(window.TakominCollection?.reserveNumber)meta.number=await window.TakominCollection.reserveNumber(createdAt);
  const cardImage=await renderCustomCard(rawArt,cardTitle,meta);
  if(state!==owner||state.day!==week)return;
  state.octo+=reward;state.stats[key]=Math.min(999,state.stats[key]+gain);
  state.eventDone=true;state.eventPending=false;
  if(!Array.isArray(state.madeCards))state.madeCards=[];
  state.madeCards.push({week:state.day,title:cardTitle,topic:topic.name,effect,tier,score,reward,salePrice:reward,review:payload.review,image:cardImage,cardMeta:meta,mode:'オリジナルトレカ',createdAt,creatorName:jetProfile()?.name||'タコ民'});
  const archivePending=window.TakominCollection?.capture(state.madeCards.slice());
  if(state.madeCards.length>12)state.madeCards.shift();
  state.log.unshift('WEEK '+state.day+' クリエイターズカード：'+meta.rarity+' / OCTO +'+reward);
  try{save()}catch(e){}
  if(archivePending)archivePending.then(failed=>{if(failed)console.warn('自作カードの端末保管に失敗：元の育成保存は維持')}).catch(()=>{});
  showCustomCardResult({...payload,meta,image:cardImage});jrAttachCardPublish({...payload,meta,image:cardImage});creatorResult378(story,info.reason);
  const badge=document.querySelector(".ccStatus378");if(badge&&(story||info.reason))badge.textContent+=" ・ "+elapsed+"秒";
  }finally{
   if(game){
    if(state!==owner||state.day!==week)game.close();
    else try{game.finish()}catch{game.close()}
   }
  }
 });});
}
function storyLabel381(story){
 const labels={skill:'技',effect:'効果',sideEffect:'副作用',flavor:'物語',ownerQuote:'店主',review:'総評',attribute:'属性'};
 const keys=Object.keys(labels).filter(k=>story[k]);
 if(keys.length===7)return '✨ AI生成（全7項目）';
 return 'AI生成 '+keys.length+'/7（'+keys.map(k=>labels[k]).join('・')+'）／残りは通常生成';
}