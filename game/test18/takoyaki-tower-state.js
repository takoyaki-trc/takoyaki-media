'use strict';
// Independent, session-only tower demo. No OCTO or live floor records are accessed.
const TOWER_MAX=999,TOWER_START_DICE=10;
function createTowerDemo(){
 const floors=new Map();let position=1,remaining=TOWER_START_DICE;
 function floor(n){if(!floors.has(n))floors.set(n,{owner:n%5===0?'vacant':'cpu',losses:0,trainer:null});return floors.get(n)}
 function fee(n,base){return Math.round(base*(10+floor(n).losses)/10)}
 function loss(n,base){const amount=fee(n,base);floor(n).losses++;return amount}
 function win(n,trainer){const f=floor(n);f.owner='mine';f.trainer=trainer;f.losses=0}
 function restore(n){floors.delete(n)}
 function roll(){if(remaining<1||position>=TOWER_MAX)return null;const die=1+Math.floor(Math.random()*6);remaining--;return {die,from:position,to:Math.min(TOWER_MAX,position+die)}}
 function land(result){position=result.to}
 return {floor,fee,loss,win,restore,roll,land,get position(){return position},get remaining(){return remaining}}
}
const TOWER_SKIES=[
 [100,'朝'],[200,'昼'],[300,'夕暮れ'],[400,'夜'],[500,'雲の海'],[650,'地球軌道'],[800,'銀河'],[950,'太陽'],[999,'天界']
];
function towerSky(n){return TOWER_SKIES.findIndex(s=>n<=s[0])}
