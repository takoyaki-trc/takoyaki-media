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
  if(active)return;active=true;const help=document.getElementById('helpDialog');if(help?.open)help.close();
  const layer=document.createElement('div');layer.className='wallet-preview'+(delta<0?' loss':'');layer.setAttribute('role','dialog');layer.setAttribute('aria-label',real?'OCTO決済結果':'OCTO演出プレビュー');
  const inner=document.createElement('div');inner.className='wallet-preview-inner';layer.append(inner);
  const label=document.createElement('div');label.className='wallet-demo-label';label.textContent=real?(syncPending?'決済完了・残高同期待ち':'共通OCTO 決済完了'):'演出プレビュー・実際の残高は変わりません';if(!real||syncPending)inner.append(label);
  const chest=document.createElement('img');chest.className='chest';chest.alt='宝箱';chest.src='./support-v390/chest-'+(delta<0?'1':'0')+'.webp';inner.append(chest);
  const amt=document.createElement('div');amt.className='wallet-amount';amt.textContent=delta>0?'+0':'−0';inner.append(amt);
  const cap=document.createElement('p');const after=syncPending?null:value(),before=real&&after!==null&&after-delta>=0?after-delta:after;cap.textContent='所持 OCTO：'+fmt(before);inner.append(cap);
  const close=document.createElement('button');close.type='button';close.textContent='閉じる';inner.append(close);
  let frame=0,timer=0;const cleanup=()=>{cancelAnimationFrame(frame);clearTimeout(timer);layer.remove();active=false};close.onclick=cleanup;
  document.body.append(layer);close.focus();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  timer=setTimeout(()=>{chest.src='./support-v390/chest-'+(delta<0?'0':'1')+'.webp';
   if(!reduced)for(let i=0;i<18;i++){const coin=document.createElement('img');coin.className='flying-coin';coin.alt='';coin.src='./support-v390/coin-'+i%4+'.webp';coin.style.setProperty('--x',(Math.cos(i*2.4)*(55+i*5))+'px');coin.style.setProperty('--y',(Math.sin(i*2.4)*(35+i*4)-55)+'px');coin.style.animationDelay=i*35+'ms';layer.append(coin)}
   const start=performance.now();function tick(t){const p=reduced?1:Math.min(1,(t-start)/1250);amt.textContent=(delta>0?'+':'−')+Math.round(Math.abs(delta)*p).toLocaleString('ja-JP')+' OCTO';if(real&&after!==null&&before!==null)cap.textContent='所持 OCTO：'+fmt(Math.round(before+(after-before)*p));if(p<1)frame=requestAnimationFrame(tick)}frame=requestAnimationFrame(tick);
  },reduced?0:350);
 }
 window.TowerWalletUI={settled(r){if(!r?.id||!Number.isSafeInteger(r.delta)||!r.delta)return;try{const key='takomin_tower_octo_animation_v1',seen=JSON.parse(sessionStorage.getItem(key)||'[]');if(seen.includes(r.id))return;sessionStorage.setItem(key,JSON.stringify([...seen.slice(-29),r.id]));}catch{}preview(r.delta,true,!!r.syncPending)}};
 document.querySelectorAll('[data-wallet-preview]').forEach(b=>b.addEventListener('click',()=>preview(Number(b.dataset.walletPreview))));
})();