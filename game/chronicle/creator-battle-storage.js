'use strict';
/* 育成記録の参照、戦績・デッキ保存、端末作品の読み込み */
let bestTrainers={},progress={version:1,wins:0,losses:0,draws:0,trainerId:null,tier:0},progressSaved=true,trainerReadError=false,draftTrainer='';
function bounded(v,max){return Math.max(0,Math.min(max,Math.round(Number(v)||0)))}
function getJSON(k){try{const r=localStorage.getItem(k);return r?JSON.parse(r):null}catch{trainerReadError=true;return null}}
function snapshotStats(raw){if(!raw||STAT_KEYS.some(k=>!Number.isFinite(raw[k])||raw[k]<0||raw[k]>999||!Number.isInteger(raw[k])))return null;return Object.fromEntries(STAT_KEYS.map(k=>[k,raw[k]]))}
function statTotal(stats){return STAT_KEYS.reduce((sum,k)=>sum+(stats[k]||0),0)}
function grade(stats){const v=Math.round(statTotal(stats)/5);return v>=700?'SS':v>=520?'S':v>=370?'A':v>=250?'B':v>=150?'C':v>=75?'D':'E'}
function collectTrainers(){
 trainerReadError=false;const best={};
 function consider(r,source,careerId,eligible){
  if(!r||!eligible||!TRAINERS.some(c=>c.id===r.characterId))return;
  const stats=snapshotStats(r.stats);if(!stats)return;const total=statTotal(stats);
  if(source==='book'&&(!Number.isFinite(r.bestTotal)||r.bestTotal!==total))return;
  const week=bounded(r.week??r.day,72);const old=best[r.characterId];if(old&&(old.total>total||(old.total===total&&old.week>=week)))return;
  best[r.characterId]={stats,total,week,source,careerId:String(careerId||'').slice(0,120)};
 }
 const rank=getJSON('test18_jet_personal_rank_v1');if(rank&&typeof rank==='object'&&!Array.isArray(rank))for(const [id,r] of Object.entries(rank))consider(r,'rank',id,r?.ended===true);
 const roster=getJSON('test18_takoyaki_life_roster_v1');if(Array.isArray(roster))for(const r of roster)consider(r,'roster',r?.careerId||r?.id,true);
 for(const k of ['test18_takoyaki_life_v44_shared_octo','test18_takoyaki_life_manual_save_v1','test18_chronicle_previous_career_v1']){
  const r=getJSON(k);consider(r,'save',r?.sponsorCareerId,r?.careerEnded===true||r?.evicted===true)
 }
 const book=getJSON('test18_jet_encyclopedia_v1');if(book&&typeof book==='object'&&!Array.isArray(book))for(const [id,r] of Object.entries(book))consider(r,'book',id,r?.ended===true);
 bestTrainers=best;return best
}
function readProgress(){try{const d=JSON.parse(localStorage.getItem(PROGRESS_KEY)||'null');if(d?.version===1)progress={version:1,wins:bounded(d.wins,1000000),losses:bounded(d.losses,1000000),draws:bounded(d.draws,1000000),trainerId:typeof d.trainerId==='string'?d.trainerId:null,tier:bounded(d.tier,TIERS.length-1)}}catch{progressSaved=false}}
function saveProgress(){try{localStorage.setItem(PROGRESS_KEY,JSON.stringify(progress));progressSaved=true}catch{progressSaved=false}}
function arenaLevel(){return Math.min(50,1+Math.floor(progress.wins/3))}
function levelTier(){return TIERS.filter(t=>arenaLevel()>=t.lv).at(-1)}
function allowedTier(i){return Number.isInteger(i)&&i>=0&&i<TIERS.length&&arenaLevel()>=TIERS[i].lv}
function selectedTrainer(id=progress.trainerId){if(id===null||!bestTrainers[id])id=Object.entries(bestTrainers).sort((a,b)=>b[1].total-a[1].total||b[1].week-a[1].week||a[0].localeCompare(b[0]))[0]?.[0]||'';const t=TRAINERS.find(c=>c.id===id),r=bestTrainers[id];return t&&r?{...t,...r,grade:grade(r.stats)}:{id:'',name:'出場可能なタコ民なし',rarity:'',art:'',stats:ZERO,total:0,week:0,grade:'―'}}
const liveDeckMode=new URLSearchParams(location.search).has('tower'),deckStorageKey=liveDeckMode?'takomin_tower_live_decks_v1':DECK_KEY;
let cards=liveDeckMode?[]:[...samples],selected=[],saved=[],game=null,importing=false,booting=false,persisted=false,storageError=false,deckKind='attack',presets={attack:[],defense:[]};
const PRESET_NAMES={attack:'攻撃用',defense:'防御用'};
function validStoredDeck(ids){return Array.isArray(ids)&&ids.length===5&&new Set(ids).size===5&&ids.every(id=>typeof id==='string'&&(liveDeckMode?/^cloud:pilot-card-[a-f0-9]{64}$/.test(id):(/^[s][1-9]$/.test(id)||id.startsWith('local:'))))}
function readStoredDeck(){
 try{
  const d=JSON.parse(localStorage.getItem(deckStorageKey)||'null');
  if(d?.version===1){
   // Old saves have only ids; preserve them as the offensive preset. Keep ids for compatibility.
   presets.attack=validStoredDeck(d.decks?.attack)?[...d.decks.attack]:validStoredDeck(d.ids)?[...d.ids]:[];
   presets.defense=validStoredDeck(d.decks?.defense)?[...d.decks.defense]:[];
   deckKind=d.active==='defense'?'defense':'attack';persisted=!!(presets.attack.length||presets.defense.length);return [...presets[deckKind]]
  }
 }catch{storageError=true}
 return []
}
function writeDeckPresets(){
 try{localStorage.setItem(deckStorageKey,JSON.stringify({version:1,ids:presets.attack,decks:presets,active:deckKind}));persisted=true;storageError=false}catch{persisted=false;storageError=true}
}
function chooseDeck(kind){
 if(booting||!(kind in PRESET_NAMES)||deckKind===kind)return;
 deckKind=kind;saved=[...presets[kind]];if(persisted)writeDeckPresets();renderLobby()
}
function suggestedDeck(){if(liveDeckMode)return [...cards].sort((a,b)=>deckKind==='defense'?b.def-a.def:b.atk-a.atk).slice(0,5).map(c=>c.id);return deckKind==='defense'?[...samples].sort((a,b)=>b.def-a.def).slice(0,5).map(c=>c.id):[...DEFAULT_DECK]}
function getCard(id){return cards.find(c=>c.id===id)}
function validDeck(ids){return ids.length===5&&new Set(ids).size===5&&ids.every(id=>getCard(id))}
function savePreset(ids){
 if(!validDeck(ids))return false;
 saved=[...ids];presets[deckKind]=[...ids];writeDeckPresets();return true
}
async function readArchive(){
 // Never initialize or migrate an archive, never create/update/debit anything.
 if(!window.indexedDB)return [];
 if(typeof indexedDB.databases==='function'){const dbs=await indexedDB.databases();if(!dbs.some(d=>d.name==='takomin_custom_collection_v1'))return []}
 return await new Promise((resolve,reject)=>{
  const req=indexedDB.open('takomin_custom_collection_v1');
  req.onupgradeneeded=()=>{req.transaction.abort();resolve([])};
  req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('blocked'));
  req.onsuccess=()=>{const db=req.result;if(!db.objectStoreNames.contains('cards')){db.close();resolve([]);return}const tx=db.transaction('cards','readonly'),get=tx.objectStore('cards').getAll();get.onsuccess=()=>resolve(get.result);get.onerror=()=>reject(get.error);tx.oncomplete=()=>db.close();tx.onerror=()=>db.close()};
 });
}
async function loadLocal(){
 if(liveDeckMode)return loadOwned();
 if(importing)return;importing=true;$('import').disabled=true;$('importStatus').textContent='端末の作品データを読み込んでいます…';
 try{const raw=await readArchive(),existing=new Set(cards.map(c=>c.id));let count=0,valid=0,retired=0;
  for(const c of raw){const m=c?.cardMeta||{},a=Number(m.attack),d=Number(m.defense);if(!Number.isFinite(a)||!Number.isFinite(d)||a<=0||d<=0||a>99999||d>99999||typeof c.image!=='string'||!/^data:image\/(jpeg|png|webp);base64,/.test(c.image))continue;const budget=STAT_BUDGET[String(m.rarity||c.rarity)];if(budget&&a+d>budget){retired++;continue}valid++;
   const id='local:'+String(c.id);if(existing.has(id))continue;existing.add(id);
   cards.push({id,name:String(c.title||'無題').slice(0,100),rarity:['N','R','SR','UR','LR'].includes(String(m.rarity||c.rarity))?String(m.rarity||c.rarity):'N',attribute:attr(m.attribute),atk:Math.round(a),def:Math.round(d),skill:String(m.skill||'固有必殺技').slice(0,100),full:c.image});count++;
  }
  $('importStatus').textContent=valid?('端末作品 '+valid+'枚（追加 '+count+'枚）。作品の控えを使う試遊モードです。クラウド所有権・売却の確認は未対応。'):'この端末に能力データ付きの作品が見つかりませんでした。試遊カードで遊べます。';if(retired)$('importStatus').textContent+=' 旧規格 '+retired+'枚は使用不可です。';if(!$('setup').hidden)renderSetup();renderLobby();
 }catch{$('importStatus').textContent='端末作品を読み込めませんでした。試遊カードで遊べます。'}
 finally{importing=false;$('import').disabled=false}
}

