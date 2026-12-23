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
 function preview(delta){
  if(active)return;active=true;const help=document.getElementById('helpDialog');if(help?.open)help.close();
  const layer=document.createElement('div');layer.className='wallet-preview'+(delta<0?' loss':'');layer.setAttribute('role','dialog');layer.setAttribute('aria-label','OCTO演出プレビュー');
  const inner=document.createElement('div');inner.className='wallet-preview-inner';layer.append(inner);
  const label=document.createElement('div');label.className='wallet-demo-label';label.textContent='演出プレビュー・実際の残高は変わりません';inner.append(label);
  const chest=document.createElement('img');chest.className='chest';chest.alt='宝箱';chest.src='./support-v390/chest-'+(delta<0?'1':'0')+'.webp';inner.append(chest);
  const amt=document.createElement('div');amt.className='wallet-amount';amt.textContent=delta>0?'+0':'−0';inner.append(amt);
  const cap=document.createElement('p');cap.textContent='現在の所持 OCTO：'+fmt(value());inner.append(cap);
  const close=document.createElement('button');close.type='button';close.textContent='閉じる';inner.append(close);
  let frame=0,timer=0;const cleanup=()=>{cancelAnimationFrame(frame);clearTimeout(timer);layer.remove();active=false};close.onclick=cleanup;
  document.body.append(layer);close.focus();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  timer=setTimeout(()=>{chest.src='./support-v390/chest-'+(delta<0?'0':'1')+'.webp';
   if(!reduced)for(let i=0;i<18;i++){const coin=document.createElement('img');coin.className='flying-coin';coin.alt='';coin.src='./support-v390/coin-'+i%4+'.webp';coin.style.setProperty('--x',(Math.cos(i*2.4)*(55+i*5))+'px');coin.style.setProperty('--y',(Math.sin(i*2.4)*(35+i*4)-55)+'px');coin.style.animationDelay=i*35+'ms';layer.append(coin)}
   const start=performance.now();function tick(t){const p=reduced?1:Math.min(1,(t-start)/1250);amt.textContent=(delta>0?'+':'−')+Math.round(Math.abs(delta)*p).toLocaleString('ja-JP')+' OCTO';if(p<1)frame=requestAnimationFrame(tick)}frame=requestAnimationFrame(tick);
  },reduced?0:350);
 }
 document.querySelectorAll('[data-wallet-preview]').forEach(b=>b.addEventListener('click',()=>preview(Number(b.dataset.walletPreview))));
})();