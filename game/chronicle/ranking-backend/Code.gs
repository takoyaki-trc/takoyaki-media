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
  const r=best[k];if(!r||!/^(?:TN-0(?:5[2-9]|6[0-9])|SCR-07[0-2])$/.test(r.characterId)||!jetInt(r.week,1,72))throw Error('Invalid character or week');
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
function legacyJETGet(e){
 try{
  const cat=String(e?.parameter?.category||'');if(!JET_CATS.includes(cat))return jetJSON({ok:false,error:'INVALID_CATEGORY'});
  const sh=jetSheet(),last=sh.getLastRow(),rows=last>1?sh.getRange(2,1,last-1,4).getValues():[];
  const rank=[];for(const row of rows){try{const p=JSON.parse(row[2]);if(p.visible===true&&p.best?.[cat])rank.push({userName:p.name,...p.best[cat]});}catch(_){}}
  rank.sort((a,b)=>b.value-a.value||a.userName.localeCompare(b.userName,'ja'));
  return jetJSON({ok:true,ranking:rank.slice(0,100)});
 }catch(e){console.error(e);return jetJSON({ok:false,error:'SERVER_ERROR'});}
}
function legacyJETPost(e){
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


// V2 monthly ranking. Existing lifetime sheet is retained.
const JR_MONTH_SHEET='JET_MONTHLY_V2',JR_PROFILE_SHEET='JET_MONTHLY_PROFILES_V2';
function jrMonth(){return Utilities.formatDate(new Date(),'Asia/Tokyo','yyyy-MM');}
function jrSheets(){
 const ss=SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('JET_SHEET_ID'));
 const ensure=(name,headers)=>{let sh=ss.getSheetByName(name);if(!sh){sh=ss.insertSheet(name);sh.appendRow(headers);sh.setFrozenRows(1);}return sh;};
 const records=ensure(JR_MONTH_SHEET,['key','month','category','player','value','time','record_json','image']);if(records.getLastRow()===1)records.getRange('B:B').setNumberFormat('@');const archive=ensure('JET_MONTHLY_TOP3_V2',['key','month','category','top3_json']);if(archive.getLastRow()===1)archive.getRange('B:B').setNumberFormat('@');return {records,profiles:ensure(JR_PROFILE_SHEET,['id','token_hash','profile_json']),archive};
}
function setupJETMonthly(){setupJETRanking();const lock=LockService.getScriptLock();lock.waitLock(10000);try{jrSheets();}finally{lock.releaseLock();}}
function jrRows(sh,n){const last=sh.getLastRow();return last>1?sh.getRange(2,1,last-1,n).getValues():[];}
function jrFind(sh,key){const last=sh.getLastRow();return last>1?sh.getRange(2,1,last-1,1).createTextFinder(key).matchEntireCell(true).findNext():null;}
function jrValidMonth(m){return typeof m==='string'&&/^20\d\d-(0[1-9]|1[0-2])$/.test(m);}
function jrText(v,n){return typeof v==='string'?Array.from(v).slice(0,n).join('').replace(/[\u0000-\u001f\u007f]/g,' '):'';}
function jrCard(c){
 if(!c||!jetId(c.id)||!jetInt(c.value,1,100)||!/^data:image\/jpeg;base64,\/[A-Za-z0-9+/=]+$/.test(c.image||'')||c.image.length>42000)throw Error('Invalid card');
 const bytes=Utilities.base64Decode(c.image.split(',')[1]);if(bytes.length<4||(bytes[0]&255)!==255||(bytes[1]&255)!==216||(bytes[2]&255)!==255)throw Error('Invalid JPEG');
 return {id:c.id,value:c.value,title:jrText(c.title,24)||'無題のトレカ',review:jrText(c.review,240),rarity:jrText(c.rarity,20),attribute:jrText(c.attribute,20),attack:jrText(String(c.attack??''),20),defense:jrText(String(c.defense??''),20),skill:jrText(c.skill,100)};
}
function jrRowMonth(v){return v instanceof Date?Utilities.formatDate(v,'Asia/Tokyo','yyyy-MM'):String(v);}
function jrProfiles(sh){return new Map(jrRows(sh.profiles,3).map(r=>{try{return [String(r[0]),JSON.parse(r[2])];}catch(_){return ['',{}];}}));}
function jrCompare(a,b){return Number(b.r[4])-Number(a.r[4])||Number(a.r[5])-Number(b.r[5])||String(a.r[0]).localeCompare(String(b.r[0]));}
// One highest-scoring published entry per owner AND displayed author name.
function jrUniqueCardAuthors487(sorted,profiles){
 const ids=new Set(),names=new Set();return sorted.filter(({r})=>{
  const id=String(r[3]),name=String(profiles.get(id)?.name||'').normalize('NFKC').trim().toLowerCase();
  if(ids.has(id)||names.has(name))return false;ids.add(id);names.add(name);return true;
 });
}
// Finalize every closed month once, before applying any new-month profile change.
function jrArchive(sh,current){
 const rows=jrRows(sh.records,7),profiles=jrProfiles(sh),done=new Set(jrRows(sh.archive,4).map(r=>String(r[0])));
 const months=[...new Set(rows.map(r=>jrRowMonth(r[1])).filter(m=>jrValidMonth(m)&&m<current))];
 const adds=[];for(const month of months){for(const cat of [...JET_CATS,'card']){const key=month+':'+cat;if(done.has(key))continue;
 const sorted=rows.map((r,i)=>({r,i})).filter(({r})=>jrRowMonth(r[1])===month&&r[2]===cat&&profiles.get(String(r[3]))?.visible===true).sort(jrCompare);
 const top=(cat==='card'?jrUniqueCardAuthors487(sorted,profiles):sorted).slice(0,3).map(({r})=>({key:String(r[0]),userName:profiles.get(String(r[3])).name}));
 adds.push([key,month,cat,JSON.stringify(top)]);}}
 if(adds.length)sh.archive.getRange(sh.archive.getLastRow()+1,1,adds.length,4).setValues(adds);
}
function doGet(e){
 if(String(e?.parameter?.v||'')==='3'&&e.parameter.op==='transferStatus')return jetJSON({ok:true,version:3,transfer:true});
 if(String(e?.parameter?.v||'')!=='2')return legacyJETGet(e);
 try{
  const cat=String(e?.parameter?.category||''),current=jrMonth(),month=String(e?.parameter?.month||current);
  if(![...JET_CATS,'card','months'].includes(cat)||!jrValidMonth(month)||month>current)return jetJSON({ok:false,error:'INVALID_CATEGORY_OR_MONTH'});
  const lock=LockService.getScriptLock();lock.waitLock(10000);let sh;try{sh=jrSheets();jrArchive(sh,current);SpreadsheetApp.flush();}finally{lock.releaseLock();}
  const profiles=new Map(jrRows(sh.profiles,3).map(r=>{try{return [String(r[0]),JSON.parse(r[2])];}catch(_){return ['',{}];}}));
  const rows=jrRows(sh.records,7);
  const months=[...new Set(rows.map(r=>(r[1] instanceof Date?Utilities.formatDate(r[1],'Asia/Tokyo','yyyy-MM'):String(r[1]))).filter(m=>jrValidMonth(m)&&m<current))].sort().reverse();
  if(cat==='months')return jetJSON({ok:true,version:2,month:current,months});
  let selected=rows.map((r,i)=>({r,i})).filter(({r})=>(r[1] instanceof Date?Utilities.formatDate(r[1],'Asia/Tokyo','yyyy-MM'):String(r[1]))===month&&r[2]===cat&&profiles.get(String(r[3]))?.visible===true);
  selected.sort(jrCompare);if(cat==='card'&&month===current)selected=jrUniqueCardAuthors487(selected,profiles);if(month<current){const hit=jrFind(sh.archive,month+':'+cat),top=hit?JSON.parse(sh.archive.getRange(hit.getRow(),4).getValue()):[];const byKey=new Map(selected.map(x=>[String(x.r[0]),x]));selected=top.flatMap((t,i)=>byKey.has(t.key)?[{...byKey.get(t.key),rank:i+1,archiveName:t.userName}]:[]);}
  const limit=month<current?3:cat==='card'?10:100;
  const ranking=selected.slice(0,limit).flatMap(({r,i,rank,archiveName},position)=>{try{const rec=JSON.parse(r[6]);const result={...rec,...(rank?{rank}:{}),userName:month===current?profiles.get(String(r[3])).name:archiveName,date:new Date(Number(r[5])).toISOString()};if(cat==='card'&&position<5)result.image=String(sh.records.getRange(i+2,8).getValue());return [result];}catch(_){return [];}});
  return jetJSON({ok:true,version:2,month:current,selectedMonth:month,months,ranking});
 }catch(err){console.error(err);return jetJSON({ok:false,error:'SERVER_ERROR'});}
}
function doPost(e){
 let p;try{p=JSON.parse(e?.postData?.contents||'');}catch(_){return jetJSON({ok:false,error:'INVALID_REQUEST'});}
 if(p.v===3)return chronicleTransferPost(p);
 if(p.v!==2)return legacyJETPost(e);
 let lock;
 try{
  if((e.postData.contents||'').length>65000)return jetJSON({ok:false,error:'REQUEST_TOO_LARGE'});
  const name=jetName(p.name);if(!jetId(p.id)||!jetToken(p.token)||!name||typeof p.visible!=='boolean')return jetJSON({ok:false,error:'INVALID_PROFILE'});
  lock=LockService.getScriptLock();if(!lock.tryLock(10000))return jetJSON({ok:false,error:'BUSY'});
  const current=jrMonth();if(p.visible&&p.month!==current)return jetJSON({ok:false,error:'MONTH_CHANGED',month:current});
  const best=p.visible?jetNormalizeBest(p.best||{}):{},card=p.visible&&p.card?jrCard(p.card):null;
  const sh=jrSheets(),hash=jetHash(p.token),hit=jrFind(sh.profiles,p.id);
  if(hit){if(sh.profiles.getRange(hit.getRow(),2).getValue()!==hash)return jetJSON({ok:false,error:'AUTH_FAILED'});}
  else{const old=jrFind(jetSheet(),p.id);if(old&&jetSheet().getRange(old.getRow(),2).getValue()!==hash)return jetJSON({ok:false,error:'AUTH_FAILED'});}
  jrArchive(sh,current);if(!p.visible){const legacy=jetSheet(),old=jrFind(legacy,p.id);if(old&&legacy.getRange(old.getRow(),2).getValue()===hash){const lp=JSON.parse(legacy.getRange(old.getRow(),3).getValue());lp.visible=false;legacy.getRange(old.getRow(),3).setValue(JSON.stringify(lp));}}const profile=JSON.stringify({name,visible:p.visible});if(hit)sh.profiles.getRange(hit.getRow(),3).setValue(profile);else sh.profiles.appendRow([p.id,hash,profile]);
  const put=(cat,r,image,unique)=>{const key=[current,cat,p.id,unique||'best'].join(':');const h=jrFind(sh.records,key);const now=Date.now(),rec=JSON.stringify({...r,userName:name});if(h){if(cat!=='card'&&Number(sh.records.getRange(h.getRow(),5).getValue())<r.value)sh.records.getRange(h.getRow(),5,1,4).setValues([[r.value,now,rec,image||'']]);}else sh.records.appendRow([key,current,cat,p.id,r.value,now,rec,image||'']);};
  if(p.visible){Object.entries(best).forEach(([cat,r])=>put(cat,r,'',''));if(card)put('card',card,p.card.image,card.id);}
  SpreadsheetApp.flush();return jetJSON({ok:true,version:2,month:current});
 }catch(err){console.error(err);return jetJSON({ok:false,error:'INVALID_OR_SERVER_ERROR'});}finally{if(lock&&lock.hasLock())lock.releaseLock();}
}

