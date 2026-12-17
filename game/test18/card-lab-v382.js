const $=id=>document.getElementById(id),drawCanvas=$('art'),ctx=drawCanvas.getContext('2d'),assignedCardTopic={name:'自由制作',palette:'rainbow'};
let drawStrokes=0,drawSegments=0,drawColors=new Set(),pen='#241923',historyStack=[],active=null,running=false;
const creatorPrefs378=()=>$('mode').value;
function remember(){
 historyStack.push([ctx.getImageData(0,0,1000,710),drawStrokes,drawSegments,new Set(drawColors)]);
 if(historyStack.length>10)historyStack.shift()
}
function wipe(){ctx.fillStyle='white';ctx.fillRect(0,0,1000,710);drawStrokes=drawSegments=0;drawColors.clear()}
wipe();
$('undo').onclick=()=>{if(!historyStack.length)return;const [pixels,n,d,colors]=historyStack.pop();ctx.putImageData(pixels,0,0);drawStrokes=n;drawSegments=d;drawColors=colors};
$('clear').onclick=()=>{remember();wipe()};
'241923 ffffff e23326 ff852a ffc51d 55ab4d 288de0 683dad 795142 cccccd ff87af ffd5a1 9bd433 0bb8a4 243f87 b457bd'.split(' ').forEach((hex,i)=>{
 const b=document.createElement('button');b.style.background='#'+hex;b.setAttribute('aria-label',['黒','白・消しゴム','赤','橙','黄','緑','青','紫','茶','灰','桃','肌色','黄緑','青緑','紺','赤紫'][i]);
 b.onclick=()=>{pen='#'+hex;for(const v of $('colors').children)v.classList.toggle('on',v===b)};
 $('colors').append(b);if(!i)b.click()
});
$('width').oninput=()=>$('size').textContent=$('width').value;
function point(e){const r=drawCanvas.getBoundingClientRect();return [(e.clientX-r.left)*1000/r.width,(e.clientY-r.top)*710/r.height]}
let prev;
drawCanvas.onpointerdown=e=>{
 if(active!==null||running||e.button!==0)return;active=e.pointerId;drawCanvas.setPointerCapture(active);remember();prev=point(e);
 ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=ctx.fillStyle=pen;ctx.lineWidth=Number($('width').value);
 ctx.beginPath();ctx.arc(...prev,ctx.lineWidth/2,0,Math.PI*2);ctx.fill();drawColors.add(pen);drawStrokes++;$('notice').textContent=''
};
drawCanvas.onpointermove=e=>{if(active!==e.pointerId)return;const q=point(e);ctx.beginPath();ctx.moveTo(...prev);ctx.lineTo(...q);ctx.stroke();prev=q;drawSegments++};
drawCanvas.onlostpointercapture=drawCanvas.onpointerup=drawCanvas.onpointercancel=e=>{if(e.pointerId===active)active=null};
$('shoe').onclick=()=>{
 remember();wipe();$('title').value='赤い靴';
 function shape(path,color,edge='#762321'){const p=new Path2D(path);ctx.lineJoin='round';ctx.lineWidth=14;ctx.strokeStyle=edge;ctx.fillStyle=color;ctx.fill(p);ctx.stroke(p)}
 shape('M451 293 Q406 76 469 92 L653 110 L697 335Z','#45aff3','#18658a');
 shape('M140 514 Q136 433 275 414 Q484 391 565 245 L587 113 Q772 61 804 151 L846 519 L768 576 L196 567Z','#ed342c');
 shape('M138 514 Q431 569 839 507 L844 587 Q560 637 162 593Z','#fff9e5');
 shape('M155 469 Q267 421 310 538 L140 520Z','#fff9e5');
 for(let i=0;i<5;i++){
 const x=335+i*57,y=409-i*i*9;ctx.fillStyle='#873622';ctx.beginPath();ctx.arc(x+36,y+37,21,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(x-12,y-8);ctx.lineTo(x+36,y+37);ctx.strokeStyle='#ffdb49';ctx.lineCap='round';ctx.lineWidth=21;ctx.stroke()}
 shape('M711 229L725 261L763 265L734 289L742 326L711 307L677 326L686 289L657 265L696 261Z','#ffe076','#ae2018');
 drawStrokes=20;drawSegments=1300;drawColors=new Set(['red','white','blue','yellow','brown']);$('notice').textContent=''
};
$('mode').onchange=()=>{
 const m=creatorPrefs378();$('duration').hidden=m!=='demo';
 $('description').textContent=m==='demo'?'AIに送信せず、鑑定・焼き上げ・ミニゲーム・通常カード完成を再現します。':m==='ai'?'「カードを焼く！」で縮小した絵・カード名・レアリティをCloudflare Workers AIに送ります。個人情報は入れないでください。本編と共通のAI利用枠を消費します。':'AIに送信せず、通常の文章でカードを作ります。待機ゲームはありません。';
};$('mode').onchange();
function themeDrawingScore(topic){
 // 実際の横長キャンバス全体を縮小して解析。旧版の280x380読み取りは一部しか見ていなかった。
 const mini=document.createElement('canvas');mini.width=160;mini.height=114;
 const m=mini.getContext('2d',{willReadFrequently:true});m.drawImage(drawCanvas,0,0,160,114);
 const data=m.getImageData(0,0,160,114).data;
 let ink=0,matching=0,center=0,top=0,bottom=0,edges=0,bright=0;
 const cells=new Set(),paletteHits=new Set();
 for(let y=0;y<114;y++)for(let x=0;x<160;x++){
  const i=(y*160+x)*4,r=data[i],g=data[i+1],b=data[i+2];
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b),sat=mx-mn;
  if(mn>235&&sat<18)continue;
  ink++;cells.add(Math.floor(x/20)+','+Math.floor(y/19));
  if(x>35&&x<125&&y>20&&y<95)center++;
  if(y<38)top++;if(y>76)bottom++;
  if(x<10||x>149||y<8||y>105)edges++;
  if(sat>65){bright++;paletteHits.add(r>g&&r>b?'r':g>r&&g>b?'g':'b')}
  const match={warm:r>g*1.14&&r>b*1.2,blue:b>r*1.18&&b>g*1.05,green:g>r*1.15&&g>b*1.06,night:mx<110||(r>125&&g>105&&b<Math.min(r,g)*.75),red:r>g*1.45&&r>b*1.4,winter:b>r||b>125&&g>125&&r<210,rainbow:sat>65}[topic.palette];
  if(match)matching++;
 }
 const coverage=ink/(160*114),colorFit=ink?matching/ink:0;
 const variety=Math.min(1,drawColors.size/5);
 const effort=Math.min(1,drawStrokes/22)*.6+Math.min(1,drawSegments/2400)*.4;
 const composition=Math.min(1,cells.size/36)*.5+Math.min(1,center/Math.max(ink,1)/.6)*.5;
 const spread=Math.min(1,Math.min(top,bottom)/Math.max(ink,1)/.16);
 const detail=Math.min(1,drawStrokes/35)*.55+Math.min(1,drawSegments/4000)*.45;
 let raw=100*(.16*Math.min(1,coverage/.30)+.14*colorFit+.18*composition+.13*variety+.19*effort+.12*detail+.08*spread);
 // 単色塗り・短い落書きが高得点にならないよう上限を設定。
 let cap=100;
 if(drawStrokes<4)cap=24;else if(drawStrokes<8)cap=40;else if(drawStrokes<14)cap=58;else if(drawStrokes<22)cap=73;
 if(coverage<.035)cap=Math.min(cap,25);else if(coverage<.09)cap=Math.min(cap,46);
 if(variety<.22)cap=Math.min(cap,57);
 if(coverage>.70&&drawColors.size<=2)cap=Math.min(cap,40);
 const score=Math.max(0,Math.min(cap,Math.round(raw*.82)));
 return {score,colorMatch:Math.round(colorFit*100),coverage:Math.round(coverage*100),structure:Math.round(composition*100)};
}

