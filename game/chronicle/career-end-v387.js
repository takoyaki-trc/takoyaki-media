// Loaded after the JET host. Keep settlement and scoring in the original handlers.
(()=>{
 const rent=rentEvent, results=showJETChallengeResults, scene=showJETFailureEnding;
 const title=chronicleShowTitle, resume=chronicleContinue;
 let active=null;
 const failed=()=>state.evicted||(!state.jetEndingPending&&!!latestFailedJET());
 function lockFinished(){
  if(!failed())return;
  $('chronicleContinue').disabled=true;
  $('chronicleSaveNote').textContent='WEEK '+state.day+' 育成終了 ／ はじめから挑戦しよう';
 }
 chronicleShowTitle=function(){title();lockFinished()};
 chronicleContinue=function(){if(!failed())return resume();lockFinished()};
 function end(eviction){
  if(active)return true;
  const owner=state;
  close();
  const layer=document.createElement('div');
  active=layer;
  layer.id='jetEndingOverlay';
  layer.setAttribute('role','dialog');
  layer.setAttribute('aria-modal','true');
  layer.style.cssText='position:fixed;inset:0;z-index:2147483646;background:#100e1a;overflow:auto';
  const model={week:owner.day,name:owner.characterName||'タコ民',characterId:owner.characterId,
   portrait:portrait(),room:ROOMS.find(r=>r.id===owner.roomId)?.url||''};
  layer.innerHTML=jetEndingSceneHTML(model);
  const set=(q,s)=>layer.querySelector(q).textContent=s;
  if(eviction){
   set('.jeIntro small','タコ民クロニクル ／ ENDING');
   set('.jeIntro h1','最後の引っ越し');
   set('.jeIntro span','家賃を払えず、部屋を出る日が来た。');
   set('.jeDialogue p','鍵は返したよ。……もう一回だけ、部屋を見てもいい？');
   set('.jeNarration','荷物は段ボールひとつ。思い出だけは、入りきらなかった。');
  }
  const btn=layer.querySelector('#jeShowRecord');
  document.body.appendChild(layer);
  const app=document.querySelector('.app');
  app.inert=true;
  let left=12;
  const label=()=>btn.textContent='トップへ戻る（あと'+left+'秒）';
  function finish(){
   if(active!==layer)return;
   clearInterval(timer);active=null;layer.remove();
   if(state!==owner){app.inert=!!window.__chronicleTitleActive;return}
   owner.jetEndingPending=false;
   try{save()}finally{chronicleShowTitle();window.scrollTo(0,0)}
  }
  label();btn.onclick=finish;
  const timer=setInterval(()=>{if(--left<=0)finish();else label()},1000);
  return true;
 }
 rentEvent=function(){
  if(state.evicted||state.rentPaidWeeks.includes(state.day))return;
  rent();
  const room=ROOMS.find(r=>r.id===state.roomId);
  if(state.octo>=RENT[room?.rarity||'N'])return;
  // Use the existing eviction branch, including its save and week log.
  $('rentAction').click();
  if(state.evicted)end(true);
 };
 const lost=idx=>{
  const r=readJETChallenge(idx),m=jetChallengeSummary(r.attempts,JET_SCORE_TARGETS[idx]);
  return m.complete.length===JET_MAX_ATTEMPTS&&!m.passed;
 };
 showJETChallengeResults=function(idx,name,required){
  if(!state.careerEnded&&lost(idx)){
   finalizeJETChallenge(idx,name,required);
   if(state.careerEnded)return;
  }
  return results(idx,name,required);
 };
 // Non-iOS devices normally wait for another tap after the frame saves the result.
 window.addEventListener('message',e=>{
  const t=window.__jetPending;
  if(!t||t.practice||e.data?.type!=='takoyaki-jet-result-ready'||t.result!==e.data||
     e.source!==$('dxGameFrame')?.contentWindow||t.attempt!==JET_MAX_ATTEMPTS)return;
  try{if(!lost(t.idx))return}catch{return}
  acceptJETResult(t,t.result);
 });
 showJETFailureEnding=function(){
  if(state.jetEndingPending&&latestFailedJET())return end(false);
  return scene();
 };
 window.addEventListener('DOMContentLoaded',lockFinished,{once:true});
})();