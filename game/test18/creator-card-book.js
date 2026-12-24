/* Shared creator-card ownership view; independent of career save and OCTO. */
(function(){
 "use strict";
 const API="https://takomin-chronicle-api.japan47pixel.workers.dev",SESSION="takomin_creator_session_v1",DEVICE="takomin_creator_device_v1";
 const valid=t=>typeof t==="string"&&/^[a-f0-9]{64}$/.test(t);
 let connecting=null;
 function get(){try{const old=sessionStorage.getItem(SESSION),t=localStorage.getItem(DEVICE);return valid(t)?t:valid(old)?old:"";}catch{return "";}}
 function set(t){if(!valid(t))throw Error("端末キーが不正");localStorage.setItem(DEVICE,t);}
 // Never discard a durable identity on a transient error.
 function clear(){try{sessionStorage.removeItem(SESSION);}catch{}}
 async function request(path,t=get()){if(!t)throw Error("オンライン未接続");const r=await fetch(API+path,{cache:"no-store",headers:{Authorization:"Bearer "+t}});if(!r.ok)throw Error("オンライン所有情報を確認できません");return r.json();}
 const normal444=["二度寝","三度寝","寝坊常習","早寝遅起き","布団の守護者","夢の続き","寝癖爆発","枕持参","目覚まし無視","あと五分","寝落ち","寝言で優勝","半目","すでに眠い","こたつ在住","毛布の中","熟睡中","朝に弱い","夜更かし担当","昼寝のプロ","寝返り名人","起きたら夜","寝ぐせ芸術家","夢では社長","ベッドと親友","休日だけ早起き","大あくび","寝たふり","低反発","起床失敗","生焼け","ソース不足","マヨ増し","爪楊枝二刀流","外カリ中無職","鉄板育ち","青のり前歯","カリトロ","焼きすぎ","追いマヨ","ソースまみれ","具だくさん","紅しょうが派","天かす大盛り","かつお節踊る","ひっくり返し隊","半回転","焼き待ち","最後の一個","舟皿の主","湯気の中","猫舌注意","塩派","素焼き","焦げ目担当","形は自由","まん丸希望","中身は秘密","ほぼソース","タコ抜き","自称レジェンド","実質無敵","元ラスボス","地元では有名","伝説の一般人","課金したつもり","世界ランク圏外","村一番","自称天才","町内最速","見習い勇者","隠れボス","裏の裏ボス","主役の隣","通りすがりの王","静かなる凡人","自宅の王様","名誉村人","未来の大物","非公認大使","永遠の新人","暫定一位","一日署長","町内会長代理","影の主役","隣の英雄","だいたい正解","一瞬だけ最強","自称古参","無冠の帝王","家賃滞納","残高3オクト","タコロト頼み","給料日前","一攫千金待ち","財布が軽い","小銭の王","貯金箱空っぽ","値引き待ち","ポイント命","半額ハンター","節約中","おつり待ち","一文無し","夢は億万長者","へそくり捜索中","家賃と激闘","レシート長め","値札二度見","無駄遣い名人","おごられ上手","財布忘れた","小銭じゃらじゃら","貯金は明日から","特売日だけ本気","当選祈願","懐に北風","つもり貯金","予算オーバー","家賃で即溶け","明日から本気","一生準備中","帰る気満々","記憶にございません","忘れ物の天才","靴下片方","鍵どこ","メガネは頭","方向音痴","迷子のプロ","逆走中","右と左が逆","改札で停止","電車乗り過ごし","忘れた頃に登場","常に小走り","待ち合わせ昨日","ドアは押す派","傘が裏返る","段差につまずく","買い物メモ忘れ","二度見常習","イヤホン絡まる","充電残り1%","電波一本","誤字脱字","既読の達人","返信は来世","探し物は手の中","落とし物係","おかわり希望","腹八分失敗","大盛り無料","別腹完備","夜食の鬼","プリンは飲み物","唐揚げ優先","つまみ食い","異常に早食い","おやつは主食","お箸忘れた","ごはん待ち","味見で満腹","麺固め","スープ完飲","おにぎり二刀流","具はおまかせ","冷蔵庫巡回中","お弁当目当て","食後にごはん","常に空腹","デザート先行","もちもち","おなか鳴った","おいしい係","ドリンクバー常駐","目玉焼き両面派","たれ多め","ほぼ満腹","おやつ警備員","防衛戦見学","JET免許仮免","逆噴射","燃料切れ","離陸待ち","着地失敗","安全運転","低空飛行","風まかせ","気球追跡中","必殺技不発","ボスと顔見知り","回避全振り","素振り千回","防御力ゼロ","レベル上げ中","序盤の壁","連打の達人","チュートリアル中","セーブ忘れた","復活待ち","勝利の予感","練習では無敵","本番に弱い","逃げ足自慢","回復薬温存","作戦会議中","盾を忘れた","夜勤の勇者","守られたい","カード沼","開封の儀","レア待ち","指紋厳禁","スリーブ二重","図鑑あと一枚","交換希望","フリマ巡回","値切り名人","店番サボり中","看板だけ豪華","在庫一点","閉店セール中","おまけに弱い","絵心迷子","画伯見習い","下書きが本番","消しゴム職人","白紙の天才","丸しか描けない","落書き番長","一筆入魂","直筆サイン練習中","余白の魔術師","虹色狙い","箔押し希望","開封前がピーク","ダブりの神","コレクター予備軍","推し活中","函館山帰り","五稜郭で迷子","朝市で寝坊","夜景に夢中","坂道で息切れ","市電待ち","イカよりタコ","海風直撃","温泉で長湯","雪かき当番","ブーツ片方","冬でも半袖","吹雪に強い","春待ち","夏バテ気味","秋だけ本気","雨男かも","晴れ祈願","向かい風強め","追い風待ち","霧の中","波に乗れない","砂浜で迷子","旅の途中","遠足前夜","お土産忘れた","地図が逆","駅弁目当て","ご当地気取り","近所を冒険","だいたい元気","今日も定時","休憩中","日曜の使者","月曜が怖い","金曜の王者","お先に失礼","無言の圧","拍手担当","後方腕組み","見てるだけ","褒めて伸びる","まさかの本人","説明書未読","ほぼ完成","たぶん大丈夫","笑う門番","流れで参加","人見知り全開","口笛へたくそ","じゃんけん全敗","あっち向いて勝ち","くしゃみ待ち","筋肉痛確定","ポーズだけ完璧","何かの会長","名前は仮","伸びしろ無限","いつの間にかいた","なんとかなる"],rare444=["運営じゃない","本物の偽物","選ばれし無名","名付けを拒否した","たこ焼きの中の人"];
 function alias444(id){
  const hex=id.replace(/^pilot-player-/,"").replace(/-/g,"");
  if(!/^[0-9a-f]{32,64}$/i.test(hex))return "タコ民";
  const list=parseInt(hex.slice(0,8),16)%100===0?rare444:normal444;
  return list[parseInt(hex.slice(8,16),16)%list.length]+"タコ民";
 }
 function display444(name,id){return (!name?.trim()||name==="タコ民")&&id?alias444(id):name}
 const autoKey444="test18_auto_name_v444";
 async function auto444(){
  const old=localStorage.getItem(autoKey444);if(old)return old;
  const t=get(),seed=t?await hash(t):Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join("");
  const name=localStorage.getItem(autoKey444)||alias444(seed);
  localStorage.setItem(autoKey444,name);return name;
 }
 function draw445(size){
  const u=new Uint32Array(1),limit=Math.floor(4294967296/size)*size;
  do{crypto.getRandomValues(u)}while(u[0]>=limit);
  return u[0]%size;
 }
 const pick445=list=>list[draw445(list.length)]+"タコ民";
 window.TakoNames444={auto:auto444,display:display444,
  roll:()=>pick445(draw445(100)===0?rare444:normal444),
  preview:()=>pick445(normal444),rare:name=>rare444.some(x=>x+"タコ民"===name)
 };
 async function ensure(){
  if(connecting)return connecting;
  connecting=(async()=>{
   let t=get();if(!t)t=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,"0")).join("");
   set(t); // persist before server call, so retry cannot mint a second account
   const profile=JSON.parse(localStorage.getItem("test18_jet_profile_v1")||"null");
   const name=profile?.name?.trim()||await auto444();
   const rename=localStorage.getItem("test18_rename444")===name&&!!profile?.name;
   const response=await fetch(API+"/pilot/device",{method:"POST",cache:"no-store",headers:{Authorization:"Bearer "+t,"Content-Type":"application/json"},body:JSON.stringify({name,rename})});
   let x;try{x=await response.json();}catch{throw Error("オンライン接続に失敗しました");}
   if(!response.ok||!x.test||!x.player)throw Error(x.error||"オンライン接続に失敗しました");if(rename&&x.player.username===name&&localStorage.getItem("test18_rename444")===name)localStorage.removeItem("test18_rename444");
   x.player.username=display444(x.player.username,x.player.player_id);
   return {token:t,player:x.player};
  })().finally(()=>{connecting=null;});
  return connecting;
 }
 const hash=async v=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",typeof v==="string"?new TextEncoder().encode(v):v)),n=>n.toString(16).padStart(2,"0")).join("");
 async function cloudId(c,player){const s=c.image;if(typeof s!=="string"||!s.startsWith("data:image/jpeg;base64,"))return "";return "pilot-card-"+await hash(player+":"+await hash(Uint8Array.from(atob(s.slice("data:image/jpeg;base64,".length)),ch=>ch.charCodeAt(0))));}
 async function unregistered(cards,player,created){const ids=new Set(created.map(c=>c.card_id));const keep=[];for(const c of cards){try{if(!ids.has(await cloudId(c,player)))keep.push(c);}catch{}}return keep;}
 function profileName(){return window.TakominCollection?.profileName?.()||"タコ民";}
 function cardNumber(c){const n=c.creation_number||c.cardMeta?.number||"";return /^(?:CC-\d{8}-(?:\d{3,8}|T\d{13})|OC-\d{5})$/.test(n)?n:"";}
 function cardDate(c){const value=c.produced_at||c.createdAt;if(!value||!Number.isFinite(Date.parse(value)))return "";return new Date(Date.parse(value)+9*3600000).toISOString().slice(0,10);}
 function sorted(cards){return cards.slice().sort((a,b)=>{const ad=cardDate(a)||"9999-99-99",bd=cardDate(b)||"9999-99-99";return ad.localeCompare(bd)||String(a.creator_name||profileName()).localeCompare(String(b.creator_name||profileName()),"ja")||cardNumber(a).localeCompare(cardNumber(b),"ja",{numeric:true})||String(a.card_id||a.id||"").localeCompare(String(b.card_id||b.id||""));});}
 const node=(tag,cls,text,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;if(parent)parent.append(e);return e;};
 const PAGE_SIZE=12;
 function cardPage488(cards,rarity,order,page){
  let rows=sorted(cards).filter(c=>rarity==="all"||String(c.rarity||c.cardMeta?.rarity||"N")===rarity);
  if(order==="score")rows.sort((a,b)=>(Number.isFinite(Number(b.score))?Number(b.score):-1)-(Number.isFinite(Number(a.score))?Number(a.score):-1));
  if(order==="recent")rows.reverse();
  const pages=Math.max(1,Math.ceil(rows.length/PAGE_SIZE)),current=Math.min(pages,Math.max(1,page)),start=(current-1)*PAGE_SIZE;
  return {rows:rows.slice(start,start+PAGE_SIZE),pages,current,total:rows.length,start};
 }
 function catalogue488(root,groups){
  const toolbar=node("div","creatorFilters",undefined,root);
  const rl=node("label","creatorFilterLabel","レアリティ",toolbar),rarity=node("select","",undefined,rl);
  for(const [value,label] of [["all","すべて"],["N","N"],["R","R"],["SR","SR"],["UR","UR"],["LR","LR"]]){const opt=node("option","",label,rarity);opt.value=value;}
  const sl=node("label","creatorFilterLabel","並び順",toolbar),order=node("select","",undefined,sl);
  for(const [value,label] of [["original","制作日順（古い順）"],["recent","制作日順（新しい順）"],["score","得点が高い順"]]){const opt=node("option","",label,order);opt.value=value;}
  const panels=groups.map(group=>{
   const section=node("div","creatorPageSection",undefined,root);
   node("h3","creatorHeading",group.title,section);
   const top=node("div","creatorPager",undefined,section),grid=node("div","creatorGrid",undefined,section),bottom=node("div","creatorPager creatorPagerBottom",undefined,section);
   const panel={group,section,top,grid,bottom,page:1};
   if(group.note)node("p","creatorNotice",group.note,section);
   return panel;
  });
  function draw(panel){
   const {group,top,grid,bottom}=panel,view=cardPage488(group.cards,rarity.value,order.value,panel.page);panel.page=view.current;
   function pager(bar,isBottom){
    bar.replaceChildren();bar.hidden=isBottom&&view.pages===1;
    const prev=node("button","creatorPageButton","◀ 前へ",bar);prev.type="button";prev.disabled=panel.page===1;
    const status=node("span","creatorPageStatus",undefined,bar);status.setAttribute("aria-live","polite");
    node("b","",view.current+" / "+view.pages+" ページ",status);node("small","",view.total? (view.start+1)+"〜"+(view.start+view.rows.length)+" / "+view.total+"枚":"0枚",status);
    const next=node("button","creatorPageButton","次へ ▶",bar);next.type="button";next.disabled=panel.page===view.pages;
    const move=delta=>{panel.page+=delta;draw(panel);if(isBottom)panel.section.scrollIntoView({block:"start",behavior:"auto"});};
    prev.onclick=()=>move(-1);next.onclick=()=>move(1);
   }
   pager(top,false);grid.replaceChildren();
   if(!view.rows.length)node("p","creatorEmpty",group.cards.length?"条件に合うカードがありません。":group.empty,grid);
   for(const c of view.rows)tile(grid,c,group.me,group.history,group.token,group.local);
   pager(bottom,true);
  }
  const reset=()=>{for(const panel of panels){panel.page=1;draw(panel);}};
  rarity.onchange=order.onchange=reset;reset();
 }
 function tile(root,c,me,history,token,local){
  const d=node("details","creatorTile",undefined,root),summary=node("summary","",undefined,d),img=node("img","",undefined,summary);img.alt=c.title;img.loading="lazy";
  node("strong","",c.title||"無題のカード",summary);node("small","",(c.rarity||"N")+" ／ "+(Number.isFinite(Number(c.score))?c.score+"点":"採点不明"),summary);
  if(local)img.src=c.image;else{
   // Fetch only visible card images. Data URLs are not stored in the career.
   const load=()=>{if(!img.isConnected)return;fetch(API+"/pilot/cards/"+encodeURIComponent(c.card_id)+"/image",{cache:"no-store",headers:{Authorization:"Bearer "+token}}).then(r=>{if(!r.ok)throw Error();return r.blob();}).then(b=>new Promise((resolve,reject)=>{const f=new FileReader();f.onload=()=>resolve(f.result);f.onerror=reject;f.readAsDataURL(b);})).then(src=>{if(img.isConnected&&get()===token)img.src=src;}).catch(()=>{if(img.isConnected)img.alt="画像を取得できません";});};
   if(typeof IntersectionObserver==="function"){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();load();}},{rootMargin:"120px"});observer.observe(img);setTimeout(()=>observer.disconnect(),60000);}else requestAnimationFrame(load);
  }
  const number=cardNumber(c);if(number)node("small","",number,summary);
  node("p","", "制作者："+(c.creator_name||(local?profileName():"不明")),d);
  node("p","", "現在の所有者："+(local?"未登録・端末作品":(c.owner_name||me?.username||"不明")),d);
  node("p","", "制作日："+(cardDate(c)||"不明（旧カード）"),d);
  if(!cardDate(c)&&c.created_at)node("p","","クラウド登録日："+String(c.created_at).slice(0,10),d);
  if(c.listing_id)node("p","","出品中："+Number(c.price).toLocaleString()+" OCTO",d);
  if(!local){node("b","","取引履歴",d);const rows=history.filter(t=>t.card_id===c.card_id);if(!rows.length)node("p","","取引記録なし",d);for(const t of rows)node("p","",String(t.created_at||"").slice(0,10)+" ／ "+(t.buyer_name||"購入者")+" ← "+(t.seller_name||"販売者")+" ／ "+Number(t.price).toLocaleString()+" OCTO",d);}
 }
