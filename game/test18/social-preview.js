(()=>{'use strict';const players=[{"name":"タコにゃん","id":"TN-054","room":"https://ul.h3z.jp/HYd0Zk12.png","url":"https://ul.h3z.jp/bnmEBuVy.png","player":"あなた","key":0},{"name":"人生寄り道タコ民","id":"TN-057","room":"https://ul.h3z.jp/qJ8aMc9l.png","url":"https://ul.h3z.jp/6Oah7Clt.png","player":"まるさん","key":1},{"name":"返し職人タコ民","id":"TN-066","room":"https://ul.h3z.jp/hFvwC4mn.png","url":"https://ul.h3z.jp/VD8XA3M5.png","player":"こむぎさん","key":2},{"name":"防水タコ民","id":"TN-063","room":"https://ul.h3z.jp/HS4caHhd.png","url":"https://ul.h3z.jp/rgQAaYlN.png","player":"ななさん","key":3},{"name":"ナビタコ民","id":"TN-056","room":"https://ul.h3z.jp/gj6Y4sja.png","url":"https://ul.h3z.jp/ATPXGlod.png","player":"ぽんさん","key":4},{"name":"せばだばタコ民","id":"TN-060","room":"https://ul.h3z.jp/Dt3uIlbJ.png","url":"https://ul.h3z.jp/Tc3YjFfX.png","player":"おもちさん","key":5},{"name":"踏破タコ民","id":"TN-055","room":"https://ul.h3z.jp/L45w08Dk.png","url":"https://ul.h3z.jp/S7HLjlUL.png","player":"そらさん","key":6}];
const $=id=>document.getElementById(id),scene=$('scene'),body=$('body'),title=$('title'),notice=$('toast');let mode='plaza',selected=null,guest=null,timer=0,toastTimer=0;const records=[],stamped=new Set(),gifted=new Set();
const spots=[[29,42],[71,43],[23,58],[75,59],[49,48],[52,71],[39,61],[30,72],[66,70],[18,48],[83,48],[51,57]];
let localPlazaURL='';
const points=[spots[7],spots[0],spots[1],spots[2],spots[3],spots[4],spots[5]];
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const action=(label,cls,fn)=>{const e=make('button',cls,label);e.type='button';e.onclick=fn;return e};
function toast(t){notice.textContent=t;notice.classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>notice.classList.add('hidden'),2400)}
function heading(t,sub){body.replaceChildren(make('h2','',t),make('p','',sub))}
function tabs(){$('socialAvatarButton').hidden=mode!=='plaza';for(const el of document.querySelectorAll('[data-tab]'))el.setAttribute('aria-current',String(el.dataset.tab===(mode==='visit'?'plaza':mode)))}
function selfPlayer(){const a=window.SOCIAL_AVATAR.current();return {...players[0],name:a.name,id:a.id,url:a.url};}
function actor(p,cls,x,y){const b=make('button','actor '+cls+(p.key===0?' mine':''));b.type='button';b.setAttribute('aria-label',p.player+'の'+p.name);b.style.left=x+'%';if(y!==null)b.style.top=y+'%';const im=make('img');im.alt=p.name;im.src=p.url;im.draggable=false;im.onerror=()=>{im.alt=p.name};b.append(im,make('span','',p.player));return b}
function clear(){clearInterval(timer);scene.replaceChildren();body.replaceChildren();$('socialMain').classList.remove('plazaMode');scene.classList.remove('plazaScene');selected=null;guest=null}
function label(t){scene.append(make('div','sceneLabel',t))}
function plaza(){
 clear();mode='plaza';title.textContent='タコ民交流広場';tabs();$('socialMain').classList.add('plazaMode');scene.classList.add('plazaScene');
 const map=make('div','plazaMap'),art=make('img','plazaImage');art.alt='交流広場の背景';art.draggable=false;map.append(art);scene.append(map);
 const missing=make('div','plazaMissing hidden'),message=make('p','','背景画像を読み込めませんでした'),picker=make('input','');picker.type='file';picker.accept='image/png,image/webp,image/jpeg';picker.setAttribute('aria-label','背景画像を選択');missing.append(message,picker);map.append(missing);
 art.onload=()=>{missing.classList.add('hidden');art.classList.remove('hidden');map.classList.add('plazaReady')};
 art.onerror=()=>{art.classList.add('hidden');map.classList.remove('plazaReady');missing.classList.remove('hidden')};
 picker.onchange=()=>{const f=picker.files?.[0];if(!f||!/^image\//.test(f.type))return;if(localPlazaURL)URL.revokeObjectURL(localPlazaURL);localPlazaURL=URL.createObjectURL(f);art.src=localPlazaURL};
 art.src=localPlazaURL||'./social-plaza-bg.webp?v=28';
 const shop=make('button','plazaShop','トレカ販売所');shop.type='button';shop.onclick=e=>{e.stopPropagation();location.href='./market-preview.html?v=45'};map.append(shop);
 const plazaPlayers=players.map(p=>p.key===0?selfPlayer():p);
 const nodes=plazaPlayers.map((p,i)=>{const node=actor(p,'',...points[i]);node.onclick=e=>{e.stopPropagation();choose(p,node,nodes)};map.append(node);return node});
 scene.onclick=e=>{if(mode!=='plaza'||e.target.closest?.('.plazaMissing,button,input'))return;const r=map.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;if(x<16||x>84||y<40||y>74)return;nodes[0].style.left=x+'%';nodes[0].style.top=y+'%'};
 heading('誰かに会いに行こう','タコ民をタップしてお部屋へ。');
 let tick=0;timer=setInterval(()=>{if(mode!=='plaza')return;tick++;const i=1+tick%6;if(selected?.key===i)return;const [x,y]=spots[(tick*3+i)%spots.length];nodes[i].style.left=x+'%';nodes[i].style.top=y+'%'},3300)
}
function choose(p,node,nodes){selected=p;nodes.forEach(n=>n.classList.toggle('selected',n===node));heading(p.player,p.name+(p.key===0?' ／ 自分のタコ民':' ／ サンプルプレイヤー'));const row=make('div','row');row.append(action(p.key===0?'自分のお部屋へ':'お部屋に遊びに行く','primary',()=>room(p.key===0?players[0]:p)),action('閉じる','secondary',()=>{selected=null;nodes.forEach(n=>n.classList.remove('selected'));heading('誰かに会いに行こう','気になるタコ民をタップ。')}));body.append(row)}
function room(p){clear();mode=p.key===0?'home':'visit';guest=p;title.textContent=p.key===0?'自分のお部屋':p.player+'のお部屋';tabs();scene.onclick=null;const a=make('div','art room-art'),im=make('img');im.src=p.room;im.alt='お部屋';a.append(im);scene.append(a);label('交流テスト');
const mine=actor(selfPlayer(),'roomActor',p.key===0?50:28,null);scene.append(mine);if(p.key!==0)scene.append(actor(p,'roomActor',70,null));
const bubble=make('div','bubble',p.key===0?'今日は誰に会いに行こう？':'遊びに来てくれてありがとう！');scene.append(bubble);
if(p.key===0){heading('お部屋でひと休み','交流は育成週数・能力値・OCTOに影響しません。');body.append(action('交流広場へ','primary',plaza));return}
records.unshift(p.player+'のお部屋を訪問');heading('こんにちは！','スタンプや手土産を残していこう。');const row=make('div','stamps');for(const st of ['😊 こんにちは','❤️ いいお部屋','👏 また来るね'])row.append(action(st,'stamp',()=>{if(stamped.has(p.key)){toast('このお部屋にはスタンプ済みです');return}stamped.add(p.key);records.unshift(p.player+'に「'+st+'」');bubble.textContent=st+'！';toast('スタンプを残しました（テスト）');row.querySelectorAll('button').forEach(b=>b.disabled=true)}));if(stamped.has(p.key))row.querySelectorAll('button').forEach(b=>b.disabled=true);body.append(row);
const buttons=make('div','row');buttons.style.marginTop='7px';const gift=action(gifted.has(p.key)?'手土産 済み':'🐙 手土産を渡す','secondary',()=>{if(gifted.has(p.key))return;gifted.add(p.key);records.unshift(p.player+'にたこ焼きの手土産');gift.textContent='手土産 済み';gift.disabled=true;bubble.textContent='たこ焼きありがとう！';toast('手土産を渡しました（テスト）')});gift.disabled=gifted.has(p.key);buttons.append(gift,action('広場に戻る','primary',plaza));body.append(buttons)
}
function history(){clear();mode='history';title.textContent='交流の記録';tabs();scene.onclick=null;const e=make('div','art room-art'),im=make('img');im.src=players[0].room;im.alt='自分のお部屋';e.append(im);scene.append(e);scene.append(actor(selfPlayer(),'roomActor',50,null));label('自分のお部屋');
heading('今日の交流','このテストでの訪問・スタンプ・手土産の記録。');if(records.length){const l=make('ul','history');records.slice(0,6).forEach(t=>l.append(make('li','',t)));body.append(l)}else body.append(make('p','hint','まだ交流の記録はありません。'));body.append(make('p','hint','他の人からの訪問履歴はオンライン接続後に対応予定。'))}
$('socialAvatarButton').onclick=()=>window.SOCIAL_AVATAR.open(()=>{plaza();window.MarketShopProfile.avatar().catch(()=>{});});
$('marketLink').onclick=()=>{location.href='./market-preview.html?v=45'};
$('back').onclick=()=>{if(mode==='plaza')room(players[0]);else plaza()};for(const el of document.querySelectorAll('[data-tab]'))el.onclick=()=>{if(el.dataset.tab==='plaza')plaza();else if(el.dataset.tab==='home')room(players[0]);else history()};plaza();
})();