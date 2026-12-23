/* Quest activity bridge: local-career training remains client-reported. */
(function(g){"use strict";
 const KEY="takomin_quest_activity_queue_v1",api="https://takomin-chronicle-api.japan47pixel.workers.dev/pilot/tower-quests";
 const today=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,10);
 const read=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(x)?x.filter(e=>e?.date===today()):[]}catch{return []}};
 const save=x=>{try{localStorage.setItem(KEY,JSON.stringify(x.slice(-80)))}catch{}};
 const key=x=>x.kind==="market"?"market:"+x.date:"train:"+x.career+":"+x.week;
 let flushing=null;
 async function flush(){if(flushing)return flushing;if(!read().length)return;flushing=(async()=>{
  if(!read().length)return;const session=g.CreatorCardSession;if(!session)return;
  try{const token=session.get()||(await session.ensure()).token;if(!token)return;
   for(const e of read()){
    const r=await fetch(api,{method:"POST",cache:"no-store",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({action:"activity",...e})});
    if(r.ok||r.status===400||r.status===409)save(read().filter(x=>key(x)!==key(e)));else break;
   }
  }catch{} 
 })().finally(()=>{flushing=null});return flushing}
 function record(kind,extra={}){const e={kind,date:today(),...extra},items=read();if(!items.some(x=>key(x)===key(e)))save([...items,e]);void flush()}
 g.QuestActivity={flush,record};
 // Called after the classic-script training implementation has saved this week's action.
 if(typeof g.trainingScene==="function"){
  const original=g.trainingScene;g.trainingScene=function(...args){
   const s=typeof state!=="undefined"?state:null,eligible=s&&!s.done&&!s.eventPending&&!s.careerEnded&&s.setup==="ready",career=s?.sponsorCareerId,week=s?.day;
   const result=original.apply(this,args);
   if(eligible&&s.done&&typeof career==="string"&&Number.isInteger(week))record("train",{career,week});
   return result;
  };
 }
 if(/\/market-preview\.html$/.test(location.pathname))record("market");
 else void flush();
 g.addEventListener("online",()=>void flush());
 g.addEventListener("pageshow",()=>void flush());
})(globalThis);