async function loadOwned(){
 if(importing)return;importing=true;$('import').disabled=true;$('importStatus').textContent='クラウド所持カードを確認中…';
 try{let syncWarning='';try{const result=await window.CreatorCardSession.syncCollection();syncWarning=result.errors[0]||'';}catch(e){syncWarning=e.message||'登録待ちの確認に失敗しました';}const next=await TowerOnline.cards();const old=new Map(cards.map(c=>[c.id,c]));cards=next.map(c=>({...c,full:old.get(c.id)?.full||null}));
  $('importStatus').textContent='所持カード '+cards.length+'枚（現行規格・オンライン所有確認済み）。5枚未満の場合はカード制作・購入をしてください。'+(syncWarning?' 登録待ち：'+syncWarning:'');
  if(!$('setup').hidden)renderSetup();renderLobby();
  // Images are loaded lazily in small batches, strict ownership checked by the API.
  void (async()=>{const snapshot=cards;for(let i=0;i<snapshot.length&&cards===snapshot;i+=6){const batch=snapshot.slice(i,i+6);await Promise.all(batch.map(async c=>{if(!c.full)c.full=await TowerOnline.image(c.id)}));if(cards!==snapshot)break;if(!$('setup').hidden)renderSetup();if(!$('lobby').hidden){renderLobby();if(typeof setupTowerLobby==='function')setupTowerLobby()}}})();
 }catch(e){$('importStatus').textContent=e.message;cards=[];if(!$('setup').hidden)renderSetup();renderLobby()}
 finally{importing=false;$('import').disabled=false}
}
