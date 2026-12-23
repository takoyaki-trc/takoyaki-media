'use strict';
/* 対戦相手の決定、VS画面、能力比較、試合開始・ターン準備 */
function selectCPUPortrait(t,cs){
 const pool=TRAINERS.filter(c=>c.rarity!=='SCR'&&c.id!==(t.id||'TN-054'));
 const c=pool[Math.floor(Math.random()*pool.length)];return {...c,stats:cs,total:statTotal(cs),grade:grade(cs)}
}
function matchContender(root,t,isCPU){
 const art=t.id?t:{...t,art:TRAINERS.find(c=>c.id==='TN-054').art};
 const pic=portraitNode(art);pic.className='match-portrait';
 if(pic.children[0]?.tagName==='IMG')pic.children[0].loading='eager';
 root.replaceChildren(node('div','match-side',isCPU?(t.onlineOwner?'FLOOR MASTER':'CPU'):'PLAYER'),pic,node('div','match-name',t.id?t.name:'タコにゃん（練習用）'),node('span','match-rank',t.id?(isCPU?'能力評価 ':'育成評価 ')+t.grade:'育成ボーナスなし'));
}
function svgEl(tag,attrs={},content){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(content!==undefined)e.textContent=content;return e}
function matchRadar(root,t){
 const svg=svgEl('svg',{viewBox:'0 0 190 184',role:'img','aria-label':STAT_KEYS.map((k,i)=>STAT_LABELS[i]+' '+t.stats[k]).join('、')});
 const point=(i,r)=>[95+r*Math.sin(i*2*Math.PI/5),89-r*Math.cos(i*2*Math.PI/5)];
 const points=(scale)=>STAT_KEYS.map((k,i)=>point(i,56*scale(k)).map(v=>v.toFixed(2)).join(',')).join(' ');
 for(const r of [.25,.5,.75,1])svg.append(svgEl('polygon',{class:'radar-grid',points:points(()=>r)}));
 STAT_KEYS.forEach((k,i)=>{const [x,y]=point(i,56);svg.append(svgEl('line',{class:'radar-axis',x1:95,y1:89,x2:x,y2:y}))});
 svg.append(svgEl('polygon',{class:'radar-data',points:points(k=>t.stats[k]/999)}));
 STAT_KEYS.forEach((k,i)=>{const [x,y]=point(i,56*t.stats[k]/999);svg.append(svgEl('circle',{class:'radar-dot',cx:x,cy:y,r:2.3}));const [lx,ly]=[[95,13],[151,53],[137,152],[53,152],[39,53]][i];svg.append(svgEl('text',{x:lx,y:ly,'text-anchor':'middle'},STAT_LABELS[i]),svgEl('text',{class:'radar-number',x:lx,y:ly+13,'text-anchor':'middle'},String(t.stats[k])))});
 const hp=node('div','match-hp','最大HP');hp.append(node('strong','',maxHP(t.stats).toLocaleString('ja-JP')));root.replaceChildren(svg,hp)
}
function matchBonuses(m,c,version=2){
 const speed=version===1?12:25,power=version===1?15:40,tech=version===1?15:30,guts=version===1?15:30;
 const rows=[['⚡ 速度','被ダメージ半減の発生率',m.speed*speed/999,c.speed*speed/999],['💪 パワー','基本ダメージの増加率',m.power*power/999,c.power*power/999],['🎯 技術','片方のみ有利な時の追加増加率',m.tech*tech/999,c.tech*tech/999],['❤️ 持久力','最大HP',maxHP(m)-MAX_HP,maxHP(c)-MAX_HP],['🔥 根性','残りHP30%以下の軽減率',m.guts*guts/999,c.guts*guts/999]];
 $('matchBonus').replaceChildren(...rows.map(([title,hint,a,b],i)=>{const tr=node('tr'),th=node('td','',title);th.append(node('small','',hint));const fmt=x=>i===3?'+'+x.toLocaleString('ja-JP'):(i===4?'−':'+')+x.toFixed(1)+'%';tr.append(th,node('td',a>b?'higher':'',fmt(a)),node('td',b>a?'higher':'',fmt(b)));return tr}))
}
async function start(){
 const resume=typeof liveDeckMode!=='undefined'&&liveDeckMode&&TowerOnline.pending?.started;if(booting||(!resume&&!validDeck(saved))||$('lobbyStart').disabled)return;
 collectTrainers();const tower=typeof towerBattleRequest==='function'?towerBattleRequest():null;if(typeof towerTrialRoute!=='undefined'&&towerTrialRoute&&!tower)return;const t=selectedTrainer();if(!resume&&!t.id){goTrainer();return}const tier=tower?towerTier(tower.floor):TIERS[allowedTier(progress.tier)?progress.tier:0],deck=saved.map(getCard),cs=cpuStats(t.stats,tier),mh=maxHP(t.stats),ch=maxHP(cs);
 if(tower?.online){
  $('lobbyStart').disabled=true;
  try{const defense=validDeck(presets.defense)?presets.defense.map(getCard):deck;
  const x=await TowerOnline.call('start',{id:tower.id,trainer:{id:t.id,stats:t.stats},deck:resume?[]:deck.map(towerOnlineCard),defense:resume?[]:defense.map(towerOnlineCard)}),sb=x.battle;
  if(!sb)throw Error('開始済みのデッキを用意してください');
  const my={...TRAINERS.find(c=>c.id===sb.trainer.id),stats:sb.trainer.stats,total:statTotal(sb.trainer.stats),grade:grade(sb.trainer.stats)},op={...TRAINERS.find(c=>c.id===sb.opponent.id),stats:sb.opponent.stats,total:statTotal(sb.opponent.stats),grade:grade(sb.opponent.stats)};
  if(sb.opponentName){op.name=sb.opponentName+' ／ '+op.name;op.onlineOwner=true;}
  game={rulesVersion:sb.rulesVersion||1,deck:sb.deck.map(c=>({...getCard(c.id),...c})),used:new Set(sb.used),cpu:[],round:sb.round,myHP:sb.myHP,cpuHP:sb.cpuHP,myMax:sb.myMax,cpuMax:sb.cpuMax,trainer:my,cpuTrainer:op,cpuStats:op.stats,tier,tower,resolving:false,phase:null,active:null,resolved:false,log:sb.log,last:null,done:false,awarded:false,started:false};
  }catch(e){$('towerBattleNotice').textContent=e.message;$('lobbyStart').disabled=false;return}
 }else{const opponentTrainer=tower?{...towerCPU(tower.floor),stats:cs,total:statTotal(cs),grade:grade(cs)}:selectCPUPortrait(t,cs);game={deck,used:new Set(),cpu:tower?buildTowerCPUDeck(tower.floor,opponentTrainer.id):buildCPUDeck(deck,tier,opponentTrainer.id),round:1,myHP:mh,cpuHP:ch,myMax:mh,cpuMax:ch,trainer:t,cpuTrainer:opponentTrainer,cpuStats:cs,tier,tower,resolving:false,phase:null,active:saved[0],resolved:false,log:[],last:null,done:false,awarded:false,started:false};}

 route('');$('trainer').hidden=true;$('lobby').hidden=true;$('setup').hidden=true;$('hero').hidden=true;$('battle').hidden=true;$('final').hidden=true;$('matchup').hidden=false;
 $('matchTier').textContent=(tower?'タワー '+tower.floor+'F':'CPU '+tier.name)+' ／ '+PRESET_NAMES[deckKind]+'デッキ';matchContender($('matchMy'),game.trainer,false);matchContender($('matchCPU'),game.cpuTrainer,true);matchRadar($('matchMyRadar'),game.trainer);matchRadar($('matchCPURadar'),game.cpuTrainer);matchBonuses(game.trainer.stats,game.cpuStats,game.rulesVersion||2);const label=game.cpuTrainer.onlineOwner?'相手':'CPU';$('cpuHP').parentElement.firstChild.textContent=label;document.querySelector('.bonus-table thead th:last-child').textContent=label;scrollTopPage()
}
function beginMatch(){if(!game||game.started)return;game.started=true;$('matchup').hidden=true;$('battle').hidden=false;mountBattleActors(game);prepare();scrollTopPage()}
function current(){return game.deck.find(c=>c.id===game.active)}
function opponent(){return game.cpu[game.round-1]}
function prepare(){hideAttackCutin();game.resolved=false;game.resolving=false;game.phase=null;game.last=null;game.active=game.deck.find(c=>!game.used.has(c.id)).id;renderBattle()}
