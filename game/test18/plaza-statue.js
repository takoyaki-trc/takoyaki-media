/* Shared monthly patron monument. The server owns all deductions and rankings. */
(()=>{'use strict';
 const API='https://takomin-chronicle-api.japan47pixel.workers.dev/pilot/statue',KEY='takomin_statue_pending_v1',keys=['speed','power','tech','stamina','guts'],labels=['速度','パワー','技術','持久力','根性'],fmt=n=>Number(n||0).toLocaleString('ja-JP');
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
 let data=null,loading=null,busy=false,problem='',lastFetch=0;
 const catalog=()=>window.SOCIAL_AVATAR.catalog();
 function read(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
 function trainers(){const best=new Map(),add=(r,ok)=>{if(!ok||!r||!catalog().some(c=>c.id===r.characterId)||!keys.every(k=>Number.isInteger(r.stats?.[k])&&r.stats[k]>=0&&r.stats[k]<=999))return;const total=keys.reduce((n,k)=>n+r.stats[k],0),old=best.get(r.characterId);if(!old||total>old.total)best.set(r.characterId,{id:r.characterId,stats:Object.fromEntries(keys.map(k=>[k,r.stats[k]])),total})};
 for(const k of ['test18_jet_encyclopedia_v1','test18_jet_personal_rank_v1'])for(const r of Object.values(read(k)||{}))add(r,r?.ended===true);
 for(const k of ['test18_takoyaki_life_v44_shared_octo','test18_takoyaki_life_manual_save_v1','test18_chronicle_previous_career_v1']){const r=read(k);add(r,r?.careerEnded===true||r?.evicted===true)}
 const roster=read('test18_takoyaki_life_roster_v1');if(Array.isArray(roster))for(const r of roster)add(r,true);
 return [...best.values()].sort((a,b)=>b.total-a.total)}
 function art(r){const c=catalog().find(c=>c.id===r?.trainer);const n=el('span','statue-figure '+(r?'metal-'+Math.min(r.rank,3):'vacant'));if(c?.url){const im=el('img');im.src=c.url;im.alt=c.name;im.onerror=()=>{im.remove();n.append(el('span','statue-empty','🏆'))};n.append(im)}else n.append(el('span','statue-empty',r?'🏆':'＋'));return n}
 function paint(b){
 const r=data?.ranking?.[0],plinth=el('span','statue-plinth'),face=el('span','statue-plinth-face');
 const name=r?String(r.name||'名称未設定'):data?'奉納受付中':problem?'確認できません':'建立者を確認中';
 const label=el('span','statue-plinth-label',r?'建立者':'黄金像の台座');
 const owner=el('strong','statue-plinth-owner',name);owner.title=name;
 face.append(label,owner);if(r)face.append(el('small','statue-price',fmt(r.amount)+' OCTO'));
 plinth.append(el('span','statue-plinth-top'),face,el('span','statue-plinth-base'));
 b.replaceChildren();if(r)b.append(art(r));b.append(plinth);
 b.setAttribute('aria-label','黄金像・奉納ランキング、'+name+(r?'、奉納 '+fmt(r.amount)+' OCTO':''));
 }
 function repaint(){document.querySelectorAll('.plazaStatue').forEach(paint)}
 async function request(token,payload){const res=await fetch(API,{method:payload?'POST':'GET',cache:'no-store',headers:{Authorization:'Bearer '+token,...(payload?{'Content-Type':'application/json'}:{})},...(payload?{body:JSON.stringify(payload)}:{})});let x;try{x=await res.json()}catch{throw Error('黄金像サーバーの更新をお待ちください')}if(!res.ok){const e=Error(x.error||'黄金像を読み込めません');e.terminal=x.committed===false;throw e}if(!x.season||!Array.isArray(x.ranking))throw Error('黄金像サーバーの更新をお待ちください');return x}
 async function refresh(force=false){if(loading)return loading;const token=window.CreatorCardSession?.get();if(!token)return;if(!force&&Date.now()-lastFetch<30000)return;loading=request(token).then(x=>{data=x;problem='';lastFetch=Date.now();repaint()}).catch(e=>{problem=e.message;repaint()}).finally(()=>loading=null);return loading}
 async function open(){if(document.getElementById('statueDialog'))return;const d=el('dialog','statue-dialog');d.id='statueDialog';document.body.append(d);d.addEventListener('cancel',e=>{if(busy)e.preventDefault()});d.addEventListener('close',()=>d.remove());d.showModal();
 function render(){d.replaceChildren();const head=el('div','statue-head');head.append(el('h2','','タコ民黄金像'),el('span','',data?.season||'月間ランキング'));d.append(head);
 const close=el('button','statue-close','閉じる');close.disabled=busy;close.onclick=()=>d.close();
 if(!data){d.append(el('p','',problem||'読み込み中…'),close);return}
 const podium=el('div','statue-podium');for(let i=0;i<3;i++){const r=data.ranking[i],cell=el('div','statue-rank');cell.append(el('b','', ['黄金像','銀像','銅像'][i]),art(r),el('strong','',r?.name||'建立者なし'),el('small','',r?fmt(r.amount)+' OCTO':'―'));if(r){const c=catalog().find(c=>c.id===r.trainer);cell.append(el('small','',(c?.name||r.trainer)+' ／ '+r.grade));const details=el('details');details.append(el('summary','','育成記録'));for(let j=0;j<keys.length;j++)details.append(el('small','',labels[j]+' '+r.stats[keys[j]]));details.append(el('small','','奉納日 '+r.date.slice(0,10)));cell.append(details)}podium.append(cell)}d.append(podium);
 d.append(el('p','statue-total','今月の奉納総額 '+fmt(data.total)+' OCTO'),el('p','', 'あなたの奉納 '+fmt(data.mine)+' OCTO'));
 if(data.history?.length){const h=el('details');h.append(el('summary','','歴代黄金像建立者'));for(const r of data.history)h.append(el('p','',r.month+'　'+r.name+'　'+fmt(r.amount)+' OCTO'));d.append(h)}
 if(data.ranking.length>3){const list=el('ol','statue-list');list.start=4;for(const r of data.ranking.slice(3))list.append(el('li','',r.name+'　'+fmt(r.amount)+' OCTO'));d.append(list)}
 const note=el('p','statue-note','奉納したOCTOは全額消滅し、返金されません。毎月1日（日本時間）に順位をリセットします。過去の奉納は保存されます。能力ボーナスなし。');d.append(note);
 const records=trainers(),select=el('select'),amount=el('input');amount.type='number';amount.min='1000';amount.max='1000000000';amount.step='1';amount.value='10000';amount.setAttribute('aria-label','奉納するOCTO');select.setAttribute('aria-label','黄金像にする育成タコ民');for(const r of records){const c=catalog().find(c=>c.id===r.id);const o=el('option','',c?.name||r.id);o.value=r.id;select.append(o)}
 const donate=el('button','statue-donate','OCTOを奉納する');let pending=read(KEY);const token=window.CreatorCardSession?.get();if(pending&&pending.identity!==token){d.append(el('p','','別の端末識別情報の未確認奉納があります。元のアカウントで確認してください。'));pending=null;donate.disabled=true}else donate.disabled=busy||(!records.length&&!pending);
 if(!records.length&&!pending)d.append(el('p','','育成を一度終了すると奉納できます。'));
 if(pending){donate.textContent='未確認の奉納を確認する';d.append(el('p','','未確認：'+fmt(pending.payload.amount)+' OCTO'))}
 d.append(select,amount,donate);if(problem)d.append(el('p','statue-error',problem));d.append(close);
 donate.onclick=async()=>{if(busy)return;try{if(!token)throw Error('オンライン登録を確認してください');let stash=read(KEY);if(stash&&stash.identity!==token)throw Error('別アカウントの未確認奉納があります');if(!stash){const n=Number(amount.value),r=records.find(x=>x.id===select.value);if(!r||!Number.isSafeInteger(n)||n<1000||n>1000000000)throw Error('1,000〜10億 OCTOを入力してください');if(!confirm(fmt(n)+' OCTOを奉納して消滅させますか？ 返金できません。'))return;stash={identity:token,payload:{op:crypto.randomUUID(),month:data.season,amount:n,trainer:r.id,stats:r.stats}};localStorage.setItem(KEY,JSON.stringify(stash))}
 busy=true;problem='';render();const x=await window.CommonOcto.tower(token,()=>request(token,stash.payload),true);if(!x.receipt?.committed||x.receipt.op!==stash.payload.op)throw Error('奉納の確定を確認できません');localStorage.removeItem(KEY);data=x;lastFetch=Date.now();repaint();if(x.walletSyncPending)problem='奉納済みです。端末残高の同期は再接続で確認できます。';else problem=fmt(x.receipt.amount)+' OCTOの奉納が完了しました。';
 }catch(e){if(e.terminal)localStorage.removeItem(KEY);problem=e.message}finally{busy=false;render()}};
 }
 render();try{await window.CreatorCardSession.ensure();await refresh(true)}catch(e){problem=e.message}if(d.open)render()
 }
 function create(){const b=el('button','plazaStatue');b.type='button';paint(b);b.onclick=e=>{e.stopPropagation();open()};refresh();return b}
 window.PlazaStatue={create};
})();