// Sale-price lottery: 95% = 1–9,999; 4.9% = 10,000–99,998;
// 0.1% = 99,999. Within each band, expensive outcomes become progressively rarer.
function drawCardSalePrice(score){
 // High-value prizes retain 5% total probability (including 0.1% jackpot).
 // Ordinary payouts scale strongly with drawing quality; a masterpiece never earns single digits.
 const quality=Math.max(0,Math.min(1,score/100));
 const roll=Math.random();
 if(roll<.001)return 99999;
 if(roll<.05){
  const u=Math.pow(Math.random(),2.7);
  return Math.max(10000,Math.min(99998,10000+Math.floor(89998*u*(.2+.8*quality))));
 }
 const min=score>=98?9000:score>=88?6500:score>=72?3500:score>=48?800:score>=23?80:1;
 const max=score>=98?9999:score>=88?9999:score>=72?8000:score>=48?4500:score>=23?1200:350;
 const u=Math.pow(Math.random(),score>=88?1.2:1.6);
 return Math.max(min,Math.min(9999,min+Math.floor((max-min)*u)));
}
function takopiDetailedReview(score,tier,price,evaluation,topic,title=''){
 const theme=(topic&&topic.name)||'今回のお題',name=title||'このカード';
 const color=(evaluation&&evaluation.colorMatch)||0,cover=(evaluation&&evaluation.coverage)||0,structure=(evaluation&&evaluation.structure)||0;
 const sets={
 '大ヒット':['天才が来たたこ！ 美術館に電話したら「まず服を着て来て」と言われたたこ！','これは国宝たこ！ 国に電話したら担当者がたこ焼きを注文してきたたこ！','すごすぎるたこ！ たこぴの採点表が感動して自主退職したたこ！','値札にゼロを足したいたこ！ でもたこぴの財布にはゼロしかないたこ！','完成度が高すぎて額縁が緊張してるたこ！','名画の予感たこ！ たこぴ、鑑定士の資格を今から取るたこ！'],
 'ヒット':['いい絵たこ！ これは売れるたこ！ たこぴの営業トークだけが売れ残ったたこ！','お題をしっかり捕まえたたこ！ 逃げないように冷蔵庫に入れるたこ！','いい仕事たこ！ 賞状を用意したらコピー用紙しかなかったたこ！','かなり良いたこ！ たこぴの自信が根拠なく三倍になったたこ！','これなら展示できるたこ！ 展示場所は店のトイレの前たこ！','いい感じたこ！ たこぴも描こうとしたけどペンに断られたたこ！'],
 '普通':['ふつう……と言いたいけど普通の定義が逃げたたこ！','これは伸びしろたこ！ 伸びしろだけ先に成人式を迎えたたこ！','なかなかの味たこ！ 味見しようとして絵を食べかけたたこ！','これは才能の原石たこ！ 石のまま展示するのもアリたこ！','お題がかくれんぼしてるたこ！ たこぴは鬼を三時間やってるたこ！','芸術と落書きの境界線たこ！ 境界線が有給を取ったたこ！'],
 'イマイチ':['これは何たこ！？ 本人に聞いたら本人も首をかしげたたこ！','絵より先にたこぴの理解力が力尽きたたこ！','画伯の可能性たこ！ ただし何の画伯かは調査中たこ！','線が自由すぎるたこ！ 交通ルールを守ってほしいたこ！','お題を探して三周したたこ！ いまも捜索願いが出てるたこ！','これは攻めた絵たこ！ 攻める方向だけ間違えたかもしれないたこ！'],
 '失敗':['こ、これは…！ 紙が主役でペンがエキストラたこ！','作品を探してたら先にたこぴが遭難したたこ！','これは透明な傑作たこ！ 透明すぎて見えないたこ！','画伯、まだペンのキャップが付いてるたこ！？','たこぴの目が悪いのかと思ったら、眼科も困ってるたこ！','白紙にも物語があるたこ！ ただ今回は物語も欠席たこ！']
 };
 const list=sets[tier]||sets['普通'];
 const seed=Math.abs(Math.floor(score*19+color*7+cover*13+structure*11+name.length*31+theme.length*17));
 const lead=['「'+name+'」を見たたこぴの第一声たこ。','お題「'+theme+'」でこの展開は予想外たこ！','「'+name+'」という名前からして事件の匂いたこ！','たこぴ、審査員席からお知らせたこ！'];
 return lead[seed%lead.length]+' '+list[(seed+Math.floor(score/7))%list.length];
}
function takopiCardReview(score,tier,price){
 if(score===100)return price===99999?'満点のうえに伝説の最高額たこ！？ たこぴ、腰が抜けたたこ！':'100点満点たこ！ この力作を安売りするわけにはいかないたこ！';
 if(tier==='大ヒット')return price>=10000?'すごすぎて値札が暴走したたこ！ お財布が祭りたこ！':'これは売れるたこ！ たこぴも額に入れて飾りたいたこ！';
 if(tier==='ヒット')return price>=10000?'まさかの高額落札たこ！ 買った人の本気がすごいたこ！':'お題もバッチリたこ！ いい仕事したたこ！';
 if(tier==='普通')return price>=10000?'普通判定なのに高額落札！？ 世の中わからんたこ！':'悪くないたこ！ 次はもっと大胆に攻めるたこ！';
 if(tier==='イマイチ')return price>=10000?'この絵に高額入札！？ 目利きが独特すぎるたこ！':'ちょっと惜しいたこ！ でも味はあるたこ！';
 return price>=10000?'まさかの高額落札たこ！？ 芸術って謎だらけたこ！':'こ、これは前衛芸術たこ……！ 次こそリベンジたこ！';
}

