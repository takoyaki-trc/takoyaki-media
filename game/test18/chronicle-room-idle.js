
(function(){
 const room=document.getElementById('room');if(!room)return;
 const ch=room.querySelector('.character');if(!ch)return;
 const mark=document.createElement('span');mark.className='idleMark';mark.setAttribute('aria-hidden','true');room.appendChild(mark);
 // Each character has its own motion preference and a short, quiet visual cue.
 const profiles={'052':['look','bow','✧'],'053':['hop','step','♪'],'054':['hop','look','♪'],'055':['step','look','✧'],'056':['look','bow','…'],'057':['look','hop','!'],'058':['hop','bow','¥'],'059':['step','hop','!'],'060':['look','step','↔'],'061':['bow','look','…'],'062':['hop','bow','3'],'063':['look','bow','◦'],'064':['step','hop','♪'],'065':['bow','look','!'],'066':['look','bow','↶'],'067':['look','step','◦'],'068':['bow','step','✧'],'069':['hop','bow','♥'],'070':['bow','look','…'],'071':['step','step','✧'],'072':['hop','hop','✦']};
 let timer=0,finish=0,last='',seq=0;
 function eligible(){return !window.__chronicleTitleActive&&typeof state!=='undefined'&&!!state.characterId&&state.setup==='ready'&&!state.careerEnded&&!state.evicted&&!state.eventPending&&!room.classList.contains('training')&&!room.classList.contains('event')&&!room.classList.contains('awakening')&&!document.hidden&&document.getElementById('overlay')?.classList.contains('hidden')&&!window.__jetPending&&!window.__gachaPractice;}
 function schedule(first=false,retry=false){clearTimeout(timer);timer=setTimeout(act,retry?1200+Math.random()*800:first?1200+Math.random()*1000:5000+Math.random()*4000);}
 function reset(){clearTimeout(finish);room.dataset.motion='idle';mark.textContent='';if(typeof state!=='undefined'&&state.characterId&&isSCR(state.characterId)){const normal=SCR_POSES[state.characterId.slice(-3)]?.[0];if(normal)ch.src=normal;}delete room.dataset.scrAct;}
 function act(){if(!eligible()){clearTimeout(timer);delete room.dataset.idle;reset();return;}if(room.dataset.peek||room.dataset.talk){schedule(false,true);return;}reset();if(state.hp<=maxTrainingHP()*.3){room.dataset.motion='rest';schedule();return;}const profile=profiles[String(state.characterId).slice(-3)]||['look','hop','✧'];const small=state.personality==='quick'||state.personality==='curious'?'shuffle':state.personality==='relaxed'||state.personality==='grace'?'sway':'stretch';const move=seq++%3;room.dataset.motion=move===2?small:profile[move];mark.textContent=profile[2];if(isSCR(state.characterId)){const alt=SCR_POSES[state.characterId.slice(-3)]?.[1];if(alt){ch.src=alt;room.dataset.scrAct=state.characterId.slice(-3);}}finish=setTimeout(reset,2300);schedule();}
 function sync(){if(!eligible()){clearTimeout(timer);if(room.dataset.idle!==undefined){delete room.dataset.idle;reset();}return;}const key=[state.sponsorCareerId,state.characterId].join(':');if(last!==key||room.dataset.idle===undefined){last=key;seq=0;room.dataset.idle=state.characterId;reset();schedule(true);}if(state.hp<=maxTrainingHP()*.3&&room.dataset.motion!=='rest'){reset();room.dataset.motion='rest';}else if(state.hp>maxTrainingHP()*.3&&room.dataset.motion==='rest'){reset();schedule();}}
 setInterval(sync,500);document.addEventListener('visibilitychange',sync);
 // Character taps are handled by the room conversation controller.
 sync();
})();