const RETIRED_BUDGET={N:2000,R:4000,SR:6000,UR:8000,LR:10000};
function retiredCard(card){const m=card?.cardMeta||{},limit=RETIRED_BUDGET[String(m.rarity||card?.rarity)];const a=Number(m.attack),d=Number(m.defense);return !!limit&&Number.isFinite(a)&&Number.isFinite(d)&&a>0&&d>0&&a+d>limit}
 // Register current-format cards only. Identity is derived by the server from creator + JPEG.
 const pendingKey="takomin_creator_pending_upload_v1";
 const pendingIds=()=>{try{return JSON.parse(localStorage.getItem(pendingKey)||"{}")||{}}catch{return {}}};
 function setPending(id,on){try{const p=pendingIds();if(on)p[id]=true;else delete p[id];localStorage.setItem(pendingKey,JSON.stringify(p));}catch{}}
 function eligible(c){const m=c?.cardMeta||{},r=String(m.rarity||c?.rarity);return !!RETIRED_BUDGET[r]&&Number.isInteger(m.attack)&&Number.isInteger(m.defense)&&m.attack>0&&m.defense>0&&m.attack+m.defense<=RETIRED_BUDGET[r]&&Number.isInteger(c.score)&&c.score>=0&&c.score<=100&&typeof c.image==="string"&&c.image.startsWith("data:image/jpeg;base64,");}
 const inflight=new Map();
 async function register(c,session){
  if(!eligible(c))throw Error("現行規格のカードのみ登録できます");
  const x=session||await ensure(),flightKey=x.token+":"+c.image;
  if(get()!==x.token)throw Error("オンライン接続を確認してください");
  if(inflight.has(flightKey))return inflight.get(flightKey);
  const task=(async()=>{
   const id=await cloudId(c,x.player.player_id);if(!id||get()!==x.token)throw Error("オンライン接続を確認してください");
   setPending(id,true);
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
   try{
    const response=await fetch(API+"/pilot/cards",{method:"POST",cache:"no-store",signal:controller.signal,headers:{Authorization:"Bearer "+x.token,"Content-Type":"application/json"},body:JSON.stringify({title:c.title,rarity:c.cardMeta.rarity||c.rarity,score:c.score,image:c.image,cardMeta:c.cardMeta,producedAt:c.createdAt})});
    const result=await response.json();
    if(!response.ok||result.card_id!==id){const e=Error(result.error||"カードを登録できません");e.code=result.code;throw e;}
    setPending(id,false);return result;
   }finally{clearTimeout(timer)}
  })().finally(()=>inflight.delete(flightKey));
  inflight.set(flightKey,task);return task;
 }
 let syncing=null;
 async function syncCollection(session,cards){
  if(syncing)return syncing;
  syncing=(async()=>{
   const x=session||await ensure();
   let cloud=await request("/pilot/collection",x.token);
   if(!cloud.player||!Array.isArray(cloud.created)||!Array.isArray(cloud.owned)||!Array.isArray(cloud.history))throw Error("所有情報が不正です");
   if(!cards){await window.TakominCollection.migrate();cards=await window.TakominCollection.all();}
   const known=new Map(cloud.created.map(c=>[c.card_id,c])),errors=[],limit=Number(cloud.creatorLimit)||100;let changed=false,limited=false;
   for(const c of cards){if(!eligible(c))continue;const id=await cloudId(c,x.player.player_id),old=known.get(id);
    if(old&&(!pendingIds()[id]||old.owner_id!==x.player.player_id)){if(old.owner_id!==x.player.player_id)setPending(id,false);continue;}
    if(!old&&(limited||known.size>=limit)){if(!limited){errors.push("オンライン登録上限"+limit+"枚に達しました。未登録作品は端末に残ります");limited=true;}continue;}
    try{const result=await register(c,x);changed=true;if(!old)known.set(id,{card_id:id,owner_id:result.transferred?"":x.player.player_id});}
    catch(e){if(e.code==="CREATOR_LIMIT"){if(!limited)errors.push(e.message);limited=true;continue;}errors.push(e.message||"通信エラー");if(e.name==="AbortError"||e instanceof TypeError)break;}
   }
   if(changed)cloud=await request("/pilot/collection",x.token);
   return {cloud,errors};
  })().finally(()=>{syncing=null;});
  return syncing;
 }
 async function mount(root,career){
  if(!root)return;const seq=String((Number(root.dataset.creatorSeq)||0)+1);root.dataset.creatorSeq=seq;const alive=()=>root.isConnected&&root.dataset.creatorSeq===seq;
  root.replaceChildren();node("p","creatorNotice","所持カードを確認中…",root);
  let cards=[],localFailed=false;try{const failed=await TakominCollection.capture(career);const migrated=await TakominCollection.migrate();cards=await TakominCollection.all();localFailed=!!(failed||migrated);}catch{localFailed=true;cards=(Array.isArray(career)?career:[]).filter(c=>typeof c.image==="string"&&c.image.startsWith("data:image/jpeg;base64,")).map(c=>({...c,rarity:c.cardMeta?.rarity||"N"}));}
  cards=cards.filter(c=>!retiredCard(c));
  let token=get();let cloud=null,history=[],syncErrors=[];try{const session=await ensure();token=session.token;const x=await syncCollection(session,cards);cloud=x.cloud;syncErrors=x.errors;history=cloud.history;cards=await unregistered(cards,cloud.player.player_id,cloud.created);}catch{cloud=null;}
  if(!alive()||get()!==token&&get())return;
  root.replaceChildren();
  if(cloud){
   node("p","creatorNotice",cloud.player.username+" ／ 所持 "+(cloud.owned.length+cards.length)+"枚（オンライン "+cloud.owned.length+"枚・未登録 "+cards.length+"枚）",root);
   node("p","creatorNotice","制作カードのオンライン登録："+cloud.created.length+" / "+(Number(cloud.creatorLimit)||100)+"枚（売却済みを含む）",root);
   const groups=[{title:"所持クリエイターズカード（クラウド）",cards:cloud.owned,me:cloud.player,history,token,local:false,empty:"まだ所持カードはありません。"}];
   if(cards.length||syncErrors.length)groups.push({title:"登録待ちの制作カード",cards,me:cloud.player,history:[],token,local:true,empty:"登録待ちの作品はありません。",note:syncErrors.length?"登録できなかった作品があります："+syncErrors[0]+"。更新すると再試行します。":"現行規格のカードは自動登録されます。旧規格は利用できません。"});
   catalogue488(root,groups);
  }else{
   node("p","creatorNotice",token?"通信できないため、オンラインの所有権は確認できません。":"オンライン未接続。購入・売却済みカードの所有権は接続時に確認します。",root);
   catalogue488(root,[{title:"端末の制作記録（所持未確認）",cards,me:null,history:[],token:"",local:true,empty:"まだ制作カードはありません。"}]);
  }
  if(localFailed)node("p","creatorNotice","一部の端末作品を読み込めませんでした。元のセーブは維持されています。",root);
  if(root.id!=="creatorCollection"){const a=node("a","option","クリエイターズカードの管理",root);a.href="./card-collection.html?v=512#creator";}
  const b=node("button","option","所持カードを更新",root);b.type="button";b.onclick=()=>mount(root,career);
 }
 window.CreatorCardSession={get,set,clear,request,unregistered,ensure,register,syncCollection,eligible};
 window.CreatorCardBook={mount};
})();
