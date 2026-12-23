'use strict';
/* Full-screen transition, shared by tower and card arena. */
window.TowerScene=(()=>{
 let active=null;
 function cutin(label,kind='battle'){
  if(active)return active;
  const layer=document.createElement('dialog');layer.className='tower-scene '+kind;layer.setAttribute('aria-label',label);
  const band=document.createElement('div');band.className='tower-scene-band';
  const word=document.createElement('strong');word.textContent=label;band.append(word);layer.append(band);
  layer.addEventListener('cancel',e=>e.preventDefault());document.body.append(layer);
  if(typeof layer.showModal==='function')layer.showModal();else layer.setAttribute('open','');
  active=new Promise(resolve=>setTimeout(()=>{layer.remove();active=null;resolve()},1500));return active;
 }
 return {cutin};
})();
