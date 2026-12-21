(() => {
  "use strict";

  const KEY = {
    resident: "trc_v1_resident",
    lastLogin: "trc_v1_last_login",
  };

  const EXIST = {
    farmBook: "tf_v1_book",
    farmInv: "tf_v1_inv",
    rotenOcto: "roten_v1_octo",
    tower: "tower_v1_state",
    fish: "fish_v1_state",
    myshopMonthlySales: "ttc_myshop_monthly_sales_v1",

    monthly: "ttc_monthly_stats_v1",
    history: "ttc_monthly_history_v1",
    godfarm: "ttc_godfarm_v1",
    godbonus: "ttc_god_bonus_v1",

    matchingBoard: "ttc_matching_board_v7",
    matchingMeta: "ttc_matching_meta_v6",
    matchingHeat: "matching_heat_v1",
    affection: "roten_v1_guest_affection",
    loginStreak: "loginbonus_v1_streak_state",

    kasumiGacha: "kasumipi_gacha_v2",
    kasumiBook: "kasumipi_gacha_book_v2"
  };

  const getRaw = (k) => {
    const v = localStorage.getItem(k);
    return (v === null || v === undefined) ? null : String(v);
  };

  const safeJSONParse = (raw, fallback) => {
    try { return JSON.parse(raw); } catch (_) { return fallback; }
  };

  const safeStringify = (obj) => {
    try { return JSON.stringify(obj); } catch (_) { return "null"; }
  };

  function listKeysByRegex(re) {
    const out = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (re.test(k)) out.push(k);
    }
    return out;
  }

  function getUA() {
    return navigator.userAgent || "";
  }

  function isInstagramInAppBrowser() {
    return /Instagram/i.test(getUA());
  }

  function isYahooInAppBrowser() {
    const ua = getUA();
    return /YJApp/i.test(ua) || /Yahoo/i.test(ua);
  }

  function isFirefoxLike() {
    const ua = getUA();
    return /Firefox/i.test(ua) || /FxiOS/i.test(ua);
  }

  function isLikelyRestrictedBrowser() {
    return isInstagramInAppBrowser() || isYahooInAppBrowser() || isFirefoxLike();
  }

  function slimBookRawKeepImg() {
    const raw = getRaw(EXIST.farmBook);
    if (!raw) return null;

    const book = safeJSONParse(raw, null);
    if (!book || typeof book !== "object") return raw;

    const got = (book.got && typeof book.got === "object") ? book.got : {};
    const outGot = {};

    for (const id of Object.keys(got)) {
      const node = got[id] || {};
      const c = Number(node.count || 0);
      if (c > 0) {
        const out = { id, count: c };
        if (typeof node.img === "string" && node.img.trim()) out.img = node.img.trim();
        if (typeof node.name === "string" && node.name.trim()) out.name = node.name.trim();
        if (typeof node.rarity === "string" && node.rarity.trim()) out.rarity = node.rarity.trim();
        if (node.at != null && String(node.at).trim()) out.at = node.at;
        if (node.lastAt != null && String(node.lastAt).trim()) out.lastAt = node.lastAt;
        outGot[id] = out;
      }
    }

    const slim = { ver: book.ver ?? 1, got: outGot, ...(book.chronicleCardsV1 ? { chronicleCardsV1: book.chronicleCardsV1 } : {}) };
    return safeStringify(slim);
  }

  function normalizeMonthlyHistoryRaw(raw){
    try{
      const parsed = JSON.parse(String(raw));

      if (Array.isArray(parsed)) {
        return JSON.stringify(parsed.slice(0, 24));
      }

      if (parsed && typeof parsed === "object") {
        if (Array.isArray(parsed.history)) {
          return JSON.stringify(parsed.history.slice(0, 24));
        }

        const arr = Object.keys(parsed).map(monthKey => {
          const v = parsed[monthKey];
          if (!v || typeof v !== "object") return null;

          return {
            monthKey,
            title: v.title || v.rank || v.name || "",
            harvest: Number(v.harvest || 0),
            sales: Number(v.sales || 0),
            fishing: Number(v.fishing || 0),
            tower: Number(v.tower || 0),
            grantedSeeds: Array.isArray(v.grantedSeeds) ? v.grantedSeeds : []
          };
        }).filter(Boolean);

        return JSON.stringify(arr.slice(0, 24));
      }
    }catch(_){}

    return "[]";
  }

  function findFarmProgressKeys() {
    const out = [];

    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (!/^tf_v1_/i.test(k)) continue;
      if (/debug/i.test(k)) continue;
      if (k === EXIST.farmBook || k === EXIST.farmInv) continue;
      out.push(k);
    }

    const prefer = [
      "tf_v1_state",
      "tf_v1_level",
      "tf_v1_xp",
      "tf_v1_farm",
      "tf_v1_progress"
    ];

    const ordered = [];
    for (const p of prefer) {
      if (localStorage.getItem(p) != null && !ordered.includes(p)) ordered.push(p);
    }
    for (const k of out) {
      if (!ordered.includes(k)) ordered.push(k);
    }

    return ordered;
  }

  function findRotenProgressKeys() {
    const out = [];

    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (!/^roten_v1_/i.test(k)) continue;
      if (/debug/i.test(k)) continue;
      out.push(k);
    }

    const prefer = [
      "roten_v1_level",
      "roten_v1_rep",
      "roten_v1_myshop",
      "roten_v1_inventory",
      "roten_v1_market",
      "roten_v1_state",
      "roten_v1_shelves",
      "roten_v1_octo",
      "roten_v1_guest_affection"
    ];

    const ordered = [];
    for (const p of prefer) {
      if (localStorage.getItem(p) != null && !ordered.includes(p)) ordered.push(p);
    }
    for (const k of out) {
      if (!ordered.includes(k)) ordered.push(k);
    }

    return ordered;
  }

  function findMatchingKeys() {
    const out = [];

    const exact = [
      EXIST.matchingBoard,
      EXIST.matchingMeta,
      EXIST.matchingHeat
    ];

    for (const k of exact) {
      const v = getRaw(k);
      if (v != null && !out.includes(k)) out.push(k);
    }

    for (const k of listKeysByRegex(/^ttc_matching_/i)) {
      if (!out.includes(k)) out.push(k);
    }

    for (const k of listKeysByRegex(/^matching_heat_/i)) {
      if (!out.includes(k)) out.push(k);
    }

    return out;
  }

  function findKasumiGachaKeys() {
    const out = [];

    const exact = [
      EXIST.kasumiGacha,
      EXIST.kasumiBook,
      EXIST.matchingHeat
    ];

    for (const k of exact) {
      const v = getRaw(k);
      if (v != null && !out.includes(k)) out.push(k);
    }

    for (const k of listKeysByRegex(/^kasumipi_gacha_/i)) {
      if (!out.includes(k)) out.push(k);
    }

    return out;
  }

  
  // Common backup v10: preserve the same Chronicle keys as the code transfer.
  const TRC_CHRONICLE_KEYS = new Set(['test18_takoyaki_life_v44_shared_octo','test18_takoyaki_life_manual_save_v1','test18_takoyaki_life_roster_v1','test18_jet_profile_v1','test18_jet_personal_rank_v1','test18_jet_encyclopedia_v1','test18_chronicle_room_collection_v1','test18_chronicle_previous_career_v1','test18_monthly_best_v2','test18_sponsor_payouts_v1','test18_takoyaki_second_series_image_urls','test18_takoyaki_gacha_practice_count_v1','test18_takoyaki_life_v40_demo_only','test18_takoyaki_life_v39_demo_only','test18_takoyaki_life_v35_demo_only','test18_takoyaki_life_v31_demo_only','test18_takoyaki_life_v26_demo_only']);
  const EXTRA_KEYS = new Set(['ttc_user_name_v1','test18_auto_name_v444','test18_rename444','takomin_chronicle_bgm_enabled_v1','takoSound437','takoloto_vibration_436','takomin-workshop-404']);
  const DEVICE='takomin_creator_device_v1', BRIDGE='takomin_common_octo_bridge_v1', SESSION='takomin_creator_session_v1', BAL='roten_v1_octo';
  function legacyChronicleKey(k){return TRC_CHRONICLE_KEYS.has(k)||/^test18_(?:scr_discovered:|jet_challenge_v1:|sponsor_legacy_|takoyaki_life_v44_shared_octo:)[A-Za-z0-9:_-]{1,180}$/.test(k);}
  function trcChronicleKey(k){return legacyChronicleKey(k)||EXTRA_KEYS.has(k)||/^takoLoto432:[A-Za-z0-9:_-]{1,180}$/.test(k)||/^chronicle-407-sales-[A-Za-z0-9:_-]{1,180}$/.test(k);}
  function knownKey(k){return trcChronicleKey(k)||k===DEVICE||k===BRIDGE||Object.values(KEY).includes(k)||Object.values(EXIST).includes(k)||/^(?:tf_v1_|roten_v1_|ttc_matching_|matching_heat_|kasumipi_gacha_)[A-Za-z0-9:_-]+$/i.test(k)||/tower|fish|takofish|tako_fish|tfish/i.test(k);}
  function trcOwn(o,k){return Object.prototype.hasOwnProperty.call(o,k);}
  function trcObject(o){return !!o&&typeof o==='object'&&!Array.isArray(o);}
  function trcCollectChronicle(keys){
    let found=false;
    for(let i=0;i<localStorage.length;i++){
      const k=localStorage.key(i);
      if(k&&trcChronicleKey(k)){const v=localStorage.getItem(k);if(v!==null){keys[k]=v;found=true;}}
    }
    const name=localStorage.getItem('ttc_user_name_v1');
    if(name!==null)keys.ttc_user_name_v1=name;
    const raw=localStorage.getItem('tf_v1_book');
    // Preserve every card field and the registration ledger, not just the slim view.
    if(raw!==null)keys.tf_v1_book=raw;
    if(found){
      if(raw===null)keys.tf_v1_book=JSON.stringify({ver:1,got:{}});
      keys.roten_v1_octo=localStorage.getItem('roten_v1_octo')??'0';
    }
    return found;
  }
  function trcBookLedger(b){
    const l=b?.chronicleCardsV1;
    return trcObject(l)&&trcObject(l.receipts)&&trcObject(l.legacy)?l:null;
  }
  function trcMergeBookLedger(source){
    // Legacy town-only restores retain the current career's receipt history.
    if(!trcOwn(source,'tf_v1_book'))return source;
    let current;
    try{current=JSON.parse(localStorage.getItem('tf_v1_book')||'null');}catch(_){return source;}
    const old=trcBookLedger(current);if(!old)return source;
    const incoming=source.tf_v1_book==null?{ver:1,got:{}}:JSON.parse(String(source.tf_v1_book));
    if(!trcObject(incoming))throw Error('図鑑データの形式が不正です。');
    const prior=trcBookLedger(incoming)||{receipts:{},legacy:{}};
    const legacy=Object.assign(Object.create(null),prior.legacy);
    for(const [career,counts] of Object.entries(old.legacy)){
      if(!trcObject(counts))continue;
      const merged=Object.assign(Object.create(null),trcObject(legacy[career])?legacy[career]:{});
      for(const [id,n] of Object.entries(counts))merged[id]=Math.max(Number(merged[id])||0,Number(n)||0);
      legacy[career]=merged;
    }
    incoming.chronicleCardsV1={receipts:{...prior.receipts,...old.receipts},legacy};
    return {...source,tf_v1_book:JSON.stringify(incoming)};
  }
  function trcRestoreAtomic(data,source,write){
    let snapshot,affected=[];
    try{
      if(!trcObject(source))throw Error('バックアップ形式が不正です。');
      const combined=data.chronicleBackupVersion===1;
      if(combined){
        if(!Object.keys(source).some(trcChronicleKey)||typeof source.tf_v1_book!=='string'||typeof source.roten_v1_octo!=='string')throw Error('一括バックアップに必要なデータがありません。');
        const b=JSON.parse(source.tf_v1_book);
        if(!trcObject(b)||(!trcObject(b.got)&&!Array.isArray(b.got))||(b.chronicleCardsV1!=null&&!trcBookLedger(b)))throw Error('共通図鑑のデータが不正です。');
        if(!/^[0-9]+$/.test(source.roten_v1_octo)||!Number.isSafeInteger(Number(source.roten_v1_octo)))throw Error('OCTOのデータが不正です。');
        for(const k of Object.keys(source))if(trcChronicleKey(k)&&typeof source[k]!=='string')throw Error('クロニクルのデータが不正です。');
      }else if(data.ver!==11)source=trcMergeBookLedger(source);
      const remove=[];
      if(combined||data.ver===11)for(let i=0;i<localStorage.length;i++){
        const k=localStorage.key(i);if(k&&(data.ver===11?knownKey(k):legacyChronicleKey(k))&&!trcOwn(source,k)&&!(k===EXIST.loginStreak&&data.backupRevision!==2))remove.push(k);
      }
      affected=[...new Set([...Object.keys(source),...remove])];
      snapshot=affected.map(k=>[k,localStorage.getItem(k)]);
      for(const k of remove)localStorage.removeItem(k);
      write(source);
      return true;
    }catch(e){
      let rollbackOk=true;
      if(snapshot){
        for(const k of affected)try{localStorage.removeItem(k);}catch(_){rollbackOk=false;}
        for(const [k,v] of snapshot)if(v!==null)try{localStorage.setItem(k,v);}catch(_){rollbackOk=false;}
      }
      console.warn('TRC restore failed',e);
      alert(rollbackOk?'復元できませんでした。現在のデータは維持されています。保存容量やファイル形式を確認してください。':'復元中に保存エラーが発生しました。元のバックアップを保管し、ブラウザの保存設定を確認してください。');
      return false;
    }
  }

  function buildSlimBackupPayload() {
    const keys = Object.create(null);

    keys[KEY.resident] = getRaw(KEY.resident);
    keys[KEY.lastLogin] = getRaw(KEY.lastLogin);

    keys[EXIST.rotenOcto] = getRaw(EXIST.rotenOcto);
    keys[EXIST.farmInv] = getRaw(EXIST.farmInv);
    keys[EXIST.farmBook] = slimBookRawKeepImg();

    for (const k of findFarmProgressKeys()) {
      const v = getRaw(k);
      if (v != null) keys[k] = v;
    }

    for (const k of findRotenProgressKeys()) {
      const v = getRaw(k);
      if (v != null) keys[k] = v;
    }

    if (getRaw(EXIST.tower) != null) keys[EXIST.tower] = getRaw(EXIST.tower);
    for (const k of listKeysByRegex(/tower/i)) {
      const v = getRaw(k);
      if (v != null) keys[k] = v;
    }

    if (getRaw(EXIST.fish) != null) keys[EXIST.fish] = getRaw(EXIST.fish);
    for (const k of listKeysByRegex(/fish|takofish|tako_fish|tfish/i)) {
      const v = getRaw(k);
      if (v != null) keys[k] = v;
    }

    if (getRaw(EXIST.monthly) != null) keys[EXIST.monthly] = getRaw(EXIST.monthly);

    if (getRaw(EXIST.myshopMonthlySales) != null) {
      keys[EXIST.myshopMonthlySales] = getRaw(EXIST.myshopMonthlySales);
    }

    if (getRaw(EXIST.history) != null) {
      keys[EXIST.history] = getRaw(EXIST.history);
    }

    if (getRaw(EXIST.godfarm) != null) keys[EXIST.godfarm] = getRaw(EXIST.godfarm);
    if (getRaw(EXIST.godbonus) != null) keys[EXIST.godbonus] = getRaw(EXIST.godbonus);

    for (const k of findMatchingKeys()) {
      const v = getRaw(k);
      if (v != null) keys[k] = v;
    }

    if (getRaw(EXIST.affection) != null) keys[EXIST.affection] = getRaw(EXIST.affection);

    for (const k of findKasumiGachaKeys()) {
      const v = getRaw(k);
      if (v != null) keys[k] = v;
    }

    const includesChronicle = trcCollectChronicle(keys);
    // Existing town save keys and logs must not be silently dropped by old count caps.
    for(let i=0;i<localStorage.length;i++){
      const k=localStorage.key(i);
      if(k&&knownKey(k)&&k!==DEVICE&&k!==BRIDGE)keys[k]=getRaw(k);
    }
    for (const k of Object.keys(keys)) {
      if (keys[k] === null || keys[k] === undefined) delete keys[k];
    }

    return {
      app: "takoyaki-trc",
      ver: 11,
      backupRevision: 2,
      ...(includesChronicle ? { chronicleBackupVersion: 1 } : {}),
      kind: "town-and-chronicle-complete-v11",
      exportedAt: new Date().toISOString(),
      note: "街・クロニクル共通。みくじ、連続ログイン、マッチングカード・熱量、オンライン本人情報・自作カードの端末保存分も含みます。他人に渡さないでください。",
      keys
    };
  }

  // The server-owned cards, room and avatar are recovered by the same durable identity.
  // Never export a pending/unsynced wallet journal as a new migration snapshot.
  const validToken=t=>typeof t==='string'&&/^[a-f0-9]{64}$/.test(t);
  const validBalance=n=>Number.isSafeInteger(n)&&n>=0&&n<=999999999999;
  function identity(){return getRaw(DEVICE)||sessionStorage.getItem(SESSION)||'';}
  function cleanBridge(t,raw,balance){
    const x=safeJSONParse(raw,null);
    return validToken(t)&&trcObject(x)&&x.identity===t&&validBalance(x.anchor)&&x.anchor===balance&&!x.apply&&!x.buy&&!x.pending;
  }
  function walletLock(fn){return navigator.locks?.request?navigator.locks.request('takomin-common-octo',fn):fn();}
  const archiveSpecs=[{name:'takomin_custom_collection_v1',store:'cards',inline:true},{name:'takomin_creator_serial_v1',store:'days',inline:false}];
  function archiveDB(spec){
    return new Promise((resolve,reject)=>{
      const r=indexedDB.open(spec.name,1);
      r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(spec.store))r.result.createObjectStore(spec.store,spec.inline?{keyPath:'id'}:undefined);};
      r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('カード保存領域が使用中です。他のゲーム画面を閉じてください。'));
      r.onsuccess=()=>resolve(r.result);
    });
  }
  async function readStore(spec){
    const db=await archiveDB(spec);
    try{return await new Promise((resolve,reject)=>{
      const tx=db.transaction(spec.store,'readonly'),st=tx.objectStore(spec.store),vals=st.getAll(),keys=st.getAllKeys();
      tx.oncomplete=()=>resolve(spec.inline?vals.result:keys.result.map((k,i)=>[k,vals.result[i]]));
      tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('読込中止'));
    });}finally{db.close();}
  }
  async function writeStore(spec,values){
    const db=await archiveDB(spec);
    try{await new Promise((resolve,reject)=>{
      const tx=db.transaction(spec.store,'readwrite'),st=tx.objectStore(spec.store);
      tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('保存中止'));
      try{st.clear();for(const value of values){if(spec.inline)st.put(value);else st.put(value[1],value[0]);}}catch(e){tx.abort();reject(e);}
    });}finally{db.close();}
  }
  async function readArchive(){const [cards,days]=await Promise.all(archiveSpecs.map(readStore));return {cards,days};}
  function validateArchive(a){
    if(!trcObject(a)||!Array.isArray(a.cards)||!Array.isArray(a.days))throw Error('自作カードの保存形式が不正です。');
    const ids=new Set(),days=new Set();
    for(const c of a.cards){
      if(!trcObject(c)||typeof c.id!=='string'||!/^[a-f0-9]{64}$/.test(c.id)||ids.has(c.id)||typeof c.image!=='string'||!c.image.startsWith('data:image/jpeg;base64,')||c.image.length>3000000)throw Error('自作カードのデータが不正です。');
      ids.add(c.id);
    }
    for(const d of a.days){
      if(!Array.isArray(d)||d.length!==2||typeof d[0]!=='string'||!/^\d{8}$/.test(d[0])||days.has(d[0])||!Number.isSafeInteger(d[1])||d[1]<0)throw Error('カード番号のデータが不正です。');
      days.add(d[0]);
    }
  }
  async function replaceArchive(data){
    await writeStore(archiveSpecs[0],data.cards);
    await writeStore(archiveSpecs[1],data.days);
  }
  async function buildCompleteBackup(){
    const archive=await readArchive();validateArchive(archive);
    const t=identity();
    if(t&&!validToken(t))throw Error('オンライン本人情報を確認できません。');
    if(t&&!cleanBridge(t,getRaw(BRIDGE),Number(getRaw(BAL)||0))){
      if(!window.CommonOcto?.sync)throw Error('OCTO同期が利用できません。ページを再読み込みしてください。');
      await window.CommonOcto.sync(t);
    }
    return walletLock(()=>{
      if(identity()!==t)throw Error('本人情報が変わりました。再試行してください。');
      const p=buildSlimBackupPayload();
      p.creatorArchiveVersion=1;p.creatorArchive=archive;
      p.keys[BAL]=getRaw(BAL)??'0';
      if(!/^[0-9]+$/.test(p.keys[BAL])||!validBalance(Number(p.keys[BAL])))throw Error('OCTO残高の形式が不正です。');
      // Keep the authenticated wallet and the exact anchor together. Restoring a
      // clean snapshot sends zero delta and reconciles with the live server balance.
      if(t){
        const raw=getRaw(BRIDGE);
        if(!cleanBridge(t,raw,Number(p.keys[BAL])))throw Error('OCTOの同期を完了してから再試行してください。');
        p.keys[DEVICE]=t;p.keys[BRIDGE]=raw;
      }else if(getRaw(BRIDGE)!==null)throw Error('OCTO同期情報と本人情報が一致しません。');
      return p;
    });
  }
  function validateComplete(data,source){
    if(data.app!=='takoyaki-trc'||data.creatorArchiveVersion!==1)throw Error('共通バックアップの形式が不正です。');
    validateArchive(data.creatorArchive);
    for(const [k,v] of Object.entries(source))if(!knownKey(k)||typeof v!=='string')throw Error('保存対象外または不正なデータがあります。');
    if(typeof source[BAL]!=='string'||!/^[0-9]+$/.test(source[BAL])||!validBalance(Number(source[BAL])))throw Error('OCTO残高が不正です。');
    if(trcOwn(source,DEVICE)||trcOwn(source,BRIDGE)){
      if(!cleanBridge(source[DEVICE],source[BRIDGE],Number(source[BAL])))throw Error('オンライン本人情報とOCTO同期情報が一致しません。');
    }
  }
  let restoring=false;
  function createOverlayModal(id, innerHtml) {
    let modal = document.getElementById(id);
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = id;
    modal.style.cssText = `
      position:fixed;
      inset:0;
      z-index:999999;
      background:rgba(0,0,0,.82);
      display:none;
      align-items:center;
      justify-content:center;
      padding:16px;
      box-sizing:border-box;
    `;
    modal.innerHTML = innerHtml;
    document.body.appendChild(modal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.style.display = "none";
    });

    return modal;
  }

  function ensureBackupTextModal() {
    return createOverlayModal("trcBackupTextModal", `
      <div style="
        width:min(720px, 96vw);
        max-height:90vh;
        overflow:auto;
        background:#111827;
        color:#fff;
        border:2px solid rgba(255,255,255,.18);
        border-radius:16px;
        box-shadow:0 20px 60px rgba(0,0,0,.5);
        padding:16px;
        box-sizing:border-box;
      ">
        <div style="font-size:18px;font-weight:900;margin-bottom:10px;">
          バックアップJSON
        </div>

        <div id="trcBackupTextDesc" style="font-size:13px;line-height:1.7;color:rgba(255,255,255,.85);margin-bottom:12px;">
          下の内容をコピーして、メモ帳などに保存してください。
        </div>

        <div id="trcBackupFilenameBox" style="
          margin-bottom:10px;
          padding:10px 12px;
          border-radius:10px;
          background:rgba(255,255,255,.06);
          border:1px solid rgba(255,255,255,.12);
          color:#ffd166;
          font-weight:900;
          font-size:12px;
          line-height:1.5;
          word-break:break-all;
        "></div>

        <textarea id="trcBackupTextArea" readonly style="
          width:100%;
          min-height:280px;
          resize:vertical;
          border-radius:12px;
          border:1px solid rgba(255,255,255,.2);
          background:#0b1220;
          color:#dff3ff;
          padding:12px;
          box-sizing:border-box;
          font-size:12px;
          line-height:1.5;
        "></textarea>

        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;">
          <button id="trcBackupCopyBtn" type="button" style="
            border:0;
            border-radius:12px;
            padding:12px 14px;
            font-weight:900;
            cursor:pointer;
            background:#60a5fa;
            color:#08111f;
          ">コピー</button>

          <button id="trcBackupSaveFileBtn" type="button" style="
            border:0;
            border-radius:12px;
            padding:12px 14px;
            font-weight:900;
            cursor:pointer;
            background:#a7f3d0;
            color:#06261b;
          ">ファイル保存を再試行</button>

          <button id="trcBackupTextCloseBtn" type="button" style="
            border:1px solid rgba(255,255,255,.22);
            border-radius:12px;
            padding:12px 14px;
            font-weight:900;
            cursor:pointer;
            background:rgba(255,255,255,.08);
            color:#fff;
          ">閉じる</button>
        </div>
      </div>
    `);
  }

  function openBackupTextModal(jsonText, filename, message) {
    const modal = ensureBackupTextModal();
    modal.style.display = "flex";

    const ta = modal.querySelector("#trcBackupTextArea");
    const desc = modal.querySelector("#trcBackupTextDesc");
    const filenameBox = modal.querySelector("#trcBackupFilenameBox");
    const btnCopy = modal.querySelector("#trcBackupCopyBtn");
    const btnRetry = modal.querySelector("#trcBackupSaveFileBtn");
    const btnClose = modal.querySelector("#trcBackupTextCloseBtn");

    ta.value = jsonText;
    desc.innerHTML = message || "下の内容をコピーして、メモ帳などに保存してください。";
    filenameBox.textContent = `保存名の例：${filename}`;

    btnClose.onclick = () => {
      modal.style.display = "none";
    };

    btnCopy.onclick = async () => {
      ta.focus();
      ta.select();

      let copied = false;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(ta.value);
          copied = true;
        }
      } catch (_) {}

      if (!copied) {
        try {
          document.execCommand("copy");
          copied = true;
        } catch (_) {}
      }

      alert(copied ? "バックアップJSONをコピーしました。" : "コピーに失敗しました。長押しや手動コピーをしてください。");
    };

    btnRetry.onclick = async () => {
      const result = await tryFileDownload(jsonText, filename);
      if (result.ok) {
        modal.style.display = "none";
        alert("ファイル保存を開始しました。");
      } else {
        alert("このブラウザではファイル保存に失敗しました。コピー保存をおすすめします。");
      }
    };
  }

  function ensureBackupChoiceModal() {
    return createOverlayModal("trcBackupChoiceModal", `
      <div style="
        width:min(640px,96vw);
        background:#111827;
        color:#fff;
        border:2px solid rgba(255,255,255,.18);
        border-radius:16px;
        box-shadow:0 20px 60px rgba(0,0,0,.5);
        padding:16px;
        box-sizing:border-box;
      ">
        <div style="font-size:18px;font-weight:900;margin-bottom:10px;">
          バックアップ方法を選んでください
        </div>

        <div style="font-size:13px;line-height:1.7;color:rgba(255,255,255,.88);margin-bottom:14px;">
          ゲームの街とタコ民クロニクルのデータをまとめて保存します。<br>本人確認情報を含むため、ファイルやテキストを他人に渡さないでください。
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          <button id="trcChoiceBackupFile" type="button" style="
            border:0;
            border-radius:12px;
            padding:14px 16px;
            font-weight:900;
            cursor:pointer;
            background:#a7f3d0;
            color:#06261b;
            text-align:left;
          ">ファイル保存</button>

          <button id="trcChoiceBackupText" type="button" style="
            border:0;
            border-radius:12px;
            padding:14px 16px;
            font-weight:900;
            cursor:pointer;
            background:#60a5fa;
            color:#08111f;
            text-align:left;
          ">テキストで保存</button>

          <button id="trcChoiceBackupShare" type="button" style="
            border:0;
            border-radius:12px;
            padding:14px 16px;
            font-weight:900;
            cursor:pointer;
            background:#fcd34d;
            color:#3a2a00;
            text-align:left;
          ">共有</button>

          <button id="trcChoiceBackupClose" type="button" style="
            border:1px solid rgba(255,255,255,.22);
            border-radius:12px;
            padding:12px 14px;
            font-weight:900;
            cursor:pointer;
            background:rgba(255,255,255,.08);
            color:#fff;
          ">閉じる</button>
        </div>
      </div>
    `);
  }

  function ensureRestoreChoiceModal() {
    return createOverlayModal("trcRestoreChoiceModal", `
      <div style="
        width:min(640px,96vw);
        background:#111827;
        color:#fff;
        border:2px solid rgba(255,255,255,.18);
        border-radius:16px;
        box-shadow:0 20px 60px rgba(0,0,0,.5);
        padding:16px;
        box-sizing:border-box;
      ">
        <div style="font-size:18px;font-weight:900;margin-bottom:10px;">
          復元方法を選んでください
        </div>

        <div style="font-size:13px;line-height:1.7;color:rgba(255,255,255,.88);margin-bottom:14px;">
          新しい端末で、旧端末のバックアップファイルを開くか、保存したテキストを貼り付けてください。<br>復元後は旧端末でプレイしないでください。
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          <button id="trcChoicePaste" type="button" style="
            border:0;
            border-radius:12px;
            padding:14px 16px;
            font-weight:900;
            cursor:pointer;
            background:#60a5fa;
            color:#08111f;
            text-align:left;
          ">貼り付け復元</button>

          <button id="trcChoiceFile" type="button" style="
            border:0;
            border-radius:12px;
            padding:14px 16px;
            font-weight:900;
            cursor:pointer;
            background:#a7f3d0;
            color:#06261b;
            text-align:left;
          ">ファイルを開く</button>

          <button id="trcChoiceClose" type="button" style="
            border:1px solid rgba(255,255,255,.22);
            border-radius:12px;
            padding:12px 14px;
            font-weight:900;
            cursor:pointer;
            background:rgba(255,255,255,.08);
            color:#fff;
          ">閉じる</button>
        </div>
      </div>
    `);
  }

  function ensurePasteRestoreModal() {
    return createOverlayModal("trcPasteRestoreModal", `
      <div style="
        width:min(720px,96vw);
        max-height:90vh;
        overflow:auto;
        background:#111827;
        color:#fff;
        border:2px solid rgba(255,255,255,.18);
        border-radius:16px;
        box-shadow:0 20px 60px rgba(0,0,0,.5);
        padding:16px;
        box-sizing:border-box;
      ">
        <div style="font-size:18px;font-weight:900;margin-bottom:10px;">
          貼り付け復元
        </div>

        <div style="font-size:13px;line-height:1.7;color:rgba(255,255,255,.88);margin-bottom:12px;">
          メモなどに保存したバックアップJSONを、そのまま下に貼り付けてください。<br>
          復元すると現在のデータは上書きされます。
        </div>

        <textarea id="trcPasteRestoreText" style="
          width:100%;
          min-height:280px;
          resize:vertical;
          border-radius:12px;
          border:1px solid rgba(255,255,255,.2);
          background:#0b1220;
          color:#dff3ff;
          padding:12px;
          box-sizing:border-box;
          font-size:12px;
          line-height:1.5;
        " placeholder='ここに {"app":"takoyaki-trc", ... } を貼り付け'></textarea>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
          <button id="trcPasteRestoreRun" type="button" style="
            border:0;
            border-radius:12px;
            padding:12px 14px;
            font-weight:900;
            cursor:pointer;
            background:#60a5fa;
            color:#08111f;
          ">この内容で復元</button>

          <button id="trcPasteRestoreClose" type="button" style="
            border:1px solid rgba(255,255,255,.22);
            border-radius:12px;
            padding:12px 14px;
            font-weight:900;
            cursor:pointer;
            background:rgba(255,255,255,.08);
            color:#fff;
          ">閉じる</button>
        </div>
      </div>
    `);
  }

  async function tryFileDownload(jsonText, filename) {
    try {
      const blob = new Blob([jsonText], { type: "application/json" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.rel = "noopener";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();

      setTimeout(() => {
        a.remove();
        URL.revokeObjectURL(url);
      }, 1200);

      return { ok: true, mode: "download" };
    } catch (e) {
      return { ok: false, mode: "download", error: e };
    }
  }

  async function tryShareFile(jsonText, filename) {
    try {
      if (!navigator.share || typeof File === "undefined") {
        return { ok: false, mode: "share" };
      }

      const file = new File([jsonText], filename, { type: "application/json" });

      if (navigator.canShare && !navigator.canShare({ files: [file] })) {
        return { ok: false, mode: "share" };
      }

      await navigator.share({
        title: "たこ焼きトレカ バックアップ",
        text: "バックアップファイルを保存してください。",
        files: [file]
      });

      return { ok: true, mode: "share" };
    } catch (e) {
      return { ok: false, mode: "share", error: e };
    }
  }

  async function backupAsFile(payload, filename) {
    const jsonText = JSON.stringify(payload, null, 2);
    const result = await tryFileDownload(jsonText, filename);

    if (result.ok) {
      if (isLikelyRestrictedBrowser()) {
        setTimeout(() => {
          alert("このブラウザでは、保存できていない場合があります。保存されていない時は『テキストで保存』を使ってください。");
        }, 180);
      }
      return true;
    }

    openBackupTextModal(
      jsonText,
      filename,
      "このブラウザではファイル保存に失敗しました。<br>下のJSONをコピーして、メモ帳などに保存してください。"
    );
    return false;
  }

  async function backupAsText(payload, filename) {
    const jsonText = JSON.stringify(payload, null, 2);
    openBackupTextModal(
      jsonText,
      filename,
      "下のJSONをコピーして、メモ帳などに保存してください。<br>Yahoo・Firefox・アプリ内ブラウザではこの方法がいちばん確実です。"
    );
    return true;
  }

  async function backupAsShare(payload, filename) {
    const jsonText = JSON.stringify(payload, null, 2);
    const result = await tryShareFile(jsonText, filename);

    if (result.ok) {
      alert("共有画面を開きました。ファイルアプリやドライブ等に保存してください。");
      return true;
    }

    openBackupTextModal(
      jsonText,
      filename,
      "共有に失敗しました。<br>下のJSONをコピーして、メモ帳などに保存してください。"
    );
    return false;
  }

  async function restoreFromParsedData(data) {
    if (!data || typeof data !== "object") {
      alert("この内容はバックアップ形式ではありません。");
      return false;
    }

    let source =
      (data.keys && typeof data.keys === "object") ? data.keys :
      (data.storage && typeof data.storage === "object") ? data.storage :
      null;

    if (!source) {
      alert("この内容はバックアップ形式ではありません。");
      return false;
    }

    if(restoring)return false;
    const complete=data.ver===11;
    try{
      if(!trcObject(source)||data.ver>11)throw Error('対応していないバックアップ形式です。');
      if(complete)validateComplete(data,source);
      // Old formats cannot establish online identity. Never feed their old
      // local OCTO snapshot into an already connected wallet as a new delta.
      else if(trcOwn(source,DEVICE)||trcOwn(source,BRIDGE))throw Error('本人情報の形式に対応していません。');
      else if(identity())source={...source,[BAL]:getRaw(BAL)??'0'};
    }catch(e){alert(e.message);return false;}
    const exportedAt = String(data.exportedAt || data.exported || "");

    const ok = confirm(
      "バックアップから復元します。\n" +
      "現在のデータは上書きされます（元に戻せません）。\n\n" +
      `復元キー数: ${Object.keys(source).length}\n` +
      `書き出し日時: ${exportedAt}\n\n` +
      (complete?"本人情報と自作カードも復元します。復元後は旧端末でプレイしないでください。\n":identity()?"旧形式のため、現在接続中のオンライン本人情報とOCTOは変更しません。\n":"旧形式のため、自作カード・オンライン本人情報は復元されません。\n") + "続行しますか？"
    );

    if (!ok) return false;

    function getCurrentMonthKey(){
      const d = new Date();
      return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
    }

    function getBackupMonthKey(raw){
      try{
        const obj = JSON.parse(raw);
        return obj && obj.monthKey ? String(obj.monthKey) : "";
      }catch(e){
        return "";
      }
    }

    const MONTHLY_PROTECTED_KEYS = new Set([
      "ttc_monthly_stats_v1",
      "ttc_myshop_monthly_sales_v1"
    ]);

    const currentMonthKey = getCurrentMonthKey();

    restoring=true;
    let previousArchive=null,archiveChanged=false;
    try{
      return await walletLock(async()=>{
      // Reject a destination whose interrupted transaction has not settled.
      const active=safeJSONParse(getRaw(BRIDGE),null);
      if(active?.pending||active?.buy||active?.apply)throw Error('現在のOCTO同期が途中です。通信を完了してから復元してください。');
      if(complete){previousArchive=await readArchive();archiveChanged=true;await replaceArchive(data.creatorArchive);}
      if(!trcRestoreAtomic(data,source,(source)=>{
    for (const k of Object.keys(source)) {
      const v = source[k];

      if (MONTHLY_PROTECTED_KEYS.has(k)) {
        const backupMonthKey = getBackupMonthKey(v);

        if (!backupMonthKey || backupMonthKey !== currentMonthKey) {
          console.warn("月間記録は復元しません:", k, backupMonthKey || "monthKeyなし");
          continue;
        }
      }

      if (v === null || v === undefined) {
        localStorage.removeItem(k);
      } else {
        if (k === EXIST.history || k === "ttc_monthly_history_v1") {
          try {
            const parsed = JSON.parse(String(v));

            if (Array.isArray(parsed)) {
              localStorage.setItem(k, String(v));
            } else {
              localStorage.setItem(k, normalizeMonthlyHistoryRaw(String(v)));
            }
          } catch (_) {
            localStorage.setItem(k, "[]");
          }
        } else {
          localStorage.setItem(k, String(v));
        }
      }
    }

    })){
      if(archiveChanged){await replaceArchive(previousArchive);archiveChanged=false;}
      return false;
    }
    archiveChanged=false;
    if(complete)try{sessionStorage.removeItem(SESSION);}catch(_){}
    alert("復元しました。ページを再読み込みします。");
    location.reload();
    return true;
      });
    }catch(e){
      if(archiveChanged){
        try{await replaceArchive(previousArchive);}catch(_){alert('自作カードの復元を中止できませんでした。元のバックアップを保管し、保存容量を確認してください。');return false;}
      }
      console.warn('TRC restore failed:',e.message);
      alert(e.message||'復元に失敗しました。現在のデータを確認してください。');
      return false;
    }finally{restoring=false;}
  }

  async function restoreFromFile(file) {
    const text = await file.text();
    const data = safeJSONParse(text, null);

    if (!data) {
      alert("このファイルはバックアップ形式ではありません。");
      return;
    }

    await restoreFromParsedData(data);
  }

  function normalizePastedText(text) {
    let t = String(text || "").trim();

    if (t.startsWith("takoyaki-trc-backup.json")) {
      t = t.replace(/^takoyaki-trc-backup\.json\s*/i, "").trim();
    }

    return t;
  }

  async function restoreFromPastedText(text) {
    const normalized = normalizePastedText(text);

    if (!normalized) {
      alert("貼り付け内容が空です。");
      return;
    }

    const data = safeJSONParse(normalized, null);
    if (!data) {
      alert("JSONの形式が正しくありません。最初の { から最後の } まで貼り付けてください。");
      return;
    }

    await restoreFromParsedData(data);
  }

  async function openBackupChoiceModal() {
    const payload = await buildCompleteBackup();
    const modal = ensureBackupChoiceModal();
    modal.style.display = "flex";
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `takoyaki-trc-backup_${stamp}.json`;

    const btnFile = modal.querySelector("#trcChoiceBackupFile");
    const btnText = modal.querySelector("#trcChoiceBackupText");
    const btnShare = modal.querySelector("#trcChoiceBackupShare");
    const btnClose = modal.querySelector("#trcChoiceBackupClose");

    btnClose.onclick = () => {
      modal.style.display = "none";
    };

    btnFile.onclick = async () => {
      modal.style.display = "none";
      await backupAsFile(payload, filename);
    };

    btnText.onclick = async () => {
      modal.style.display = "none";
      await backupAsText(payload, filename);
    };

    btnShare.onclick = async () => {
      modal.style.display = "none";
      await backupAsShare(payload, filename);
    };
  }

  function openRestoreChoiceModal() {
    const choiceModal = ensureRestoreChoiceModal();
    const pasteModal = ensurePasteRestoreModal();

    choiceModal.style.display = "flex";

    const btnPaste = choiceModal.querySelector("#trcChoicePaste");
    const btnFile = choiceModal.querySelector("#trcChoiceFile");
    const btnClose = choiceModal.querySelector("#trcChoiceClose");

    btnClose.onclick = () => {
      choiceModal.style.display = "none";
    };

    btnPaste.onclick = () => {
      choiceModal.style.display = "none";
      pasteModal.style.display = "flex";
      const ta = pasteModal.querySelector("#trcPasteRestoreText");
      if (ta) {
        ta.value = "";
        setTimeout(() => ta.focus(), 30);
      }
    };

    btnFile.onclick = () => {
      choiceModal.style.display = "none";
      const inp = document.getElementById("trcFooterRestoreFile");
      if (inp) inp.click();
    };

    const pasteText = pasteModal.querySelector("#trcPasteRestoreText");
    const pasteRun = pasteModal.querySelector("#trcPasteRestoreRun");
    const pasteClose = pasteModal.querySelector("#trcPasteRestoreClose");

    pasteClose.onclick = () => {
      pasteModal.style.display = "none";
    };

    pasteRun.onclick = async () => {
      if(restoring)return;pasteRun.disabled=true;
      try{await restoreFromPastedText(pasteText.value);}finally{pasteRun.disabled=false;}
    };
  }

  const btnBackup = document.getElementById("trcFooterBackup");
  const btnRestore = document.getElementById("trcFooterRestore");
  const inp = document.getElementById("trcFooterRestoreFile");

  if (!btnBackup || !btnRestore || !inp) return;

  btnBackup.addEventListener("click", async () => {
    if(restoring)return;
    const normal = btnBackup.textContent;
    btnBackup.disabled = true;
    btnBackup.textContent = "準備中…";

    try {
      await openBackupChoiceModal();
    } catch (err) {
      console.error(err);
      alert("バックアップを作成できませんでした。通信・保存設定を確認してください。\n"+(err.message||""));
    } finally {
      btnBackup.disabled = false;
      btnBackup.textContent = normal;
    }
  });

  btnRestore.addEventListener("click", () => {
    if(!restoring)openRestoreChoiceModal();
  });

  inp.addEventListener("change", async () => {
    const f = inp.files && inp.files[0];
    inp.value = "";
    if (!f) return;

    const normal = btnRestore.textContent;
    btnRestore.disabled = true;
    btnRestore.textContent = "読込中…";

    try {
      await restoreFromFile(f);
    } catch (err) {
      console.error(err);
      alert("復元に失敗しました。ファイル形式を確認してください。");
    } finally {
      btnRestore.disabled = false;
      btnRestore.textContent = normal;
    }
  });
})();
