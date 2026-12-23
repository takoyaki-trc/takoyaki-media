'use strict';
/* Server-authoritative trial tower. Never touches common OCTO. */
const TowerOnline=(()=>{
 let state=null,token=null;
 async function call(action,fields={}){
  if(!token){token=globalThis.CreatorCardSession?.get();if(!token)token=(await CreatorCardSession.ensure()).token}
  const res=await fetch('https://takomin-chronicle-api.japan47pixel.workers.dev/pilot/tower-trial',{method:'POST',cache:'no-store',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({action,...fields})});
  let x;try{x=await res.json()}catch{throw Error('オンラインタワーは準備中です。')}
  if(!res.ok||!x.season){if(res.status===401)token=null;throw Error(x.error||'オンラインタワーに接続できません')}
  state=x;return x
 }
 const floor=f=>{const r=state?.floors[f];if(towerJackpot(f))return {owner:'jackpot',losses:0,trainer:null};return r&&['mine','other'].includes(r.owner)?r:{owner:'vacant',losses:r?.losses||0,trainer:null};};
 return {call,refresh:()=>call('view'),floor,fee:(f,b=towerColor(f).fee)=>Math.round(b*(10+floor(f).losses)/10),roll:async()=>{const r=await call('roll',{key:crypto.randomUUID()});return r.roll},land:()=>true,save:()=>true,startChallenge:async()=>{await call('challenge');return state.pending},get ready(){return !!state},get position(){return state?.position||1},get remaining(){return state?.remaining||0},get pending(){return state?.pending||null},get last(){return state?.last||null},get jackpot(){return state?.jackpot||0},get ranking(){return state?.ranking||[]},get season(){return state?.season||''}}
})();
function towerOnlineCard(c){return {id:c.id,name:c.name,rarity:c.rarity,attribute:c.attribute,atk:c.atk,def:c.def,skill:c.skill}}
