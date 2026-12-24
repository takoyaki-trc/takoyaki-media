'use strict';
/* 共通カード表示、ロビー、デッキ編成、タコ民選択 */
function node(tag,cls,txt){let n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function img(src,alt){let i=node('img');i.src=src;i.alt=alt||'';i.decoding='async';return i}
function attributeBadge(c,cls=''){const a=attr(c.attribute),b=node('span','element-badge '+cls,(icons[a]||'◆')+' '+a+'属性');b.style.setProperty('--element-color',attributeColors[a]);return b}
// The three submitted illustrations are presentation-only and exclusive to tower CPU cards.
const TOWER_CPU_ART498=['tower-cpu-art/nana-shop.webp','tower-cpu-art/night-footbath.webp','tower-cpu-art/stamp-darts.webp'];
function towerCPUCardArt(c,tower){
 const m=tower&&/^cpu-([0-4])-s[0-9]+-/.exec(String(c?.id||''));
 if(!m)return '';
 const floor=Number(tower.floor)||1;
 return TOWER_CPU_ART498[(Number(m[1])+Math.max(0,floor-1))%TOWER_CPU_ART498.length];
}
function face(c){
 const d=node('div','face r-'+c.rarity),cpuArt=towerCPUCardArt(c,game?.tower);
 if(game?.tower&&isTowerCPUCard(c)){d.classList.add('full','tower-cpu-full');d.append(renderTowerCPUCard(c));return d}
 if(c.full&&!cpuArt){d.classList.add('full');d.append(img(c.full,c.name+'のカード'));return d}
 const fine=node('div','fine'),h=node('div','minihead'),r=node('b','',c.rarity);
 h.append(r,document.createTextNode(c.name));
 const art=node('div','art');art.style.setProperty('--art',c.tone||'#685646');if(cpuArt||c.art){const picture=img('./'+(cpuArt||c.art),c.name);if(cpuArt){picture.style.imageRendering='auto';picture.style.filter='none';}art.append(picture);}
 const foot=node('div','minifoot'),strip=node('div','mini-element-stats');strip.append(attributeBadge(c),node('span','','ATK '+c.atk),node('span','','DEF '+c.def));foot.append(strip,node('div','skill',c.skill));
 fine.append(h,art,foot);d.append(fine);return d;
}
function tile(c,{active=false,used=false,mark='',dis=false}={}){
 const b=node('button','tile'+(active?' active':'')+(used?' used':''));b.type='button';b.disabled=dis||used;b.setAttribute('aria-label',c.name+' '+c.rarity+' '+c.attribute+'属性 ATK '+c.atk+' DEF '+c.def+(used?' 使用済み':''));b.setAttribute('aria-pressed',String(active));
 b.append(face(c),node('span','tag',mark||c.rarity),node('div','name',c.name),attributeBadge(c,'attr-label'));
 const stats=node('div','nums');stats.append(node('span','attack','A '+c.atk),node('span','defense','D '+c.def));b.append(stats);return b;
}
function toggle(id){if(selected.includes(id))selected=selected.filter(x=>x!==id);else if(selected.length<5&&getCard(id))selected.push(id);renderSetup()}
function renderSlots(root,ids,editable){
 root.replaceChildren(...Array.from({length:5},(_,i)=>{
  const c=getCard(ids[i]);if(!c)return node('div','slot',ids[i]?'読込不可':String(i+1)+'枚目');
  const b=node(editable?'button':'div','slot chosen');if(editable){b.type='button';b.setAttribute('aria-label',c.name+'をデッキから外す');b.onclick=()=>toggle(c.id)}
  if(c.full||c.art)b.append(img(c.full||'./'+c.art,''));b.append(node('span','',c.name));if(editable)b.append(node('span','remove','×'));return b
 }));
}
function portraitFor(t,known){
 if(t.art)return t.art;
 if(known&&t.id.startsWith('SCR-')&&typeof SCR_POSES!=='undefined')return SCR_POSES[t.id.slice(-3)]?.[0]||'';
 return ''
}
let secretArtPromise;
function requestSecretArt(){
 if(typeof SCR_POSES!=='undefined')return Promise.resolve();
 if(!secretArtPromise)secretArtPromise=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='./chronicle-secret-art.js?v=352';script.onload=resolve;script.onerror=reject;document.head.append(script)}).catch(()=>{secretArtPromise=null});
 return secretArtPromise
}
function portraitNode(t,known=true){
 const box=node('div','trainer-portrait'+(known?'':' locked')),src=portraitFor(t,known);
 function show(src){if(!src)return;const pic=img(src,t.name);pic.style.setProperty('--trainer-art-scale',trainerArtScale(t.id));pic.loading='lazy';pic.onerror=()=>box.replaceChildren(node('span','placeholder','🐙'));box.replaceChildren(pic)}
 if(src)show(src);else {box.append(node('span','placeholder','🐙'));if(known&&t.id.startsWith('SCR-'))requestSecretArt().then(()=>show(portraitFor(t,true)))}return box
}
function statRow(root,stats){root.replaceChildren(...STAT_KEYS.map((k,i)=>{const b=node('div','trainer-stat');b.append(node('span','',STAT_ICONS[i]+STAT_LABELS[i]),node('b','',String(stats[k])));return b}))}
function trainerSummary(root,statRoot,t){
 const info=node('div','');info.append(node('b','trainer-name',t.name));
 const grades=node('div','grades');grades.append(node('span','grade '+t.grade.toLowerCase(),t.id?'育成評価 '+t.grade:'育成記録なし'),node('span','grade','HP '+maxHP(t.stats).toLocaleString('ja-JP')));
 if(t.id)grades.append(node('span','grade','WEEK '+t.week+' ／ 合計 '+t.total));info.append(grades);
 info.append(node('div','trainer-effects',t.id?'攻撃 +'+(40*t.stats.power/999).toFixed(1)+'% ／ 有利時の技術 +'+(30*t.stats.tech/999).toFixed(1)+'% ／ 回避 '+(25*t.stats.speed/999).toFixed(1)+'% ／ 瀕死軽減 '+(30*t.stats.guts/999).toFixed(1)+'%':'タコ民の育成を一度終了すると出場できます。'));
 root.replaceChildren(portraitNode(t),info);statRow(statRoot,t.stats)
}
function renderProgress(){
 const lv=arenaLevel();$('arenaLevel').textContent='LV '+lv;$('arenaTitle').textContent=levelTier().title;$('arenaRecord').textContent=progress.wins+'勝 '+progress.losses+'敗 '+progress.draws+'分';
 $('arenaXPFill').style.width=(lv===50?100:(progress.wins%3)/3*100)+'%';$('arenaXPBar').setAttribute('aria-valuenow',String(lv===50?3:progress.wins%3));$('arenaXP').textContent=lv===50?'最大レベル達成！':'次のレベルまで あと'+(3-progress.wins%3)+'勝';
 if(!allowedTier(progress.tier))progress.tier=0;
 $('difficulty').replaceChildren(...TIERS.map((t,i)=>{const o=node('option','',t.name+(allowedTier(i)?'':'（LV '+t.lv+' で解放）'));o.value=String(i);o.disabled=!allowedTier(i);return o}));$('difficulty').value=String(progress.tier);
 const t=TIERS[progress.tier];$('difficultyInfo').textContent=t.name+'：固定難度のCPU（'+[...new Set(t.rarities)].join('・')+'）。'+(progress.tier?'育成能力も上昇。':'初めての対戦におすすめ。');
 $('progressStatus').textContent=progressSaved?'勝利数・称号はこのブラウザに保存されます。':'保存できません。この画面内だけの記録になります。'
}
function renderTrainer(){
 const t=selectedTrainer(draftTrainer);trainerSummary($('selectedTrainerSummary'),$('selectedTrainerStats'),t);$('trainerFound').textContent=Object.keys(bestTrainers).length+' / 21';
 const count=Object.keys(bestTrainers).length;$('trainerUnlockedCount').textContent=count+'人';$('trainerLockedCount').textContent=(TRAINERS.length-count)+'人';$('trainerDone').disabled=!t.id;
 $('trainerStatus').textContent=trainerReadError?'一部の育成記録を読み込めませんでした。':count?'タップして出場タコ民を変更できます。':'育成を一度終えると参加できます。';
 const tiles=TRAINERS.map(c=>{const r=bestTrainers[c.id],known=!!r,secret=c.rarity==='SCR'&&!known;const b=node('button','trainer-tile'+(t.id===c.id?' active':''));b.type='button';b.disabled=!known;b.setAttribute('aria-label',known?c.name+' 育成評価 '+grade(r.stats):secret?'未解放シークレット':c.name+' 育成終了記録なし');b.setAttribute('aria-pressed',String(t.id===c.id));b.append(portraitNode(c,known),node('div','trainer-name',secret?'？？？':c.name),node('span','grade',known?grade(r.stats)+' ／ '+r.total:'未解放'));b.onclick=()=>{draftTrainer=c.id;renderTrainer();$('selectedTrainerSummary').scrollIntoView({block:'nearest',behavior:'smooth'})};return {known,b}});
 $('trainerGrid').replaceChildren(...tiles.filter(x=>x.known).map(x=>x.b));$('trainerLockedGrid').replaceChildren(...tiles.filter(x=>!x.known).map(x=>x.b));$('trainerLocked').hidden=count===TRAINERS.length;
}
function renderLobbyTrainer(){
 $('trainerCount').textContent=Object.keys(bestTrainers).length+' / 21';trainerSummary($('trainerSummary'),$('lobbyTrainerStats'),selectedTrainer());renderProgress()
}
function renderLobby(){
 renderLobbyTrainer();
 const ready=(validDeck(saved)||(typeof liveDeckMode!=='undefined'&&liveDeckMode&&TowerOnline.pending?.started))&&!booting;
 for(const kind of ['attack','defense']){
  const active=kind===deckKind,b=$(kind+'Deck'),ids=presets[kind];b.className=active?'active':'';b.setAttribute('aria-pressed',String(active));b.disabled=booting;
  $(kind+'DeckCount').textContent=booting?'読込中':validDeck(ids)?'5 / 5枚':ids.length?'要確認':'未設定';
 }
 $('openDeck').textContent='📚 '+PRESET_NAMES[deckKind]+'を編成';
 renderSlots($('lobbySlots'),saved,false);
 $('lobbyCount').textContent=booting?'読込中':ready?'5 / 5枚':saved.length?'要確認':'未設定';
 $('lobbyStatus').textContent=booting?'保存デッキのカードを読み込んでいます…':ready?(persisted?'デッキ保存済み。すぐに対戦できます。':'この画面内でセット済み。ブラウザ保存は利用できません。'):saved.length?'保存カードの一部が見つかりません。デッキ編成で選び直してください。':storageError?'保存データを読み込めませんでした。新しいデッキをセットしてください。':'最初に5枚をセットしてください。';
 const resume=typeof liveDeckMode!=='undefined'&&liveDeckMode&&TowerOnline.pending?.started;$('lobbyStart').disabled=!ready||(!resume&&!selectedTrainer().id);if(!resume&&!selectedTrainer().id)$('lobbyStatus').textContent='育成を一度終えると対戦できます。';$('openDeck').disabled=booting;$('openTrainer').disabled=booting;$('quickDeck').hidden=!!saved.length;$('quickDeck').disabled=booting;
}
function renderSetup(){
 $('deckHeading').textContent=PRESET_NAMES[deckKind]+'デッキ編成';$('saveDeck').textContent=PRESET_NAMES[deckKind]+'の5枚を保存する';
 const ready=validDeck(selected);$('deckCount').textContent=selected.length+' / 5枚';$('saveDeck').disabled=!ready;
 renderSlots($('slots'),selected,true);
 $('cardCount').textContent=cards.length+'枚';
 $('deckStatus').textContent=ready?(persisted&&JSON.stringify(selected)===JSON.stringify(saved)?'保存済みのデッキです。':'保存ボタンでこの編成をセットします。'):'あと'+(5-selected.length)+'枚選択してください。';
 $('collection').replaceChildren(...cards.map(c=>{let is=selected.includes(c.id),b=tile(c,{active:is,mark:is?'✓'+(selected.indexOf(c.id)+1):'',dis:!is&&selected.length===5});b.onclick=()=>toggle(c.id);return b}));
}
function route(hash){if(location.hash!==hash)history.replaceState(null,'',location.pathname+location.search+hash)}
function scrollTopPage(){window.scrollTo({top:0,behavior:'instant'})}
function goLobby(updateHash=true){game=null;hideAttackCutin();$('matchup').hidden=true;collectTrainers();$('trainer').hidden=true;$('battle').hidden=true;$('setup').hidden=true;$('hero').hidden=false;$('lobby').hidden=false;if(updateHash)route('');renderLobby();if(typeof setupTowerLobby==='function')setupTowerLobby();scrollTopPage()}
function goDeck(updateHash=true){game=null;hideAttackCutin();$('matchup').hidden=true;$('trainer').hidden=true;selected=saved.filter(id=>getCard(id));$('battle').hidden=true;$('hero').hidden=true;$('lobby').hidden=true;$('setup').hidden=false;if(updateHash)route('#deck');renderSetup();scrollTopPage()}
function goTrainer(updateHash=true){game=null;hideAttackCutin();$('matchup').hidden=true;collectTrainers();draftTrainer=selectedTrainer().id;$('battle').hidden=true;$('setup').hidden=true;$('hero').hidden=true;$('lobby').hidden=true;$('trainer').hidden=false;if(updateHash)route('#trainer');renderTrainer();scrollTopPage()}
