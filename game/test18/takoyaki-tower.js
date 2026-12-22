'use strict';
// Read-only layout preview. No funds, dice, battle progression, or online ownership writes.
(()=>{
 const MAX_FLOOR=999,PAGE_SIZE=12;
 const COLORS=[
  {name:'青',fee:500, color:'#377de9',light:'#b2caff',x:'100%',y:'89.9%'},
  {name:'緑',fee:1500,color:'#2ebd51',light:'#adf6b4',x:'0%',y:'89.9%'},
  {name:'黄',fee:1000,color:'#eadd00',light:'#fff478',x:'50%',y:'89.9%'},
  {name:'赤',fee:3000,color:'#e52932',light:'#ffb9ad',x:'100%',y:'20.95%'},
  {name:'銀',fee:5000,color:'#a9b6cb',light:'#e2e8f5',x:'50%',y:'20.95%'},
  {name:'金',fee:10000,color:'#bf7c1d',light:'#ffe0a1',x:'0%',y:'20.95%'}
 ];
 const fmt=n=>n.toLocaleString('ja-JP');
 const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
 const $tower=id=>document.getElementById(id);
 const cpuPool=TRAINERS.filter(t=>t.rarity!=='SCR');
 let current=1,detailFloor=1,me=null;
 const ownerPreview=new Set();
 // Color placement and CPU selection are deterministic demo samples, not authoritative records.
 const colorFor=f=>COLORS[f===MAX_FLOOR?5:(f-1)%COLORS.length];
 function abilityFor(f){return f===MAX_FLOOR?999:Math.min(998,Math.floor((f-1)/998*1000))}
 function floorRank(f){const a=abilityFor(f);return a>=700?'SS':a>=520?'S':a>=370?'A':a>=250?'B':a>=150?'C':a>=75?'D':'E'}
 const cpuFor=f=>cpuPool[(f*7+1)%cpuPool.length];
 function masterFor(f){return ownerPreview.has(f)?me:cpuFor(f)}
 function myTrainer(){try{readProgress();collectTrainers();const meNow=selectedTrainer();if(meNow.id)return meNow}catch{}return {...TRAINERS.find(t=>t.id==='TN-054'),name:'タコにゃん（練習用）',grade:'―'}}
 let secretPromise=null;
 function secretArt(t){
  if(typeof SCR_POSES!=='undefined')return Promise.resolve(SCR_POSES[t.id.slice(-3)]?.[0]||'');
  if(!secretPromise)secretPromise=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='./chronicle-secret-art.js?v=352';s.onload=resolve;s.onerror=reject;document.head.append(s)}).catch(()=>{secretPromise=null});
  return secretPromise.then(()=>typeof SCR_POSES!=='undefined'?SCR_POSES[t.id.slice(-3)]?.[0]||'':'');
 }
 function avatar(t){
  const wrap=el('div','floor-avatar');wrap.style.setProperty('--trainer-art-scale',trainerArtScale(t?.id));
  function fallback(){wrap.classList.add('fallback');wrap.replaceChildren(el('span','','🐙'))}
  function show(src){if(!src){fallback();return}wrap.classList.remove('fallback');const img=el('img');img.alt='';img.decoding='async';img.loading='lazy';img.onerror=fallback;img.src=src;wrap.replaceChildren(img)}
  if(t?.art)show(t.art);else{fallback();if(t?.id?.startsWith('SCR-'))secretArt(t).then(show)}
  return wrap
 }
 function rowFor(f){
  const c=colorFor(f),t=masterFor(f),owned=ownerPreview.has(f),row=el('button','floor-row');row.type='button';row.dataset.floor=String(f);row.setAttribute('aria-current',String(f===current));
  row.setAttribute('aria-label',f+'階 '+c.name+'フロア 敗北時 '+fmt(c.fee)+' OCTO '+(owned?'自分の表示例 ':'CPU ')+t.name);
  row.style.setProperty('--level-color',c.color);row.style.setProperty('--level-light',c.light);
  const info=el('div','floor-info'),master=el('div','master-info'),fee=el('span','floor-fee',fmt(c.fee)),status=el('span',owned?'master-status mine-status':'master-status',owned?'👑 自分（表示例）':'CPU '+floorRank(f));
  fee.append(el('small','','OCTO'));
  const number=el('div','floor-number-line');number.append(el('strong','floor-num',f+'F'),el('span','floor-color',c.name));
  info.append(number,el('span','fee-label','敗北時'),fee);
  master.append(el('span','floor-master',t.name),status);
  const art=el('div','floor-asset');art.style.setProperty('--atlas-x',c.x);art.style.setProperty('--atlas-y',c.y);art.append(avatar(t));if(owned)art.append(el('span','master-crown','👑'));
  row.append(info,art,master);row.onclick=()=>showDetail(f);return row;
 }
 const bounds=f=>{const lo=Math.floor((f-1)/PAGE_SIZE)*PAGE_SIZE+1;return [lo,Math.min(MAX_FLOOR,lo+PAGE_SIZE-1)]};
 function setCurrent(f,{scroll=true}={}){
  if(!Number.isInteger(f)||f<1||f>MAX_FLOOR)return;
  current=f;const [lo,hi]=bounds(f),nodes=[];
  for(let i=hi;i>=lo;i--)nodes.push(rowFor(i));
  $tower('tower').replaceChildren(...nodes);$tower('range').textContent=lo+'～'+hi+'F';$tower('viewFloor').textContent=f+'F';$tower('jumpFloor').value=String(f);
  $tower('up').disabled=hi===MAX_FLOOR;$tower('down').disabled=lo===1;
  if(scroll)requestAnimationFrame(()=>{const row=$tower('tower').querySelector('[data-floor="'+f+'"]'),view=$tower('towerViewport');if(row){const top=row.getBoundingClientRect().top-view.getBoundingClientRect().top+view.scrollTop;view.scrollTop=Math.max(0,top-view.clientHeight+row.offsetHeight+8)}});
 }
 function updateDetail(){
  const f=detailFloor,c=colorFor(f),t=masterFor(f),isMine=ownerPreview.has(f);
  $tower('floorTitle').textContent=f+'F ／ '+c.name+'フロア';$tower('detailName').textContent=t.name;$tower('detailRank').textContent=isMine?'👑 自分（表示例）':'CPU '+floorRank(f);
  $tower('detailAmount').textContent=fmt(c.fee)+' OCTO';$tower('previewMine').disabled=isMine;$tower('restoreCPU').disabled=!isMine;
 }
 function showDetail(f){detailFloor=f;current=f;$tower('viewFloor').textContent=f+'F';$tower('jumpFloor').value=String(f);for(const row of $tower('tower').children)row.setAttribute('aria-current',String(Number(row.dataset.floor)===f));updateDetail();$tower('floorDialog').showModal()}
 $tower('jumpForm').onsubmit=e=>{e.preventDefault();const raw=$tower('jumpFloor').valueAsNumber;if(Number.isInteger(raw)&&raw>=1&&raw<=MAX_FLOOR)setCurrent(raw)};
 $tower('up').onclick=()=>setCurrent(Math.min(MAX_FLOOR,bounds(current)[1]+1));
 $tower('down').onclick=()=>setCurrent(Math.max(1,bounds(current)[0]-1));
 $tower('closeFloor').onclick=()=>$tower('floorDialog').close();
 $tower('previewMine').onclick=()=>{me=myTrainer();ownerPreview.add(detailFloor);setCurrent(detailFloor,{scroll:false});updateDetail()};
 $tower('restoreCPU').onclick=()=>{ownerPreview.delete(detailFloor);setCurrent(detailFloor,{scroll:false});updateDetail()};
 $tower('help').onclick=()=>$tower('helpDialog').showModal();
 $tower('closeHelp').onclick=$tower('helpDone').onclick=()=>$tower('helpDialog').close();
 setCurrent(1);
})();
