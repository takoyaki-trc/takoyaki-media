/* v4.55 – room visitor presentation; progression and rewards stay in chronicle-core.js. */
(function(){
 'use strict';
 let visit=null;
 const $=id=>document.getElementById(id);
 const motion=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const node=(tag,cls,value)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(value!=null)el.textContent=value;return el;};
 function later(v,ms,fn){setTimeout(()=>{if(visit===v)fn();},motion()?Math.min(ms,80):ms);}
 function scroll(v){if(!document.hidden)v.room.scrollIntoView({block:'start',behavior:'auto'});}
 function release(v){
  v.room.classList.remove('rv455');v.sprite.remove();v.mark.remove();v.panel.remove();
  for(const [el,old] of v.locked)el.inert=old;
  document.body.classList.remove('rv455Active');
  if(visit===v)visit=null;
 }
 function speak(v,name,line,reply){
  v.speaker.textContent=name;v.line.textContent=line;
  v.reply.hidden=!reply;v.reply.textContent=reply? v.owner+'：'+reply:'';
 }
 function begin({npc,title,line,reply,owner,action,ready,knock}){
  if(visit)return true;
  const room=$('room');if(!room||!room.parentElement||!npc?.url)return false;
  const sprite=node('div','rv455Visitor'+(String(npc.id||'').startsWith('SCR-')?' rv487Secret':'') );const img=node('img','rv455Guest');img.src=npc.url;img.alt=npc.name;img.draggable=false;
  const tag=node('span','rv455Name',npc.name);sprite.append(img,tag);
  const mark=node('div','rv455Knock','コンコン！');mark.setAttribute('aria-hidden','true');
  const panel=node('section','rv455Panel');panel.setAttribute('aria-label','訪問イベント');
  const head=node('div','rv455Head','！ 訪問イベント ／ '+title);
  const talk=node('div','rv455Talk');talk.setAttribute('aria-live','polite');
  const speaker=node('b','rv455Speaker','玄関');const words=node('p','rv455Line','コンコン……');const answer=node('p','rv455Reply');answer.hidden=true;
  talk.append(speaker,words,answer);
  const actions=node('div','rv455Actions');panel.append(head,talk,actions);
  const locked=[...room.parentElement.children].filter(el=>el!==room).map(el=>[el,el.inert]);
  const v={room,sprite,mark,panel,speaker,line:words,reply:answer,owner,npc,actions,locked,phase:'knock'};
  visit=v;
  try{
   room.classList.add('rv455');room.append(sprite,mark);room.after(panel);
   for(const [el] of locked)el.inert=true;
   document.body.classList.add('rv455Active');
   const start=()=>{
    if(visit!==v)return;
    if($('sleepCurtain')?.classList.contains('active')){setTimeout(start,120);return;}
    scroll(v);try{knock?.();}catch(e){}
    later(v,620,()=>{
     mark.hidden=true;sprite.classList.add('arrive');v.phase='arrive';
     speak(v,npc.name,'おじゃましまーす！');
     later(v,850,()=>{
      v.phase='dialogue';speak(v,npc.name,line,reply);
      if(action){
       const button=node('button','option rv455Go',action);button.type='button';actions.append(button);
       button.onclick=()=>{if(visit!==v||v.phase!=='dialogue')return;v.phase='game';button.disabled=true;ready();};
      }else{v.phase='choices';ready();}
     });
    });
   };
   start();return true;
  }catch(error){console.warn('Room visitor presentation:',error);release(v);return false;}
 }
 function choices(){return visit?.phase==='choices'?visit.actions:null;}
 function result(){if(visit){visit.phase='result';visit.actions.replaceChildren();}}
 function finish(line,done){
  const v=visit;if(!v)return false;if(v.phase==='leaving')return true;
  v.phase='leaving';v.actions.replaceChildren();speak(v,v.npc.name,line);
  scroll(v);
  later(v,1000,()=>{v.sprite.classList.add('depart');later(v,820,()=>{release(v);done();});});
  return true;
 }
 function cancel(){if(visit)release(visit);}
 window.ChronicleRoomVisit=Object.freeze({begin,choices,result,finish,cancel,active:()=>!!visit});
})();
