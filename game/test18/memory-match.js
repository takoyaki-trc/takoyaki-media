/* WEEK 13: 24-card concentration game. Gameplay state is owned by the host. */
(function(){
"use strict";
const randomPick=(a,rng=Math.random)=>a[Math.floor(rng()*a.length)];
function ensureArt(r,roster,rng=Math.random){
 const ids=[...new Set(roster.filter(c=>c.id&&c.url).map(c=>c.id))];
 if(ids.length<12)throw Error('12 character images required');
 if(Array.isArray(r.artIds)&&r.artIds.length===12&&new Set(r.artIds).size===12&&r.artIds.every(id=>ids.includes(id)))return false;
 for(let i=ids.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}
 r.artIds=ids.slice(0,12);return true;
}
function reward(sc){
 const perfect=sc.player===12,win=sc.player>sc.cpu,draw=sc.player===sc.cpu;
 return {title:perfect?'PERFECT WIN!!':win?'勝利！':draw?'引き分け！':'敗北…',stat:perfect?50:win?30:draw?15:5,octo:perfect?5000:win?3000:draw?1000:300,fullHp:win,hp:draw?30:win?0:15};
}
function create(npcId,roster,rng=Math.random){
 const deck=Array.from({length:24},(_,i)=>({rank:i%12+1,suit:i<12?'♠':'♥'}));
 for(let i=deck.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
 const r={week:13,npcId,deck,owners:Array(24).fill(null),known:{},turn:'player',open:[],settled:false};ensureArt(r,roster,rng);return r;
}
function scores(r){return {player:r.owners.filter(x=>x==='player').length/2,cpu:r.owners.filter(x=>x==='cpu').length/2};}
function available(r){return r.owners.map((v,i)=>v===null?i:-1).filter(i=>i>=0&&!r.open.includes(i));}
function flip(r,i,actor){
 if(r.settled||r.turn!==actor||r.open.length>=2||!available(r).includes(i))return false;
 r.open.push(i);r.known[i]=r.deck[i].rank;return true;
}
function resolve(r){
 if(r.open.length!==2||r.settled)return null;
 const [a,b]=r.open,match=r.deck[a].rank===r.deck[b].rank;
 if(match){r.owners[a]=r.owners[b]=r.turn;delete r.known[a];delete r.known[b];}
 else r.turn=r.turn==='player'?'cpu':'player';
 r.open=[];return match;
}
function cpuPick(r,rng=Math.random){
 const pool=available(r);if(!pool.length)return -1;
 // The opponent uses only ranks it has seen, never concealed ranks.
 const known=pool.filter(i=>Object.prototype.hasOwnProperty.call(r.known,i));
 const unknown=pool.filter(i=>!Object.prototype.hasOwnProperty.call(r.known,i));
 if(r.open.length===1){const rank=r.known[r.open[0]],matches=known.filter(i=>r.known[i]===rank);
  if(matches.length&&rng()<0.65)return randomPick(matches,rng);
 }else{
  const pairs=known.filter(i=>known.some(j=>j!==i&&r.known[j]===r.known[i]));
  if(pairs.length&&rng()<0.65)return randomPick(pairs,rng);
 }
 return randomPick(unknown.length?unknown:pool,rng);
}
const CSS=`
.memGame{color:#4d3925;font-size:13px;font-family:var(--bodyFont,'Noto Sans JP','Hiragino Sans','Yu Gothic',Meiryo,sans-serif);font-weight:600;-webkit-text-size-adjust:100%;text-size-adjust:100%}.memGame button{font-family:inherit}
.memGame .memVs{display:grid;grid-template-columns:1fr auto 1fr;gap:6px;align-items:center;margin:5px 0 8px;text-align:center}
.memGame .memPlayer{min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;border:1px solid #c8b28a;border-radius:7px;background:#fff3d9;padding:5px 3px}
.memGame .memPlayer.active{border-color:#bb861f;background:#ffe8ab;box-shadow:inset 0 0 0 1px #bb861f}
.memGame .memPlayer img{height:52px;width:64px;object-fit:contain;image-rendering:pixelated}
.memGame .memPlayer b{font-size:12px;line-height:1.2;overflow-wrap:anywhere}.memGame .memPlayer strong{font-size:20px;line-height:1.1}
.memGame .memStatus{min-height:38px;background:#e5d6b7;border-radius:6px;display:grid;place-items:center;text-align:center;font-weight:800;padding:5px;margin:6px 0}
.memGame .memBoard{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;max-width:410px;margin:8px auto}
.memGame .memCard{width:100%;min-width:0;aspect-ratio:3/4;position:relative;border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation;perspective:500px;opacity:1!important}
.memGame .memCard:disabled{cursor:default}.memGame .memRotor{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .26s ease}
.memGame .memCard.face .memRotor{transform:rotateY(180deg)}
.memGame .memSide{position:absolute;inset:0;border-radius:4px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center;flex-direction:column;box-shadow:0 2px 0 #6e533a66}
.memGame .memBack{border:0;background:#780e2b url("data:image/webp;base64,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") center/100% 100% no-repeat;image-rendering:pixelated;overflow:hidden}
.memGame .memFace{transform:rotateY(180deg);border:1px solid #b69c73;background:#fffdf3;color:#222;font-weight:900;line-height:1.1}
.memGame .memFace.red{color:#b52d38}.memGame .memFace strong{font-size:clamp(14px,4.6vw,25px)}.memGame .memFace small{font-size:12px}
.memGame .memFace{overflow:hidden;padding:2px}
.memGame .memFace img{width:100%;height:100%;object-fit:contain;image-rendering:pixelated;display:block}
.memGame .memPortraitSmall .memFace img{transform:scale(.85);transform-origin:center}
.memGame .memFace .memFallback{display:none;font-size:9px;overflow-wrap:anywhere;text-align:center;padding:2px}
.memGame .memFace.failed img{display:none}.memGame .memFace.failed .memFallback{display:block}
.memGame .memCard:not(.face) .memFace{visibility:hidden}
.memGame .memCard.taken{visibility:hidden;pointer-events:none}.memGame .memTip{font-size:11px;text-align:center;margin:7px 0;line-height:1.5}
@media(prefers-reduced-motion:reduce){.memGame .memRotor{transition:none}}
`;
function mount(host,{round:r,npc,player,roster,onSave,onDone,isValid}){
 if(!host||!r||!isValid())return;
 if(ensureArt(r,roster))onSave();
 const art=r.artIds.map(id=>roster.find(c=>c.id===id));
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const root=host.shadowRoot||host.attachShadow({mode:'open'});
 root.innerHTML='<style>'+CSS+'</style><div class="memGame"><div class="memVs"><div class="memPlayer" id="player"><img alt="" src="'+esc(player.url)+'"><b>'+esc(player.name)+'</b><strong id="pScore">0組</strong></div><b>VS</b><div class="memPlayer" id="cpu"><img alt="" src="'+esc(npc.url)+'"><b>'+esc(npc.name)+'</b><strong id="cScore">0組</strong></div></div><div class="memStatus" id="status" aria-live="polite"></div><div class="memBoard" id="board"></div><p class="memTip">同じタコ民の絵柄を2枚そろえると1組獲得。<br>成功すれば続けてめくれます。失敗すると相手の番。</p></div>';
 const $=id=>root.getElementById(id),valid=()=>host.isConnected&&isValid()&&!r.settled;
 const cards=r.deck.map((c,i)=>{const b=document.createElement('button');b.type='button';b.className='memCard';const ch=art[c.rank-1];if(ch.id==='TN-056'||ch.id==='TN-055')b.classList.add('memPortraitSmall');b.innerHTML='<span class="memRotor"><span class="memSide memBack"></span><span class="memSide memFace"><img alt="" src="'+esc(ch.url)+'"><span class="memFallback">'+esc(ch.name)+'</span></span></span>';const img=b.querySelector('img'),fail=()=>img.parentElement.classList.add('failed');img.onerror=fail;if(img.complete&&!img.naturalWidth)fail();b.onclick=()=>{if(valid()&&flip(r,i,'player')){onSave();draw();if(r.open.length===2)schedule();}};$('board').appendChild(b);return b;});
 let pending=false;
 function draw(message){
  const sc=scores(r);$('pScore').textContent=sc.player+'組';$('cScore').textContent=sc.cpu+'組';$('player').classList.toggle('active',r.turn==='player');$('cpu').classList.toggle('active',r.turn==='cpu');
  $('status').textContent=message||(r.turn==='player'?'あなたの番：'+(r.open.length?'2枚目を選んでね！':'1枚目を選んでね！'):npc.name+'の番…');
  cards.forEach((b,i)=>{const taken=r.owners[i]!==null,face=r.open.includes(i);b.classList.toggle('taken',taken);b.classList.toggle('face',face);b.disabled=taken||face||r.turn!=='player'||r.open.length===2;b.setAttribute('aria-label',taken?'獲得済み':face?art[r.deck[i].rank-1].name:'裏向きカード '+(i+1));});
 }
 function schedule(){
  if(!valid()||pending)return;
  const sc=scores(r);if(sc.player+sc.cpu===12){onDone(sc);return;}
  if(r.open.length===2){pending=true;const match=r.deck[r.open[0]].rank===r.deck[r.open[1]].rank;draw(match?'ペア成立！':'残念！ ペア不成立');setTimeout(()=>{pending=false;if(!valid())return;resolve(r);onSave();draw();schedule();},match?650:1050);return;}
  if(r.turn==='cpu'){pending=true;setTimeout(()=>{pending=false;if(!valid())return;const i=cpuPick(r);if(flip(r,i,'cpu')){onSave();draw();schedule();}},r.open.length?650:850);}
 }
 draw();schedule();
}
window.TakoyakiMemoryMatch=Object.freeze({create,ensureArt,reward,scores,available,flip,resolve,cpuPick,mount});
})();