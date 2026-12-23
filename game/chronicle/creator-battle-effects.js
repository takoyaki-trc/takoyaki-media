'use strict';
/* 立ち絵、全画面カットイン、ダメージ飛翔・HPアニメーション */
function battleArt(t,cls='b-character-art'){
 const display=t.id?t:{...t,art:TRAINERS.find(c=>c.id==='TN-054').art,name:'タコにゃん（練習用）'};
 const pic=portraitNode(display);pic.className=cls;
 if(pic.children[0]?.tagName==='IMG')pic.children[0].loading='eager';
 return pic
}
function mountBattleActors(g){
 for(const [side,t] of [['my',g.trainer],['cpu',g.cpuTrainer]]){
  $(side+'ActorSprite').replaceChildren(battleArt(t));$(side+'ActorName').replaceChildren(node('span','',t.id?t.name:'タコにゃん（練習用）'),node('small','actor-meta',side==='my'?'LV '+arenaLevel()+(t.id?' ／ 育成 '+t.grade:' ／ 練習用'):'CPU '+g.tier.name+' ／ '+t.grade))
 }
 hideAttackCutin()
}
function hideAttackCutin(){const el=$('attackCutin');el.hidden=true;el.className='attack-cutin';el.replaceChildren()}
function showAttackCutin(g){
 if(reduceMotion())return;
 const {myAttack,cpuAttack}=g.last.roles,el=$('attackCutin'),both=myAttack&&cpuAttack,defense=!myAttack&&cpuAttack;
 el.className='attack-cutin '+(defense?'defense':both?'double':'attack');
 const panel=node('div','cutin-panel'),copy=node('div','cutin-copy');
 panel.append(node('div','cutin-band'),battleArt(g.trainer,'b-character-art cutin-art cutin-my'));
 if(both)panel.append(battleArt(g.cpuTrainer,'b-character-art cutin-art cutin-cpu'));
 if(defense)copy.append(node('strong','','DEFENSE!'));else copy.append(node('strong','','ATTACK'),node('strong','','CHANCE!'));
 panel.append(copy);el.replaceChildren(panel);el.hidden=false
}
function updateBattleActors(g){
 const l=g.last;
 for(const [side,att,incoming,hpNow] of [['my',l?.roles.myAttack,l?.q,g.myHP],['cpu',l?.roles.cpuAttack,l?.p,g.cpuHP]]){
  const actor=$(side+'Actor'),mark=$(side+'ActorMark');
  actor.className='actor'+(side==='cpu'?' cpu':'');mark.hidden=true;mark.className='actor-mark';mark.textContent='';
  if(g.phase==='charge'){actor.className+=att?' charge':' defend'}
  else if(g.phase==='damage'&&incoming?.attack){
   if(incoming.total>0){actor.className+=' damaged';mark.textContent='−'+incoming.total.toLocaleString('ja-JP')}
   else{actor.className+=' blocked';mark.className+=' guard-mark';mark.textContent='BLOCK!'}
   mark.hidden=false
  }else if(g.done&&hpNow===0){actor.className+=' knocked';mark.className+=' ko-mark';mark.textContent='K.O.';mark.hidden=false}
  else if(g.done&&(side==='my'?g.myHP>g.cpuHP:g.cpuHP>g.myHP))actor.className+=' winner';
 }
}
function reduceMotion(){return !window.matchMedia||window.matchMedia('(prefers-reduced-motion: reduce)').matches}
function pause(ms){return reduceMotion()?Promise.resolve():new Promise(r=>setTimeout(r,ms))}
async function flyDamage(side,damage,g){
 if(!damage||reduceMotion()||game!==g)return;
 const mark=$(side+'ActorMark'),source=!mark.hidden?mark:$(side+'Fighter').querySelector('.result-damage'),target=$(side+'HPBar');
 if(!source||!target||typeof source.getBoundingClientRect!=='function')return;
 const a=source.getBoundingClientRect(),b=target.getBoundingClientRect(),x=a.left+a.width/2,y=a.top+a.height/2,dx=b.left+b.width/2-x,dy=b.top+b.height/2-y;
 const f=node('div','damage-flight','−'+damage.toLocaleString('ja-JP'));f.setAttribute('aria-hidden','true');f.style.left=x+'px';f.style.top=y+'px';document.body.append(f);
 try{if(f.animate){const anim=f.animate([{transform:'translate(-50%,-50%) scale(1.05)',opacity:1},{transform:'translate(calc(-50% + '+dx*.28+'px),calc(-50% + '+dy*.28+'px)) scale(1.15)',opacity:1,offset:.28},{transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(.15)',opacity:.25}],{duration:680,easing:'cubic-bezier(.3,.05,.22,1)',fill:'forwards'});await anim.finished.catch(()=>{})}else await pause(680)}finally{f.remove()}
}
function animateHP(side,from,to,max,g){
 if(game!==g)return Promise.resolve();
 if(from===to||reduceMotion()||typeof requestAnimationFrame!=='function'){hp(side,to,max);return Promise.resolve()}
 const meter=$(side+'HPBar');meter.classList.add('hp-impact');$(side+'HPFill').style.width=(to/max*100)+'%';
 return new Promise(resolve=>{let start;function tick(now){if(game!==g){meter.classList.remove('hp-impact');resolve();return}if(start===undefined)start=now;const t=Math.min(1,(now-start)/420);$(side+'HP').textContent=Math.round(from+(to-from)*t).toLocaleString('ja-JP')+' / '+max.toLocaleString('ja-JP');if(t<1)requestAnimationFrame(tick);else{hp(side,to,max);meter.classList.remove('hp-impact');resolve()}}requestAnimationFrame(tick)})
}
