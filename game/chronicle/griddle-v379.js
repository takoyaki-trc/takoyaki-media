/* Takomin Chronicle 3.79 — independent practice and optional AI wait game */
window.TakoGriddle=(()=>{
 const W=360,H=590, cream='#fff3ce',gold='#ffcc5b',ink='#301920';
 const pos=i=>[76+i%3*104,221+Math.floor(i/3)*100];
 function paint(c,g,t){
  const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)};
  const txt=(s,x,y,size,col=cream,stroke=0)=>{
   c.font='900 '+size+'px "Noto Sans JP","Noto Sans CJK JP",sans-serif';c.textBaseline='middle';c.textAlign='center';
   if(stroke){c.lineWidth=stroke;c.strokeStyle=ink;c.strokeText(s,x,y)}
   c.fillStyle=col;c.fillText(s,x,y)
  };
  const panel=(x,y,w,h,col,edge)=>{
   box(x+4,y,w-8,h,edge);box(x,y+4,w,h-8,edge);box(x+3,y+5,w-6,h-10,col);box(x+6,y+3,w-12,h-6,col)
  };
  const disc=(x,y,r,col)=>{
   for(let j=-r;j<=r;j++){let d=Math.round(Math.sqrt((r+.2)**2-j*j));box(x-d*3,y+j*3,6*d+3,3,col)}
  };
  function sparkle(x,y,a){
   box(x-a,y-1,2*a+2,3,cream);box(x-1,y-a,3,2*a+2,cream)
  }
  box(0,0,W,H,'#542723');
  for(let j=0;j<24;j++){box(0,j*26,360,3,'#361820');box(0,j*26+3,360,2,'#7a3930');box(j*73%320,j*26+11,39,2,'#693029')}
  for(let i=0;i<12;i++){const x=i*30,d=i%2;box(x,0,30,27,d?cream:'#db3a29');box(x+3,27,24,4,d?'#eca95a':'#971e20');box(x,22,30,5,d?'#ffcd84':'#b5221e')}
  panel(53,11,254,51,'#a21f24',gold);
  txt('たこ焼き職人',180,36,26,cream,3);sparkle(77,35,6);sparkle(281,35,6);
  panel(13,71,334,64,'#281923','#c9904c');
  for(let i=0;i<3;i++){
   if(i)box(14+i*111,82,2,41,'#704233');
   txt(['成功','スコア','コンボ'][i],69+i*111,88,12,'#eec485');
   txt([g.hits,g.score,g.combo][i]+'',69+i*111,113,23,i===1?gold:cream)
  }
  txt(g.end?(g.practice?'時間終了！':'カード完成！'):'金色に光ったらタップ！',180,154,17,cream,3);
  panel(11,171,338,304,'#272431','#171422');panel(15,174,330,297,'#393745','#82767a');
  for(const x of [23,333])for(const y of [182,459]){box(x,y,5,5,'#b3a399');box(x,y+2,5,1,'#392d32')}
  g.cells.forEach((a,i)=>{
   let [x,y]=pos(i),dt=t-a.start,ready=dt>=a.heat&&dt<a.heat+a.window,age=t-a.hit;
   disc(x,y+3,15,'#211820');disc(x,y,15,ready?'#ffd440':'#665f68');disc(x,y,14,ready?'#ff8e22':'#171824');
   if(dt>=0||age<580){
    let type=age<410?a.type:ready?'ok':dt<a.heat*.48?'raw':'warm';
    const pal={raw:['#b46f39','#ffe0a1','#fff7d1'],warm:['#a84a1c','#efa44a','#ffda7a'],ok:['#92310d','#e57013','#ffb62d'],burn:['#231721','#4c2a25','#71422b'],early:['#b46f39','#ffe0a1','#fff7d1']}[type];
    c.save();c.translate(x,y);
    if(age<410&&type==='ok'){c.translate(0,-18*Math.sin(age/410*Math.PI));c.scale(1,Math.cos(age/410*Math.PI*2))}
    disc(0,0,12,'#3c1915');disc(0,-1,11,pal[0]);disc(-2,-5,10,pal[1]);disc(-5,-10,8,pal[2]);
    for(let k=0;k<16;k++)box(((k*13+i*7)%41)-21,((k*23+i*4)%37)-19,5,4,k%3?pal[1]:pal[0]);
    box(-20,-19,9,4,cream);box(-23,-15,6,5,cream);
    if(type==='ok'){
     disc(-1,-6,9,'#7d250e');disc(-2,-10,8,'#ad3712');
     for(let j=-2;j<=2;j++)for(let k=-6;k<=6;k++){let yy=j*9+Math.round(Math.sin(k*.65)*4);if(k*k*16+yy*yy<575)box(k*4-1,yy-10,4,4,cream)}
     for(let k=0;k<11;k++)box((k*19)%35-18,(k*23)%30-23,5,4,k%2?'#4f8826':'#8dba32')
    }
    c.restore();
    if(ready&&age>=410){sparkle(x+30,y-30,6+Math.round(2*Math.sin(t/90)));sparkle(x-32,y+10,5);txt('今！',x+2,y+24,16,cream,4)}
    if(age<580)txt({early:'生焼け',burn:'黒焦げ',ok:'PERFECT!'}[a.type],x,y-7-age*.03,15,a.type==='ok'?gold:cream,4)
   }
  });
  for(let j=0;j<8;j++){let h=6+Math.floor(4*Math.sin(t/105+j*2));box(40+j*39,483-h,9,h,'#fe6229');box(43+j*39,481-h,3,h,'#ffc236')}
  const status=g.end?(g.practice?'最高 '+g.best+' 点　／　最大 '+g.max+' コンボ':'焼き上がり！　'+g.score+' 点'):g.practice?'練習　残り '+Math.ceil((30000-t)/1000)+' 秒':'カード制作中　'+Math.floor(t/1000)+' 秒';
  txt(status,180,503,15,gold);
  box(22,520,316,5,'#30151b');box(22,520,g.practice?Math.round(316*Math.max(0,1-t/30000)):316,5,g.practice?'#8fd078':'#bc7654');
  if(!g.practice&&!g.end)box(22+Math.round(282*(1+Math.sin(t/525))/2),520,34,5,gold);
  if(!g.end)txt(g.practice?'タップで返そう！　早すぎても遅すぎてもコンボ終了':'遊ばず待っても採点・報酬は同じ',180,548,12,cream);
 }
 function reset(a,t){
  a.start=t;a.heat=1500+Math.random()*1800;a.window=1600;
 }
 function create(practice){
  return {practice,cells:Array.from({length:9},(_,i)=>{const a={hit:-9999};reset(a,0);a.heat=550+((i*5+2)%9)*460;return a}),score:0,hits:0,combo:0,max:0,best:0,end:false};
 }
 function update(g,t,tap=-1){
  if(g.end)return;
  g.cells.forEach((a,i)=>{
   if(t<a.start)return;
   const dt=t-a.start;
   if(dt>=a.heat+a.window||i===tap){
    a.type=dt>=a.heat+a.window?'burn':dt<a.heat?'early':'ok';a.hit=t;
    if(a.type==='ok'){g.hits++;g.combo++;g.score+=100+Math.min(10,g.combo-1)*10;g.max=Math.max(g.max,g.combo)}
    else g.combo=0;
    reset(a,t+690+Math.random()*340);a.window=Math.max(1050,1600-g.hits*18)
   }
  })
 }
 function start(practice=false){
  const root=document.createElement('div');
  root.style.cssText='position:fixed;inset:0;background:#160e16ef;z-index:2147483647;display:grid;place-items:center;overscroll-behavior:contain;touch-action:none;user-select:none;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)';
  root.innerHTML='<div style="position:relative;width:min(100vw,58vh,470px);width:min(100vw,calc((100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom)) * 0.6),470px);aspect-ratio:360/590"><canvas width="720" height="1180" style="display:block;width:100%;height:100%;border-radius:13px" aria-label="たこ焼き職人"></canvas><button type="button" style="position:absolute;bottom:1%;left:20%;width:60%;height:8%;border:2px solid #fdd484;background:#ab2823;color:white;border-radius:9px;font:bold 16px sans-serif;cursor:pointer"></button></div>';
  let g=create(practice),zero=performance.now(),last=-100,frame,closed=false,ready=false;
  const canvas=root.querySelector('canvas'),btn=root.querySelector('button'),ctx=canvas.getContext('2d');
  ctx.scale(2,2);btn.hidden=true;
  if(practice){btn.hidden=false;btn.textContent='30秒チャレンジ開始';zero=null}
  document.body.append(root);
  function loop(){
   if(closed)return;
   const t=zero===null?0:performance.now()-zero;
   if(t-last>=33||g.end||zero===null){
    if(practice&&t>=30000&&!g.end){
     g.end=true;g.best=g.score;
     try{g.best=Math.max(g.score,Number(localStorage.getItem('takoGriddleBest'))||0);localStorage.setItem('takoGriddleBest',String(g.best))}catch{}
     btn.hidden=false;btn.textContent='もう一度遊ぶ'
    }
    if(!g.end&&zero!==null)update(g,t);
    paint(ctx,g,t);last=t
   }
   if(!g.end&&zero!==null)frame=requestAnimationFrame(loop)
  }
  function close(){closed=true;cancelAnimationFrame(frame);root.remove()}
  btn.onclick=()=>{if(ready){close();return}g=create(true);last=-100;btn.hidden=true;zero=performance.now();loop()};
  canvas.onpointerdown=e=>{
   if(g.end||zero===null||e.button!==0)return;
   e.preventDefault();
   const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height,t=performance.now()-zero;
   if(practice&&t>=30000)return;
   const i=g.cells.findIndex((_,j)=>{const [px,py]=pos(j);return Math.hypot(px-x,py-y)<49});
   if(i>=0){update(g,t,i);last=-100}
  };
  try{loop()}catch(e){close();throw e}
  return {close,finish(){if(closed)return;g.end=true;ready=true;cancelAnimationFrame(frame);paint(ctx,g,performance.now()-zero);btn.textContent='完成カードを見る ▶';btn.hidden=false;setTimeout(close,1800)}}
 }
 return {start};
})();