// V3: encrypted, time-limited Chronicle data migration. OCTO stays in the town wallet.
// Store only opaque AES-GCM ciphertext. Never store the actual human transfer code.
const CT_SHEET='CHRONICLE_TRANSFER_V1',CT_LIMIT=1800000,CT_TTL=24*3600000,CT_RETRY=30*60000;
function ctSheet(){
 const ss=SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('JET_SHEET_ID'));
 let sh=ss.getSheetByName(CT_SHEET);if(!sh){sh=ss.insertSheet(CT_SHEET);sh.appendRow(['lookup_hash','owner','created_ms','expires_ms','claim_hash','claim_ms','chunk_count']);sh.setFrozenRows(1);}return sh;
}
function ctHashOK(x){return typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);}
function ctAuth(p){
 if(!jetId(p.id)||!jetToken(p.token))return false;
 const sh=jrSheets(),hit=jrFind(sh.profiles,p.id),hash=jetHash(p.token);
 if(hit)return String(sh.profiles.getRange(hit.getRow(),2).getValue())===hash;
 const old=jrFind(jetSheet(),p.id);if(old&&String(jetSheet().getRange(old.getRow(),2).getValue())!==hash)return false;
 const name=jetName(p.name);if(!name)return false;
 sh.profiles.appendRow([p.id,hash,JSON.stringify({name,visible:false})]);return true;
}
function chronicleTransferPost(p){
 let lock;
 try{
  if(!['issue','claim','cancel'].includes(p.op)||!ctHashOK(p.lookup))return jetJSON({ok:false,error:'INVALID_TRANSFER'});
  lock=LockService.getScriptLock();if(!lock.tryLock(10000))return jetJSON({ok:false,error:'BUSY'});
  const sh=ctSheet(),now=Date.now(),rows=jrRows(sh,7);
  // Remove expired payloads without touching any ranking tables.
  for(let i=rows.length-1;i>=0;i--)if(Number(rows[i][3])<now||(rows[i][4]&&Number(rows[i][5])+CT_RETRY<now))sh.deleteRow(i+2);
  const hit=jrFind(sh,p.lookup);
  if(p.op==='issue'){
   if(!ctAuth(p))return jetJSON({ok:false,error:'AUTH_FAILED'});
   if(typeof p.payload!=='string'||p.payload.length>CT_LIMIT||p.payload.length<32||!/^[A-Za-z0-9+/=]+$/.test(p.payload))return jetJSON({ok:false,error:'INVALID_PAYLOAD'});
   if(hit){const row=sh.getRange(hit.getRow(),1,1,7).getValues()[0];if(String(row[1])===p.id&&!row[4])return jetJSON({ok:true,version:3,expires:Number(row[3])});return jetJSON({ok:false,error:'CODE_EXISTS'});}
   if(jrRows(sh,7).some(row=>String(row[1])===p.id&&!row[4]&&Number(row[2])+300000>now))return jetJSON({ok:false,error:'ISSUE_RATE_LIMIT'});
   const chunks=p.payload.match(/.{1,38000}/g),cols=7+chunks.length;
   if(sh.getMaxColumns()<cols)sh.insertColumnsAfter(sh.getMaxColumns(),cols-sh.getMaxColumns());
   // Prefix prevents Sheets from interpreting a ciphertext chunk as a number or formula.
   sh.appendRow([p.lookup,p.id,now,now+CT_TTL,'',0,chunks.length,...chunks.map(c=>'B:'+c)]);
   SpreadsheetApp.flush();return jetJSON({ok:true,version:3,expires:now+CT_TTL});
  }
  if(!hit)return jetJSON({ok:false,error:'CODE_EXPIRED_OR_UNKNOWN'});
  const row=sh.getRange(hit.getRow(),1,1,7).getValues()[0];
  if(p.op==='cancel'){
   if(!ctAuth(p)||String(row[1])!==p.id)return jetJSON({ok:false,error:'AUTH_FAILED'});
   if(row[4])return jetJSON({ok:false,error:'ALREADY_USED'});
   sh.deleteRow(hit.getRow());SpreadsheetApp.flush();return jetJSON({ok:true,version:3});
  }
  if(!ctHashOK(p.claim))return jetJSON({ok:false,error:'INVALID_CLAIM'});
  if(row[4]&&String(row[4])!==p.claim)return jetJSON({ok:false,error:'ALREADY_USED'});
  const n=Number(row[6]);if(!Number.isInteger(n)||n<1||n>Math.ceil(CT_LIMIT/38000))throw Error('Corrupt transfer');
  const payload=sh.getRange(hit.getRow(),8,1,n).getValues()[0].map(s=>String(s).slice(2)).join('');
  if(!row[4])sh.getRange(hit.getRow(),5,1,2).setValues([[p.claim,now]]);
  SpreadsheetApp.flush();return jetJSON({ok:true,version:3,payload});
 }catch(err){console.error(err);return jetJSON({ok:false,error:'TRANSFER_SERVER_ERROR'});}finally{if(lock&&lock.hasLock())lock.releaseLock();}
}
