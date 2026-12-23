'use strict';
/* 操作イベントと起動 */
const towerTrialRoute=typeof location.search==='string'&&/(?:^|[?&])tower=/.test(location.search);
document.body.classList.toggle('tower-battle',towerTrialRoute);
let towerTrialMode=typeof towerBattleRequest==='function'?towerBattleRequest():null;
function towerReturnURL(){return './takoyaki-tower-test.html?v=489'+(new URLSearchParams(location.search).get('from')==='plaza'?'&from=plaza':'')}
function returnTower(){location.href=towerReturnURL()}
function setupTowerLobby(){if(!towerTrialRoute)return;document.title='たこ焼きすごろくタワー｜バトル準備';$('battleHeaderLabel').textContent='バトル準備';$('battleTitleBack').textContent='← タワーへ';$('towerLobbyLink').hidden=true;$('arenaRankPanel').style.display='none';$('arenaRankRule').textContent='タワーでは階数に応じたCPU守護者、またはユーザーの防御デッキと対戦します。勝敗はタワーの月間記録に反映されます。';$('battleTrialNote').textContent='オンライン：勝敗で街共通OCTOが増減します。クラウド所持カード5枚が必要です。';if(!towerTrialMode){$('towerLobbyLink').textContent='← タワーへ戻る';$('towerLobbyLink').href=towerReturnURL();$('battleTitleBack').href=towerReturnURL();$('towerBattleNotice').hidden=false;$('towerBattleNotice').textContent='対戦は終了済み、または接続できません。タワーへ戻ってください。';$('lobbyStart').disabled=true;return}$('towerBattleNotice').hidden=false;$('towerBattleNotice').textContent=towerTrialMode.floor+'F フロアマスター挑戦 ／ '+(TowerOnline.floor(towerTrialMode.floor).username||'マスター不在・CPU守護者（'+towerRank(towerTrialMode.floor)+'）');$('towerLobbyLink').textContent='← タワーへ戻る';$('towerLobbyLink').href=towerReturnURL();$('difficulty').disabled=true;$('difficultyInfo').textContent='タワーの階数に応じた難易度です';$('quit').textContent='タワーへ戻る';$('battleTitleBack').href=towerReturnURL()}
$('openTrainer').onclick=()=>goTrainer();$('trainerBack').onclick=()=>goLobby();$('trainerDone').onclick=()=>{const t=selectedTrainer(draftTrainer);if(!t.id)return;progress.trainerId=t.id;saveProgress();goLobby()};$('difficulty').onchange=()=>{const i=Number($('difficulty').value);if(allowedTier(i)){progress.tier=i;saveProgress()}renderProgress()};$('openDeck').onclick=()=>goDeck();$('backLobby').onclick=()=>goLobby();
$('attackDeck').onclick=()=>chooseDeck('attack');$('defenseDeck').onclick=()=>chooseDeck('defense');
$('auto').onclick=()=>{selected=suggestedDeck();renderSetup()};$('clearDraft').onclick=()=>{selected=[];renderSetup()};
$('saveDeck').onclick=()=>{if(savePreset(selected))goLobby()};$('quickDeck').onclick=()=>{if(savePreset(suggestedDeck()))goLobby()};
$('lobbyStart').onclick=start;$('matchStart').onclick=beginMatch;$('matchBack').onclick=()=>goLobby();$('import').onclick=loadLocal;
$('submitCard').onclick=play;
$('next').onclick=next;$('editDeck').onclick=()=>goDeck();$('rematch').onclick=()=>towerTrialMode?returnTower():start();$('quit').onclick=()=>towerTrialMode?returnTower():goLobby();
$('rules').onclick=$('rules2').onclick=()=>$('rulesDialog').showModal();$('closeRules').onclick=()=>$('rulesDialog').close();
window.addEventListener('hashchange',()=>{if(!booting){if(location.hash==='#deck')goDeck(false);else if(location.hash==='#trainer')goTrainer(false);else goLobby(false)}});
async function init(){if(towerTrialRoute){$('lobbyStart').disabled=true;try{await TowerOnline.refresh();towerTrialMode=towerBattleRequest()}catch(e){$('towerBattleNotice').hidden=false;$('towerBattleNotice').textContent=e.message;}}readProgress();collectTrainers();saved=readStoredDeck();booting=liveDeckMode||[...presets.attack,...presets.defense].some(id=>id.startsWith('local:'));if(liveDeckMode){$('towerCardManage').hidden=false;$('towerDeckManage').hidden=false;$('import').textContent='所持カードを更新';$('quickDeck').textContent='所持カードから自動編成';}goLobby(false);if(booting){await loadLocal();booting=false}if(location.hash==='#deck')goDeck(false);else if(location.hash==='#trainer')goTrainer(false);else goLobby(false)}
init();
