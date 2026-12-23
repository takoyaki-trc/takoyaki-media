/* Read-only, shared training-completion gate. */
(function(g){'use strict';
 const valid=r=>!!r&&typeof r.characterId==='string'&&/^(TN|SCR)-\d{3}$/.test(r.characterId)&&r.stats&&typeof r.stats==='object';
 function isUnlocked(storage){let store=storage;try{store=store||g.localStorage}catch{return false}
 const read=k=>{try{return JSON.parse(store?.getItem(k)||'null')}catch{return null}};
 if(['test18_takoyaki_life_v44_shared_octo','test18_takoyaki_life_manual_save_v1','test18_chronicle_previous_career_v1'].some(k=>{const r=read(k);return valid(r)&&(r.careerEnded===true||r.evicted===true)}))return true;
 const roster=read('test18_takoyaki_life_roster_v1');if(Array.isArray(roster)&&roster.some(valid))return true;
 return ['test18_jet_personal_rank_v1','test18_jet_encyclopedia_v1'].some(k=>{const r=read(k);return !!r&&typeof r==='object'&&!Array.isArray(r)&&Object.values(r).some(x=>valid(x)&&x.ended===true)});
 }g.TowerUnlock={isUnlocked};
})(globalThis);
