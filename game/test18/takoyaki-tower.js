'use strict';
(()=>{
 const MAX_FLOOR=TOWER_MAX,PAGE_SIZE=12,demo=createTowerDemo();
 const COLORS=[
  {name:'青',fee:500,color:'#377de9',light:'#b2caff',x:'100%',y:'89.9%'},
  {name:'緑',fee:1500,color:'#2ebd51',light:'#adf6b4',x:'0%',y:'89.9%'},
  {name:'黄',fee:1000,color:'#eadd00',light:'#fff478',x:'50%',y:'89.9%'},
  {name:'赤',fee:3000,color:'#e52932',light:'#ffb9ad',x:'100%',y:'20.95%'},
  {name:'銀',fee:5000,color:'#a9b6cb',light:'#e2e8f5',x:'50%',y:'20.95%'},
  {name:'金',fee:10000,color:'#bf7c1d',light:'#ffe0a1',x:'0%',y:'20.95%'}
 ];
 const fmt=n=>n.toLocaleString('ja-JP'),mult=f=>(1+demo.floor(f).losses/10).toFixed(1)+'倍';
 const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
 const $tower=id=>document.getElementById(id),cpuPool=TRAINERS.filter(t=>t.rarity!=='SCR');
 let current=1,detailFloor=1,pending=null;
 const colorFor=f=>COLORS[f===MAX_FLOOR?5:(f-1)%COLORS.length];
 const abilityFor=f=>f===MAX_FLOOR?999:Math.min(998,Math.floor((f-1)/998*1000));
 function floorRank(f){const a=abilityFor(f);return a>=700?'SS':a>=520?'S':a>=370?'A':a>=250?'B':a>=150?'C':a>=75?'D':'E'}
 const cpuFor=f=>cpuPool[(f*7+1)%cpuPool.length];
 function masterFor(f){const r=demo.floor(f);return r.owner==='mine'?r.trainer:r.owner==='vacant'?null:cpuFor(f)}
 function myTrainer(){try{readProgress();collectTrainers();const t=selectedTrainer();if(t.id)return t}catch{}return {...TRAINERS.find(t=>t.id==='TN-054'),name:'タコにゃん（練習用）',grade:'―'}}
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
  if(t?.art)show(t.art);else if(t){fallback();if(t.id?.startsWith('SCR-'))secretArt(t).then(show)}
  return wrap
 }
 function rowFor(f){
  const c=colorFor(f),t=masterFor(f),owned=demo.floor(f).owner==='mine',name=t?.name||'空きフロア',rank=owned?'👑 自分（試遊）':t?'CPU '+floorRank(f):'マスター不在',amount=demo.fee(f,c.fee);
  const row=el('button','floor-row');row.type='button';row.dataset.floor=String(f);row.setAttribute('aria-current',String(f===current));row.dataset.player=String(f===demo.position);
  row.setAttribute('aria-label',f+'階 '+c.name+'フロア 敗北時 '+fmt(amount)+' OCTO '+mult(f)+' '+name);
  row.style.setProperty('--level-color',c.color);row.style.setProperty('--level-light',c.light);
  const info=el('div','floor-info'),master=el('div','master-info'),fee=el('span','floor-fee',fmt(amount));
  fee.append(el('small','','OCTO'));const number=el('div','floor-number-line');number.append(el('strong','floor-num',f+'F'),el('span','floor-color',c.name));
  const cost=el('div','fee-meta');cost.append(el('span','fee-label','敗北時'),el('b',demo.floor(f).losses?'multiplier raised':'multiplier',mult(f)));
  info.append(number,cost,fee);
  master.append(el('span','floor-master',name),el('span',owned?'master-status mine-status':'master-status',rank));
  if(f===demo.position)master.append(el('span','player-marker','● 現在地'));
  const art=el('div','floor-asset');art.style.setProperty('--atlas-x',c.x);art.style.setProperty('--atlas-y',c.y);
  if(t)art.append(avatar(t));if(owned)art.append(el('span','master-crown','👑'));
  row.append(info,art,master);row.onclick=()=>showDetail(f);return row
 }
 const bounds=f=>{const lo=Math.floor((f-1)/PAGE_SIZE)*PAGE_SIZE+1;return [lo,Math.min(MAX_FLOOR,lo+PAGE_SIZE-1)]};
 function hud(){ $tower('playerFloor').textContent=demo.position+'F';$tower('diceCount').textContent=String(demo.remaining);$tower('rollDice').disabled=!!pending||demo.remaining===0||demo.position===MAX_FLOOR }
 function setCurrent(f,{scroll=true}={}){
  if(!Number.isInteger(f)||f<1||f>MAX_FLOOR)return;
  current=f;const [lo,hi]=bounds(f),nodes=[];for(let i=hi;i>=lo;i--)nodes.push(rowFor(i));
  $tower('tower').replaceChildren(...nodes);$tower('range').textContent=lo+'～'+hi+'F';$tower('viewFloor').textContent=f+'F';$tower('jumpFloor').value=String(f);
  const zone=towerSky(f);$tower('towerViewport').dataset.sky=String(zone);$tower('zoneName').textContent=TOWER_SKIES[zone][1];
  $tower('up').disabled=hi===MAX_FLOOR;$tower('down').disabled=lo===1;hud();
  if(scroll)requestAnimationFrame(()=>{const row=$tower('tower').querySelector('[data-floor="'+f+'"]'),view=$tower('towerViewport');if(row){const top=row.getBoundingClientRect().top-view.getBoundingClientRect().top+view.scrollTop;view.scrollTop=Math.max(0,top-view.clientHeight+row.offsetHeight+8)}});
 }
 function updateDetail(){
  const f=detailFloor,c=colorFor(f),t=masterFor(f),r=demo.floor(f);
  $tower('floorTitle').textContent=f+'F ／ '+c.name+'フロア';$tower('detailName').textContent=t?.name||'空きフロア';$tower('detailRank').textContent=r.owner==='mine'?'👑 自分（試遊）':t?'CPU '+floorRank(f):'マスター不在';
  $tower('detailAmount').textContent=fmt(demo.fee(f,c.fee))+' OCTO';$tower('detailMultiplier').textContent=mult(f)
 }
 function showDetail(f){detailFloor=f;current=f;$tower('viewFloor').textContent=f+'F';$tower('jumpFloor').value=String(f);for(const row of $tower('tower').children)row.setAttribute('aria-current',String(Number(row.dataset.floor)===f));const zone=towerSky(f);$tower('towerViewport').dataset.sky=String(zone);$tower('zoneName').textContent=TOWER_SKIES[zone][1];$tower('detailResult').textContent='';updateDetail();$tower('floorDialog').showModal()}
 function refreshDetail(msg){setCurrent(detailFloor,{scroll:false});updateDetail();$tower('detailResult').textContent=msg}
 $tower('jumpForm').onsubmit=e=>{e.preventDefault();const raw=$tower('jumpFloor').valueAsNumber;if(Number.isInteger(raw)&&raw>=1&&raw<=MAX_FLOOR)setCurrent(raw)};
 $tower('up').onclick=()=>setCurrent(Math.min(MAX_FLOOR,bounds(current)[1]+1));
 $tower('down').onclick=()=>setCurrent(Math.max(1,bounds(current)[0]-1));
 $tower('closeFloor').onclick=()=>$tower('floorDialog').close();
 $tower('previewMine').onclick=()=>{demo.win(detailFloor,myTrainer());refreshDetail('勝利！倍率が1.0倍に戻りました')};
 $tower('previewLoss').onclick=()=>{const paid=demo.loss(detailFloor,colorFor(detailFloor).fee);refreshDetail('敗北：仮 '+fmt(paid)+' OCTO／次回 '+mult(detailFloor))};
 $tower('restoreCPU').onclick=()=>{demo.restore(detailFloor);refreshDetail('この階を初期状態に戻しました')};
 $tower('help').onclick=()=>$tower('helpDialog').showModal();
 $tower('closeHelp').onclick=$tower('helpDone').onclick=()=>$tower('helpDialog').close();
 const pips={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
 function paintDie(n){$tower('die').replaceChildren(...Array.from({length:9},(_,i)=>el('span',pips[n].includes(i+1)?'pip on':'pip')))}
 $tower('rollDice').onclick=()=>{
  if(pending)return;pending=demo.roll();if(!pending)return;hud();const dialog=$tower('diceDialog');$tower('landDice').disabled=true;$tower('rollResult').textContent='ROLL!';$tower('die').classList.add('rolling');paintDie(1);dialog.showModal();
  const timer=setInterval(()=>paintDie(1+Math.floor(Math.random()*6)),85);
  setTimeout(()=>{clearInterval(timer);paintDie(pending.die);$tower('die').classList.remove('rolling');$tower('rollResult').textContent=pending.die+'！ '+pending.from+'F → '+pending.to+'F';$tower('landDice').textContent=pending.to+'Fへ進む';$tower('landDice').disabled=false},matchMedia('(prefers-reduced-motion: reduce)').matches?80:1350)
 };
 $tower('diceDialog').oncancel=e=>e.preventDefault();
 $tower('landDice').onclick=()=>{if(!pending||$tower('landDice').disabled)return;demo.land(pending);pending=null;$tower('diceDialog').close();setCurrent(demo.position);showDetail(demo.position)};
 setCurrent(1)
})();
