(()=>{'use strict';const m=createMarketLiveData(window.MARKET_CARDS,window.MARKET_SKINS),cards=new Map(m.catalog.map(c=>[c.id,c])),$=id=>document.getElementById(id),f=n=>n==null?'—':Number(n).toLocaleString('ja-JP');let tab='fair',pending=false,seller=null,walkTimer=0,walkToken=0;const booths=[{id:'me',name:'あなた',url:'https://ul.h3z.jp/bnmEBuVy.png',color:'gold'}];let zone=0;const online=window.MARKET_ONLINE,PER_ZONE=4;const activeBooths=()=>online.state.enabled?online.booths(window.SOCIAL_AVATAR.current()):booths;const remote=id=>typeof id==='string'&&id.startsWith('pilot-player-');const ownerName=id=>online.state.enabled&&(id==='me'||remote(id))?online.name(id):m.account('me').name;const zoneCount=()=>Math.max(1,Math.ceil(activeBooths().filter(s=>s.id!=='me').length/PER_ZONE));
const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x},btn=(txt,cls,fn)=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b},tell=s=>$('status').textContent=s;
function match(c){const r=$('rank').value,q=$('search').value.trim().toLowerCase(),kind=$('cardKind').value;return(kind==='all'||(kind==='creator'?(!!c.onlineId||!!c.isCreator):!c.onlineId&&!c.isCreator))&&(r==='all'||c.rarity===r)&&(!q||((c.isCreator?(c.number||'')+' '+(c.creator||''):c.id)+' '+c.name).toLowerCase().includes(q))}
function historyRow(c,lines,buttons){const row=el('article','cardRow'),img=el('img','cardArt'),info=el('div','info'),actions=el('div','actions');img.src=c.img;img.alt=c.name;img.loading='lazy';info.append(el('small','rank rank-'+c.rarity,c.id+'　'+c.rarity),el('h3','',c.name));lines.forEach(([cls,txt])=>info.append(el('p',cls,txt)));actions.append(...buttons);info.append(actions);row.append(img,info);return row}
function cardImage(c,cls){const img=el('img',cls);if(c.onlineId)online.fetchImage(img,c.onlineId);else img.src=c.img;img.alt=c.name;img.loading='lazy';img.decoding='async';return img}
function showCard(c,lines,buttons){
 const d=$('cardDetail');if(d.open)return;
 d.replaceChildren();
 const top=el('div','detailTop');top.append(el('small','rank rank-'+c.rarity,(c.isCreator?(c.number||'クリエイターズカード'):c.id)+'　'+c.rarity),btn('×','detailClose',()=>d.close()));d.append(top,cardImage(c,'detailArt'),el('h2','detailName',c.name));
 lines.forEach(([cls,txt])=>d.append(el('p',cls,txt)));
 const actions=el('div','actions');for(const b of buttons){const copy=btn(b.textContent,b.className,()=>{d.close();b.onclick()});copy.disabled=b.disabled;actions.append(copy)}
 if(actions.children.length)d.append(actions);d.append(btn('ショーケースに戻る','secondary detailBack',()=>d.close()));d.showModal()
}
function rowCard(c,lines,buttons){
 if(tab==='history')return historyRow(c,lines,buttons);
 const row=el('article','shelfItem'),tile=btn('','shelfTile',()=>showCard(c,lines,buttons));
 tile.setAttribute('aria-label',c.name+' '+c.rarity+' '+lines.map(x=>x[1]).join(' ')+' の詳細');
 const frame=el('div','shelfFrame');frame.append(cardImage(c,'shelfArt'));tile.append(frame,el('div','shelfName',c.name));
 const price=lines.find(x=>x[0]==='price'),meta=lines.find(x=>x[0]==='meta');
 if(price){const tag=el('div','shelfPrice');tag.append(el('strong','',price[1].replace(/ OCTO(?: \/ 枚)?$/,'')),el('small','','OCTO'));tile.append(tag)}
 else if(meta&&!c.isCreator)tile.append(el('div','shelfStock',meta[1]));
 if(price&&meta&&!c.isCreator)tile.append(el('div','shelfMeta',meta[1].split(' ・ ').slice(-1)[0]));
 if(c.isCreator){tile.append(el('div','shelfMeta creatorCardAuthor','制作者：'+(c.creator||'不明')));if(tab==='sell'){tile.append(el('span','sellRarity rank rank-'+c.rarity,c.rarity));if(c.number)tile.append(el('small','sellNumber',c.number));}}row.append(tile);if(tab==='sell'&&buttons.length)row.append(buttons[0]);return row
}
function dialog(title,detail,fn,card){if(pending)return;pending=true;const d=$('confirm');d.replaceChildren(el('h2','',title),el('p','meta',detail));let qty,price;if(card){qty=el('input');price=el('input');qty.type=price.type='number';qty.min=price.min='1';qty.max=String(Math.min(99,m.account('me').stock[card.id]));qty.value='1';price.step='1';price.placeholder='1枚あたりのOCTO';const q=el('label','','枚数'),p=el('label','','価格（OCTO / 枚）');q.append(qty);p.append(price);d.append(q,p)}const err=el('p','meta',''),actions=el('div','actions');function close(){pending=false;d.close()}actions.append(btn('やめる','secondary',close),btn('確定する','primary',()=>{if(!pending)return;try{const result=fn(qty?.value,price?.value);close();render();tell(result)}catch(e){err.textContent=e.message}}));d.append(err,actions);d.oncancel=()=>{pending=false};d.showModal()}
function resetFilters(){$('rank').value='all';$('search').value='';$('sort').value='new';$('cardKind').value='all'}
function go(next,owner=null){clearTimeout(walkTimer);walkToken++;tab=next;seller=owner;expanded=next==='sell';resetFilters();if(next==='sell')$('cardKind').value='creator';tell('');render();window.scrollTo(0,0)}
// Market bulletin uses the same snapshot as the stalls, across all zones.
function fairBulletins(state,catalog,now){
 const shops=new Map(),recent=[],rare=[],art=[],regular=[];
 const ago=value=>{
  const t=Number(value)||Date.parse(value);
  const age=now-(t<1e12?t*1000:t);
  return age>=0&&age<86400000?age:Infinity;
 };
 for(const l of state.listings){
  const id=l.seller_id===state.me.player_id?'me':l.seller_id;
  if(!shops.has(id))shops.set(id,[]);
  shops.get(id).push(l);
 }
 for(const [id,rows] of shops){
  const name=id==='me'?'あなた':rows[0].seller_name||'タコ民';
  const shop=name+'のお店';
  const age=Math.min(...rows.map(l=>ago(l.listed_at||l.created_at)));
  if(isFinite(age))recent.push({id,age,msg:'🆕 '+shop+'に新しいカードが並びました！'});
  if(rows.some(l=>(catalog.get(l.official_id)?.rarity||l.rarity)==='LR'))rare.push({id,msg:'🌈 '+shop+'でLRカードを出品中！'});
  if(rows.some(l=>!l.official_id))art.push({id,msg:'🎨 '+shop+'でクリエイターズカードを出品中！'});
  regular.push({id,msg:'🃏 '+shop+'にカードが'+rows.length+'枚並んでいます！'});
 }
 const sold=state.history.find(t=>t.seller_id===state.me.player_id&&(t.official_id||t.transaction_id?.startsWith('live-tx-'))&&isFinite(ago(t.created_at)));
 if(sold)recent.push({id:'me',age:ago(sold.created_at),msg:'💰 あなたのお店でカードが売れました！'});
 recent.sort((a,b)=>a.age-b.age);
 const items=[],groups=[recent,rare,art,regular];
 for(let i=0;i<Math.max(...groups.map(g=>g.length));i++)for(const group of groups)if(group[i])items.push(group[i]);
 return {items,stores:shops.size,total:state.listings.length};
}
const board=el('aside','fairNews'),headline=btn('','newsLink',()=>{
 if(currentNews){const id=currentNews.id;if(id!=='me'){const index=activeBooths().filter(s=>s.id!=='me').findIndex(s=>s.id===id);if(index<0)return;zone=Math.floor(index/PER_ZONE);}enterBooth(id);}
}),totals=el('div','newsTotals'),message=el('span','newsText');
let currentNews=null,newsTimer=0;
headline.append(message,el('span','newsArrow','▶'));
board.append(el('strong','newsTitle','📣 フリマ速報'),headline,totals);
document.querySelector('.fairTools').before(board);
function updateNews(){
 clearInterval(newsTimer);
 if(tab!=='fair')return;
 const state=online.state,ready=state.enabled&&state.me;
 const {items,stores,total}=ready?fairBulletins(state,cards,Date.now()):{items:[]};
 totals.textContent=ready?(state.officialReady?'全区画':'取得分')+'　🏪 '+stores+'店舗　｜　🃏 出品 '+total+'枚':'';
 let i=0;
 function show(){
  currentNews=items[i];
  headline.disabled=!currentNews;
  message.textContent=currentNews?.msg||(ready?'現在、出品中のカードはありません':'更新ボタンで出品情報を確認できます');
  if(currentNews&&message.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
   message.animate([{opacity:.45,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:240});
 }
 show();
 if(items.length>1)newsTimer=setInterval(()=>{
  if(document.hidden||headline.matches(':active,:focus-visible,:hover'))return;
  i=(i+1)%items.length;show();
 },5000);
}
function enterBooth(id){go(id==='me'?'mine':'buy',id)}
const skins=new Map(window.MARKET_SKINS.map(s=>[s.id,s]));
function skinFor(id){return skins.get(online.skinFor(id))||skins.get('wood')}
function setBoothSkin(shop,skin){shop.classList.add('skinnedBooth','skin-'+skin.type);shop.style.setProperty('--skin-color',skin.color);shop.style.setProperty('--skin-light',skin.light);shop.style.setProperty('--skin-dark',skin.dark);const pic=cardImage({img:skin.art,name:''},'boothSkinArt');pic.alt='';pic.setAttribute('aria-hidden','true');return pic}
function drawSkinShop(){
 const owned=online.state.skin,me=m.account('me'),grid=$('skinGrid'),ready=online.state.enabled&&online.state.skinReady;
 $('skinWallet').textContent=f(me.wallet)+' OCTO';$('skinEquipped').textContent='使用中：'+skinFor('me').name+' ／ 所持品の最大枠 '+online.capacity()+'枚';grid.replaceChildren();
 for(const s of window.MARKET_SKINS){
  const item=el('article','skinChoice'),isOwned=owned.owned.includes(s.id),active=owned.equipped===s.id,canBuy=ready&&online.state.walletReady&&me.wallet!==null&&me.wallet>=s.price;
  item.classList.add(active?'skinActive':isOwned?'skinOwned':'skinUnowned');
  item.append(cardImage({img:s.art,name:s.name},'skinThumbnail'),el('h3','',s.name),el('p',s.price?'skinPrice paid413':'skinPrice',(s.price?f(s.price)+' OCTO':'初期装備・無料')+' ◆ '+online.slots(s.price)+'枚'));
  const label=active?'使用中':isOwned?'購入済み・使用する':!ready||!online.state.walletReady?'同期が必要':!canBuy?'OCTO不足':'購入する';
  const button=btn(label,'skinAction '+(active?'skinActionActive':isOwned?'skinActionOwned':canBuy?'skinActionBuy':'skinActionUnavailable'),()=>online.changeSkin(s.id));
  button.disabled=active||!ready||(!isOwned&&!canBuy);item.append(button);grid.append(item);
 }
 $('skinStatus').textContent=ready?'':(online.state.skinError||'カウンターの同期中');
}
function openSkinShop(){drawSkinShop();$('skinShop').showModal()}
/* Character scale relative to the existing market sprite size, not the card counter. */
const marketAvatarScales=Object.freeze({'TN-063':1.15,'TN-060':1.15,'TN-055':1.10,'SCR-072':.6375,'SCR-071':.68,'SCR-070':.7225});
const marketRaisedVendors=new Set(['SCR-070','SCR-071','SCR-072']);
function marketAvatarScale(id){return marketAvatarScales[id]??1}
const marketCharacterByUrl=new Map(window.SOCIAL_AVATAR.catalog().map(c=>[c.url,c.id]));
function scaleMarketSprite(sprite,id){const scale=marketAvatarScale(id);if(scale!==1)sprite.style.setProperty('--market-avatar-scale',String(scale))}
const sampleVendorSpeech=Object.freeze({a:'掘り出し物あるよ！',b:'レアカード入荷！',c:'お気軽にどうぞ♪',d:'交換気分でのぞいてね',e:'ゆっくり見てって！',f:'推しカードを探そう！'});
function placeVendorSpeech(shop,person,bubble,ground){
 // The sprite is object-fit:contain, anchored at the bottom; calculate the drawn image top.
 const r=person.getBoundingClientRect(),s=shop.getBoundingClientRect(),g=ground.getBoundingClientRect();
 if(!r.width||!r.height||!bubble.offsetHeight)return;
 const height=person.naturalWidth?Math.min(r.height,r.width*person.naturalHeight/person.naturalWidth):r.height;
 const head=r.bottom-height;
 const top=Math.max(g.top+6,head-bubble.offsetHeight-7)-s.top;
 bubble.style.top=top+'px';bubble.style.bottom='auto';
}
function drawFair(){
 const avatar=window.SOCIAL_AVATAR.current(),allBooths=activeBooths(),meBooth=allBooths.find(s=>s.id==='me');meBooth.url=avatar.url;meBooth.characterId=avatar.id;meBooth.compact=['TN-055','TN-056'].includes(avatar.id);
 const ground=$('fairGround');ground.replaceChildren();const speechPositions=[];zone=Math.max(0,Math.min(zone,zoneCount()-1));$('zoneLabel').textContent='第'+(zone+1)+'区画 / 全'+zoneCount()+'区画';$('zonePrev').disabled=zone===0;$('zoneNext').disabled=zone>=zoneCount()-1;
 const player=el('div','fairPlayer'),walkingArt=cardImage({img:meBooth.url,name:'自分のタコ民'},'fairPlayerArt');
 scaleMarketSprite(walkingArt,avatar.id);player.append(walkingArt,el('span','','あなた'));player.style.left='50%';player.style.top='91%';
 const step=(x,y)=>{player.style.left=x+'%';player.style.top=y+'%'};
 const visible=allBooths.filter(s=>s.id!=='me').slice(zone*PER_ZONE,(zone+1)*PER_ZONE);visible.push(meBooth);if(visible.length===1){const empty=el('p','fairEmptyNotice','ほかの出店者はまだいません。');ground.append(empty);}
 // Keep the four corner positions; reserve slot 3 for the local shop.
 document.querySelector('.zoneNav').hidden=zoneCount()<=1;
 const full=visible.length===5;
 ground.classList.toggle('fiveEqual',full);
 const positions=full?[{x:26,y:20},{x:78,y:26},{x:22,y:76},{x:75,y:82},{x:47,y:48.5}]:[{x:23,y:25},{x:77,y:30},{x:25,y:73},{x:75,y:77},{x:50,y:48}];
 const visitorSlots=[0,1,2,4];
 if(visible.length<5){
  const park=el('div','park414');park.setAttribute('aria-hidden','true');if(visible.length===4)Object.assign(park.style,{left:'38%',bottom:'42%',width:'24%'});
  ground.append(park);
 }
 for(const [i,stall] of visible.entries()){const slot=stall.id==='me'?3:visitorSlots[i],{x,y}=positions[slot];
  const offers=online.state.enabled?online.offers(stall.id):[],shop=btn('','fairBooth booth-'+stall.color,()=>{
   clearTimeout(walkTimer);const token=++walkToken;
   if(slot===4)step(47,79);
   else step(x<50?43:57,Math.min(94,y+15));
   const finish=()=>{if(token===walkToken&&tab==='fair')enterBooth(stall.id)};
   if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)finish();else walkTimer=setTimeout(finish,560);
  });
  if(slot===4)shop.style.zIndex='5';
  if(full&&slot===2)shop.classList.add('lowerLeft');
  if(full&&slot===3)shop.classList.add('lowerRight');
  shop.style.left=x+'%';shop.style.top=y+'%';shop.setAttribute('aria-label',stall.id==='me'?'自分のカード棚':stall.name+'のカード棚');
  const skin=skinFor(stall.id);
  const sign=el('div','boothSign',stall.id==='me'?'自分の棚':stall.name+'の棚');
  const person=cardImage({img:stall.url,name:stall.name},stall.compact?'boothPerson compactVendor':'boothPerson'),table=el('div','boothTable'),display=el('div','boothDisplay');
  const vendorId=stall.characterId||marketCharacterByUrl.get(stall.url);
  scaleMarketSprite(person,vendorId);
  if(slot===3&&stall.id==='me'&&vendorId==='SCR-072')person.style.translate='0 -13px';
  if(slot===3&&stall.id==='me'&&vendorId==='TN-054')person.style.translate='0 -23px';
  if(marketRaisedVendors.has(vendorId))person.classList.add('raisedVendor');
  for(const l of offers.slice(0,3))display.append(cardImage(l.card,'boothCard'));
  if(!offers.length)display.append(el('span','boothEmpty',stall.id==='me'?'＋ カードを並べる':'売り切れ'));
  const stock=el('div','boothStock',offers.length?offers.length+'枚':stall.id==='me'?'出店準備中':'また来てね');
  if(skin.counter){
   shop.classList.add('counterBooth');
   const wrap=el('div','counterWrap'),art=cardImage({img:skin.art,name:''},'counterArt');
   art.alt='';art.setAttribute('aria-hidden','true');
   const shopOwnerName=ownerName(stall.id),suffix='のショップ',shopName=shopOwnerName+suffix,label=el('div','counterName');
   const chars=Array.from(shopOwnerName),suffixWidth=Array.from(suffix).length*.68;
   const twoLines=chars.length+suffixWidth>10;
   const split=twoLines?Math.min(chars.length,Math.ceil((chars.length+suffixWidth)/2)):chars.length;
   const lines=twoLines?[{name:chars.slice(0,split).join(''),suffix:''},{name:chars.slice(split).join(''),suffix}]:[{name:shopOwnerName,suffix}];
   const longest=Math.max(...lines.map(line=>Array.from(line.name).length+Array.from(line.suffix).length*.68));
   const layout=skin.layout;
   if(layout){
    wrap.style.aspectRatio='80 / '+layout.h;
    wrap.style.setProperty('--counter-card-bottom',(100-layout.cardY)+'%');
    wrap.style.setProperty('--counter-name-top',layout.nameY+'%');
    wrap.style.setProperty('--counter-name-side',((100-layout.nameWidth)/2)+'%');
   }
   const fitWidth=layout?layout.nameWidth-5:54;
   const size=Math.min(twoLines?6.8:11,fitWidth/Math.max(1,longest));
   label.style.fontSize='min('+(twoLines?12:16)+'px,'+size.toFixed(2)+'cqw)';
   label.className='counterName'+(twoLines?' counterNameTwo':'');
   label.title=shopName;label.setAttribute('aria-label',shopName);
   for(const line of lines){
    const row=el('span','counterNameLine');
    if(line.name)row.append(el('span','counterOwnerName',line.name));
    if(line.suffix)row.append(el('span','counterNameSuffix',line.suffix));
    label.append(row);
   }
   display.className='counterCards';wrap.append(art,display,label);shop.append(person,wrap,stock);
  }else{table.append(display);shop.append(sign,setBoothSkin(shop,skin),person,table,stock)}
  const message=stall.away?'留守番営業中':stall.id==='me'?window.MARKET_VENDOR_SPEECH.read():remote(stall.id)?stall.speech||'':sampleVendorSpeech[stall.id];
  if(message){
   const bubble=el('span','vendorSpeech',message);
   shop.append(bubble);shop.setAttribute('aria-label',(stall.id==='me'?'自分のカード棚':stall.name+'のカード棚')+'。'+message);
   const place=()=>{
    placeVendorSpeech(shop,person,bubble,ground);
    if(!full)return;
    bubble.style.translate='none';
    const r=bubble.getBoundingClientRect(),bounds=ground.getBoundingClientRect();
    const obstacles=Array.from(ground.querySelectorAll('.counterWrap,.counterCards,.boothStock,.boothPerson,.vendorSpeech'))
     .filter(n=>!shop.contains(n)&&n.style.visibility!=='hidden').map(n=>n.getBoundingClientRect());
    const dx=[0,-5,5,-10,10,-15,15,-20,20].find(d=>
     r.left+d>=bounds.left+3&&r.right+d<=bounds.right-3&&
     !obstacles.some(b=>r.left+d<b.right+3&&r.right+d>b.left-3&&r.top<b.bottom+3&&r.bottom+5>b.top));
    bubble.style.visibility=dx===undefined?'hidden':'visible';
    if(dx!==undefined)bubble.style.translate=dx+'px 0';
   };speechPositions.push(place);
   person.addEventListener('load',()=>ground.positionVendorSpeech?.(),{once:true});
  }
  ground.append(shop);
 }
 ground.append(player);
 const positionSpeech=()=>{if(full)ground.querySelectorAll('.vendorSpeech').forEach(b=>b.style.visibility='hidden');speechPositions.forEach(place=>place())};
 ground.positionVendorSpeech=positionSpeech;requestAnimationFrame(positionSpeech);
 ground.onclick=e=>{if(e.target.closest?.('button'))return;clearTimeout(walkTimer);walkToken++;const r=ground.getBoundingClientRect();const y=Math.max(15,Math.min(94,(e.clientY-r.top)/r.height*100));
  step(Math.max(43,Math.min(57,(e.clientX-r.left)/r.width*100)),visible.length===5&&y>=34&&y<81?81:y)};
}
let expanded=false;
const modeBar=document.querySelector('.marketOnlineMode'),heading=document.querySelector('.shelfHeading'),collection=modeBar.querySelector('a');
heading.after($('filters'));
function shopLayout(){
 const fair=tab==='fair',mine=tab==='mine',inside=mine||tab==='buy'&&seller;
 document.body.classList.toggle('inShop',!fair);
 const refresh=$('marketOnlineRefresh');
 $('fairBack').hidden=fair;document.querySelector('.wallet').prepend($('fairBack'));$('fairBack').textContent='◀ 青空フリマ';
 if(fair){document.querySelector('.wallet').append(refresh);document.querySelector('.fairTools').append(collection);return}
 heading.append(collection,refresh);
 collection.textContent='🎨 所持';collection.setAttribute('aria-label','所持カード');
 $('toggleSearch').hidden=tab==='history'||tab==='sell';
 $('toggleSearch').setAttribute('aria-expanded',String(expanded));
 $('toggleSearch').textContent=expanded?'閉じる':'🔍'+($('search').value||$('rank').value!=='all'||$('cardKind').value!=='all'||$('sort').value!=='new'?'●':'');
 $('filters').hidden=tab==='history'||(!expanded&&tab!=='sell');$('sellKinds').hidden=tab!=='sell';$('cardKind').hidden=tab==='sell';$('sellKinds').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kind===$('cardKind').value)));
 const front=$('storefront'),quota=$('quota');
 front.hidden=!inside;quota.hidden=!mine;
 if(!quota.hidden){
 if(!online.state.enabled||!online.state.skinReady||!online.state.officialReady){
 quota.replaceChildren(el('small','','出品枠を確認できません。更新して同期してください。'));
 }else{
 const n=online.usage(),max=online.capacity();
 quota.replaceChildren(el('strong','', '陳列中 '+n+'枚　｜　出品上限 '+max+'枚'));
 if(n>=max)quota.append(el('small','','あと'+(n-max+1)+'枚取り下げると新規出品できます'));
 }
 }
 $('shopOwner').textContent=inside?'':({buy:'みんなのカード',history:'売買履歴',sell:'出品する'})[tab];
 if(!inside)return;
 const id=mine?'me':seller,skin=skinFor(id),vendor=activeBooths().find(x=>x.id===id);
 const a=mine?window.SOCIAL_AVATAR.current():vendor;
 const stand=mine?btn('','stand410',()=>$('socialAvatarButton').click()):el('div','stand410');
 if(a?.url)stand.append(cardImage({img:a.url,name:mine?'アバター変更':vendor.name},'keeper410'));
 stand.append(cardImage({img:skin.art,name:skin.name},'counter410'));
 if(mine)stand.append(el('small','','着替え'));
 const info=el('div','sign410'),name=mine?online.state.me?.username:ownerName(id);
 info.append(el('b','',(name?name+'のお店':'自分のお店')+(vendor?.away?'・留守番営業':'')));
 const speech=mine?window.MARKET_VENDOR_SPEECH.read():vendor?.speech;
 if(speech)info.append(el('div','bubble410',speech));
 else info.append(el('small','',skin.name));
 front.replaceChildren(stand,info);
}
$('toggleSearch').onclick=()=>{expanded=!expanded;shopLayout();if(expanded)$('search').focus()};
let target413,display413,frame413;
function paintBalance413(value){
 if(value===target413&&value!=null)return;
 const wallet=$('wallet'),start=display413;
 target413=value;cancelAnimationFrame(frame413);
 const amount=el('span','',f(value)),unit=el('small','','OCTO');
 wallet.replaceChildren(amount,' ',unit);
 wallet.setAttribute('aria-label','所持 '+f(value)+' OCTO');
 display413=value;
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(value)||start===value||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const begin=performance.now();
 function tick(now){
  const t=Math.max(0,Math.min(1,(now-begin)/550));
  display413=Math.round(start+(value-start)*(1-(1-t)**3));
  amount.textContent=f(display413);
  if(t<1)frame413=requestAnimationFrame(tick);
 }
 tick(begin);
}
function render(){updateNews();const me=m.account('me'),list=$('list');paintBalance413(me.wallet);$('marketWalletNotice').textContent=me.error||'';$('marketWalletNotice').hidden=!me.error;$('fairView').hidden=tab!=='fair';$('shopView').hidden=tab==='fair';if(tab==='fair'){shopLayout();collection.textContent='🎨 所持カード';drawFair();return}
list.replaceChildren();list.classList.toggle('showcase',tab!=='history');list.classList.toggle('sellShowcase',tab==='sell');$('ownerTools').hidden=tab==='buy';$('skinButton').hidden=tab!=='mine';$('vendorSpeechButton').hidden=tab!=='mine'&&tab!=='sell';$('addStock').hidden=tab==='sell';$('showHistory').hidden=tab==='history';$('backShelf').hidden=tab==='mine';$('shelfTitle').textContent=({buy:'陳列カード',sell:'棚に並べるカードを選ぶ',mine:'自分の陳列カード',history:'取引履歴'})[tab];shopLayout();$('sort').hidden=tab!=='buy';
if(tab==='sell'){for(const c of m.catalog.filter(c=>me.stock[c.id]>0&&match(c))){const ready=online.state.enabled&&online.state.officialReady&&online.state.walletReady;const b=btn(ready?'出品する':'オンライン同期が必要',ready?'primary':'secondary',()=>online.sellOfficial(c));b.disabled=!ready;list.append(rowCard(c,[['meta','所持 '+me.stock[c.id]+'枚'],['meta',ready?'公式トレカ・1枚ずつ出品できます':(online.state.officialError||'公式カード取引の接続を確認してください。')]],[b]));}if(me.error)list.append(el('p','empty',me.error));}
online.renderShelf(tab,seller,{list,rowCard,btn,match});$('shelfCount').textContent=(tab==='sell'?list.querySelectorAll('.shelfItem').length:list.children.length)+' 件';if(!list.children.length)list.append(el('p','empty','該当するカードはありません。'))}
function changeZone(n){if(tab!=='fair'||n<0||n>=zoneCount())return;clearTimeout(walkTimer);walkToken++;zone=n;drawFair()}
window.addEventListener('storage',e=>{if(e.key==='roten_v1_octo'||e.key==='tf_v1_book'||e.key===null)render();});window.addEventListener('pageshow',()=>render());window.addEventListener('octo-wallet-updated',()=>render());window.addEventListener('official-market-book-updated',()=>render());document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
$('zonePrev').onclick=()=>changeZone(zone-1);$('zoneNext').onclick=()=>changeZone(zone+1);
$('socialAvatarButton').onclick=()=>window.SOCIAL_AVATAR.open(()=>{if(tab==='fair'){clearTimeout(walkTimer);walkToken++;drawFair()}else render();window.MarketShopProfile.avatar().then(()=>tell('アバターをオンラインに反映しました')).catch(e=>tell(e.message+'。更新ボタンで再試行できます。'));});
$('vendorSpeechButton').onclick=()=>window.MARKET_VENDOR_SPEECH.open(value=>{render();tell('ひと言を保存しました');window.MarketShopProfile.save({speech:value}).then(()=>tell('ひと言をオンラインに反映しました')).catch(e=>tell(e.message+'。更新ボタンで再試行できます。'));});
document.fonts?.ready.then(()=>{if(tab==='fair')$('fairGround').positionVendorSpeech?.()});
if(window.ResizeObserver)new ResizeObserver(()=>{if(tab==='fair')$('fairGround').positionVendorSpeech?.()}).observe($('fairGround'));
window.addEventListener('resize',()=>{if(tab==='fair')$('fairGround').positionVendorSpeech?.()});
$('skinButton').onclick=openSkinShop;$('skinClose').onclick=()=>$('skinShop').close();$('fairBack').onclick=()=>go('fair');$('findAll').onclick=()=>{go('buy');expanded=true;shopLayout()};$('ownShop').onclick=()=>enterBooth('me');$('addStock').onclick=()=>go('sell','me');$('showHistory').onclick=()=>go('history','me');$('backShelf').onclick=()=>go('mine','me');$('sellKinds').querySelectorAll('button').forEach(b=>b.onclick=()=>{$('cardKind').value=b.dataset.kind;$('rank').value='all';$('search').value='';render()});$('cardKind').onchange=render;$('rank').onchange=render;$('search').oninput=render;$('sort').onchange=render;online.bind({redraw:()=>{render();if($('skinShop').open)drawSkinShop()},notify:tell,enter:()=>{zone=0;go('fair')}});render();
})();