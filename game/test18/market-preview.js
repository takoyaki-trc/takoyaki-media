(()=>{'use strict';const m=createMarketTest(window.MARKET_CARDS,window.MARKET_SKINS),cards=new Map(m.catalog.map(c=>[c.id,c])),$=id=>document.getElementById(id),f=n=>n.toLocaleString('ja-JP');let tab='fair',pending=false,seller=null,walkTimer=0,walkToken=0;const booths=[{"id":"a","name":"まるさん","url":"https://ul.h3z.jp/6Oah7Clt.png","x":24,"y":27,"color":"rust"},{"id":"b","name":"こむぎさん","url":"https://ul.h3z.jp/VD8XA3M5.png","x":76,"y":27,"color":"blue"},{"id":"c","name":"ななさん","url":"https://ul.h3z.jp/rgQAaYlN.png","x":24,"y":68,"color":"green"},{"id":"d","name":"ぽんさん","url":"https://ul.h3z.jp/ATPXGlod.png","color":"blue","characterId":"TN-056","compact":true},{"id":"e","name":"おもちさん","url":"https://ul.h3z.jp/Tc3YjFfX.png","color":"green"},{"id":"f","name":"そらさん","url":"https://ul.h3z.jp/S7HLjlUL.png","color":"rust","characterId":"TN-055","compact":true},{"id":"me","name":"あなた","url":"https://ul.h3z.jp/bnmEBuVy.png","x":76,"y":68,"color":"gold"}];let zone=0;const online=window.MARKET_ONLINE,PER_ZONE=3;const activeBooths=()=>online.state.enabled?[...booths.filter(x=>x.id!=='me'),...online.booths(window.SOCIAL_AVATAR.current())]:booths;const remote=id=>typeof id==='string'&&id.startsWith('pilot-player-');const ownerName=id=>online.state.enabled&&(id==='me'||remote(id))?online.name(id):m.account(id).name;const zoneCount=()=>Math.max(1,Math.ceil(activeBooths().filter(s=>s.id!=='me').length/PER_ZONE));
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
 const frame=el('div','shelfFrame');frame.append(cardImage(c,'shelfArt'),el('span','shelfRank rank-'+c.rarity,c.rarity));tile.append(frame,el('div','shelfName',c.name));
 const price=lines.find(x=>x[0]==='price'),meta=lines.find(x=>x[0]==='meta');
 if(price){const tag=el('div','shelfPrice');tag.append(el('strong','',price[1].replace(/ OCTO(?: \/ 枚)?$/,'')),el('small','','OCTO'));tile.append(tag)}
 else if(meta&&!c.isCreator)tile.append(el('div','shelfStock',meta[1]));
 if(price&&meta&&!c.isCreator)tile.append(el('div','shelfMeta',meta[1].split(' ・ ').slice(-1)[0]));
 if(c.isCreator){tile.append(el('div','shelfMeta creatorCardType','クリエイターズカード'),el('div','shelfMeta creatorCardAuthor','制作者：'+(c.creator||'不明')));}row.append(tile);return row
}
function dialog(title,detail,fn,card){if(pending)return;pending=true;const d=$('confirm');d.replaceChildren(el('h2','',title),el('p','meta',detail));let qty,price;if(card){qty=el('input');price=el('input');qty.type=price.type='number';qty.min=price.min='1';qty.max=String(Math.min(99,m.account('me').stock[card.id]));qty.value='1';price.step='1';price.placeholder='1枚あたりのOCTO';const q=el('label','','枚数'),p=el('label','','価格（OCTO / 枚）');q.append(qty);p.append(price);d.append(q,p)}const err=el('p','meta',''),actions=el('div','actions');function close(){pending=false;d.close()}actions.append(btn('やめる','secondary',close),btn('確定する','primary',()=>{if(!pending)return;try{const result=fn(qty?.value,price?.value);close();render();tell(result)}catch(e){err.textContent=e.message}}));d.append(err,actions);d.oncancel=()=>{pending=false};d.showModal()}
function resetFilters(){$('rank').value='all';$('search').value='';$('sort').value='new';$('cardKind').value='all'}
function go(next,owner=null){clearTimeout(walkTimer);walkToken++;tab=next;seller=owner;resetFilters();tell('');render();window.scrollTo(0,0)}
function enterBooth(id){go(id==='me'?'mine':'buy',id)}
const skins=new Map(window.MARKET_SKINS.map(s=>[s.id,s])),sampleSkins={a:'takoyaki',b:'machine',c:'cheese',d:'gold',e:'ice',f:'rainbow'};
function skinFor(id){return skins.get(id==='me'?m.skinState().equipped:sampleSkins[id])||skins.get('wood')}
function setBoothSkin(shop,skin){shop.classList.add('skinnedBooth','skin-'+skin.type);shop.style.setProperty('--skin-color',skin.color);shop.style.setProperty('--skin-light',skin.light);shop.style.setProperty('--skin-dark',skin.dark);const pic=cardImage({img:skin.art,name:''},'boothSkinArt');pic.alt='';pic.setAttribute('aria-hidden','true');return pic}
function drawSkinShop(){
 const d=$('skinShop'),owned=m.skinState(),me=m.account('me'),grid=$('skinGrid');$('skinWallet').textContent=f(me.wallet)+' OCTO';$('skinEquipped').textContent='使用中：'+skinFor('me').name;grid.replaceChildren();
 for(const s of window.MARKET_SKINS){const item=el('article','skinChoice'),isOwned=owned.owned.includes(s.id),active=owned.equipped===s.id;item.append(cardImage({img:s.art,name:s.name},'skinThumbnail'),el('h3','',s.name),el('p','skinPrice',s.price?f(s.price)+' OCTO':'初期装備・無料'));
 const button=btn(active?'使用中':isOwned?'着せ替える':'購入する',active?'secondary':'primary',()=>{if(isOwned){m.equipSkin(s.id);render();drawSkinShop();return}d.close();dialog('外観を購入しますか？',s.name+' ／ '+f(s.price)+' OCTO（購入後は何度でも無料で着せ替えできます）',()=>{m.buySkin(s.id);return s.name+' を購入して装備しました！'})});
 button.disabled=active||(!isOwned&&me.wallet<s.price);item.append(button);grid.append(item)}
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
 const visible=allBooths.filter(s=>s.id!=='me').slice(zone*PER_ZONE,(zone+1)*PER_ZONE);visible.push(meBooth);
 // Slightly stagger the four stalls, keeping the middle passage and page edges clear.
 const positions=[{x:23,y:25},{x:77,y:30},{x:25,y:73},{x:75,y:77}];
 for(const [i,stall] of visible.entries()){const slot=stall.id==='me'?3:i,{x,y}=positions[slot];
  const offers=[...(!remote(stall.id)?m.list().filter(l=>l.seller===stall.id).map(l=>({card:cards.get(l.id)})):[]),...(online.state.enabled&&(stall.id==='me'||remote(stall.id))?online.offers(stall.id):[])],shop=btn('','fairBooth booth-'+stall.color,()=>{
   clearTimeout(walkTimer);const token=++walkToken;
   step(x<50?43:57,Math.min(94,y+15));
   const finish=()=>{if(token===walkToken&&tab==='fair')enterBooth(stall.id)};
   if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)finish();else walkTimer=setTimeout(finish,560);
  });
  shop.style.left=x+'%';shop.style.top=y+'%';shop.setAttribute('aria-label',stall.id==='me'?'自分のカード棚':stall.name+'のカード棚');
  const skin=skinFor(stall.id);
  const sign=el('div','boothSign',stall.id==='me'?'自分の棚':stall.name+'の棚');
  const person=cardImage({img:stall.url,name:stall.name},stall.compact?'boothPerson compactVendor':'boothPerson'),table=el('div','boothTable'),display=el('div','boothDisplay');
  const vendorId=stall.characterId||marketCharacterByUrl.get(stall.url);
  scaleMarketSprite(person,vendorId);
  if(marketRaisedVendors.has(vendorId))person.classList.add('raisedVendor');
  for(const l of offers.slice(0,3))display.append(cardImage(l.card,'boothCard'));
  if(!offers.length)display.append(el('span','boothEmpty',stall.id==='me'?'＋ カードを並べる':'売り切れ'));
  const stock=el('div','boothStock',offers.length?offers.length+'種のカード':stall.id==='me'?'出店準備中':'また来てね');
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
  const message=stall.id==='me'?window.MARKET_VENDOR_SPEECH.read():remote(stall.id)?'':sampleVendorSpeech[stall.id];
  if(message){
   const bubble=el('span','vendorSpeech',message);
   shop.append(bubble);shop.setAttribute('aria-label',(stall.id==='me'?'自分のカード棚':stall.name+'のカード棚')+'。'+message);
   const place=()=>placeVendorSpeech(shop,person,bubble,ground);speechPositions.push(place);
   person.addEventListener('load',place,{once:true});
  }
  ground.append(shop);
 }
 ground.append(player);
 const positionSpeech=()=>speechPositions.forEach(place=>place());
 ground.positionVendorSpeech=positionSpeech;requestAnimationFrame(positionSpeech);
 ground.onclick=e=>{if(e.target.closest?.('button'))return;clearTimeout(walkTimer);walkToken++;const r=ground.getBoundingClientRect();step(Math.max(43,Math.min(57,(e.clientX-r.left)/r.width*100)),Math.max(15,Math.min(94,(e.clientY-r.top)/r.height*100)))};
}
function render(){const me=m.account('me'),list=$('list');$('wallet').textContent=f(me.wallet)+' OCTO';$('fairView').hidden=tab!=='fair';$('shopView').hidden=tab==='fair';if(tab==='fair'){drawFair();return}
list.replaceChildren();list.classList.toggle('showcase',tab!=='history');$('shopOwner').textContent=tab==='buy'?(seller?ownerName(seller)+'の棚':'みんなのカード'):'自分の棚';$('ownerTools').hidden=tab==='buy';$('skinButton').hidden=tab!=='mine';$('vendorSpeechButton').hidden=tab!=='mine'&&tab!=='sell';$('skinButton').textContent='外観変更：'+skinFor('me').name;$('addStock').hidden=tab==='sell';$('showHistory').hidden=tab==='history';$('backShelf').hidden=tab==='mine';$('shelfTitle').textContent=({buy:'陳列カード',sell:'棚に並べるカードを選ぶ',mine:'自分の陳列カード',history:'取引履歴'})[tab];$('filters').hidden=tab==='history';$('sort').hidden=tab!=='buy';
if(tab==='buy'){let offers=m.list().filter(l=>l.seller!=='me'&&(!seller||l.seller===seller)&&match(cards.get(l.id)));if($('sort').value==='cheap')offers.sort((a,b)=>a.price-b.price);else if($('sort').value==='expensive')offers.sort((a,b)=>b.price-a.price);else offers.reverse();for(const l of offers){const c=cards.get(l.id),b=btn('購入する','primary',()=>dialog('購入しますか？',c.name+' 1枚 ／ '+f(l.price)+' OCTO',()=>{m.buy('me',l.key);return '購入完了！ '+c.name+' を1枚獲得しました'}));b.disabled=me.wallet<l.price;list.append(rowCard(c,[['meta',m.account(l.seller).name+' ・ 残り '+l.qty+'枚'],['price',f(l.price)+' OCTO']], [b]))}}
else if(tab==='sell'){for(const c of m.catalog.filter(c=>me.stock[c.id]>0&&match(c)))list.append(rowCard(c,[['meta','所持 '+me.stock[c.id]+'枚']],[btn('出品する','primary',()=>dialog(c.name+' を出品','所持 '+me.stock[c.id]+'枚 ／ 出品中はカードを取り置きします。',(q,p)=>{if(!q||!p)throw Error('枚数と価格を入力してください');m.add('me',c.id,Number(p),Number(q));tab='mine';return '出品しました'},c))]))}
else if(tab==='mine'){for(const l of m.list().filter(l=>l.seller==='me'&&match(cards.get(l.id)))){const c=cards.get(l.id);list.append(rowCard(c,[['meta','出品中 '+l.qty+'枚'],['price',f(l.price)+' OCTO / 枚']],[btn('取り消す','secondary',()=>dialog('出品を取り消しますか？','残り '+l.qty+'枚を所持カードに戻します。',()=>{m.cancel('me',l.key);return '取り消しました'})),btn('テスト購入','primary',()=>dialog('テスト購入者が購入します','仮の購入者が1枚購入します。',()=>{m.buy('buyer',l.key);return '売れました！ '+f(l.price)+' OCTO を受け取りました'}))]))}}
else for(const h of m.history().filter(h=>h.buyer==='me'||h.seller==='me'))list.append(rowCard(cards.get(h.id),[['meta',h.buyer==='me'?'購入済み ／ '+m.account(h.seller).name:'販売済み ／ '+m.account(h.buyer).name],['price',(h.buyer==='me'?'−':'+')+f(h.cost)+' OCTO']],[]));
online.renderShelf(tab,seller,{list,rowCard,btn,match});$('shelfCount').textContent=list.children.length+' 件';if(!list.children.length)list.append(el('p','empty','該当するカードはありません。'))}
function changeZone(n){if(tab!=='fair'||n<0||n>=zoneCount())return;clearTimeout(walkTimer);walkToken++;zone=n;drawFair()}
$('zonePrev').onclick=()=>changeZone(zone-1);$('zoneNext').onclick=()=>changeZone(zone+1);
$('socialAvatarButton').onclick=()=>window.SOCIAL_AVATAR.open(()=>{if(tab==='fair'){clearTimeout(walkTimer);walkToken++;drawFair()}});
$('vendorSpeechButton').onclick=()=>window.MARKET_VENDOR_SPEECH.open(()=>{tell('ひと言を保存しました')});
window.addEventListener('resize',()=>{if(tab==='fair')$('fairGround').positionVendorSpeech?.()});
$('skinButton').onclick=openSkinShop;$('skinClose').onclick=()=>$('skinShop').close();$('fairBack').onclick=()=>go('fair');$('findAll').onclick=()=>go('buy');$('ownShop').onclick=()=>enterBooth('me');$('addStock').onclick=()=>go('sell','me');$('showHistory').onclick=()=>go('history','me');$('backShelf').onclick=()=>go('mine','me');$('cardKind').onchange=render;$('rank').onchange=render;$('search').oninput=render;$('sort').onchange=render;online.bind({redraw:render,notify:tell,enter:()=>{zone=0;go('fair')}});render();
})();