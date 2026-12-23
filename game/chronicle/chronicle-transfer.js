/* Chronicle v3: encrypted one-time migration. Never reads or writes the town OCTO wallet. */
const CT_PENDING_KEY='chronicle_transfer_issue_v1',CT_CLAIM_KEY='chronicle_transfer_claim_v1';
const CT_KEYS=new Set(['test18_takoyaki_life_v44_shared_octo','test18_takoyaki_life_manual_save_v1','test18_takoyaki_life_roster_v1','test18_jet_profile_v1','test18_jet_personal_rank_v1','test18_jet_encyclopedia_v1','test18_chronicle_room_collection_v1','test18_chronicle_previous_career_v1','test18_monthly_best_v2','test18_sponsor_payouts_v1','test18_takoyaki_second_series_image_urls','test18_takoyaki_gacha_practice_count_v1','test18_takoyaki_life_v40_demo_only','test18_takoyaki_life_v39_demo_only','test18_takoyaki_life_v35_demo_only','test18_takoyaki_life_v31_demo_only','test18_takoyaki_life_v26_demo_only']);
function ctAllowed(k){return CT_KEYS.has(k)||/^test18_(?:scr_discovered:|jet_challenge_v1:|sponsor_legacy_|takoyaki_life_v44_shared_octo:)[A-Za-z0-9:_-]{1,180}$/.test(k);}
function ctHex(a){return Array.from(new Uint8Array(a),b=>b.toString(16).padStart(2,'0')).join('');}
function ctRandom(){return ctHex(crypto.getRandomValues(new Uint8Array(16)));}
function ctFormat(c){return c.toUpperCase().match(/.{1,4}/g).join('-');}
function ctParse(c){const v=String(c).replace(/[\s-]/g,'').toLowerCase();return /^[a-f0-9]{32}$/.test(v)?v:'';}
async function ctDigest(s){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));}
async function ctLookup(c){return ctHex(await ctDigest('chronicle-lookup-v1:'+c));}
async function ctKey(c){return crypto.subtle.importKey('raw',await ctDigest('chronicle-encryption-v1:'+c),{name:'AES-GCM'},false,['encrypt','decrypt']);}
function ctB64(bytes){let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s);}
function ctUnB64(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0));}
async function ctEncrypt(c,s){const iv=crypto.getRandomValues(new Uint8Array(12)),encrypted=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await ctKey(c),new TextEncoder().encode(s))),a=new Uint8Array(iv.length+encrypted.length);a.set(iv);a.set(encrypted,iv.length);return ctB64(a);}
async function ctDecrypt(c,s){const a=ctUnB64(s);if(a.length<29)throw Error('引き継ぎデータが破損しています。');return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:a.subarray(0,12)},await ctKey(c),a.subarray(12)));}
function ctRead(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function ctLocal(){const keys=Object.create(null);for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(ctAllowed(k)){const v=localStorage.getItem(k);if(v!==null)keys[k]=v;}}return keys;}
function ctSnapshot(){
 if(chronicleHasCareer(state))save();
 roomBookSeed();jetBookSync();collectJETRankRecords();
 const keys=ctLocal();return {app:'takomin-chronicle',version:1,created:new Date().toISOString(),keys};
}
function ctValidate(x){
 if(x?.app!=='takomin-chronicle'||x.version!==1||!x.keys||typeof x.keys!=='object'||Array.isArray(x.keys))throw Error('対応していない引き継ぎデータです。');
 for(const [k,v] of Object.entries(x.keys)){if(!ctAllowed(k)||typeof v!=='string')throw Error('対象外のデータが含まれています。');}
 const p=JSON.parse(x.keys['test18_jet_profile_v1']||'null');
 if(!p||!(/^[a-f0-9-]{32,64}$/i.test(p.id)&&/^[a-f0-9-]{64,128}$/i.test(p.token))||!jetRankName(p.name))throw Error('プレイヤー情報が不正です。');
 for(const k of ['test18_takoyaki_life_v44_shared_octo','test18_takoyaki_life_manual_save_v1']){
  if(!(k in x.keys))continue;const c=JSON.parse(x.keys[k]);if(!c||!c.stats||!c.cards||!Number.isInteger(c.day)||c.day<1||c.day>73||!['character','room','ready'].includes(c.setup)||(c.characterId&&!CHARACTERS.some(v=>v.id===c.characterId)))throw Error('育成データを確認できません。');
 }
 return p;
}
function ctApply(x){
 const p=ctValidate(x),old=ctLocal(),oldName=localStorage.getItem('ttc_user_name_v1'),incoming=x.keys;
 try{
  for(const k of Object.keys(old))if(!(k in incoming))localStorage.removeItem(k);
  for(const [k,v] of Object.entries(incoming))localStorage.setItem(k,v);
  localStorage.setItem('ttc_user_name_v1',p.name);
 }catch(e){
  for(const k of Object.keys(incoming))if(!(k in old))try{localStorage.removeItem(k)}catch(_){}
  for(const [k,v] of Object.entries(old))try{localStorage.setItem(k,v)}catch(_){}
  try{if(oldName===null)localStorage.removeItem('ttc_user_name_v1');else localStorage.setItem('ttc_user_name_v1',oldName)}catch(_){}
  throw Error('保存容量が不足している可能性があります。データを復元できませんでした。');
 }
}
async function ctAPI(body=null){
 const url=jetRankEndpoint();if(!url)throw Error('サーバーが未設定です。');
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000);
 try{
  const res=await fetch(body?url:url+'?v=3&op=transferStatus',body?{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({v:3,...body}),credentials:'omit',cache:'no-store',signal:controller.signal}:{credentials:'omit',cache:'no-store',signal:controller.signal});
  if(!res.ok)throw Error('通信に失敗しました。');
  const x=await res.json();if(!x.ok||x.version!==3){
   const errors={CODE_EXPIRED_OR_UNKNOWN:'コードが無効、または有効期限切れです。',ALREADY_USED:'このコードは使用済みです。',ISSUE_RATE_LIMIT:'コードの再発行は5分後に行えます。',AUTH_FAILED:'プレイヤー認証に失敗しました。',BUSY:'サーバーが混み合っています。もう一度お試しください。'};
   throw Error(errors[x.error]||(body?'引き継ぎ処理に失敗しました。':'引き継ぎサーバーの更新が必要です。'));
  }return x;
 }finally{clearTimeout(timer);}
}
function chronicleTransferScreen(){
 if(!window.__chronicleTitleActive)return;
 open('データ引き継ぎ','<div class="notice">別の機種・ブラウザへ育成データ・図鑑・選手記録・ランキングIDを移すための機能です。OCTOや街のデータは含みません。すべてのデータをまとめて移す場合はゲームの街の共通バックアップを利用してください。</div><p id="ctStatus" role="status">接続を確認しています…</p><div id="ctActions" hidden><button type="button" class="option" id="ctIssue">この端末の引き継ぎコードを発行</button><div id="ctIssued" hidden><p>このコードは他人に教えないでください。有効期限：24時間・1回限り。</p><input id="ctCodeOut" readonly aria-label="引き継ぎコード" style="width:100%;font-size:14px"><button type="button" class="option" id="ctCopy">コードをコピー</button><button type="button" class="option" id="ctCancel">発行済みコードを取り消す</button></div><hr><label for="ctCodeIn">新しい端末でコードを入力</label><input id="ctCodeIn" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="47" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XXXX" style="width:100%;font-size:14px;padding:8px"><button type="button" class="option" id="ctClaim">引き継ぎを実行する</button><p class="sub">端末間の自動同期ではありません。引き継ぎ後は旧端末で同じ育成を進めないでください。一括バックアップを復元した場合は、この引き継ぎコードを使う必要はありません。</p></div>');
 const status=$('ctStatus'),actions=$('ctActions'),issue=$('ctIssue'),claim=$('ctClaim'),cancel=$('ctCancel'),out=$('ctCodeOut');
 const say=s=>{if(status.isConnected)status.textContent=s;};
 const busy=v=>{issue.disabled=v;claim.disabled=v;cancel.disabled=v;};
 function displayPending(){const p=ctRead(CT_PENDING_KEY);const valid=p&&ctParse(p.code)&&p.expires>Date.now();$('ctIssued').hidden=!valid;if(valid)out.value=ctFormat(p.code);return valid?p:null;}
 issue.onclick=async()=>{
  if(displayPending()){say('発行済みのコードを使用してください。');return;}
  if(!jetProfile()){showJETProfile(true,chronicleTransferScreen);return;}
  busy(true);try{
   const p=jetProfile(),code=ctRandom(),payload=await ctEncrypt(code,JSON.stringify(ctSnapshot()));
   if(payload.length>1800000)throw Error('保存データが大きすぎます。現在のコード引き継ぎ上限を超えています。');
   const x=await ctAPI({op:'issue',lookup:await ctLookup(code),payload,id:p.id,token:p.token,name:p.name});
   localStorage.setItem(CT_PENDING_KEY,JSON.stringify({code,expires:x.expires}));displayPending();say('発行しました。新しい端末で入力してください。');
  }catch(e){say(e.message||'発行に失敗しました。')}finally{busy(false);}
 };
 $('ctCopy').onclick=async()=>{try{await navigator.clipboard.writeText(out.value);say('コピーしました。')}catch(e){out.focus();out.select();say('選択されたコードをコピーしてください。')}};
 cancel.onclick=async()=>{const old=displayPending(),p=jetProfile();if(!old||!p||!await GameDialog405.ask('引き継ぎコード','このコードを取り消しますか？','取り消す',true)||!cancel.isConnected)return;busy(true);try{await ctAPI({op:'cancel',lookup:await ctLookup(old.code),id:p.id,token:p.token,name:p.name});localStorage.removeItem(CT_PENDING_KEY);displayPending();say('取り消しました。')}catch(e){say(e.message)}finally{busy(false)}};
 claim.onclick=async()=>{
  const code=ctParse($('ctCodeIn').value);if(!code){say('32文字の引き継ぎコードを入力してください。');return;}
  if(!await GameDialog405.ask('データの引き継ぎ','引き継ぐとこの端末のタコ民クロニクルの育成・図鑑・ランキング情報が上書きされます。街のOCTO残高は変わりません。よろしいですか？','引き継ぐ',true)||!claim.isConnected)return;
  busy(true);try{
   const lookup=await ctLookup(code),old=ctRead(CT_CLAIM_KEY),claimToken=old?.lookup===lookup?old.claim:ctHex(await ctDigest(ctRandom()+ctRandom()));
   localStorage.setItem(CT_CLAIM_KEY,JSON.stringify({lookup,claim:claimToken}));
   const r=await ctAPI({op:'claim',lookup,claim:claimToken}),data=JSON.parse(await ctDecrypt(code,r.payload));
   ctApply(data);localStorage.removeItem(CT_PENDING_KEY);localStorage.removeItem(CT_CLAIM_KEY);
   await GameDialog405.notice('引き継ぎが完了しました。タイトルに戻ります。旧端末では同じ育成を続けないでください。');location.reload();
  }catch(e){say(e.message||'引き継ぎに失敗しました。')}finally{busy(false);}
 };
 if(!globalThis.crypto?.subtle){say('HTTPSに対応したブラウザで開いてください。');return;}
 ctAPI().then(()=>{if(!status.isConnected)return;actions.hidden=false;displayPending();say('引き継ぎサービスに接続しました。');}).catch(e=>say('現在は利用できません。管理者によるサーバー更新が必要です。'));
}