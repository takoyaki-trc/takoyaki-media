/* Shared plaza/market avatar only. Training data is read-only. */
(()=>{'use strict';
const KEY='test18_social_avatar_v1',DEFAULT='TN-054';
const NORMAL=[{"id":"TN-052","name":"未開封保護タコ民","url":"https://ul.h3z.jp/Sh6MHLfd.png"},{"id":"TN-053","name":"即バリタコ民","url":"https://ul.h3z.jp/S5hYJUgD.png"},{"id":"TN-054","name":"タコにゃん","url":"https://ul.h3z.jp/bnmEBuVy.png"},{"id":"TN-055","name":"踏破タコ民","url":"https://ul.h3z.jp/S7HLjlUL.png"},{"id":"TN-056","name":"ナビタコ民","url":"https://ul.h3z.jp/ATPXGlod.png"},{"id":"TN-057","name":"人生寄り道タコ民","url":"https://ul.h3z.jp/6Oah7Clt.png"},{"id":"TN-058","name":"札束タコ民","url":"https://takoyaki-card.com/game/test18/tn058-standing-v409.png"},{"id":"TN-059","name":"さきがけタコ民","url":"https://ul.h3z.jp/xmLzCBc5.png"},{"id":"TN-060","name":"せばだばタコ民","url":"https://ul.h3z.jp/Tc3YjFfX.png"},{"id":"TN-061","name":"舌判定タコ民","url":"https://ul.h3z.jp/ogjx0iYH.png"},{"id":"TN-062","name":"3カウントタコ民","url":"https://ul.h3z.jp/tot992hh.png"},{"id":"TN-063","name":"防水タコ民","url":"https://ul.h3z.jp/rgQAaYlN.png"},{"id":"TN-064","name":"ドリフトタコ民","url":"https://ul.h3z.jp/rlYuiRAs.png"},{"id":"TN-065","name":"法廷タコ民","url":"https://ul.h3z.jp/0Ulb8wkg.png"},{"id":"TN-066","name":"返し職人タコ民","url":"https://ul.h3z.jp/VD8XA3M5.png"},{"id":"TN-067","name":"潮見カキ民","url":"https://ul.h3z.jp/8BhDiea2.png"},{"id":"TN-068","name":"覚悟タコ民・護","url":"https://ul.h3z.jp/A9aPv60h.png"},{"id":"TN-069","name":"覚悟タコ民・盛","url":"https://ul.h3z.jp/OjTFeHgl.png"}];
const SECRET=[{id:'SCR-070',name:'かすみぴ'},{id:'SCR-071',name:'みこぴ'},{id:'SCR-072',name:'たこぴ'}].map(c=>({...c,url:typeof SCR_POSES!=='undefined'?SCR_POSES[c.id.slice(-3)]?.[0]||'':''}));
const all=[...NORMAL,...SECRET],byId=new Map(all.map(c=>[c.id,c]));
const CAREERS=['test18_takoyaki_life_v44_shared_octo','test18_takoyaki_life_manual_save_v1','test18_chronicle_previous_career_v1','test18_takoyaki_life_v40_demo_only','test18_takoyaki_life_v39_demo_only','test18_takoyaki_life_v35_demo_only','test18_takoyaki_life_v31_demo_only','test18_takoyaki_life_v26_demo_only'];
const HISTORY=['test18_takoyaki_life_roster_v1','test18_jet_encyclopedia_v1','test18_jet_personal_rank_v1'];
function raw(k){try{return localStorage.getItem(k)}catch(_){return null}}
function read(k){try{return JSON.parse(raw(k)||'null')}catch(_){return null}}
function known(){
 const saved=read(KEY),ids=new Set();
 const add=id=>{if(byId.has(id))ids.add(id)};
 // Preserve previously verified unlocks independently of the roster's ten-entry limit.
 if(Array.isArray(saved?.unlocked))saved.unlocked.forEach(add);
 for(const c of all)if(raw('test18_gacha_seen:'+c.id)==='1'||(c.id.startsWith('SCR-')&&raw('test18_scr_discovered:'+c.id)==='1'))add(c.id);
 for(const key of CAREERS){const v=read(key);if(v?.characterId&&v.stats&&v.cards&&Number.isFinite(Number(v.day)))add(v.characterId)}
 for(const key of HISTORY){const v=read(key);if(v&&typeof v==='object')for(const row of Object.values(v))add(row?.characterId)}
 return ids;
}
function store(id,unlocked){try{const s=JSON.stringify({id,unlocked:[...unlocked].sort()});if(raw(KEY)!==s)localStorage.setItem(KEY,s);return true}catch(_){return false}}
function current(){
 const ids=known(),saved=read(KEY),active=read(CAREERS[0])?.characterId;
 const valid=id=>ids.has(id)&&!!byId.get(id)?.url;
 const id=valid(saved?.id)?saved.id:valid(active)?active:all.find(c=>valid(c.id))?.id;
 if(id){store(id,ids);return {...byId.get(id),unlocked:true}}
 return {...byId.get(DEFAULT),unlocked:false};
}
function choose(id){const ids=known();return ids.has(id)&&!!byId.get(id)?.url&&store(id,ids)}
function make(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function open(onChange){
 const existing=document.getElementById('socialAvatarDialog');if(existing?.open)return;if(existing)existing.remove();
 const ids=known(),selected=current(),d=make('dialog','socialAvatarDialog');d.id='socialAvatarDialog';d.setAttribute('aria-labelledby','socialAvatarTitle');
 const top=make('div','socialAvatarTop'),title=make('h2','','お気に入りタコ民');title.id='socialAvatarTitle';const close=make('button','socialAvatarClose','×');close.type='button';close.setAttribute('aria-label','閉じる');close.onclick=()=>d.close();top.append(title,close);
 const now=make('p','socialAvatarCurrent','現在：'+selected.name+(selected.unlocked?'':'（初期表示）'));
 const intro=make('p','socialAvatarIntro','迎えたことのあるタコ民から選択できます。交流広場とフリマ共通・無料で変更できます。');
 const status=make('p','socialAvatarStatus',ids.size+' / '+all.length+' 種類 解放済み');status.setAttribute('role','status');
 const grid=make('div','socialAvatarGrid');for(const c of all){
  const unlocked=ids.has(c.id),active=unlocked&&selected.id===c.id&&selected.unlocked,available=unlocked&&!!c.url;
  const b=make('button','socialAvatarTile'+(unlocked?'':' locked')+(active?' active':''));b.type='button';b.disabled=!available||active;b.setAttribute('aria-label',unlocked?c.name+(active?' 使用中':''):'未解放のタコ民');
  const pic=make('div','socialAvatarPic');if(c.url){const im=make('img');im.src=c.url;im.alt='';im.loading='lazy';im.draggable=false;pic.append(im)}else pic.append(make('span','','？'));
  b.append(pic,make('strong','',unlocked?c.name:'？？？'),make('small','',active?'使用中':unlocked?(available?'選ぶ':'画像準備中'):'未解放'));
  b.onclick=()=>{if(!choose(c.id)){status.textContent='設定を保存できませんでした。ブラウザの保存設定をご確認ください。';return}d.close();if(typeof onChange==='function')onChange(current())};grid.append(b);
 }
 d.append(top,now,intro,status,grid);document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});d.showModal();
}
window.SOCIAL_AVATAR=Object.freeze({current,open,choose,known,catalog:()=>all.map(c=>({...c}))});
})();
