(()=>{
 const launch=chronicleLaunch,weekly=triggerWeeklyEvent;
 let busy=false,offline=false;
 function prologue(box){
  box.innerHTML=`<style>
 #support397 .night398{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;background:radial-gradient(ellipse at bottom,#364886,#131d45 55%,#080e22);overflow:hidden;pointer-events:none}
 .night398 i{position:absolute;background:#fff1ac;animation:glint398 1.4s steps(4) infinite alternate}
 .night398 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.36}
 .night398 strong{font:900 clamp(17px,5vw,25px)/1.85 system-ui;color:#fff4d8;white-space:pre-line;min-height:4em;text-shadow:0 2px 5px #050825;position:relative}
 .night398 span{position:relative;font:bold 15px system-ui;color:#ffdb86;letter-spacing:.14em;margin-bottom:16px}
 @keyframes glint398{from{opacity:.18}to{opacity:1}}
 </style><div class="night398"><img alt="" src="./support-v390/night.webp" onerror="this.hidden=true"><span>🐙 たこぴ</span><strong></strong></div>`;
  const sky=box.querySelector('.night398'),line=sky.querySelector('strong');
  for(let i=0;i<28;i++){
   const dot=document.createElement('i');
   dot.style.cssText='top:'+((i*29)%38+2)+'%;left:'+((i*71)%96+2)+'%;width:3px;height:3px;animation-delay:-'+(i%9)*.17+'s';
   sky.append(dot);
  }
  const words=['おーいっ！\\nこっちこっちーっ！','坂の上から全力で\\n走ってきたたこっ！','はぁ、はぁ……\\nちょっと息を整えるたこ。','あれっ？\\n自己紹介、もうしたっけ？','たこぴは、たこぴたこっ！','……キミのポケット、\\nやけに軽そうたこね？'];
  let i=0,j=4,timer;
  function type(){
   const s=words[i];
   line.textContent=s.slice(0,++j);
   if(j>=s.length){i=(i+1)%words.length;j=0;timer=setTimeout(type,1550)}
   else timer=setTimeout(type,75);
  }
  type();
  return ()=>{clearTimeout(timer);sky.remove()};
 }
 function play(box,finish,clearScene){
  const frame=document.createElement('iframe');
  frame.title='はじまりの支援金';frame.allow='autoplay';
  frame.style.cssText='border:0;width:100%;height:100%;display:block;visibility:hidden';
  let running=false,closed=false,timer;
  function cleanup(){
   if(closed)return;closed=true;
   window.removeEventListener('message',receive);clearTimeout(timer);finish();
  }
  function fallback(){
   if(closed)return;
   clearTimeout(timer);clearScene();window.removeEventListener('message',receive);
   box.innerHTML='<p style="margin:40vh auto 0">🐙 新生活の応援たこっ！<br><b>30,000 OCTO 受取済み</b></p>';
   timer=setTimeout(cleanup,3000);
  }
  function receive(e){
   if(e.source!==frame.contentWindow||e.origin!==location.origin)return;
   if(e.data==='welcome-running'){
    running=true;clearTimeout(timer);clearScene();frame.style.visibility='visible';
    timer=setTimeout(cleanup,45000);
   }
   if(e.data==='welcome-failed')fallback();
   if(e.data==='welcome-done'&&running)cleanup();
  }
  box.oncancel=e=>{e.preventDefault();if(running)cleanup()};
  window.addEventListener('message',receive);
  timer=setTimeout(fallback,45000);
  frame.src='./welcome-movie.html?v=398';box.append(frame);
 }
 function check(proceed){
  if(busy)return;
  if(offline||!window.CommonOcto?.supportDue||state.evicted||state.careerEnded||!CommonOcto.supportDue())return proceed();
  busy=true;
  const owner=state,box=document.createElement('dialog');
  box.id='support397';
  box.style.cssText='position:fixed;inset:0;margin:auto;width:100vw;height:100dvh;max-width:100%;max-height:100%;padding:0;border:none;background:#080e22;color:#fff3ce;text-align:center';
  box.oncancel=e=>e.preventDefault();
  const clearScene=prologue(box);
  document.body.append(box);box.showModal();
  let ended=false;
  function finish(){
   if(ended)return;ended=true;busy=false;clearScene();box.close();box.remove();
   if(state===owner){chronicleWalletRefresh();render();proceed()}
  }
  function retry(){
   clearScene();
   box.innerHTML='<div style="margin:32vh auto 0;padding:20px;max-width:400px"><p>支援金の確認ができませんでした。<br>次の起動時にも確認できます。</p><button class="option">もう一度確認</button><button class="option">今回は先に進む</button></div>';
   const [again,later]=box.querySelectorAll('button');
   again.onclick=()=>{box.remove();busy=false;check(proceed)};
   later.onclick=()=>{offline=true;finish()};
  }
  const controller=new AbortController();let expired=false;
  const timeout=setTimeout(()=>{expired=true;controller.abort();retry()},12000);
  CommonOcto.welcome(controller.signal).then(granted=>{
   clearTimeout(timeout);if(expired)return;
   if(granted&&owner===state)play(box,finish,clearScene);else finish();
  },()=>{clearTimeout(timeout);if(!expired)retry()});
 }
 chronicleLaunch=function(){offline=false;check(launch)};
 triggerWeeklyEvent=function(){check(weekly)};
})();