
/* Monthly rankings V2: only new events, no lifetime-score migration. */
function jrNowMonth(){return new Date(Date.now()+9*3600000).toISOString().slice(0,7);}
function jrMonthLabel(m){return m.slice(0,4)+'年'+Number(m.slice(5))+'月度';}
function jrLocalMonth(){const m=jrNowMonth(),d=jetReadJSON('test18_monthly_best_v2',{});return d.month===m?d:{month:m,best:{}};}
function jrRecord(cat,r){const d=jrLocalMonth();if(!d.best[cat]||r.value>d.best[cat].value){d.best[cat]=r;try{localStorage.setItem('test18_monthly_best_v2',JSON.stringify(d));}catch(e){console.warn('Monthly score save',e);}}}
function jrRecordRace(idx,score,passed){jrRecord('jet'+(idx+1),{value:jetRankValue(score,10000000),characterId:state.characterId,week:state.day,passed:!!passed});}
function jrRecordTraining(){const stats=Object.fromEntries(ABILITY_KEYS.map(k=>[k,jetRankValue(state.stats[k],999)]));jrRecord('training',{value:Object.values(stats).reduce((a,b)=>a+b,0),characterId:state.characterId,week:state.day,stats});void syncJETRank();}
async function jrFetch(method,category,month,card,bestOverride){
 const url=jetRankEndpoint(),p=jetProfile();if(!url)throw Error('オンライン接続未設定');
 const options={method,credentials:'omit',cache:'no-store'};let target=url;
 if(method==='POST'){if(!p||(!p.publicRanking&&!p.withdrawPending))throw Error('公開設定が必要');const d=jrLocalMonth();options.headers={'Content-Type':'text/plain;charset=utf-8'};options.body=JSON.stringify({v:2,id:p.id,token:p.token,name:p.name,visible:!!p.publicRanking,month:d.month,best:p.publicRanking?(card?{}:(bestOverride??d.best)):{},...(card?{card}: {})});}
 else target+='?v=2&category='+encodeURIComponent(category)+'&month='+encodeURIComponent(month||jrNowMonth());
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);try{const res=await fetch(target,{...options,signal:controller.signal});if(!res.ok)throw Error('通信エラー');const data=await res.json();if(!data.ok||data.version!==2)throw Error(data.error||'GASの更新が必要');return data;}finally{clearTimeout(timer);}
}
let jrSyncChain=Promise.resolve();
function jrQueueRequest(card){const month=jrNowMonth();const task=jrSyncChain.catch(()=>{}).then(async()=>{
 if(month!==jrNowMonth())throw Error('MONTH_CHANGED');
 if(card)return jrFetch('POST',null,null,card); // Card publication must not depend on JET/training records.
 try{return await jrFetch('POST');}catch(e){
  // Old GAS rejects the entire batch when one score (e.g. SCR) is not recognized.
  if(!['INVALID_OR_SERVER_ERROR','Invalid character or week','INVALID_RECORDS'].includes(e.message)||!jetProfile()?.publicRanking)throw e;
  const entries=Object.entries(jrLocalMonth().best||{});if(entries.length<2)throw e;
  let failure=null;for(const [cat,r] of entries){if(month!==jrNowMonth()||!jetProfile()?.publicRanking)throw Error('MONTH_CHANGED');try{await jrFetch('POST',null,null,null,{[cat]:r});}catch(err){failure=err;if(!['INVALID_OR_SERVER_ERROR','Invalid character or week','INVALID_RECORDS'].includes(err.message))throw err;}}
  if(failure)throw failure;return {ok:true,version:2};
 }
 });jrSyncChain=task.catch(()=>{});return task;}
