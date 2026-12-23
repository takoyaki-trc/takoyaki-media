'use strict';
// Same-tab trial state only; never reads/writes live OCTO, room or ranking data.
const TOWER_MAX=999,TOWER_START_DICE=10,TOWER_SESSION_KEY='takomin_tower_trial_v04';
const TOWER_COLORS=[
 {name:'青',fee:500,color:'#377de9',light:'#b2caff',x:'100%',y:'89.9%'},
 {name:'緑',fee:1500,color:'#2ebd51',light:'#adf6b4',x:'0%',y:'89.9%'},
 {name:'黄',fee:1000,color:'#eadd00',light:'#fff478',x:'50%',y:'89.9%'},
 {name:'赤',fee:3000,color:'#e52932',light:'#ffb9ad',x:'100%',y:'20.95%'},
 {name:'銀',fee:5000,color:'#a9b6cb',light:'#e2e8f5',x:'50%',y:'20.95%'},
 {name:'金',fee:10000,color:'#bf7c1d',light:'#ffe0a1',x:'0%',y:'20.95%'}
];
function towerJackpot(f){return Number.isInteger(f)&&f>=77&&f<=977&&f%100===77}
function towerColor(f){return towerJackpot(f)?{name:'虹',fee:0,color:'#ffca4a',light:'#fff4a1'}:TOWER_COLORS[f===999?5:(f-1)%6]}
function towerAbility(f){return Math.round((f-1)*999/998)}
function towerRank(f){return grade(Object.fromEntries(STAT_KEYS.map(k=>[k,towerAbility(f)])))}
function towerCPU(f){const pool=TRAINERS.filter(t=>t.rarity!=='SCR');return pool[(f*7+1)%pool.length]}
function towerTier(f){const a=towerAbility(f),t=TIERS.reduce((best,t)=>t.ability<=a?t:best,TIERS[0]);return {...t,ability:a,name:f+'F'}}
function createTowerDemo(storage=typeof sessionStorage!=='undefined'?sessionStorage:null){
 let s={position:1,remaining:TOWER_START_DICE,floors:{},pending:null,last:null,rolling:null,jackpot:0};
 try{const p=JSON.parse(storage?.getItem(TOWER_SESSION_KEY)||'null');if(p&&Number.isInteger(p.position)&&p.position>=1&&p.position<=999&&Number.isInteger(p.remaining)&&p.remaining>=0&&p.remaining<=10&&p.floors&&typeof p.floors==='object')s=p}catch{}
 if(!Number.isSafeInteger(s.jackpot)||s.jackpot<0)s.jackpot=0;
 const save=()=>{try{storage?.setItem(TOWER_SESSION_KEY,JSON.stringify(s));return !!storage}catch{return false}};
 function floor(n){if(towerJackpot(n))return {owner:'jackpot',losses:0,trainer:null};return s.floors[n]||{owner:n%5===0?'vacant':'cpu',losses:0,trainer:null}}
 function record(n){return s.floors[n]||(s.floors[n]=floor(n))}
 function fee(n,base=towerColor(n).fee){return Math.round(base*(10+floor(n).losses)/10)}
 function claimJackpot(){const amount=Math.floor(s.jackpot*0.4);s.jackpot-=amount;s.pending=null;s.last={floor:s.position,outcome:'jackpot',paid:0,amount};return s.last}
 function challenge(){if(towerJackpot(s.position)||floor(s.position).owner==='mine'){s.pending=null;return}if(!s.pending)s.pending={floor:s.position,id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}}
 function roll(){if(s.pending||s.rolling||s.remaining<1||s.position>=999)return null;const die=1+Math.floor(Math.random()*6);s.remaining--;s.rolling={die,from:s.position,to:Math.min(999,s.position+die)};save();return s.rolling}
 function land(result){if(!s.rolling||result.to!==s.rolling.to)return false;s.position=result.to;s.rolling=null;s.last=null;if(towerJackpot(s.position))claimJackpot();else challenge();save();return true}
 function startChallenge(){challenge();return save()?s.pending:null}
 function settle(id,outcome,trainer){
  if(!s.pending||s.pending.id!==id||!['win','loss','draw'].includes(outcome))return null;
  const f=s.pending.floor,r=record(f);let paid=0;
  if(outcome==='win'){r.owner='mine';r.trainer=trainer?.id||'TN-054';r.losses=0}
  if(outcome==='loss'){paid=fee(f);r.losses++;s.jackpot+=Math.floor(paid*0.2)}
  s.last={floor:f,outcome,paid,multiplier:1+r.losses/10};s.pending=null;save();return s.last
 }
 if(s.rolling)land(s.rolling); // interrupted animation resumes at committed destination.
 if(s.pending&&towerJackpot(s.position)){claimJackpot();save()} // migrate older pending battle on a jackpot floor
 return {floor,fee,roll,land,startChallenge,settle,save,get jackpot(){return s.jackpot},get position(){return s.position},get remaining(){return s.remaining},get pending(){return s.pending},get last(){return s.last}}
}
const TOWER_SKIES=[[100,'朝'],[200,'昼'],[300,'夕暮れ'],[400,'夜'],[500,'雲の海'],[650,'地球軌道'],[800,'銀河'],[950,'太陽'],[999,'天界']];
function towerSky(n){return TOWER_SKIES.findIndex(s=>n<=s[0])}
function towerBattleRequest(){try{const id=new URLSearchParams(location.search).get('tower');if(!id||!globalThis.TowerUnlock?.isUnlocked())return null;const d=typeof TowerOnline!=='undefined'?TowerOnline:null;return d?.pending?.id===id?{id,floor:d.pending.floor,online:true}:null}catch{return null}}
