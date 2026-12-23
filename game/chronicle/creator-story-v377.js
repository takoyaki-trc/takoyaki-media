// Loaded after core, replacing only the drawing completion handler.
async function writeCreatorStory(raw,title,rarity){
 const api="https://takomin-chronicle-api.japan47pixel.workers.dev/creator-ai";
 const controller=new AbortController(),signal=controller.signal;
 let timer;
 try{
  timer=setTimeout(()=>controller.abort(),2200);
  const status=await fetch(api,{signal,cache:"no-store"});
  if(!status.ok||!(await status.json()).ok)return null;
  clearTimeout(timer);
  if(!window.confirm("AIでこの絵だけの物語を作りますか？\n絵の縮小版・カード名・レアリティをCloudflare Workers AIに送信します。個人情報は入れないでください。\nキャンセルで通常の文章を使います。採点や報酬は同じです。"))return null;
  return await Promise.race([new Promise(resolve=>{timer=setTimeout(()=>{controller.abort();resolve(null)},11000)}),(async()=>{
   const session=window.CreatorCardSession;
   if(!session)return null;
   const token=session.get()||(await session.ensure()).token;
   const img=new Image();img.src=raw;await img.decode();
   const c=document.createElement("canvas");c.width=256;c.height=182;
   const ctx=c.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,256,182);
   ctx.drawImage(img,0,0,256,182);
   const image=c.toDataURL("image/png").split(",")[1];
   const r=await fetch(api,{method:"POST",signal,cache:"no-store",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({title,rarity,image})});
   if(!r.ok)return null;
   const {ok,card}=await r.json();
   return ok&&card&&["attribute","skill","effect","sideEffect","flavor","ownerQuote","review"].every(k=>typeof card[k]==="string"&&card[k].trim())?card:null;
  })()]);
 }catch{return null}finally{clearTimeout(timer)}
}
function judgeDrawing(){
 const button=$('bakeCard');
 if(!button||button.disabled)return;
 if(drawStrokes<2){$('makerInfo').textContent='⚠️ もう少し描いてから完成してね（2ストローク以上）';return}
 button.disabled=true;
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
 showTakopiScoreTyping(score,()=>{const meta=customCardRoll(payload.title||'');const writing=writeCreatorStory(rawArt,cardTitle,meta.rarity);
 showCardBakeReveal(meta,async()=>{
  const story=await writing;
  if(state!==owner||state.day!==week)return;
  if(story){
   const {attribute,skill,effect:skillEffect,sideEffect,flavor,ownerQuote,review}=story;
   Object.assign(meta,{attribute,skill,skillEffect,sideEffect,flavor,ownerQuote});
   payload.review=review;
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
  showCustomCardResult({...payload,meta,image:cardImage});jrAttachCardPublish({...payload,meta,image:cardImage});
 });});
}