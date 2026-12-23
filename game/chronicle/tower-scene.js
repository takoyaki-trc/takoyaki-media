'use strict';
/* Full-screen transition, shared by tower and card arena. */
window.TowerScene=(()=>{
 let active=null;
 function cutin(label,kind='battle'){
  if(active)return active;
  const layer=document.createElement('dialog');layer.className='tower-scene '+kind;layer.setAttribute('aria-label',label);
  const band=document.createElement('div');band.className='tower-scene-band';
  const word=document.createElement('strong');word.textContent=label;word.dataset.label=label;band.append(word);layer.append(band);
  if(kind==='battle'){for(let i=0;i<2;i++){const bolt=document.createElement('div');bolt.className='tower-scene-bolt bolt-'+i;bolt.setAttribute('aria-hidden','true');layer.append(bolt)}}
  layer.addEventListener('cancel',e=>e.preventDefault());document.body.append(layer);
  if(typeof layer.showModal==='function')layer.showModal();else layer.setAttribute('open','');
  if(kind==='battle')window.TowerSfx?.play('thunder');
  active=new Promise(resolve=>setTimeout(()=>{layer.remove();active=null;resolve()},1500));return active;
 }
 return {cutin};
})();
