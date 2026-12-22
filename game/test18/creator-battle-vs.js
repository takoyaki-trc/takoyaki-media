'use strict';
/* 独立したVS雷Canvas描画 */
/* TEST 1.8 — independent VS-only canvas effect; never touches battle or save state. */
(()=>{
 const canvas=document.querySelector('.vs-electric'),stage=document.getElementById('matchup');
 const ctx=canvas?.getContext('2d');
 if(!ctx||!stage)return;
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0,last=-Infinity,w=0,h=0,scale=1;
 function resize(){
  const width=canvas.clientWidth,height=canvas.clientHeight;
  if(!width||!height)return false;
  w=width;h=height;scale=Math.min(2,window.devicePixelRatio||1);
  const pw=Math.round(w*scale),ph=Math.round(h*scale);
  if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph}
  ctx.setTransform(scale,0,0,scale,0,0);return true;
 }
 const rand=(a,b)=>a+Math.random()*(b-a);
 function stroke(points,width,color,blur=0,glow='#fff0a1'){
  if(points.length<2)return;
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
  ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=color;ctx.shadowBlur=blur*scale;ctx.shadowColor=glow;ctx.stroke();
  ctx.shadowBlur=0;
 }
 function filaments(points,width=1){
  stroke(points,width*3.6,'rgba(255,231,134,.34)',7);
  stroke(points,width,'rgba(255,255,238,.94)',2,'#fff5a5');
 }
 function star(x,y,r,power){
  const g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'rgba(255,255,255,'+power+')');
  g.addColorStop(.13,'rgba(255,255,222,.92)');
  g.addColorStop(.32,'rgba(255,240,166,.39)');
  g.addColorStop(1,'rgba(255,229,139,0)');
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
  for(let i=0;i<30;i++){
   const a=i*Math.PI*2/30+rand(-.064,.064),l=r*rand(.42,1.32);
   const gx=x+Math.cos(a)*l,gy=y+Math.sin(a)*l;
   const ray=ctx.createLinearGradient(x,y,gx,gy);
   ray.addColorStop(0,'rgba(255,255,239,.95)');ray.addColorStop(.24,'rgba(255,255,223,.67)');ray.addColorStop(1,'rgba(255,240,169,0)');
   stroke([[x,y],[gx,gy]],rand(.4,1.15),ray);
  }
  ctx.fillStyle='#fffff6';ctx.beginPath();ctx.arc(x,y,Math.max(1.7,r*.092),0,Math.PI*2);ctx.fill();
 }
 function draw(){
  if(!w||!h)return;
  ctx.clearRect(0,0,w,h);
  // A connected lightning channel, not separate decorative zigzags.
  const cx=w*.50,cy=h*.35,edge=7;
  const anchors=[[edge,h*.50],[w*.11,h*.44],[w*.23,h*.32],[w*.34,h*.43],[cx,cy],[w*.61,h*.46],[w*.73,h*.49],[w*.85,h*.30],[w-edge,h*.41]];
  const line=[anchors[0]];
  for(let i=1;i<anchors.length;i++){
   const p=anchors[i-1],q=anchors[i];
   for(let k=1;k<=3;k++){
    const t=k/3;line.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t+(k===3?0:rand(-h*.052,h*.052))]);
   }
  }
  // Thin forks peel away from the brighter main channel.
  for(const [idx,dir] of [[2,1],[5,-1],[8,1],[10,-1],[15,1],[18,-1],[21,1]]){
   const p=line[idx],horizontal=(idx%3===0?-1:1),reach=rand(w*.065,w*.15);
   const fork=[p];
   for(let j=1;j<=4;j++){
    const x=p[0]+horizontal*reach*j/4+rand(-3,3);
    const y=p[1]+dir*h*rand(.18,.30)*j/4+rand(-3,3);
    fork.push([Math.max(2,Math.min(w-2,x)),Math.max(4,Math.min(h-4,y))]);
   }
   filaments(fork,rand(.55,1.25));
   if(idx%2===0){const p2=fork[2];filaments([p2,[p2[0]+horizontal*reach*.32,p2[1]+dir*h*.11],[p2[0]+horizontal*reach*.56,p2[1]+dir*h*.15]],.48)}
  }
  const thickness=Math.max(1.7,Math.min(3.2,w/102));
  stroke(line,thickness*4,'rgba(255,222,112,.22)',12);
  stroke(line,thickness*2.1,'rgba(255,244,170,.62)',7);
  stroke(line,thickness*.95,'#fffff1',2,'#fff8ce');
  // Secondary hairline and impact sparks along the same channel.
  const hair=line.map(([x,y],i)=>[x,y+(i%2===0?rand(-6,-1):rand(1,5))]);
  stroke(hair,.55,'rgba(255,255,235,.68)',1);
  star(line[2][0],line[2][1],h*.095,.85);
  star(line[20][0],line[20][1],h*.10,.85);
  star(cx,cy,h*.32,1);
 }
 const active=()=>!stage.hidden&&!document.hidden;
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0}
 function loop(t){frame=0;if(!active()||motion.matches)return;if(t-last>=135){draw();last=t}frame=requestAnimationFrame(loop)}
 function sync(){
  stop();if(!active()||!resize())return;
  draw();last=performance.now();
  if(!motion.matches)frame=requestAnimationFrame(loop);
 }
 new MutationObserver(sync).observe(stage,{attributes:true,attributeFilter:['hidden']});
 if(window.ResizeObserver)new ResizeObserver(()=>{if(active())sync()}).observe(canvas);
 else window.addEventListener('resize',sync);
 motion.addEventListener?.('change',sync);document.addEventListener('visibilitychange',sync);
 sync();
})();
