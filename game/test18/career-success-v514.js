// Success ending cinematic for the completed 72-week career.
(()=>{
 let active=false;
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const num=v=>Math.max(0,Math.floor(Number(v)||0)).toLocaleString('ja-JP');
 window.showJETSuccessEnding514=function(result={},onDone){
  if(active||!state?.careerEnded||state.evicted||Number(state.day)!==72)return false;
  active=true;
  close();
  const owner=state,room=ROOMS.find(x=>x.id===owner.roomId)?.url||'',hero=portrait();
  const friends=[...new Set(owner.jetAllies||[])].map(i=>CHARACTERS[i]).filter(Boolean).slice(0,4);
  const friendHTML=friends.map((x,i)=>'<div class="js514Friend" style="--i:'+i+'"><img src="'+esc(x.url)+'" alt=""><small>'+esc(x.name)+'</small></div>').join('');
  const app=document.querySelector('.app');
  const layer=document.createElement('div');
  layer.id='jetEndingOverlay';
  layer.setAttribute('role','dialog');
  layer.setAttribute('aria-modal','true');
  layer.setAttribute('aria-label','最終決戦突破エンディング');
  layer.innerHTML='<style>'+
   '#js514{position:fixed;inset:0;z-index:2147483646;overflow:hidden;background:#17172b;color:#fff1d4;font-family:system-ui,-apple-system,"Noto Sans JP",sans-serif;text-align:center}'+
   '#js514 *{box-sizing:border-box}'+
   '.js514Sky{position:absolute;inset:0;background:linear-gradient(180deg,#151c35 0%,#302744 54%,#5a3942 100%);transition:background 4s ease}'+
   '#js514.js514Dawn .js514Sky{background:linear-gradient(180deg,#536286 0%,#c47d77 50%,#f4c88c 100%)}'+
   '.js514Room{position:absolute;inset:0;background-image:url("'+esc(room)+'");background-size:cover;background-position:center;opacity:.23;filter:saturate(.65);transition:opacity 3s}'+
   '#js514.js514Dawn .js514Room{opacity:.10}'+
   '.js514Horizon{position:absolute;left:-10%;right:-10%;bottom:19%;height:34%;background:#252a43;clip-path:polygon(0 68%,14% 42%,25% 62%,43% 19%,58% 56%,76% 32%,100% 65%,100% 100%,0 100%);transition:background 3s}'+
   '#js514.js514Dawn .js514Horizon{background:#615165}'+
   '.js514Water{position:absolute;bottom:0;height:22%;width:100%;background:repeating-linear-gradient(0deg,#1e3852 0 9px,#27445a 9px 12px);transition:filter 3s}'+
   '#js514.js514Dawn .js514Water{filter:sepia(.45) brightness(1.3)}'+
   '.js514Town{position:absolute;left:0;right:0;bottom:18%;height:23%;display:flex;align-items:end;justify-content:space-evenly}'+
   '.js514House{position:relative;width:15%;height:56%;background:#27253a;border:3px solid #17182b}'+
   '.js514House:nth-child(2){height:86%;width:18%}.js514House:nth-child(4){height:70%}'+
   '.js514House:before{content:"";position:absolute;left:-10%;top:-16%;width:120%;height:18%;background:#30283d;clip-path:polygon(50% 0,100% 100%,0 100%)}'+
   '.js514Windows{position:absolute;inset:20% 15%;background:repeating-linear-gradient(90deg,#f7c27c 0 5px,transparent 5px 13px),repeating-linear-gradient(0deg,#f7c27c 0 5px,transparent 5px 15px);opacity:.08;transition:opacity 2.7s}'+
   '#js514.js514Dawn .js514Windows{opacity:.95}'+
   '.js514Sun{position:absolute;left:50%;top:40%;width:120px;height:120px;transform:translate(-50%,50px);border-radius:50%;background:#ffe2a0;box-shadow:0 0 48px 18px #ffd09288;opacity:0;transition:all 4s ease}'+
   '#js514.js514Dawn .js514Sun{top:24%;transform:translate(-50%,0);opacity:1}'+
   '.js514Stars{position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(#fff0c9 1px,transparent 2px),radial-gradient(#b8d6e0 1px,transparent 2px);background-size:67px 83px,91px 77px;background-position:11px 13px,37px 29px;opacity:.8;animation:js514Twinkle 2.6s infinite alternate;transition:opacity 3s}'+
   '#js514.js514Dawn .js514Stars{opacity:.18}@keyframes js514Twinkle{to{opacity:.3}}'+
   '.js514Intro{position:absolute;z-index:3;top:max(7vh,38px);left:6%;right:6%;animation:js514Appear 1.1s both}'+
   '.js514Intro small{font-size:10px;letter-spacing:.19em;color:#f3ce83;font-weight:800}'+
   '.js514Intro h1{font-size:clamp(27px,7vw,38px);line-height:1.35;margin:9px 0;color:#fff2d3;text-shadow:0 3px 9px #171528}'+
   '.js514Intro p{font-size:13px;line-height:1.7;margin:0;color:#f1dfc2}'+
   '.js514Hero{position:absolute;z-index:2;left:50%;bottom:15%;height:min(41vh,320px);width:min(48vw,250px);transform:translateX(-50%);display:flex;justify-content:center;align-items:end;transition:transform 1.2s}'+
   '.js514Hero img{width:100%;height:100%;object-fit:contain;object-position:center bottom;image-rendering:auto;filter:drop-shadow(0 10px 12px #10111d88)}'+
   '#js514.js514Together .js514Hero{transform:translateX(-50%) translateY(-8px)}'+
   '.js514Light{position:absolute;inset:-20%;opacity:0;background:radial-gradient(ellipse at 50% 65%,#ffe1a244,transparent 56%);transition:opacity 3s}'+
   '#js514.js514Dawn .js514Light{opacity:1}'+
   '.js514Friends{position:absolute;z-index:2;bottom:20%;left:4%;right:4%;display:flex;justify-content:center;gap:8px;opacity:0;transform:translateY(15px);transition:all 1.3s}'+
   '#js514.js514Together .js514Friends{opacity:1;transform:translateY(0)}'+
   '.js514Friend{width:62px;padding:4px 3px 3px;border:1px solid #e7c77c;background:#25233bd9;border-radius:8px;animation:js514Appear .7s calc(var(--i)*.16s) both}'+
   '.js514Friend img{width:34px;height:42px;object-fit:contain;image-rendering:auto;display:block;margin:auto}.js514Friend small{font-size:8px;white-space:nowrap}'+
   '.js514Talk{position:absolute;z-index:5;bottom:max(4vh,22px);left:5%;right:5%;min-height:65px;padding:11px 13px;border:2px solid #dfbd73;border-radius:11px;background:#19192fe8;box-shadow:0 4px #705039;text-align:center}'+
   '.js514Talk small{display:block;font-weight:800;color:#f3ce83;margin-bottom:3px;font-size:11px}.js514Talk p{margin:0;font-size:14px;line-height:1.55}'+
   '.js514Skip{position:absolute;z-index:10;right:10px;top:10px;padding:7px 10px;border:1px solid #d8b768;border-radius:8px;background:#201f36e8;color:#fff1d4;font-weight:700}'+
   '.js514End{position:absolute;z-index:8;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;background:#17172bd9;opacity:0;pointer-events:none;transition:opacity 1.1s}'+
   '#js514.js514Complete .js514End{opacity:1;pointer-events:auto}'+
   '.js514EndCard{width:min(100%,440px);padding:31px 18px 24px;border:2px solid #e6c16d;border-radius:14px;background:#25223aeF;box-shadow:0 0 35px #ffd4792b;animation:js514Card 1s both}'+
   '.js514EndCard small{font-size:10px;letter-spacing:.17em;color:#f2d28d;font-weight:800}.js514EndCard h2{font-size:37px;margin:13px 0 2px;color:#ffdf93;text-shadow:0 4px #79513e}.js514Week{font-weight:900;font-size:19px;letter-spacing:.07em}'+
   '.js514Rule{height:2px;width:72%;margin:15px auto;background:#d9b766}.js514EndCard p{font-size:13px;line-height:1.8;margin:12px 0}.js514Score{font-size:12px;color:#d9ccb5}'+
   '.js514Done{margin-top:17px;min-height:46px;padding:10px 15px;border:2px solid #f3d98f;border-radius:9px;background:#f5d27c;color:#402c24;font-weight:900;font-size:15px}'+
   '@keyframes js514Appear{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:translateY(0)}}@keyframes js514Card{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}'+
   '@media(max-height:620px){.js514Intro{top:35px}.js514Hero{height:35vh;bottom:13%}.js514Friends{bottom:17%}.js514Talk{bottom:12px}}'+
   '@media(prefers-reduced-motion:reduce){#js514 *,#js514 *:before,#js514 *:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}'+
   '</style>'+
   '<main id="js514" class="js514Night"><div class="js514Sky"></div><div class="js514Room"></div><div class="js514Stars"></div><div class="js514Sun"></div><div class="js514Horizon"></div><div class="js514Water"></div>'+
   '<div class="js514Town">'+Array.from({length:5},(_,i)=>'<i class="js514House"><b class="js514Windows"></b></i>').join('')+'</div><div class="js514Light"></div>'+
   '<button class="js514Skip" type="button">ムービーをスキップ</button><header class="js514Intro"><small>TAKOMIN CHRONICLE ／ FINAL DEFENSE</small><h1>守り抜いた、その夜。</h1><p>WEEK 72 — 最後の防衛戦</p></header>'+
   '<div class="js514Hero"><img src="'+esc(hero)+'" alt="'+esc(owner.characterName||'育成タコ民')+'"></div><div class="js514Friends">'+friendHTML+'</div>'+
   '<div class="js514Talk"><small>'+esc(owner.characterName||'育成タコ民')+'</small><p class="js514Line">終わった……。みんな、無事かな。</p></div>'+
   '<section class="js514End" aria-label="育成完了"><div class="js514EndCard"><small>TAKOMIN CHRONICLE ／ CAREER CLEAR</small><h2>育成完了</h2><div class="js514Week">WEEK 72 / 72</div><div class="js514Rule"></div><p>守った街に、朝が来た。<br>ここからまた、それぞれの明日へ。</p><div class="js514Score">最終決戦　'+num(result.score)+' / '+num(result.target)+' PTS<br>'+(result.clear?'ボス撃破':'最終決戦突破')+'　・　報酬 +'+num(result.reward)+' OCTO</div>'+(result.sponsorResult||'')+'<button class="js514Done" type="button">育成の記録を見る　▶</button></div></section>'+
   '</main>';
  document.body.appendChild(layer);if(app)app.inert=true;
  const root=layer.querySelector('#js514'),line=layer.querySelector('.js514Line'),skip=layer.querySelector('.js514Skip');
  const timers=[];
  function finish(){
   if(!layer.isConnected)return;
   timers.forEach(clearTimeout);
   layer.remove();if(app)app.inert=false;active=false;
   if(typeof onDone==='function')onDone();
  }
  function complete(){root.classList.add('js514Complete')}
  skip.onclick=complete;layer.querySelector('.js514Done').onclick=finish;
  timers.push(setTimeout(()=>{if(!layer.isConnected)return;root.classList.add('js514Dawn');root.querySelector('.js514Intro h1').textContent='街に朝が戻る。';root.querySelector('.js514Intro p').textContent='守った光が、窓辺にひとつずつ灯る。';line.textContent='守れたんだ。みんなが帰る、この街を。'},4200));
  timers.push(setTimeout(()=>{if(!layer.isConnected)return;root.classList.add('js514Together');root.querySelector('.js514Intro h1').textContent='ひとりじゃなかった。';root.querySelector('.js514Intro p').textContent='仲間と進んだ、72週間。';line.textContent='みんながいたから、ここまで来れた。'},8500));
  timers.push(setTimeout(()=>{if(layer.isConnected)complete()},12900));
  return true;
 };
})();