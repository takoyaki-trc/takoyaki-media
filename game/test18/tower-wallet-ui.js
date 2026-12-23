'use strict';
/* Read-only display of the shared local wallet. Preview NEVER changes balances. */
(()=>{
 const els=[...document.querySelectorAll('[data-tower-balance]')];
 const value=()=>{try{const raw=localStorage.getItem('roten_v1_octo');if(raw===null)return 0;const n=Number(raw);return Number.isSafeInteger(n)&&n>=0?n:null}catch{return null}};
 const fmt=n=>n===null?'確認できません':n.toLocaleString('ja-JP')+' OCTO';
 const render=()=>els.forEach(e=>e.textContent=fmt(value()));
 if(new URLSearchParams(location.search).has('tower'))document.querySelectorAll('[data-wallet-tower-only]').forEach(e=>e.hidden=false);
 render();window.addEventListener('storage',render);window.addEventListener('octo-wallet-updated',render);window.addEventListener('pageshow',render);document.addEventListener('visibilitychange',render);
 let active=false;
 function preview(delta,real=false,syncPending=false){
  if(active)return Promise.resolve();active=true;const help=document.getElementById('helpDialog');if(help?.open)help.close();
  const layer=document.createElement('div');layer.className='wallet-preview'+(delta<0?' loss':'');layer.setAttribute('role','dialog');layer.setAttribute('aria-label',real?'OCTO決済結果':'OCTO演出プレビュー');
  const glow=document.createElement('div');glow.className='wallet-glow';layer.append(glow);const inner=document.createElement('div');inner.className='wallet-preview-inner';layer.append(inner);
  const label=document.createElement('div');label.className='wallet-demo-label';label.textContent=real?(syncPending?'決済完了・残高同期待ち':'共通OCTO 決済完了'):'演出プレビュー・実際の残高は変わりません';if(!real||syncPending)inner.append(label);
  const chest=document.createElement('img');chest.className='chest';chest.alt='宝箱';chest.src='./support-v390/chest-'+(delta<0?'1':'0')+'.webp';inner.append(chest);
  const amt=document.createElement('div');amt.className='wallet-amount';amt.textContent=delta>0?'+0':'−0';inner.append(amt);
  const cap=document.createElement('p');const after=syncPending?null:value(),before=real&&after!==null&&after-delta>=0?after-delta:after;cap.textContent='所持 OCTO：'+fmt(before);inner.append(cap);
  const close=document.createElement('button');close.type='button';close.textContent='閉じる';inner.append(close);
  let frame=0,timer=0,closeTimer=0,resolveDone;const done=new Promise(resolve=>resolveDone=resolve);const cleanup=()=>{cancelAnimationFrame(frame);clearTimeout(timer);clearTimeout(closeTimer);layer.remove();active=false;resolveDone()};close.onclick=cleanup;
  document.body.append(layer);close.focus();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  close.disabled=!reduced;chest.classList.add('charging');
  timer=setTimeout(()=>{chest.classList.remove('charging');layer.classList.add('burst');chest.src='./support-v390/chest-'+(delta<0?'0':'1')+'.webp';
   if(!reduced){
    for(let i=0;i<64;i++){const coin=document.createElement('img');coin.className='flying-coin';coin.alt='';coin.src='./support-v390/coin-'+i%4+'.webp';const a=i*2.39996,spread=0.35+(i%9)/12;coin.style.setProperty('--x',(Math.cos(a)*spread*47)+'vw');coin.style.setProperty('--y',(-18-(i%11)*3)+'vh');coin.style.setProperty('--fall',(18+(i%7)*6)+'vh');coin.style.setProperty('--rot',((i%2?-1:1)*(300+i*19))+'deg');coin.style.setProperty('--size',(26+i%5*7)+'px');coin.style.animationDelay=(i%16)*42+'ms';layer.append(coin)}
    for(let i=0;i<28;i++){const star=document.createElement('span');star.className='wallet-spark';star.textContent='✦';star.style.setProperty('--sx',(8+(i*37)%84)+'vw');star.style.setProperty('--sy',(14+(i*53)%71)+'vh');star.style.animationDelay=i%9*80+'ms';layer.append(star)}
   }
   const start=performance.now();function tick(t){const p=reduced?1:Math.min(1,(t-start)/2450);amt.textContent=(delta>0?'+':'−')+Math.round(Math.abs(delta)*p).toLocaleString('ja-JP')+' OCTO';if(real&&after!==null&&before!==null)cap.textContent='所持 OCTO：'+fmt(Math.round(before+(after-before)*p));if(p<1)frame=requestAnimationFrame(tick)}frame=requestAnimationFrame(tick);
  },reduced?0:620);
  closeTimer=setTimeout(()=>{close.disabled=false;close.focus()},reduced?0:3150);return done;
 }
 window.TowerWalletUI={settled(r){if(!r?.id||!Number.isSafeInteger(r.delta)||!r.delta)return;try{const key='takomin_tower_octo_animation_v1',seen=JSON.parse(sessionStorage.getItem(key)||'[]');if(seen.includes(r.id))return;sessionStorage.setItem(key,JSON.stringify([...seen.slice(-29),r.id]));}catch{}return preview(r.delta,true,!!r.syncPending)}};
 document.querySelectorAll('[data-wallet-preview]').forEach(b=>b.addEventListener('click',()=>preview(Number(b.dataset.walletPreview))));
})();