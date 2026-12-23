/* Shared monthly patron monument. The server owns all deductions and rankings. */
(()=>{'use strict';
 const API='https://takomin-chronicle-api.japan47pixel.workers.dev/pilot/statue',KEY='takomin_statue_pending_v1',keys=['speed','power','tech','stamina','guts'],labels=['速度','パワー','技術','持久力','根性'],fmt=n=>Number(n||0).toLocaleString('ja-JP');
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
 let data=null,loading=null,busy=false,confirming=false,problem='',lastFetch=0;
 const catalog=()=>window.SOCIAL_AVATAR.catalog();
 function read(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
 function confirmOffering(n,trainer){return new Promise(resolve=>{
 const box=el('dialog','statue-confirm');box.setAttribute('aria-labelledby','statueConfirmTitle');
 const h=el('h2','','奉納の最終確認');h.id='statueConfirmTitle';
 const body=el('div','statue-confirm-body'),choice=el('div','statue-confirm-trainer');
 const pic=el('span','statue-preview-figure');pic.append(art({trainer:trainer.id,rank:1}));
 choice.append(pic,el('strong','',catalog().find(c=>c.id===trainer.id)?.name||'タコ民'));
 body.append(choice,el('small','','奉納する金額'),el('strong','statue-confirm-amount',fmt(n)+' OCTO'),el('p','','奉納したOCTOは全額消滅し、返金されません。'));
 const buttons=el('div','statue-confirm-buttons'),no=el('button','','戻る'),yes=el('button','','奉納する ▶');no.type=yes.type='button';buttons.append(no,yes);body.append(buttons);box.append(h,body);document.body.append(box);
 let done=false;const finish=ok=>{if(done)return;done=true;if(box.open)box.close();box.remove();resolve(ok)};
 no.onclick=()=>finish(false);yes.onclick=()=>finish(true);box.addEventListener('cancel',e=>{e.preventDefault();finish(false)});box.addEventListener('close',()=>finish(false));
 try{box.showModal();no.focus()}catch(e){finish(false)}
 })}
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
 const plaque=el('span','statue-plinth-plaque');plaque.append(label,owner);if(r)plaque.append(el('small','statue-price',fmt(r.amount)+' OCTO'));face.append(plaque);
 plinth.append(el('span','statue-plinth-top'),face,el('span','statue-plinth-base'));
 b.replaceChildren();if(r)b.append(art(r));b.append(plinth);
 b.setAttribute('aria-label','黄金像・奉納ランキング、'+name+(r?'、奉納 '+fmt(r.amount)+' OCTO':''));
 }
 function repaint(){document.querySelectorAll('.plazaStatue').forEach(paint)}
 async function request(token,payload){const res=await fetch(API,{method:payload?'POST':'GET',cache:'no-store',headers:{Authorization:'Bearer '+token,...(payload?{'Content-Type':'application/json'}:{})},...(payload?{body:JSON.stringify(payload)}:{})});let x;try{x=await res.json()}catch{throw Error('黄金像サーバーの更新をお待ちください')}if(!res.ok){const e=Error(x.error||'黄金像を読み込めません');e.terminal=x.committed===false;throw e}if(!x.season||!Array.isArray(x.ranking))throw Error('黄金像サーバーの更新をお待ちください');return x}
 async function refresh(force=false){if(loading)return loading;const token=window.CreatorCardSession?.get();if(!token)return;if(!force&&Date.now()-lastFetch<30000)return;loading=request(token).then(x=>{data=x;problem='';lastFetch=Date.now();repaint()}).catch(e=>{problem=e.message;repaint()}).finally(()=>loading=null);return loading}
 async function open(){if(document.getElementById('statueDialog'))return;const d=el('dialog','statue-dialog');d.id='statueDialog';d.setAttribute('aria-labelledby','statueDialogTitle');document.body.append(d);d.addEventListener('cancel',e=>{if(busy)e.preventDefault()});d.addEventListener('close',()=>d.remove());d.showModal();
 function recordPanel(r,compact=false){
 const panel=el(compact?'details':'section','statue-record');if(compact)panel.append(el('summary','','育成記録を見る'));
 else panel.append(el('h3','','育成記録'));
 const stats=el('div','statue-stats');for(let j=0;j<keys.length;j++){const cell=el('span','statue-stat');cell.append(el('small','',labels[j]),el('b','',r.stats?.[keys[j]]??'—'));stats.append(cell)}
 const total=keys.reduce((sum,k)=>sum+Number(r.stats?.[k]||0),0);
 panel.append(el('p','statue-record-meta','育成評価 '+(r.grade||'—')+'　／　能力合計 '+fmt(total)),stats);
 if(r.date)panel.append(el('p','statue-date','奉納日 '+String(r.date).slice(0,10)));return panel
 }
 function monument(r,i){
 const cell=el('article','statue-rank statue-rank-'+(i+1)),stage=el('div','statue-monument-stage');
 const title=el('h3','statue-rank-title',['黄金像','銀像','銅像'][i]);cell.append(title);
 if(r)stage.append(art(r));else stage.append(el('span','statue-vacant','未建立'));
 stage.append(el('span','statue-monument-base'));cell.append(stage);
 const plaque=el('div','statue-honor-plaque');
 const c=r&&catalog().find(c=>c.id===r.trainer);
 plaque.append(el('small','statue-honor-label','建立者'),el('strong','statue-honor-name',r?.name||'建立者なし'),el('span','statue-honor-amount',r?fmt(r.amount)+' OCTO':'—'));
 if(r)plaque.append(el('span','statue-honor-character',c?.name||r.trainer));cell.append(plaque);
 if(r)cell.append(recordPanel(r,i!==0));return cell
 }
 function render(){
 d.replaceChildren();const head=el('header','statue-head'),title=el('div','statue-title-wrap'),h=el('h2','','タコ民黄金像');h.id='statueDialogTitle';
 title.append(h,el('span','statue-season',data?.season?data.season.replace('-','年')+'月の建立者':'月間奉納ランキング'));
 const close=el('button','statue-close','×');close.type='button';close.setAttribute('aria-label','閉じる');close.disabled=busy;close.onclick=()=>d.close();
 head.append(title,close);d.append(head);
 const body=el('div','statue-body');d.append(body);
 if(!data){body.append(el('p','statue-status',problem||'読み込み中…'));return}
 if(problem&&(problem.includes('奉納が完了')||problem.includes('奉納済み')))body.append(el('p','statue-status',problem));
 const podium=el('div','statue-podium');for(let i=0;i<3;i++)podium.append(monument(data.ranking[i],i));body.append(podium);
 const totals=el('div','statue-totals');for(const [label,value] of [['今月の奉納総額',data.total],['あなたの奉納',data.mine]]){const item=el('div','statue-total');item.append(el('small','',label),el('strong','',fmt(value)+' OCTO'));totals.append(item)}body.append(totals);
 const offer=el('section','statue-offer');offer.append(el('h3','','黄金像を奉納する'));
 const records=trainers(),select=el('select'),amount=el('input');amount.type='number';amount.min='1000';amount.max='1000000000';amount.step='1';amount.value='10000';amount.inputMode='numeric';select.id='statueTrainer';amount.id='statueAmount';amount.setAttribute('aria-label','奉納するOCTO');select.setAttribute('aria-label','黄金像にする育成タコ民');for(const r of records){const c=catalog().find(c=>c.id===r.id);const o=el('option','',c?.name||r.id);o.value=r.id;select.append(o)}
 const selectLabel=el('label','','奉納するタコ民');selectLabel.htmlFor=select.id;const amountLabel=el('label','','奉納額（OCTO）');amountLabel.htmlFor=amount.id;
 const preview=el('div','statue-offer-preview');
 function previewRecord(){const r=records.find(x=>x.id===select.value);preview.replaceChildren();preview.hidden=!r;if(!r)return;const c=catalog().find(c=>c.id===r.id);const pic=el('span','statue-preview-figure');pic.append(art({trainer:r.id,rank:1}));const info=el('div','');info.append(el('strong','',c?.name||r.id),el('small','','能力合計 '+fmt(r.total)));preview.append(pic,info)}
 select.onchange=previewRecord;previewRecord();
 const donate=el('button','statue-donate','OCTOを奉納する');donate.type='button';let pending=read(KEY);const token=window.CreatorCardSession?.get();if(pending&&pending.identity!==token){offer.append(el('p','statue-status','別の端末識別情報の未確認奉納があります。元のアカウントで確認してください。'));pending=null;donate.disabled=true}else donate.disabled=busy||(!records.length&&!pending);
 if(!records.length&&!pending)offer.append(el('p','statue-status','育成を一度終了すると奉納できます。'));
 if(pending){donate.textContent='未確認の奉納を確認する';offer.append(el('p','statue-status','未確認：'+fmt(pending.payload.amount)+' OCTO'));if(records.some(r=>r.id===pending.payload.trainer)){select.value=pending.payload.trainer;previewRecord()}amount.value=String(pending.payload.amount)}
 select.disabled=busy||!!pending||!records.length;amount.disabled=busy||!!pending;
 const note=el('p','statue-note','奉納したOCTOは全額消滅し、返金されません。毎月1日（日本時間）に順位をリセットします。過去の奉納は保存されます。能力ボーナスなし。');
 if(busy)donate.textContent='奉納を確認中…';offer.append(selectLabel,select,preview,amountLabel,amount,note,donate);if(problem)offer.append(el('p','statue-status',problem));body.append(offer);
 if(data.ranking.length>3){const board=el('details','statue-archive');board.append(el('summary','','4位以下の建立者'));const list=el('ol','statue-list');list.start=4;for(const r of data.ranking.slice(3)){const item=el('li','');item.append(el('span','',r.name),el('strong','',fmt(r.amount)+' OCTO'));list.append(item)}board.append(list);body.append(board)}
 if(data.history?.length){const history=el('details','statue-archive');history.append(el('summary','','歴代黄金像建立者'));for(const r of data.history){const row=el('div','statue-history-row');row.append(el('small','',r.month),el('strong','',r.name),el('span','',fmt(r.amount)+' OCTO'));history.append(row)}body.append(history)}
 donate.onclick=async()=>{if(busy||confirming)return;try{if(!token)throw Error('オンライン登録を確認してください');let stash=read(KEY);if(stash&&stash.identity!==token)throw Error('別アカウントの未確認奉納があります');if(!stash){const n=Number(amount.value),r=records.find(x=>x.id===select.value);if(!r||!Number.isSafeInteger(n)||n<1000||n>1000000000)throw Error('1,000〜10億 OCTOを入力してください');const month=data.season;confirming=true;let accepted=false;try{accepted=await confirmOffering(n,r)}finally{confirming=false}if(!accepted)return;if(!d.open||data.season!==month||window.CreatorCardSession?.get()!==token)throw Error('奉納情報が変わりました。もう一度ご確認ください。');stash={identity:token,payload:{op:crypto.randomUUID(),month,amount:n,trainer:r.id,stats:r.stats}};localStorage.setItem(KEY,JSON.stringify(stash))}
 busy=true;problem='';render();const x=await window.CommonOcto.tower(token,()=>request(token,stash.payload),true);if(!x.receipt?.committed||x.receipt.op!==stash.payload.op)throw Error('奉納の確定を確認できません');localStorage.removeItem(KEY);data=x;lastFetch=Date.now();repaint();if(x.walletSyncPending)problem='奉納済みです。端末残高の同期は再接続で確認できます。';else problem=fmt(x.receipt.amount)+' OCTOの奉納が完了しました。';
 }catch(e){if(e.terminal)localStorage.removeItem(KEY);problem=e.message}finally{busy=false;render()}};
 }
 render();try{await window.CreatorCardSession.ensure();await refresh(true)}catch(e){problem=e.message}if(d.open)render()
 }
 function create(){const b=el('button','plazaStatue');b.type='button';paint(b);b.onclick=e=>{e.stopPropagation();open()};refresh();return b}
 window.PlazaStatue={create};
})();