/* data: chronicle-card-frame.js */
const CUSTOM_RARITIES=[{name:'N',weight:56},{name:'R',weight:29},{name:'SR',weight:11},{name:'UR',weight:3.5},{name:'LR',weight:.5}];
const CUSTOM_ATTRIBUTES=['炎','水','風','雷','土','光','闇','無'];
const CUSTOM_THEMES=[
 {keys:['海','船','港','魚','波','水'],skills:['船酔いする船長','大漁のはずが空振り','帰港の号令','波乗り失敗'],flavors:['出航して3分。船長がいちばん先に酔った。','大物を釣り上げた。と思ったら自分の長靴だった。','海は広い。だが船内の会議は「帰りたい」で満場一致。','宝の地図を発見。しかし裏面はスーパーの特売チラシ。']},
 {keys:['山','森','木','花','草','自然'],skills:['迷子の達人','木陰で昼寝','どんぐり連射','自然に帰る'],flavors:['山頂まであと少し。本人は登山口でお弁当を開いた。','森の守護者と呼ばれるが、道案内は毎回間違える。','大自然に勝利した。なお虫には負けた。','秘密の力を発見。とりあえず昼寝に使った。']},
 {keys:['猫','犬','動物','鳥','馬','熊'],skills:['必殺おねだり','ごはんの気配','気まぐれ突進','お昼寝結界'],flavors:['世界を救う使命より、今日のおやつが気になる。','命令は聞かない。しかし袋の音には0.2秒で反応。','強敵が現れた。とりあえず匂いを嗅いだ。','勝利の秘訣は寝ること。敗因も寝ること。']},
 {keys:['たこ','焼','料理','食','ラーメン','寿司'],skills:['追いソースの儀','鉄板大暴走','最後のひと口','禁断の味見'],flavors:['最高の一皿が完成。試食係が全部食べた。','秘伝のレシピは門外不出。本人も覚えていない。','焼き加減は完璧。提供前に自分で完食した。','世界を変える味。なお片付けは明日の自分に託す。']},
 {keys:['宇宙','星','月','空','ロケット'],skills:['緊急着陸','流れ星キャッチ','無重力迷子','銀河の居眠り'],flavors:['宇宙の果てを目指したが、充電器を忘れて帰還。','星に願いを。まずは今日の晩ごはんを。','人類初の偉業を達成。記念写真は目を閉じていた。','宇宙船のAIが反乱。理由は残業が多すぎたため。']},
 {keys:['城','王','剣','勇者','魔法','ドラゴン'],skills:['伝説の空振り','王様の二度寝','魔法の誤発注','勇者の寄り道'],flavors:['魔王を倒す旅に出た。初日は装備屋で予算切れ。','伝説の剣を抜いた。実はただの物干し竿だった。','国を守ると誓ったが、朝礼には毎回遅刻する。','最強の呪文を唱えた。なぜか洗濯物が乾いた。']}
];
const EXTRA_CARD_THEMES=[
 {keys:['忍者','侍','殿','勇者','魔王'],skills:['影分身の有給申請','秘伝・定時退社','刀より速い早弁','魔王の領収書'],flavors:['忍び足で近づいた。床が鳴った。本人は床を叱った。','世界を救う勇者は、まず交通費の精算を求めた。','魔王の弱点は光ではない。月末の請求書だった。']},
 {keys:['猫','犬','ペンギン','ハムスター','ウサギ','キツネ'],skills:['おやつ探知レーダー','必殺・寝たふり','しっぽ大回転'],flavors:['勇ましく出発したが、三歩先で昼寝を始めた。','敵を前に威嚇した。おやつの袋が鳴った瞬間、味方になった。','世界記録に挑戦した。記録員が先に帰った。']},
 {keys:['プリン','カレー','寿司','ラーメン','おにぎり','焼きそば','食パン'],skills:['満腹の大逆転','おかわり無限地獄','湯切りの衝撃波'],flavors:['食べる前に写真を撮った。撮影中に全部冷めた。','幻の一品は完成した。誰も値段を聞く勇気がなかった。','秘伝の味は一子相伝。ところがレシピは冷蔵庫に貼ってあった。']},
 {keys:['宇宙','銀河','星','ロケット','月'],skills:['銀河級の寝坊','無重力で大遅刻','流星の領収書'],flavors:['宇宙へ飛び立った。帰りの切符だけ買い忘れた。','星の数ほど夢がある。宿題も同じくらい残っている。','未知との遭遇。第一声は「充電器ありますか？」だった。']},
 {keys:['海','港','船','深海','波','水'],skills:['必殺・船酔い返し','大波の空振り','帰港まであと5分'],flavors:['海賊の宝箱を開けた。中身は大量の割引券だった。','船長は進路を決めた。全員の希望は帰宅だった。','深海の謎を解いた。答えは「暗くて見えない」だった。']},
 {keys:['雪','氷','冬','吹雪','白熊'],skills:['絶対零度の二度寝','凍える早口言葉','雪玉の誤配送'],flavors:['雪合戦で無敗を誇る。ただし毎回屋内から参加する。','氷の城を建てた。暖房費を見て即日解体した。','寒さに勝った。なお布団からは出られない。']},
 {keys:['虹','魔法','宝石','花火','カラフル'],skills:['七色の言い訳','魔法の誤発注','まぶしすぎる登場'],flavors:['七色に輝いた。本人は電気代が心配になった。','魔法で願いを叶えた。願いは「明日も休み」だった。','大花火が上がった。肝心の本人はトイレにいた。']},
 {keys:['森','竹','畑','木','草','花'],skills:['光合成で残業','どんぐりの逆襲','雑草の底力'],flavors:['森の主が現れた。まずゴミの分別を注意された。','巨大野菜を育てた。冷蔵庫に入らず町内会議になった。','花が咲いた。誰も水やり当番を覚えていなかった。']},
 {keys:['ロボット','未来','電車','駅','街','遊園地'],skills:['緊急メンテナンス','時空を超えた遅刻','自動運転の迷子'],flavors:['未来から来たロボット。最新機能は「言い訳の自動生成」。','超高速で走った。行き先を間違えて一周した。','未来の技術で解決した。問題は誰が電源を切るかだった。']},
 {keys:['夕','赤','炎','火山','太陽'],skills:['灼熱の早退届','燃える気合いだけ','夕焼けの空振り'],flavors:['夕日に向かって走った。帰り道が分からなくなった。','熱い決意を語った。冷たい飲み物を三杯注文した。','炎を操る伝説の力。焼き加減だけは毎回失敗する。']}
];
const CUSTOM_SKILLS=['伝説の空振り','奇跡の寝坊','会心の言い訳','大逆転のひと休み','謎の自信','無限おかわり','必殺あと5分','気合いだけ最強','運まかせの一撃','伝説のひっくり返し'];
const CUSTOM_FLAVORS=['世界を救うはずだった。今日はとりあえず定休日。','秘めたる力はある。出し方はまだ誰も知らない。','強さの秘密を聞かれ「気分」と答えた。','勝利のポーズを決めた瞬間、相手が帰った。','伝説は始まった。本人だけまだ気づいていない。','一度は負けた。しかしおやつ争奪戦では無敗。'];
function customPick(arr){return arr[Math.floor(Math.random()*arr.length)]}
const CUSTOM_EFFECTS=[
 ['発動した本人が一番びっくりしている。','店主「驚くのはお客さんの役目です。」'],
 ['威力は絶大。ただし翌日は筋肉痛で動けない。','店主「明日のシフト、入ってますよね？」'],
 ['成功すると拍手喝采。失敗すると静寂が訪れる。','店主「とりあえず換気扇回します。」'],
 ['一瞬だけ無敵になるが、そのあと猛烈に眠くなる。','店主「寝るなら片付けてからにして。」'],
 ['周囲を巻き込む。本人だけ無傷とは限らない。','店主「修理代は給料から引きます。」'],
 ['勢い余って自分の分まで消費してしまう。','店主「追加注文じゃないですよね？」'],
 ['使うたびに自信が増える。実力は据え置き。','店主「自信だけで焼けたら苦労しません。」'],
 ['発動後、なぜか全員がお腹を空かせる。','店主「まかないは一人一食です。」'],
 ['三回に一回、全然違う方向へ飛んでいく。','店主「そっちは出口です。」'],
 ['相手を驚かせるが、本人も何が起きたか知らない。','店主「説明できるようになってから使って。」']
];
const CUSTOM_STORY_OPEN=['ある日、いつもの場所で事件が起きた。','誰も期待していなかったその瞬間、','本人は至って真面目だった。ところが、','伝説の始まりは、たった一つの勘違いだった。','今日こそ大成功のはずだった。','見守る全員が固唾をのんだ、そのとき。'];
const CUSTOM_STORY_END=['最後に残ったのは、妙な達成感だけだった。','記録には残らないが、噂だけは町中に広まった。','翌日、同じことをしないよう貼り紙が増えた。','本人は成功だと言い張っている。','その日から、なぜか常連が増えた。','結局いちばん働いたのは後片付け係だった。'];
function customCardRoll(title=''){
 let r=Math.random()*100,rarity='N';for(const v of CUSTOM_RARITIES){r-=v.weight;if(r<0){rarity=v.name;break}}
 const power={N:[500,2900],R:[2500,4900],SR:[4500,6900],UR:[6500,8900],LR:[9000,9999]}[rarity];
 const val=()=>Math.floor((power[0]+Math.random()*(power[1]-power[0]))/100)*100;
 const topicName=assignedCardTopic?.name||'';const theme=EXTRA_CARD_THEMES.find(t=>t.keys.some(k=>(title+' '+topicName).includes(k)))||CUSTOM_THEMES.find(t=>t.keys.some(k=>(title+' '+topicName).includes(k)));
 const skill=customPick(theme?theme.skills:CUSTOM_SKILLS);
 const fx=customPick(CUSTOM_EFFECTS);const customSide=['効果は絶大。本人の体力だけが先に尽きる。','三回使うと、なぜか翌日の予定が全部埋まる。','発動後は自分にも効果がかかり、五分間ぼんやりする。','強すぎて、近くの人から使用許可を求められる。','成功するほど、あと片付けが大変になる。','使うたびにお腹が鳴り、敵に居場所がばれる。'];const customOwner=['店主「それ、営業中には使わないでください。」','店主「すごいけど、掃除するのは誰ですか？」','店主「技より先に手を洗ってください。」','店主「その才能、仕込みにも使えませんか？」','店主「話は分かりました。レジ締めお願いします。」','店主「大技の前に注文を聞いてください。」'];
 const subject=(title||topicName||'謎の一枚').slice(0,18);
 const contexts=[
  '「'+subject+'」が現れた。全員が拍手したが、誰も何に拍手したか知らない。',
  '「'+subject+'」の噂を聞いた町内会が緊急招集。議題は「これは経費で落ちるのか」。',
  '「'+subject+'」を研究した博士は三日徹夜。結論は「とりあえず寝たい」。',
  '「'+subject+'」の正体が判明。本人だけ「そんな設定だったの？」と驚いた。',
  '「'+subject+'」が大活躍。表彰式ではなぜか冷蔵庫が受賞した。',
  '「'+subject+'」を見た審査員が立ち上がった。腰が痛かっただけだった。',
  '「'+subject+'」の伝説が始まる。初日の記録は寝坊による不戦敗。',
  '「'+subject+'」の力を借りた結果、問題は解決。別の問題が七つ増えた。',
  '「'+subject+'」を呼び出した。返事は「ただいま留守にしております」。',
  '「'+subject+'」の必勝法が完成。最初に実践した人が真っ先に負けた。'
 ];
 const flavor=customPick(contexts)+(theme&&Math.random()<.55?' '+customPick(theme.flavors):'');
 return {rarity,attribute:customPick(CUSTOM_ATTRIBUTES),attack:val(),defense:val(),skill,flavor,sideEffect:Math.random()<.55?customPick(customSide):fx[0],ownerQuote:Math.random()<.55?customPick(customOwner):fx[1],number:'OC-'+String(Math.floor(Math.random()*90000)+10000)};
}
function showCardBakeReveal(meta,done){
 const rarity=String(meta.rarity||'N').toUpperCase();
 const styles={N:['#35384b','#9299ac'],R:['#163d64','#4ba2e6'],SR:['#512376','#e16dfb'],UR:['#68410b','#ffd95a'],LR:['#ee447a','#ffd34d']};
 const pair=styles[rarity]||styles.N;
 const css='<style>@keyframes bakeFade{0%{opacity:0}18%{opacity:1}70%{opacity:1}100%{opacity:0}}@keyframes bakeBurst{0%{transform:scale(.05) rotate(-18deg);opacity:0}35%{transform:scale(1.4) rotate(10deg);opacity:1}100%{transform:scale(3.8) rotate(55deg);opacity:0}}@keyframes bakeText{0%{transform:scale(.2);opacity:0}45%{transform:scale(1.3);opacity:1}70%{transform:scale(1);opacity:1}100%{opacity:0}}.bakeOverlay{position:fixed;inset:0;background:#000;z-index:999999;display:flex;align-items:center;justify-content:center;overflow:hidden;pointer-events:all}.bakeBurst{position:absolute;width:85vmax;height:85vmax;border-radius:50%;background:conic-gradient('+ (rarity==='LR'?'#f44,#ffb600,#ffe65a,#38d6ac,#48a7ff,#ba60ff,#f44':pair[0]+','+pair[1]+',#fff6c4,'+pair[0]+','+pair[1])+');filter:blur(14px);animation:bakeBurst 2.8s ease-out both}.bakeLabel{position:relative;text-align:center;color:white;text-shadow:3px 4px #4d2430,0 0 22px '+pair[1]+';font-size:clamp(35px,10vw,75px);font-weight:1000;animation:bakeText 3s ease-out both}.bakeLabel small{display:block;font-size:22px;color:#fff7b9}</style>';
 const v=document.createElement('div');v.className='bakeOverlay';v.innerHTML=css+'<div class="bakeBurst"></div><div class="bakeLabel">'+rarity+'<small>🔥 カードが焼けた！</small></div>';document.body.appendChild(v);
 setTimeout(()=>{v.remove();done()},3050);
}
const TAKOPI_SCORE_LINES=["なんて前衛的な一枚たこ！ 白紙に見えるけど、これは雪国の吹雪たこ！", "なんて前衛的な一枚たこ！ 描いたのは空気かと思ったら、空気も欠席たこ！", "なんて前衛的な一枚たこ！ 消しゴムが主役を食べちゃったたこ！", "なんて前衛的な一枚たこ！ これは透明人間の証明写真たこ！", "なんて前衛的な一枚たこ！ 絵を探して三周したら、たこぴが迷子たこ！", "なんて前衛的な一枚たこ！ 額縁がいちばん働いてるたこ！", "なんて前衛的な一枚たこ！ 余白が多い？いや、余白が本体たこ！", "なんて前衛的な一枚たこ！ 見えない線が見える気がするたこ！眼科に行くたこ！", "なんて前衛的な一枚たこ！ これは心の目で見る作品たこ！目を閉じたら寝たたこ！", "なんて前衛的な一枚たこ！ タイトルを読んだら絵が逃げたたこ！", "なんて予測不能な一枚たこ！ 筆が暴走して交通整理が必要たこ！", "なんて予測不能な一枚たこ！ 線が自由すぎて国境を越えたたこ！", "なんて予測不能な一枚たこ！ 色が喧嘩して審判を呼んだたこ！", "なんて予測不能な一枚たこ！ この絵、説明書が三冊必要たこ！", "なんて予測不能な一枚たこ！ たこぴの脳内で会議が始まったたこ！", "なんて予測不能な一枚たこ！ 主役がかくれんぼで優勝したたこ！", "なんて予測不能な一枚たこ！ これは現代美術か落書きか、裁判中たこ！", "なんて予測不能な一枚たこ！ 描き直そうとしたら絵に断られたたこ！", "なんて予測不能な一枚たこ！ なぜか冷蔵庫に貼りたくなるたこ！", "なんて予測不能な一枚たこ！ 芸術の神様が二度見して帰ったたこ！", "なんて不思議な一枚たこ！ 謎が多すぎて探偵が退職したたこ！", "なんて不思議な一枚たこ！ たこぴの理解が一歩遅れて追いつかないたこ！", "なんて不思議な一枚たこ！ これは事件たこ！容疑者は絵筆たこ！", "なんて不思議な一枚たこ！ 何を描いたか聞く勇気が出ないたこ！", "なんて不思議な一枚たこ！ 見れば見るほど別の生き物になるたこ！", "なんて不思議な一枚たこ！ 美術館より先に研究所へ送るたこ！", "なんて不思議な一枚たこ！ 一周回って、まだ一周目だったたこ！", "なんて不思議な一枚たこ！ この構図、重力が有給休暇たこ！", "なんて不思議な一枚たこ！ 説明を聞く前に拍手しておくたこ！", "なんて不思議な一枚たこ！ 想像力がアクセルを踏み抜いたたこ！", "なんて奇想天外な一枚たこ！ 色の組み合わせが朝まで会議たこ！", "なんて奇想天外な一枚たこ！ 絵がこちらを見てるたこ！たぶん気のせいたこ！", "なんて奇想天外な一枚たこ！ これは食べられないけどおかわりしたいたこ！", "なんて奇想天外な一枚たこ！ たこぴの常識がこぼれ落ちたたこ！", "なんて奇想天外な一枚たこ！ この作品には避難訓練が必要たこ！", "なんて奇想天外な一枚たこ！ 完成したのに、まだ何か始まりそうたこ！", "なんて奇想天外な一枚たこ！ 芸術点よりツッコミ点が高いたこ！", "なんて奇想天外な一枚たこ！ 見た瞬間、たこぴの口がタコ壺になったたこ！", "なんて奇想天外な一枚たこ！ 絵筆が踊った跡が残ってるたこ！", "なんて奇想天外な一枚たこ！ 何かすごい！何かはまだ不明たこ！", "なんて強烈な一枚たこ！ この勢い、台風に名前をつけるたこ！", "なんて強烈な一枚たこ！ 色が元気すぎて寝かしつけが必要たこ！", "なんて強烈な一枚たこ！ 美術館の警備員が先に笑ったたこ！", "なんて強烈な一枚たこ！ これを描く勇気に賞状を贈るたこ！", "なんて強烈な一枚たこ！ 主役が三人いる気がするたこ！全員同一人物たこ！", "なんて強烈な一枚たこ！ これは芸術か！？たこぴは一旦お茶を飲むたこ！", "なんて強烈な一枚たこ！ なんだかクセになるたこ！薬局には売ってないたこ！", "なんて強烈な一枚たこ！ 見慣れたら普通？いや、見慣れないたこ！", "なんて強烈な一枚たこ！ 作品が自己紹介を始めそうたこ！", "なんて強烈な一枚たこ！ たこぴのツッコミが在庫切れたこ！", "なんて見事な一枚たこ！ 完成度が上がって、たこぴの眉毛も上がったたこ！", "なんて見事な一枚たこ！ これは飾れるたこ！玄関の主役を奪うたこ！", "なんて見事な一枚たこ！ 美術館から電話が来たたこ！間違い電話だったたこ！", "なんて見事な一枚たこ！ 絵に勢いがあるたこ！風速を測るたこ！", "なんて見事な一枚たこ！ 色が仲良くしてるたこ！昨日まで喧嘩してたのにたこ！", "なんて見事な一枚たこ！ この絵、ちょっと自慢したいたこ！たこぴがたこ！", "なんて見事な一枚たこ！ 作者の本気が伝わるたこ！たこぴは正座したたこ！", "なんて見事な一枚たこ！ これはいい味たこ！ソースはかけないたこ！", "なんて見事な一枚たこ！ 見れば見るほど新発見たこ！虫眼鏡が欲しいたこ！", "なんて見事な一枚たこ！ おおっ！たこぴの拍手が止まらないたこ！手は二本たこ！", "なんて華麗な一枚たこ！ 絵が輝いてるたこ！電気代は誰が払うたこ！？", "なんて華麗な一枚たこ！ これは売れるたこ！たこぴは値札を隠すたこ！", "なんて華麗な一枚たこ！ この迫力、額縁が逃げ出すたこ！", "なんて華麗な一枚たこ！ 芸術の神様が靴を脱いで上がったたこ！", "なんて華麗な一枚たこ！ 色彩が踊ってるたこ！入場料は無料たこ！", "なんて華麗な一枚たこ！ 作品が強すぎて壁が緊張してるたこ！", "なんて華麗な一枚たこ！ 見事なたこ！たこぴもサインの練習をするたこ！", "なんて華麗な一枚たこ！ この一枚、話題になりそうたこ！まず家族会議たこ！", "なんて華麗な一枚たこ！ これを見たら絵筆が嫉妬するたこ！", "なんて華麗な一枚たこ！ すごい完成度たこ！たこぴの語彙が迷子たこ！", "なんて圧巻な一枚たこ！ 傑作の匂いがするたこ！たこ焼きの匂いもするたこ！", "なんて圧巻な一枚たこ！ 額縁が足りないたこ！家のドアを外すたこ！", "なんて圧巻な一枚たこ！ これは伝説の入口たこ！出口はどこたこ！？", "なんて圧巻な一枚たこ！ 美術館がざわついたたこ！たこぴが騒いだだけたこ！", "なんて圧巻な一枚たこ！ この色づかい、虹が弟子入りするたこ！", "なんて圧巻な一枚たこ！ 作品が眩しいたこ！サングラスを用意するたこ！", "なんて圧巻な一枚たこ！ 拍手が止まらないたこ！一人でやってるたこ！", "なんて圧巻な一枚たこ！ この絵、家宝にしたいたこ！まだ家がないたこ！", "なんて圧巻な一枚たこ！ プロの気配たこ！たこぴは審査員を辞めたいたこ！", "なんて圧巻な一枚たこ！ 天才の予感たこ！予感が確信に変わりそうたこ！", "なんて伝説級な一枚たこ！ 国宝候補たこ！まず町内会に相談するたこ！", "なんて伝説級な一枚たこ！ 作品がすごすぎて、たこぴの帽子が脱帽したたこ！", "なんて伝説級な一枚たこ！ これは教科書に載るたこ！算数の教科書たこ！？", "なんて伝説級な一枚たこ！ 絵の前で三礼したたこ！神社じゃないたこ！", "なんて伝説級な一枚たこ！ 才能が爆発したたこ！消防署には連絡済みたこ！", "なんて伝説級な一枚たこ！ これを見たら名画が席を譲るたこ！", "なんて伝説級な一枚たこ！ 世界が驚くたこ！まず隣の部屋から驚かせるたこ！", "なんて伝説級な一枚たこ！ この作品、保険に入れたほうがいいたこ！", "なんて伝説級な一枚たこ！ 芸術の歴史が一ページ増えたたこ！紙が足りないたこ！", "なんて伝説級な一枚たこ！ たこぴ、感動で涙が出たたこ！ソースじゃないたこ！", "なんて宇宙規模な一枚たこ！ 伝説が生まれたたこ！出生届はどこたこ！？", "なんて宇宙規模な一枚たこ！ 美術館を建てるたこ！土地はこれから探すたこ！", "なんて宇宙規模な一枚たこ！ この一枚、地球代表たこ！宇宙の審査員を呼ぶたこ！", "なんて宇宙規模な一枚たこ！ 絵が神々しいたこ！たこぴは拝観料を払うたこ！", "なんて宇宙規模な一枚たこ！ 天才すぎて、たこぴの脳が一時停止したたこ！", "なんて宇宙規模な一枚たこ！ 世界遺産に申請するたこ！まず申請書を探すたこ！", "なんて宇宙規模な一枚たこ！ この傑作、金庫に入れるたこ！金庫に入らないたこ！", "なんて宇宙規模な一枚たこ！ 絵筆が引退宣言したたこ！やりきった顔たこ！", "なんて宇宙規模な一枚たこ！ 歴史的瞬間たこ！たこぴは証人になるたこ！", "なんて宇宙規模な一枚たこ！ 満点級の奇跡たこ！たこぴが採点表を食べたたこ！"];
function showTakopiScoreTyping(score,done){
 const n=Math.max(1,Math.min(100,Math.round(Number(score)||1)));
 const v=document.createElement('div');v.className='cardBakeBlackout';
 v.innerHTML='<div class="cardBakeInner"><div class="cardBakeSpeaker">🐙 たこぴの鑑定タイム</div><div class="cardBakeTyping" id="cardBakeTyping" aria-live="polite"></div></div>';
 document.body.appendChild(v);
 const el=v.querySelector('#cardBakeTyping');
 const messages=['こ、これは…！',TAKOPI_SCORE_LINES[n-1]];
 let stage=0,index=0;
 function typeLine(){
  const text=messages[stage];
  if(index<text.length){el.textContent=text.slice(0,++index);setTimeout(typeLine,95);return}
  if(stage===0){setTimeout(()=>{el.textContent='';stage=1;index=0;setTimeout(typeLine,1500)},650)}
  else setTimeout(()=>{v.remove();done()},1350);
 }
 setTimeout(typeLine,1800);
}
async function writeCreatorStory(raw,title,rarity,info){
 if(creatorPrefs378()!=='ai')return null;
 info.reason='通信エラー';
 const api="https://takomin-chronicle-api.japan47pixel.workers.dev/creator-ai";
 const controller=new AbortController(),signal=controller.signal;
 let timer;
 try{
  timer=setTimeout(()=>controller.abort(),5000);
  const status=await fetch(api,{signal,cache:"no-store"});
  if(!status.ok)return null;
  const ready=await status.json();
  if(!ready.ok){info.reason=ready.reason==='limit'?'本日のAI枠終了':'AI休止中';return null;}
  clearTimeout(timer);
  return await Promise.race([new Promise(resolve=>{timer=setTimeout(()=>{info.reason="AI応答待ち時間超過";controller.abort();resolve(null)},60000)}),(async()=>{
   const session=window.CreatorCardSession;
   info.reason='端末認証エラー';
   if(!session)return null;
   const token=session.get()||(await session.ensure()).token;
   info.reason='画像変換エラー';
   const img=new Image();img.src=raw;await img.decode();
   const c=document.createElement("canvas");c.width=256;c.height=182;
   const ctx=c.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,256,182);
   ctx.drawImage(img,0,0,256,182);
   const image=c.toDataURL("image/png").split(",")[1];
   info.reason='AI通信エラー';
   const r=await fetch(api,{method:"POST",signal,cache:"no-store",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({title,rarity,image})});
   if(!r.ok)return null;
   const {ok,card,reason}=await r.json();
   info.reason=({limit:'AI利用上限',auth:'端末認証エラー',input:'送信データを確認',model:'AI応答エラー',format:'生成文の形式エラー',unreadable:'AIの返答を読み取れません',language:'日本語の回答なし',incomplete:'AIの文章が不足',safety:'内容確認で除外',service:'サーバー処理エラー'})[reason]||'生成文の確認エラー';
   if(!ok||!card)return null;
   const fields=['skill','effect','sideEffect','flavor','ownerQuote','review','attribute'];
   const usable=Object.fromEntries(fields.filter(k=>typeof card[k]==='string'&&card[k].trim()).map(k=>[k,card[k]]));
   return usable.flavor||usable.skill||usable.review||usable.ownerQuote?usable:null;
  })()]);
 }catch{return null}finally{clearTimeout(timer)}
}