async function jrSync(){
 const p=jetProfile();if(!jetRankEndpoint()||(!p?.publicRanking&&!p?.withdrawPending))return false;
 try{await jrQueueRequest();const now=jetProfile();if(p.withdrawPending&&!p.publicRanking&&now?.id===p.id&&!now.publicRanking){now.withdrawPending=false;localStorage.setItem(JET_PROFILE_KEY,JSON.stringify(now));}return true;}catch(e){console.warn('Monthly ranking',e);return false;}
}
function jrRankTiles(history=false){
 const items=[['jet1','🚀','たこ焼きJET','全6戦のハイスコア'],['training','💪','育成','能力合計で勝負'],['card','🎨','クリエイターズカード','たこぴの採点']];
 if(!history)items.push(['history','👑','歴代入賞者','過去の月間 TOP3']);
 return '<div class="jrHubButtons jrArtGrid">'+items.map(([key,icon,name,desc])=>{const label=name+(key==='history'?'':'部門'),asset=key==='jet1'?'jet':key;return '<button type="button" data-rank="'+key+'" class="jrTile jrTile-'+key+' jrArtTile" aria-label="'+label+'：'+desc+'"><img src="./ranking-art/'+asset+'.webp?v=282" alt="'+label+'"><span class="jrArtFallback">'+label+'<small>'+desc+'</small></span></button>';}).join('')+'</div>';
}
function jrRankHub(){
 const layer=jetRankLayer('🏆 月間ランキング'),body=layer.querySelector('#jrBody');
 body.innerHTML='<div class="jrMonthHero"><small>MONTHLY RANKING</small><h2>'+jrMonthLabel(jrNowMonth())+'ランキング</h2><p>毎月1日開始・月末締切（日本時間）</p></div>'+jrRankTiles()+'<button type="button" class="jrTextLink" id="jrLifetime">端末内の自己最高記録（JET・育成） ›</button><p class="jrNote jrHubNote">月間記録だけが切り替わります。選手名鑑や所持カードはそのままです。</p>';
 body.querySelector('#jrLifetime').onclick=()=>{const l=jetRankLayer('端末内の自己最高記録'),b=l.querySelector('#jrBody');b.innerHTML='<button type="button" class="jrBackLink" id="jrLifetimeBack">‹ ランキング入口</button><div class="jrHubButtons"><button type="button" class="jrTile jrTile-jet1" id="jrLifetimeJet"><span class="jrTileIcon">🚀</span><b>JET部門</b></button><button type="button" class="jrTile jrTile-training" id="jrLifetimeTraining"><span class="jrTileIcon">💪</span><b>育成部門</b></button></div>';b.querySelector('#jrLifetimeJet').onclick=()=>showJETRanking('jet1');b.querySelector('#jrLifetimeTraining').onclick=()=>showJETRanking('training');b.querySelector('#jrLifetimeBack').onclick=jrRankHub;};
 body.querySelectorAll('.jrArtTile img').forEach(img=>{img.onerror=()=>img.parentElement.classList.add('jrArtMissing');});body.querySelectorAll('[data-rank]').forEach(b=>b.onclick=()=>b.dataset.rank==='history'?jrHistoryHub():jrMonthlyPage(b.dataset.rank,false));
}
function jrHistoryHub(){
 const layer=jetRankLayer('👑 歴代入賞者'),body=layer.querySelector('#jrBody');
 body.innerHTML='<button type="button" class="jrBackLink" id="jrHistoryBack">‹ ランキング入口</button><p class="jrNote">過去の月間TOP3を見る部門を選んでください。</p>'+jrRankTiles(true);
 body.querySelector('#jrHistoryBack').onclick=jrRankHub;
 body.querySelectorAll('.jrArtTile img').forEach(img=>{img.onerror=()=>img.parentElement.classList.add('jrArtMissing');});body.querySelectorAll('[data-rank]').forEach(b=>b.onclick=()=>jrMonthlyPage(b.dataset.rank,true));
}
// Compatible with both pre-v4.87 GAS (up to 50 cards) and the new unique-author response.
function jrUniqueCardRows487(rows,limit=10){
 const names=new Set(),out=[];
 for(const r of rows.slice().sort((a,b)=>Number(b.value)-Number(a.value))){
  const name=String(r.userName||'').normalize('NFKC').trim().toLowerCase();
  if(names.has(name))continue;names.add(name);out.push({...r,rank:out.length+1});if(out.length>=limit)break;
 }return out;
}
function jrMonthlyPage(initial,history){
 const section=initial==='training'?'育成部門':initial==='card'?'クリエイターズカード部門':'たこ焼きJET部門';const layer=jetRankLayer((history?'👑 ':'🏆 ')+section+(history?'・歴代入賞者':'')),body=layer.querySelector('#jrBody');let selected=initial,month=jrNowMonth(),seq=0,months=[];
 const label=k=>k==='training'?'育成部門':k==='card'?'クリエイターズカード部門':k==='jet6'?'最終決戦':'第'+k.slice(3)+'防衛戦';
 body.innerHTML='<div class="jrDetailNav"><button type="button" class="jrBackLink" id="jrBack">‹ '+(history?'歴代入賞者':'ランキング入口')+'</button><button type="button" class="jrRefreshLink" id="jrMonthlyRefresh">↻ 更新</button></div><div class="jrDetailHeading"><small>'+section+'</small><h3 id="jrMonthTitle">'+(history?'過去の月間ランキング':jrMonthLabel(month)+'ランキング')+'</h3></div>'+(initial.startsWith('jet')?'<div class="jrTabs jrRaceTabs" id="jrRaces"></div>':'')+(history?'<label class="jrMonthSelectWrap">対象月<select id="jrMonthSelect" aria-label="対象月"></select></label>':'')+'<p class="jrNote" id="jrMonthNote"></p><div id="jrMonthlyList" class="jrResultList" aria-live="polite"></div>';
 const list=body.querySelector('#jrMonthlyList'),races=body.querySelector('#jrRaces'),sel=body.querySelector('#jrMonthSelect');
 body.querySelector('#jrBack').onclick=history?jrHistoryHub:jrRankHub;
 if(initial==='card'&&!history){const p=document.createElement('div');p.className='jrNote';const open=document.createElement('button');open.type='button';open.className='jrRefreshLink';open.textContent='今月の制作カードを公開・再送';p.append(open);list.before(p);open.onclick=()=>jrRetryCards(update);}
 const safeImage=v=>typeof v==='string'&&/^data:image\/jpeg;base64,\/[A-Za-z0-9+/=]+$/.test(v)&&v.length<=42000?v:'';
 function draw(rows){if(selected==='card')rows=jrUniqueCardRows487(rows,history?3:10);list.replaceChildren();if(!rows.length){list.textContent='まだ記録がありません。';return;}rows.forEach((r,i)=>{const row=document.createElement('div'),compact=selected==='card'&&i>=5;row.className='jrRow jrMonthlyRow'+(selected==='card'?(compact?' jrMonthlyCardCompact':' jrMonthlyCardRow'):'');const place=document.createElement('b');place.className='jrPlace';const rank=r.rank||i+1;place.textContent=rank===1?'🥇':rank===2?'🥈':rank===3?'🥉':String(rank);row.append(place);const ch=CHARACTERS.find(c=>c.id===r.characterId);const img=document.createElement('img');img.alt=selected==='card'?'完成カード':'タコ民';const image=selected==='card'?safeImage(r.image):ch?.url;if(compact){}else if(image){img.src=image;img.loading='lazy';row.append(img);}else{const placeholder=document.createElement('span');placeholder.className='jrRankImagePlaceholder';placeholder.textContent=selected==='card'?'🎴':'🐙';row.append(placeholder);}const info=document.createElement('div'),name=document.createElement('b'),sub=document.createElement('small');info.className='jrRankInfo';name.textContent=compact?(r.userName||''):selected==='card'?(r.title||'無題のトレカ'):(r.userName||'');sub.textContent=selected==='card'?'作者：'+r.userName:(ch?.name||'タコ民')+(selected==='training'?' ／ WEEK '+r.week:'');info.append(name);if(!compact)info.append(sub);row.append(info);const score=document.createElement('strong'),value=document.createElement('span'),unit=document.createElement('small');score.className='jrRankScore';value.className='jrRankValue';value.textContent=Number(r.value).toLocaleString();unit.textContent=selected==='card'?'点':selected==='training'?'/ 4,995':'PTS';score.append(value,unit);row.append(score);
 if(selected==='card'&&!compact){row.tabIndex=0;row.setAttribute('role','button');const show=()=>{const d=document.createElement('dialog');d.className='jrCardDialog';const close=document.createElement('button');close.textContent='閉じる ×';close.onclick=()=>d.close();const art=document.createElement('img');if(image)art.src=image;art.alt=r.title||'作品';const desc=document.createElement('p');desc.textContent=(r.title||'')+' ／ '+r.userName+' ／ '+r.value+'点';const review=document.createElement('p');review.textContent='🐙 たこぴの総評：'+(r.review||'');const meta=document.createElement('p');meta.textContent=[r.rarity,r.attribute,'攻撃 '+r.attack,'防御 '+r.defense,r.skill,r.date?new Date(r.date).toLocaleDateString('ja-JP',{timeZone:'Asia/Tokyo'}):''].filter(Boolean).join(' ／ ');d.append(close,art,desc,review,meta);document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal();};row.onclick=show;row.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show();}};}
 list.append(row);if(selected==='training'&&r.stats){const stats=document.createElement('div');stats.className='jrStats';stats.textContent=ABILITY_KEYS.map(k=>STAT_NAMES[k]+' '+jetRankValue(r.stats[k],999)).join(' ／ ');list.append(stats);}});}
 async function update(){const ticket=++seq,cat=selected;if(races){races.innerHTML=JET_RANK_CATEGORIES.slice(0,6).map(k=>'<button type="button" data-race="'+k+'" aria-pressed="'+(k===cat)+'">'+label(k)+'</button>').join('');races.querySelectorAll('[data-race]').forEach(b=>b.onclick=()=>{selected=b.dataset.race;void update();});}
 list.textContent='読み込み中…';body.querySelector('#jrMonthNote').textContent=cat==='card'?'たこぴの採点100点満点。公開作品から作者ごとに最高得点の1枚を採用。':cat==='training'?'育成終了時の5能力合計。':'防衛戦ごとに最大3回挑戦した中での最高得点。';
 try{if(history&&!months.length){const d=await jrFetch('GET','months',jrNowMonth());if(ticket!==seq)return;months=d.months||[];sel.replaceChildren();months.forEach(m=>{const o=document.createElement('option');o.value=m;o.textContent=jrMonthLabel(m);sel.append(o);});month=months[0]||'';if(!month){body.querySelector('#jrMonthTitle').textContent='過去の月間ランキング';list.textContent='まだ終了した月の記録はありません。';return;}}
 if(!history){month=jrNowMonth();if(cat!=='card'&&jetProfile()?.publicRanking){list.textContent='記録を同期中…';const synced=await syncJETRank();if(ticket!==seq)return;if(!synced)body.querySelector('#jrMonthNote').textContent+=' 一部の端末記録を同期できませんでした。更新で再試行できます。';}}if(ticket!==seq)return;
 body.querySelector('#jrMonthTitle').textContent=jrMonthLabel(month)+' '+label(cat)+(history?' TOP3':'');const d=await jrFetch('GET',cat,month);if(ticket===seq&&layer.isConnected)draw(d.ranking||[]);
 }catch(e){if(ticket===seq&&layer.isConnected)list.textContent='ランキングを取得できません。GASの更新・通信状況を確認してください。端末の記録は保持されています。';}}
 if(sel)sel.onchange=()=>{month=sel.value;void update();};body.querySelector('#jrMonthlyRefresh').onclick=()=>void update();void update();
}
async function jrPublishCard(card){
 if(!jetProfile()?.publicRanking)throw Error('公開設定が必要');
 if(!Number.isFinite(Date.parse(card.createdAt))||new Date(Date.parse(card.createdAt)+9*3600000).toISOString().slice(0,7)!==jrNowMonth())throw Error('制作月の受付は終了しました');
 if(!card.rankingId){card.rankingId=jetRandomId();save();}const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=card.image;});const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');let image='';for(const width of [420,360,300,240,180]){canvas.width=width;canvas.height=Math.round(width*img.height/img.width);ctx.drawImage(img,0,0,canvas.width,canvas.height);for(const quality of [.78,.65,.5,.35]){image=canvas.toDataURL('image/jpeg',quality);if(image.length<=42000)break;}if(image.length<=42000)break;}if(image.length>42000)throw Error('画像が大きすぎます');
 if(new Date(Date.parse(card.createdAt)+9*3600000).toISOString().slice(0,7)!==jrNowMonth())throw Error('制作月の受付は終了しました');
 const m=card.cardMeta||{};await jrQueueRequest({id:card.rankingId,value:card.score,title:card.title,review:card.review,image,rarity:m.rarity,attribute:m.attribute,attack:m.attack,defense:m.defense,skill:m.skill});card.rankingPublished=true;save();
}
function jrRetryCards(refresh){
 const d=document.createElement('dialog');d.className='jrCardDialog';const close=document.createElement('button');close.textContent='閉じる ×';close.onclick=()=>d.close();const intro=document.createElement('p');intro.textContent='今月の育成セーブに残っている自作カードを選び、作者名・画像・点数・総評を全体公開します。登録済みカードは同じIDで再送します。';d.append(close,intro);
 const cards=(state.madeCards||[]).filter(c=>c.image&&Number.isFinite(Date.parse(c.createdAt))&&new Date(Date.parse(c.createdAt)+9*3600000).toISOString().slice(0,7)===jrNowMonth()).slice().sort((a,b)=>b.score-a.score);
 if(!cards.length){const n=document.createElement('p');n.textContent='今月の育成セーブに制作カードがありません。';d.append(n);}
 for(const c of cards){const b=document.createElement('button');b.type='button';b.className='option';b.textContent=c.title+' ／ '+c.score+'点 '+(c.rankingPublished?'（登録済み・再送）':'（公開する）');b.onclick=async()=>{
  if(!jetProfile()?.publicRanking){alert('先に設定からランキング公開を有効にしてください。');return;}
  if(!confirm('「'+c.title+'」の画像・作者名・点数・総評を全体公開しますか？'))return;
  b.disabled=true;const label=b.textContent;b.textContent='登録中…';try{await jrPublishCard(c);b.textContent='✅ '+c.title+' ／ 登録完了';void refresh();}catch(e){b.disabled=false;b.textContent=label;alert('登録できませんでした：'+(e.message||'通信エラー'));}};d.append(b);}
 d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();
}
function jrAttachCardPublish(payload){const card=(state.madeCards||[]).slice().reverse().find(c=>c.image===payload.image);if(!card)return;const b=document.createElement('button');b.className='option';b.textContent='🎨 クリエイターズカードを全体公開する';const done=$('customDone');done.before(b);if(card.rankingPublished){b.disabled=true;b.textContent='✅ ランキング登録済み';return;}
 const info=document.createElement('div');info.className='cc378 ccPublish378';
 info.innerHTML='<b>公開前に確認してください</b>カード画像・カード名・作者名・点数・総評がランキングで全員に公開されます。個人情報や不適切な内容がないか確認してください。<details><summary>カード制作の利用ルールとプライバシー</summary>投稿する権利のある作品だけを公開してください。AI生成を選ぶと、縮小した絵・カード名・レアリティをCloudflare Workers AIに送り、物語や総評を作ります。カード名入力画面の「文章設定」で変更できます。AI生成だけではランキングに公開されません。</details>';
 b.before(info);
 b.onclick=async()=>{if(b.disabled||card.rankingPublished)return;if(!Number.isFinite(Date.parse(card.createdAt))||new Date(Date.parse(card.createdAt)+9*3600000).toISOString().slice(0,7)!==jrNowMonth()){alert('制作月の受付は終了しました。');return;}const p=jetProfile();if(!p?.publicRanking){showJETProfile(false,()=>{if(b.isConnected&&jetProfile()?.publicRanking){b.textContent='🎨 クリエイターズカードを全体公開する';b.focus();}});const body=document.querySelector('#jetRankingOverlay #jrBody');if(body){const note=document.createElement('p');note.textContent='クリエイターズカードを公開するには、下のランキング公開設定にチェックを入れて登録してください。登録後にカードの公開内容を確認できます。公開しない場合は×で戻れます。';body.prepend(note);const layer=body.closest('#jetRankingOverlay');if(layer)layer.style.zIndex='2147483646';}return;}b.disabled=true;b.textContent='登録中…';
 try{await jrPublishCard(card);info.remove();b.textContent='✅ ランキング登録済み';
 }catch(e){b.disabled=false;b.textContent='🎨 もう一度全体公開する';alert('登録できませんでした：'+(e.message||'通信エラー')+'。ランキング画面から再送できます。');}};
}
