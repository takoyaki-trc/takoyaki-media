// Dedicated JET leaderboard. Bind this script to a NEW private Google Sheet.
// Run setupJETRanking once as owner, then deploy as a web app (execute as me).
const JET_CATS=['jet1','jet2','jet3','jet4','jet5','jet6','training'];
const JET_STATS=['speed','power','tech','stamina','guts'];
const JET_DB='JET_RANK_USERS_V1';
function setupJETRanking(){
 const ss=SpreadsheetApp.getActiveSpreadsheet();
 if(!ss)throw Error('Open Apps Script from a new Google spreadsheet.');
 PropertiesService.getScriptProperties().setProperty('JET_SHEET_ID',ss.getId());
 let sh=ss.getSheetByName(JET_DB);if(!sh){sh=ss.insertSheet(JET_DB);sh.appendRow(['player_id','token_hash','profile_json','updated_at']);sh.setFrozenRows(1);}
}
function jetSheet(){const id=PropertiesService.getScriptProperties().getProperty('JET_SHEET_ID');if(!id)throw Error('Run setupJETRanking');const sh=SpreadsheetApp.openById(id).getSheetByName(JET_DB);if(!sh)throw Error('Missing JET sheet');return sh;}
function jetJSON(v){return ContentService.createTextOutput(JSON.stringify(v)).setMimeType(ContentService.MimeType.JSON);}
function jetInt(v,min,max){return Number.isInteger(v)&&v>=min&&v<=max;}
function jetName(v){if(typeof v!=='string')return '';const n=v.normalize('NFKC').trim();return n&&Array.from(n).length<=16&&!/[\u0000-\u001f\u007f-\u009f<>]/.test(n)?n:'';}
function jetId(v){return typeof v==='string'&&/^[a-f0-9-]{32,64}$/i.test(v);}
function jetToken(v){return typeof v==='string'&&/^[a-f0-9-]{64,128}$/i.test(v);}
function jetHash(v){return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,v,Utilities.Charset.UTF_8));}
function jetNormalizeBest(best){
 if(!best||typeof best!=='object'||Array.isArray(best))throw Error('Invalid records');
 const clean={};for(const k of Object.keys(best)){
  if(!JET_CATS.includes(k))throw Error('Invalid category');
  const r=best[k];if(!r||!/^TN-0(?:5[2-9]|6[0-9])$/.test(r.characterId)||!jetInt(r.week,1,72))throw Error('Invalid character or week');
  if(k==='training'){
   const stats={};for(const key of JET_STATS){if(!jetInt(r.stats?.[key],0,999))throw Error('Invalid stat');stats[key]=r.stats[key];}
   const total=Object.values(stats).reduce((n,v)=>n+v,0);if(r.value!==total)throw Error('Invalid total');
   clean[k]={value:total,characterId:r.characterId,week:r.week,stats};
  }else{
   if(!jetInt(r.value,0,10000000)||typeof r.passed!=='boolean'||r.week<Number(k.slice(3))*12)throw Error('Invalid score');
   clean[k]={value:r.value,characterId:r.characterId,week:r.week,passed:r.passed};
  }
 }return clean;
}
function jetMergeBest(old,incoming){const next={...(old||{})};for(const [k,r] of Object.entries(incoming))if(!next[k]||r.value>next[k].value)next[k]=r;return next;}
function doGet(e){
 try{
  const cat=String(e?.parameter?.category||'');if(!JET_CATS.includes(cat))return jetJSON({ok:false,error:'INVALID_CATEGORY'});
  const sh=jetSheet(),last=sh.getLastRow(),rows=last>1?sh.getRange(2,1,last-1,4).getValues():[];
  const rank=[];for(const row of rows){try{const p=JSON.parse(row[2]);if(p.visible===true&&p.best?.[cat])rank.push({userName:p.name,...p.best[cat]});}catch(_){}}
  rank.sort((a,b)=>b.value-a.value||a.userName.localeCompare(b.userName,'ja'));
  return jetJSON({ok:true,ranking:rank.slice(0,100)});
 }catch(e){console.error(e);return jetJSON({ok:false,error:'SERVER_ERROR'});}
}
function doPost(e){
 let lock;
 try{
  const raw=e?.postData?.contents||'';if(!raw||raw.length>16000)return jetJSON({ok:false,error:'INVALID_REQUEST'});
  const p=JSON.parse(raw),name=jetName(p.name);
  if(!jetId(p.id)||!jetToken(p.token)||!name||typeof p.visible!=='boolean')return jetJSON({ok:false,error:'INVALID_PROFILE'});
  const best=p.visible?jetNormalizeBest(p.best):{};
  lock=LockService.getScriptLock();if(!lock.tryLock(10000))return jetJSON({ok:false,error:'BUSY'});
  const sh=jetSheet(),last=sh.getLastRow(),hit=last>1?sh.getRange(2,1,last-1,1).createTextFinder(p.id).matchEntireCell(true).findNext():null;
  const hash=jetHash(p.token);
  if(hit){const i=hit.getRow(),row=sh.getRange(i,1,1,4).getValues()[0];if(row[1]!==hash)return jetJSON({ok:false,error:'AUTH_FAILED'});const old=JSON.parse(row[2]);const profile={name,visible:p.visible,best:jetMergeBest(old.best,best)};sh.getRange(i,3,1,2).setValues([[JSON.stringify(profile),new Date()]]);}
  else if(p.visible){sh.appendRow([p.id,hash,JSON.stringify({name,visible:true,best}),new Date()]);}
  SpreadsheetApp.flush();return jetJSON({ok:true});
 }catch(e){console.error(e);return jetJSON({ok:false,error:'INVALID_OR_SERVER_ERROR'});}finally{if(lock&&lock.hasLock())lock.releaseLock();}
}