const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const play=fn=>new Promise(done=>fn(done));
function edit(){
 $('busy').hidden=true;$('editor').hidden=false;$('result').hidden=true;scrollTo(0,0)
}
$('fresh').onclick=()=>{wipe();historyStack=[];$('title').value='';edit()};
$('edit').onclick=edit;
$('again').onclick=()=>{edit();bake()};
$('go').onclick=bake;
async function bake(){
 if(running)return;
 if(drawStrokes<2){$('notice').textContent='2画以上描くか、赤い靴の見本を押してください。';return}
 running=true;
 let game=null,timer;
 try{
  const mode=creatorPrefs378(),title=$('title').value.trim().slice(0,24)||'無題のトレカ',art=drawCanvas.toDataURL('image/png');
  const evaluation=themeDrawingScore(assignedCardTopic),score=evaluation.score;
  const tier=score>=88?'大ヒット':score>=72?'ヒット':score>=48?'普通':score>=23?'イマイチ':'失敗';
  const review=takopiDetailedReview(score,tier,drawCardSalePrice(score),evaluation,assignedCardTopic,title);
  $('notice').textContent='';$('editor').hidden=true;$('result').hidden=true;$('busy').hidden=false;scrollTo(0,0);
  await play(done=>showTakopiScoreTyping(score,done));
  const meta=customCardRoll(title),info={reason:''};
  meta.number='TEST-0001';meta.creatorName='テスト';
  const begin=performance.now();let elapsed=0;
  const writing=writeCreatorStory(art,title,meta.rarity,info).finally(()=>{elapsed=(performance.now()-begin)/1000});
  await play(done=>showCardBakeReveal(meta,done));
  if(mode==='demo'){
   game=TakoGriddle.start(false);
   await sleep(parseInt($('delay').value,10)*1000);
  }else if(mode==='ai'){
   timer=setTimeout(()=>{game=TakoGriddle.start(false)},350)
  }
  const story=await writing;
  clearTimeout(timer);
  if(!story)shoeStory382(meta,title);
  if(story){
   for(const k of ['skill','sideEffect','flavor','ownerQuote','attribute'])if(story[k])meta[k]=story[k];
   if(story.effect&&story.skill)meta.skillEffect=story.effect;
  }
  const image=await renderCustomCard(art,title,meta);
  if(image===art)throw Error('frame');
  $('preview').src=image;
  $('status').textContent=mode==='demo'?'待機テスト完了 ・ 通常生成（AI消費なし）':mode==='normal'?'通常生成':(story?storyLabel381(story):'通常生成 ・ '+info.reason)+' ／ 通信 '+elapsed.toFixed(1)+'秒';
  $('score').textContent='🐙 たこぴの採点　'+score+'点 ／ '+tier;
  $('review').textContent=story?.review||review;formatTakopi382($('review'));
  $('again').textContent=mode==='ai'?'同じ絵でAI再生成（枠消費）':'同じ絵でもう一度';
  $('busy').hidden=true;$('result').hidden=false;scrollTo(0,0);
  if(game)game.finish()
 }catch(err){
  game?.close();edit();$('notice').textContent='制作を中断しました。'+(err.message==='frame'?'フレームを読み込めません。':'絵を残したまま再試行できます。')
 }finally{clearTimeout(timer);running=false}
}
function storyLabel381(story){
 const labels={skill:'技',effect:'効果',sideEffect:'副作用',flavor:'物語',ownerQuote:'店主',review:'総評',attribute:'属性'};
 const keys=Object.keys(labels).filter(k=>story[k]);
 if(keys.length===7)return '✨ AI生成（全7項目）';
 return 'AI生成 '+keys.length+'/7（'+keys.map(k=>labels[k]).join('・')+'）／残りは通常生成';
}