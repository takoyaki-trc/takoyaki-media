'use strict';
/* 操作イベントと起動 */
$('openTrainer').onclick=()=>goTrainer();$('trainerBack').onclick=()=>goLobby();$('starterTrainer').onclick=()=>{draftTrainer='';renderTrainer()};$('trainerDone').onclick=()=>{progress.trainerId=selectedTrainer(draftTrainer).id;saveProgress();goLobby()};$('difficulty').onchange=()=>{const i=Number($('difficulty').value);if(allowedTier(i)){progress.tier=i;saveProgress()}renderProgress()};$('openDeck').onclick=()=>goDeck();$('backLobby').onclick=()=>goLobby();
$('attackDeck').onclick=()=>chooseDeck('attack');$('defenseDeck').onclick=()=>chooseDeck('defense');
$('auto').onclick=()=>{selected=suggestedDeck();renderSetup()};$('clearDraft').onclick=()=>{selected=[];renderSetup()};
$('saveDeck').onclick=()=>{if(savePreset(selected))goLobby()};$('quickDeck').onclick=()=>{if(savePreset(suggestedDeck()))goLobby()};
$('lobbyStart').onclick=start;$('matchStart').onclick=beginMatch;$('matchBack').onclick=()=>goLobby();$('import').onclick=loadLocal;
$('submitCard').onclick=play;
$('next').onclick=next;$('editDeck').onclick=()=>goDeck();$('rematch').onclick=start;$('quit').onclick=()=>goLobby();
$('rules').onclick=$('rules2').onclick=()=>$('rulesDialog').showModal();$('closeRules').onclick=()=>$('rulesDialog').close();
window.addEventListener('hashchange',()=>{if(!booting){if(location.hash==='#deck')goDeck(false);else if(location.hash==='#trainer')goTrainer(false);else goLobby(false)}});
async function init(){readProgress();collectTrainers();saved=readStoredDeck();booting=[...presets.attack,...presets.defense].some(id=>id.startsWith('local:'));goLobby(false);if(booting){await loadLocal();booting=false}if(location.hash==='#deck')goDeck(false);else if(location.hash==='#trainer')goTrainer(false);else goLobby(false)}
init();
