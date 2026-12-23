
(function(){
 const room=document.getElementById('room'),ch=room?.querySelector('.character'),source=document.getElementById('speech');if(!room||!ch||!source)return;
 ch.setAttribute('role','button');ch.tabIndex=0;ch.setAttribute('aria-label','タコ民に話しかける');
 source.removeAttribute('role');source.removeAttribute('tabindex');source.setAttribute('aria-hidden','true');source.removeAttribute('aria-live');
 const mark=document.createElement('span');mark.className='roomPeekMark';mark.textContent='！';mark.setAttribute('aria-hidden','true');room.appendChild(mark);
 const layer=document.createElement('div');layer.className='roomPeek';layer.innerHTML='<img class="roomPeekPortrait" alt=""><div class="roomPeekLine" role="status" aria-live="polite" hidden></div>';room.appendChild(layer);
 const face=layer.querySelector('img'),line=layer.querySelector('.roomPeekLine');
 const talk=document.createElement('div');talk.className='roomTalk';talk.setAttribute('role','status');talk.setAttribute('aria-live','polite');talk.hidden=true;room.appendChild(talk);
 const voices={
 '052':['……視線を感じる。','見るだけなら大丈夫ですよ。','ケースの外に誰かいる？'],
 '053':['ん？ 誰か見てる？','気づくのも即バリ！','あっ、そっちにいたの？'],
 '054':['……にゃ？','誰かいるにゃ？','じーっ……にゃ。'],
 '055':['あれ？ そこに誰かいる？','なんだか視線を感じるな。','……気のせいかな？'],
 '056':['視線を検知しました。','未確認の視線を検出。','あれ？ この方向から……？'],
 '057':['あれ？ 見られてる？','ん？ そっちに誰かいる？','今、目が合った気がする！'],
 '058':['ん？ 私に何か用か？','さっきから視線を感じるな。','……何か探しているのか？'],
 '059':['ん？ こっちを見てる？','先頭のさらに前に誰かいる？','あれ、目が合った？'],
 '060':['なんぼ見でるのよ。','ん？ 誰が見でるんだべ？','せば、気のせいだべか。'],
 '061':['……何やら視線を感じる。','ん？ 見られているような。','この視線、気のせいかな？'],
 '062':['3、2、1……あれ？','今、見てた？','ん？ カウントが止まっちゃった。'],
 '063':['ん？ 何かいる？','こっちを見てる気がする。','……気のせいかな。'],
 '064':['おっと、目が合った？','ん？ さっきから見てる？','あれ？ そっちに誰かいる？'],
 '065':['むっ、何者だ？','こちらを見ているのは誰だ？','……異議あり。視線を感じる！'],
 '066':['あれ？ 今、目が合った？','もう一度見てみよう……。','さっきも見られていたような。'],
 '067':['ん？ 何か気配がする。','誰かこっちを見てる？','波の音じゃないな……。'],
 '068':['……誰かいるのか？','何か気配を感じる。','見られている気がするな。'],
 '069':['あれ？ 見てた？','ん？ もう一個いる？','さっきから視線を感じるな。'],
 '070':['そこにいるの、知ってるよ。','……見つけた。','あれ？ 目が合ったね。'],
 '071':['何やら視線を感じます……。','あら、どなたかいらっしゃる？','ふふ、気のせいでしょうか。'],
 '072':['さっきから見てるたこ？','あれ？ 見られてるたこ？','……目が合ったたこ！']
 };

 const reactions={
 '052':['何度も触ると傷がつきますよ。','これ以上は保護ケースに入ります。','しばらくそっとしておいてください。'],
 '053':['ちょ、速すぎる！','連打はこっちの得意技だってば！','今は休憩！ またあとで！'],
 '054':['にゃ？ まだ遊ぶにゃ？','もうしつこいにゃ！','ぷいっ……。'],
 '055':['おっと、ちょっと待って。','そんなに急かさないでよ。','少し寄り道してくるね。'],
 '056':['入力回数が増加しています。','過剰入力を検知。','一時的に応答を停止します。'],
 '057':['あれ？ 何か話したいの？','ちょっと考えさせてよ～。','アイデアが飛んじゃった……。'],
 '058':['そんなに用があるのか？','これ以上は有料だぞ？','今は商談終了だ。'],
 '059':['順番に話そうよ。','連打で先頭は取れないよ！','ちょっと待ってて！'],
 '060':['なんぼ押すんだべ。','もういいべさ！','せば、ちょっと休むべ。'],
 '061':['一回ずつお願いします。','判定できないほど連打しないで。','今は集中を戻したい。'],
 '062':['まずは3秒待って！','カウント前に押さないで！','タイムアウト！'],
 '063':['ん？ 何回もどうしたの？','もう、落ち着いてよ。','少し休ませてね。'],
 '064':['おっと、飛ばしすぎ！','それ以上はオーバーヒート！','ピットインする！'],
 '065':['異議あり！ 連打が多い！','これ以上は審議を中断する！','ただいま休廷中。'],
 '066':['あれ？ また？','いくら返しても終わらないね。','少し時間を巻き戻したいな。'],
 '067':['そんなに急がなくても。','波が荒くなってきたね。','ちょっと静かにしていよう。'],
 '068':['何度も呼ばなくて大丈夫だ。','守るにも休息が必要だぞ。','今はそっとしておいてくれ。'],
 '069':['そんなに何度もどうした？','追い盛りにも限度があるぞ！','もうお腹いっぱいだ。'],
 '070':['えっ……また？','そ、そんなに見ないで……。','ちょっと隠れていい？'],
 '071':['まあ、何度もどうなさいました？','少しお静かにお願いしますね。','しばらくお祈りさせてください。'],
 '072':['ん？ たこぴに何か用たこ？','つんつんしすぎたこ！','たこぴ、ちょっと休憩するたこ！']
 };
 const activityLines={
 '052':['ちょっと保管場所を確認してきます。','ここなら角を守れそう。','近すぎましたか？','湿度よし、今日も良好。'],
 '053':['ひとっ走りしてくる！','ここだよ！ もう見つけた？','即接近！ びっくりした？','じっとしていられない！'],
 '054':['ちょっと散歩だにゃ。','じーっ……。','にゃ！ 近いかにゃ？','ここでひなたぼっこだにゃ。'],
 '055':['ちょっと道の先を見てくる。','こっちにも道があるよ。','おっと、行き止まりかな？','次はどこへ行こうか。'],
 '056':['周辺を探索します。','画面端の座標を確認。','接近距離、計測完了。','経路を再検索しました。'],
 '057':['ちょっと寄り道してくるね。','こんなところに来ちゃった。','ねえ、面白いこと思いついた！','この部屋、もっと面白くできそう。'],
 '058':['掘り出し物を探してくる。','ここからならよく見えるな。','何かいい話がありそうだな。','さて、次は何に投資するか。'],
 '059':['ちょっと先へ行ってくる！','ここも先頭かな？','お先に失礼！','よし、位置取り完了！'],
 '060':['ちょっとあっちさ行ってくるべ。','こっちさもいるべ。','なんだ、まだ見でだのが。','せばだば、気分転換だべ。'],
 '061':['ちょっと味を確かめてくる。','ここからじっくり観察。','近づいてみると……なるほど。','うん、いい焼き加減だ。'],
 '062':['3秒だけ席を外すね！','3、2、1……発見！','カウント中に近づいちゃった。','ワン、ツー、スリー！'],
 '063':['ちょっと水分補給してくる。','ここは濡れてないかな？','近すぎたらごめんね。','今日は水槽も元気だね。'],
 '064':['ピットインしてくる！','コーナーから登場！','ドリフトで接近！','ちょっと走りたくなった！'],
 '065':['一時休廷とする！','こちらからも確認する。','証拠を拡大して確認！','審議を再開しよう。'],
 '066':['ちょっと返してくるね。','こっち側も確認しないと。','近づきすぎたら戻ればいい。','時間を少し戻したいな。'],
 '067':['ちょっと潮を見てくる。','ここなら波がよく見えるかな。','おっと、近くまで来たね。','静かな波の音がする。'],
 '068':['周囲を確認してくる。','こっちも見張っておこう。','大丈夫、ここにいるぞ。','異常なし。'],
 '069':['もう一盛りしてくる。','ここにも盛れるかな？','お腹空いてないか？','追い盛りの準備完了！'],
 '070':['……ちょっと隠れてくる。','ここなら見えないかな……。','あ……近すぎた？','……静かだね。'],
 '071':['少しお祈りしてまいります。','こちらから失礼いたします。','あら、近づきすぎましたね。','今日も良い日になりますように。'],
 '072':['ちょっとお出かけするたこ。','こっそり覗いてるたこ。','ぬっ！ たこぴたこ！','たこぴ、じっとしてられないたこ！']
 };
 const idleMonologues={"052":[["この部屋、湿度は大丈夫かな。","カードを並べ直そうかな。","角まできれいだと気持ちがいい。","未開封の音っていいですね。","保管箱がもう一つ欲しいな。","たこ焼きだけは未開封にしておけませんね。"],["少し状態を整えましょう。","休憩も大切なメンテナンスです。"],["今日は保存モードにしたいですね。","これ以上の劣化は避けたいです。"]],"053":[["あー、体を動かしたい！","次は何をしようかな！","もう準備できてるよ！","焼きたてなら即食べたい！","待ち時間も何かできそう！","よし、靴ひもチェック！"],["さすがにちょっと息切れした！","水を飲んだらまた行けるかな。"],["今だけは全力で休もう。","充電ゼロだ……。"]],"054":[["ふぁ～……眠いにゃ。","あそこに日なたがあるにゃ。","しっぽをお手入れするにゃ。","カリカリの時間かにゃ？","窓の外に何かいるにゃ。","箱の中は落ち着くにゃ。"],["肉球がちょっと疲れたにゃ。","丸くなって休みたいにゃ。"],["すぴー……にゃ。","今日はもう寝るにゃ……。"]],"055":[["次の道はどんな景色かな。","靴の泥を落としておこう。","遠くまで歩くと気持ちいいよね。","まだ行ったことのない道があるんだ。","地図に小さな印をつけよう。","帰り道も楽しみだな。"],["少し足を休めようかな。","遠回りは元気になってからだね。"],["今日はここを終点にしよう。","もう一歩は明日のために。"]],"056":[["現在地、異常なし。","周辺のたこ焼き店を検索中。","目的地までの経路を保存しました。","地図データを更新しています。","最短経路とは限りませんね。","休憩地点を追加しました。"],["バッテリー残量が減少しています。","休憩経路を再検索します。"],["省電力モードに移行します。","充電を強く推奨します。"]],"057":[["あっ、いいこと思いついた。","でも先にこっちも試したいな。","寄り道のほうが楽しいこともあるよね。","今日のひらめき、メモしておこう。","この部屋で何か作れないかな。","予定通りじゃなくても面白いね。"],["ちょっと頭を空っぽにしよう。","休憩中にもアイデアが浮かぶかも。"],["今日はメモだけして寝よう。","寄り道する元気も残ってないや。"]],"058":[["さて、今日の相場はどうかな。","小銭も積もれば札束だ。","掘り出し物の匂いがするな。","これは経費で落ちるだろうか。","たこ焼き代は別にしておこう。","財布を眺めるだけでは増えないな。"],["体力の収支が赤字になりそうだ。","そろそろ休養に投資するか。"],["本日の取引は終了だな。","体力の相場が底を打ったぞ。"]],"059":[["一番乗りっていい響きだね。","みんな、もう準備できたかな。","次のスタートが待ち遠しい！","ここから先も先頭で行きたいね。","先に行くなら道を確かめなきゃ。","ゴールまで気を抜かないよ。"],["少しペースを落とそうかな。","先頭にも休憩時間は必要だね。"],["今日は先頭を譲るよ。","今は最後尾で休ませてね。"]],"060":[["せばだば、何すっかなぁ。","あったけぇの食いてぇな。","今日は風も静かだべ。","なんぼか片付けるべか。","まあ、のんびりもいいべさ。","お茶っこでも飲むべ。"],["ちょっと疲れだなぁ。","無理さねぇで休むべか。"],["せば、今日は寝るべ。","もう動げねぇべ……。"]],"061":[["焼きたての香りが恋しいな。","ソースの加減も大切だ。","一口目は慎重にいこう。","同じ料理でも温度で印象が変わるね。","今日はどんな味に出会えるかな。","先入観は置いておこう。"],["味覚を休ませる時間も必要だ。","ちょっと集中力が落ちてきたな。"],["今は正確な判定ができない。","今日は味覚も休養だね。"]],"062":[["ワン、ツー、スリー！","次のゴングはまだかな。","軽く準備運動しておこう！","いい勝負がしたいね！","最後の3秒まで諦めない！","そろそろ応援が聞こえそうだ！"],["レフェリー、タイムを！","ちょっと息を整えよう！"],["ゴング……今日は試合終了！","もう立てない、カウントストップ！"]],"063":[["水槽の様子を見ておこう。","今日も漏れはないみたい。","湿気対策は万全かな。","水の音って落ち着くね。","小さな隙間も要チェック。","点検は早めに済ませておこう。"],["そろそろパッキンの点検が必要かな。","少し水分補給しよう。"],["全面メンテナンスが必要だね。","今日は水槽のそばで休もう。"]],"064":[["コーナーの夢を見そうだ。","タイヤの調子はどうかな。","きれいに曲がれると気持ちいい！","次のコースは楽しみだな。","ブレーキも大事なんだよね。","一周だけ走りたいな。"],["そろそろピットインかな。","エンジンを冷まそう。"],["燃料切れだ……。","今日は完全にエンジン停止！"]],"065":[["本日の証拠品はたこ焼きか。","事実確認を怠ってはいけない。","資料を整理しておこう。","異議のない一日だといいな。","公平さは忘れてはならない。","休廷中のお茶は認めよう。"],["審理を一度中断しよう。","頭を冷やす時間も必要だ。"],["本日は閉廷とする。","休廷の異議は認めないぞ。"]],"066":[["鉄板の温度が気になるな。","きれいに丸く返したいね。","もう少し待つのも技なんだ。","手首をほぐしておこう。","焼き色が揃うと嬉しいね。","最後の一個も丁寧に。"],["腕を少し休めようかな。","鉄板も休ませておこう。"],["今日はもう返せそうにないな。","火を止めてひと休みしよう。"]],"067":[["波の音が恋しいな。","知内の海は今日も穏やかかな。","潮風に当たりたいね。","カキの様子を見に行きたいな。","港の夕暮れっていいよね。","風が止むまで待とうか。"],["潮が落ち着くまで休もう。","少し波に揺られて疲れたね。"],["今日は港で休ませてもらうよ。","もう沖へ出るのは明日だね。"]],"068":[["周囲に異常はなさそうだ。","仲間の様子も気になるな。","守りの備えを確認しよう。","静かな時間も悪くない。","何事もないのが一番だ。","次に備えておくぞ。"],["少し体勢を立て直すか。","守るためにも休まねばな。"],["今は休息を優先する。","今日は誰かに見張りを任せたいな。"]],"069":[["もう一皿いけそうだな。","山盛りを見ると元気になるぞ。","追い盛りの具材は足りるかな。","腹ごしらえも大事だ。","最後の一個は誰に渡そうか。","たこ焼きは分け合うとうまいぞ。"],["ちょっと盛りすぎたかな。","腹も体力も落ち着かせよう。"],["もう一個も盛れないぞ……。","今日はお腹いっぱい、休憩だ。"]],"070":[["……波の音、聞こえるかな。","墨が出ないといいな……。","ここは静かで落ち着くね。","もう少しだけ勇気を出したいな。","イカ墨の色って不思議だね。","……お茶、飲もうかな。"],["ちょっと緊張しちゃった……。","静かなところで深呼吸したいな。"],["今日はもう隠れていたいな……。","墨も体力も出ないよ……。"]],"071":[["今日も穏やかな一日ですね。","おみくじの箱を整えましょう。","境内のお掃除は済みました。","どなたかお参りに来るかしら。","良いご縁に恵まれますように。","お茶が冷めないうちにいただきましょう。"],["少し心を整えましょうか。","休息も修行のうちですよ。"],["今日はお休みのお告げですね。","静かにお祈りして過ごしましょう。"]],"072":[["新しいカードを考え中たこ。","ドット絵は角が命たこ！","パックの中身が気になるたこ。","今日も何か作りたいたこ。","たこ焼きの匂いがするたこ！","次のゲームはどんなのにするたこ？"],["ちょっと休憩したいたこ。","アイデアはあるけど体力がないたこ。"],["たこぴ、充電切れたこ……。","今日はカードを眺めて寝るたこ。"]]};
 const lastRoomVoice=new Map();
 function chooseRoomVoice(id,kind,pool){const key=id+':'+kind,prev=lastRoomVoice.get(key),a=[...new Set(pool)].filter(v=>v!==prev);const list=a.length?a:pool;const msg=list[Math.floor(Math.random()*list.length)];lastRoomVoice.set(key,msg);return msg;}
 const sceneKinds=['center','edgeL','edgeR','cornerR','cornerL','hideL','hideR','bottom','wander','tilt'];
 const sceneProfiles={precise:['edgeR','tilt','center'],quick:['wander','cornerR','hideR'],strong:['center','cornerR','wander'],brave:['cornerL','center','edgeR'],relaxed:['hideL','edgeL','wander'],steady:['wander','tilt','edgeR'],shy:['edgeL','edgeR','hideL','bottom'],grace:['tilt','edgeR','hideR'],curious:['bottom','cornerR','edgeL','center']};
 const sceneDurations={center:[1400,5000,1400],edgeL:[2400,5000,1800],edgeR:[2400,5000,1800],cornerL:[1700,5000,1500],cornerR:[1700,5000,1500],hideL:[1400,3500,1400],hideR:[1400,3500,1400],bottom:[2400,5000,1600],wander:[1600,3000,1600],tilt:[900,2600,900]};
 let scene='center',lastScene='',sceneDur=sceneDurations.center,scenePreviewIndex=0;
 function pickScene(requested){
  if(sceneKinds.includes(requested))return requested;
  if(requested==='all')return sceneKinds[(scenePreviewIndex++)%sceneKinds.length];
  const id=String(state.characterId).slice(-3),personal=id==='070'?['hideL','edgeL','edgeR','bottom']:id==='054'?['hideL','edgeR','bottom']:id==='072'?['cornerR','bottom','wander','edgeL']:sceneProfiles[state.personality]||[];
  const pool=[...sceneKinds,...personal,...personal].filter(k=>k!==lastScene);
  return pool[Math.floor(Math.random()*pool.length)];
 }
 const now=()=>Date.now(),cool=60000,sessionKey='test18_room_peek_last_v1';
 let lastInput=now(),nextTry=lastInput+14000+Math.random()*8000,lastShown=0,phase='',started=0,activeKey='',previewMode=null,previewUsed=false,previewNext=0;
 let tapCount=0,lastTap=0,talkUntil=0,quietUntil=0,talkKey='',lastTier=-1,normalKey='',talking=false;
 try{lastShown=Number(sessionStorage.getItem(sessionKey))||0}catch(e){}
 let idleSpeechKey='',idleSpeaking=false,nextIdleSpeech=0;
 function planIdleSpeech(t,first=false){nextIdleSpeech=t+(first?4000+Math.random()*1500:8000+Math.random()*5000);}
 function showIdleSpeech(t){
  const id=String(state.characterId).slice(-3),groups=idleMonologues[id];
  if(!groups)return;
  const ratio=Number(state.hp)/Math.max(1,maxTrainingHP()),tier=fatigueActive()||ratio<=.3?2:ratio<=.6?1:0;
  talkKey=key();talk.textContent=chooseRoomVoice(id,'idle'+tier,groups[tier]);talk.dataset.mood='normal';room.dataset.talk='normal';talk.hidden=false;talking=true;idleSpeaking=true;talkUntil=t+4500;positionTalk();planIdleSpeech(t);
 }
 function key(){return [state.sponsorCareerId,state.characterId,state.day].join(':')}
 function eligible(manual=false){
  if(window.__chronicleTitleActive||typeof state==='undefined'||!state.characterId||state.setup!=='ready'||state.careerEnded||state.evicted||state.eventPending||document.hidden)return false;
  if(room.matches('.training,.event,.rv455')||window.ChronicleRoomVisit?.active()||!document.getElementById('overlay')?.classList.contains('hidden')||document.getElementById('dxGameHost')?.classList.contains('on')||document.getElementById('sleepCurtain')?.classList.contains('active')||document.querySelector('#jetPracticeChooser:not([hidden])'))return false;
  const r=room.getBoundingClientRect(),h=window.innerHeight||document.documentElement.clientHeight;
  const visible=Math.min(r.bottom,h)-Math.max(r.top,0),c=ch.getBoundingClientRect(),cv=Math.min(c.bottom,h)-Math.max(c.top,0);
  return r.height>0&&(manual?visible>0:visible>=Math.min(140,r.height*.25)&&c.height>0&&cv>=Math.min(90,c.height*.35))&&ch.complete&&ch.naturalWidth>0;
 }
 function stop(){if(!phase)return;phase='';delete room.dataset.peek;delete room.dataset.peekKind;line.textContent='';line.hidden=true;clearOverflow();closeFace=null;activeKey='';if(previewMode==='all')previewNext=now()+1800}
 function hideTalk(){talk.hidden=true;talking=false;idleSpeaking=false;clearOverflow();delete room.dataset.talk}
 function resetTalk(){hideTalk();tapCount=0;lastTap=0;quietUntil=0;lastTier=-1;talkKey=''}
 function interact(e){if(e?.type==='resize'){if(!eligible(true)){stop();hideTalk()}return}lastInput=now();nextTry=lastInput+14000+Math.random()*8000;nextIdleSpeech=Math.max(nextIdleSpeech,lastInput+3000);stop();if(e?.type==='scroll'||e?.type==='resize'){if(idleSpeaking)hideTalk();return}if(idleSpeaking||(e?.target!==ch&&e?.target!==face))hideTalk()}
 let closeFace=null;
 const overflow=document.createElement('div');overflow.className='roomOverflowTalk';overflow.hidden=true;room.insertAdjacentElement('afterend',overflow);
 function showOverflow(value){overflow.textContent=value;overflow.hidden=false}
 function clearOverflow(){overflow.hidden=true;overflow.textContent=''}
 function faceBounds(x,y,w,h,scale=1,angle=0){
  const a=angle*Math.PI/180,co=Math.cos(a),si=Math.sin(a);
  const points=[[0,0],[w,0],[0,h*.60],[w,h*.60]].map(([u,v])=>[x+scale*(u*co-v*si),y+scale*(u*si+v*co)]);
  return {left:Math.min(...points.map(p=>p[0])),right:Math.max(...points.map(p=>p[0])),top:Math.min(...points.map(p=>p[1])),bottom:Math.max(...points.map(p=>p[1]))};
 }
 function clipFace(b,W,H){
  const cap=(v,a,z)=>Math.max(a,Math.min(z,v));
  return {left:cap(b.left,0,W),right:cap(b.right,0,W),top:cap(b.top,0,H),bottom:cap(b.bottom,0,H)};
 }
 function bubbleCandidates(b,W,H,measure){
  const pad=8,gap=10,topLimit=50,minW=84;
  const cl=(v,a,z)=>Math.max(a,Math.min(z,v)),out=[],midX=(b.left+b.right)/2,midY=(b.top+b.bottom)/2;
  for(const side of ['left','right']){
   const avail=side==='left'?b.left-gap-pad:W-b.right-gap-pad;
   if(avail<minW)continue;
   const width=Math.min(Math.floor(W*.44),Math.floor(avail)),height=measure(width);
   if(height>H-topLimit-pad)continue;
   const x=side==='left'?b.left-gap-width:b.right+gap,y=cl(midY-height/2,topLimit,H-pad-height);
   out.push({side,x,y,width,height,score:100+avail/W});
  }
  for(const side of ['below','above']){
   const avail=side==='below'?H-pad-b.bottom-gap:b.top-topLimit-gap;
   if(avail<24)continue;
   const width=Math.min(W-2*pad,Math.max(minW,Math.floor(W*.78))),height=measure(width);
   if(height>avail)continue;
   const x=cl(midX-width/2,pad,W-width-pad),y=side==='below'?Math.max(topLimit,b.bottom+gap):b.top-gap-height;
   if(y+height>H-pad||y<topLimit)continue;
   out.push({side,x,y,width,height,score:50+avail/H,tail:cl(midX-x,14,width-14)});
  }
  return out.sort((a,b)=>b.score-a.score)[0]||null;
 }
 function placeBubble(el,box){
  const W=room.clientWidth,H=room.clientHeight,b=clipFace(box,W,H);
  const measure=width=>{el.style.width=width+'px';return el.offsetHeight};
  const p=bubbleCandidates(b,W,H,measure);
  if(!p)return false;
  el.dataset.side=p.side;el.style.width=p.width+'px';el.style.left=p.x+'px';el.style.right='auto';el.style.top=p.y+'px';el.style.bottom='auto';
  if(p.tail!==undefined)el.style.setProperty('--tail-x',p.tail+'px');
  return true;
 }
 function positionTalk(){
  const r=room.getBoundingClientRect(),c=ch.getBoundingClientRect(),nw=ch.naturalWidth,nh=ch.naturalHeight;
  if(!nw||!nh)return;
  const fit=Math.min(c.width/nw,c.height/nh),w=nw*fit,h=nh*fit;
  const x=c.left-r.left-room.clientLeft+(c.width-w)/2,y=c.top-r.top-room.clientTop+(c.height-h)/2;
  const b=faceBounds(x,y,w,h);
  talk.hidden=false;clearOverflow();
  if(!placeBubble(talk,b)){
   // Last resort: use the area below the face; never put text on the face.
   talk.style.width=Math.floor(room.clientWidth*.8)+'px';talk.style.left='10%';talk.style.right='auto';talk.style.top='auto';talk.style.bottom='8px';talk.dataset.side='below';
   if(room.clientHeight-8-talk.offsetHeight<b.bottom+8){showOverflow(talk.textContent);talk.hidden=true;}
  }
 }
 function positionPeekLine(){
  if(!closeFace||line.hidden)return;
  if(!placeBubble(line,closeFace)){
   line.style.width=Math.floor(room.clientWidth*.8)+'px';line.style.left='10%';line.style.right='auto';line.style.top='auto';line.style.bottom='8px';line.dataset.side='below';
   // If there is genuinely no interior space, reserve a separate caption outside the room.
   const b=clipFace(closeFace,room.clientWidth,room.clientHeight);
   if(room.clientHeight-8-line.offsetHeight<b.bottom+8){showOverflow(line.textContent);line.hidden=true;}
  }
 }
 function speak(){
  if(!eligible(true))return;const t=now(),k=key(),id=String(state.characterId).slice(-3);
  stop();lastInput=t;nextTry=t+20000+Math.random()*15000;
  if(talkKey!==k){resetTalk();talkKey=k}
  if(t<quietUntil)return;
  if(t-lastTap>6000){tapCount=0;lastTier=-1}
  lastTap=t;tapCount++;
  const tier=tapCount>=10?3:tapCount>=7?2:tapCount>=4?1:0;
  const pool=reactions[id]||['ちょっと待ってね。','もう、しつこいよ。','少し休ませてね。'];
  const personality=state.personality;
  const gentle=['relaxed','shy','grace','precise'].includes(personality)||['054','070','071'].includes(id);
  let mood='normal',msg;
  if(tier===0){renderCharacterSpeech(normalKey===k);normalKey=k;msg=source.textContent.replace(/^💬\s*/u,'')}
  else{
   if(lastTier===tier&&talking)return;
   msg=chooseRoomVoice(id,'reaction'+tier,[pool[tier-1],...(ROOM_EXTRA_LINES[id]?[ROOM_EXTRA_LINES[id][2][tier-1]]:[])]);mood=tier===1?'warn':gentle||tier===3?'quiet':'upset';
   if(tier===3)quietUntil=t+7000;
  }
  lastTier=tier;talk.textContent=msg;talk.dataset.mood=mood;room.dataset.talk=mood;talk.hidden=false;talking=true;
  talkUntil=t+(tier===3?3300:3000);positionTalk();
 }
 function begin(t,isPreview,requested=null){
  hideTalk();
  scene=pickScene(requested||(isPreview?(previewMode==='1'?'center':previewMode):null));lastScene=scene;sceneDur=sceneDurations[scene];
  const id=String(state.characterId).slice(-3),pool=voices[id]||['あれ？ 見られてる？','誰かいる？','見られてる気がする……。'];
  const a=activityLines[id]||['少し出かけてくるね。','ここから見てるよ。','近すぎたかな？','気分転換中。'];
  const extra=ROOM_EXTRA_LINES[id],activity=(i)=>chooseRoomVoice(id,'activity'+i,[a[i],...(extra?[extra[3][i]]:[])]);
  let msg=chooseRoomVoice(id,'peek',[...pool,...(extra?.[1]||[])]);
  if(scene.startsWith('hide'))msg=activity(0);
  else if(scene.startsWith('edge'))msg=Math.random()<.30?'':(Math.random()<.7?activity(1):msg);
  else if(scene.startsWith('corner')||scene==='bottom')msg=Math.random()<.8?activity(2):msg;
  else if(scene==='wander'||scene==='tilt')msg=activity(3);
  face.src=ch.currentSrc||ch.src;line.textContent='';line.hidden=true;face.dataset.line=msg;
  activeKey=key();phase='notice';started=t;room.dataset.peek='notice';room.dataset.peekKind=scene;
  if(scene.startsWith('hide')){talk.textContent=msg;talk.dataset.mood='normal';talk.hidden=false;talking=true;talkUntil=t+950;positionTalk()}
  if(isPreview)previewUsed=true;else{lastShown=t;try{sessionStorage.setItem(sessionKey,String(t))}catch(e){}}
 }
 function prepareZoom(){
  const r=room.getBoundingClientRect(),b=ch.getBoundingClientRect(),nw=face.naturalWidth,nh=face.naturalHeight;
  const fit=Math.min(b.width/nw,b.height/nh),w=nw*fit,h=nh*fit;
  const x=b.left-r.left-room.clientLeft+(b.width-w)/2,y=b.top-r.top-room.clientTop+(b.height-h)/2;
  const W=room.clientWidth,H=room.clientHeight;
  let scale=Math.max(1,H*1.62/h),tx=(W-w*scale)/2,ty=50,angle=0,inAnim='roomPeekIn',outAnim='roomPeekOut';
  const left=scene.endsWith('L'),away=left?-w-20-x:W+20-x;
  if(scene.startsWith('edge')){
   scale=Math.min(1.65,Math.max(1.15,H*.76/h));tx=left?-w*scale*.5:W-w*scale*.5;ty=Math.max(55,H-h*scale-12);
   inAnim='roomPeekEdgeIn';outAnim='roomPeekEdgeOut';
  }else if(scene.startsWith('corner')){
   scale=Math.max(1,H*1.52/h);angle=left?12:-12;tx=left?-w*scale*.12:W-w*scale*.72;ty=H*.17;
  }else if(scene.startsWith('hide')){
   scale=1;tx=x+away;ty=y;
  }else if(scene==='bottom'){
   scale=Math.max(1,H*1.52/h);tx=(W-w*scale)/2;ty=H*.47;inAnim='roomPeekBottomIn';
  }else if(scene==='wander'){
   scale=1;tx=x>W*.38?Math.max(8,W*.16):Math.min(W-w-8,W*.68);ty=y;inAnim='roomPeekWanderIn';outAnim='roomPeekWanderOut';
  }else if(scene==='tilt'){
   scale=1.14;tx=Math.min(W-w*scale-8,Math.max(8,x-8));ty=y-12;angle=8;
  }
  // Reserve dialogue space when a close-up is too wide for side bubbles.
  // Only the zoom endpoint is adjusted, never the standing size or the 5-second hold.
  if(face.dataset.line&&!scene.startsWith('hide')){
   const needsRoom=()=>{const b=clipFace(faceBounds(tx,ty,w,h,scale,angle),W,H);return !bubbleCandidates(b,W,H,width=>Math.ceil(face.dataset.line.length/Math.max(1,Math.floor((width-22)/15)))*22+18)};
   if(needsRoom()&&(scene==='center'||scene.startsWith('corner'))){
    const originalCenter=tx+w*scale/2;
    for(let attempt=0;attempt<12&&needsRoom()&&scale>1;attempt++){scale=Math.max(1,scale*.94);tx=originalCenter-w*scale/2;}
   }
  }
  closeFace=faceBounds(tx,ty,w,h,scale,angle);
  Object.assign(face.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
  const vars={'--peek-x':(tx-x)+'px','--peek-y':(ty-y)+'px','--peek-scale':String(scale),'--peek-angle':angle+'deg','--peek-away':away+'px','--peek-away-y':(H-y+25)+'px','--peek-in':inAnim,'--peek-out':outAnim,'--peek-duration':sceneDur[0]+'ms','--peek-back':sceneDur[2]+'ms'};
  for(const k in vars)face.style.setProperty(k,vars[k]);
 }
 const ground=document.createElement('div');ground.className='roomGroundShadow';ground.setAttribute('aria-hidden','true');ground.hidden=true;room.insertBefore(ground,ch);
 function updateGround(){
  if(!state.characterId||state.setup!=='ready'||state.careerEnded||state.evicted||room.matches('.training,.event,.awakening')||!ground||!ch.complete||!ch.naturalWidth||!ch.naturalHeight){if(ground)ground.hidden=true;return}
  const rect=ch.getBoundingClientRect(),r=room.getBoundingClientRect();
  if(!rect.width||!rect.height){ground.hidden=true;return}
  const w=Math.min(rect.width,rect.height*ch.naturalWidth/ch.naturalHeight);
  const bottom=parseFloat(getComputedStyle(ch).bottom);
  if(!Number.isFinite(bottom)){ground.hidden=true;return}
  const x=rect.left-r.left-room.clientLeft+rect.width/2;
  ground.style.left=x+'px';const catInset=state.characterId==='TN-054'?Math.min(rect.height,w*ch.naturalHeight/ch.naturalWidth)*.21:0;ground.style.top=(room.clientHeight-bottom+1-catInset)+'px';ground.style.width=Math.max(22,Math.min(78,w*.55))+'px';ground.hidden=false;
 }
 function tick(){
  updateGround();
  const t=now();
  if(!eligible(true)){stop();resetTalk();idleSpeechKey='';lastInput=t;nextTry=t+14000;return}
   if(!eligible()){stop();if(talkKey&&talkKey!==key())resetTalk();if(idleSpeaking||talking&&t>=talkUntil)hideTalk();else if(talking)positionTalk();idleSpeechKey='';lastInput=t;nextTry=t+14000;return}
  if(idleSpeechKey!==key()){idleSpeechKey=key();planIdleSpeech(t,true);}
  if(talkKey&&talkKey!==key())resetTalk();
  if(talking&&t>=talkUntil)hideTalk();else if(talking)positionTalk();
  if(phase){
   if(activeKey!==key()){interact();return}
   if(phase==='notice'&&t-started>=450){
    if(!face.complete||!face.naturalWidth){if(t-started>1600)stop();return}
    prepareZoom();phase='approach';started=t;room.dataset.peek='approach';
   }else if(phase==='approach'&&t-started>=sceneDur[0]){phase='close';started=t;room.dataset.peek='close';line.textContent=face.dataset.line;line.hidden=scene.startsWith('hide')||!face.dataset.line;positionPeekLine()}
   else if(phase==='close'&&t-started>=sceneDur[1]){phase='return';started=t;line.hidden=true;clearOverflow();room.dataset.peek='return'}
   else if(phase==='return'&&t-started>=sceneDur[2]){stop();if(scene.startsWith('hide')){const id=String(state.characterId).slice(-3);talk.textContent=chooseRoomVoice(id,'return',[id==='072'?'ただいまたこ！':id==='054'?'ただいまにゃ。':id==='056'?'探索を終了しました。':id==='071'?'戻りました。':id==='060'?'戻ったべ。':'ただいま。',...(ROOM_EXTRA_LINES[id]?.[4]||[])]);talk.dataset.mood='normal';talk.hidden=false;talking=true;talkUntil=t+2300;positionTalk()}}
   return;
  }
  if(previewMode&&(previewMode==='all'?t>=previewNext:!previewUsed)&&t-lastInput>=2500&&!talking){begin(t,true);return}
  // Major room scenes take priority; ordinary monologues never interrupt them or taps.
  if(talking||t<quietUntil)return;
  if(t-lastInput>=14000&&t-lastShown>=cool&&t>=nextTry&&(!room.dataset.motion||['idle','rest'].includes(room.dataset.motion))){
   nextTry=t+10000+Math.random()*8000;begin(t,false,lastScene?null:'center');return;
  }
  if(!previewMode&&t>=nextIdleSpeech&&t-lastInput>=3000&&t-lastTap>=3000&&(!room.dataset.motion||['idle','rest'].includes(room.dataset.motion)))showIdleSpeech(t);
 }
 // Capture the initial touch before idle/peek motion changes the hit target. Scrolls and duplicate synthetic clicks are ignored.
 let touchTap=null,lastTouchSpeak=-Infinity;
 window.addEventListener('pointerdown',e=>{if((e.pointerType==='touch'||e.pointerType==='pen')&&(e.target===ch||e.target===face)&&eligible(true))touchTap={id:e.pointerId,x:e.clientX,y:e.clientY,t:now()};else touchTap=null},{capture:true,passive:true});
 window.addEventListener('pointercancel',e=>{if(touchTap?.id===e.pointerId)touchTap=null},{capture:true,passive:true});
 window.addEventListener('pointerup',e=>{const p=touchTap;if(!p||p.id!==e.pointerId)return;touchTap=null;if(now()-p.t<=750&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<=16&&eligible(true)){lastTouchSpeak=now();speak()}},{capture:true,passive:true});
 function clickSpeak(e){if(now()-lastTouchSpeak<500)return;speak()}
 ch.addEventListener('click',clickSpeak);face.addEventListener('click',clickSpeak);
 ch.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)speak()}});
 for(const e of ['pointerdown','touchstart','keydown','wheel','scroll','resize'])window.addEventListener(e,interact,{capture:true,passive:true});
 document.addEventListener('visibilitychange',interact);setInterval(tick,100);
})();
