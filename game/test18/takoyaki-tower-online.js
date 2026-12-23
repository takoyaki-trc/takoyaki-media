'use strict';
/* Shared live tower; wallet transactions are server-confirmed. */
const TowerOnline=(()=>{
 let state=null,token=null;
 async function getToken(){if(!token){token=globalThis.CreatorCardSession?.get();if(!token)token=(await CreatorCardSession.ensure()).token}return token}
 async function request(action,fields={}){
  await getToken();
  return fetch('https://takomin-chronicle-api.japan47pixel.workers.dev/pilot/tower-trial',{method:'POST',cache:'no-store',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({action,economy:'live-v1',...fields})})
 }
 async function image(id){try{const res=await request('image',{id});if(res.ok&&res.headers.get('content-type')?.startsWith('image/'))return URL.createObjectURL(await res.blob())}catch{}return null}
 async function cards(){const res=await request('cards');const x=await res.json();if(!res.ok||x.economy!=='live-v1'||!Array.isArray(x.cards))throw Error(x.error||'所持カードを確認できません');return x.cards}
 async function history(floor){const res=await request('history',{floor});const x=await res.json();if(!res.ok||x.economy!=='live-v1'||x.floor!==floor||!Array.isArray(x.records))throw Error(x.error||'戦績を取得できません');return x}
 async function call(action,fields={}){
  const t=await getToken();
  if(!globalThis.CommonOcto?.tower)throw Error('共通OCTOの同期機能を読み込めません');
  const x=await CommonOcto.tower(t,async()=>{
   const res=await request(action,fields);
   let data;try{data=await res.json()}catch{throw Error('オンラインタワーに接続できません')}
   if(!res.ok||data.economy!=='live-v1'||!data.season){if(res.status===401)token=null;throw Error(data.error||'正式版タワーのサーバー更新を待っています')}
   return data;
  },action!=='view');
  if(x.walletSyncPending){if(x.last)x.last.syncPending=true;if(x.turn?.last)x.turn.last.syncPending=true;}
  state=x;return x
 }
 const floor=f=>{const r=state?.floors[f];if(towerJackpot(f))return {owner:'jackpot',losses:0,trainer:null};return r&&['mine','other'].includes(r.owner)?r:{owner:'vacant',losses:r?.losses||0,trainer:null};};
 return {call,cards,image,history,get ownedFloors(){return Object.entries(state?.floors||{}).filter(([,r])=>r.owner==='mine').map(([f])=>Number(f)).sort((a,b)=>b-a)},refresh:()=>call('view'),floor,fee:(f,b=towerColor(f).fee)=>Math.round(b*(10+floor(f).losses)/10),roll:async()=>{const key=sessionStorage.getItem('takomin_tower_live_roll')||crypto.randomUUID();sessionStorage.setItem('takomin_tower_live_roll',key);const r=await call('roll',{key});sessionStorage.removeItem('takomin_tower_live_roll');return r.roll},land:()=>true,save:()=>true,startChallenge:async()=>{await call('challenge');return state.pending},get ready(){return !!state},get position(){return state?.position||1},get remaining(){return state?.remaining||0},get pending(){return state?.pending||null},get debt(){return state?.debt||null},get wallet(){return state?.wallet||null},get last(){return state?.last||null},get jackpot(){return state?.jackpot||0},get ranking(){return state?.ranking||[]},get season(){return state?.season||''}}
})();
function towerOnlineCard(c){return {id:c.id,name:c.name,rarity:c.rarity,attribute:c.attribute,atk:c.atk,def:c.def,skill:c.skill}}
