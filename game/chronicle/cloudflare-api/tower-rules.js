'use strict';
import {fixedTowerCPUDeck} from './tower-card-catalog.js';
/* カード・タコ民マスター、属性相性、HPとダメージ計算、CPU編成 */
function bounded(v,max){return Math.max(0,Math.min(max,Math.round(Number(v)||0)))}
const samples=[
 {id:'s1',name:'空飛ぶラーメン',rarity:'N',attribute:'炎',atk:700,def:1300,skill:'満腹の大逆転',full:'./creator-battle-ramen.webp'},
 {id:'s2',name:'炎の焼きそば',rarity:'R',attribute:'炎',atk:1450,def:750,skill:'鉄板ファイア',art:'meal-yakisoba-v372.png',tone:'#8a3929'},
 {id:'s3',name:'海鮮丼の王',rarity:'SR',attribute:'水',atk:1550,def:1100,skill:'大漁の一撃',art:'meal-seafood-v372.png',tone:'#194f82'},
 {id:'s4',name:'森のおにぎり',rarity:'N',attribute:'自然',atk:650,def:1600,skill:'おかわりの守護',art:'meal-onigiri-v372.png',tone:'#3b704c'},
 {id:'s5',name:'旅する特製弁当',rarity:'R',attribute:'自然',atk:1150,def:1200,skill:'弁当の逆襲',art:'meal-bento-v372.png',tone:'#4d753a'},
 {id:'s6',name:'奇跡の贈り物',rarity:'UR',attribute:'光',atk:1450,def:1550,skill:'贈り物の奇跡',art:'meal-gift-v372.png',tone:'#8b733b'},
 {id:'s7',name:'星降るたこ焼き',rarity:'LR',attribute:'炎',atk:1850,def:900,skill:'銀河メテオ',art:'takopi-meteor-v319.webp',tone:'#6e315f'},
 {id:'s8',name:'夜のゲート',rarity:'SR',attribute:'闇',atk:1050,def:1650,skill:'夜の反撃',art:'opening-summon-gate-v349.webp',tone:'#40336f'},
 {id:'s9',name:'波乗りおにぎり',rarity:'R',attribute:'水',atk:1350,def:900,skill:'しお風ウェーブ',art:'meal-onigiri-v372.png',tone:'#225978'}
];
const STAT_BUDGET={N:2000,R:4000,SR:6000,UR:8000,LR:10000};
// Only fictional trial cards are adjusted; imported card values and artwork stay untouched.
for(const c of samples){if(!c.full){const total=STAT_BUDGET[c.rarity];c.atk=Math.round(total*c.atk/(c.atk+c.def));c.def=total-c.atk}}
const icons={'炎':'🔥','水':'💧','自然':'🌿','無':'◆'};
const attributeColors={'炎':'#a62623','水':'#175ba8','自然':'#26733c','無':'#555b6a'};
function attr(v){const x=String(v||'無').replace(/属性/g,'').trim();return ({'炎':'炎','火':'炎','雷':'炎','水':'水','氷':'水','自然':'自然','木':'自然','草':'自然','土':'自然','地':'自然','森':'自然','緑':'自然','風':'自然','光':'無','闇':'無','無':'無'})[x]||'無'}
for(const c of samples)c.attribute=attr(c.attribute);
function attrAdv(a,b){a=attr(a);b=attr(b);return (a==='炎'&&b==='自然')||(a==='自然'&&b==='水')||(a==='水'&&b==='炎')}
const MAX_HP=5000,DECK_KEY='takomin_creator_battle_test_deck_v11',PROGRESS_KEY='takomin_creator_battle_test_progress_v12',DEFAULT_DECK=['s1','s3','s4','s6','s7'];
const STAT_KEYS=['speed','power','tech','stamina','guts'],STAT_LABELS=['速度','パワー','技術','持久力','根性'],STAT_ICONS=['⚡','💪','🎯','❤️','🔥'];
const ZERO=Object.freeze(Object.fromEntries(STAT_KEYS.map(k=>[k,0])));
const TRAINERS=[
 ['TN-052','未開封保護タコ民','LR','Sh6MHLfd'],['TN-053','即バリタコ民','UR','S5hYJUgD'],['TN-054','タコにゃん','N','bnmEBuVy'],['TN-055','踏破タコ民','R','S7HLjlUL'],['TN-056','ナビタコ民','N','ATPXGlod'],['TN-057','人生寄り道タコ民','N','6Oah7Clt'],['TN-058','札束タコ民','UR','./tn058-standing-v409.png'],['TN-059','さきがけタコ民','N','xmLzCBc5'],['TN-060','せばだばタコ民','R','Tc3YjFfX'],['TN-061','舌判定タコ民','UR','ogjx0iYH'],['TN-062','3カウントタコ民','R','tot992hh'],['TN-063','防水タコ民','R','rgQAaYlN'],['TN-064','ドリフトタコ民','N','rlYuiRAs'],['TN-065','法廷タコ民','LR','0Ulb8wkg'],['TN-066','返し職人タコ民','R','VD8XA3M5'],['TN-067','潮見カキ民','R','8BhDiea2'],['TN-068','覚悟タコ民・護','UR','A9aPv60h'],['TN-069','覚悟タコ民・盛','R','OjTFeHgl'],['SCR-070','かすみぴ','SCR',''],['SCR-071','みこぴ','SCR',''],['SCR-072','たこぴ','SCR','']
].map(([id,name,rarity,art])=>({id,name,rarity,art:art.startsWith('./')?art:art?'https://ul.h3z.jp/'+art+'.png':''}));
// Common visual scale for the five unusually large character sprites. No stat changes.
const COMPACT_TRAINERS=new Set(['TN-055','TN-056','SCR-070','SCR-071','SCR-072']);
function trainerArtScale(id){return COMPACT_TRAINERS.has(id)?.65:1}
const TIERS=[
 {lv:1,name:'初級',title:'駆け出しカード使い',ability:0,rarities:['N','N','N','R','R']},
 {lv:10,name:'中級',title:'熟練カード使い',ability:250,rarities:['N','R','R','SR','SR']},
 {lv:20,name:'上級',title:'カードマスター',ability:450,rarities:['R','SR','SR','UR','UR']},
 {lv:30,name:'達人',title:'闘技場の覇者',ability:650,rarities:['SR','SR','UR','UR','LR']},
 {lv:50,name:'伝説',title:'伝説の召喚士',ability:850,rarities:['SR','UR','UR','LR','LR']}
];
function maxHP(stats){return MAX_HP+bounded(stats.stamina,999)*10}
function attackRoles(my,op){
 const a=attrAdv(my.attribute,op.attribute),b=attrAdv(op.attribute,my.attribute);
 return {myAttack:a||!b,cpuAttack:b||!a,myAdv:a&&!b,cpuAdv:b&&!a}
}
function calc(c,opp,canAttack,advantage,attacker=ZERO,defender=ZERO,defHP=maxHP(defender),roll=Math.random(),version=2){
 const base=canAttack?Math.max(0,c.atk-opp.def):0;
 const bonus=1+(version===1?.15:.40)*attacker.power/999+(advantage ? (version===1?.15:.30)*attacker.tech/999 : 0);
 const guts=defHP<=maxHP(defender)*.3?1-(version===1?.15:.30)*defender.guts/999:1;
 const evade=base>0&&roll<(version===1?.12:.25)*defender.speed/999;
 return {attack:canAttack,advantage,atk:c.atk,def:opp.def,base,bonus,guts,evade,total:Math.round(base*bonus*guts*(evade?.5:1))}
}
function result(my,op,ms=ZERO,cs=ZERO,mhp=maxHP(ms),chp=maxHP(cs),rollMy=Math.random(),rollCPU=Math.random(),version=2){
 const roles=attackRoles(my,op);
 const p=calc(my,op,roles.myAttack,roles.myAdv,ms,cs,chp,rollMy,version);
 const q=calc(op,my,roles.cpuAttack,roles.cpuAdv,cs,ms,mhp,rollCPU,version);
 return {p,q,roles,outcome:p.total>q.total?'win':p.total<q.total?'lose':'tie'}
}
function finish(p,q,r){return p<=0||q<=0||r>=5}
// Compare remaining HP fractions exactly; KO and equal fractions are draws/wins naturally.
function battleOutcome(myHP,cpuHP,myMax,cpuMax){const a=myHP*cpuMax,b=cpuHP*myMax;return a>b?'win':a<b?'loss':'draw'}
// CPU-only cards: each character has a consistent collecting habit.
const CPU_ATTRIBUTES={
 'TN-052':'無','TN-053':'炎','TN-054':'自然','TN-055':'自然','TN-056':'水','TN-057':'無',
 'TN-058':'無','TN-059':'炎','TN-060':'自然','TN-061':'炎','TN-062':'炎','TN-063':'水',
 'TN-064':'炎','TN-065':'無','TN-066':'炎','TN-067':'水','TN-068':'水','TN-069':'自然'
};
const CPU_RARITIES=['N','R','SR','UR','LR'];
const CPU_ELEMENTS=['炎','水','自然','無'];
function cpuPick(list,rng){return list[Math.floor(rng()*list.length)]}
function cpuShuffle(list,rng){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function cpuFloorRarities(f,rng=Math.random){
 if(f<=100)return Array(5).fill('N');
 if(f<=200)return rng()<.5?['N','N','N','R','R']:['N','N','R','R','R'];
 if(f<=300){const x=rng();return ['R','R','R','R',x<.1?'N':x<.2?'SR':'R']}
 if(f<=400)return rng()<.5?['R','R','R','SR','SR']:['R','R','SR','SR','SR'];
 if(f<=500){const x=rng();return ['SR','SR','SR','SR',x<.1?'R':x<.2?'UR':'SR']}
 return Array.from({length:5},()=>cpuPick(CPU_RARITIES,rng));
}
function cpuCatalogDeck(rarities,trainerId,rng){
 const preferred=CPU_ATTRIBUTES[trainerId]||cpuPick(CPU_ELEMENTS,rng);
 const elements=Array(5).fill(preferred);
 // Four to five cards share the character's favourite element; one may differ.
 if(rng()<.8)elements[4]=cpuPick(CPU_ELEMENTS.filter(a=>a!==preferred),rng);
 const attrs=cpuShuffle(elements,rng);
 return cpuShuffle(rarities,rng).map((rarity,i)=>{
  const attribute=attrs[i],pool=samples.filter(c=>c.art&&c.attribute===attribute),base=cpuPick(pool,rng);
  const budget=STAT_BUDGET[rarity],style=cpuPick(['攻勢','均衡','守勢'],rng);
  const part=style==='攻勢'?.58+rng()*.12:style==='守勢'?.30+rng()*.12:.44+rng()*.12;
  const atk=Math.round(budget*part);
  return {...base,id:'cpu-'+i+'-'+base.id+'-'+rarity+'-'+attribute,name:base.name+'・'+style,rarity,attribute,atk,def:budget-atk};
 });
}
// A floor's collection remains consistent across repeat attempts; high floors have independently random rarities.
function buildTowerCPUDeck(floor,trainerId){
 let seed=(Math.imul(floor,2654435761)^0x4a61b25d)>>>0;
 for(const ch of String(trainerId||''))seed=(Math.imul(seed,33)+ch.charCodeAt(0))>>>0;
 const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const rarities=cpuFloorRarities(floor,rng),preferred=CPU_ATTRIBUTES[trainerId]||cpuPick(CPU_ELEMENTS,rng);
 const elements=Array(5).fill(preferred);
 if(rng()<.8)elements[4]=cpuPick(CPU_ELEMENTS.filter(a=>a!==preferred),rng);
 const attrs=cpuShuffle(elements,rng);
 const ranks=cpuShuffle(rarities,rng),cards=fixedTowerCPUDeck(ranks,attrs,rng);
 // Above 500F all rarities are allowed. Prevent the rare all-identical deck
 // when a randomly selected rarity currently has only one catalog entry.
 if(floor>500&&cards.every(c=>c.towerCardId===cards[0].towerCardId)){
  ranks[4]=cpuPick(CPU_RARITIES.filter(r=>r!==ranks[0]),rng);
  return fixedTowerCPUDeck(ranks,attrs,rng);
 }
 return cards;
}
function buildCPUDeck(deck,tier,trainerId){return cpuCatalogDeck(tier.rarities,trainerId,Math.random)}
function cpuStats(my,tier){return Object.fromEntries(STAT_KEYS.map(k=>[k,tier.ability]))}
function shuffle(xs){let a=[...xs];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

export {battleOutcome,samples,STAT_BUDGET,STAT_KEYS,TRAINERS,TIERS,attr,maxHP,result,finish,buildCPUDeck,buildTowerCPUDeck,cpuStats,shuffle};
