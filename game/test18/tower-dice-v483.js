'use strict';
/* Verified pixel-art faces; all spinning positions are visual only. */
window.TowerDiceFX=(()=>{
 const reduced=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const faces=[[1,'front'],[6,'back'],[2,'right'],[5,'left'],[3,'top-face'],[4,'bottom-face']];
 const multipliers={1:1,6:'angel',2:2,5:3,3:1,4:2};
 const asset=(kind,n)=>'./dice-v483/'+kind+'-'+n+'.png';
 function face(el,kind,n){el.replaceChildren();el.style.setProperty('--face-art','url("'+asset(kind,n)+'")');el.classList.add('pixel-die-face')}
 function paint(cube,kind){for(const f of cube.children)face(f,kind,kind==='multiplier'?multipliers[f.dataset.face]:Number(f.dataset.face))}
 function orient(cube,n){const [x,y]=({1:[0,0],2:[0,-90],3:[-90,0],4:[90,0],5:[0,90],6:[0,180]})[n]||[0,0];cube.style.setProperty('--die-end-x',(1080+x)+'deg');cube.style.setProperty('--die-end-y',(720+y)+'deg')}
 function create(kind){const stage=document.createElement('div');stage.className='dice-stage retreat-stage';const ground=document.createElement('div');ground.className='dice-ground';const shadow=document.createElement('span');shadow.className='dice-shadow';ground.append(shadow);const flight=document.createElement('div');flight.className='dice-flight';const cube=document.createElement('div');cube.className='dice-cube';cube.setAttribute('aria-hidden','true');for(const [n,cls] of faces){const f=document.createElement('div');f.className='cube-face '+cls;f.dataset.face=n;cube.append(f)}paint(cube,kind);flight.append(cube);stage.append(ground,flight);return {stage,cube}}
 const config={nori:{count:13,colors:['#285b16','#64a82c','#a4c63b','#d9e977'],spread:75},sauce:{count:23,colors:['#723111','#a14d1f','#c67c2e','#f8a751'],spread:120},spark:{count:15,colors:['#fc4726','#ffa137','#ffdd67','#ff7d4d'],spread:96},gold:{count:35,colors:['#ffe275','#fff8c9','#f0a837','#ffffff'],spread:160}};
 function burst(stage,kind,x=50,y=85){if(reduced()||!stage.isConnected)return;const conf=config[kind];if(!conf)return;const wrap=document.createElement('span');wrap.className='dice-fx '+kind;wrap.style.left=x+'%';wrap.style.top=y+'%';wrap.setAttribute('aria-hidden','true');
  for(let i=0;i<conf.count;i++){const p=document.createElement('i'),a=(Math.PI*2*i/conf.count)+Math.random()*.28,r=conf.spread*(.45+Math.random()*.55);p.style.setProperty('--dx',Math.round(Math.cos(a)*r)+'px');p.style.setProperty('--dy',Math.round(Math.sin(a)*r*.65-22)+'px');p.style.setProperty('--c',conf.colors[i%conf.colors.length]);p.style.setProperty('--sz',(kind==='sauce'?5+Math.floor(Math.random()*10):4+Math.floor(Math.random()*6))+'px');p.style.setProperty('--r',Math.round(Math.random()*480-240)+'deg');p.style.setProperty('--delay',Math.round(Math.random()*70)+'ms');wrap.append(p)}stage.append(wrap);setTimeout(()=>wrap.remove(),850)
 }
 function bounces(stage,kind,center=false){if(reduced())return;for(const [t,x] of [[390,34],[1045,56],[1535,67]])setTimeout(()=>{if(stage.classList.contains('rolling'))burst(stage,kind,center?50:x,85)},t)}
 function angel(layer){if(reduced())return;const halo=document.createElement('span');halo.className='angel-halo';for(const side of ['left','right']){const wing=document.createElement('span');wing.className='angel-wing '+side;for(let n=0;n<5;n++){const feather=document.createElement('i');feather.style.setProperty('--n',n);wing.append(feather)}halo.append(wing)}layer.append(halo);burst(layer,'gold',50,52);setTimeout(()=>{if(layer.isConnected)burst(layer,'gold',50,46)},240)}
 return {face,paint,orient,create,burst,bounces,angel};
})();
