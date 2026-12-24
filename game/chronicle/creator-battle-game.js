'use strict';
/* カード公開、発光、対戦UI・ターン進行・決着 */
function fighter(root,c,isCPU,detail){
 root.classList.toggle('hit',!!detail&&detail.hit&&detail.received.attack&&detail.received.total>0);
 root.replaceChildren(node('div','fighter-label',isCPU?(game?.cpuTrainer?.onlineOwner?'相手':'CPU'):'あなた'),face(c),node('div','battle-name',c.name+'　'+c.rarity));
 const stats=node('div','battle-stats');stats.append(attributeBadge(c,'battle-attr'),node('span','attack','ATK '+c.atk.toLocaleString('ja-JP')),node('span','defense','DEF '+c.def.toLocaleString('ja-JP')));root.append(stats);
 if(detail&&detail.show){const r=detail.received;if(r.attack){const txt=r.total?'−'+r.total.toLocaleString('ja-JP')+' HP':'BLOCK! 0';root.append(node('div',r.total?'result-damage':'result-damage zero',txt));if(r.evade)root.append(node('div','caption','回避！ ダメージ半減'))}else root.append(node('div','result-damage zero','NO DAMAGE'))}
 if(isCPU&&isTowerCPUCard(c)&&detail?.show){const inspect=node('button','tower-cpu-inspect','カード詳細');inspect.type='button';inspect.onclick=()=>openTowerCPUCard(c);root.append(inspect)}
}
function cardBack(){const back=node('div','face cardback');back.append(img('./creator-battle-cardback.webp','たこ焼きトレカの裏面'));return back}
function hiddenFighter(root,c=null){
 root.className='fighter cpu';
 let visual=cardBack();
 if(c){
  const flip=node('div','card-flip'),inner=node('div','flip-inner'),front=face(c);front.classList.add('flip-front');front.setAttribute('aria-hidden','true');inner.append(visual,front);flip.append(inner);visual=flip;
 }
 root.replaceChildren(node('div','fighter-label',game?.cpuTrainer?.onlineOwner?'相手':'CPU'),visual,node('div','battle-name','伏せカード'),node('div','caption','カードは非公開'));
}
function fighterRole(root,role,isCPU){root.className='fighter'+(isCPU?' cpu':'')+(role?' role-'+role:'')}
function hp(id,n,max){$(id+'HP').textContent=n.toLocaleString('ja-JP')+' / '+max.toLocaleString('ja-JP');$(id+'HPFill').style.width=(n/max*100)+'%';$(id+'HPBar').setAttribute('aria-valuemax',String(max));$(id+'HPBar').setAttribute('aria-valuenow',String(n));$(id+'HPFill').classList.toggle('danger',n<=max*.3)}
function resultOfBattle(g){return g.onlineLast?.outcome||battleOutcome(g.myHP,g.cpuHP,g.myMax,g.cpuMax)}
function percentHP(hp,max){return (100*hp/max).toFixed(1)+'%'}
function renderBattle(){
 const g=game,c=current(),l=g.last,locked=g.resolving||g.resolved,show=g.phase==='damage'||g.resolved,flipping=g.phase==='flip',revealed=!!l&&!flipping;
 hp('my',g.myHP,g.myMax);hp('cpu',g.cpuHP,g.cpuMax);updateBattleActors(g);$('round').textContent='TURN '+g.round;
 const both=revealed&&l.roles.myAttack&&l.roles.cpuAttack;
 fighterRole($('myFighter'),revealed?(both?'dual':l.roles.myAttack?'attack':'defense'):'',false);
 fighter($('myFighter'),c,false,revealed?{received:l.q,show,hit:g.resolving&&show}:null);
 if(revealed){fighterRole($('cpuFighter'),both?'dual':l.roles.cpuAttack?'attack':'defense',true);fighter($('cpuFighter'),opponent(),true,{received:l.p,show,hit:g.resolving&&show})}else hiddenFighter($('cpuFighter'),flipping?opponent():null);
 $('arena').className='arena'+(revealed?' '+l.outcome+(g.phase==='reveal'?' reveal':g.resolving?' damage-stage':''):'');
 $('message').textContent=flipping?'カードオープン！':!l?'相手のカードはセット済み。カードを選んで出そう！':!show?(l.roles.myAttack&&l.roles.cpuAttack?'属性相性：互角！ 双方が攻撃！':l.roles.myAttack?'属性有利！ あなたの攻撃チャンス！':'CPUが属性有利！ 防御せよ！'):'あなた → '+l.p.total.toLocaleString('ja-JP')+' ダメージ ／ CPU → '+l.q.total.toLocaleString('ja-JP')+' ダメージ';
 $('handTitle').textContent=locked?'使用カード':'出すカードを選ぶ';$('cardRemaining').textContent='残り'+(g.deck.length-g.used.size)+'枚';
 $('hand').replaceChildren(...g.deck.map(card=>{let used=g.used.has(card.id),b=tile(card,{active:card.id===g.active,used,dis:locked,mark:used?'済':card.id===g.active?'選択':''});b.onclick=()=>{if(!g.resolving&&!g.resolved&&!used){window.BattleAuto?.stop(g);g.active=card.id;renderBattle()}};return b}));
 $('actions').hidden=locked;$('submitCard').disabled=locked;$('skillHint').hidden=locked;
 $('skillHint').textContent=(icons[attr(c.attribute)]||'◇')+' '+c.attribute+'属性 ／ ATK '+c.atk.toLocaleString('ja-JP')+' ／ DEF '+c.def.toLocaleString('ja-JP');
 $('detail').hidden=!l||!show;if(l&&show){const rows=[['あなたの攻撃',l.p],['CPUの攻撃',l.q]].map(([nm,x])=>{let row=node('div','row');row.append(node('b','',nm),node('span','',x.attack?'ATK '+x.atk+' − DEF '+x.def+' → '+x.base+(x.bonus>1?' ／ 育成 ×'+x.bonus.toFixed(2):'')+(x.guts<1?' ／ 根性軽減':'')+(x.evade?' ／ 回避':'')+' ＝ '+x.total:'属性不利のため攻撃なし'));return row});$('detail').replaceChildren(...rows)}else $('detail').replaceChildren();
 $('next').hidden=!g.resolved||g.done;
 $('history').hidden=!g.log.length;$('history').replaceChildren(...g.log.map(x=>{let row=node('div','');row.append(node('span','','T'+x.round+' '+x.mine+' vs '+x.theirs),node('b','','与 '+x.dealt+' / 被 '+x.received));return row}));
 $('final').hidden=!g.done;$('controls').hidden=false;
 if(g.done){g.auto=false;if(g.tower){$('editDeck').hidden=true;$('rematch').textContent='タワーへ戻る'}else{$('editDeck').hidden=false;$('rematch').textContent='もう一度対戦'}$('progressResult').textContent=g.progressMessage||'';const outcome=resultOfBattle(g),win=outcome==='win',tie=outcome==='draw',stale=outcome==='stale';$('finalTitle').textContent=stale?'NO CONTEST':tie?'DRAW':win?'WIN!!':'LOSE…';$('finalTitle').className='final-title'+(outcome==='loss'?' loss':'');$('finalMessage').textContent='残りHP率　あなた '+percentHP(g.myHP,g.myMax)+' ／ 相手 '+percentHP(g.cpuHP,g.cpuMax)+'　'+(stale?'対戦中に階主が交代しました。':tie?'互角の戦いでした。':win?'おめでとう！勝利！':'デッキと作戦を変えて再挑戦！')}
 window.BattleAuto?.refresh(g);
}
async function play(){
 const g=game;if(!g||!g.started||g.resolved||g.resolving)return;
 const c=current();let cpu=opponent(),r,serverTurn;g.resolving=true;$('submitCard').disabled=true;
 if(g.tower?.online){try{const x=await TowerOnline.call('turn',{id:g.tower.id,round:g.round,card:c.id});serverTurn=x.turn;if(!serverTurn)throw Error('対戦結果を確認できません');cpu=serverTurn.cpu;if(cpu.id?.startsWith('cloud:'))cpu={...cpu,full:await TowerOnline.image(cpu.id)};g.cpu[g.round-1]=cpu;r=serverTurn.r}catch(e){g.resolving=false;window.BattleAuto?.stop(g);$('submitCard').disabled=false;$('message').textContent=e.message;return}}else r=result(c,cpu,g.trainer.stats,g.cpuStats,g.myHP,g.cpuHP);g.used.add(c.id);g.last=r;g.phase='flip';renderBattle();scrollTopPage();
 await pause(600);if(game!==g)return;g.phase='reveal';renderBattle();
 await pause(480);if(game!==g)return;
 showAttackCutin(g);await pause(2680);if(game!==g)return;hideAttackCutin();
 g.phase='charge';updateBattleActors(g);window.TowerSfx?.play('attack');await pause(380);if(game!==g)return;
 g.phase='damage';renderBattle();window.TowerSfx?.play(r.q.total>0?'hurt':r.p.total>0?'hit':'block');await pause(420);if(game!==g)return;
 await Promise.all([flyDamage('my',r.q.total,g),flyDamage('cpu',r.p.total,g)]);if(game!==g)return;
 const mh=serverTurn?serverTurn.myHP:Math.max(0,g.myHP-r.q.total),ch=serverTurn?serverTurn.cpuHP:Math.max(0,g.cpuHP-r.p.total);
 await Promise.all([animateHP('my',g.myHP,mh,g.myMax,g),animateHP('cpu',g.cpuHP,ch,g.cpuMax,g)]);if(game!==g)return;
 g.myHP=mh;g.cpuHP=ch;g.resolving=false;g.resolved=true;g.phase='settled';
 g.log.push({round:g.round,mine:c.name,theirs:cpu.name,dealt:r.p.total,received:r.q.total});g.done=serverTurn?serverTurn.done:finish(g.myHP,g.cpuHP,g.round);if(serverTurn)g.onlineLast=serverTurn.last;if(g.done){
  awardProgress(g);renderBattle();$('final').hidden=true;
  const outcome=resultOfBattle(g),label=outcome==='win'?'WIN!!':outcome==='loss'?'LOSE…':outcome==='stale'?'NO CONTEST':'DRAW';
  await window.TowerScene.cutin(label,outcome);if(game!==g)return;
  if(g.tower?.online){returnTower();return}
  $('final').hidden=false;$('final').scrollIntoView({block:'nearest',behavior:reduceMotion()?'instant':'smooth'});
 }else renderBattle();
}
function awardProgress(g){
 if(!g.done||g.awarded)return;g.awarded=true;if(g.tower){const outcome=resultOfBattle(g);const r=g.onlineLast;g.progressMessage=r?(r.outcome==='stale'?'他のユーザーが先に制覇しました。この勝敗は集計されません。':outcome==='win'?r.floor+'F 制覇！ +'+(r.amount||0).toLocaleString('ja-JP')+' OCTO ／ フロアマスター交代':outcome==='loss'?r.debt?'残高不足：未払い '+r.debt.toLocaleString('ja-JP')+' OCTO。タワーで精算してください。':'支払 '+r.paid.toLocaleString('ja-JP')+' OCTO ／ 次回 '+r.multiplier.toFixed(1)+'倍'+(r.retreat?' ／ '+(r.retreat.angel?'天使！下降なし':r.retreat.die+'×'+r.retreat.multiplier+' → '+r.retreat.to+'F'):''):'引き分け：倍率・マスター変更なし'):'タワー結果は既に確定済みです';return}const before=arenaLevel();
 if(resultOfBattle(g)==='win'){progress.wins=bounded(progress.wins+1,1000000)}else if(resultOfBattle(g)==='loss'){progress.losses=bounded(progress.losses+1,1000000)}else progress.draws=bounded(progress.draws+1,1000000);
 saveProgress();const after=arenaLevel();g.progressMessage=(resultOfBattle(g)==='win'?'勝利数 +1　':'')+(after>before?'LEVEL UP! LV '+before+' → '+after+' ／ '+levelTier().title:'闘技場 LV '+after+(after<50?' ／ 次のLVまで '+(3-progress.wins%3)+'勝':''))+(progressSaved?'':'（保存できません）')
}
function next(){if(!game?.resolved||game.done)return;game.round++;prepare()}
