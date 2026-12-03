/* Takoyaki card pack: original swipe-to-tear animation and resumable reveal. */
const PACK_OPEN_ART='https://ul.h3z.jp/cAwD4qlr.png';
const PACK_OPEN_PRICE=500;
function pendingTakoyakiPack(){
 const p=state.pendingTakoyakiPack;
 return p&&p.week===state.day&&Array.isArray(p.items)&&p.items.length===3?p:null;
}
function buyTakoyakiPack(){
 if(pendingTakoyakiPack()||state.eventDone||state.octo<PACK_OPEN_PRICE)return false;
 const weights={N:65,R:22,SR:9,UR:3,LR:.7,SA:.3},picks=[];
 for(let i=0;i<3;i++){
  let r=Math.random()*100,t='N';
  for(const [k,v] of Object.entries(weights)){r-=v;if(r<=0){t=k;break}}
  const pool=CARDS.filter(x=>x.rarity===t);
  const available=pool.length?pool:CARDS;
  picks.push(available[Math.floor(Math.random()*available.length)]);
 }
 state.octo-=PACK_OPEN_PRICE;
 const items=picks.map(c=>{const count=(Number(state.cards[c.id])||0)+1;state.cards[c.id]=count;return {id:c.id,count};});
 state.pendingTakoyakiPack={week:state.day,items,opened:false,index:0};
 state.eventPending=true;save();return true;
}
function packPurchaseEvent(){
 if(state.eventDone||fatigueActive())return;
 state.eventPending=true;save();
 if(pendingTakoyakiPack()){resumeTakoyakiPack();return;}
 const visit=PACK_EVENT_WEEKS.indexOf(state.day)+1;
 open('第2弾トレカ購入 第'+visit+'回','<div class="notice">たこ焼きトレカ第2弾<br>1パック500 OCTO・カード3枚入り</div><div class="packStage"><img class="packRealImage" src="'+PACK_OPEN_ART+'" alt="たこ焼きトレカ第2弾パック"></div><p>所持：'+state.octo.toLocaleString()+' OCTO</p><button class="option gachaGo" id="buy">500 OCTOで1パック購入！</button><button class="option" id="skipPack">今回は買わない</button>');
 $('closePanel').style.display='none';$('buy').disabled=state.octo<PACK_OPEN_PRICE;
 $('skipPack').onclick=()=>{if(pendingTakoyakiPack())return;state.eventDone=true;state.eventPending=false;state.log.unshift('WEEK '+state.day+' 第2弾トレカ購入を見送った');save();close();render();msg('今回は購入を見送った！')};
 $('buy').onclick=()=>{if(buyTakoyakiPack()||pendingTakoyakiPack())resumeTakoyakiPack();};
}
function resumeTakoyakiPack(){
 const p=pendingTakoyakiPack();if(!p)return;
 if(p.opened)revealTakoyakiPack();else swipeTakoyakiPack();
}
function packTearGeometry(progress){
 const x=Math.max(0,Math.min(300,300*progress));
 const ys=[55,59,52,57,54,62,56,53,60,55,58,51,57,61,54,59,53,60,56,52,58,55,61,54,57,55];
 const points=[[0,ys[0]]];
 for(let i=1;i<ys.length&&i*12<x;i++)points.push([i*12,ys[i]]);
 if(x>0){const i=Math.min(24,Math.floor(x/12)),t=(x-i*12)/12;points.push([x,ys[i]+(ys[i+1]-ys[i])*t]);}
 const seam=points.map((v,i)=>(i?'L':'M')+v[0]+' '+v[1]).join(' ');
 const polygon='M0 0 H'+x+' V'+points[points.length-1][1]+' '+points.slice().reverse().map(v=>'L'+v.join(' ')).join(' ')+' Z';
 return {x,seam,polygon};
}
function packTearProgress(progress,distance,width){return Math.max(0,Math.min(1,progress+Math.max(0,distance)/Math.max(1,width*.82)));}
function swipeTakoyakiPack(){
 const receipt=pendingTakoyakiPack();if(!receipt)return;
 open('パック開封','<div class="packOpening"><div class="packOpenLabel"><span>TAKOYAKI TRADING CARD</span><b>第2弾 / 3枚入り</b></div><p id="packTearHint" class="packTearHint" aria-live="polite">パックの上を横になぞって破ろう！</p><div id="packTearBoard" class="packTearBoard"><svg id="packTearSvg" viewBox="-16 -48 332 465" xmlns="http://www.w3.org/2000/svg" aria-label="たこ焼きトレカの開封パック"><defs><mask id="packBodyMask" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="400"><rect width="300" height="400" fill="white"/><path id="packCutMask" fill="black"/></mask><clipPath id="packStripClip" clipPathUnits="userSpaceOnUse"><path id="packCutClip"/></clipPath></defs><g id="packInsideCards" opacity="0"><rect x="76" y="30" width="150" height="209" rx="6" fill="#e9d296" stroke="#574226" stroke-width="3" transform="rotate(-9 150 110)"/><rect x="75" y="26" width="150" height="209" rx="6" fill="#fff4d6" stroke="#574226" stroke-width="3" transform="rotate(8 150 110)"/><rect x="75" y="17" width="150" height="209" rx="6" fill="#342d30" stroke="#e6bb58" stroke-width="4"/><rect x="86" y="28" width="128" height="186" rx="3" fill="none" stroke="#e6bb58" stroke-width="2"/><text x="150" y="92" fill="#f9d87d" font-size="16" font-weight="bold" text-anchor="middle">TAKOYAKI</text><text x="150" y="114" fill="#f9d87d" font-size="12" text-anchor="middle">TRADING CARD</text></g><image href="'+PACK_OPEN_ART+'" width="300" height="400" preserveAspectRatio="none" mask="url(#packBodyMask)"/><path id="packTearShadow" stroke="#28221b" stroke-width="5" fill="none" stroke-linejoin="round"/><path id="packTearSeam" stroke="#fff6df" stroke-width="3" fill="none" stroke-linejoin="round"/><g id="packLooseOuter"><g id="packLooseStrip" clip-path="url(#packStripClip)"><image href="'+PACK_OPEN_ART+'" width="300" height="400" preserveAspectRatio="none"/><path id="packStripSeam" stroke="#fff6df" stroke-width="3" fill="none"/></g></g><g id="packTearGuide"><path d="M10 56 H288" stroke="#251b12" stroke-width="4" stroke-dasharray="5 5" fill="none"/><path d="M10 56 H288" stroke="#fff1a1" stroke-width="2" stroke-dasharray="5 5" fill="none"/><path d="M268 46 L282 56 L268 66" stroke="#fff1a1" stroke-width="3" fill="none"/></g><rect id="packTearHit" x="0" y="10" width="300" height="100" fill="transparent"/></svg></div><div class="packTearProgressRow"><span>開封ゲージ</span><b id="packTearPercent">0%</b></div><div class="packTearTrack" role="progressbar" aria-label="開封進行度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="packTearFill"></i></div><button type="button" class="packTapHelp" id="packTapHelp">なぞれないときは、ここをタップ</button><button type="button" id="packTakeCards" class="option gachaGo" hidden>カードを取り出す ▶</button></div>');
 $('panel').classList.add('packOpeningPanel');$('closePanel').style.display='none';
 let progress=0,active=null,lastX=0,distance=0,finished=false;
 const hit=$('packTearHit'),board=$('packTearBoard'),tap=$('packTapHelp'),take=$('packTakeCards'),svg=$('packTearSvg');
 function update(){
  const g=packTearGeometry(progress),pct=Math.round(progress*100);
  $('packCutMask').setAttribute('d',g.polygon);$('packCutClip').setAttribute('d',g.polygon);
  for(const id of ['packTearShadow','packTearSeam','packStripSeam']){$(id).setAttribute('d',g.seam);$(id).setAttribute('opacity',progress>0?'1':'0');}
  $('packLooseStrip').setAttribute('transform','rotate('+(-Math.min(17,progress*22))+' '+g.x+' 55) translate(0 '+(-progress*13)+')');
  $('packTearGuide').setAttribute('opacity',progress===0?'1':'0.22');
  $('packTearPercent').textContent=pct+'%';$('packTearFill').style.width=pct+'%';$('packTearFill').parentElement.setAttribute('aria-valuenow',String(pct));
  if(progress>=1&&!finished){
   finished=true;receipt.opened=true;save();board.classList.add('is-open');$('packTearGuide').setAttribute('opacity','0');hit.style.pointerEvents='none';tap.hidden=true;take.hidden=false;$('packTearHint').textContent='開封成功！ 中のカードを取り出そう。';
  }
 }
 function add(n){if(finished)return;progress=Math.min(1,progress+n);update();}
 hit.addEventListener('pointerdown',e=>{if(finished||active!==null||e.button>0)return;e.preventDefault();active=e.pointerId;lastX=e.clientX;distance=0;try{hit.setPointerCapture(e.pointerId)}catch(_){}});
 hit.addEventListener('pointermove',e=>{if(active!==e.pointerId||finished)return;e.preventDefault();const d=Math.abs(e.clientX-lastX);lastX=e.clientX;distance+=d;progress=packTearProgress(progress,d,svg.getBoundingClientRect().width*300/332);update();});
 function release(e){if(active!==e.pointerId)return;active=null;if(e.type==='pointerup'&&distance<5&&!finished)add(.25);try{hit.releasePointerCapture(e.pointerId)}catch(_){}}
 hit.addEventListener('pointerup',release);hit.addEventListener('pointercancel',release);hit.addEventListener('lostpointercapture',release);
 tap.onclick=()=>add(.25);take.onclick=()=>revealTakoyakiPack();update();
}
function revealTakoyakiPack(){
 const p=pendingTakoyakiPack();if(!p||!p.opened)return;
 const ix=Math.max(0,Math.min(2,Math.floor(Number(p.index)||0))),item=p.items[ix],c=CARDS.find(x=>x.id===item.id);
 const safe=escapeCardText;
 const body=c?'<div class="revealcard '+safe(c.rarity)+'"><div class="rarityflash">'+safe(c.rarity)+'</div><img id="cardImg" alt="'+safe(c.name)+'" src="'+safe(cardActualImage(c))+'"><div class="fallback" id="cardFallback" hidden></div></div><div class="revealname"><b>'+(item.count>1?'ダブり ×'+item.count:'✨ NEW!')+'</b><h3>'+safe(c.name)+'</h3><p>'+safe(c.id)+' / '+safe(c.rarity)+'</p></div>':'<p class="notice">'+safe(item.id)+' を獲得しました。</p>';
 open('🎴 '+(ix+1)+' / 3 枚目',body+'<button class="option gachaGo" id="revealNext">'+(ix===2?'開封結果を閉じる':'次のカードをめくる ▶')+'</button>');
 $('panel').classList.add('packRevealPanel');$('closePanel').style.display='none';
 if(c){
  const img=$('cardImg'),fallback=$('cardFallback');
  const missing=()=>{img.style.display='none';fallback.hidden=false;fallback.innerHTML='🖼️ 画像未登録<br><small>'+safe(c.id)+'<br>'+safe(c.name)+'</small><button class="cardImageSetup" id="setCardImage">画像URLを設定</button>';$('setCardImage').onclick=()=>{const u=prompt(c.id+' の公開画像URLを入力');if(u&&/^https?:\/\//.test(u)){let m={};try{m=JSON.parse(localStorage.getItem(CARD_IMAGE_KEY)||'{}')}catch(_){}m[c.id]=u;localStorage.setItem(CARD_IMAGE_KEY,JSON.stringify(m));img.style.display='block';fallback.hidden=true;img.src=u;}};};
  img.onerror=missing;if(!cardActualImage(c)||(img.complete&&!img.naturalWidth))missing();
 }
 $('revealNext').onclick=()=>{if(pendingTakoyakiPack()!==p||p.index!==ix)return;if(ix<2){p.index=ix+1;save();revealTakoyakiPack();return;}state.eventDone=true;state.eventPending=false;delete state.pendingTakoyakiPack;state.log.unshift('WEEK '+state.day+' 第2弾トレカ1パック購入（500 OCTO）');save();close();render();msg('新しいカードを3枚手に入れた！');};
}
