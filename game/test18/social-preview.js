(()=>{'use strict';const players=[{"name":"タコにゃん","id":"TN-054","room":"https://ul.h3z.jp/HYd0Zk12.png","url":"https://ul.h3z.jp/bnmEBuVy.png","player":"あなた","key":0},{"name":"人生寄り道タコ民","id":"TN-057","room":"https://ul.h3z.jp/qJ8aMc9l.png","url":"https://ul.h3z.jp/6Oah7Clt.png","player":"まるさん","key":1},{"name":"返し職人タコ民","id":"TN-066","room":"https://ul.h3z.jp/hFvwC4mn.png","url":"https://ul.h3z.jp/VD8XA3M5.png","player":"こむぎさん","key":2},{"name":"防水タコ民","id":"TN-063","room":"https://ul.h3z.jp/HS4caHhd.png","url":"https://ul.h3z.jp/rgQAaYlN.png","player":"ななさん","key":3},{"name":"ナビタコ民","id":"TN-056","room":"https://ul.h3z.jp/gj6Y4sja.png","url":"https://ul.h3z.jp/ATPXGlod.png","player":"ぽんさん","key":4},{"name":"せばだばタコ民","id":"TN-060","room":"https://ul.h3z.jp/Dt3uIlbJ.png","url":"https://ul.h3z.jp/Tc3YjFfX.png","player":"おもちさん","key":5},{"name":"踏破タコ民","id":"TN-055","room":"https://ul.h3z.jp/L45w08Dk.png","url":"https://ul.h3z.jp/S7HLjlUL.png","player":"そらさん","key":6}];
const $=id=>document.getElementById(id),scene=$('scene'),body=$('body'),title=$('title'),notice=$('toast');let mode='plaza',selected=null,guest=null,timer=0,toastTimer=0;
const spots=[[16,42],[84,43],[16,58],[84,59],[15,71],[85,71],[17,64],[17,73],[83,70],[18,48],[83,48],[82,57]];
let localPlazaURL='';
const points=[spots[7],spots[0],spots[1],spots[2],spots[3],spots[4],spots[5]];
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const action=(label,cls,fn)=>{const e=make('button',cls,label);e.type='button';e.onclick=fn;return e};
function toast(t){notice.textContent=t;notice.classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>notice.classList.add('hidden'),2400)}
function heading(t,sub){body.replaceChildren(make('h2','',t),make('p','',sub))}
function tabs(){$('socialAvatarButton').hidden=mode!=='plaza';for(const el of document.querySelectorAll('[data-tab]'))el.setAttribute('aria-current',String(el.dataset.tab===(mode==='visit'?'plaza':mode)))}
function selfPlayer(){const a=window.SOCIAL_AVATAR.current();return {...players[0],name:a.name,id:a.id,url:a.url,room:window.SocialRooms.current().url};}
function nameGold445(el,p){
 let name=p.player;
 if(p.key===0)try{name=JSON.parse(localStorage.getItem('test18_jet_profile_v1')||'null')?.name||localStorage.getItem('test18_auto_name_v444')}catch{}
 if(window.TakoNames444?.rare(name)){
  el.style.setProperty('color','#ffe477','important');el.style.setProperty('background','#48261a','important');
  el.style.cssText+=';border-radius:5px;padding:1px 4px;text-shadow:0 1px 2px #792800;box-shadow:0 0 0 1px #ffc63b';
 }
 return el;
}
function actor(p,cls,x,y){const b=make('button','actor '+cls+(p.key===0?' mine':'')+(['SCR-070','SCR-071','SCR-072'].includes(p.id)?' secretActor':''));b.type='button';b.setAttribute('aria-label',p.player+'の'+p.name);b.style.left=x+'%';if(y!==null)b.style.top=y+'%';const im=make('img');im.alt=p.name;im.src=p.url;im.draggable=false;im.onerror=()=>{im.alt=p.name};b.append(im,nameGold445(make('span','',p.player),p));return b}
function clear(){clearInterval(timer);scene.replaceChildren();body.replaceChildren();$('socialMain').classList.remove('plazaMode');scene.classList.remove('plazaScene');selected=null;guest=null}
function label(t){scene.append(make('div','sceneLabel',t))}
function syncRooms(){return window.SocialRooms.sync().then(()=>{if(mode==="plaza"&&!selected)plaza();else if(mode==="home")room(selfPlayer());else if(mode==="history")history();}).catch(e=>{if(mode==="home"||mode==="plaza")toast(e.message+"。更新で再試行できます。");});}
let zone411=0;
function recent411(p){return p.activeAt>0&&Date.now()-p.activeAt<=21600000}
function directory443(){const cutoff=Date.now()-10*86400000;return window.SocialRooms.players().filter(p=>p.activeAt>cutoff)}
function plazaHeading(){heading("誰かに会いに行こう","🟢 5分以内　🟡 6時間以内のタコ民");const list=directory443();const row=make("div","row");row.append(action("みんなの家（"+list.length+"人）","secondary",roomDirectory),action("更新","secondary",syncRooms));const total=Math.ceil(list.filter(recent411).length/6);
 if(total>1)row.append(action('次の区画 '+(zone411+1)+'/'+total,'secondary',()=>{zone411=(zone411+1)%total;plaza()}));
 body.append(row);}
function roomDirectory(){const existing=document.getElementById("socialRoomDirectory");if(existing?.open)return;if(existing)existing.remove();const d=make("dialog","socialRoomDialog");d.id="socialRoomDirectory";const top=make("div","socialRoomTop"),h=make("h2","","みんなの家");top.append(h,action("×","socialRoomClose",()=>d.close()));d.append(top);const list=directory443();if(!list.length)d.append(make("p","socialRoomHint","ここ10日間に遊んだタコ民の家はまだありません。"));if(list.length){
 const input=make("input"),items=make("div"),nav=make("div","row");
 input.type="search";input.placeholder="名前・タコ民で探す";input.setAttribute("aria-label",input.placeholder);
 input.style.cssText="width:100%;border:1px solid #bd995f;border-radius:8px;padding:8px;font-size:16px;margin:6px 0";
 let page=0;
 function draw(){
 const q=input.value.trim().normalize("NFKC").toLowerCase();
 const hits=list.filter(p=>(p.player+" "+p.name).normalize("NFKC").toLowerCase().includes(q));
 items.replaceChildren();nav.replaceChildren();nav.hidden=hits.length<=5;
 if(!hits.length)items.append(make("p","socialRoomHint","該当する家がありません。"));
 for(const p of hits.slice(page*5,page*5+5)){const b=action("","socialVisitItem",()=>{d.close();room(p)}),img=make("img"),info=make("div");img.src=p.url;img.alt="";info.append(nameGold445(make("b","",p.player),p),make("small","",p.name+" ／ 遊びに行く ›"));b.append(img,info);img.loading="lazy";items.append(b);}
 if(hits.length>5){
 const prev=action("◀ 前へ","secondary",()=>{page--;draw()}),next=action("次へ ▶","secondary",()=>{page++;draw()});
 prev.disabled=page===0;next.disabled=(page+1)*5>=hits.length;
 nav.append(prev,make("b","",(page+1)+" / "+Math.ceil(hits.length/5)),next);
 }
 }
 input.oninput=()=>{page=0;draw()};d.append(input,nav,items);draw();
 }
 document.body.append(d);d.showModal();}
function plaza(){
 clear();mode='plaza';title.textContent='タコ民交流広場';tabs();$('socialMain').classList.add('plazaMode');scene.classList.add('plazaScene');
 const map=make('div','plazaMap'),art=make('img','plazaImage');art.alt='交流広場の背景';art.draggable=false;map.append(art);scene.append(map);
 const missing=make('div','plazaMissing hidden'),message=make('p','','背景画像を読み込めませんでした'),picker=make('input','');picker.type='file';picker.accept='image/png,image/webp,image/jpeg';picker.setAttribute('aria-label','背景画像を選択');missing.append(message,picker);map.append(missing);
 art.onload=()=>{missing.classList.add('hidden');art.classList.remove('hidden');map.classList.add('plazaReady')};
 art.onerror=()=>{art.classList.add('hidden');map.classList.remove('plazaReady');missing.classList.remove('hidden')};
 picker.onchange=()=>{const f=picker.files?.[0];if(!f||!/^image\//.test(f.type))return;if(localPlazaURL)URL.revokeObjectURL(localPlazaURL);localPlazaURL=URL.createObjectURL(f);art.src=localPlazaURL};
 art.src=localPlazaURL||'./social-plaza-bg.webp?v=29';
 const shop=make('button','plazaShop','トレカ販売所');shop.type='button';shop.onclick=e=>{e.stopPropagation();location.href='./market-preview.html?v=491'};map.append(shop);map.append(window.PlazaTower.create(toast),window.PlazaStatue.create(),window.PlazaQuests.create());
 const actual=window.SocialRooms.players().filter(recent411);if(zone411*6>=actual.length)zone411=0;
 const guides=window.SOCIAL_AVATAR.catalog().filter(a=>/^SCR-07[012]$/.test(a.id)&&a.url).map((a,i)=>({...players[i+1],id:a.id,url:a.url,name:a.name,player:a.name}));
 const plazaPlayers=[selfPlayer(),...(actual.length?actual.slice(zone411*6,zone411*6+6):guides)];
 const nodes=plazaPlayers.map((p,i)=>{const node=actor(p,'',...points[i]);if(p.online)node.querySelector('span').prepend(Date.now()-p.activeAt<=300000?'🟢 ':'🟡 ');node.onclick=e=>{e.stopPropagation();choose(p,node,nodes)};map.append(node);return node});
 scene.onclick=e=>{if(mode!=='plaza'||e.target.closest?.('.plazaMissing,button,input'))return;const r=map.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;if(x<9||x>91||y<40||y>74||(x>27&&x<73))return;nodes[0].style.left=x+'%';nodes[0].style.top=y+'%'};
 plazaHeading();
 let tick=0;timer=setInterval(()=>{if(mode!=='plaza'||actual.length||nodes.length<2)return;tick++;const i=1+tick%(nodes.length-1);if(selected?.key===i)return;const [x,y]=spots[(tick*3+i)%spots.length];nodes[i].style.left=x+'%';nodes[i].style.top=y+'%'},3300)
}
function choose(p,node,nodes){selected=p;nodes.forEach(n=>n.classList.toggle('selected',n===node));heading(p.player,p.name+(p.key===0?' ／ 自分のタコ民':p.online?' ／ 公開プロフィール':' ／ 広場の案内役'));const row=make('div','row');row.append(action(p.key===0?'マイホームへ':'家に遊びに行く','primary',()=>room(p.key===0?players[0]:p)),action('閉じる','secondary',()=>{selected=null;nodes.forEach(n=>n.classList.remove('selected'));plazaHeading()}));body.append(row)}
function room(p){if(p.key===0)p=selfPlayer();clear();mode=p.key===0?'home':'visit';guest=p;title.textContent=p.key===0?'マイホーム':p.player+'の家';tabs();scene.onclick=null;const a=make('div','art room-art'),im=make('img');im.src=p.room;im.alt=title.textContent;a.append(im);scene.append(a);if(p.key!==0&&!p.online)label('広場の案内役');
const mine=actor(selfPlayer(),'roomActor',p.key===0?50:28,null);scene.append(mine);const host=p.key===0?null:actor(p,'roomActor',70,null);if(host)scene.append(host);
const bubble=make('div','bubble',p.key===0?'今日は誰に会いに行こう？':'遊びに来てくれてありがとう！');scene.append(bubble);
if(p.key===0){heading('おかえりなさい！','ここはみんなを迎えるマイホーム。模様替えは無料で、育成ルームの家賃は変わりません。');const row=make('div','row');row.append(action('模様替え','primary',()=>window.SocialRooms.open(()=>{room(selfPlayer());syncRooms()})),action('交流広場へ','secondary',()=>{plaza();syncRooms()}));body.append(make('p','socialRoomCurrent','内装：'+window.SocialRooms.current().name),row);if(window.SocialRooms.status())body.append(make('p','hint','オンライン保存未確認。広場の更新で再試行できます。'));window.SocialInteractions.home(body,scene,mine,toast);return}
heading('こんにちは！',p.online?'留守中でもスタンプや手土産を届けられます。':p.player+'に話しかけてみよう！');
window.SocialInteractions.visit(body,p,scene,mine,host,bubble,toast);
const buttons=make('div','row');buttons.style.marginTop='7px';buttons.append(action('広場に戻る','primary',()=>{plaza();syncRooms()}));body.append(buttons)
}
function history(){clear();mode='history';title.textContent='交流の記録';tabs();scene.onclick=null;const e=make('div','art room-art'),im=make('img');im.src=selfPlayer().room;im.alt='マイホーム';e.append(im);scene.append(e);const mine=actor(selfPlayer(),'roomActor',50,null);scene.append(mine);label('マイホーム');
heading('交流の記録','届いたお知らせと自分が行った交流を確認できます。');window.SocialInteractions.history(body,scene,mine,toast)}
$('socialAvatarButton').onclick=()=>window.SOCIAL_AVATAR.open(()=>{plaza();syncRooms();window.MarketShopProfile.avatar().catch(()=>{});});
$('marketLink').onclick=()=>{location.href='./market-preview.html?v=491'};
$('back').onclick=()=>{if(mode==='plaza')room(selfPlayer());else{plaza();syncRooms()}};for(const el of document.querySelectorAll('[data-tab]'))el.onclick=()=>{if(el.dataset.tab==='plaza'){plaza();syncRooms()}else if(el.dataset.tab==='home')room(selfPlayer());else history()};window.PlazaQuests.openDirectory=()=>{if(mode!=='plaza')plaza();roomDirectory()};plaza();syncRooms();if(location.hash==='#quests')window.PlazaQuests.open();
function refreshPlaza(){
 if(!document.hidden&&mode==='plaza'&&!document.querySelector('dialog[open]')){
 if(selected?.online&&!recent411(selected))selected=null;
 if(!selected)syncRooms();
 }
}
$('socialMain').addEventListener('profileSaved446',()=>{
 if(mode==='plaza'){
  if(!selected)plaza();
  toast('名前を保存しました');
  syncRooms();
 }
});
setInterval(refreshPlaza,60000);
document.addEventListener('visibilitychange',refreshPlaza);
})();