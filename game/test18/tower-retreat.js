'use strict';
// Replay the actual server result, not a new roll.
window.TowerRetreat=(()=>{
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
 async function reveal(move){
  const d=node('dialog','retreat-dialog');d.setAttribute('aria-label','転落の運命');d.addEventListener('cancel',e=>e.preventDefault());
  const title=node('strong','retreat-title','転落の運命'),row=node('div','retreat-dice'),die=TowerDiceFX.create('retreat'),factor=TowerDiceFX.create('multiplier'),result=node('div','retreat-result','2つのサイコロが運命を決める！');result.setAttribute('role','status');
  TowerDiceFX.orient(die.cube,move.die);TowerDiceFX.orient(factor.cube,move.angel?6:({1:1,2:2,3:5})[move.multiplier]);
  row.append(die.stage,node('b','retreat-times','×'),factor.stage);d.append(title,row,result);document.body.append(d);try{d.showModal()}catch{d.setAttribute('open','')}
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  try{
   if(!reduced){for(const x of [die,factor]){x.stage.classList.add('rolling');TowerDiceFX.bounces(x.stage,'spark',true)}await pause(2050)}
   for(const x of [die,factor]){x.stage.classList.remove('rolling');x.stage.classList.add('landed');TowerDiceFX.burst(x.stage,'spark')}
   d.classList.add(move.angel?'angel':'fallen');title.textContent=move.angel?'ANGEL!!':'RETREAT!!';result.textContent=move.angel?'SAFE!! 転落回避！':'出目 '+(move.die*move.multiplier)+' ／ '+(move.from-move.to)+'階転落！ '+move.from+'F → '+move.to+'F';
   if(move.angel){TowerDiceFX.angel(d);window.TowerSfx?.play('block')}else window.TowerSfx?.play('hurt');await pause(move.angel?1900:1500);
  }finally{d.remove()}
 }
 return {reveal};
})();
