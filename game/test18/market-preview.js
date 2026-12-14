(()=>{'use strict';const m=createMarketTest(window.MARKET_CARDS),cards=new Map(m.catalog.map(c=>[c.id,c])),$=id=>document.getElementById(id),f=n=>n.toLocaleString('ja-JP');let tab='buy',pending=false;
const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x},btn=(txt,cls,fn)=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b},tell=s=>$('status').textContent=s;
function match(c){const r=$('rank').value,q=$('search').value.trim().toLowerCase();return(r==='all'||c.rarity===r)&&(!q||(c.id+' '+c.name).toLowerCase().includes(q))}
function historyRow(c,lines,buttons){const row=el('article','cardRow'),img=el('img','cardArt'),info=el('div','info'),actions=el('div','actions');img.src=c.img;img.alt=c.name;img.loading='lazy';info.append(el('small','rank rank-'+c.rarity,c.id+'　'+c.rarity),el('h3','',c.name));lines.forEach(([cls,txt])=>info.append(el('p',cls,txt)));actions.append(...buttons);info.append(actions);row.append(img,info);return row}
function cardImage(c,cls){const img=el('img',cls);img.src=c.img;img.alt=c.name;img.loading='lazy';img.decoding='async';return img}
function showCard(c,lines,buttons){
 const d=$('cardDetail');if(d.open)return;
 d.replaceChildren();
 const top=el('div','detailTop');top.append(el('small','rank rank-'+c.rarity,c.id+'　'+c.rarity),btn('×','detailClose',()=>d.close()));d.append(top,cardImage(c,'detailArt'),el('h2','detailName',c.name));
 lines.forEach(([cls,txt])=>d.append(el('p',cls,txt)));
 const actions=el('div','actions');for(const b of buttons){const run=b.onclick;b.onclick=()=>{d.close();run()};actions.append(b)}
 if(actions.children.length)d.append(actions);d.append(btn('ショーケースに戻る','secondary detailBack',()=>d.close()));d.showModal()
}
function rowCard(c,lines,buttons){
 if(tab==='history')return historyRow(c,lines,buttons);
 const row=el('article','shelfItem'),tile=btn('','shelfTile',()=>showCard(c,lines,buttons));
 tile.setAttribute('aria-label',c.name+' '+c.rarity+' '+lines.map(x=>x[1]).join(' ')+' の詳細');
 const frame=el('div','shelfFrame');frame.append(cardImage(c,'shelfArt'),el('span','shelfRank rank-'+c.rarity,c.rarity));tile.append(frame,el('div','shelfName',c.name));
 const price=lines.find(x=>x[0]==='price'),meta=lines.find(x=>x[0]==='meta');
 if(price){const tag=el('div','shelfPrice');tag.append(el('strong','',price[1].replace(/ OCTO(?: \/ 枚)?$/,'')),el('small','','OCTO'));tile.append(tag)}
 else if(meta)tile.append(el('div','shelfStock',meta[1]));
 if(price&&meta)tile.append(el('div','shelfMeta',meta[1].split(' ・ ').slice(-1)[0]));
 row.append(tile);return row
}
function dialog(title,detail,fn,card){if(pending)return;pending=true;const d=$('confirm');d.replaceChildren(el('h2','',title),el('p','meta',detail));let qty,price;if(card){qty=el('input');price=el('input');qty.type=price.type='number';qty.min=price.min='1';qty.max=String(Math.min(99,m.account('me').stock[card.id]));qty.value='1';price.step='1';price.placeholder='1枚あたりのOCTO';const q=el('label','','枚数'),p=el('label','','価格（OCTO / 枚）');q.append(qty);p.append(price);d.append(q,p)}const err=el('p','meta',''),actions=el('div','actions');function close(){pending=false;d.close()}actions.append(btn('やめる','secondary',close),btn('確定する','primary',()=>{if(!pending)return;try{const result=fn(qty?.value,price?.value);close();render();tell(result)}catch(e){err.textContent=e.message}}));d.append(err,actions);d.oncancel=()=>{pending=false};d.showModal()}
function render(){const me=m.account('me'),list=$('list');$('wallet').textContent=f(me.wallet)+' OCTO';list.replaceChildren();list.classList.toggle('showcase',tab!=='history');$('shelfTitle').textContent=({buy:'カードショーケース',sell:'所持カード',mine:'出品中のカード',history:'取引履歴'})[tab];document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===tab)));$('filters').hidden=tab==='history';$('sort').hidden=tab!=='buy';
if(tab==='buy'){let offers=m.list().filter(l=>l.seller!=='me'&&match(cards.get(l.id)));if($('sort').value==='cheap')offers.sort((a,b)=>a.price-b.price);else if($('sort').value==='expensive')offers.sort((a,b)=>b.price-a.price);else offers.reverse();for(const l of offers){const c=cards.get(l.id),b=btn('購入する','primary',()=>dialog('購入しますか？',c.name+' 1枚 ／ '+f(l.price)+' OCTO',()=>{m.buy('me',l.key);return '購入完了！ '+c.name+' を1枚獲得しました'}));b.disabled=me.wallet<l.price;list.append(rowCard(c,[['meta',m.account(l.seller).name+' ・ 残り '+l.qty+'枚'],['price',f(l.price)+' OCTO']], [b]))}}
else if(tab==='sell'){for(const c of m.catalog.filter(c=>me.stock[c.id]>0&&match(c)))list.append(rowCard(c,[['meta','所持 '+me.stock[c.id]+'枚']],[btn('出品する','primary',()=>dialog(c.name+' を出品','所持 '+me.stock[c.id]+'枚 ／ 出品中はカードを取り置きします。',(q,p)=>{if(!q||!p)throw Error('枚数と価格を入力してください');m.add('me',c.id,Number(p),Number(q));tab='mine';return '出品しました'},c))]))}
else if(tab==='mine'){for(const l of m.list().filter(l=>l.seller==='me'&&match(cards.get(l.id)))){const c=cards.get(l.id);list.append(rowCard(c,[['meta','出品中 '+l.qty+'枚'],['price',f(l.price)+' OCTO / 枚']],[btn('取り消す','secondary',()=>dialog('出品を取り消しますか？','残り '+l.qty+'枚を所持カードに戻します。',()=>{m.cancel('me',l.key);return '取り消しました'})),btn('テスト購入','primary',()=>dialog('テスト購入者が購入します','仮の購入者が1枚購入します。',()=>{m.buy('buyer',l.key);return '売れました！ '+f(l.price)+' OCTO を受け取りました'}))]))}}
else for(const h of m.history().filter(h=>h.buyer==='me'||h.seller==='me'))list.append(rowCard(cards.get(h.id),[['meta',h.buyer==='me'?'購入済み ／ '+m.account(h.seller).name:'販売済み ／ '+m.account(h.buyer).name],['price',(h.buyer==='me'?'−':'+')+f(h.cost)+' OCTO']],[]));
$('shelfCount').textContent=list.children.length+' 件';if(!list.children.length)list.append(el('p','empty','該当するカードはありません。'))}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render()});$('rank').onchange=render;$('search').oninput=render;$('sort').onchange=render;render();
})();