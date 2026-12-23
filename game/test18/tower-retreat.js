'use strict';
// Reveal server-confirmed penalty dice, never generate a second result.
window.TowerRetreat=(()=>{
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
 const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];
 async function reveal(move){
  const d=node('dialog','retreat-dialog');d.setAttribute('aria-label','転落の運命');d.addEventListener('cancel',e=>e.preventDefault());
  const title=node('strong','retreat-title','転落の運命'),row=node('div','retreat-dice'),die=node('span','retreat-die','🎲'),factor=node('span','retreat-die retreat-factor','？'),result=node('div','retreat-result','2つのサイコロが運命を決める！');
  row.append(die,node('b','retreat-times','×'),factor);d.append(title,row,result);document.body.append(d);try{d.showModal()}catch{d.setAttribute('open','')}
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;try{
   if(!reduced){row.classList.add('rolling');let i=0;const tick=setInterval(()=>{die.textContent=faces[i%6];factor.textContent=['1','2','3','👼'][i++%4]},120);try{await pause(1650)}finally{clearInterval(tick);row.classList.remove('rolling')}}
   die.textContent=faces[move.die-1]||String(move.die);factor.textContent=move.angel?'👼':String(move.multiplier);d.classList.add(move.angel?'angel':'fallen');title.textContent=move.angel?'ANGEL!!':'RETREAT!!';result.textContent=move.angel?'SAFE!! 転落回避！':'出目 '+(move.die*move.multiplier)+' ／ '+(move.from-move.to)+'階転落！ '+move.from+'F → '+move.to+'F';
   if(move.angel)window.TowerSfx?.play('block');else window.TowerSfx?.play('hurt');await pause(1500);
  }finally{d.remove()}
 }
 return {reveal};
})();
