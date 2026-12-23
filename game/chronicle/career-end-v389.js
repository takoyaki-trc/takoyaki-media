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
  const model={week:owner.day,name:owner.characterName||'タコ民',characterId:owner.characterId,
   portrait:portrait(),room:ROOMS.find(r=>r.id===owner.roomId)?.url||''};
  active=owner;
  return playCareerEnding389(model,eviction,()=>{
   active=null;
   if(state!==owner){document.querySelector('.app').inert=!!window.__chronicleTitleActive;return}
   owner.jetEndingPending=false;
   try{save()}finally{chronicleShowTitle();window.scrollTo(0,0)}
  });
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