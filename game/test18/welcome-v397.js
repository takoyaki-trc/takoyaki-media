(()=>{
 const launch=chronicleLaunch,weekly=triggerWeeklyEvent;
 let busy=false,offline=false;
 function play(box,finish){
  const frame=document.createElement('iframe');
  frame.title='はじまりの支援金';frame.allow='autoplay';
  frame.style.cssText='border:0;width:100%;height:100%;display:block';
  const next=document.createElement('button');
  next.textContent='支援金を受け取って進む ▶';
  next.style.cssText='position:absolute;bottom:8%;left:10%;width:80%;padding:14px;background:#ffdb84;color:#402715;border-radius:12px';
  const cleanup=()=>{window.removeEventListener('message',receive);clearTimeout(timeout);finish()};
  const timeout=setTimeout(()=>{next.hidden=false},30000);
  function receive(e){
   if(e.source!==frame.contentWindow||e.origin!==location.origin)return;
   if(e.data==='welcome-running')next.hidden=true;
   if(e.data==='welcome-done')cleanup();
  }
  next.onclick=cleanup;box.oncancel=e=>{e.preventDefault();cleanup()};
  window.addEventListener('message',receive);
  frame.src='./welcome-movie.html?v=397';
  box.replaceChildren(frame,next);
 }
 function check(proceed){
  if(busy)return;
  if(offline||!window.CommonOcto?.supportDue||state.evicted||state.careerEnded||!CommonOcto.supportDue())return proceed();
  busy=true;
  const owner=state,box=document.createElement('dialog');
  box.id='support397';
  box.style.cssText='position:fixed;inset:0;margin:auto;width:100vw;height:100dvh;max-width:100%;max-height:100%;padding:0;border:none;background:#080e22;color:#fff3ce;text-align:center';
  box.oncancel=e=>e.preventDefault();
  box.innerHTML='<p style="margin-top:40vh">🐙 支援金を確認中…</p>';
  document.body.append(box);box.showModal();
  let ended=false;
  function finish(){
   if(ended)return;ended=true;busy=false;box.close();box.remove();
   if(state===owner){chronicleWalletRefresh();render();proceed()}
  }
  function retry(){
   box.innerHTML='<div style="margin:32vh auto 0;padding:20px;max-width:400px"><p>支援金の確認ができませんでした。<br>次の起動時にも確認できます。</p><button class="option">もう一度確認</button><button class="option">今回は先に進む</button></div>';
   const [again,later]=box.querySelectorAll('button');
   again.onclick=()=>{box.remove();busy=false;check(proceed)};
   later.onclick=()=>{offline=true;finish()};
  }
  const controller=new AbortController();let expired=false;
  const timeout=setTimeout(()=>{expired=true;controller.abort();retry()},12000);
  CommonOcto.welcome(controller.signal).then(granted=>{
   clearTimeout(timeout);if(expired)return;
   if(granted&&owner===state)play(box,finish);else finish();
  },()=>{clearTimeout(timeout);if(!expired)retry()});
 }
 chronicleLaunch=function(){offline=false;check(launch)};
 triggerWeeklyEvent=function(){check(weekly)};
})();