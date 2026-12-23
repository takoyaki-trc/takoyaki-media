'use strict';
/* AUTO never reads the face-down opponent deck. All turns use the normal play/next path. */
(function(g){
 let timer=0;
 function choose(deck,used,myHP,myMax,cpuHP,cpuMax){
  const defensive=myHP/Math.max(1,myMax)<=.35,finishing=cpuHP/Math.max(1,cpuMax)<=.25;
  const atkWeight=defensive?.35:finishing?.70:.55;
  let pick=null,score=-Infinity;for(const card of deck){if(used.has(card.id))continue;const value=(Number(card.atk)||0)*atkWeight+(Number(card.def)||0)*(1-atkWeight);if(value>score){score=value;pick=card}}return pick;
 }
 function clear(){clearTimeout(timer);timer=0}
 function refresh(b){
  clear();const btn=document.getElementById('battleAuto');if(!btn)return;
  const enabled=!!b?.auto&&!b?.done;btn.setAttribute('aria-pressed',String(enabled));btn.textContent=enabled?'AUTO ON':'AUTO OFF';btn.disabled=!b?.started||!!b?.done;
  if(!enabled||!b.started||b.resolving||document.hidden||document.getElementById('rulesDialog')?.open)return;
  timer=setTimeout(()=>{
   timer=0;if(game!==b||!b.auto||!b.started||b.done||b.resolving||document.hidden||document.getElementById('rulesDialog')?.open)return;
   if(b.resolved){next();return}
   const card=choose(b.deck,b.used,b.myHP,b.myMax,b.cpuHP,b.cpuMax);if(!card){b.auto=false;refresh(b);return}
   b.active=card.id;play();
  },b.resolved?850:700);
 }
 function toggle(){if(!game?.started||game.done)return;game.auto=!game.auto;refresh(game)}
 function stop(b=game){if(!b)return;b.auto=false;refresh(b)}
 document.addEventListener('visibilitychange',()=>refresh(game));g.addEventListener('pagehide',clear);
 document.getElementById('rulesDialog')?.addEventListener('close',()=>refresh(game));
 g.BattleAuto={choose,refresh,toggle,stop,clear};
})(globalThis);
