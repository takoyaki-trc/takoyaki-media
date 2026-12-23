// v3.51: original three-track score and circular PCM synthesizer.
function renderMusic(mode,sr=32000){
const parse=s=>s.split("|").map(bar=>bar.split(" ").map(x=>x.split(":").map(Number)));
const songs={
opening:[112,"64:.5 67:.5 69:1 72:1 71:1|69:1.5 67:.5 64:1 62:1|65:.5 69:.5 72:1 76:1 74:1|72:2 67:1 69:1|64:.5 67:.5 69:1 72:.5 74:.5 76:1|77:1 76:.5 74:.5 72:1 69:1|71:.5 74:.5 77:1 76:1 71:1|69:2 0:1 64:.5 67:.5|72:1 76:1 79:1.5 76:.5|74:1 72:.5 71:.5 67:2|69:.5 72:.5 77:1 76:.5 74:.5 72:1|71:1 67:1 69:2|72:.5 74:.5 76:1 79:1 81:1|79:1 76:1 74:1 72:1|71:.5 74:.5 76:1 74:1 71:1|69:3 0:1","Am Em F C Am F G Am C G F G Am F E Am"],
room:[104,"72:.5 74:.5 76:1 79:.5 76:.5 74:1|72:1 69:.5 72:.5 74:1 76:1|77:.5 76:.5 74:.5 72:.5 69:1 72:1|71:.5 74:.5 67:1 0:1 67:.5 71:.5|72:.5 74:.5 76:1 79:1 81:.5 79:.5|76:.5 74:.5 72:1 69:1 72:1|74:.5 77:.5 76:1 74:.5 72:.5 71:1|72:2 0:1 76:.5 77:.5|79:1 81:.5 79:.5 76:1 74:1|77:1 76:.5 74:.5 72:1 69:1|72:.5 74:.5 76:.5 77:.5 79:1 76:1|74:1 71:1 67:1 71:1|72:.5 76:.5 81:1 79:1 76:1|77:.5 76:.5 74:1 72:1 69:1|71:.5 72:.5 74:1 76:.5 74:.5 71:1|72:2 0:2","C Am F G C Am F C C F C G Am F G7 C"],
jet:[158,"76:.5 76:.25 77:.25 79:.5 76:.5 74:.5 72:.5 74:1|76:.5 79:.5 81:1 79:.5 76:.5 74:1|77:.5 77:.25 79:.25 81:.5 77:.5 76:.5 74:.5 72:1|71:.5 74:.5 77:1 76:.5 74:.5 71:1|76:.5 79:.5 84:1 83:.5 79:.5 76:1|74:.5 76:.5 79:1 81:.5 79:.5 74:1|77:.5 81:.5 84:1 82:.5 81:.5 77:1|76:.5 74:.5 71:1 74:.5 76:.5 0:1|81:.5 81:.25 79:.25 76:.5 79:.5 81:1 84:1|79:.5 76:.5 74:.5 76:.5 79:1 83:1|81:.5 77:.5 76:.5 77:.5 81:1 84:1|83:.5 81:.5 79:1 77:.5 76:.5 74:1|84:.5 83:.5 81:1 79:.5 81:.5 84:1|86:.5 84:.5 83:1 79:.5 76:.5 79:1|77:.5 76:.5 74:.5 71:.5 74:1 76:1|81:1.5 76:.5 0:1 74:.5 76:.5","Am G F G Am G F E Am G F G Am G E Am"]};
// Original tower and arena themes (16 bars, 4/4). Existing themes unchanged.
songs.tower=[84,"76:1 79:.5 81:.5 84:2|83:1 79:1 76:2|77:1 81:1 86:2|84:1.5 81:.5 79:2|76:.5 79:.5 83:1 86:2|84:1 81:1 77:2|74:1 77:1 81:1 79:1|76:3 0:1|81:1 84:1 88:2|86:1 83:1 79:2|84:.5 86:.5 88:1 89:2|88:1 84:1 81:2|79:1 83:1 86:2|84:1 81:1 77:2|76:.5 80:.5 83:1 86:2|81:3 0:1","Am Em Dm F Em F G Am Am G F Am Em Dm E Am"];
songs.battle=[148,"69:.5 69:.5 72:.5 76:.5 77:1 76:1|74:.5 74:.5 77:.5 81:.5 79:1 77:1|76:.5 76:.5 79:.5 83:.5 81:1 79:1|80:.5 83:.5 86:1 83:1 80:1|81:.5 84:.5 88:1 86:.5 84:.5 81:1|79:.5 82:.5 86:1 84:.5 82:.5 79:1|77:.5 81:.5 84:1 83:.5 81:.5 77:1|76:.5 80:.5 83:1 80:1 0:1|88:.5 88:.5 86:.5 84:.5 81:1 84:1|86:.5 86:.5 84:.5 82:.5 79:1 82:1|84:.5 84:.5 83:.5 81:.5 77:1 81:1|83:.5 86:.5 88:1 86:1 83:1|81:.5 84:.5 88:.5 89:.5 88:1 84:1|86:.5 84:.5 81:1 79:.5 77:.5 74:1|80:.5 83:.5 86:1 88:.5 86:.5 83:1|81:1.5 76:.5 69:1 0:1","Am Dm Em E Am G F E Am G F E Am Dm E Am"];
const C={Am:[45,[57,60,64,67]],F:[41,[53,57,60,64]],C:[48,[55,60,64,67]],G:[43,[55,59,62,67]],E:[40,[52,56,59,64]],Dm:[38,[53,57,62,65]],Em:[40,[52,55,59,62]],G7:[43,[55,59,62,65]]};
const [bpm,score,progress]=songs[mode],mel=parse(score),chords=progress.split(" "),beat=60/bpm,n=Math.round(64*beat*sr),L=new Float32Array(n),R=new Float32Array(n),tau=2*Math.PI;
if(mel.length!==16||chords.length!==16||mel.some(m=>Math.abs(m.reduce((s,x)=>s+x[1],0)-4)>1e-6))throw Error("Invalid BGM score");
let seed=221;const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1};
function note(pos,dur,pitch,kind,vol,pan=0){
if(!pitch)return;const tail={bell:.25,pad:.13,lead:.045,pluck:.09,bass:.035,harmony:.06}[kind],a={bell:.006,pad:.065,lead:.014,pluck:.006,bass:.008,harmony:.018}[kind],len=dur*beat,steps=Math.floor((len+tail)*sr),f=440*2**((pitch-69)/12),start=Math.round(pos*beat*sr),gl=Math.sqrt((1-pan)/2),gr=Math.sqrt((1+pan)/2);const harmonics=[1,3,5,7].filter(k=>f*k<sr/2);
for(let i=0;i<steps;i++){const t=i/sr,ph=tau*f*t;let w;
switch(kind){case "lead":w=.24*Math.sin(ph*2);for(const k of harmonics)w+=.68*Math.sin(ph*k)/k;break;
case "bell":w=Math.sin(ph+1.8*Math.exp(-t*6)*Math.sin(ph*2))+.25*Math.sin(ph*3.01)*Math.exp(-t*10);break;
case "pluck":w=(Math.sin(ph)+.42*Math.sin(ph*2)+.18*Math.sin(ph*3))*Math.exp(-t*3.5);break;
case "pad":w=.68*Math.sin(ph)+.22*Math.sin(ph*2)+.1*Math.sin(ph*3);break;
case "bass":w=Math.sin(ph)+.28*Math.sin(ph*2)+.12*Math.sin(ph*3);break;
default:w=Math.sin(ph)+.25*Math.sin(ph*3)}
let env=Math.min(t/a,1)*(t<len?1:Math.max(0,1-(t-len)/tail)**2);if(kind==="lead"||kind==="harmony")env*=.93+.07*Math.sin(tau*5*t);
const x=w*env*vol,j=(start+i)%n;L[j]+=x*gl;R[j]+=x*gr;}
}
function drum(pos,kind,vol){const d={kick:.18,snare:.14,hat:.055,crash:.5}[kind],start=Math.round(pos*beat*sr),pan=kind==="hat"?.22:0,gl=Math.sqrt((1-pan)/2),gr=Math.sqrt((1+pan)/2);let prev=0;
for(let i=0;i<Math.round(d*sr);i++){const t=i/sr,z=noise(),hp=(z-prev)*.5;prev=z;let x;
switch(kind){case "kick":x=Math.sin(tau*(45*t+48*(1-Math.exp(-t*24))/24))*Math.exp(-t*24);break;case "snare":x=(.8*hp+.28*Math.sin(tau*175*t))*Math.exp(-t*25);break;case "hat":x=hp*Math.exp(-t*65);break;default:x=hp*Math.exp(-t*8)}
const j=(start+i)%n;L[j]+=x*vol*gl;R[j]+=x*vol*gr;}}
for(let b=0;b<16;b++){const start=b*4,[root,chord]=C[chords[b]];let pos=start;
for(const [p,d] of mel[b]){note(pos,d*.87,p,mode==="tower"||mode==="opening"&&b<4?"bell":mode==="room"?"pluck":"lead",mode==="tower"?.15:mode==="jet"||mode==="battle"?.20:.19,-.06);if(p&&b>=8)note(pos,d*.8,p-12,"harmony",.043,.32);if(p&&mode==="opening")note(pos+.33,d*.65,p,"bell",.028,.52);pos+=d;}
chord.forEach((p,j)=>note(start,3.85,p,"pad",mode==="tower"?.042:mode==="jet"||mode==="battle"?.034:.029,[-.65,-.2,.2,.65][j]));
if(mode==="tower"){note(start,3.6,root,"bass",.065);for(let j=0;j<8;j++){note(start+j*.5,.42,chord[[0,1,2,3,2,1,3,2][j]]+12,"bell",.026,j%2?.65:-.65);if(j%4===0)note(start+j*.5,1.8,chord[j%3],"pad",.03,.2)}}
else if(mode==="jet"||mode==="battle"){for(let j=0;j<8;j++){note(start+j*.5,.40,root+([3,7].includes(j)?12:[2,6].includes(j)?7:0),"bass",.15);note(start+j*.5,.25,chord[[0,2,1,3,0,2,1,3][j]]+12,"pluck",.06,-.5);drum(start+j*.5,"hat",j%2?.07:.045);}for(const j of [0,1.5,2,3.5])drum(start+j,"kick",.22);for(const j of [1,3])drum(start+j,"snare",.22);if(b%4===0)drum(start,"crash",.10);}
else{for(let j=0;j<4;j++)note(start+j,.77,root+(j%2?7:0),"bass",mode==="room"?.10:.085);for(let j=0;j<8;j++)note(start+j*.5,.35,chord[[0,2,1,3,2,1,3,2][j]]+(mode==="opening"?12:0),mode==="opening"?"bell":"pluck",.055,j%2?.46:-.42);if(mode==="room"||b>=4){for(const j of [0,2])drum(start+j,"kick",.12);for(const j of [1,3])drum(start+j,"snare",.10);for(let j=0;j<8;j++)drum(start+j*.5,"hat",.034);}}}
const dl=L.slice(),dr=R.slice(),s1=Math.floor(.125*beat*sr),s2=Math.floor(.75*beat*sr);let peak=.01;
for(let i=0;i<n;i++){let j=(i-s1+n)%n,k=(i-s2+n)%n;L[i]=Math.tanh((L[i]+dr[j]*.06+dr[k]*.085)*1.8);R[i]=Math.tanh((R[i]+dl[j]*.06+dl[k]*.085)*1.8);peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));}
for(let i=0;i<n;i++){L[i]*=.91/peak;R[i]*=.91/peak;}return {L,R,sr};
}
(function installBGM(){
"use strict";
if(window.parent!==window&&new URLSearchParams(location.search).get("embed")==="1")return;
// One manager per document, even when the script is inadvertently loaded again.
if(window.__chronicleBgmController)return;
const standalone=!document.getElementById("chronicleTitle"),key="takomin_chronicle_bgm_enabled_v1",get=id=>document.getElementById(id);
let enabled=true;try{enabled=localStorage.getItem(key)!=="0"}catch(e){}
let ctx=null,master=null,gain=null,source=null,track="",offset=0,startedAt=0,activeTrack="",unlocked=false,request=0,pageInactive=false,retiring=0;const cache=new Map(),pending=new Map();
// The last interacted-with Chronicle document owns music; older tabs cannot restart it by polling.
const focusKey="takomin_chronicle_music_owner_v469",owner=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
let focusStorage=true;
function ownsMusic(){try{return !focusStorage||localStorage.getItem(focusKey)===owner}catch(e){return true}}
function claimMusic(){if(pageInactive||document.hidden)return false;try{localStorage.setItem(focusKey,owner)}catch(e){focusStorage=false}return ownsMusic()}
function releaseMusic(){try{if(ownsMusic())localStorage.removeItem(focusKey)}catch(e){}}
const vols={opening:.29,room:.26,jet:.31,tower:.27,battle:.31};
function prepare(name){if(cache.has(name))return Promise.resolve(cache.get(name));if(pending.has(name))return pending.get(name);
const job=new Promise((resolve,reject)=>{
const fallback=()=>setTimeout(()=>{try{resolve(renderMusic(name))}catch(e){reject(e)}},0);
try{const url=URL.createObjectURL(new Blob(["const renderMusic="+renderMusic.toString()+";self.onmessage=e=>{try{const a=renderMusic(e.data);self.postMessage(a,[a.L.buffer,a.R.buffer])}catch(err){self.postMessage({error:String(err)})}}"],{type:"text/javascript"}));const w=new Worker(url);URL.revokeObjectURL(url);w.onmessage=e=>{w.terminate();if(e.data.error)reject(Error(e.data.error));else resolve(e.data)};w.onerror=()=>{w.terminate();fallback()};w.postMessage(name);}catch(e){fallback()}
}).then(data=>{cache.set(name,data);return data}).finally(()=>pending.delete(name));pending.set(name,job);return job;}
// Each playing track has its own gain bus; silence the old bus before starting another.
function disposeMusic(s,g){
 if(g){try{const t=ctx.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(0,t)}catch(e){}try{g.disconnect()}catch(e){}}
 if(s){try{s.stop()}catch(e){}try{s.disconnect()}catch(e){}}
}
function stop(keep){
 request++;
 const s=source,g=gain;source=null;gain=null;activeTrack="";
 if(s&&keep&&ctx)offset+=Math.max(0,ctx.currentTime-startedAt);
 disposeMusic(s,g);
 if(!keep)offset=0;
}
// At title/room boundaries, retire the entire previous Web Audio engine, not only
// its known source. This also kills any orphaned nodes in that context.
function retireContext(){
 const old=ctx,m=master;
 stop(false);ctx=null;master=null;
 if(m){try{m.gain.cancelScheduledValues(old.currentTime);m.gain.setValueAtTime(0,old.currentTime)}catch(e){}try{m.disconnect()}catch(e){}}
 if(!old||old.state==="closed")return;
 retiring++;
 let done=false;
 const finish=()=>{if(done)return;done=true;retiring--;sync()};
 try{Promise.resolve(old.close()).then(finish,()=>{try{Promise.resolve(old.suspend()).then(finish,finish)}catch(e){finish()}})}catch(e){try{Promise.resolve(old.suspend()).then(finish,finish)}catch(e){finish()}}
}
function ensureContext(){
 if(!enabled||!unlocked||!ownsMusic()||pageInactive||document.hidden)return;
 try{
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  if(!ctx||ctx.state==="closed"){ctx=new A();master=ctx.createGain();master.gain.setValueAtTime(1,ctx.currentTime);master.connect(ctx.destination)}
  const current=ctx;
  if(current.state!=="running")current.resume().then(()=>{if(ctx===current)sync()}).catch(()=>{});
 }catch(e){console.warn("Chronicle BGM:",e)}
}
let lotteryUntil=0,returnFade=false;
function ramp442(from,to){
 if(!ctx||!gain)return;
 const t=ctx.currentTime,p=gain.gain;
 p.cancelScheduledValues(t);p.setValueAtTime(from,t);p.linearRampToValueAtTime(to,t+.8);
}
window.lottery442={
 context:()=>enabled&&ownsMusic()&&ctx?.state==="running"?ctx:null,
 enter(){
  if(source&&track==="room"&&ctx.state==="running"){
   lotteryUntil=ctx.currentTime+.8;ramp442(gain.gain.value,0);
   setTimeout(sync,810);
  }
 },
 exit(){
  lotteryUntil=0;
  if(source&&track==="room")ramp442(gain.gain.value,vols.room);
  else returnFade=enabled&&unlocked;
  sync();
 }
};
function view(){if((get("tako432")&&(!source||ctx.currentTime>=lotteryUntil))||pageInactive||document.hidden||document.getElementById("support397"))return {name:track||"opening",paused:true};
if(get("towerMain"))return {name:"tower",paused:get("towerMain").hidden};
if(get("battleHud"))return {name:"battle",paused:false};
if(standalone){const p=get("pause");const started=get("screen")?.classList.contains("ended")||p?.textContent==="一時停止";return {name:"opening",paused:!started};}
if(get("dxGameHost")?.classList.contains("on")){let paused=!!window.__jetPending?.result;try{const d=get("dxGameFrame")?.contentDocument;paused=paused||!!d?.body?.classList.contains("jetPaused")}catch(e){}return {name:"jet",paused};}
if(get("chronicleOpening")&&!get("chronicleOpening").hidden){let paused=false;try{paused=!!get("chronicleMovie")?.contentDocument?.getElementById("pause")?.textContent.includes("再開")}catch(e){}return {name:"opening",paused};}
return {name:window.__chronicleTitleActive?"opening":"room",paused:false};}
function sync(){
 const v=view();
 if(v.name!==track){const oldTrack=track;track=v.name;
  if((oldTrack==="room"&&track==="opening")||(oldTrack==="opening"&&track==="room")){retireContext();ensureContext();}
  else stop(false);
 }
 if(!enabled||!unlocked||!ownsMusic()||!ctx||ctx.state!=="running"||v.paused||retiring){if(source||gain||activeTrack)stop(true);return;}
 if(source||activeTrack===track)return;
 const name=track,token=++request,context=ctx;activeTrack=name;
 prepare(name).then(data=>{
  // The scene may have changed while PCM was generated. Never start stale audio.
  const now=view();
  if(token!==request||track!==name||now.name!==name||now.paused||!enabled||!unlocked||!ownsMusic()||retiring||ctx!==context||context.state!=="running"||source){if(token===request&&!source)activeTrack="";return;}
  let s=null,g=null;
  try{
   const b=ctx.createBuffer(2,data.L.length,data.sr);b.getChannelData(0).set(data.L);b.getChannelData(1).set(data.R);
   g=ctx.createGain();g.gain.setValueAtTime(0,ctx.currentTime);g.connect(master);
   s=ctx.createBufferSource();s.buffer=b;s.loop=true;s.connect(g);
   // Publish the only active nodes before starting, so even a failed start is cleaned up.
   gain=g;source=s;
   if(returnFade&&name==="room")ramp442(0,vols[name]);
   else g.gain.setValueAtTime(vols[name],ctx.currentTime);
   returnFade=false;offset=((offset%b.duration)+b.duration)%b.duration;startedAt=ctx.currentTime;s.start(0,offset);
  }catch(e){
   if((s&&source===s)||(g&&gain===g))stop(true);else{disposeMusic(s,g);activeTrack="";}
   console.warn("Chronicle BGM:",e);
  }
 }).catch(e=>{if(token===request)activeTrack="";console.warn("Chronicle BGM:",e);});
}
// Core calls this synchronously after title/room changes; polling remains for overlays/iframe states.
window.__chronicleBgmController=Object.freeze({sceneChanged:sync,audioOutput:()=>enabled&&ownsMusic()&&!pageInactive&&!document.hidden&&ctx?.state==='running'?{ctx,master}:null});
function unlock(){if(!enabled||!claimMusic())return;unlocked=true;ensureContext();sync()}
const btns=[];function paint(){for(const b of btns){b.textContent=enabled?"♪ ON":"♪ OFF";b.setAttribute("aria-pressed",String(enabled));b.setAttribute("aria-label",enabled?(get("towerMain")||get("battleHud")?"音楽・効果音をオフにする":"BGMをオフにする"):(get("towerMain")||get("battleHud")?"音楽・効果音をオンにする":"BGMをオンにする"));}}
function mount(parent,extra=""){if(!parent)return;const b=document.createElement("button");b.type="button";b.className="chronicleBgmButton "+extra;b.addEventListener("click",()=>{enabled=!enabled;try{localStorage.setItem(key,enabled?"1":"0")}catch(e){}paint();if(enabled)unlock();else stop(true);});parent.append(b);btns.push(b);}
const css=document.createElement("style");css.textContent=".chronicleBgmButton{flex:0 0 auto;min-height:32px!important;padding:4px 7px!important;border:1px solid #b99a60!important;border-radius:5px!important;background:#252432!important;color:#ffeac0!important;font:bold 11px system-ui,sans-serif!important;white-space:nowrap!important;cursor:pointer;touch-action:manipulation}.chronicleBgmTitle{position:absolute;top:28px;right:10px;z-index:4}.chronicleBgmButton[aria-pressed=false]{opacity:.75}#dxGameHost .dxTop{gap:4px;padding-left:6px;padding-right:6px}#dxGameHost .dxTop span{min-width:0;overflow:hidden;text-overflow:ellipsis}.chronicleMovieTools{gap:4px!important}.chronicleMovieTools button{padding-left:6px!important;padding-right:6px!important}";
document.head.append(css);
if(standalone)mount(document.querySelector(".top"));else{mount(document.querySelector(".chronicleStage"),"chronicleBgmTitle");mount(document.querySelector(".chronicleMovieTools"));mount(document.querySelector(".careerTools"));mount(document.querySelector("#dxGameHost .dxTop"));}
paint();
for(const event of ["pointerdown","touchend","keydown","click"])document.addEventListener(event,e=>{if(e.target?.closest?.(".chronicleBgmButton"))return;if(!unlocked||ctx?.state!=="running"||!ownsMusic())unlock();},{capture:true,passive:true});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&enabled&&unlocked){claimMusic();ensureContext()}sync()});window.addEventListener("pagehide",()=>{pageInactive=true;stop(true);releaseMusic()});window.addEventListener("pageshow",()=>{pageInactive=false;if(enabled&&unlocked){claimMusic();ensureContext()}sync()});window.addEventListener("focus",()=>{if(enabled&&unlocked&&!document.hidden){claimMusic();ensureContext();sync()}});
window.addEventListener("storage",e=>{if(e.key===focusKey){if(!ownsMusic()){if(ctx&&!get("tako432")&&(track==="opening"||track==="room"))retireContext();else stop(true)}return}if(e.key===key){enabled=e.newValue!=="0";paint();if(!enabled)stop(true);else sync()}});
setInterval(sync,200);
if(enabled)prepare(get("towerMain")?"tower":get("battleHud")?"battle":"opening").catch(()=>{}); // generation in a worker, without autoplay
})();
