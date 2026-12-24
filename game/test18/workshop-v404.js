// Production workshop. Keep the game reward and collection pipeline in judgeDrawing.
(()=>{
const template=document.createElement('template');
template.innerHTML="<style>\n*{box-sizing:border-box}:host{display:block;text-align:left;margin:0;background:#201729;color:#482b21;font:bold 14px system-ui;overscroll-behavior:none}main{margin:auto;max-width:640px;background:#fff6dc;min-height:100%;padding:0 10px calc(22px + env(safe-area-inset-bottom))}header{margin:0 -10px 10px;padding:12px 14px;background:#422639;color:#ffe6ac;border-bottom:3px solid #d39a51;display:flex;align-items:center;justify-content:space-between}h1{font-size:19px;margin:0}small{font-size:11px}button,input{font:inherit;color:inherit;min-width:0}button{cursor:pointer;touch-action:manipulation;border-radius:10px;border:1.6px solid #a77c4b;background:#fff9e8;box-shadow:0 2px #b49264;min-height:38px;padding:4px}button:disabled{opacity:.45}button:active{transform:translateY(2px)}button.on,.on{background:#883836;color:white;border-color:#572326;box-shadow:0 2px #572326}section,nav,.row{display:flex;gap:6px;align-items:center;margin:10px 0}section button,nav button,.grow{flex:1}section button{font-size:15px}nav button{font-size:11px;padding:4px 0}svg{display:block;margin:0 auto 2px;width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round}\n#view{position:relative;aspect-ratio:100/71;overflow:hidden;touch-action:none;outline:3px solid #68452c;background:#fff;cursor:crosshair;margin:13px 3px 8px;user-select:none;-webkit-touch-callout:none}#paper{position:absolute;width:100%;height:100%;transform-origin:0 0}canvas,#grid{position:absolute;width:100%;height:100%;inset:0}#grid{background-image:linear-gradient(#5b41442e 1px,transparent 1px),linear-gradient(90deg,#5b41442e 1px,transparent 1px);background-size:2.5% calc(100% / 28)}\n.row button{min-width:36px;font-size:16px}#reset{font-size:12px}#palette{display:grid;grid-template-columns:repeat(10,1fr);gap:6px;margin:9px 2px}#palette button{aspect-ratio:1;border-radius:50%;min-height:0;border:1px solid #4529264a;box-shadow:0 1px #785837}#palette .picked{outline:2px solid #442431;outline-offset:2px}input[type=color]{height:38px;width:45px;background:white;border-radius:8px}input[type=range]{accent-color:#ac4734;width:25%}p{margin:6px 0;font-size:12px;text-align:center;color:#805932}#title{background:white;padding:9px;border:2px solid #c39865;border-radius:8px;font-size:16px;width:40%}.gold{background:linear-gradient(#ffe58b,#ffae44);box-shadow:0 3px #974f26;font-size:15px!important;padding:8px 12px}dialog{background:#fff6dc;border:3px solid #bc874c;border-radius:16px;text-align:center;width:min(96%,440px);color:inherit}dialog::backdrop{background:#150e20d9}#card{display:block;margin:8px auto;max-width:100%;max-height:68dvh;border-radius:9px}#status{color:#ffdc91}\n#ask{width:min(90vw,365px);padding:6px;background:#412534;border:3px solid #ffda81;box-shadow:0 0 0 4px #371d24,0 8px 0 #1d0d19}\n#ask article{background:#fff4d5;border:2px solid #ba853f;border-radius:10px;padding:0 12px 15px}\n#ask h2{background:#863937;color:#ffe7a0;font-size:16px;letter-spacing:.12em;margin:0 -12px 17px;padding:10px;border-radius:8px 8px 0 0;border-bottom:3px solid #e6b359}\n#chip{display:inline-block;width:32px;height:32px;border:2px solid #54372c;box-shadow:0 2px #ab834b;border-radius:7px;vertical-align:middle;margin-right:8px}\n#question{font-size:clamp(15px,4.6vw,19px);vertical-align:middle}\n#ask p{font-size:13px;margin:12px 0 16px}\n#ask section{margin:0;gap:10px}#ask button{min-height:46px;padding:4px;font-size:14px!important}\n#show{width:100%;font-size:19px!important;min-height:50px;border:2px solid #985323;margin-bottom:6px}\n#modal a:not([hidden]){display:block;color:#733921;margin:12px}\n#skip{display:block;margin:14px auto;padding:6px 20px}#notice{color:#913121;font-size:14px}header{padding-top:max(12px,env(safe-area-inset-top))}#ask{color:#482b21}</style>\n<main>\n<header><h1>🐙 お絵かき工房</h1><small id=\"status\">制作中</small></header>\n<div class=\"row\" style=\"background:#ffe8ad;border-radius:10px;padding:5px 7px\"><div class=\"grow\"><small style=\"color:#933c21\">🎯 今回のお題</small><div id=\"topic\" style=\"font-size:16px\"></div></div></div>\n<section><button id=\"free\" class=\"on\">✎ 自由に描く</button><button id=\"pixel\">▦ ドット絵</button></section>\n<div class=\"row\"><button id=\"undo\" aria-label=\"元に戻す\">↶</button><button id=\"redo\" aria-label=\"やり直す\">↷</button><small class=\"grow\" style=\"text-align:center\">２本指で移動・拡大</small><button id=\"minus\">−</button><button id=\"reset\">100%</button><button id=\"plus\">＋</button></div>\n<div id=\"view\"><div id=\"paper\"><canvas id=\"c\" width=\"1000\" height=\"710\"></canvas><div id=\"grid\" hidden></div></div></div>\n<nav id=\"tools\"></nav>\n<div class=\"row\"><input id=\"color\" type=\"color\" value=\"#302432\" aria-label=\"好きな色\"><label for=\"size\">太さ</label><input class=\"grow\" id=\"size\" type=\"range\" min=\"1\" max=\"100\" value=\"18\"><output id=\"width\">18px</output><button id=\"clear\" style=\"font-size:12px\">白紙に</button></div>\n<div id=\"palette\"></div><button id=\"solid\" style=\"width:100%\">選んだ色で全面を塗る</button>\n<div class=\"row\"><label for=\"title\">カード名</label><input class=\"grow\" id=\"title\" placeholder=\"カード名\" maxlength=\"24\"></div><button class=\"gold\" id=\"show\">🔥 カードを作成する ▶</button>\n<p id=\"notice\" role=\"status\">２筆以上描いて完成させよう！</p><button id=\"skip\">描かずに終了</button>\n</main>\n<dialog id=\"ask\" aria-labelledby=\"question\"><article><h2>◆ お絵かき工房 ◆</h2><span id=\"chip\"></span><b id=\"question\"></b><p>今の絵は「元に戻す」で戻せるたこ！</p><section><button id=\"stay\" autofocus>やめる</button><button class=\"gold\" id=\"apply\"></button></section></article></dialog>\n";
cardEvent=function(){
 if(state.eventDone||fatigueActive()||$('workshop404')?.isConnected&&!$('overlay').classList.contains('hidden'))return;
 const owner=state,week=state.day;
 state.eventPending=true;
 if(!Array.isArray(state.usedCardTopics))state.usedCardTopics=[];
 const previous=state.workshop404;
 assignedCardTopic=previous?.week===week&&CARD_TOPICS.find(t=>t.name===previous.topic);
 if(!assignedCardTopic){
  let pool=CARD_TOPICS.filter(t=>!state.usedCardTopics.includes(t.name));
  if(!pool.length){state.usedCardTopics=[];pool=CARD_TOPICS}
  assignedCardTopic=pool[Math.floor(Math.random()*pool.length)];
  state.usedCardTopics.push(assignedCardTopic.name);
  state.workshop404={week,topic:assignedCardTopic.name,id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)};
 }
 const id=state.workshop404.id;
 save();
 open('🎨 トレカ制作大会 '+(careerCardWeeks().indexOf(week)+1),'<style>#panel:has(#workshop404){padding:0!important;width:min(100%,640px)!important;max-height:96dvh!important;overflow:auto!important;touch-action:auto!important}#panel:has(#workshop404)>h2,#panel:has(#workshop404)>#closePanel{display:none!important}</style><div id="workshop404"></div>');
 const host=$('workshop404'),root=host.attachShadow({mode:'open'});
 root.append(template.content.cloneNode(true));

const el=id=>root.getElementById(id),c=el('c'),ctx=c.getContext('2d',{willReadFrequently:true}),view=el('view'),W=c.width,H=c.height,key='takomin-workshop-404';
const colors='302432 775041 c88c61 ffc79f fff0c8 ffffff c1c8d7 737b98 393e65 181224 b62742 ff4945 ff89a4 ff9025 ffdb33 93d744 258b60 45cdea 3073df 994fc1'.split(' ');
let tool=0,dot=false,ink='#302432',zoom=1,tx=0,ty=0,undo=[],redo=[],before,start,last,pinch,blocked=false,saving,ready=true;
const fingers=new Map(),snap=()=>Object.assign(ctx.getImageData(0,0,W,H),{metrics:stats}),put=a=>{ctx.putImageData(a,0,0);stats=a.metrics},clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
function white(){ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H)}
function persist(){
 if(!ready||before||!host.isConnected||state!==owner||owner.eventDone||owner.day!==week)return;
 clearTimeout(saving);
 try{localStorage.setItem(key,JSON.stringify({id,png:c.toDataURL(),title:el('title').value,stats}));el('status').textContent='下書き保存済み'}catch{el('status').textContent='下書き保存不可'}
}
function update(){el('undo').disabled=!undo.length;el('redo').disabled=!redo.length;clearTimeout(saving);saving=setTimeout(persist,450)}
function commit(a){undo.push(a);if(undo.length>14)undo.shift();redo=[];update()}
const ask=el('ask');
function requestPaint(blank){
 if(!ready||ask.open)return;
 cancel();el('chip').style.display='inline-block';
 ask.querySelector('p').textContent='今の絵は「元に戻す」で戻せるたこ！';
 const shade=blank?'#ffffff':ink;
 el('chip').style.background=shade;
 el('question').textContent=blank?'白紙に戻す？':'この色で全面を塗る？';
 el('apply').textContent=blank?'白紙にする':'全面を塗る';
 el('apply').onclick=()=>{
  const a=snap();ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);stats={strokes:0,length:0,colors:blank?[]:[shade]};commit(a);ask.close()
 };
 ask.showModal()
}
el('stay').onclick=()=>ask.close();
el('solid').onclick=()=>requestPaint(false);
el('clear').onclick=()=>requestPaint(true);
white();
el('topic').textContent=assignedCardTopic.name;
let stats={strokes:0,length:0,colors:[]},distance=0;
function record(){
 const change=snap(),a=new Uint32Array(change.data.buffer),b=new Uint32Array(before.data.buffer);
 if(!a.some((v,i)=>v!==b[i]))return;
 const shades=new Set(stats.colors);
 if(tool!==1)shades.add(ink);
 stats={strokes:stats.strokes+1,length:stats.length+distance,colors:[...shades]};
 commit(before)
}
try{
 const draft=JSON.parse(localStorage.getItem(key));
 if(draft?.id===id&&draft.png?.startsWith('data:image/png;')&&Array.isArray(draft.stats?.colors)){
  ready=false;const img=new Image();
  img.onload=()=>{ctx.drawImage(img,0,0);stats=draft.stats;el('title').value=draft.title;ready=true;update()};
  img.onerror=()=>{ready=true;update()};img.src=draft.png
 }
}catch{}
update();
const life=new AbortController();
window.addEventListener('pagehide',persist,{signal:life.signal});
el('title').oninput=update;el('title').onkeydown=e=>e.stopPropagation();
function cancel(){if(before)put(before);before=null;blocked=!!fingers.size}
for(const [id,src,dst] of [['undo',()=>undo,()=>redo],['redo',()=>redo,()=>undo]])el(id).onclick=()=>{cancel();if(src().length){dst().push(snap());put(src().pop());update()}};
function fit(z,x,y){zoom=clamp(z,1,8);tx=clamp(x,view.clientWidth*(1-zoom),0);ty=clamp(y,view.clientHeight*(1-zoom),0);el('paper').style.transform='translate('+tx+'px,'+ty+'px) scale('+zoom+')';el('reset').textContent=Math.round(zoom*100)+'%'}
function scale(k){k=clamp(zoom*k,1,8)/zoom;fit(zoom*k,tx*k+view.clientWidth*(1-k)/2,ty*k+view.clientHeight*(1-k)/2)}
el('minus').onclick=()=>scale(1/1.5);el('plus').onclick=()=>scale(1.5);el('reset').onclick=()=>fit(1,0,0);window.addEventListener('resize',()=>fit(zoom,tx,ty),{signal:life.signal});
function mode(d){dot=d;el('grid').hidden=!d;c.style.imageRendering=d?'pixelated':'auto';el('pixel').classList.toggle('on',d);el('free').classList.toggle('on',!d);el('size').disabled=d;el('width').textContent=d?'1マス':el('size').value+'px'}
el('free').onclick=()=>mode(false);el('pixel').onclick=()=>mode(true);el('size').oninput=()=>mode(false);
function select(i){tool=i;[...el('tools').children].forEach((b,j)=>b.classList.toggle('on',i===j))}
const paths=['M4 16L16 4L20 8L8 20L3 21Z M13 7L17 11','M3 14L14 3L21 10L11 20H9Z M8 9L15 16 M10 20H21','M4 3L13 12 M3 13L13 3L21 11L11 21Z M19 17L20 20','M4 20L20 4','M3 5H21V19H3Z','M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12','M4 17L16 5L19 8L7 20L3 21Z M12 5L19 12 M16 6L19 3L21 5L18 8'];
'ペン 消しゴム 塗る 直線 四角 丸 色取り'.split(' ').forEach((name,i)=>{const b=document.createElement('button');b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'+name;b.onclick=()=>select(i);el('tools').append(b)});select(0);
function color(v){ink=el('color').value=v;[...el('palette').children].forEach((b,i)=>b.classList.toggle('picked','#'+colors[i]===v));if(tool===1||tool===6)select(0)}
colors.forEach(v=>{const b=document.createElement('button');b.style.background='#'+v;b.ariaLabel='#'+v;b.onclick=()=>color('#'+v);el('palette').append(b)});el('color').oninput=e=>color(e.target.value);color(ink);
function fill(x,y){
 const im=snap(),a=new Uint32Array(im.data.buffer),q=new Int32Array(W*H),s=y*W+x,old=a[s],n=parseInt(ink.slice(1),16),v=(0xff000000|(n&255)<<16|n&65280|n>>16)>>>0;
 if(old===v)return;
 const seen=new Uint8Array(a.length);
 let end=0;function add(i){
  if(i<0||i>=a.length||seen[i])return;
  seen[i]=1;
  const b=a[i];
  if(b===old||Math.max(Math.abs((b&255)-(old&255)),Math.abs((b>>8&255)-(old>>8&255)),Math.abs((b>>16&255)-(old>>16&255)))<=14){a[i]=v;q[end++]=i}
 }
 add(s);for(let j=0;j<end;j++){const i=q[j];if(i%W)add(i-1);if(i%W<W-1)add(i+1);add(i-W);add(i+W)}put(im)
}
function draw([x,y],[u,v]){
 ctx.strokeStyle=ctx.fillStyle=tool===1?'#ffffff':ink;
 if(dot){
 const cell=(i,j)=>ctx.fillRect(i*25,Math.round(j*H/28),25,Math.round((j+1)*H/28)-Math.round(j*H/28));
 const line=(a,b,d,e)=>{const steps=Math.max(1,Math.abs(d-a),Math.abs(e-b));for(let k=0;k<=steps;k++)cell(Math.round(a+(d-a)*k/steps),Math.round(b+(e-b)*k/steps))};
 x=Math.floor(x/25);u=Math.floor(u/25);y=Math.floor(y*28/H);v=Math.floor(v*28/H);
 if(tool===4){line(x,y,u,y);line(u,y,u,v);line(u,v,x,v);line(x,v,x,y)}
 else if(tool===5){for(let i=0;i<360;i++){const t=i*Math.PI/180;cell(Math.round((x+u+(u-x)*Math.cos(t))/2),Math.round((y+v+(v-y)*Math.sin(t))/2))}}
 else line(x,y,u,v);return
 }
 ctx.lineWidth=+el('size').value;ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();
 if(tool===4)ctx.rect(x,y,u-x,v-y);
 else if(tool===5)ctx.ellipse((x+u)/2,(y+v)/2,Math.abs(u-x)/2,Math.abs(v-y)/2,0,0,Math.PI*2);
 else{ctx.moveTo(x,y);ctx.lineTo(u,v)}ctx.stroke()
}
function pos(e){const r=view.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function point([x,y]){const r=view.getBoundingClientRect();return [clamp(Math.floor((x-tx)*W/r.width/zoom),0,W-1),clamp(Math.floor((y-ty)*H/r.height/zoom),0,H-1)]}
function pair(){const [[a,b],[d,e]]=fingers.values();return {x:(a+d)/2,y:(b+e)/2,r:Math.max(1,Math.hypot(a-d,b-e))}}
view.onpointerdown=e=>{
 if(!ready||e.button!==0)return;
 view.setPointerCapture(e.pointerId);fingers.set(e.pointerId,pos(e));
 if(fingers.size>1){cancel();pinch={...pair(),tx,ty,zoom};return}
 distance=0;start=last=point(pos(e));before=snap();if(tool!==6&&tool!==2)draw(start,start)
};
view.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return;fingers.set(e.pointerId,pos(e));
 if(fingers.size>=2){const p=pair(),z=clamp(pinch.zoom*p.r/pinch.r,1,8);fit(z,p.x-(pinch.x-pinch.tx)*z/pinch.zoom,p.y-(pinch.y-pinch.ty)*z/pinch.zoom);return}
 if(blocked||!before||tool===6||tool===2)return;
 const pt=point(pos(e));
 const dx=Math.abs(pt[0]-start[0]),dy=Math.abs(pt[1]-start[1]);
 if(tool===3)distance=Math.hypot(dx,dy);
 else if(tool===4)distance=2*(dx+dy);
 else if(tool===5)distance=Math.PI*Math.hypot(dx,dy)/Math.SQRT2;
 else distance+=Math.hypot(pt[0]-last[0],pt[1]-last[1]);if(tool>=3){put(before);draw(start,pt)}else draw(last,pt);last=pt
};
view.onpointerup=view.onpointercancel=e=>{
 if(!fingers.has(e.pointerId))return;
 if(e.type==='pointercancel')cancel();
 if(before&&!blocked){
 if(tool===6)color('#'+Array.from(ctx.getImageData(...start,1,1).data.slice(0,3),n=>n.toString(16).padStart(2,'0')).join(''));
 else{if(tool===2)fill(...start);else view.onpointermove(e);record()}before=null
 }
 fingers.delete(e.pointerId);if(!fingers.size)blocked=false;
};

 const observer=new MutationObserver(()=>{
  if(!host.isConnected){life.abort();clearTimeout(saving);observer.disconnect()}
 });
 observer.observe($('panel'),{childList:true});
 function active(){return ready&&host.isConnected&&state===owner&&state.day===week&&!state.eventDone&&!el('show').disabled}
 function discard(){
  life.abort();clearTimeout(saving);
  if(owner.workshop404?.id===id)delete owner.workshop404;
  try{if(JSON.parse(localStorage.getItem(key))?.id===id)localStorage.removeItem(key)}catch{}
 }
 el('skip').onclick=()=>{
  if(!active())return;
  cancel();el('chip').style.display='none';
  el('question').textContent='今回は制作を見送る？';
  ask.querySelector('p').textContent='下書きは消えて、今週の制作は終了します。';
  el('apply').textContent='見送る';
  el('apply').onclick=()=>{
   if(!active())return;
   ask.close();discard();state.eventPending=false;state.eventDone=true;
   if(state.beginnerEarlyCard&&state.day===3)state.beginnerEarlyCardDone=true;
   state.log.unshift('WEEK '+state.day+' トレカ制作を見送った');save();render();close();msg('今回は制作を見送った！')
  };
  ask.showModal()
 };
 el('show').onclick=()=>{
  if(!active()||fingers.size)return;
  if(stats.strokes<2){el('notice').textContent='⚠️ もう少し描いてから完成してね（２筆以上）';return}
  persist();
  drawCanvas=c;drawCtx=ctx;drawStrokes=stats.strokes;drawSegments=stats.length;
  drawColors=new Set(stats.colors);drawBounds=null;
  pendingCustomCardTitle=el('title').value.trim()||'無題のトレカ';
  host.inert=true;
  judgeDrawing(el('show'),discard)
 };
};
})();