
/* data: chronicle-legacy-race-data.js */

'use strict';
const CARDS=[{"id": "TN-051", "name": "夢の入り口", "rarity": "SA", "img": "https://takoyaki-card.com/town/assets/images/2nd/51sa.png"}, {"id": "TN-052", "name": "未開封保護タコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/52r.png"}, {"id": "TN-053", "name": "即バリタコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/53r.png"}, {"id": "TN-054", "name": "タコにゃん", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/54r.png"}, {"id": "TN-055", "name": "踏破タコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/55r.png"}, {"id": "TN-056", "name": "ナビタコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/56r.png"}, {"id": "TN-057", "name": "人生寄り道タコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/57r.png"}, {"id": "TN-058", "name": "札束タコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/58r.png"}, {"id": "TN-059", "name": "さきがけタコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/59r.png"}, {"id": "TN-060", "name": "せばだばタコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/60r.png"}, {"id": "TN-061", "name": "舌判定タコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/61r.png"}, {"id": "TN-062", "name": "3カウントタコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/62r.png"}, {"id": "TN-063", "name": "防水タコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/63r.png"}, {"id": "TN-064", "name": "ドリフトタコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/64r.png"}, {"id": "TN-065", "name": "法廷タコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/65r.png"}, {"id": "TN-066", "name": "返し職人タコ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/66r.png"}, {"id": "TN-067", "name": "潮見カキ民", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/67r.png"}, {"id": "TN-068", "name": "覚悟タコ民・護", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/68r.png"}, {"id": "TN-069", "name": "覚悟タコ民・盛", "rarity": "R", "img": "https://takoyaki-card.com/town/assets/images/2nd/69r.png"}, {"id": "TN-070", "name": "漫たこ喫茶", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/70.png"}, {"id": "TN-071", "name": "たこ焼きは見ていた", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/71.png"}, {"id": "TN-072", "name": "犯人はたこ焼きだった", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/72.png"}, {"id": "TN-073", "name": "塩ふりすぎ職人", "rarity": "SR", "img": "https://takoyaki-card.com/town/assets/images/2nd/73sr.png"}, {"id": "TN-074", "name": "伝説のバグ技", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/74.png"}, {"id": "TN-075", "name": "母ちゃん乱入イベント", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/75.png"}, {"id": "TN-076", "name": "焼かれた脇役", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/76.png"}, {"id": "TN-077", "name": "シーリングマスター", "rarity": "UR", "img": "https://takoyaki-card.com/town/assets/images/2nd/77ur.png"}, {"id": "TN-078", "name": "たこ焼きクレーン", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/78.png"}, {"id": "TN-079", "name": "執刀開始焼き", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/79.png"}, {"id": "TN-080", "name": "豪雪更新", "rarity": "SR", "img": "https://takoyaki-card.com/town/assets/images/2nd/80sr.png"}, {"id": "TN-081", "name": "活魚トッピング", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/81.png"}, {"id": "TN-082", "name": "大丈夫です常連", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/82.png"}, {"id": "TN-083", "name": "たこ焼きカット", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/83.png"}, {"id": "TN-084", "name": "過剰包装焼き", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/84.png"}, {"id": "TN-085", "name": "たこ焼きEYE", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/85.png"}, {"id": "TN-086", "name": "正面限定焼き", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/86.png"}, {"id": "TN-087", "name": "一舟千金", "rarity": "SR", "img": "https://takoyaki-card.com/town/assets/images/2nd/87sr.png"}, {"id": "TN-088", "name": "たこ焼きメリーゴーランド", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/88.png"}, {"id": "TN-089", "name": "たこ焼き熱気球", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/89.png"}, {"id": "TN-090", "name": "ゼロの代償", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/90.png"}, {"id": "TN-091", "name": "ヨウコの悲鳴", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/91.png"}, {"id": "TN-092", "name": "タコ入り娘", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/92.png"}, {"id": "TN-093", "name": "収穫の時間", "rarity": "SR", "img": "https://takoyaki-card.com/town/assets/images/2nd/93sr.png"}, {"id": "TN-094", "name": "配達圏外", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/94.png"}, {"id": "TN-095", "name": "なりすまし焼き", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/95.png"}, {"id": "TN-096", "name": "札束熟成", "rarity": "UR", "img": "https://takoyaki-card.com/town/assets/images/2nd/96ur.png"}, {"id": "TN-097", "name": "かわいいは暴力です", "rarity": "SR", "img": "https://takoyaki-card.com/town/assets/images/2nd/97sr.png"}, {"id": "TN-098", "name": "たこメン総選挙", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/98.png"}, {"id": "TN-099", "name": "かつお武士", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/99.png"}, {"id": "TN-100", "name": "御神木・たこや木", "rarity": "LR", "img": "https://takoyaki-card.com/town/assets/images/2nd/100lr.png"}, {"id": "TN-101", "name": "たこやきゅう大会 前半戦", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/101.png"}, {"id": "TN-102", "name": "たこやきゅう大会 後半戦", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/102.png"}, {"id": "TN-103", "name": "お爺ちゃんの注文", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/103.png"}, {"id": "TN-104", "name": "フライング完食", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/104.png"}, {"id": "TN-105", "name": "タコストラダムスの大予言", "rarity": "SR", "img": "https://takoyaki-card.com/town/assets/images/2nd/105sr.png"}, {"id": "TN-106", "name": "自己責任焼き", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/106.png"}, {"id": "TN-107", "name": "漏れ焼き", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/107.png"}, {"id": "TN-108", "name": "たこ焼きポケベル", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/108.png"}, {"id": "TN-109", "name": "電柱ガーディアン", "rarity": "SR", "img": "https://takoyaki-card.com/town/assets/images/2nd/109sr.png"}, {"id": "TN-110", "name": "海の向こう", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/110.png"}, {"id": "TN-111", "name": "たこ焼きの夢", "rarity": "UR", "img": "https://takoyaki-card.com/town/assets/images/2nd/111ur.png"}, {"id": "TN-112", "name": "尖りの果て", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/112.png"}, {"id": "TN-113", "name": "実質増量", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/113.png"}, {"id": "TN-114", "name": "コンサル監修焼き", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/114.png"}, {"id": "TN-115", "name": "ふるたこ納税", "rarity": "SR", "img": "https://takoyaki-card.com/town/assets/images/2nd/115sr.png"}, {"id": "TN-116", "name": "先に冷ましました", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/116.png"}, {"id": "TN-117", "name": "転売防止焼き", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/117.png"}, {"id": "TN-118", "name": "爆走タコヤキカー", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/118.png"}, {"id": "TN-119", "name": "生地直結住宅", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/119.png"}, {"id": "TN-120", "name": "価格防衛会議", "rarity": "SR", "img": "https://takoyaki-card.com/town/assets/images/2nd/120sr.png"}, {"id": "TN-121", "name": "タコヤキの手紙", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/121.png"}, {"id": "TN-122", "name": "食って確認", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/122.png"}, {"id": "TN-123", "name": "コンプの玉座", "rarity": "UR", "img": "https://takoyaki-card.com/town/assets/images/2nd/123ur.png"}, {"id": "TN-124", "name": "手のひら焼き", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/124.png"}, {"id": "TN-125", "name": "映えたこ焼き裁判", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/125.png"}, {"id": "TN-126", "name": "前夜ミーティング", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/126.png"}, {"id": "TN-127", "name": "即席たこ焼き", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/127.png"}, {"id": "TN-128", "name": "たこ焼きの足跡", "rarity": "LR", "img": "https://takoyaki-card.com/town/assets/images/2nd/128lr.png"}, {"id": "TN-129", "name": "ど真ん中症候群", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/129.png"}, {"id": "TN-130", "name": "食べない客", "rarity": "UR", "img": "https://takoyaki-card.com/town/assets/images/2nd/130ur.png"}, {"id": "TN-131", "name": "夜のゆのかわ", "rarity": "N", "img": "https://takoyaki-card.com/town/assets/images/2nd/131.png"}, {"id": "TN-132", "name": "残り1個の美学", "rarity": "SR", "img": "https://takoyaki-card.com/town/assets/images/2nd/132sr.png"}, {"id": "TN-133", "name": "夢を描く焼き", "rarity": "SA", "img": "https://takoyaki-card.com/town/assets/images/2nd/133sa.png"}];
const KEY='test18_takoyaki_life_v44_shared_octo';
const SHARED_OCTO_KEY='roten_v1_octo'; // ゲームの街の露店・農場と共通。旧テスト残高は移行しない。
const TOWN_URL='https://takoyaki-card.com/town/';
// Future cross-user rankings require a server database and verified accounts.
const MANUAL_SAVE_KEY='test18_takoyaki_life_manual_save_v1';
const CARD_IMAGE_KEY='test18_takoyaki_second_series_image_urls';
function cardActualImage(c){try{const m=JSON.parse(localStorage.getItem(CARD_IMAGE_KEY)||'{}');if(m[c.id]&&/^https?:\/\//.test(m[c.id]))return m[c.id]}catch(e){}return c.img||''}
function registerCardImages(){
 const old=JSON.parse(localStorage.getItem(CARD_IMAGE_KEY)||'{}');
 open('🖼️ 第2弾カード画像の設定','<p class="notice">83種類の画像は公式サイトから自動表示します。画像が表示されないカードのみ、ここで別のURLを登録できます。</p><textarea id="cardUrlInput" rows="7" style="width:100%;box-sizing:border-box" placeholder="TN-051 https://example.com/51sa.png\nTN-052 https://example.com/52r.png"></textarea><button class="option" id="saveCardUrls">画像URLを登録する</button><p class="notice">登録済み '+Object.keys(old).length+' 枚</p>');
 $('saveCardUrls').onclick=()=>{let n=0;const m={...old};for(const line of $('cardUrlInput').value.split(/\n/)){const match=line.trim().match(/^(TN-\d{3})[\s,]+(https?:\/\/\S+)/i);if(match){m[match[1]]=match[2];n++}}localStorage.setItem(CARD_IMAGE_KEY,JSON.stringify(m));alert(n+'件の画像URLを登録しました');close()};
}
const $=id=>document.getElementById(id);
const fresh=()=>({chronicleBookVersion:1,sponsorCareerId:sponsorNewId(),sponsorContract:null,sponsorOfferStart:1,sponsorPaidWeeks:[],sponsorSettledWeeks:[],specialSkillLevel:0,raceWins:0,raceRuns:0,rentPaidWeeks:[],evicted:false,careerEnded:false,careerReason:'',raceResults:[],day:1,done:false,hp:100,octo:250000,setup:'character',roomId:null,characterCost:0,roomCost:0,stats:{speed:20,power:20,tech:20,stamina:20,guts:20},cards:{},log:[],eventDone:false,eventPending:false,trial:0,rarity:'R',growth:'normal',personality:'steady',awakeLeft:0,awakeCount:0,awakeToday:false,awakeSeen:false,characterId:null});
let state;try{state=JSON.parse(localStorage.getItem(KEY))||JSON.parse(localStorage.getItem('test18_takoyaki_life_v40_demo_only'))||JSON.parse(localStorage.getItem('test18_takoyaki_life_v39_demo_only'))||JSON.parse(localStorage.getItem('test18_takoyaki_life_v35_demo_only'))||JSON.parse(localStorage.getItem('test18_takoyaki_life_v31_demo_only'))||JSON.parse(localStorage.getItem('test18_takoyaki_life_v26_demo_only'))||fresh()}catch(e){state=fresh()}
if(!state.stats||!state.cards||!state.day)state=fresh();
// OCTO is stored independently from training progress, using the farm's shared key.
// Never restore an old OCTO balance from a saved training snapshot.
function sharedOctoRead(){const n=Number(localStorage.getItem(SHARED_OCTO_KEY)??0);return Number.isFinite(n)?Math.max(0,Math.floor(n)):0}
function sharedOctoWrite(v){localStorage.setItem(SHARED_OCTO_KEY,String(Math.max(0,Math.floor(Number(v)||0))))}
function attachSharedOcto(s){Object.defineProperty(s,'octo',{configurable:true,enumerable:false,get:sharedOctoRead,set:sharedOctoWrite});return s}
attachSharedOcto(state);
void window.TakominCollection?.capture(state.madeCards).catch(()=>{});
if(state.fatigueWeek===undefined)state.fatigueWeek=0;delete state.gender;delete state.ageGroup;if(state.eventPending==null)state.eventPending=false;if(!state.setup)state.setup=state.roomId?'ready':'character';if(!Array.isArray(state.rentPaidWeeks))state.rentPaidWeeks=[];if(state.evicted==null)state.evicted=false;if(state.raceWins==null)state.raceWins=0;if(state.raceRuns==null)state.raceRuns=0;if(!Array.isArray(state.madeCards))state.madeCards=[];if(!Array.isArray(state.raceResults))state.raceResults=[];if(state.careerEnded==null)state.careerEnded=false;

// Demo balancing values: per-character original starting-stat table has not been supplied.
// Character rarity describes JET special-skill performance, not training potential.
const CHARACTER_RARITY=Object.freeze({'TN-052':'LR','TN-053':'UR','TN-054':'N','TN-055':'R','TN-056':'N','TN-057':'N','TN-058':'UR','TN-059':'N','TN-060':'R','TN-061':'UR','TN-062':'R','TN-063':'R','TN-064':'N','TN-065':'LR','TN-066':'R','TN-067':'R','TN-068':'UR','TN-069':'R','SCR-070':'SCR','SCR-071':'SCR','SCR-072':'SCR'});
const CHARACTER_ODDS=Object.freeze([['N',49],['R',35],['UR',12],['LR',3],['SCR',1]]);
const CHARACTER_ODDS_TEXT=CHARACTER_ODDS.map(([rank,percent])=>rank+' '+percent+'%').join(' ／ ');
function characterRarity(id){return CHARACTER_RARITY[id]||'R';}
function chooseCharacterRank(random=Math.random){let roll=random()*100;for(const [rank,percent] of CHARACTER_ODDS){roll-=percent;if(roll<0)return rank;}return 'SCR';}
const AWAKENING_RULE=Object.freeze({mult:1.7,duration:Object.freeze([3,4])});
const GROWTH_RULES={early:[1.42,1.22,.90,.72],normal:[1,1,1,1],late:[.68,.88,1.20,1.48]};
const GROWTH_NAMES={early:'早熟',normal:'普通',late:'晩成'};
const PERSONALITIES={steady:{name:'努力家',fav:'stamina',bonus:1.18},quick:{name:'せっかち',fav:'speed',bonus:1.24},strong:{name:'力自慢',fav:'power',bonus:1.24},precise:{name:'几帳面',fav:'tech',bonus:1.24},brave:{name:'負けず嫌い',fav:'guts',bonus:1.24},relaxed:{name:'マイペース',fav:'',bonus:1},shy:{name:'恥ずかしがり屋',fav:'tech',bonus:1.24},grace:{name:'おしとやか',fav:'guts',bonus:1.24},curious:{name:'好奇心旺盛',fav:'speed',bonus:1.24}};
function ensureGrowth(){const defaults={rarity:'R',growth:'normal',personality:'steady',awakeLeft:0,awakeCount:0,awakeToday:false,awakeSeen:false};for(const [k,v] of Object.entries(defaults))if(state[k]===undefined)state[k]=v;state.rarity=characterRarity(state.characterId);if(!GROWTH_RULES[state.growth])state.growth='normal';if(!PERSONALITIES[state.personality])state.personality='steady'}
const ABILITY_KEYS=["speed","power","tech","stamina","guts"],MAX_ABILITY=999;
const CHAR_PROFILES={"052":[25,15,60,65,35],"053":[65,35,60,15,25],"054":[65,15,60,25,35],"055":[60,25,15,65,35],"056":[60,15,65,35,25],"057":[20,20,30,65,65],"058":[65,65,20,20,30],"059":[65,60,25,15,35],"060":[60,25,65,15,35],"061":[15,60,65,25,35],"062":[20,65,30,20,65],"063":[25,15,35,65,60],"064":[65,24,65,26,20],"065":[15,25,60,35,65],"066":[30,20,65,65,20],"067":[15,65,35,60,25],"068":[15,35,25,65,60],"069":[25,65,15,35,60],"070":[25,65,60,35,15],"071":[20,30,65,25,60],"072":[45,45,45,35,30]};
const SPECIAL_THRESHOLDS=[0,400,800,1200,1700,2200,2700,3200,3700,4200];
const ABILITY_THRESHOLDS=[0,180,320,470,620,740,830,900,950,980];
function abilityLevel(n){return ABILITY_THRESHOLDS.filter(t=>Math.max(0,Number(n)||0)>=t).length;}
function maxTrainingHP(stats=state.stats){return 100+Math.min(4,Math.floor((abilityLevel(stats.stamina)-1)/2))*5;}
function hpPercent(n,max=maxTrainingHP()){return Math.max(0,Math.min(100,Number(n)/max*100));}
function specialLevel(stats){const total=ABILITY_KEYS.reduce((sum,k)=>sum+(Number(stats[k])||0),0);return SPECIAL_THRESHOLDS.filter(x=>total>=x).length;}
function initialStats(id){const a=CHAR_PROFILES[String(id||'').slice(-3)]||[40,40,40,40,40];return Object.fromEntries(ABILITY_KEYS.map((k,i)=>[k,a[i]]));}
function aptitude(id,k){const a=initialStats(id),sorted=ABILITY_KEYS.slice().sort((x,y)=>a[y]-a[x]),i=sorted.indexOf(k);return i<2?{name:'得意',rate:1.3,color:'#218044'}:i===2?{name:'普通',rate:1,color:'#2769c1'}:{name:'苦手',rate:.7,color:'#c33c39'};}
function roomGrowth(room,id){if(!room)return 1;return room.characterId&&room.characterId===id?ROOM_BONUS.LR:room.bonus||1;}
const TRAIN_GAIN={fail:[3,1],success:[16,7],great:[24,10]};
function trainingGain(base,stat){const stage=Math.min(3,Math.floor((state.day-1)/18)),a=aptitude(state.characterId,stat),p=PERSONALITIES[state.personality]||PERSONALITIES.steady,awakening=state.awakeLeft>0?AWAKENING_RULE.mult:1;const multiplier=Math.min(4,GROWTH_RULES[state.growth][stage]*a.rate*(p.fav===stat?1.10:1)*awakening*roomGrowth(ROOMS.find(x=>x.id===state.roomId),state.characterId));return Math.max(0,Math.min(MAX_ABILITY-(state.stats[stat]||0),Math.round(base*multiplier)));}
function clampTrainingStats(){for(const k of ABILITY_KEYS)state.stats[k]=Math.max(0,Math.min(MAX_ABILITY,Math.round(Number(state.stats[k])||0)));state.specialSkillLevel=specialLevel(state.stats);state.rarity=characterRarity(state.characterId);state.hp=Math.max(0,Math.min(maxTrainingHP(),Number(state.hp)||0));}
clampTrainingStats();
/* data: chronicle-secret-art.js */
for(const k of Object.keys(SCR_POSES))SCR_POSES[k][1]=SCR_POSES[k][0];
const SCR_CHARACTERS=[{"id":"SCR-070","name":"かすみぴ","title":"イカ墨の精霊","rarity":"SCR","growth":"late","personality":"shy"},{"id":"SCR-071","name":"みこぴ","title":"おみくじの巫女","rarity":"SCR","growth":"normal","personality":"grace"},{"id":"SCR-072","name":"たこぴ","title":"たこ焼きトレカの精霊","rarity":"SCR","growth":"early","personality":"curious"}].map(c=>({...c,url:SCR_POSES[c.id.slice(-3)][0]}));
function isSCR(id){return String(id||'').startsWith('SCR-');}
function scrDiscovered(id){if(!isSCR(id)||state.characterId===id)return true;try{return localStorage.getItem('test18_scr_discovered:'+id)==='1';}catch(e){return false;}}
function unlockSCR(id){if(isSCR(id))try{localStorage.setItem('test18_scr_discovered:'+id,'1');}catch(e){}}
function scrGallery(){return '<div class="scrGallery"><b>SECRET ／ 発見状況</b><div class="scrGalleryRow">'+SCR_CHARACTERS.map(c=>{const known=scrDiscovered(c.id);return '<div class="scrGalleryItem'+(known?'':' scrLocked')+'"><img src="'+c.url+'" alt="'+(known?c.name:'未発見')+'"><small>'+(known?c.name:'？？？')+'</small></div>';}).join('')+'</div></div>';}
const CHARACTERS=[
{id:'TN-058',name:'札束タコ民',url:'https://takoyaki-card.com/game/test18/tn058-standing-v409.png',rarity:'R',growth:'normal',personality:'strong'},
{id:'TN-057',name:'人生寄り道タコ民',url:'https://ul.h3z.jp/6Oah7Clt.png',rarity:'N',growth:'late',personality:'relaxed'},
{id:'TN-056',name:'ナビタコ民',url:'https://ul.h3z.jp/ATPXGlod.png',rarity:'N',growth:'early',personality:'precise'},
{id:'TN-062',name:'3カウントタコ民',url:'https://ul.h3z.jp/tot992hh.png',rarity:'UR',growth:'early',personality:'quick'},
{id:'TN-065',name:'法廷タコ民',url:'https://ul.h3z.jp/0Ulb8wkg.png',rarity:'LR',growth:'late',personality:'brave'},
{id:'TN-063',name:'防水タコ民',url:'https://ul.h3z.jp/rgQAaYlN.png',rarity:'R',growth:'normal',personality:'steady'},
{"id":"TN-052","name":"未開封保護タコ民","url":"https://ul.h3z.jp/Sh6MHLfd.png","rarity":"R","growth":"late","personality":"precise"},{"id":"TN-053","name":"即バリタコ民","url":"https://ul.h3z.jp/S5hYJUgD.png","rarity":"N","growth":"early","personality":"quick"},{"id":"TN-054","name":"タコにゃん","url":"https://ul.h3z.jp/bnmEBuVy.png","rarity":"UR","growth":"normal","personality":"relaxed"},{"id":"TN-055","name":"踏破タコ民","url":"https://ul.h3z.jp/S7HLjlUL.png","rarity":"N","growth":"late","personality":"steady"},{"id":"TN-059","name":"さきがけタコ民","url":"https://ul.h3z.jp/xmLzCBc5.png","rarity":"R","growth":"early","personality":"brave"},{"id":"TN-060","name":"せばだばタコ民","url":"https://ul.h3z.jp/Tc3YjFfX.png","rarity":"N","growth":"late","personality":"relaxed"},{"id":"TN-061","name":"舌判定タコ民","url":"https://ul.h3z.jp/ogjx0iYH.png","rarity":"R","growth":"normal","personality":"precise"},{"id":"TN-064","name":"ドリフトタコ民","url":"https://ul.h3z.jp/rlYuiRAs.png","rarity":"UR","growth":"early","personality":"quick"},{"id":"TN-066","name":"返し職人タコ民","url":"https://ul.h3z.jp/VD8XA3M5.png","rarity":"UR","growth":"normal","personality":"precise"},{"id":"TN-067","name":"潮見カキ民","url":"https://ul.h3z.jp/8BhDiea2.png","rarity":"R","growth":"normal","personality":"steady"},{"id":"TN-068","name":"覚悟タコ民・護","url":"https://ul.h3z.jp/A9aPv60h.png","rarity":"R","growth":"late","personality":"brave"},{"id":"TN-069","name":"覚悟タコ民・盛","url":"https://ul.h3z.jp/OjTFeHgl.png","rarity":"LR","growth":"late","personality":"strong"}
];
CHARACTERS.push(...SCR_CHARACTERS);
CHARACTERS.forEach(ch=>{ch.rarity=characterRarity(ch.id);ch.initialStats=initialStats(ch.id);});
function characterTraits(card){return {rarity:card.rarity,growth:card.growth,personality:card.personality};}
function portrait(){return (CHARACTERS.find(c=>c.id===state.characterId)||CHARACTERS[0]).url}
// ID 0..12 は旧セーブ互換のため固定。新規23種は13..35に追加。
const ROOM_URLS=[
"https://ul.h3z.jp/xs9SYCk4.png",
"https://ul.h3z.jp/HYd0Zk12.png",
"https://ul.h3z.jp/qJ8aMc9l.png",
"https://ul.h3z.jp/HS4caHhd.png",
"https://ul.h3z.jp/QXb2VpVj.png",
"https://ul.h3z.jp/Dt3uIlbJ.png",
"https://ul.h3z.jp/hFvwC4mn.png",
"https://ul.h3z.jp/yK2HXd6c.png",
"https://ul.h3z.jp/eNfN3qYs.png",
"https://ul.h3z.jp/gj6Y4sja.png",
"https://ul.h3z.jp/nCXcwTxP.png",
"https://ul.h3z.jp/93brGXUy.png",
"https://ul.h3z.jp/L45w08Dk.png",
"/game/test18/room-assets/room-14.webp",
"/game/test18/room-assets/room-15.webp",
"/game/test18/room-assets/room-16.webp",
"/game/test18/room-assets/room-17.webp",
"/game/test18/room-assets/room-18.webp",
"/game/test18/room-assets/room-19.webp",
"/game/test18/room-assets/room-20.webp",
"/game/test18/room-assets/room-21.webp",
"/game/test18/room-assets/room-22.webp",
"/game/test18/room-assets/room-23.webp",
"/game/test18/room-assets/room-24.webp",
"/game/test18/room-assets/room-25.webp",
"/game/test18/room-assets/room-26.webp",
"/game/test18/room-assets/room-27.webp",
"/game/test18/room-assets/room-28.webp",
"/game/test18/room-assets/room-29.webp",
"/game/test18/room-assets/room-30.webp",
"/game/test18/room-assets/room-31.webp",
"/game/test18/room-assets/room-32.webp",
"/game/test18/room-assets/room-33.webp",
"/game/test18/room-assets/room-34.webp",
"/game/test18/room-assets/room-35.webp",
"/game/test18/room-assets/room-36.webp"
];
const ROOM_NAMES=["はじまりの茶の間","山あいのキャンプ場","陽だまりのリビング","ネオンゲーミングルーム","雪国の暖炉部屋","桜咲く城下町の和室","ボロアパート","タコ王の謁見の間","未来都市のサイバールーム","大富豪のペントハウス","夢見るプリンセスルーム","月夜の忍者屋敷","原始時代の洞窟","巨大クレーンゲームの中","呪われた洋館","オクト大金庫","旅するローカル列車","昭和の駄菓子屋","雪降る露天風呂","夏祭りのたこ焼き屋台","サーカス団の楽屋","魔法使いの研究室","星空を旅する寝台列車","湯けむり温泉旅館","キノコの森の小さな家","魔王の玉座","雲の上の天空宮殿","海賊船長の船室","森のツリーハウス","トレカコレクターの部屋","おばあちゃん家の夏休み","巨大たこ焼きの中","ジンベエザメの海底ラウンジ","地球を望む宇宙ステーション","レトロゲームセンター","かつお節に埋もれる猫の楽園"];
const ROOM_RANKS=["N","N","N","R","R","R","N","LR","UR","LR","UR","UR","R","UR","UR","LR","R","N","UR","UR","R","R","UR","R","R","UR","LR","UR","N","N","N","LR","UR","LR","R","R"];
const ROOM_BONUS={N:1,R:1.20,UR:1.50,LR:2.00};
const RENT={N:4000,R:8000,UR:16000,LR:30000};
const DEDICATED_ROOM_URLS={}; // actual dedicated room image URLs keyed by TN number
const ROOMS=ROOM_URLS.map((url,i)=>({id:i,name:ROOM_NAMES[i],url,rarity:ROOM_RANKS[i],bonus:ROOM_BONUS[ROOM_RANKS[i]]}));
CHARACTERS.forEach((ch,i)=>{const url=DEDICATED_ROOM_URLS[ch.id];if(url)ROOMS.push({id:ROOM_URLS.length+i,name:ch.name+'の部屋',characterId:ch.id,url,rarity:'R',bonus:ROOM_BONUS.R});});

const ROOM_BOOK_KEY='test18_chronicle_room_collection_v1';
function roomBookRead(){try{const x=JSON.parse(localStorage.getItem(ROOM_BOOK_KEY)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch(e){return {}}}
function roomBookRecord(c,acquired=false){
 if(!c||c.roomId==null||!ROOMS.some(r=>r.id===c.roomId))return;
 const id=String(c.roomId),career=String(c.sponsorCareerId||c.careerId||('legacy-'+id)),db=roomBookRead();
 const entry=db[id]&&typeof db[id]==='object'?db[id]:{careers:{},first:null};
 if(!entry.careers||typeof entry.careers!=='object')entry.careers={};
 if(!Object.prototype.hasOwnProperty.call(entry.careers,career))entry.careers[career]=1;
 if(acquired&&!entry.first)entry.first=new Date().toISOString();
 db[id]=entry;try{localStorage.setItem(ROOM_BOOK_KEY,JSON.stringify(db));}catch(e){roomBookRecord.failed=true;}
}
function roomBookSeed(){
 roomBookRecord(state);
 for(const k of [MANUAL_SAVE_KEY,'test18_chronicle_previous_career_v1'])try{roomBookRecord(JSON.parse(localStorage.getItem(k)||'null'))}catch(e){}
 try{for(const row of rosterRead()){if(row.roomId!=null)roomBookRecord(row);else{const r=ROOMS.find(x=>x.url===row.room);if(r)roomBookRecord({...row,roomId:r.id})}}}catch(e){}
}
function roomBookDetail(id){
 const r=ROOMS.find(x=>x.id===id),e=roomBookRead()[String(id)];if(!r||!e)return roomBookScreen();
 const esc=escapeCardText,first=e.first?new Date(e.first).toLocaleDateString('ja-JP',{timeZone:'Asia/Tokyo'}):'記録なし（以前に獲得）';
 open('お部屋図鑑 / 詳細','<img class="roomBookDetailImg" src="'+esc(r.url)+'" alt="'+esc(r.name)+'"><h3>'+esc(r.name)+'　'+esc(r.rarity)+'</h3><p>育成ボーナス：×'+Number(r.bonus).toFixed(2)+'</p><p>家賃：'+Number(RENT[r.rarity]||0).toLocaleString()+' OCTO</p>'+(r.characterId?'<p>相性：'+esc(CHARACTERS.find(c=>c.id===r.characterId)?.name||'')+'</p>':'')+'<p>初回獲得：'+esc(first)+'</p><p>確認できた獲得回数：'+Object.keys(e.careers||{}).length+'回</p><button class="option" id="roomBookBack">← お部屋図鑑へ</button>');$('roomBookBack').onclick=roomBookScreen;
}
function roomBookScreen(){
 roomBookSeed();const db=roomBookRead(),found=ROOMS.filter(r=>!!db[String(r.id)]).length,total=ROOMS.length,esc=escapeCardText;
 const tile=r=>{const known=!!db[String(r.id)];return '<button class="roomBookCard" type="button" data-room-book="'+r.id+'" '+(known?'':'disabled')+'>'+(known?'<img loading="lazy" src="'+esc(r.url)+'" alt="'+esc(r.name)+'">':'<span class="roomBookUnknown">?</span>')+'<b>'+ (known?esc(r.name):'？？？')+'</b><small>'+ (known?esc(r.rarity)+' ／ 獲得済み':'未発見')+'</small></button>'};
 const groups=RANKS.map(rank=>{
  const rooms=ROOMS.filter(r=>r.rarity===rank);if(!rooms.length)return '';
  const count=rooms.filter(r=>!!db[String(r.id)]).length;
  return '<section class="roomBookGroup" data-rank="'+rank+'" aria-labelledby="roomBookRank-'+rank+'"><h3 class="roomBookRankHead" id="roomBookRank-'+rank+'"><span>'+rank+'</span><small>'+count+' / '+rooms.length+' 種類'+(count===rooms.length?'　コンプリート':'')+'</small></h3><div class="roomBookGrid">'+rooms.map(tile).join('')+'</div></section>';
 }).join('');
 open('🏠 お部屋図鑑','<div class="roomBookHead"><small>COLLECTION / 発見率</small><strong>'+found+' / '+total+'</strong><span class="roomBookTrack"><i style="width:'+(total?found/total*100:0)+'%"></i></span><b>'+(found===total?'称号：お部屋コレクター':'あと '+(total-found)+'種類')+'</b></div><p class="notice">ガチャで獲得したお部屋が登録されます。育成をやり直しても図鑑は残ります。</p>'+groups+(roomBookRecord.failed?'<p>図鑑の保存に失敗しました。</p>':'')+'<p class="sub">以前の獲得履歴は現在のセーブや保存選手から確認できる分のみ登録されます。</p>');
 document.querySelectorAll('[data-room-book]:not([disabled])').forEach(b=>b.onclick=()=>roomBookDetail(Number(b.dataset.roomBook)));
}

const CHARACTER_PRICES=[1000,5000,10000,30000,50000,100000];
const ROOM_PRICES=[500,5000,10000,30000,50000,100000];
const ODDS=[[75,22,2.8,.2],[60,32,7,1],[45,40,13,2],[25,45,25,5],[15,35,40,10],[5,20,55,20]];
const RANKS=['N','R','UR','LR'];
function chooseRank(index){let r=Math.random()*100;for(let i=0;i<4;i++){r-=ODDS[index][i];if(r<0)return RANKS[i]}return 'LR'}
const MIN_START_OCTO=1500;
function startFundsGate(){
 const balance=sharedOctoRead();
 if(balance>=MIN_START_OCTO)return false;
 open('<i class="octo413" aria-hidden="true"></i> 育成開始には1,500 OCTO必要',
 '<p class="notice" style="font-size:17px;font-weight:900">所持 '+balance.toLocaleString()+' OCTO ／ 必要 1,500 OCTO</p>'+
 '<p>あと <b>'+(MIN_START_OCTO-balance).toLocaleString()+' OCTO</b> 必要です。</p>'+
 '<p>タコ民ガチャ（最低1,000）とお部屋ガチャ（最低500）の両方を回せる残高がないと、育成を開始できません。</p>'+
 '<button class="option gachaGo" id="startTown">🏘️ ゲームの街でOCTOを稼ぐ</button>'+
 '<button class="option" id="startRefresh">🔄 残高を再確認</button>'+
 '<button class="option" id="startSave">💾 セーブ画面へ</button>'+
 '<p class="sub">ゲームの街と共通のOCTO残高を使用します。</p>');
 $('closePanel').style.display='none';
 $('startTown').onclick=()=>{save();location.href=TOWN_URL};
 $('startRefresh').onclick=()=>{if(sharedOctoRead()>=MIN_START_OCTO){close();roulette('character')}else startFundsGate()};
 $('startSave').onclick=()=>{close();saveMenu()};
 return true;
}
const GACHA_PRACTICE_COUNT_KEY='test18_takoyaki_gacha_practice_count_v1';

/* functions: chronicle-gacha.js */
function rollAwakening(){if(state.awakeLeft>0||state.awakeCount>=2||state.day<4||state.day>45)return false;const chance=state.awakeCount===0?.09:.045;if(Math.random()>=chance)return false;const rule=AWAKENING_RULE;state.awakeLeft=rule.duration[0]+Math.floor(Math.random()*(rule.duration[1]-rule.duration[0]+1));state.awakeCount++;state.awakeToday=true;state.awakeSeen=false;return true}
function showAwakening(){state.awakeSeen=true;save();$('room').classList.add('awakening');open('✨ 突然の覚醒！','<div class="awake-banner">🌟 AWAKENING! 🌟</div><div class="eventPortrait"><img src="'+portrait()+'" alt="覚醒したタコ民"></div><p>体の奥から、不思議な力が湧いてきた！</p><p><b>'+state.rarity+' 覚醒：'+state.awakeLeft+'日間、成長量 ×'+AWAKENING_RULE.mult+'</b></p><button class="option" id="awakeOk">育成を続ける ▶</button>');$('awakeOk').onclick=()=>{close();render()}}
let levelOwner=state,levelChar=state.characterId,levelBefore={...state.stats},levelQueue=[],levelTimer=0;
const LEVEL_EFFECTS={speed:'移動速度・回避性能 UP！',power:'弾の威力・大きさ UP！',tech:'連射速度 UP！',stamina:'JETの防御性能 UP！',guts:'クリティカル率 UP！',special:'威力・効果時間 UP！／再使用時間短縮！'};
const LEVEL_LABELS={speed:'スピード',power:'パワー',tech:'技術',stamina:'持久力',guts:'根性',special:'必殺技'};
function levelChanges(a,b){const rows=ABILITY_KEYS.map(k=>({k,from:abilityLevel(a[k]),to:abilityLevel(b[k])}));rows.push({k:'special',from:specialLevel(a),to:specialLevel(b)});return rows.filter(x=>x.to>x.from);}
function showLevelQueue(){levelTimer=0;if(!levelQueue.length)return;const p=$('panel');if(state.eventPending||window.ChronicleRoomVisit?.active()||document.querySelector('#dxGameHost.on,.test18Join,.trainingFlash,.abilityLevelVeil,#jetEndingOverlay,#jetRankingOverlay')||p?.classList.contains('cardEventPanel')){levelTimer=setTimeout(showLevelQueue,400);return;}const rows=levelQueue.splice(0);const v=document.createElement('div');v.className='abilityLevelVeil';v.setAttribute('role','dialog');v.innerHTML='<div class="abilityLevelCard"><h2>LEVEL UP!!</h2>'+rows.map(({k,from,to})=>'<section><b>'+LEVEL_LABELS[k]+' がレベルアップ！</b><strong>LV '+from+' → <em>'+to+'</em></strong><p>'+LEVEL_EFFECTS[k]+(k==='tech'&&from<5&&to>=5?' ／ 貫通弾 解放!!':'')+(k==='tech'&&from<8&&to>=8?' ／ 2体貫通 解放!!':'')+(k==='guts'&&from<7&&to>=7?' ／ 踏ん張り 解放!!':'')+(k==='stamina'&&Math.floor(to/2)>Math.floor(from/2)?' ／ JET最大ライフ UP！':'')+(k==='stamina'&&Math.floor((to-1)/2)>Math.floor((from-1)/2)?' ／ 育成の最大体力 '+(100+Math.floor((to-1)/2)*5)+'！':'')+'</p></section>').join('')+'<button type="button">タップして進む</button></div>';v.querySelector('button').onclick=()=>{v.remove();if(levelQueue.length)showLevelQueue();};document.body.appendChild(v);}
const save=()=>{clampTrainingStats();if(levelOwner!==state||levelChar!==state.characterId){levelOwner=state;levelChar=state.characterId;levelQueue=[];}else if(state.setup==='ready'){for(const row of levelChanges(levelBefore,state.stats)){const old=levelQueue.find(x=>x.k===row.k);if(old)old.to=row.to;else levelQueue.push(row);}if(levelQueue.length&&!levelTimer)levelTimer=setTimeout(showLevelQueue,2300);}levelBefore={...state.stats};try{localStorage.setItem(KEY,JSON.stringify(state));jetBookTrack();}catch(e){}};
function resetPanelLayout(){const panel=$('panel');panel.classList.remove('trainingPanel','artTrainingPanel','eventResultPanel','trainResultPanel','cardEventPanel','cardResultPanel','sponsorPaymentPanel');panel.scrollTop=0;document.body.classList.remove('showingCardResult');$('overlay').scrollTop=0;}
const close=()=>{if(state?.eventPending&&!window.__chronicleTitleActive)return;resetPanelLayout();$('overlay').classList.add('hidden');$('panel').innerHTML='';};
function open(title,content){resetPanelLayout();$('panel').innerHTML='<h2>'+title+'</h2>'+content+'<button class="option" id="closePanel">✕ 育成ルームに戻る</button>';$('overlay').classList.remove('hidden');$('panel').scrollTop=0;$('closePanel').onclick=close;if(window.__chronicleTitleActive)$('closePanel').textContent='← タイトルに戻る';}
function msg(s){renderCharacterSpeech();}
const CHARACTER_VOICES={"052":{"gender":null,"lines":[["今日も保管状態は良好。","湿度よし、カードの角もよし。"],["慎重に扱わないと。","状態を整えよう。"],["今日は保存モード。","体力まで劣化する前に休もう。"]],"reply":"まずは状態を確認しよう。"},"053":{"gender":null,"lines":[["即スタート！ 準備は走りながら！","待ってる時間がもったいない！"],["まだ行ける！……息切れ。","休憩も即バリで！"],["さすがに充電切れ！","今だけは即休憩！"]],"reply":"今すぐ決めよう！"},"054":{"gender":null,"lines":[["今日も元気にいくにゃ。","たこ焼きのいい匂いだにゃ。"],["ひなたぼっこしたいにゃ。","肉球もお疲れだにゃ。"],["もう寝るにゃ……。","段ボールでおやすみにゃ。"]],"reply":"どうするかにゃ？"},"055":{"gender":null,"lines":[["今日は知らない道へ行こう。","一歩ずつ、行けるところまで！"],["足が重くなってきた。","次の道は休んでから。"],["今日はここまで。","帰り道の体力も残さないと。"]],"reply":"新しい道につながるかな？"},"056":{"gender":null,"lines":[["本日の最適ルートを検索中。","目的地は……たこ焼き屋経由で！"],["体力低下。休憩ルートを提案します。","ルートを再検索。"],["バッテリー不足。休養を推奨します。","本日の案内を終了します。"]],"reply":"最適な選択肢を検索中……。"},"057":{"gender":null,"lines":[["あ、新しい企画を思いついた！","今日は何から始めようかな。"],["休憩しながら次の企画も考えよう。","やりたいことが多すぎるなぁ。"],["今日はお休み。アイデアだけメモしとこう。","寄り道する元気もないなぁ。"]],"reply":"これ、面白い企画になりそう！"},"058":{"gender":null,"lines":[["今日は何が掘り出せるかな。","レア物の気配がする……！"],["資金も体力も管理しないと。","無理するのは得策じゃないな。"],["体力の相場が暴落だ。","休養に投資するとしよう。"]],"reply":"これは価値がありそうだな。"},"059":{"gender":null,"lines":[["今日も先頭からスタート！","さあ、みんなついてきて！"],["先頭でも休憩は必要だね。","少しペースを落とそう。"],["今日は先頭を譲ろう。","列の最後尾でひと休み。"]],"reply":"先頭としてどう動こうかな？"},"060":{"gender":null,"lines":[["せばだば、今日も始めるべ！","向き変えて、気分も変えるべ。"],["ひと休みすっか。","無理してもしょうがねぇべ。"],["せば、今日は休むべ。","今日は営業終了だなぁ。"]],"reply":"せばだば、どうするべ？"},"061":{"gender":null,"lines":[["一口ずつ、じっくり確かめよう。","この香り……いい焼き加減だ。"],["集中力が落ちてきた。","味覚を休ませよう。"],["今日は判定不能。","味を見極める余裕がないな。"]],"reply":"まずはじっくり確かめよう。"},"062":{"gender":null,"lines":[["レディー！ 練習スタート！","ワン、ツー、スリー！ 気合い十分！"],["おっと、スタミナ低下！","ここでタイムアウト！"],["スリー！ 本日は試合終了！","ゴング！ 今日は休養だ！"]],"reply":"さあ、どう展開する！？"},"063":{"gender":null,"lines":[["今日も点検完了。異常なし。","備えは万全。さあ練習しよう。"],["疲れがじわじわ染みてきた。","隙間ができる前に休憩しよう。"],["今日は全面メンテナンスだ。","無理せず休もう。"]],"reply":"念のため点検しよう。"},"064":{"gender":null,"lines":[["今日もいいラインを走ろう！","コーナーが待っている！"],["グリップが落ちてきたな。","ピットでひと休みしよう。"],["燃料切れ。今日はピットイン！","これ以上走るのは危ないな。"]],"reply":"ここはどう攻めようか？"},"065":{"gender":null,"lines":[["本日の練習を開廷します！","異議なし。今日も全力で！"],["休憩の必要性を申し立てます。","体力不足の証拠が出そろった。"],["本日の審理は閉廷！","これ以上の練習には異議あり！"]],"reply":"証拠を確認して判断しよう。"},"066":{"gender":null,"lines":[["今日もきれいに返していこう。","一返しずつ精度を上げよう。"],["手元が鈍ってきた。","焦ると形が崩れるからね。"],["今日は鉄板の火を止めよう。","これ以上はうまく返せないな。"]],"reply":"一返しで流れを変えられるかな？"},"067":{"gender":null,"lines":[["今日も潮の流れはいい感じだ。","じっくり力を蓄えよう。"],["少し潮待ちといこう。","疲れたときは無理に沖へ出ない。"],["今日は港に戻って休もう。","波が落ち着くまでひと休み。"]],"reply":"潮の流れを見てから決めよう。"},"068":{"gender":null,"lines":[["巡回開始。異常なし！","守るためにも鍛え続けよう。"],["警戒も休養も必要だ。","装備と体力を点検しよう。"],["今日は防衛体制を整えて休もう。","無理をしては守れない。"]],"reply":"守るために何ができるだろう？"},"069":{"gender":null,"lines":[["今日もかわいく盛っていこう！","まだまだ盛れるよね！"],["ちょっと疲れちゃった。","飾りを増やす前に体力を戻そう。"],["今日はもう盛れない〜！","ふかふかのお布団に入りたい。"]],"reply":"もっとかわいくできないかな？"}};
const VOICE_KEYS=['healthy','tired','exhausted'];
const SCR_VOICES={'070':{gender:null,lines:[['今日も静かな海で過ごしたいな。','イカ墨、出ないように気をつけなくちゃ。','少しずつなら頑張れそう。'],['ちょっと緊張しちゃった…。','ゆっくり休んでもいいかな？'],['墨も体力も空っぽ…。','今はそっとしておいてね。']],reply:'わ、わたしにできるかな…？'},'071':{gender:null,lines:[['今日も良い一日になりますように。','おみくじを引いてみましょう。','お掃除が終わったら修行ですね。'],['無理は禁物ですよ。','一度、心を整えましょう。'],['今日はお休みのご神託です。','神様も休息をお望みです。']],reply:'ご加護がありますように。'},'072':{gender:null,lines:[['今日も神引きするたこ！','たこ焼きトレカ、何が出るかな？','今日の育成も楽しみたこ！'],['ちょっと休憩してからがんばるたこ。','お腹が空いたたこ…。'],['今日はカードを眺めて休むたこ。','充電が必要たこ…。']],reply:'やってみるたこ！'}};
function characterVoice(id){return (isSCR(id)?SCR_VOICES[String(id).slice(-3)]:null)||CHARACTER_VOICES[String(id||'').slice(-3)]||{gender:null,lines:[['今日も頑張ろう。'],['少し休憩しよう。'],['今日は休もう。']],reply:'どうしようかな？'};}
function characterExtraVoice(id){return window.TAKOMIN_VOICE_EXTRA?.[String(id||'').slice(-3)]||{};}
function characterVoiceCategory(hp,max,day,fatigued=false,context={}){
 const ratio=Math.max(0,Number(hp)||0)/Math.max(1,Number(max)||1);
 if(fatigued||ratio<=.3)return 'exhausted';
 if(ratio<=.6)return 'tired';
 if(context.awake)return 'awake';
 if(context.race)return 'race';
 if(day>=49&&day%3===0)return 'late';
 return 'healthy';
}
const ROOM_EXTRA_LINES={"052":[["カードの角って大事なんですよ。","この部屋もスリーブに入れたいな。","手を洗ってから開封しましょう。","今日は整理整頓の日です。","未開封のまま眺めるのも楽しいですよ。","たこ焼きは冷める前に食べます。"],["あっ、そこは指紋がつきそう。","こちらの状態も確認しますか？"],["優しくお願いしますね。","その連打、角が心配です。","ただいま厳重保管中です。"],["保護用品を探してきます。","ここなら傷がつかないかな。","ちょっと拡大検品です。","保管棚を整えましょう。"],["点検完了です。","異常ありませんでした。"]],"053":[["よし、次いこう！","たこ焼きも焼きたて即完食！","準備？ もう終わったよ！","靴ひも結んだら出発！","あと一回だけ走ろう！","休むのも全力で！"],["あ、今気づいた！","こっちが先に見つけたよ！"],["ちょっと速いって！","その連打には負けないぞ！","一旦ストップ！"],["すぐ戻るからね！","いたいた！","一気に接近！","足が勝手に動く！"],["もう戻ったよ！","待たせた？ 早いでしょ！"]],"054":[["おやつはまだかにゃ？","しっぽは触らないでにゃ。","たこ焼きの匂いがするにゃ。","そこ、あったかそうだにゃ。","箱があると入りたくなるにゃ。","今日はお昼寝日和だにゃ。"],["にゃ……目が合ったにゃ。","おやつ持ってるかにゃ？"],["肉球は一回ずつだにゃ。","むう、もう遊ばないにゃ！","今は毛づくろい中だにゃ。"],["あっちに箱があるにゃ。","ここから見てるにゃ。","にゃっ、近かったにゃ。","のびのびするにゃ。"],["ただいまにゃ！","いい場所だったにゃ。"]],"055":[["地図にない道が好きなんだ。","今日はどこまで歩けるかな。","靴底、まだ大丈夫そう。","遠回りにも景色があるよ。","新しい道を一つ見つけたいな。","帰りの分のおやつも必要だね。"],["道案内してくれる？","こっちにも入り口があるのかな。"],["一歩ずつ行こうよ。","そんなに急ぐと転ぶよ。","ちょっと足を休めるね。"],["向こうの道を見てくる。","この先はどうなってる？","おっと、近道だったかな。","足慣らししておこう。"],["無事に戻ったよ。","いい景色だったな。"]],"056":[["現在地を確認しました。","たこ焼き店を経由地に設定。","休憩地点も登録しておきます。","直進より寄り道が最適です。","通信状態は良好です。","本日の目的地は未設定です。"],["視線の発信源を発見。","接近許可を確認します。"],["入力間隔を空けてください。","連続入力の上限に達しました。","応答機能を一時休止します。"],["周辺経路を調査します。","視認範囲を拡張。","対象までの距離が短すぎます。","現在位置を微調整します。"],["経路探索完了。","現在地に復帰しました。"]],"057":[["寄り道したらいい案が浮かんだよ。","予定表に余白も必要だね。","面白そうだから試してみよう。","この部屋に何か置きたいな。","失敗もネタになるよね。","あっ、メモするの忘れた！"],["ねえ、ちょっと聞いてよ。","今の顔、何か思いついた？"],["待って、話がまとまらないよ。","ああ、考えてたこと忘れちゃった！","頭の中を整理してくるね。"],["ひらめきを探してくる。","こっちから見ると違うね。","いい案が浮かんだ！","予定にない散歩もいいよね。"],["面白いこと思いついた！","寄り道から帰ってきたよ。"]],"058":[["掘り出し物は足で探すんだ。","レアカードの相場が気になるな。","財布のひもは固くしておこう。","今日の予算にたこ焼き代も入れよう。","価値は値段だけじゃないぞ。","一休みも立派な投資だ。"],["何か儲かる話でも？","おっと、査定希望かな？"],["相談は一件ずつ頼む。","連打の手数料を取りたいな。","本日の受付は終了だ。"],["市場を見てくる。","ここから相場を観察しよう。","細部まで査定してみるか。","収支を確認しておこう。"],["いい買い物だった。","無事に帰還、収支は秘密だ。"]],"059":[["一番乗りは気持ちいいね！","列の間隔は守ろうね。","スタート地点はここかな？","みんなの準備を待ってるよ。","先頭でも迷うことはあるよ。","最後まで走りきりたいな。"],["君も一番乗り？","先頭で目が合っちゃった！"],["順番を守って話そうよ。","割り込み連打は禁止！","今は列を整えてくるね。"],["先に様子を見てくる。","こっちも並べそう！","一番近くに来ちゃった！","スタート位置を確認！"],["先頭に戻ったよ！","準備はいいかな？"]],"060":[["今日は何焼ぐべか。","風向き変わったみてぇだな。","せば、ひと息つくべ。","あったけぇたこ焼き食いてぇな。","まあ、なんとかなるべさ。","こっちのほうが落ち着ぐな。"],["おめぇ、そっちにいたのが。","なんだ、目ぇ合ったべさ。"],["一回ずつでいいべ。","なんぼ押せば気が済むんだ。","せば、あとでな。"],["ちょっと見でくるべ。","こっちからも見えるべさ。","おっと、近がったか？","気分変えでみるべ。"],["戻ってきたべ。","せば、続きやるべさ。"]],"061":[["ソースの香りも判定材料だ。","一口目に集中しよう。","温度で味は変わるんだ。","今日は青のりの加減がいい。","先入観なしで確かめたい。","おいしいものは素直においしい。"],["何か判定してほしいのかな？","じっくり観察させてね。"],["判定には時間が必要です。","連打では評価できません。","味覚を整え直します。"],["香りを確かめてくる。","こちらの角度も大切だ。","細部までチェックします。","集中力を整えよう。"],["確認が終わりました。","次の判定に備えよう。"]],"062":[["ゴングはまだかな？","三つ数えたら始めよう！","最後まで気を抜かない！","今日の相手は昨日の自分だ！","応援が聞こえる気がする！","水分補給も試合のうち！"],["ワン、ツー……あ、君か！","視線のゴングが鳴ったぞ！"],["レフェリー、少し待って！","連打でカウントしないで！","ここでインターバル！"],["リングの外を見てくる！","こちらからカウント！","まさかの急接近！","軽く準備運動！"],["試合再開だ！","カウント、リセット！"]],"063":[["水漏れチェックは欠かせないね。","湿気にも気をつけよう。","今日は水槽をきれいにしたよ。","準備がいいと安心するね。","水分補給しておこう。","小さな隙間も見逃さないよ。"],["あれ、向こうからも見えるんだ。","ガラス越しじゃないよね？"],["一つずつ点検させてね。","その勢いだと水がこぼれるよ！","メンテナンス中だから待ってて。"],["水槽の裏を見てくる。","ここは乾いてるね。","近くで漏れを確認しよう。","点検のついでに散歩。"],["漏れはなかったよ。","メンテナンス完了！"]],"064":[["いいコーナーが欲しいな。","焼きたては急ブレーキ注意！","タイヤの調子は上々！","今日はきれいなラインで走ろう。","スピードより曲がり方だね。","休憩中はアイドリングなし！"],["おっと、そこにいたか！","ミラーに映ってたのは君？"],["アクセル踏みすぎだって！","その連打はコースアウトだ！","整備が終わるまで待って！"],["ちょっと周回してくる。","アウト側から登場！","インに切り込むよ！","軽くハンドルを切ってみよう。"],["ピット作業完了！","無事に一周してきたよ。"]],"065":[["本日の議題はたこ焼きだ。","証拠品は冷める前に確認しよう。","反論は順番に聞こう。","公平な判定を心がけよう。","まず事実を整理しよう。","休廷中のおやつは認める。"],["証人、そちらにいるのか？","視線の証拠を確認した！"],["発言は一回ずつ！","異議あり、進行を妨げるな！","本件は一時休廷とする。"],["証拠を探してくる。","こちら側も現場検証だ。","証拠に接近する！","審理の準備をしよう。"],["審議を再開する。","現場検証は終了だ。"]],"066":[["返す瞬間が大事なんだよ。","焦ると形が崩れちゃうね。","今日はいい丸が焼けそう。","鉄板の温度を見ておこう。","失敗したら次はうまく返そう。","焼き上がるまで待つのも技だね。"],["おっと、今の見てた？","返すところを見たいのかな？"],["もう少し焼かせてね。","その速さじゃ返せないよ！","鉄板を休ませるね。"],["鉄板の様子を見てくる。","反対側もいい焼き色かな。","近くで焼き色チェック。","手首をほぐしておこう。"],["いい具合に返せたよ。","鉄板、準備できたよ。"]],"067":[["今日は潮の流れが穏やかだ。","知内の海を思い出すな。","カキは大切に扱おう。","海風に当たりたいな。","波の音って落ち着くよね。","今日は早めに港へ戻ろう。"],["波の向こうにいたのかい？","あれ、こっちを見てたんだ。"],["波みたいにゆっくり頼むよ。","ちょっと荒波すぎるな。","潮が落ち着くまで休むよ。"],["港の様子を見てくる。","こちらは風が穏やかだね。","岸まで近づいてきたよ。","波に合わせてひと休み。"],["港に戻ったよ。","いい潮だったな。"]],"068":[["守るものがあると強くなれる。","今日も備えは十分だ。","無理せず確実にいこう。","仲間のことも気にかけよう。","守りを固めてから進むぞ。","休息も作戦の一部だ。"],["何かあったのか？","心配なら近くにいるぞ。"],["一度で伝わっているぞ。","落ち着け、慌てるな。","今は静かに見守ってくれ。"],["見回りに行ってくる。","ここからなら守りやすい。","そばに来たぞ。","備えを確かめておこう。"],["見回り完了だ。","問題はなかったぞ。"]],"069":[["追い盛りの準備はいいか？","山盛りでも丁寧にいこう。","今日も一つ多く焼きたいな。","腹が減っては盛れないぞ。","盛りすぎたら分け合おう。","最後の一個まで大切にな。"],["もっと盛ってほしいのか？","おっと、腹が減った顔だな。"],["一皿ずつ待ってくれ。","連打しても倍にはならんぞ！","いったん注文を締め切る！"],["追加分を取りに行くぞ。","ここならまだ置けそうだ。","盛り具合、近くで見るか？","もう一皿分の準備だ。"],["追い盛り完了！","待たせたな。"]],"070":[["静かなところが好き……。","墨、こぼさないようにしなきゃ。","今日は少し勇気を出そうかな。","波の音を聞いていたいな。","たこ焼き、ひとつだけいい？","ここなら安心していられるね。"],["あっ……見つかっちゃった。","こっちを見てたの……？"],["あ、ゆっくりお願い……。","びっくりして墨が出そう……。","ちょっとだけ一人にしてね。"],["静かな場所に行ってくるね。","……こっそり。","わっ、近すぎたかな……。","深呼吸しよう……。"],["そっと戻ってきたよ。","もう大丈夫……。"]],"071":[["境内をきれいにしておきました。","おみくじは心の持ちようですよ。","今日もお茶が美味しいですね。","良いご縁がありますように。","ほうきも大事に使いましょう。","大凶でも明日はまた来ますよ。"],["あら、お参りでしょうか？","ふふ、こちらにおいででしたか。"],["どうぞ一つずつお話しください。","お静かに、神様も驚きますよ。","少しの間、御祈祷に入ります。"],["境内を見回ってまいります。","こちらからも失礼しますね。","あら、お顔がよく見えますね。","少し姿勢を整えましょう。"],["ただいま戻りました。","お掃除が済みましたよ。"]],"072":[["カードの角は大事たこ！","新しいゲームを思いついたたこ！","たこ焼きは焼きたてが一番たこ。","今日は何を作ろうかな、たこ。","パックを開ける音が好きたこ。","たこぴは作る側がいいたこ。"],["見つけたたこ！","たこぴの顔に何かついてるたこ？"],["順番にお話するたこ。","つんつん禁止たこー！","たこぴは充電中たこ。"],["素材探しに行ってくるたこ。","ここから見てるたこ。","どーん！ 登場たこ！","新しい動きを試すたこ。"],["戻ってきたたこ！","いいネタ見つけたたこ！"]]};
function characterVoicePool(id,category){
 const voice=characterVoice(id),extra=characterExtraVoice(id),tier=VOICE_KEYS.indexOf(category);
 if(tier>=0){
  const original=[...voice.lines[tier],...(extra[category]||[])];
  if(category!=='healthy')return original;
  const added=ROOM_EXTRA_LINES[String(id).slice(-3)]?.[0]||[],mix=[];
  for(let i=0;i<Math.max(original.length,added.length);i++){if(i<original.length)mix.push(original[i]);if(i<added.length&&!original.includes(added[i]))mix.push(added[i]);}
  return mix;
 }
 if(extra[category]?.length)return extra[category];
 return [...voice.lines[0],...(extra.healthy||[])];
}
function characterSpeech(id,hp,max,day,fatigued=false,context={},offset=0){
 const category=characterVoiceCategory(hp,max,day,fatigued,context),pool=characterVoicePool(id,category);
 const code=Number(String(id||'').slice(-3))||0,week=Math.max(0,Math.floor(Number(day)||1)-1);
 return pool[(week+code*3+Math.max(0,offset))%pool.length];
}
function characterEventReply(id,day){
 const voice=characterVoice(id),pool=[voice.reply,...(characterExtraVoice(id).reply||[])];
 return pool[(Math.max(0,Number(day)||1)+(Number(String(id||'').slice(-3))||0))%pool.length];
}
// Keep the line stable on ordinary renders; change on week, character, or mood change.
let speechSession={key:'',offset:0};
function renderCharacterSpeech(advance=false){
 const el=$('speech');if(!el)return;
 if(!state.characterId){speechSession={key:'',offset:0};el.textContent='💬 今日は何をしようかな？';return;}
 const race=RACE_WEEKS.find(w=>w>=state.day&&!(w===state.day&&state.eventDone));
 const context={awake:state.awakeLeft>0,race:race!==undefined&&race-state.day<=2&&!state.careerEnded&&!state.evicted};
 const hp=state.hp,max=maxTrainingHP(),fatigued=fatigueActive(),category=characterVoiceCategory(hp,max,state.day,fatigued,context);
 const key=[state.sponsorCareerId||'',state.characterId,state.day,category].join(':');
 if(speechSession.key!==key)speechSession={key,offset:0};
 if(advance&&!state.eventPending)speechSession.offset=(speechSession.offset+1)%characterVoicePool(state.characterId,category).length;
 const line=characterSpeech(state.characterId,hp,max,state.day,fatigued,context,speechSession.offset);
 if(el.textContent!==line)el.textContent=line;

}
function fatigueActive(){return state.fatigueWeek===state.day&&state.setup==='ready';}

const RACE_WEEKS=[12,24,36,48,60,72];
const RACE_NAMES=['第1防衛戦','第2防衛戦','第3防衛戦','第4防衛戦','第5防衛戦','最終決戦'];
const RACE_REQUIRED=[1,1,1,1,1,1];
const MAX_WEEKS=72;
const JET_PROFILE_KEY='test18_jet_profile_v1',JET_PERSONAL_RANK_KEY='test18_jet_personal_rank_v1';
const JET_RANK_CATEGORIES=['jet1','jet2','jet3','jet4','jet5','jet6','training'];
function jetReadJSON(k,fallback){try{const v=JSON.parse(localStorage.getItem(k)||'null');return v??fallback;}catch(e){return fallback;}}
function jetProfile(){return jetReadJSON(JET_PROFILE_KEY,null);}
function jetRankName(v){const n=String(v??'').normalize('NFKC').trim();return n.length&&Array.from(n).length<=16&&!/[\u0000-\u001f\u007f-\u009f<>]/.test(n)?n:'';}
function jetRandomId(){return crypto.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(24)),v=>v.toString(16).padStart(2,'0')).join('');}
function jetRankValue(v,max){return Math.max(0,Math.min(max,Math.floor(Number(v)||0)));}
function jetRankRecord(c){
 const stats=Object.fromEntries(ABILITY_KEYS.map(k=>[k,jetRankValue(c.stats?.[k],999)]));
 const out={name:String(c.name||c.characterName||'タコ民'),characterId:String(c.characterId||''),week:jetRankValue(c.week??c.day,72),stats,ended:!!(c.ended??c.careerEnded),races:{}};
 for(const r of (Array.isArray(c.raceResults)?c.raceResults:[])){if(r.mode!=='JET RUSH スコアアタック')continue;const i=RACE_WEEKS.indexOf(Number(r.week));if(i<0)continue;const key='jet'+(i+1),score=jetRankValue(r.score,10000000);if(!out.races[key]||score>out.races[key].score)out.races[key]={score,passed:r.passed??r.place===1};}
 out.total=Object.values(stats).reduce((n,v)=>n+v,0);return out;
}
function collectJETRankRecords(){
 try{
  const db=jetReadJSON(JET_PERSONAL_RANK_KEY,{});const merge=(id,record)=>{if(!id||!record.characterId)return;const old=db[id];if(old){for(const [k,v] of Object.entries(old.races||{}))if(!record.races[k]||v.score>record.races[k].score)record.races[k]=v;if(old.ended&&(!record.ended||old.total>record.total)){record.stats=old.stats;record.total=old.total;record.ended=true;record.week=old.week;}}if(record.ended||Object.keys(record.races).length)db[id]=record;};
  for(const r of rosterRead())merge(r.careerId||r.id,jetRankRecord({...r,ended:true}));
  if(state.characterId&&state.sponsorCareerId)merge(state.sponsorCareerId,jetRankRecord(state));
  localStorage.setItem(JET_PERSONAL_RANK_KEY,JSON.stringify(db));return db;
 }catch(e){console.error('JET ranking local storage',e);return jetReadJSON(JET_PERSONAL_RANK_KEY,{});}
}
function jetRankRows(db,category){
 return Object.entries(db).flatMap(([id,r])=>{const value=category==='training'?(r.ended?r.total:null):r.races?.[category]?.score;return Number.isFinite(value)?[{id,name:r.name,characterId:r.characterId,week:r.week,value,stats:r.stats,passed:r.races?.[category]?.passed}]:[];}).sort((a,b)=>b.value-a.value||a.id.localeCompare(b.id));
}
function jetRankBest(db){return Object.fromEntries(JET_RANK_CATEGORIES.flatMap(category=>{const best=jetRankRows(db,category)[0];return best?[[category,{value:best.value,characterId:best.characterId,week:best.week,...(category==='training'?{stats:best.stats}:{passed:!!best.passed})}]]:[];}));}
function jetRankEndpoint(){const raw=String(window.JET_RANK_API_URL||'');return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(raw)?raw:'';}
async function jetRankRequest(method,category){
 const endpoint=jetRankEndpoint(),p=jetProfile();if(!endpoint)throw Error('オンライン接続未設定');
 const options={method,credentials:'omit',cache:'no-store'};
 let url=endpoint;if(method==='POST'){if(!p?.publicRanking&&!p?.withdrawPending)throw Error('公開設定が必要');options.headers={'Content-Type':'text/plain;charset=utf-8'};options.body=JSON.stringify({id:p.id,token:p.token,name:p.name,visible:!!p.publicRanking,best:p.publicRanking?jetRankBest(collectJETRankRecords()):{}});}else url+='?category='+encodeURIComponent(category);
 const res=await fetch(url,options);if(!res.ok)throw Error('通信エラー');const data=await res.json();if(!data.ok)throw Error(data.error||'通信エラー');return data;
}
let jetRankSyncBusy=false;
async function syncJETRank(){return jrSync();}
function renderJETProfile(){const el=$('jetProfileName');if(el)el.textContent=jetProfile()?.name||'未登録';}
function jetRankLayer(title){
 document.getElementById('jetRankingOverlay')?.remove();
 const plaza446=document.getElementById('plaza407')?.open;
 const layer=document.createElement(plaza446?'dialog':'div');layer.id='jetRankingOverlay';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.innerHTML='<div class="jrPanel"><header><b>'+escapeCardText(title)+'</b><button type="button" id="jrClose" aria-label="閉じる">×</button></header><div id="jrBody"></div></div>';document.body.appendChild(layer);layer.querySelector('#jrClose').onclick=()=>layer.remove();
 if(plaza446){
  layer.setAttribute('aria-label',title);
  layer.addEventListener('close',()=>layer.remove(),{once:true});
  layer.showModal();
 }
 return layer;
}
let diceAudio445;
function nameSound445(kind){
 try{
  if(localStorage.getItem('takomin_chronicle_bgm_enabled_v1')==='0'||document.hidden)return;
  const a=diceAudio445??=new (window.AudioContext||window.webkitAudioContext)();
  if(a.state==='suspended')a.resume().catch(()=>{});
  const roll=kind==='roll',rare=kind==='rare';
  const notes=roll?[730,530,870,610,770,520,660,480]:rare?[523,659,784,1047,784,1047,1319,1568]:[660,988];
  notes.forEach((n,i)=>{
   const t=a.currentTime+i*(roll ? .094 : .085),o=a.createOscillator(),g=a.createGain();
   o.type=roll?'triangle':'sine';o.frequency.setValueAtTime(n,t);
   if(roll)o.frequency.exponentialRampToValueAtTime(145,t+.033);
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(roll ? .065 : .085,t+.005);
   const end=t+(roll ? .04 : rare ? .32 : .18);g.gain.exponentialRampToValueAtTime(.0001,end);
   o.connect(g);g.connect(a.destination);o.start(t);o.stop(end+.01);
  });
 }catch{}
}
function nameDice445(body){
 const input=body.querySelector('#jrName'),die=body.querySelector('#roll445'),save=body.querySelector('#jrSave'),hint=body.querySelector('#hint445'),box=body.querySelector('.name445');
 const names=window.TakoNames444;
 if(!names?.roll){die.hidden=true;return}
 function label(won=false){
  const rare=names.rare(input.value);
  box.classList.toggle('rare445',rare);
  hint.textContent=rare?'🐙 たこぴ「その名前、なかなか出ないたこ！！」':won?'この名前にする？ 何度でも振り直せるよ！':'🎲 でおまかせ！ 直接入力もできるよ';
  if(won)nameSound445(rare?'rare':'pop');
 }
 input.addEventListener('input',()=>label());label();
 die.onclick=()=>{
  if(die.disabled)return;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const result=names.roll();
  die.disabled=save.disabled=input.readOnly=true;
  body.querySelector('#jrError').textContent='';
  box.classList.remove('rare445');box.classList.add('rolling445');
  hint.textContent='名前を抽選中…';nameSound445('roll');
  const start=performance.now();let last=-100;
  function frame(t){
   if(!box.isConnected)return;
   if(t-start<800){
    if(!reduce&&t-last>=75){input.value=names.preview();last=t}
    requestAnimationFrame(frame);return;
   }
   input.value=result;box.classList.remove('rolling445');
   die.disabled=save.disabled=input.readOnly=false;label(true);
   if(!reduce&&names.rare(result)){
    for(let i=0;i<12;i++){
     const star=document.createElement('i');star.textContent='✦';star.setAttribute('aria-hidden','true');
     star.style.cssText='left:'+(3+i*8)+'%;top:'+(i%2?64:0)+'%;animation-delay:'+(i%4)*.09+'s';
     box.append(star);setTimeout(()=>star.remove(),1400);
    }
   }
  }
  requestAnimationFrame(frame);
 };
}
function showJETProfile(required=false,after=null){
 const p=jetProfile(),layer=jetRankLayer('プレイヤー登録'),body=layer.querySelector('#jrBody');
 if(required)layer.querySelector('#jrClose').hidden=true;
 const name=p?.name||localStorage.getItem('ttc_user_name_v1')||localStorage.getItem('test18_auto_name_v444')||'';
 body.innerHTML='<p>ランキングや選手記録に使うニックネームを登録します。ゲームの街と同じユーザー名を使用します。</p><label for="jrName">ユーザー名（空欄なら自動で命名）</label><div class="name445"><input placeholder="おまかせで決める" id="jrName" maxlength="32" autocomplete="nickname" value="'+escapeCardText(name)+'"><button type="button" id="roll445" aria-label="サイコロで名前を振り直す"><span>🎲</span></button></div><div id="hint445" role="status"></div><label class="jrConsent"><input type="checkbox" id="jrPublic" '+(p?.publicRanking?'checked':'')+'> ユーザー名・タコ民・得点・能力値を月間ランキングへ公開する（作品画像は個別に公開）</label><small>本名など個人情報は使わないでください。公開設定を解除すると同期成功後に非公開になります。端末を変更した場合の引き継ぎは未対応です。'+(jetRankEndpoint()?'':' 現在は端末内記録のみです。')+'</small><p id="jrError" role="alert"></p><button class="jrMain" id="jrSave">この名前に決定！</button>';
 nameDice445(body);
 body.querySelector('#jrSave').onclick=async()=>{if(body.querySelector('#jrName').readOnly)return;const raw=body.querySelector('#jrName').value.trim();let n;try{n=raw?jetRankName(raw):await window.TakoNames444.auto()}catch{body.querySelector('#jrError').textContent='名前を保存できませんでした。';return}if(!layer.isConnected)return;if(!n){body.querySelector('#jrError').textContent='1〜16文字の名前を入力してください。';return;}try{const next={id:p?.id||jetRandomId(),token:p?.token||jetRandomId()+jetRandomId(),name:n,publicRanking:body.querySelector('#jrPublic').checked,withdrawPending:!body.querySelector('#jrPublic').checked&&!!(p?.publicRanking||p?.withdrawPending)};localStorage.setItem(JET_PROFILE_KEY,JSON.stringify(next));localStorage.setItem('ttc_user_name_v1',n);
 if(n!==p?.name&&window.CreatorCardSession?.get()){
  localStorage.setItem('test18_rename444',n);
  void window.CreatorCardSession.ensure().catch(()=>{});
 }
 renderJETProfile();layer.remove();collectJETRankRecords();if(after)after();void syncJETRank();}catch(e){body.querySelector('#jrError').textContent='保存できません。ブラウザの保存設定を確認してください。';}};
}
function showJETRanking(category='jet1'){
 if(!jetProfile()){showJETProfile(true,()=>showJETRanking(category));return;}
 const layer=jetRankLayer(category==='training'?'育成ランキング':'たこ焼きJET ランキング'),body=layer.querySelector('#jrBody'),p=jetProfile();
 const categories=category==='training'?['training']:JET_RANK_CATEGORIES.slice(0,6);
 let selected=category,online=false,seq=0;
 body.innerHTML='<div class="jrTabs">'+categories.map((k,i)=>'<button data-jr-category="'+k+'" type="button">'+(k==='training'?'能力合計':i===5?'最終決戦':'第'+(i+1)+'防衛戦')+'</button>').join('')+'</div><div class="jrMode"><button id="jrLocal" type="button">端末内記録</button><button id="jrOnline" type="button" disabled hidden>旧ランキング</button></div><p class="jrNote" id="jrNote"></p><div id="jrList"></div><button class="jrMain" id="jrRefresh">更新</button>';
 const draw=(rows,remote)=>{const esc=escapeCardText;body.querySelector('#jrList').innerHTML=rows.length?rows.slice(0,100).map((r,i)=>{const ch=CHARACTERS.find(c=>c.id===r.characterId);const label=remote?r.userName:p.name;return '<div class="jrRow"><b class="jrPlace">'+(i+1)+'</b>'+(ch?'<img src="'+esc(ch.url)+'" alt="">':'<span>🐙</span>')+'<div><b>'+esc(label)+'</b><small>'+esc(ch?.name||r.name||'タコ民')+(selected==='training'?' ／ WEEK '+jetRankValue(r.week,72):'')+'</small></div><strong>'+Number(r.value).toLocaleString()+'<small>'+(selected==='training'?' / 4,995':' PTS')+'</small></strong></div>'+(selected==='training'&&r.stats?'<div class="jrStats">'+ABILITY_KEYS.map(k=>'<span>'+esc(STAT_NAMES[k])+' '+jetRankValue(r.stats[k],999)+'</span>').join('')+'</div>':'');}).join(''):'<p class="jrEmpty">まだ記録がありません。</p>';};
 const update=async()=>{const ticket=++seq,cat=selected;body.querySelectorAll('[data-jr-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.jrCategory===cat)));body.querySelector('#jrLocal').setAttribute('aria-pressed',String(!online));body.querySelector('#jrOnline').setAttribute('aria-pressed',String(online));
 const desc=cat==='training'?'育成終了時の5能力の合計（最大4,995）。必殺技LVは別扱い。':'防衛戦ごとに最大3回挑戦した中での最高スコア。突破の成否とは別に記録します。';
 body.querySelector('#jrNote').textContent=(online?'全プレイヤーの自己最高記録。':jetRankEndpoint()?'この端末の育成記録。':'オンライン未接続・この端末の記録です。')+' '+desc;
 if(!online){draw(jetRankRows(collectJETRankRecords(),cat),false);return;}
 body.querySelector('#jrList').textContent='読み込み中…';
 try{if(p.publicRanking||p.withdrawPending)await syncJETRank();const data=await jetRankRequest('GET',cat);if(ticket===seq&&layer.isConnected)draw(Array.isArray(data.ranking)?data.ranking:[],true);}catch(e){if(ticket===seq&&layer.isConnected)body.querySelector('#jrList').textContent='ランキングの取得に失敗しました。端末内記録は保持されています。';}
 };
 body.querySelectorAll('[data-jr-category]').forEach(b=>b.onclick=()=>{selected=b.dataset.jrCategory;void update();});body.querySelector('#jrLocal').onclick=()=>{online=false;void update();};body.querySelector('#jrOnline').onclick=()=>{online=true;void update();};body.querySelector('#jrRefresh').onclick=update;void update();
}
function initJETRankUI(){
 renderJETProfile();collectJETRankRecords();
 $('jetProfileButton').onclick=settings430;$('jetRankButton').onclick=jrRankHub;
 if(!jetProfile())showJETProfile(true);else void syncJETRank();
}
const ROSTER_KEY='test18_takoyaki_life_roster_v1';
function rosterRead(){try{return JSON.parse(localStorage.getItem(ROSTER_KEY)||'[]')}catch(e){return []}}
function rosterWrite(a){try{localStorage.setItem(ROSTER_KEY,JSON.stringify(a));return true}catch(e){return false}}
function monthOf(w){return Math.ceil(w/4)}
const RENT_WEEKS=Array.from({length:18},(_,i)=>(i+1)*4);
const SPONSOR_WEEKS=Array.from({length:18},(_,i)=>2+i*4);
const CARD_EVENT_WEEKS=[9,29,51];
const PACK_EVENT_WEEKS=[11,31,53,59,67];
const SCHEDULE_EVENTS={1:['🤝','育成開始・スポンサー契約','72週間の育成開始。スポンサーを選ぶ'],9:['🎨','トレカ制作','カード制作'],11:['🛍️','トレカ購入','OCTOで購入'],12:['🛡️','第1防衛戦','3回とも突破条件未達で育成終了'],24:['🛡️','第2防衛戦','防衛成功でタコ民が仲間に'],29:['🎨','トレカ制作','カード制作'],31:['🛍️','トレカ購入','OCTOで購入'],36:['🛡️','第3防衛戦','3回とも突破条件未達で育成終了'],48:['🛡️','第4防衛戦','3回とも突破条件未達で育成終了'],51:['🎨','トレカ制作','カード制作'],53:['🛍️','トレカ購入','OCTOで購入'],60:['🛡️','第5防衛戦','3回とも突破条件未達で育成終了'],72:['🔥','最終決戦','巨大炎ボスとの決戦']};
function rankOf(value){return value>=700?'SS':value>=520?'S':value>=370?'A':value>=250?'B':value>=150?'C':value>=75?'D':'E'}
function totalScore(){return Math.round(Object.values(state.stats).reduce((a,b)=>a+b,0)/5)}
const SCHEDULE_ART_INDEX={rent:0,support:1,create:2,pack:3,race:4,contract:5,train:6,rest:7};
function scheduleArt(key){if(key==='loto')return '<span aria-hidden="true" style="font-size:1.3em">🎟️</span>';const i=SCHEDULE_ART_INDEX[key]??6;return '<span aria-hidden="true" class="scheduleArt" style="--icon-x:'+(i%4*100/3)+'%;--icon-y:'+Math.floor(i/4)*100+'%"></span>';}
function scheduleInfo(week,showFatigue=true){
 if(RENT_WEEKS.includes(week+1)){
  const extra=PACK_EVENT_WEEKS.includes(week)?'トレカ購入':fixed[week]?.[0];
  return {key:'loto',short:week===71?'超ロト':'タコロト',title:(week===71?'超タコロト':'タコロト')+(extra?'・'+extra:''),desc:'家賃前の無料抽選。4人の並びを当てて最大'+(week===71?'200,000':'100,000')+' OCTO！ 行動消費なし。'+(extra?'抽選後は'+extra+'の予定です。':''),special:true};
 }
 if(RACE_WEEKS.includes(week))return {key:'race',short:'防衛戦',title:RACE_NAMES[RACE_WEEKS.indexOf(week)]+'・家賃',desc:'家賃を支払った後に夜の防衛戦。'+(week===MAX_WEEKS?'最終決戦！':'突破すると次のスポンサー契約へ。'),special:true};
 if(RENT_WEEKS.includes(week))return {key:'rent',short:'家賃',title:'家賃支払い',desc:'4週間ごとの家賃支払い。残高不足の場合は退去となります。',special:true};
 if(SPONSOR_WEEKS.includes(week))return {key:'support',short:'支援金',title:'スポンサー支援金',desc:'契約中のスポンサーから4週間ごとの活動支援金。体力消費なし。',special:true};
 if(week===1)return {key:'contract',short:'契約',title:'育成開始・スポンサー契約',desc:'スポンサーを選んで72週間の育成をスタート。',special:true};
 if(CARD_EVENT_WEEKS.includes(week))return {key:'create',short:'カード制作',title:'クリエイターズカード制作',desc:'オリジナルのトレカを制作するイベント。',special:true};
 if(PACK_EVENT_WEEKS.includes(week))return {key:'pack',short:'トレカ購入',title:'第2弾トレカ購入',desc:'1パック500 OCTO、カード3枚入り。',special:true};
 if(showFatigue&&week===state.day&&fatigueActive())return {key:'rest',short:'休養',title:'体力回復週',desc:'疲労のため今週は休養。',special:false};
 if(fixed[week])return {key:'contract',short:'イベント',title:fixed[week][0],desc:fixed[week][1]+'（体力や状況により発生しない場合があります）',special:true};
 return {key:'train',short:'育成',title:'通常育成',desc:'トレーニング・休養から今週の行動を選ぼう。',special:false};
}
function scheduleCenter(week=state.day){
 const t=$('scheduleTrack'),cell=t?.querySelector('[data-week="'+week+'"]');if(!t||!cell)return;
 const a=t.getBoundingClientRect(),b=cell.getBoundingClientRect();
 t.scrollLeft=Math.max(0,t.scrollLeft+b.left-a.left-(t.clientWidth-b.width)/2);
}
function scheduleDetail(week){
 if(state.eventPending)return;
 const e=scheduleInfo(week);open('WEEK '+String(week).padStart(2,'0'),'<div class="scheduleDetail"><div class="scheduleDetailIcon">'+scheduleArt(e.key)+'</div><strong>'+e.title+'</strong><p>'+e.desc+'</p><p class="scheduleDetailState">'+(week<state.day?'通過済み ✓':week===state.day?'現在の週':'これからの予定')+'</p></div>');
}
function renderSchedule(){
 const t=$('scheduleTrack');if(!t)return;
 const day=Math.min(MAX_WEEKS,Math.max(1,state.day)),ended=state.careerEnded||state.evicted;
 $('scheduleRaceLeft').textContent=ended?'育成終了':RACE_WEEKS.includes(day)&&!state.eventDone?'今週は夜の防衛戦！':(()=>{const next=RACE_WEEKS.find(w=>w>day);return next?'次の防衛戦まであと '+(next-day)+'週':'最終決戦終了';})();
 $('scheduleProgressFill').style.width=(day/MAX_WEEKS*100)+'%';
 $('scheduleProgressFill').parentElement.setAttribute('aria-valuenow',String(day));
 const next=Array.from({length:MAX_WEEKS-day},(_,i)=>day+i+1).find(w=>scheduleInfo(w,false).special);
 const n=$('scheduleNextEvent');n.disabled=ended||!next;n.innerHTML=ended?'育成終了':next?'<small>次回イベント</small>'+scheduleArt(scheduleInfo(next,false).key)+'<b>WEEK '+next+' '+scheduleInfo(next,false).short+'</b>':'<b>予定終了</b>';n.onclick=()=>{if(next&&!ended)scheduleDetail(next)};
 $('scheduleToday').onclick=()=>scheduleCenter(day);
 const signature=day+':'+fatigueActive()+':'+Boolean(ended);
 if(t.dataset.signature===signature&&t.children.length===MAX_WEEKS)return;
 const changed=t.dataset.week!==String(day),oldScroll=t.scrollLeft;t.dataset.week=String(day);t.dataset.signature=signature;
 const frag=document.createDocumentFragment();
 for(let week=1;week<=MAX_WEEKS;week++){
  const e=scheduleInfo(week),btn=document.createElement('button'),current=week===day,past=week<day;
  btn.type='button';btn.dataset.week=String(week);btn.className='weekCell'+(current?' current':'')+(past?' passed':'')+(e.special?' special':'')+' schedule-'+e.key;
  btn.setAttribute('aria-label','WEEK '+week+' '+e.title+(current?' 現在':past?' 通過済み':''));
  if(current)btn.setAttribute('aria-current','step');
  btn.innerHTML='<span class="weekNumber">'+String(week).padStart(2,'0')+(current?'<span class="weekCurrentFlag">現在</span>':past?'<span class="weekDoneFlag">✓</span>':'')+'</span><span class="weekSymbol">'+scheduleArt(e.key)+'</span><span class="weekLabel">'+e.short+'</span>';
  btn.onclick=()=>scheduleDetail(week);frag.appendChild(btn);
 }
 t.replaceChildren(frag);
 if(changed){scheduleCenter(day);requestAnimationFrame(()=>{if(t.dataset.week===String(day))scheduleCenter(day)});}else t.scrollLeft=oldScroll;
}

const CARD_TOPICS=[{"name":"夕焼けの商店街","hint":"「夕焼けの商店街」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"horizon"},{"name":"真っ赤な富士山","hint":"「真っ赤な富士山」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"horizon"},{"name":"燃えるような紅葉","hint":"「燃えるような紅葉」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"horizon"},{"name":"夕暮れの遊園地","hint":"「夕暮れの遊園地」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"horizon"},{"name":"オレンジ色の砂漠","hint":"「オレンジ色の砂漠」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"horizon"},{"name":"朝焼けの駅","hint":"「朝焼けの駅」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"horizon"},{"name":"夕日の見える港","hint":"「夕日の見える港」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"horizon"},{"name":"秋の田んぼ","hint":"「秋の田んぼ」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"horizon"},{"name":"夕焼けと風車","hint":"「夕焼けと風車」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"horizon"},{"name":"赤い月の夜","hint":"「赤い月の夜」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"horizon"},{"name":"青い海と船","hint":"「青い海と船」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"horizon"},{"name":"海底の竜宮城","hint":"「海底の竜宮城」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"horizon"},{"name":"水族館の大水槽","hint":"「水族館の大水槽」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"horizon"},{"name":"雨上がりの街","hint":"「雨上がりの街」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"horizon"},{"name":"氷の洞窟","hint":"「氷の洞窟」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"horizon"},{"name":"波に乗るたこ焼き","hint":"「波に乗るたこ焼き」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"horizon"},{"name":"深海の潜水艦","hint":"「深海の潜水艦」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"horizon"},{"name":"滝のある渓谷","hint":"「滝のある渓谷」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"horizon"},{"name":"青い湖と白鳥","hint":"「青い湖と白鳥」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"horizon"},{"name":"水たまりの世界","hint":"「水たまりの世界」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"horizon"},{"name":"緑の森","hint":"「緑の森」を自由に描こう。色や形を工夫してね","palette":"green","shape":"tall"},{"name":"ジャングルの秘密基地","hint":"「ジャングルの秘密基地」を自由に描こう。色や形を工夫してね","palette":"green","shape":"tall"},{"name":"巨大なサボテン","hint":"「巨大なサボテン」を自由に描こう。色や形を工夫してね","palette":"green","shape":"tall"},{"name":"竹林の忍者","hint":"「竹林の忍者」を自由に描こう。色や形を工夫してね","palette":"green","shape":"tall"},{"name":"森の中の小屋","hint":"「森の中の小屋」を自由に描こう。色や形を工夫してね","palette":"green","shape":"tall"},{"name":"お化けキノコ","hint":"「お化けキノコ」を自由に描こう。色や形を工夫してね","palette":"green","shape":"tall"},{"name":"草原を走る馬","hint":"「草原を走る馬」を自由に描こう。色や形を工夫してね","palette":"green","shape":"tall"},{"name":"四つ葉のクローバー","hint":"「四つ葉のクローバー」を自由に描こう。色や形を工夫してね","palette":"green","shape":"tall"},{"name":"木の上のレストラン","hint":"「木の上のレストラン」を自由に描こう。色や形を工夫してね","palette":"green","shape":"tall"},{"name":"畑の巨大キャベツ","hint":"「畑の巨大キャベツ」を自由に描こう。色や形を工夫してね","palette":"green","shape":"tall"},{"name":"夜空と星","hint":"「夜空と星」を自由に描こう。色や形を工夫してね","palette":"night","shape":"scattered"},{"name":"宇宙を泳ぐタコ","hint":"「宇宙を泳ぐタコ」を自由に描こう。色や形を工夫してね","palette":"night","shape":"scattered"},{"name":"月面のたこ焼き屋","hint":"「月面のたこ焼き屋」を自由に描こう。色や形を工夫してね","palette":"night","shape":"scattered"},{"name":"流れ星の大群","hint":"「流れ星の大群」を自由に描こう。色や形を工夫してね","palette":"night","shape":"scattered"},{"name":"ブラックホール","hint":"「ブラックホール」を自由に描こう。色や形を工夫してね","palette":"night","shape":"scattered"},{"name":"夜の観覧車","hint":"「夜の観覧車」を自由に描こう。色や形を工夫してね","palette":"night","shape":"scattered"},{"name":"星座になった猫","hint":"「星座になった猫」を自由に描こう。色や形を工夫してね","palette":"night","shape":"scattered"},{"name":"宇宙人の晩ごはん","hint":"「宇宙人の晩ごはん」を自由に描こう。色や形を工夫してね","palette":"night","shape":"scattered"},{"name":"銀河鉄道","hint":"「銀河鉄道」を自由に描こう。色や形を工夫してね","palette":"night","shape":"scattered"},{"name":"満月とお城","hint":"「満月とお城」を自由に描こう。色や形を工夫してね","palette":"night","shape":"scattered"},{"name":"赤いりんご","hint":"「赤いりんご」を自由に描こう。色や形を工夫してね","palette":"red","shape":"center"},{"name":"真っ赤なドラゴン","hint":"「真っ赤なドラゴン」を自由に描こう。色や形を工夫してね","palette":"red","shape":"center"},{"name":"いちごの王様","hint":"「いちごの王様」を自由に描こう。色や形を工夫してね","palette":"red","shape":"center"},{"name":"トマトの戦士","hint":"「トマトの戦士」を自由に描こう。色や形を工夫してね","palette":"red","shape":"center"},{"name":"赤いロボット","hint":"「赤いロボット」を自由に描こう。色や形を工夫してね","palette":"red","shape":"center"},{"name":"ハート型の島","hint":"「ハート型の島」を自由に描こう。色や形を工夫してね","palette":"red","shape":"center"},{"name":"赤鬼の休日","hint":"「赤鬼の休日」を自由に描こう。色や形を工夫してね","palette":"red","shape":"center"},{"name":"巨大な金魚","hint":"「巨大な金魚」を自由に描こう。色や形を工夫してね","palette":"red","shape":"center"},{"name":"赤いスニーカー","hint":"「赤いスニーカー」を自由に描こう。色や形を工夫してね","palette":"red","shape":"center"},{"name":"火山から生まれた卵","hint":"「火山から生まれた卵」を自由に描こう。色や形を工夫してね","palette":"red","shape":"center"},{"name":"雪だるま","hint":"「雪だるま」を自由に描こう。色や形を工夫してね","palette":"winter","shape":"center"},{"name":"雪国の温泉","hint":"「雪国の温泉」を自由に描こう。色や形を工夫してね","palette":"winter","shape":"center"},{"name":"氷の王冠","hint":"「氷の王冠」を自由に描こう。色や形を工夫してね","palette":"winter","shape":"center"},{"name":"吹雪の中のペンギン","hint":"「吹雪の中のペンギン」を自由に描こう。色や形を工夫してね","palette":"winter","shape":"center"},{"name":"かまくらで昼寝","hint":"「かまくらで昼寝」を自由に描こう。色や形を工夫してね","palette":"winter","shape":"center"},{"name":"雪をかぶった神社","hint":"「雪をかぶった神社」を自由に描こう。色や形を工夫してね","palette":"winter","shape":"center"},{"name":"白熊のアイス屋","hint":"「白熊のアイス屋」を自由に描こう。色や形を工夫してね","palette":"winter","shape":"center"},{"name":"氷の滑り台","hint":"「氷の滑り台」を自由に描こう。色や形を工夫してね","palette":"winter","shape":"center"},{"name":"冬の駅弁","hint":"「冬の駅弁」を自由に描こう。色や形を工夫してね","palette":"winter","shape":"center"},{"name":"雪山の遭難たこ焼き","hint":"「雪山の遭難たこ焼き」を自由に描こう。色や形を工夫してね","palette":"winter","shape":"center"},{"name":"炎のたこ焼き","hint":"「炎のたこ焼き」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"center"},{"name":"空飛ぶラーメン","hint":"「空飛ぶラーメン」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"center"},{"name":"最強の焼きそば","hint":"「最強の焼きそば」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"center"},{"name":"巨大なプリン","hint":"「巨大なプリン」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"center"},{"name":"踊るおにぎり","hint":"「踊るおにぎり」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"center"},{"name":"からあげの怪獣","hint":"「からあげの怪獣」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"center"},{"name":"寿司の宇宙船","hint":"「寿司の宇宙船」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"center"},{"name":"カレーの大洪水","hint":"「カレーの大洪水」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"center"},{"name":"目玉焼きの太陽","hint":"「目玉焼きの太陽」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"center"},{"name":"食パンの王様","hint":"「食パンの王様」を自由に描こう。色や形を工夫してね","palette":"warm","shape":"center"},{"name":"虹のかかる空","hint":"「虹のかかる空」を自由に描こう。色や形を工夫してね","palette":"rainbow","shape":"wide"},{"name":"七色のタコ","hint":"「七色のタコ」を自由に描こう。色や形を工夫してね","palette":"rainbow","shape":"wide"},{"name":"カラフルな街","hint":"「カラフルな街」を自由に描こう。色や形を工夫してね","palette":"rainbow","shape":"wide"},{"name":"虹色の電車","hint":"「虹色の電車」を自由に描こう。色や形を工夫してね","palette":"rainbow","shape":"wide"},{"name":"お菓子の遊園地","hint":"「お菓子の遊園地」を自由に描こう。色や形を工夫してね","palette":"rainbow","shape":"wide"},{"name":"虹の橋を渡る犬","hint":"「虹の橋を渡る犬」を自由に描こう。色や形を工夫してね","palette":"rainbow","shape":"wide"},{"name":"魔法使いの実験","hint":"「魔法使いの実験」を自由に描こう。色や形を工夫してね","palette":"rainbow","shape":"wide"},{"name":"宝石の洞窟","hint":"「宝石の洞窟」を自由に描こう。色や形を工夫してね","palette":"rainbow","shape":"wide"},{"name":"花火大会","hint":"「花火大会」を自由に描こう。色や形を工夫してね","palette":"rainbow","shape":"wide"},{"name":"空飛ぶ風船","hint":"「空飛ぶ風船」を自由に描こう。色や形を工夫してね","palette":"rainbow","shape":"wide"},{"name":"忍者の隠れ家","hint":"「忍者の隠れ家」を自由に描こう。色や形を工夫してね","palette":"green","shape":"center"},{"name":"侍とたこ焼き","hint":"「侍とたこ焼き」を自由に描こう。色や形を工夫してね","palette":"green","shape":"center"},{"name":"お殿様の昼寝","hint":"「お殿様の昼寝」を自由に描こう。色や形を工夫してね","palette":"green","shape":"center"},{"name":"古代の恐竜","hint":"「古代の恐竜」を自由に描こう。色や形を工夫してね","palette":"green","shape":"center"},{"name":"伝説の勇者","hint":"「伝説の勇者」を自由に描こう。色や形を工夫してね","palette":"green","shape":"center"},{"name":"ドラゴンの赤ちゃん","hint":"「ドラゴンの赤ちゃん」を自由に描こう。色や形を工夫してね","palette":"green","shape":"center"},{"name":"魔王のコンビニ","hint":"「魔王のコンビニ」を自由に描こう。色や形を工夫してね","palette":"green","shape":"center"},{"name":"王様の巨大な椅子","hint":"「王様の巨大な椅子」を自由に描こう。色や形を工夫してね","palette":"green","shape":"center"},{"name":"未来のロボット","hint":"「未来のロボット」を自由に描こう。色や形を工夫してね","palette":"green","shape":"center"},{"name":"お化け屋敷","hint":"「お化け屋敷」を自由に描こう。色や形を工夫してね","palette":"green","shape":"center"},{"name":"猫の運動会","hint":"「猫の運動会」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"wide"},{"name":"犬の宇宙旅行","hint":"「犬の宇宙旅行」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"wide"},{"name":"ペンギンの配達員","hint":"「ペンギンの配達員」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"wide"},{"name":"カニの理髪店","hint":"「カニの理髪店」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"wide"},{"name":"タコの結婚式","hint":"「タコの結婚式」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"wide"},{"name":"カッパの釣り大会","hint":"「カッパの釣り大会」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"wide"},{"name":"カラスの宝物","hint":"「カラスの宝物」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"wide"},{"name":"キツネの喫茶店","hint":"「キツネの喫茶店」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"wide"},{"name":"ウサギの月見","hint":"「ウサギの月見」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"wide"},{"name":"ハムスターの城","hint":"「ハムスターの城」を自由に描こう。色や形を工夫してね","palette":"blue","shape":"wide"}];
let assignedCardTopic=null;
const CARD_EFFECTS=['スピード','パワー','技術','持久力','根性'];
const PALETTE=['#1b1b1b','#ffffff','#e53a35','#ff8c29','#ffe04c','#65ba43','#22c6b2','#30a5f5','#3650bd','#8a43c2','#e44eae','#f7b9ce','#9a603c','#8c8c8c','#f2c68d','#4a322d'];
let drawingTool='pen';
let drawCanvas=null,drawCtx=null,drawStrokes=0,drawColors=new Set(),drawSegments=0,drawBounds=null;
function cardEvent(){
 if(state.eventDone||fatigueActive())return;
 state.eventPending=true;save();
 const count=CARD_EVENT_WEEKS.indexOf(state.day)+1;
 if(!Array.isArray(state.usedCardTopics))state.usedCardTopics=[];let available=CARD_TOPICS.filter(t=>!state.usedCardTopics.includes(t.name));if(!available.length){state.usedCardTopics=[];available=CARD_TOPICS.slice()}assignedCardTopic=available[Math.floor(Math.random()*available.length)];state.usedCardTopics.push(assignedCardTopic.name);save();
 open('🎨 トレカ制作大会 '+count,'<div class="cardMaker"><div class="randomTheme">🎯 お題：<b>'+assignedCardTopic.name+'</b><small>'+assignedCardTopic.hint+'</small></div><div class="paintAdvanced"><label>☝️ タッチのずれ <input type="range" id="touchOffset" min="-120" max="120" value="0" step="5"></label><b id="touchOffsetValue">0px</b><label>🔍 拡大 <input type="range" id="paintZoom" min="100" max="300" value="100" step="25"></label><b id="paintZoomValue">100%</b></div><p class="paintTip">拡大中は指2本でスクロールできます。タップすると十字カーソルが実際の描画位置に表示されます。「タッチのずれ」で調整できます。</p><div class="paintViewport" id="paintViewport"><div class="cardCanvasBox"><canvas id="cardDrawing" width="1000" height="710"></canvas></div></div><div class="paintTools"><div class="paintModes"><button type="button" id="toolPen" class="active">🖊️ ペン</button><button type="button" id="toolEraser">🧽 消しゴム</button><button type="button" id="paintUndo">↶ 一筆戻る</button><button type="button" id="paintRedo">↷ やり直し</button><button type="button" id="paintClear">🗑️ 全消し</button></div><div id="colorPalette" class="colorPalette">'+PALETTE.map((c,i)=>'<button type="button" class="colorSwatch '+(i===0?'active':'')+'" data-color="'+c+'" style="background:'+c+'" aria-label="色 '+(i+1)+'"></button>').join('')+'</div><div class="paintSizeRow">太さ <span id="paintSizeLabel">12px</span> <input type="range" id="paintSize" min="2" max="120" value="12"><input type="color" id="paintColor" value="#1b1b1b" aria-label="好きな色を選ぶ"></div></div><div class="directColor"><b>🎨 色をタップして選択</b><div class="directColorGrid" id="directColorGrid" role="img" aria-label="虹色のカラーパレット。タップして色を選ぶ"></div><div class="directColorBottom"><label>明るさ <input id="directLight" type="range" min="10" max="90" value="50"></label><span id="paintPreview" title="選択中の色"></span></div></div><div class="makerActions"><button class="gachaGo" id="judgeCard">🎨 絵を完成！ 次へ</button><button class="skipCard" id="skipCard">描かずに終了</button></div><p class="makerInfo" id="makerInfo">指で描こう！</p></div>');
 $('panel').classList.add('cardEventPanel');
 $('closePanel').style.display='none';
 drawCanvas=$('cardDrawing');drawCtx=drawCanvas.getContext('2d',{willReadFrequently:true});drawCtx.fillStyle='#fff';drawCtx.fillRect(0,0,drawCanvas.width,drawCanvas.height);
 drawStrokes=0;drawSegments=0;drawColors=new Set();drawBounds=null;drawingTool='pen';
 let down=false,last=null;
 // Canvas snapshots and score metrics are captured once per stroke for undo/redo.
 const undoStack=[],redoStack=[],MAX_HISTORY=24;
 const capture=()=>({pixels:drawCtx.getImageData(0,0,drawCanvas.width,drawCanvas.height),strokes:drawStrokes,segments:drawSegments,colors:[...drawColors],bounds:drawBounds?{...drawBounds}:null});
 const restore=snap=>{drawCtx.putImageData(snap.pixels,0,0);drawStrokes=snap.strokes;drawSegments=snap.segments;drawColors=new Set(snap.colors);drawBounds=snap.bounds?{...snap.bounds}:null;};
 const checkpoint=()=>{undoStack.push(capture());if(undoStack.length>MAX_HISTORY)undoStack.shift();redoStack.length=0;updateHistory()};
 const updateHistory=()=>{$('paintUndo').disabled=!undoStack.length;$('paintRedo').disabled=!redoStack.length};
 $('paintUndo').onclick=()=>{if(!undoStack.length)return;redoStack.push(capture());restore(undoStack.pop());updateHistory();$('makerInfo').textContent='↶ 一筆戻しました'};
 $('paintRedo').onclick=()=>{if(!redoStack.length)return;undoStack.push(capture());restore(redoStack.pop());updateHistory();$('makerInfo').textContent='↷ やり直しました'};
 updateHistory();
 const hslToHex=(h,s,l)=>{s/=100;l/=100;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return '#'+f(0)+f(8)+f(4)};
 const colorGrid=$('directColorGrid');let selectedHue=0,selectedSat=100;
 const applyGridColor=()=>{$('paintColor').value=hslToHex(selectedHue,selectedSat,Number($('directLight').value));$('paintPreview').style.background=$('paintColor').value;palette.querySelectorAll('.colorSwatch').forEach(x=>x.classList.remove('active'));activateTool('pen')};
 colorGrid.addEventListener('pointerdown',e=>{e.preventDefault();const r=colorGrid.getBoundingClientRect();selectedHue=Math.max(0,Math.min(359,((e.clientX-r.left)/r.width)*360));selectedSat=Math.max(0,Math.min(100,(1-(e.clientY-r.top)/r.height)*100));applyGridColor();colorGrid.style.setProperty('--marker-x',((e.clientX-r.left)/r.width*100)+'%');colorGrid.style.setProperty('--marker-y',((e.clientY-r.top)/r.height*100)+'%')});
 $('directLight').oninput=applyGridColor;
 const syncSliders=()=>{$('paintPreview').style.background=$('paintColor').value};
 syncSliders();
 let touchOffset=0,zoom=1;const view=$('paintViewport'),canvasBox=view.querySelector('.cardCanvasBox');const updateZoom=()=>{zoom=Number($('paintZoom').value)/100;canvasBox.style.setProperty('width',(zoom*100)+'%','important');$('paintZoomValue').textContent=Math.round(zoom*100)+'%'};$('paintZoom').oninput=updateZoom;$('touchOffset').oninput=()=>{touchOffset=Number($('touchOffset').value);$('touchOffsetValue').textContent=touchOffset+'px'};updateZoom();const pt=e=>{const r=drawCanvas.getBoundingClientRect();return {x:Math.max(0,Math.min(drawCanvas.width,(e.clientX-r.left)*drawCanvas.width/r.width)),y:Math.max(0,Math.min(drawCanvas.height,(e.clientY-r.top+touchOffset)*drawCanvas.height/r.height))}};
 // 指の位置ではなく、実際に描画される座標に十字カーソルを表示（画像には含めない）
 canvasBox.style.position='relative';
 const paintCursor=document.createElement('div');
 paintCursor.id='paintPositionCursor';
 paintCursor.setAttribute('aria-hidden','true');
 paintCursor.style.cssText='position:absolute;left:0;top:0;width:23px;height:23px;border:2px solid #111;border-radius:50%;box-shadow:0 0 0 2px #fff,0 1px 5px #0009;pointer-events:none;z-index:15;transform:translate(-50%,-50%);display:none;box-sizing:border-box;background:linear-gradient(to right,transparent calc(50% - 1px),#111 calc(50% - 1px),#111 calc(50% + 1px),transparent calc(50% + 1px)),linear-gradient(to bottom,transparent calc(50% - 1px),#111 calc(50% - 1px),#111 calc(50% + 1px),transparent calc(50% + 1px))';
 canvasBox.appendChild(paintCursor);
 let cursorLastPoint=null;
 const showPaintCursor=q=>{cursorLastPoint=q;const cr=drawCanvas.getBoundingClientRect(),br=canvasBox.getBoundingClientRect();paintCursor.style.left=(cr.left-br.left+q.x/drawCanvas.width*cr.width)+'px';paintCursor.style.top=(cr.top-br.top+q.y/drawCanvas.height*cr.height)+'px';paintCursor.style.display='block'};
 $('touchOffset').addEventListener('input',()=>{if(cursorLastPoint&&lastTouchClient){showPaintCursor(pt(lastTouchClient))}});
 let lastTouchClient=null;
 drawCanvas.addEventListener('pointerdown',e=>{lastTouchClient={clientX:e.clientX,clientY:e.clientY};showPaintCursor(pt(e))});
 drawCanvas.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons||down){lastTouchClient={clientX:e.clientX,clientY:e.clientY};showPaintCursor(pt(e))}});
 $('paintZoom').addEventListener('input',()=>{if(cursorLastPoint&&lastTouchClient)requestAnimationFrame(()=>showPaintCursor(pt(lastTouchClient)))});
 const mark=q=>{if(!drawBounds)drawBounds={minX:q.x,maxX:q.x,minY:q.y,maxY:q.y};drawBounds.minX=Math.min(drawBounds.minX,q.x);drawBounds.maxX=Math.max(drawBounds.maxX,q.x);drawBounds.minY=Math.min(drawBounds.minY,q.y);drawBounds.maxY=Math.max(drawBounds.maxY,q.y)};
 $('paintSize').addEventListener('input',()=>{$('paintSizeLabel').textContent=$('paintSize').value+'px'});
 let pendingPaint=null;
 const startPaintStroke=q=>{checkpoint();drawStrokes++;if(drawingTool==='pen')drawColors.add($('paintColor').value);drawCtx.strokeStyle=drawingTool==='eraser'?'#ffffff':$('paintColor').value;drawCtx.fillStyle=drawCtx.strokeStyle;drawCtx.lineWidth=Number($('paintSize').value);drawCtx.lineCap='round';drawCtx.lineJoin='round';drawCtx.beginPath();drawCtx.arc(q.x,q.y,Number($('paintSize').value)/2,0,Math.PI*2);drawCtx.fill();mark(q);$('makerInfo').textContent='✏️ '+drawStrokes+'ストローク'};
 drawCanvas.onpointerdown=e=>{if(e.pointerType==='touch'&&!e.isPrimary)return;e.preventDefault();down=true;last=pt(e);pendingPaint={start:last,started:false};drawCanvas.setPointerCapture(e.pointerId)};
 drawCanvas.onpointermove=e=>{if(!down||!pendingPaint)return;e.preventDefault();const q=pt(e);if(!pendingPaint.started){const r=drawCanvas.getBoundingClientRect();const threshold=6*drawCanvas.width/r.width;if(Math.hypot(q.x-pendingPaint.start.x,q.y-pendingPaint.start.y)<threshold)return;startPaintStroke(pendingPaint.start);pendingPaint.started=true}drawCtx.strokeStyle=drawingTool==='eraser'?'#ffffff':$('paintColor').value;drawCtx.lineWidth=Number($('paintSize').value);drawCtx.lineCap='round';drawCtx.lineJoin='round';drawCtx.beginPath();drawCtx.moveTo(last.x,last.y);drawCtx.lineTo(q.x,q.y);drawCtx.stroke();drawSegments+=Math.hypot(q.x-last.x,q.y-last.y);last=q;mark(q)};
 drawCanvas.onpointerup=drawCanvas.onpointercancel=()=>{down=false;pendingPaint=null};
 $('paintClear').onclick=()=>{checkpoint();drawCtx.fillStyle='#fff';drawCtx.fillRect(0,0,drawCanvas.width,drawCanvas.height);drawStrokes=0;drawSegments=0;drawColors=new Set();drawBounds=null;paintCursor.style.display='none';cursorLastPoint=null;$('makerInfo').textContent='白紙に戻しました'};
 const palette=$('colorPalette');
 const activateTool=(tool)=>{drawingTool=tool;$('toolPen').classList.toggle('active',tool==='pen');$('toolEraser').classList.toggle('active',tool==='eraser')};
 $('toolPen').onclick=()=>activateTool('pen');$('toolEraser').onclick=()=>activateTool('eraser');
 palette.querySelectorAll('.colorSwatch').forEach(btn=>btn.onclick=()=>{$('paintColor').value=btn.dataset.color;palette.querySelectorAll('.colorSwatch').forEach(x=>x.classList.remove('active'));btn.classList.add('active');syncSliders();activateTool('pen')});
 $('paintColor').oninput=()=>{palette.querySelectorAll('.colorSwatch').forEach(x=>x.classList.remove('active'));syncSliders();activateTool('pen')};
 $('skipCard').onclick=()=>{state.eventPending=false;state.eventDone=true;state.log.unshift('WEEK '+state.day+' トレカ制作を見送った');save();render();close();msg('今回は制作を見送った！')};
 $('judgeCard').onclick=()=>{if(drawStrokes<2){$('makerInfo').textContent='⚠️ もう少し描いてから完成してね（2ストローク以上）';return}open('🎴 カード名を決めよう','<div style="text-align:center"><p>お絵描き完成！ 最後にカード名をつけよう。</p><img src="'+drawCanvas.toDataURL('image/png')+'" style="display:block;width:100%;max-width:420px;aspect-ratio:1000/710;object-fit:contain;border:3px solid #b28b52;margin:12px auto;background:white"><label style="display:block;text-align:left;font-weight:bold">カード名<input id="finalCardTitle" maxlength="24" placeholder="例：伝説のたこ焼き" style="width:100%;padding:12px;font-size:18px;box-sizing:border-box"></label><button class="option gachaGo" id="bakeCard">🔥 カードを焼く！</button></div>');$('closePanel').style.display='none';$('bakeCard').onclick=()=>{pendingCustomCardTitle=($('finalCardTitle').value||'').trim()||'無題のトレカ';judgeDrawing()};};
}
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
 const score=Math.max(0,Math.min(cap,Math.round(raw)));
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
const CUSTOM_ATTRIBUTES=['炎','水','自然','無'];
// Shared by the legacy and current JPEG renderers. No change to the artwork slot or rarity crest.
const CREATOR_ATTRIBUTE_STYLES={
 '炎':{color:'#a62623',mark:['000100000','001100000','001110100','011111100','111111110','111011110','110001110','011111100','001111000']},
 '水':{color:'#175ba8',mark:['000010000','000111000','001111100','011111110','111111111','111011111','110111111','011111110','001111100']},
 '自然':{color:'#26733c',mark:['000001111','000111111','001111111','011111110','011101100','111011000','110110000','011000000','100000000']},
 '無':{color:'#555b6a',mark:['000010000','000111000','001111100','011111110','111111111','011111110','001111100','000111000','000010000']}
};
function drawCreatorAttributeStrip(x,meta){
 const name=CUSTOM_ATTRIBUTES.includes(meta.attribute)?meta.attribute:({'雷':'炎','風':'自然','土':'自然','地':'自然','光':'無','闇':'無'})[meta.attribute]||'無';
 const style=CREATOR_ATTRIBUTE_STYLES[name],gold='#eac27a';
 x.save();x.fillStyle='#21160e';x.fillRect(104,651,594,48);
 x.fillStyle=style.color;x.fillRect(104,651,181,48);
 x.strokeStyle=gold;x.lineWidth=2;x.strokeRect(104,651,594,48);
 for(const v of [285,491]){x.beginPath();x.moveTo(v,652);x.lineTo(v,698);x.stroke()}
 x.fillStyle='#fff1be';
 for(let row=0;row<style.mark.length;row++)for(let col=0;col<9;col++)if(style.mark[row][col]==='1')x.fillRect(115+col*4,657+row*4,4,4);
 x.textBaseline='middle';x.textAlign='center';x.font='bold 26px "Noto Sans JP", sans-serif';x.fillStyle='#fff';x.fillText(name+'属性',218,675,126);
 for(const [left,stat,value] of [[285,'ATK',meta.attack],[491,'DEF',meta.defense]]){
  x.textAlign='left';x.font='bold 23px "Noto Sans JP", sans-serif';x.fillStyle=gold;x.fillText(stat,left+12,675,57);
  x.textAlign='right';x.font='bold 33px "Noto Sans JP", sans-serif';x.fillStyle='#fff3d9';x.fillText(String(value),left+194,675,123);
 }
 x.restore();
}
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
function customCardStats(rarity,random=Math.random){
 const total={N:2000,R:4000,SR:6000,UR:8000,LR:10000}[rarity];
 if(!total)throw new Error('Unknown creator card rarity');
 // 2% each of the two exact extremes; otherwise uniformly distribute every integer in between.
 const kind=random(),attack=kind<.02?1:kind>=.98?total-1:2+Math.floor(random()*(total-3));
 return {attack,defense:total-attack};
}
function customCardRoll(title=''){
 let r=Math.random()*100,rarity='N';for(const v of CUSTOM_RARITIES){r-=v.weight;if(r<0){rarity=v.name;break}}
 // Rarity sets the total, not the individual stats. Preserve all existing rarity odds.
 const {attack,defense}=customCardStats(rarity);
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
 return {rarity,attribute:customPick(CUSTOM_ATTRIBUTES),attack,defense,skill,flavor,sideEffect:Math.random()<.55?customPick(customSide):fx[0],ownerQuote:Math.random()<.55?customPick(customOwner):fx[1],number:'OC-'+String(Math.floor(Math.random()*90000)+10000)};
}
function renderCustomCard(art,title,meta){return new Promise(resolve=>{
 const frame=new Image();frame.onload=()=>{
  const c=document.createElement('canvas');c.width=800;c.height=1096;const x=c.getContext('2d');
  x.drawImage(frame,0,0,800,1096);
  const sx=800/1391,sy=1096/1906;
  const rect=(a,b,w,h)=>[a*sx,b*sy,w*sx,h*sy];
  const box=(px,py,w,h,fill,stroke='#a77b30',lw=2)=>{x.fillStyle=fill;x.fillRect(px,py,w,h);if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.strokeRect(px+1,py+1,w-2,h-2)}};
  const font=(size,bold=false)=>{x.font=(bold?'bold ':'')+size+'px "Noto Sans JP",sans-serif'};
  const fit=(str,max,base=26,min=13)=>{let z=base;font(z,true);while(z>min&&x.measureText(str).width>max){z--;font(z,true)}return z};
  const wrap=(str,max,size,lines)=>{font(size);let result=[],line='';for(const ch of str){if(line&&x.measureText(line+ch).width>max){result.push(line);line=''}line+=ch}if(line)result.push(line);if(result.length>lines){result=result.slice(0,lines);let last=result[lines-1];while(last&&x.measureText(last+'…').width>max)last=last.slice(0,-1);result[lines-1]=last+'…'}return result};
  const textLines=(str,px,py,max,size,lines,lineHeight,color)=>{x.fillStyle=color;font(size);wrap(str,max,size,lines).forEach((t,i)=>x.fillText(t,px,py+i*lineHeight))};
  // The top of the supplied frame is left unboxed, like the reference trading card.
  box(154,86,453,105,'#0c0905',null);
  x.textAlign='center';x.textBaseline='middle';x.fillStyle='#e6b65b';
  const name=title||'無題のトレカ';fit(name,430,59,13);x.fillText(name,380,143,430);
  // Preserve every part of the drawing: the drawing canvas has the same ratio as this slot.
  const slot=rect(195,389,1000,710);x.fillStyle='#fff';x.fillRect(...slot);
  const img=new Image();img.onload=()=>{x.drawImage(img,...slot);finish()};img.onerror=finish;img.src=art;
  function finish(){
   x.textAlign='center';x.textBaseline='middle';x.lineWidth=4;x.strokeStyle='#f8f2d8';x.fillStyle=meta.rarity==='N'?'#c63831':meta.rarity==='R'?'#3186c8':meta.rarity==='SR'?'#a85fd4':meta.rarity==='UR'?'#d59d25':'#df3c76';
   font(meta.rarity.length>1?30:38,true);x.strokeText(meta.rarity,665,210,90);x.fillText(meta.rarity,665,210,90);
   // Information starts directly beneath the artwork and follows the supplied real-card design.
   drawCreatorAttributeStrip(x,meta);
   // Card story (left), signature move and side effect (right).
   box(105,704,342,248,'#f9f2df','#aa6e43',3);
   box(455,704,240,120,'#fff7e8','#ae673e',3);
   box(455,831,240,121,'#f7eef7','#89579d',3);
   x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle='#7b3b21';font(16,true);x.fillText('◆ カードストーリー',120,729);
   textLines(meta.flavor,121,761,311,20,7,27,'#3b2c27');
   x.fillStyle='#a83b25';font(17,true);x.fillText('✦ 必殺技',468,729);
   x.fillStyle='#912d23';fit(meta.skill,212,20,13);x.fillText(meta.skill,469,757,211);
   x.fillStyle='#a07442';font(13);x.fillText('SPECIAL MOVE',469,801);
   x.fillStyle='#7440a0';font(17,true);x.fillText('☠ 副作用',468,855);
   textLines(meta.sideEffect||'たまに自分がびっくりする。',468,879,212,16,3,20,'#3e3043');
   // Owner quote: distinct footer ribbon.
   box(105,959,590,58,'#24180f','#d7ae60',2);
   x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle='#e9c77d';font(13,true);x.fillText('店主の一言',120,978);
   textLines(meta.ownerQuote||'店主「ほどほどにしてください。」',120,1000,555,18,1,19,'#fff3db');
   x.textAlign='left';x.fillStyle='#e6bb76';fit(meta.number||'OC-00000',212,14,9);x.fillText(meta.number||'OC-00000',108,1038,212);
   x.textAlign='center';font(14,true);x.fillText('◆ TAKOYAKI ORIGINAL CARD ◆',402,1038);
   resolve(c.toDataURL('image/jpeg',.94));
  }
 };frame.onerror=()=>resolve(art);frame.src=CUSTOM_CARD_FRAME;
})}
function customCardShareText(title,score){return 'たこ焼きトレカの育成ゲームで、自分だけのトレカを作ってみた！🎨\n\n作品名：'+String(title).replace(/[\r\n]+/g,' ')+'\nたこぴの採点：'+score+' / 100点\n\nみんなは何点取れるかな？\nクリエイターズカードランキングにも挑戦してみよう！\nhttps://takoyaki-card.com/\n#たこ焼きトレカ #クリエイターズカード';}
function showCustomCardResult(payload){const {title,meta,image,reward,score,tier,gain,effect}=payload;open('🎴 クリエイターズカード完成！','<div class="customCardFinal"><img id="customFinalImg" src="'+image+'" alt="完成したトレカ"><div class="customCardFacts"><b>'+escapeCardText(title)+'</b><p>制作番号：'+escapeCardText(meta.number||'未設定')+'</p><p>レアリティ：'+meta.rarity+' ／ '+meta.attribute+'属性</p><p>攻撃 '+meta.attack+' ／ 防御 '+meta.defense+'</p><p>✨ '+escapeCardText(meta.skill)+'</p><div class="customScoreHero"><small>🐙 たこぴの採点</small><strong>'+score+'<em> / 100 点</em></strong><span>'+tier+'</span></div><div class="takopiReview"><b>🐙 たこぴの総評</b><p>'+escapeCardText(payload.review||'')+'</p></div><p><i class="octo413" aria-hidden="true"></i> 獲得OCTO（受取済み）：'+reward.toLocaleString()+' OCTO</p><p>📈 '+effect+' +'+gain+'</p></div><div class="cardQuickActions"><button type="button" id="quickSaveCard">📥 画像を保存</button><button type="button" id="quickShareCard">𝕏 投稿する</button></div><button class="option" id="saveCustomCard">📥 完成カードを画像保存</button><button class="option" id="shareCustomCard">𝕏 投稿する（文章をセット）</button><p style="font-size:12px;color:#7a5a34">※ Xへ画像を添付するには、先にカード画像を保存して投稿画面で選択してください。</p><div id="shareFallback" style="display:none;font-size:12px;background:#fff1d1;padding:9px;border-radius:9px">Xが開かない場合は、下のボタンで投稿文をコピーしてXアプリに貼り付けてください。<button type="button" id="copyCustomPost" style="margin-top:6px;padding:8px;border-radius:8px">📋 投稿文をコピー</button></div><button class="option" id="confirmShareCard">🎁 投稿したのでボーナスを受け取る（自己申告・1枚1回）</button><button class="option" id="customDone">🌟 育成に戻る ▶</button></div>');$('panel').classList.add('cardResultPanel');$('panel').scrollTop=0;document.body.classList.add('showingCardResult');$('closePanel').style.display='none';$('saveCustomCard').onclick=()=>{const a=document.createElement('a');a.href=image;a.download='takoyaki-card-'+Date.now()+'.jpg';document.body.appendChild(a);a.click();a.remove()};$('shareCustomCard').onclick=()=>{const post=customCardShareText(title,score);(()=>{const url='https://x.com/intent/post?text='+encodeURIComponent(post);const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';document.body.appendChild(a);a.click();a.remove();const fallback=$('shareFallback');if(fallback)fallback.style.display='block'})()};$('copyCustomPost').onclick=async()=>{const post=customCardShareText(title,score);try{await navigator.clipboard.writeText(post);alert('投稿文をコピーしました')}catch(e){prompt('この文章をコピーしてください',post)}};$('confirmShareCard').onclick=()=>{const card=Array.isArray(state.madeCards)?state.madeCards.find(c=>c.image===image):null;if(!card){alert('カード保存後にもう一度お試しください');return}if(card.shareBonusClaimed){alert('このカードのボーナスは受取済みです');return}card.shareBonusClaimed=true;const bonus=3;state.stats.tech=Math.min(999,state.stats.tech+bonus);save();$('confirmShareCard').disabled=true;$('confirmShareCard').textContent='✅ 技術 +3 受取済み';alert('技術 +3！ ※投稿確認は行わないサンプル仕様です')};$('quickSaveCard').onclick=()=>$('saveCustomCard').click();$('quickShareCard').onclick=()=>$('shareCustomCard').click();$('customDone').onclick=()=>{document.body.classList.remove('showingCardResult');close();render()}}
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
function showCustomCardRoulette(payload,finish){
 open('🎰 カード内容ルーレット','<div class="customRoulette"><p>🔥 焼き上げ中！<br>レアリティ・属性・能力を抽選しています…</p><div id="customRolling" aria-live="polite">🎴 ???</div></div>');
 $('panel').classList.add('cardResultPanel');
 $('closePanel').style.display='none';
 const meta=customCardRoll(payload.title||'');
 let n=0;
 const timer=setInterval(()=>{
  const temp=customCardRoll();
  const v=$('customRolling');
  if(v)v.textContent=temp.rarity+' / '+temp.attribute+' / '+temp.skill;
  if(++n>=18){
   clearInterval(timer);
   if($('customRolling'))$('customRolling').textContent='🎉 '+meta.rarity+' / '+meta.attribute+' / '+meta.skill;
   showCardBakeReveal(meta,()=>finish(meta));
  }
 },85);
}

let pendingCustomCardTitle="";
function judgeDrawing(){
 const button=$('bakeCard');
 if(!button||button.disabled)return;
 if(drawStrokes<2){$('makerInfo').textContent='⚠️ もう少し描いてから完成してね（2ストローク以上）';return}
 const topic=assignedCardTopic||CARD_TOPICS[0];
 const effect=CARD_EFFECTS[Math.abs((state.day*17+(state.characterId||'').length))%CARD_EFFECTS.length];
 const cardTitle=(pendingCustomCardTitle.trim()||'無題のトレカ').slice(0,24);
 let evaluation;
 try{evaluation=themeDrawingScore(topic)}catch(e){evaluation={score:Math.min(45,Math.round(drawStrokes*2)),colorMatch:0,coverage:0,structure:0}}
 const score=Number.isFinite(evaluation.score)?evaluation.score:0;
 const tier=score>=88?'大ヒット':score>=72?'ヒット':score>=48?'普通':score>=23?'イマイチ':'失敗';
 const reward=drawCardSalePrice(score);
 const review=takopiCardReview(score,tier,reward);
 const key={'スピード':'speed','パワー':'power','技術':'tech','持久力':'stamina','根性':'guts'}[effect]||'tech';
 const cardBase=tier==='大ヒット'?20:tier==='ヒット'?14:tier==='普通'?8:tier==='イマイチ'?4:0;const gain=cardBase?trainingGain(cardBase,key):0;
 let thumbSrc='';
 try{const thumb=document.createElement('canvas');thumb.width=140;thumb.height=100;thumb.getContext('2d').drawImage(drawCanvas,0,0,140,100);thumbSrc=thumb.toDataURL('image/jpeg',.65)}catch(e){}
 const rawArt=drawCanvas.toDataURL('image/png');
 const payload={title:cardTitle,reward,score,tier,gain,effect,review:takopiDetailedReview(score,tier,reward,evaluation,topic,cardTitle)};
 showTakopiScoreTyping(score,()=>{const meta=customCardRoll(payload.title||'');showCardBakeReveal(meta,async()=>{
  const createdAt=new Date().toISOString();
  if(window.TakominCollection?.reserveNumber)meta.number=await window.TakominCollection.reserveNumber(createdAt);
  const cardImage=await renderCustomCard(rawArt,cardTitle,meta);
  state.octo+=reward;state.stats[key]=Math.min(999,state.stats[key]+gain);
  state.eventDone=true;state.eventPending=false;
  if(!Array.isArray(state.madeCards))state.madeCards=[];
  state.madeCards.push({week:state.day,title:cardTitle,topic:topic.name,effect,tier,score,reward,salePrice:reward,review:payload.review,image:cardImage,cardMeta:meta,mode:'オリジナルトレカ',createdAt,creatorName:jetProfile()?.name||'タコ民'});
  const archivePending=window.TakominCollection?.capture(state.madeCards.slice());
  if(state.madeCards.length>12)state.madeCards.shift();
  state.log.unshift('WEEK '+state.day+' クリエイターズカード：'+meta.rarity+' / OCTO +'+reward);
  try{save()}catch(e){}
  if(archivePending)archivePending.then(failed=>{if(failed)console.warn('自作カードの端末保管に失敗：元の育成保存は維持')}).catch(()=>{});
  showCustomCardResult({...payload,meta,image:cardImage});jrAttachCardPublish({...payload,meta,image:cardImage});
 });});
}

const JET_ENDING_LINES={"052":["最初の防衛戦で傷あり判定か……。次はもっと丁寧に準備しよう。","ひとつ目の突破記録は大切に保管しておくよ。次はもっと先まで。","半年分の思い出だね。どれも傷ひとつ付けたくないな。","一年間の記録、全部まとめて永久保存だ。まだ続けたかったけどね。","あと一戦だったのに……。この十五ヶ月の記録は絶対に手放さない。","十八ヶ月、最後まで一緒だったね。この日々は未開封のカードより大切に保管しておこう。"],"053":["えっ、もう終了！？ 次はスタートダッシュからやり直す！","一度は突破できたんだ。次は二戦連続で突破するぞ！","半年も駆け抜けたのか！ 次はもっと先まで行こう！","一年間、全力だった！ ここで止まるつもりはないぞ！","あと一歩で最終決戦だったのに！ 次はそこまで一気に走る！","十八ヶ月、最後の最後まで全力だった！ ありがとう！ 次も即スタートだ！"],"054":["まだ遊び足りないにゃ……。次は最初の防衛戦を突破するにゃ！","一度勝てたのは嬉しかったにゃ。次はもっと遠くへ行くにゃ。","半年も一緒に過ごしたにゃ。今日は少しだけ長くお昼寝するにゃ。","一年分の思い出、段ボールに入りきらないにゃ。","もうすぐ最後の防衛戦だったにゃ……。悔しくて今日は眠れそうにないにゃ。","十八ヶ月も一緒にいたにゃ。最後は勝てなかったけど、毎日が宝物だにゃ。"],"055":["最初の道で行き止まりか。別の道を探してみよう。","ひとつ山を越えたね。次はもうひとつ向こうまで。","半年歩いてきた道、ちゃんと地図に残しておこう。","一年かけてここまで来た。見たことのない景色もたくさんあったね。","あとひとつ山を越えれば最終地点だった。次はその先へ！","十八ヶ月、歩いてきた道は全部つながっている。ゴールには届かなかったけど、ありがとう。"],"056":["最初の経由地に到達できませんでした。ルートを再検索します。","第一経由地は通過済み。次回は第二経由地の突破を目指します。","半年間の走行データを保存しました。次回の案内に活用します。","一年分の走行履歴を記録しました。ここまでのルートは無駄ではありません。","最終目的地まで残り一経由地でした。次回の最適ルートを検索します。","十八ヶ月の案内を終了します。目的地には届きませんでしたが、同行できたことに感謝します。"],"057":["最初の防衛戦で終わるとは……。次はこの失敗から新しい企画を考えよう。","一度突破できたし、寄り道にも意味はあったね。次はもう少し先まで。","半年間、いろいろ考えてきたなぁ。この続きをまた作りたいね。","一年も続いた企画だったね。ここで終わるにはちょっと惜しいな。","最終決戦まであと一戦か……。この続き、いつか完成させたいね。","十八ヶ月の旅は遠回りだったかもしれない。でも、この寄り道があったから見えた景色もあるんだ。"],"058":["最初の防衛戦は赤字か。経験への投資だったと思おう。","一度の突破は確かな成果だ。次の投資に活かそう。","半年間、積み上げた能力は立派な資産だ。","一年分の成長は、どんな相場でも消えない価値があるな。","最終決戦の切符を逃したのは痛い。だが十五ヶ月の投資は無駄じゃない。","十八ヶ月、一緒に積み上げたものは値段をつけられない。最後の結果だけで価値は決まらないぞ。"],"059":["最初の防衛戦で先頭に立てなかった。次は必ず前へ出よう！","一度は突破できたね。次はもっと先まで引っ張っていくよ！","半年間ついてきてくれてありがとう。まだ先頭を譲りたくないな。","一年間、一緒に走ってきたね。次はこの先の景色を見せたい。","最終決戦の列に並びたかったな……。次は先頭からそこを目指すよ。","十八ヶ月、ずっと一緒に走ってくれてありがとう。最後は先頭に立てなかったけど、この道のりは忘れない。"],"060":["せば、最初からつまずいたべ。次はうまくいくように頑張るべ！","一回は勝てたんだべ。次はもうひとつ先へ行くべ！","半年も一緒だったんだなぁ。今日はゆっくり休むべ。","一年間、よく頑張ったなぁ。せば、次はもっと先を目指すべ。","あと一戦で最後だったんだべ……。こりゃ悔しいなぁ。","十八ヶ月も一緒だったんだなぁ。せば、今日はありがとう。また一緒にやるべ！"],"061":["最初の一口で不合格か。次はもう少し丁寧に仕上げよう。","一度は合格の味だったね。次はその先の味を探そう。","半年間の成長には、なかなか深い味があったよ。","一年かけて仕上げてきた味だ。失敗ひとつでは消えないよ。","完成直前の味見で不合格か……。次こそ最後まで仕上げたい。","十八ヶ月の味には、甘さも苦さもあった。最後の一口だけで、この日々の味は決められないよ。"],"062":["最初の試合でスリーカウント！ 次は立ち上がってみせるぞ！","一勝できたんだ。次は連勝を目指そう！","半年間、リングに立ち続けた！ 次はもっと長く戦うぞ。","一年分の練習、全部リングに置いてきた！ また立ち上がろう。","決勝戦のリングまであと一試合だったのに！ 次は必ず上がるぞ！","十八ヶ月の長い試合、最後のゴングだ！ 勝てなかったけど、一緒に戦ってくれてありがとう！"],"063":["最初の防衛戦で浸水か……。次は防水性能を見直そう。","一度は無事に突破できたね。次はもう一段強くしておこう。","半年間、よく持ちこたえたね。ここでしっかり点検しよう。","一年間守ってきた成果は、少し水が入ったくらいでは流れないよ。","あと一戦だったのに浸水とは……。次は最終決戦まで耐え抜こう。","十八ヶ月も耐え抜いたんだ。最後は水が入ったけど、一緒に過ごした時間は流されないよ。"],"064":["最初のコーナーで滑ったか！ 次はブレーキのタイミングを変えるぜ。","一周は突破したんだ。次はもっと遠くまでアクセル全開だ！","半年も走ったのか。タイヤもそろそろ休ませないとな。","一年間の走行距離は伊達じゃないぜ。次はもっと先を攻める！","最終決戦のスタートラインまであと一戦だったのに！ 悔しいぜ。","十八ヶ月、最後のコーナーまで走り切ろうとした。この走行記録は誇りだぜ。ありがとう！"],"065":["初戦敗退の判決……。次回までに証拠を揃え直しましょう！","一度の勝訴は事実です。次回こそ連続勝訴を勝ち取ります。","半年間の努力を証拠として記録します。敗退だけでは評価できません。","一年分の努力に異議なし！ この経験は次の公判に持ち越しましょう。","最終審理まであと一戦だったとは……。次回は必ずたどり着きます！","十八ヶ月の審理は閉廷です。最後は敗退ですが、共に歩んだ日々には異議なし。ありがとうございました！"],"066":["最初の防衛戦は返すタイミングを間違えたな。次はうまく焼こう。","一度はきれいに返せたね。次は二戦続けて成功させよう。","半年かけて腕を磨いてきた。焦らず、次の焼き始めを待とう。","一年間の練習で身につけた技は、簡単には失われないよ。","最後の一皿まであと一戦だったのに……。次こそ仕上げたいね。","十八ヶ月かけて焼いてきたものは、最後の失敗では消えない。付き合ってくれてありがとう。"],"067":["最初の漁は空振りだったね。次の潮目を見極めよう。","一度はいい成果を引き上げた。次はもっと沖まで出よう。","半年間の海は穏やかな日ばかりじゃなかったね。いい経験になったよ。","一年間の航海、よく頑張ったね。まだ見たい海があるな。","最終決戦まであと一航海だったのに……。次の潮でまた出よう。","十八ヶ月の航海を終えよう。最後は波に負けたけど、一緒に見た海は忘れないよ。"],"068":["最初の防衛戦で守り切れなかった。次はもっと強くなろう。","一度は突破できたんだ。次はもっと先まで守り抜いてみせる。","半年間、一緒に積み重ねたものは守れたと思う。","一年間、ここまで一緒に来られた。そのことを大切にしたい。","あと一戦で最終決戦だった……。次こそ最後まで守り抜く覚悟だ。","十八ヶ月、最後まで一緒にいてくれてありがとう。結果は届かなかったけど、この日々はずっと守っていきたい。"],"069":["最初の防衛戦で盛り足りなかったな！ 次はもっと盛ってやる！","一度突破できたんだ。次は勝利も追い盛りだ！","半年分の成長、なかなかの盛り具合だぞ。次はもっと山盛りだ！","一年分の努力が積み上がったな。ここで終わるには惜しいぞ！","最終決戦まであと一盛りだったのに……。次こそ盛り切ってやる！","十八ヶ月、夢も思い出も山盛りになった。最後は勝てなかったけど、ここまで付き合ってくれてありがとう！"]};
const JET_ENDING_CHAPTERS=[["まだ始まったばかりの旅","最初の防衛戦で、育成の旅は幕を閉じます。","届かなかった最初の目標。","次の挑戦は、ここから始まる。"],["ひとつの勝利、その先へ","二度目の防衛戦で、育成の日々は終わりを迎えます。","一度は越えた、大きな壁。","その経験は次の力になる。"],["折り返し地点の夕暮れ","半年間の育成を終え、ここで旅を振り返ります。","長い旅の半分までたどり着いた。","まだ見ぬ景色は、次の物語へ。"],["一年分の足あと","一年間の育成の日々が、ここで幕を閉じます。","積み重ねた四十八週間。","最後の結果だけでは語れない物語がある。"],["あと一歩の夢","最終決戦を目前に、育成の旅は終わりを迎えます。","最終決戦まで、あと一戦だった。","この悔しさも、次の夢を支える力になる。"],["十八ヶ月の物語","最後の防衛戦を終え、七十二週間の育成が幕を閉じます。","最後の壁は越えられなかった。","それでも、ここまで歩いた日々は消えない。"]];
function jetEndingChapterIndex(week){return Math.max(0,Math.min(5,Math.floor((Number(week)||12)/12)-1));}
function jetEndingVoice(m){return JET_ENDING_LINES[String(m.characterId).slice(-3)]?.[jetEndingChapterIndex(m.week)]||'ここまで一緒に来てくれて、ありがとう。また挑戦しよう！';}
function jetEndingEscape(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function jetEndingNumber(v){return Math.max(0,Math.floor(Number(v)||0)).toLocaleString('ja-JP');}
function jetEndingSceneHTML(m){
 const e=jetEndingEscape,n=jetEndingNumber,chapter=JET_ENDING_CHAPTERS[jetEndingChapterIndex(m.week)];
 return '<div class="jeScene"><div class="jeBackdrop">'+(m.room?'<img src="'+e(m.room)+'" alt="">':'')+'</div><div class="jeShade"></div><div class="jeStars" aria-hidden="true">✦ <span>·</span> ✧ <span>·</span> ✦</div><div class="jeIntro"><small>TAKOYAKI JET RUSH / ENDING</small><p>WEEK '+n(m.week)+' / 72</p><h1>'+e(chapter[0])+'</h1><span>'+e(chapter[1])+'</span></div><div class="jeHero"><img src="'+e(m.portrait)+'" alt="'+e(m.name)+'"></div><div class="jeDialogue"><small>'+e(m.name)+'</small><p>'+e(jetEndingVoice(m))+'</p></div><div class="jeNarration">'+e(chapter[2])+'<br>'+e(chapter[3])+'</div><button type="button" class="jePrimary" id="jeShowRecord">育成の記録へ <span>▶</span></button></div>';
}
function jetEndingRecordHTML(m){
 const e=jetEndingEscape,n=jetEndingNumber;
 const r=m.last||{},attempts=Array.isArray(r.attempts)?r.attempts:[],races=Array.isArray(m.races)?m.races:[];
 const rows=m.stats.map(x=>'<div class="jeStat"><span>'+e(x.label)+'</span><div class="jeStatBar"><i style="width:'+Math.max(0,Math.min(100,x.value/999*100))+'%;background:'+e(x.color)+'"></i></div><strong>'+n(x.value)+'</strong><small>LV '+n(x.level)+'</small></div>').join('');
 const raceRows=races.map(x=>'<div class="jeRaceRow"><span>WEEK '+n(x.week)+'　'+e(x.name)+'</span><b>'+n(x.score)+' PTS</b><small class="'+(x.passed?'jePass':'')+'">'+(x.passed?'突破':'未達')+'</small></div>').join('');
 const attemptRows=Array.from({length:3},(_,i)=>{const a=attempts[i];return '<div class="jeAttempt"><span>第'+(i+1)+'チャレンジ</span><b>'+(a?.status==='interrupted'?'中断':a?n(a.score)+' PTS':'—')+'</b><small>'+(a?.status==='interrupted'?'消費済み':a?.clear?'目標未達':'未突破')+'</small></div>';}).join('');
 const allies=(m.allies||[]).map(a=>'<div class="jeAlly"><img src="'+e(a.url)+'" alt=""><span>'+e(a.name)+'</span></div>').join('');
 return '<div class="jeRecord"><div class="jeRecordHeader"><small>CAREER RESULT / 育成終了</small><h1>旅の記録</h1><p>ここまでの成長を、未来へ。</p></div><div class="jeProfile"><img src="'+e(m.portrait)+'" alt=""><div><small>育成タコ民</small><h2>'+e(m.name)+'</h2><span>総合ランク <b>'+e(m.rank)+'</b></span></div><div class="jeWeek"><b>'+n(m.week)+'</b><small>/ 72 WEEK</small></div></div><div class="jeProgress"><i style="width:'+Math.min(100,m.week/72*100)+'%"></i></div><section class="jeSection"><h3>最後の夜の防衛戦</h3><div class="jeLast"><div><small>BEST SCORE</small><strong>'+n(r.score)+' <em>PTS</em></strong></div><span>目標 '+n(m.target)+' PTS<br>3回とも突破条件未達</span></div>'+attemptRows+'</section><section class="jeSection"><h3>最終育成ステータス <small>必殺技 LV '+n(m.special)+'</small></h3>'+rows+'</section><section class="jeSection"><h3>育成の足あと</h3><div class="jeMetrics"><div><small>防衛成功</small><b>'+n(m.wins)+' / '+n(m.runs)+'</b></div><div><small>仲間</small><b>'+n((m.allies||[]).length)+' 体</b></div><div><small>獲得カード</small><b>'+n(m.cards)+' 種</b></div><div><small>覚醒</small><b>'+n(m.awake)+' 回</b></div></div>'+raceRows+(allies?'<div class="jeAllies">'+allies+'</div>':'')+'</section><section class="jeSection jeReward"><span>最後の防衛戦報酬</span><b>+'+n(r.reward)+' OCTO</b></section><div class="jeFarewell"><small>― THE END ―</small><h2>おつかれさまでした！</h2><p>ここまでの成長が、次の物語につながる。</p></div><div class="jeEndActions"><button type="button" class="jePrimary" id="jeRankFinish">🏆 ランキングに登録して終了</button><p id="jeRankStatus" class="jeRankStatus" role="status" aria-live="polite"></p><button type="button" class="jeHomeButton" id="jeHome">🏠 公式ホームページへ戻る</button><div class="jeEndLinks"><button type="button" class="jeEndLink" id="jeFinish">JET図鑑を見る</button><span aria-hidden="true">｜</span><button type="button" class="jeEndLink" id="jeReplay">エンディング再視聴</button></div></div></div>';
}
function mountJETEnding(m,onFinish){
 document.getElementById('jetEndingOverlay')?.remove();
 const layer=document.createElement('div');layer.id='jetEndingOverlay';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label','育成エンディング');document.body.appendChild(layer);
 const showScene=()=>{layer.innerHTML=jetEndingSceneHTML(m);layer.scrollTop=0;layer.querySelector('#jeShowRecord').onclick=showRecord;};
 let submitted=false,busy=false;
 const showRecord=()=>{
  layer.innerHTML=jetEndingRecordHTML(m);layer.scrollTop=0;
  const rank=layer.querySelector('#jeRankFinish'),home=layer.querySelector('#jeHome'),status=layer.querySelector('#jeRankStatus'),roster=layer.querySelector('#jeFinish'),replay=layer.querySelector('#jeReplay');
  const lock=value=>{busy=value;rank.disabled=value||submitted;home.disabled=value;roster.disabled=value;replay.disabled=value;};
  const complete=()=>{state.jetEndingPending=false;save();};
  if(submitted){rank.textContent='✅ ランキング送信完了';status.textContent='今月の自己最高記録がランキングの対象です。';rank.disabled=true;}
  replay.onclick=()=>{if(!busy)showScene();};
  roster.onclick=()=>{if(!busy){layer.remove();onFinish();}};
  const goHome=()=>{complete();localStorage.setItem(KEY,JSON.stringify(state));location.href='https://takoyaki-card.com/';};
  home.onclick=()=>{if(busy)return;try{goHome();}catch(e){status.textContent='保存できませんでした。端末の保存設定を確認してください。';}};
  async function publish(){
   if(busy||submitted)return;
   if(!jetProfile()?.publicRanking){status.textContent='公開設定が必要です。ユーザー名とランキング公開設定を確認してください。';showJETProfile(false,()=>{if(jetProfile()?.publicRanking)void publish();else status.textContent='公開設定は変更されていません。';});return;}
   const records=jrLocalMonth().best||{};
   if(!records.training){status.textContent='今月の育成終了記録がありません。過去の記録は再登録されません。';return;}
   lock(true);rank.textContent='ランキング送信中…';status.textContent='記録を送信しています。';
   try{collectJETRankRecords();if(!await syncJETRank()||!jetProfile()?.publicRanking)throw Error('sync failed');submitted=true;rank.textContent='✅ ランキング登録完了';status.textContent='登録が完了しました。公式サイトへ戻ります。';try{goHome();}catch(e){status.textContent='ランキングは送信済みですが、保存できませんでした。端末の保存設定を確認してホームページへ戻ってください。';}}
   catch(e){rank.textContent='🏆 ランキングに登録して終了';status.textContent='送信できませんでした。通信を確認して再試行してください。端末内の記録は残っています。';}
   finally{lock(false);}
  }
  rank.onclick=()=>void publish();
 };
 showScene();
}

function latestFailedJET(){
 if(!state.careerEnded||state.evicted)return null;
 const r=Array.isArray(state.raceResults)?state.raceResults[state.raceResults.length-1]:null;
 return r&&r.week===state.day&&r.mode==='JET RUSH スコアアタック'&&r.passed===false&&r.attemptCount===3?r:null;
}
function showJETFailureEnding(){
 const last=latestFailedJET();if(!last)return false;
 const model={week:state.day,name:state.characterName||'タコ民',characterId:state.characterId,portrait:portrait(),room:ROOMS.find(x=>x.id===state.roomId)?.url||'',rank:rankOf(totalScore()),special:specialLevel(state.stats),stats:ABILITY_KEYS.map(k=>({label:STAT_NAMES[k],value:state.stats[k],level:abilityLevel(state.stats[k]),color:MINI_ABILITY_META[k][2]})),last,target:JET_SCORE_TARGETS[RACE_WEEKS.indexOf(last.week)],wins:state.raceWins,runs:state.raceRuns,allies:[...new Set(state.jetAllies||[])].map(i=>CHARACTERS[i]).filter(Boolean).map(c=>({name:c.name,url:c.url})),cards:Object.values(state.cards||{}).filter(v=>Number(v)>0).length,awake:state.awakeCount,races:state.raceResults.filter(x=>x.mode==='JET RUSH スコアアタック').map(x=>({...x,passed:x.passed??x.place===1}))};
 mountJETEnding(model,()=>{state.jetEndingPending=false;save();close();rosterScreen(true);});
 return true;
}
function careerEnd(reason,bonus){
 state.careerEnded=true;state.careerReason=reason;state.done=true;state.eventPending=false;
 if(bonus){for(const k of Object.keys(state.stats))state.stats[k]=Math.min(999,state.stats[k]+bonus)}
 state.log.unshift('WEEK '+state.day+' 育成終了：'+reason+(bonus?' / 全能力 +'+bonus:''));save();render();jrRecordTraining();
}
function raceRadarSvg(vals,color){
 const names=['速度','パワー','技術','持久力','根性'],cx=90,cy=88,R=58;
 const point=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/5;return (cx+Math.cos(a)*R*v).toFixed(1)+','+(cy+Math.sin(a)*R*v).toFixed(1)};
 const poly=v=>Array.from({length:5},(_,i)=>point(i,v)).join(' ');
 const p=vals.map((v,i)=>point(i,Math.min(1,Math.max(.08,v/100)))).join(' ');
 return '<svg viewBox="0 0 180 182" width="170" height="172" aria-label="五角形能力グラフ"><polygon points="'+poly(1)+'" fill="#fff8e9" stroke="#a18a6a"/><polygon points="'+poly(.5)+'" fill="none" stroke="#d5c4a5"/>'+Array.from({length:5},(_,i)=>'<line x1="90" y1="88" x2="'+point(i,1).split(',')[0]+'" y2="'+point(i,1).split(',')[1]+'" stroke="#d8c6a7"/>').join('')+'<polygon points="'+p+'" fill="'+color+'" fill-opacity=".35" stroke="'+color+'" stroke-width="2.5"/>'+names.map((n,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return '<text x="'+(90+Math.cos(a)*76)+'" y="'+(92+Math.sin(a)*74)+'" font-size="11" text-anchor="middle" fill="#4a3427">'+n+'</text>'}).join('')+'</svg>';
}
const JET_SCORE_TARGETS=[65000,75000,85000,95000,105000,120000];
function jetBossIndex(idx,practice=false){const me=CHARACTERS.findIndex(ch=>ch.id===state.characterId);const candidates=CHARACTERS.map((_,i)=>i).filter(i=>i!==me&&(practice||scrDiscovered(CHARACTERS[i].id)));if(idx>=5)return -1;if(practice)return candidates[Math.floor(Math.random()*candidates.length)];if(!Array.isArray(state.jetBossOrder)||state.jetBossOrder.length!==5){const used=Array.isArray(state.jetAllies)?state.jetAllies:[];const pool=candidates.filter(i=>!used.includes(i));for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}state.jetBossOrder=[...used,...pool].slice(0,5);save();}return state.jetBossOrder[idx]??-1;}
const JET_ALLY_SUPPORT_INFO=[{"id":0,"name":"危険回避ナビゲーション","type":"防御","cd":15,"desc":"3秒間、接触・敵弾のダメージを無効化。","use":"生存向け","color":"#83d9ff","duration":3,"trigger":"自動","character":"ナビタコ民"},{"id":1,"name":"現金買収","type":"妨害・得点","cd":12,"desc":"前方の敵を最大3体買収して退場させ、1体につき400点を獲得。","use":"スコア向け","color":"#ffdf80","duration":1.3,"trigger":"自動","character":"札束タコ民"},{"id":2,"name":"寄り道のお土産","type":"アイテム","cd":15,"desc":"仲間が離脱し、1.2秒後に回復・武器強化・バリアのいずれかを届ける。","use":"アイテム向け","color":"#a8e4ac","duration":1.2,"trigger":"自動","character":"人生寄り道タコ民"},{"id":3,"name":"援護の3カウント","type":"範囲攻撃","cd":12,"desc":"3秒カウント後、周囲の敵・敵弾を衝撃波で一掃。ボスにダメージ。","use":"敵群向け","color":"#ffbe83","duration":3.7,"trigger":"自動","character":"3カウントタコ民"},{"id":4,"name":"営業差し止め命令","type":"妨害","cd":13,"desc":"4秒間、通常敵を停止させ、ボスの攻撃を中断する。","use":"生存・ボス向け","color":"#e8a9ff","duration":4,"trigger":"自動","character":"法廷タコ民"},{"id":5,"name":"暴走ドリフト","type":"突進攻撃","cd":8,"desc":"仲間が前方へ突進し、進路上の敵にダメージを与えて戻る。","use":"攻撃向け","color":"#ff9a77","duration":1.6,"trigger":"自動","character":"ドリフトタコ民"},{"id":6,"name":"なかったことにする","type":"救済","cd":20,"desc":"被ダメージを取り消す。再使用可能になるまで20秒。","use":"生存向け","color":"#c1b7ff","duration":1.1,"trigger":"被弾時","character":"返し職人タコ民"},{"id":7,"name":"足元びしょびしょ","type":"妨害","cd":12,"desc":"5秒間、敵と敵弾の移動速度を50%低下させる。","use":"生存向け","color":"#80e8ff","duration":5,"trigger":"自動","character":"防水タコ民"},{"id":8,"name":"厳重保護サービス","type":"防御","cd":16,"desc":"プレイヤーを透明ケースで包み、3秒間完全保護する。","use":"生存向け","color":"#b7f4ff","duration":3,"trigger":"自動","character":"未開封保護タコ民"},{"id":9,"name":"連射の押し売り","type":"強化","cd":12,"desc":"5秒間、プレイヤーの連射速度が2倍になる。","use":"攻撃向け","color":"#ffe37c","duration":5,"trigger":"自動","character":"即バリタコ民"},{"id":10,"name":"猫の気まぐれ","type":"ランダム","cd":12,"desc":"肉球追尾弾・HP回復・アイテム発見・何もしない、のいずれか。","use":"運試し","color":"#ffc4d6","duration":1.5,"trigger":"自動","character":"タコにゃん"},{"id":11,"name":"障害物完全踏破","type":"破壊","cd":10,"desc":"仲間が前方へ突進し、進路上の障害物を破壊する。","use":"障害物対策","color":"#ffc47a","duration":1.6,"trigger":"自動","character":"踏破タコ民"},{"id":12,"name":"先頭は譲らない","type":"強化","cd":13,"desc":"5秒間、移動の追従速度とショット弾速を30%アップ。","use":"操作・攻撃向け","color":"#b9f2aa","duration":5,"trigger":"自動","character":"さきがけタコ民"},{"id":13,"name":"せば、帰ってけれ","type":"妨害・反射","cd":12,"desc":"前方の通常敵を追い返し、敵弾を反射する。","use":"敵弾対策","color":"#ccb8ff","duration":2.5,"trigger":"自動","character":"せばだばタコ民"},{"id":14,"name":"味覚不合格","type":"弱体化","cd":12,"desc":"5秒間、敵やボスがプレイヤーの射撃から受けるダメージが1.5倍になる。","use":"ボス向け","color":"#ffac93","duration":5,"trigger":"自動","character":"舌判定タコ民"},{"id":15,"name":"知内港・底引き網","type":"回収","cd":12,"desc":"画面内の通常・金色たこ焼き、武器強化・回復・バリアを引き寄せて回収。","use":"スコア・回収向け","color":"#8af3dc","duration":2,"trigger":"自動","character":"潮見カキ民"},{"id":16,"name":"身代わりの覚悟","type":"防御","cd":18,"desc":"被弾直前に仲間が割り込み、ダメージを1回防ぐ。再使用まで18秒。","use":"生存向け","color":"#ffce96","duration":1.2,"trigger":"被弾時","character":"覚悟タコ民・護"},{"id":17,"name":"覚悟の追い焼き爆撃","type":"範囲攻撃","cd":12,"desc":"熱々のたこ焼き爆弾を0.22秒間隔で8発連続投下。着弾地点の敵・障害物・ボスにダメージ。得点倍率やアイテム追加はなし。","use":"敵群・ボス向け","color":"#ffbd78","duration":2.7,"trigger":"自動","character":"覚悟タコ民・盛"},{"id":18,"name":"イカ墨援護","type":"妨害","cd":15,"desc":"敵弾を消去し、周囲の敵とボスにダメージ。","use":"生存・攻撃向け","color":"#bf85e7","duration":1.8,"trigger":"自動","character":"かすみぴ"},{"id":19,"name":"おみくじのご利益","type":"回復","cd":18,"desc":"ライフ1回復、短時間無敵。","use":"生存向け","color":"#ffcb80","duration":1.8,"trigger":"自動","character":"みこぴ"},{"id":20,"name":"カード援護射撃","type":"攻撃","cd":12,"desc":"追尾する援護弾を5発発射。","use":"攻撃向け","color":"#fda3bd","duration":1.8,"trigger":"自動","character":"たこぴ"}];
function eligibleJETAllies(chars,allies,characterId){
 const available=Array.isArray(allies)?allies:[];
 return [...new Set(available)].filter(i=>Number.isInteger(i)&&i>=0&&i<chars.length&&chars[i].id!==characterId&&JET_ALLY_SUPPORT_INFO.some(m=>m.character===chars[i].name));
}
const JET_MAX_ATTEMPTS=3;
function jetChallengeKey(idx){return 'test18_jet_challenge_v1:'+state.sponsorCareerId+':'+RACE_WEEKS[idx];}
function readJETChallenge(idx){
 const raw=localStorage.getItem(jetChallengeKey(idx));
 if(raw===null)return {attempts:[],finalized:false};
 const r=JSON.parse(raw);
 if(!r||!Array.isArray(r.attempts)||r.attempts.length>JET_MAX_ATTEMPTS)throw Error('防衛戦記録が読み込めません');
 return r;
}
function writeJETChallenge(idx,r){localStorage.setItem(jetChallengeKey(idx),JSON.stringify(r));return r;}
function jetChallengeSummary(attempts,target){
 const complete=attempts.filter(a=>a.status==='done'||a.status==='interrupted');
 const best=complete.reduce((best,a)=>!best||a.score>best.score||(a.score===best.score&&a.clear&&!best.clear)?a:best,null);
 const success=complete.filter(a=>a.clear&&a.score>=target);
 return {best,passed:success.length>0,remaining:Math.max(0,JET_MAX_ATTEMPTS-attempts.length),complete};
}
function reserveJETAttempt(idx,ally){
 const r=readJETChallenge(idx);
 if(state.day!==RACE_WEEKS[idx]||state.eventDone||state.careerEnded||r.finalized||r.attempts.length>=JET_MAX_ATTEMPTS||r.attempts.some(a=>a.status==='running'))return null;
 const attempt={no:r.attempts.length+1,status:'running',ally};
 r.attempts.push(attempt);writeJETChallenge(idx,r);return attempt.no;
}
function jetAttemptResult(data){
 const number=v=>Number.isFinite(Number(v))?Math.max(0,Math.floor(Number(v))):0;
 return {status:'done',score:number(data.score),clear:data.clear===true,hp:number(data.hp),cashOcto:number(data.cashOcto)};
}
function storeJETAttempt(task,data){
 if(task.practice)return true;
 try{
  if(state.day!==RACE_WEEKS[task.idx])return false;
  const r=readJETChallenge(task.idx),a=r.attempts[task.attempt-1];
  if(!a||r.finalized)return false;
  if(a.status==='done')return true;
  if(a.status!=='running')return false;
  Object.assign(a,jetAttemptResult(data));writeJETChallenge(task.idx,r);return true;
 }catch(e){console.error('JET attempt save',e);return false;}
}
function recoverJETChallenge(idx){
 const r=readJETChallenge(idx);let changed=false;
 for(const a of r.attempts)if(a.status==='running'){Object.assign(a,{status:'interrupted',score:0,clear:false,hp:0,cashOcto:0});changed=true;}
 if(changed)writeJETChallenge(idx,r);return r;
}
function jetChallengeRows(r,target){
 const m=jetChallengeSummary(r.attempts,target);
 return '<div class="jetAttemptRows">'+Array.from({length:JET_MAX_ATTEMPTS},(_,i)=>{
  const a=r.attempts[i],passed=a?.clear&&a.score>=target,best=a&&m.best===a;
  return '<div class="jetAttemptRow '+(best?'jetAttemptBest':'')+'"><span>第'+(i+1)+'チャレンジ</span><b>'+(a?(a.status==='interrupted'?'中断・消費済み':a.status==='running'?'挑戦中':a.score.toLocaleString()+' PTS'):'未挑戦')+'</b><small class="'+(passed?'jetAttemptPass':'')+'">'+(a?.status==='done'?(passed?'成功':'未達'):'')+(best?' ★':'')+'</small></div>';
 }).join('')+'</div>';
}
function showJETChallengeResults(idx,name,required){
 const r=readJETChallenge(idx),target=JET_SCORE_TARGETS[idx],m=jetChallengeSummary(r.attempts,target);
 if(!m.best){racePreview(idx,name,required);return;}
 const status=m.passed?'🏆 防衛成功確定！':m.remaining?'まだ挑戦できます！':'全3回終了・防衛失敗';
 const retry=!r.finalized&&m.remaining>0;
 const finish=r.finalized||m.passed||m.remaining===0;
 state.eventPending=true;save();
 open('🚀 '+name+' チャレンジ結果','<div class="jetChallengeCard"><div class="jetChallengeStatus '+(m.passed?'jetChallengePassed':'')+'">'+status+'</div><div class="jetBestScore"><small>BEST SCORE</small><strong>'+m.best.score.toLocaleString()+' <em>PTS</em></strong></div>'+jetChallengeRows(r,target)+'<p>残り挑戦回数 <b>'+m.remaining+' / 3 回</b></p>'+(m.passed?' <p>突破は確定済み。再挑戦で失敗しても取り消されません。</p>':'')+(retry?'<div class="jetRankNotice"><b>🏆 ランキング上位を目指す方へ</b><p>残りの挑戦で最高得点を更新しよう！ 3回のうち最高スコアを防衛戦記録に残せます。</p></div>':'')+'</div>'+(retry?'<button type="button" class="option jetRetryBtn" id="jetChallengeRetry">🔥 '+(m.passed?'最高記録に再挑戦！':'もう一度チャレンジ！')+'</button>':'')+(finish?'<button type="button" class="option nextWeekBtn" id="jetChallengeFinish">'+(m.passed?(idx===5?'記録を確定して育成終了 ▶':'記録を確定して育成へ戻る ▶'):'防衛戦結果を確定する ▶')+'</button>':''));
 $('closePanel').style.display='none';
 if(retry)$('jetChallengeRetry').onclick=()=>racePreview(idx,name,required);
 if(finish)$('jetChallengeFinish').onclick=()=>finalizeJETChallenge(idx,name,required);
}
function racePreview(idx,name,required){
 const target=JET_SCORE_TARGETS[idx],allies=eligibleJETAllies(CHARACTERS,state.jetAllies,state.characterId);
 const boss=idx===0?'鉄鋏ガニ':idx===1?'爆裂フグ':idx===2?'イカさま大王':idx===3?'空中要塞タコヤキラー':idx===4?'炎の巨像タコゴーレム':'黄金のタコ神 OCTO GOD';
 const challenge=readJETChallenge(idx),summary=jetChallengeSummary(challenge.attempts,target);
 if(challenge.finalized||summary.remaining===0){showJETChallengeResults(idx,name,required);return;}
 let chosen=-1,detail=-1,launching=false;
 const info=i=>i<0?null:JET_ALLY_SUPPORT_INFO.find(m=>m.character===CHARACTERS[i]?.name);
 const esc=escapeCardText;
 const styles='<style id="jetAllyPickerStyle">'+
 '#jetAllyCards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:9px 0;text-align:center}'+
 '#jetAllyCards .jetAllyCard{box-sizing:border-box;min-width:0;position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:5px 4px 7px;background:#1c3147;color:#fff;border:2px solid #557187;border-radius:9px;font:inherit;cursor:pointer;touch-action:manipulation}'+
 '#jetAllyCards .jetAllyCard[aria-pressed=true]{border-color:#ffd783;box-shadow:0 0 0 2px #ffd78344;background:#344152}'+
 '#jetAllyCards .jetAllyCard img{display:block;width:100%;height:clamp(72px,22vw,126px);object-fit:contain;image-rendering:pixelated;background:#112438;border-radius:5px}'+
 '#jetAllyCards .jetAllyCard b{font-size:clamp(10px,2.9vw,13px);line-height:1.25;overflow-wrap:anywhere}'+
 '#jetAllyCards .jetAllyCard small{font-size:10px;color:var(--ally-tone,#b9d7e6);line-height:1.2}'+
 '#jetAllyCards .jetAllyCard .jetAllyRank{position:absolute;left:8px;top:8px;background:#101f30;color:#ffe2a0;padding:2px 4px;border-radius:4px;font-size:10px}'+
 '#jetAllyCards .jetAllyCard[aria-pressed=true]:after{content:"✓";position:absolute;right:5px;top:5px;background:#ffd783;color:#342519;font-weight:900;border-radius:50%;width:20px;height:20px;line-height:20px}'+
 '#jetAllyNone{min-height:100px;justify-content:center}#jetAllySummary{padding:8px;border:1px solid #bda37d;border-radius:8px;background:#fff1cf;color:#4a3423;font-size:12px;font-weight:800;overflow-wrap:anywhere}'+
 '#jetAllyDetail{box-sizing:border-box;width:min(92vw,420px);max-height:85vh;max-height:85dvh;padding:14px;border:1px solid #7793aa;border-radius:14px;background:#1b3147;color:#f8f1e5;overflow:auto;text-align:center;box-shadow:0 12px 45px #0009}'+
 '#jetAllyDetail::backdrop{background:#020711c9}#jetAllyDetail img{width:100%;height:clamp(90px,25vh,180px);object-fit:contain;image-rendering:pixelated}'+
 '#jetAllyDetail h3{margin:5px 0;font-size:18px;color:#ffdda0}#jetAllyDetail .jetAllyInfo{background:#102538;border-radius:9px;padding:11px;text-align:left;font-size:13px;line-height:1.6;color:#ecf3f7}'+
 '#jetAllyDetail .jetAllyInfo strong{display:block;font-size:16px;color:var(--ally-tone,#ffdda0)}#jetAllyDetail button{touch-action:manipulation;font:inherit;font-weight:800;width:100%;padding:10px;margin-top:8px;border-radius:8px;border:1px solid #637f94;cursor:pointer}'+
 '#jetAllyConfirm{background:#f1c77b;color:#302215}#jetAllyCancel{background:#273e53;color:#fff}'+
 '</style>';
 const tiles=allies.map(i=>{const ch=CHARACTERS[i],m=info(i);return '<button type="button" class="jetAllyCard" data-ally="'+i+'" aria-pressed="false" style="--ally-tone:'+m.color+'"><img src="'+esc(ch.url)+'" alt="'+esc(ch.name)+'"><span class="jetAllyRank">'+esc(ch.rarity)+'</span><b>'+esc(ch.name)+'</b><small>'+esc(m.type)+'</small></button>';}).join('');
 open('🚀 '+name,styles+'<div class="raceScene"><h2>第'+(idx+1)+'戦 / 6</h2><p>👹 対戦ボス：<b>'+boss+'</b></p><p>🎯 突破条件：<b>'+target.toLocaleString()+'点以上 ＋ ボス撃破</b></p><div class="jetChallengeIntro"><strong>チャレンジ '+(challenge.attempts.length+1)+' / 3</strong><p>最大3回。1回でも成功すれば突破確定！</p><p>3回とも未達の場合は育成終了。'+(idx<5?'防衛成功でタコ民が1体仲間になります。':'最終決戦を突破して育成完了を目指そう！')+'</p>'+(summary.passed?'<b class="jetAttemptPass">✓ 防衛成功確定済み</b>':'')+'<div class="jetRankNotice"><b>🏆 ランキング上位を目指す方へ</b><p>成功後も残りの挑戦で自己最高記録を狙えます。最高スコアを正式記録に採用します。</p></div>'+jetChallengeRows(challenge,target)+'</div><p>🤝 同行する味方（最大1体）</p><p style="font-size:12px">'+(allies.length?'画像をタップしてサポート技を確認・選択できます。':'まだ仲間がいません。防衛戦に勝ってタコ民を仲間にしよう！')+'</p><div id="jetAllyCards"><button type="button" id="jetAllyNone" class="jetAllyCard" data-ally="-1" aria-pressed="true"><span style="font-size:28px">—</span><b>仲間なし</b></button>'+tiles+'</div><div id="jetAllySummary">選択中：仲間なし</div></div><button class="option nextWeekBtn" id="jetStartRace">🚀 チャレンジ開始</button>'+(summary.passed?'<button type="button" class="option" id="jetPreviewFinish">再挑戦せず記録を確定する</button>':'')+'<dialog id="jetAllyDetail"><div id="jetAllyDetailBody"></div><button type="button" id="jetAllyConfirm">このタコ民を仲間にする</button><button type="button" id="jetAllyCancel">閉じる</button></dialog>');
 const dialog=$('jetAllyDetail'),cards=$('jetAllyCards'),start=$('jetStartRace');
 $('closePanel').style.display='none';if($('jetPreviewFinish'))$('jetPreviewFinish').onclick=()=>showJETChallengeResults(idx,name,required);
 const select=i=>{if(i!==-1&&!eligibleJETAllies(CHARACTERS,state.jetAllies,state.characterId).includes(i))return;chosen=i;for(const el of cards.querySelectorAll('[data-ally]'))el.setAttribute('aria-pressed',String(Number(el.dataset.ally)===chosen));$('jetAllySummary').textContent=chosen<0?'選択中：仲間なし':'選択中：'+CHARACTERS[chosen].name+' ／ '+info(chosen).name;};
 const dismiss=()=>{if(dialog.open)dialog.close();};
 for(const el of cards.querySelectorAll('[data-ally]'))el.onclick=()=>{if(launching)return;const i=Number(el.dataset.ally);if(i===-1){select(-1);return;}const ch=CHARACTERS[i],m=info(i);if(!m||!allies.includes(i))return;detail=i;dialog.style.setProperty('--ally-tone',m.color);$('jetAllyDetailBody').innerHTML='<img src="'+esc(ch.url)+'" alt="'+esc(ch.name)+'"><h3>'+esc(ch.name)+'</h3><p style="font-size:12px;color:'+m.color+'">'+esc(ch.rarity)+' ／ '+esc(m.type)+'</p><div class="jetAllyInfo"><strong>'+esc(m.name)+'</strong>'+esc(m.desc)+'<hr style="border:0;border-top:1px solid #385369"><div>'+esc(m.trigger==='被弾時'?'被弾時発動／再使用 '+m.cd+'秒':m.cd+'秒ごとに自動発動')+'</div><div>おすすめ：'+esc(m.use)+'</div></div>';if(!dialog.open)dialog.showModal();};
 $('jetAllyCancel').onclick=dismiss;dialog.onclick=e=>{if(e.target===dialog)dismiss();};$('jetAllyConfirm').onclick=()=>{if(allies.includes(detail))select(detail);dismiss();};
 start.onclick=()=>{if(launching||window.__jetPending||window.__gachaPractice)return;if(chosen!==-1&&!eligibleJETAllies(CHARACTERS,state.jetAllies,state.characterId).includes(chosen))select(-1);launching=true;start.disabled=true;dismiss();try{if(startJETRace(idx,name,required,chosen)===false){launching=false;start.disabled=false;}}catch(e){launching=false;start.disabled=false;console.error(e);alert('挑戦記録を保存できません。ブラウザの保存設定を確認してください。');}};
}
function raceEvent(){
 if(state.eventDone||state.careerEnded)return;
 const idx=RACE_WEEKS.indexOf(state.day);if(idx<0)return;
 state.eventPending=true;save();
 const name=RACE_NAMES[idx],required=RACE_REQUIRED[idx];
 try{const r=recoverJETChallenge(idx);if(r.attempts.length)showJETChallengeResults(idx,name,required);else racePreview(idx,name,required);}catch(e){console.error(e);open('防衛戦記録の読み込みエラー','<p>ブラウザの保存設定を確認し、再試行してください。</p><button class="option" id="jetReadRetry">再試行</button>');$('closePanel').style.display='none';$('jetReadRetry').onclick=raceEvent;}
}

const JET_SKILLS={
 '札束タコ民':{name:'札束乱舞',emoji:'💴',effect:'画面内の敵を一掃しOCTOに変換！',type:'cash'},
 '人生寄り道タコ民':{name:'寄り道ワープ',emoji:'🛣️',effect:'一瞬で前進するショートカット！',type:'warp'},
 'ナビタコ民':{name:'ナビ衝撃波',emoji:'🧭',effect:'最も近い前方ライバルを長時間妨害！',type:'nav'},
 '3カウントタコ民':{name:'トリプルカウント',emoji:'🎯',effect:'時間差で3回の連続ブースト！',type:'triple'},
 '法廷タコ民':{name:'判決ハンマー',emoji:'⚖️',effect:'先頭のライバルを強力に減速！',type:'judge'},
 '防水タコ民':{name:'ウォーターバリア',emoji:'🌊',effect:'一定時間無敵＋持続加速！',type:'barrier'}
};
function raceSkillFor(name){return JET_SKILLS[name]||{name:'たこ焼きアタック',emoji:'🐙',effect:'近くの相手を減速',type:'normal'}}
function startSFCRace(idx,name,required){
 const distance=idx===4?800:400,st=state.stats;
 const skill=raceSkillFor(state.characterName||'');
 const level=Math.max(0,Math.min(5,Number(state.specialSkillLevel)||0));
 const panel=$('panel');
 panel.innerHTML=`<div id="jetRaceRoot" style="font-family:system-ui,sans-serif;color:#25324b">
 <style>
 #jetRaceRoot button{touch-action:manipulation;cursor:pointer;border:3px solid #84603c;border-radius:12px;background:#ffe5a2;color:#3a2a20;font-weight:900;padding:12px 8px;min-height:56px}
 #jetRaceRoot .jetControls{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;max-width:300px;margin:10px auto}
 #jetRaceRoot .jetControls button{font-size:23px;background:linear-gradient(145deg,#f0f9ff,#b2d5ef);border:2px solid #4c80a5;box-shadow:0 4px 0 #456d89;border-radius:18px;color:#164669;min-height:62px}
 #jetRaceRoot .jetControls button:active{background:#ffca65;transform:scale(.95)}
 #jetRaceRoot #jetStartButton{background:#ff8c4d;color:#fff;font-size:22px;width:100%;border:4px solid #a64c2b}
 #jetRaceRoot .jetHud{display:flex;justify-content:space-between;gap:4px;font-weight:900;font-size:12px;background:#1d2a45;color:white;padding:9px;border-radius:9px}
 #jetRaceRoot #jetBurst{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;color:#ffeb4a;font-weight:1000;font-size:45px;text-shadow:4px 4px #a32d2d;opacity:0}
 #jetRaceRoot #jetTiming{position:absolute;inset:0;background:#000c;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#fff;padding:12px;z-index:5}
 #jetRaceRoot #jetTiming button{background:#ffd04e;font-size:20px}
 </style>
 <h2 style="margin:3px 0">🏁 ${name} / ${distance}m</h2>
 <p style="margin:5px 0;font-size:13px">十字キーで障害物を回避！ タコ民ごとに異なる必殺技を使い分けよう！</p>
 <div class="jetHud"><span id="jetDistance">0 / ${distance}m</span><span id="jetPlace">6位 / 6</span><span id="jetHits">衝突 0</span></div>
 <div style="position:relative;margin-top:7px"><canvas id="jetTrack" width="480" height="290" style="display:block;width:100%;height:auto;border:4px solid #d0a553;border-radius:12px;background:#21375a;image-rendering:auto"></canvas>
 <div id="jetBurst">ビシッ！</div>
 <div id="jetTiming"><b style="font-size:22px">🎯 ぴったりチャレンジ！</b><div style="height:24px;width:95%;background:#263653;position:relative;border-radius:10px"><span style="position:absolute;left:47%;width:6%;height:100%;background:#ffe15a"></span><span id="jetNeedle" style="position:absolute;left:0;width:4px;height:100%;background:#ff596a"></span></div><button id="jetTimingTap">🎯 ここでタップ！</button></div>
 </div>
 <div id="jetMessage" style="text-align:center;font-weight:900;background:#fff0c9;border-radius:10px;padding:8px;margin-top:8px">準備OK！ スタートを押そう！</div>
 <div class="jetControls"><span></span><button id="jetUp" aria-label="上へ">▲</button><span></span><button id="jetLeft" aria-label="左へ">◀</button><button id="jetDown" aria-label="下へ">▼</button><button id="jetRight" aria-label="右へ">▶</button></div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
 <button id="jetSkill" style="background:#d8c5fa">✨ ${skill.emoji} ${skill.name}<br><small>Lv.${level} / 射程 ${Math.round(38+level*24)}m</small></button>
 <button id="jetBoost" style="background:#b9e5f5">🚀 長押し加速</button></div>
 <p style="font-size:12px;margin:7px 0">必殺技：${skill.effect} ／ 試練で習得・強化。ぴったりチャレンジは防衛戦中に突然出現します。</p>
 <button id="jetStartButton">🚀 防衛戦に出撃！</button>
 <button id="jetCancel" style="width:100%;margin-top:7px">← 出撃前に戻る</button></div>`;
 $('overlay').classList.remove('hidden');
 const el=id=>document.getElementById(id),c=el('jetTrack'),g=c.getContext('2d');
 const raceRoster=[CHARACTERS.find(ch=>ch.id===state.characterId)||CHARACTERS[0],...CHARACTERS.filter(ch=>ch.id!==state.characterId)].slice(0,6);
 const raceImages=raceRoster.map(ch=>{const im=new Image();im.src=ch.url;im.onload=()=>{if(!running)draw()};return im});
 let running=false,done=false,progress=0,x=240,y=235,boost=false,hits=0,passed=0,clock=0,last=0,raf=0;
 let obstacles=[],rivals=Array.from({length:5},(_,i)=>({id:i,x:70+i*80,y:35+i*27,dist:35+i*29,stun:0}));
 let nextObstacle=0,skillCooldown=0,flash=0,flashText='',timingActive=false,timingAt=0,timingPos=0,timingTriggered=new Set(),invuln=0;
 let skillBoost=0,skillTriple=0,tripleWait=0,skillFx=null;
 const stable=Math.min(1,Math.max(0,(st.tech+st.stamina+st.guts)/1350));
 const speed=Math.min(27,Math.max(11,11+st.speed/80));
 const move=(dx,dy)=>{if(!running||timingActive)return;x=Math.max(28,Math.min(452,x+dx));y=Math.max(100,Math.min(257,y+dy))};
 for(const [id,dx,dy] of [['jetUp',0,-36],['jetDown',0,36],['jetLeft',-45,0],['jetRight',45,0]])el(id).onclick=()=>move(dx,dy);
 const keydown=e=>{const k={'ArrowUp':[0,-36],'ArrowDown':[0,36],'ArrowLeft':[-45,0],'ArrowRight':[45,0]}[e.key];if(k){e.preventDefault();move(...k)}};
 window.addEventListener('keydown',keydown);
 const holdBtn=el('jetBoost');
 holdBtn.addEventListener('pointerdown',e=>{e.preventDefault();boost=true;holdBtn.setPointerCapture?.(e.pointerId)});
 ['pointerup','pointercancel','lostpointercapture'].forEach(t=>holdBtn.addEventListener(t,()=>boost=false));
 const message=t=>el('jetMessage').textContent=t;
 const burst=t=>{flashText=t;flash=.85;el('jetBurst').textContent=t;el('jetBurst').style.opacity=1};
 const cleanup=()=>{running=false;cancelAnimationFrame(raf);window.removeEventListener('keydown',keydown)};
 el('jetCancel').onclick=()=>{cleanup();racePreview(idx,name,required)};
 el('jetSkill').onclick=()=>{
  if(!running||timingActive)return;
  if(level<1){message('🔒 必殺技は試練をクリアして習得！');return}
  if(skillCooldown>0){message('⏳ 必殺技チャージ中！ 残り'+Math.ceil(skillCooldown)+'秒');return}
  const range=38+level*24;
  const ahead=rivals.filter(r=>r.dist>progress&&r.dist-progress<range).sort((a,b)=>a.dist-b.dist);
  const leader=[...rivals].sort((a,b)=>b.dist-a.dist)[0];
  let description='',hit=false;
  switch(skill.type){
   case 'cash':{
    const targets=rivals.filter(r=>r.dist>=progress-25&&r.dist-progress<range+25);
    if(!targets.length){message('💴 札束の届く相手がいない！');return}
    targets.forEach(r=>{r.stun=Math.max(r.stun,1.7+level*.4);r.dist=Math.max(0,r.dist-3-level*2)});
    description=targets.length+'人に札束命中！';hit=true;break;
   }
   case 'warp':
    progress=Math.min(distance-1,progress+16+level*4);
    description='一瞬で'+(16+level*4)+'m前進！';hit=true;break;
   case 'nav':
    if(!ahead.length){message('🧭 前方の射程内に相手がいない！');return}
    ahead[0].stun=Math.max(ahead[0].stun,4+level*.65);
    description='最も近いライバルを長時間ロック！';hit=true;break;
   case 'triple':
    skillTriple=3;tripleWait=.15;
    description='3連続ブースト発動！';hit=true;break;
   case 'judge':
    if(!leader||leader.dist<=progress){message('⚖️ 先頭を走行中！ 判決は温存！');return}
    leader.stun=Math.max(leader.stun,4.5+level*.8);
    leader.dist=Math.max(0,leader.dist-8-level*3);
    description='トップに強力な判決！';hit=true;break;
   case 'barrier':
    invuln=Math.max(invuln,4+level*.7);
    skillBoost=4+level*.7;
    description='無敵バリア＋持続加速！';hit=true;break;
   default:
    if(!ahead.length){message('🎯 前方の射程内に相手がいない！');return}
    ahead[0].stun=2.5+level*.35;description='敵がクラッシュ！';hit=true;
  }
  if(hit){
   skillCooldown=Math.max(5,15-level*1.5);
   skillFx={type:skill.type,until:clock+1.35};
   message(skill.emoji+' '+skill.name+'！ '+description);
   burst(skill.emoji+' '+skill.name+'！');
   draw();
  }
 };
 function drawPortrait(im,cx,cy,size,label,player=false){
  g.save();
  g.fillStyle=player?'#ffdf57':'#e9f1ff';
  g.beginPath();g.arc(cx,cy,size/2+5,0,Math.PI*2);g.fill();
  g.strokeStyle=player?'#ff7d21':'#304b74';g.lineWidth=player?5:2;g.stroke();
  g.beginPath();g.arc(cx,cy,size/2,0,Math.PI*2);g.clip();
  if(im.complete&&im.naturalWidth){const ratio=Math.max(size/im.naturalWidth,size/im.naturalHeight);const w=im.naturalWidth*ratio,h=im.naturalHeight*ratio;g.drawImage(im,cx-w/2,cy-h/2,w,h)}
  else{g.fillStyle=player?'#ffbd57':'#9dbdd7';g.fillRect(cx-size/2,cy-size/2,size,size);g.fillStyle='#17263c';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText(label.slice(0,2),cx,cy+5)}
  g.restore();
  g.fillStyle=player?'#ffe26b':'#fff';g.strokeStyle='#16223c';g.lineWidth=3;g.font='bold 13px sans-serif';g.textAlign='center';g.strokeText(player?'YOU':label.slice(0,6),cx,cy-size/2-12);g.fillText(player?'YOU':label.slice(0,6),cx,cy-size/2-12);
 }
 function draw(){
  g.fillStyle='#142643';g.fillRect(0,0,480,290);
  g.fillStyle='#45556a';g.fillRect(15,30,450,260);
  g.fillStyle='#3a495d';for(let i=0;i<5;i++)g.fillRect(15+i*90,30,3,260);
  g.strokeStyle='#e7bd68';g.lineWidth=2;
  for(let i=0;i<4;i++){g.beginPath();g.moveTo(15,68+i*58);g.lineTo(465,68+i*58);g.stroke()}
  g.fillStyle='#e7e4cc';for(let i=0;i<12;i++){const xx=20+i*41,yy=(i*67+clock*100)%340-40;g.fillRect(xx,yy,5,19)}
  g.textAlign='left';for(const o of obstacles){g.font='30px sans-serif';g.fillText(o.icon,o.x-16,o.y+10)}
  for(const r of rivals){const ry=45+(r.dist-progress)*1.25;if(ry<35||ry>265)continue;g.globalAlpha=r.stun>0?.45:1;drawPortrait(raceImages[r.id+1],r.x,ry,39,raceRoster[r.id+1].name);if(r.stun>0){g.font='25px sans-serif';g.fillText('💥',r.x+17,ry-12)}g.globalAlpha=1}
  g.save();g.translate(x,y);g.rotate(Math.sin(clock*6)*(1-stable)*.10);
  g.fillStyle='#f49c33';g.beginPath();g.ellipse(0,22,34,13,0,0,Math.PI*2);g.fill();
  g.fillStyle='#ffdf5e';g.beginPath();g.ellipse(0,14,30,12,0,0,Math.PI*2);g.fill();
  g.fillStyle='#ff7133';g.beginPath();g.moveTo(-9,30);g.lineTo(1,30);g.lineTo(-5,49+Math.random()*9);g.fill();
  drawPortrait(raceImages[0],0,-3,58,raceRoster[0].name,true);
  if(skillFx&&clock<skillFx.until){
   g.save();g.globalAlpha=Math.min(1,(skillFx.until-clock)*1.3);
   const t=1.35-(skillFx.until-clock);
   if(skillFx.type==='cash'){for(let i=0;i<17;i++){g.fillStyle=i%2?'#a1e7aa':'#ffe38b';g.fillRect((i*73+t*135)%490,30+(i*43)%240,27,13);g.fillStyle='#245b32';g.font='bold 13px sans-serif';g.fillText('¥',(i*73+t*135)%490+8,41+(i*43)%240)}}
   else if(skillFx.type==='warp'){g.strokeStyle='#c1f7ff';g.lineWidth=5;for(let i=0;i<11;i++){g.beginPath();g.moveTo((i*65+t*180)%480,20+i*23);g.lineTo((i*65+t*180)%480+85,20+i*23);g.stroke()}}
   else if(skillFx.type==='nav'){g.strokeStyle='#82f9ff';g.lineWidth=5;for(let i=0;i<3;i++){g.beginPath();g.arc(x,y,25+t*75+i*23,0,Math.PI*2);g.stroke()}}
   else if(skillFx.type==='triple'){g.fillStyle='#ffdd66';g.font='bold 65px sans-serif';g.fillText('1  2  3',105,120)}
   else if(skillFx.type==='judge'){g.fillStyle='#ffecab';g.font='bold 76px sans-serif';g.fillText('⚖️',300,150)}
   else if(skillFx.type==='barrier'){g.strokeStyle='#71efff';g.lineWidth=7;g.beginPath();g.arc(x,y,72+Math.sin(clock*12)*7,0,Math.PI*2);g.stroke()}
   g.restore();
  }
  g.restore();
  g.fillStyle='white';g.font='bold 14px sans-serif';g.textAlign='left';g.fillText('JET TAKOYAKI RACING',15,18);
 }
 function timingStart(){
  timingActive=true;boost=false;timingAt=clock;el('jetTiming').style.display='flex';message('🎯 突然のタイミング勝負！')
 }
 el('jetTimingTap').onclick=()=>{
  if(!timingActive)return;
  const err=Math.abs(timingPos-.5);
  if(err<.075){progress+=22;burst('PERFECT!!');message('🎯 ぴったり！ 大加速！')}
  else if(err<.18){progress+=9;burst('GOOD!');message('✨ 成功！')}
  else{progress=Math.max(0,progress-4);message('💦 タイミング失敗！')}
  timingActive=false;el('jetTiming').style.display='none';
 };
 function frame(now){
  if(!running)return;
  const dt=Math.min(.06,(now-last)/1000||0);last=now;clock+=dt;
  if(timingActive){timingPos=(Math.sin((clock-timingAt)*5)+1)/2;el('jetNeedle').style.left=(timingPos*97)+'%';draw();raf=requestAnimationFrame(frame);return}
  skillCooldown=Math.max(0,skillCooldown-dt);invuln=Math.max(0,invuln-dt);
  flash=Math.max(0,flash-dt);if(!flash)el('jetBurst').style.opacity=0;
  skillBoost=Math.max(0,skillBoost-dt);
  if(skillTriple>0){tripleWait-=dt;if(tripleWait<=0){progress=Math.min(distance-1,progress+5+level*2);skillTriple--;tripleWait=.85;burst('🎯 '+(3-skillTriple)+'/3 BOOST!')}}
  const pace=speed*(boost?1.4:1)*(skillBoost>0?1.55:1)*(1+stable*.12);
  progress=Math.min(distance,progress+dt*pace);
  rivals.forEach((r,i)=>{r.stun=Math.max(0,r.stun-dt);r.dist=Math.min(distance,r.dist+(r.stun>0?2:13+i*.8)*dt)});
  nextObstacle-=dt;
  if(nextObstacle<=0){nextObstacle=Math.max(.55,1.45-stable*.55);obstacles.push({x:35+Math.random()*410,y:-12,icon:['🪨','🚧','🕳️'][Math.floor(Math.random()*3)]})}
  obstacles.forEach(o=>{o.y+=dt*(95+pace*2);if(invuln<=0&&Math.abs(o.x-x)<30&&Math.abs(o.y-y)<28){hits++;invuln=1.2;progress=Math.max(0,progress-9);message('💥 障害物に衝突！');burst('ドカン！');o.y=999}});
  passed+=obstacles.filter(o=>o.y>300&&o.y<500).length;
  obstacles=obstacles.filter(o=>o.y<300);
  if(progress>distance*.33&&!timingTriggered.has(1)){timingTriggered.add(1);timingStart()}
  if(progress>distance*.72&&!timingTriggered.has(2)){timingTriggered.add(2);timingStart()}
  const place=1+rivals.filter(r=>r.dist>progress).length;
  el('jetDistance').textContent=Math.floor(progress)+' / '+distance+'m';
  el('jetPlace').textContent=place+'位 / 6';
  el('jetHits').textContent='衝突 '+hits;
  el('jetSkill').style.opacity=level<1?'.55':'1';
  draw();
  if(progress>=distance){done=true;cleanup();message('🏁 ゴール！ '+place+'位！');setTimeout(()=>finishSFCRace(idx,name,required,place),650);return}
  raf=requestAnimationFrame(frame);
 }
 draw();
 el('jetStartButton').onclick=()=>{
  if(running||done)return;
  running=true;last=performance.now();
  el('jetStartButton').style.display='none';el('jetCancel').style.display='none';
  message('🏁 スタート！ 障害物を避けろ！');
  raf=requestAnimationFrame(frame);
 };
}
function finishSFCRace(idx,name,required,place){
 state.raceRuns++;if(place===1)state.raceWins++;
 const reward=[3500,2200,1300,600,300,150][place-1];state.octo+=reward;
 state.raceResults.push({month:monthOf(state.day),week:state.day,name,place,reward,mode:'SFC 6体レース'});
 state.eventDone=true;state.eventPending=false;
 
 let ending=false,bonus=0,reason='';
 if(idx===4){ending=true;bonus=[60,45,35,25,15,10][place-1];reason='世界大会 '+place+'着'}
 else if(idx===3&&place!==1){ending=true;bonus=place===2?30:place===3?18:0;reason='アジア大会 '+place+'着'}
 else if(place>required){ending=true;reason=name+' '+place+'着（突破条件未達）'}
 state.log.unshift('WEEK '+state.day+' '+name+'：'+place+'着 / OCTO +'+reward);
 if(ending)careerEnd(reason,bonus);else{save();render()}
 const extra=ending?'<p><b>🏁 育成終了</b></p>'+(bonus?'<p>✨ 全ステータス +'+bonus+' ボーナス</p>':''):'<p><b>🎉 試練突破！ 育成継続！</b></p>';
 open('🏆 '+name+' 結果','<div class="raceScene"><div class="raceTrophy">'+(place===1?'🏆':'🏁')+'</div><h2>'+place+'着！</h2><p><i class="octo413" aria-hidden="true"></i> OCTO +'+reward.toLocaleString()+'</p>'+(cashOcto?'<p>💴 必殺技で獲得：+'+cashOcto.toLocaleString()+' OCTO（上記に含む）</p>':'')+extra+'</div><button class="option nextWeekBtn" id="raceFinish">'+(ending?'選手登録へ':'育成を続ける ▶')+'</button>');
 $('closePanel').style.display='none';$('raceFinish').onclick=()=>{close();if(ending)rosterScreen(true)};
}

function finishPlayableRace(idx,name,required,place,hits,passed){
 state.raceRuns++;if(place===1)state.raceWins++;
 const reward=[3500,2200,1300,600,300][place-1];state.octo+=reward;
 state.raceResults.push({month:monthOf(state.day),week:state.day,name,place,reward,hits,passed});
 state.eventDone=true;state.eventPending=false;
 let ending=false,bonus=0,reason='';
 if(idx===4){ending=true;bonus=[60,45,35,25,15][place-1];reason='世界大会 '+place+'着'}
 else if(idx===3&&place!==1){ending=true;bonus=place===2?30:place===3?18:0;reason='アジア大会 '+place+'着'}
 else if(place>required){ending=true;reason=name+' '+place+'着（突破条件未達）'}
 state.log.unshift('WEEK '+state.day+' '+name+'：'+place+'着 / 衝突'+hits+'回 / OCTO +'+reward);
 if(ending)careerEnd(reason,bonus);else{save();render()}
 const extra=ending?'<p><b>🏁 育成終了</b></p>'+(bonus?'<p>✨ 全ステータス +'+bonus+' ボーナス</p>':''):'<p><b>🎉 試練突破！ 育成継続！</b></p>';
 open('🏆 '+name+' 結果','<div class="raceScene"><div class="raceTrophy">'+(place===1?'🏆':'🏁')+'</div><h2>'+place+'着！</h2><p>障害物 回避 '+passed+'回 ／ 衝突 '+hits+'回</p><p><i class="octo413" aria-hidden="true"></i> OCTO +'+reward.toLocaleString()+'</p>'+extra+'</div><button class="option nextWeekBtn" id="raceFinish">'+(ending?'選手登録へ':'育成を続ける ▶')+'</button>');
 $('closePanel').style.display='none';$('raceFinish').onclick=()=>{close();if(ending)rosterScreen(true)};
}


function jetBookAssets(){
 if(jetBookAssets.cache)return jetBookAssets.cache;
 const doc=JET_RACE_DOCUMENT;
 const roster=JSON.parse(doc.match(/const roster=(\[[^\n]*?\]);/)[1]);
 const rides=JSON.parse(doc.match(/const RIVAL_IMAGES=(\[[^\n]*?\]);/)[1]);
 const kasumi=JSON.parse(doc.match(/const KASUMI_JET_ART=(\{[^\n]*?\});/)[1]).rider;
 const miko=JSON.parse(doc.match(/mikoRide\.src=("[^"\n]+");/)[1]);
 const tako=JSON.parse(doc.match(/takopiRide\.src=("[^"\n]+");/)[1]);
 rides.push(kasumi,miko,tako);
 const map=Object.fromEntries(roster.map((v,i)=>[v.name,{...v,ride:rides[i]}]));
 return jetBookAssets.cache=map;
}
function jetBookKey(){return 'test18_jet_encyclopedia_v1';}
function jetBookRead(){
 const db=jetReadJSON(jetBookKey(),{});
 return db&&typeof db==='object'&&!Array.isArray(db)?db:{};
}
function jetBookMerge(db,id,record){
 const ch=CHARACTERS.find(c=>c.id===record?.characterId);
 if(!ch||!id)return;
 id=String(id);if(['__proto__','constructor','prototype'].includes(id))return;
 const old=db[id]?.characterId===ch.id?db[id]:{};
 const stats=Object.fromEntries(ABILITY_KEYS.map(k=>[k,Math.max(jetRankValue(old.stats?.[k],999),jetRankValue(record.stats?.[k],999))]));
 const total=ABILITY_KEYS.reduce((sum,k)=>sum+jetRankValue(record.stats?.[k],999),0);
 const races={...old.races};
 for(let i=1;i<=6;i++){
  const k='jet'+i,v=record.races?.[k];if(!v)continue;
  races[k]={score:Math.max(jetRankValue(races[k]?.score,10000000),jetRankValue(v.score,10000000)),passed:!!(races[k]?.passed||v.passed)};
 }
 db[id]={characterId:ch.id,week:Math.max(jetRankValue(old.week,72),jetRankValue(record.week,72)),stats,bestTotal:Math.max(jetRankValue(old.bestTotal,4995),total),ended:!!(old.ended||record.ended),races};
}
function jetBookFromCareer(c){
 const record=jetRankRecord(c);record.ended=!!(record.ended||c.evicted);
 // A lower-scoring successful run still earns the championship crown.
 for(const v of (Array.isArray(c.raceResults)?c.raceResults:[])){
  if(v.mode!=='JET RUSH スコアアタック')continue;
  const i=RACE_WEEKS.indexOf(Number(v.week));if(i<0)continue;
  const key='jet'+(i+1),old=record.races[key];
  if(old)old.passed=!!(old.passed||(v.passed??v.place===1));
 }
 return record;
}
function jetBookWrite(db){
 try{const serialized=JSON.stringify(db);if(localStorage.getItem(jetBookKey())!==serialized)localStorage.setItem(jetBookKey(),serialized);jetBookWrite.failed=false;return true;}
 catch(e){jetBookWrite.failed=true;console.warn('JET図鑑の保存に失敗',e);return false;}
}
function jetBookTrack(){
 if(!state.characterId||!state.sponsorCareerId||!(state.setup==='ready'||state.careerEnded||state.evicted)||window.__jetPending?.practice||window.__gachaPractice)return;
 const db=jetBookRead();jetBookMerge(db,state.sponsorCareerId,jetBookFromCareer(state));jetBookWrite(db);
}
function jetBookSync(){
 const db=jetBookRead(),rank=jetReadJSON(JET_PERSONAL_RANK_KEY,{});
 for(const [id,record] of Object.entries(rank||{}))jetBookMerge(db,id,record);
 const old=rosterRead();for(const r of (Array.isArray(old)?old:[]))jetBookMerge(db,r.careerId||r.id,jetBookFromCareer({...r,ended:true}));
 if(state.characterId&&state.sponsorCareerId&&(state.setup==='ready'||state.careerEnded||state.evicted)&&!window.__jetPending?.practice&&!window.__gachaPractice)jetBookMerge(db,state.sponsorCareerId,jetBookFromCareer(state));
 jetBookWrite(db);return db;
}
function jetBookSummary(db,id){
 const entries=Object.values(db).filter(r=>r&&r.characterId===id),stats=Object.fromEntries(ABILITY_KEYS.map(k=>[k,Math.max(0,...entries.map(r=>jetRankValue(r.stats?.[k],999)))])),races={};
 for(let i=1;i<=6;i++){const k='jet'+i,values=entries.map(r=>r.races?.[k]).filter(Boolean);if(values.length)races[k]={score:Math.max(...values.map(v=>jetRankValue(v.score,10000000))),passed:values.some(v=>v.passed)};}
 return {known:entries.length>0,count:entries.length,wins:entries.filter(r=>r.races?.jet6?.passed).length,bestWeek:Math.max(0,...entries.map(r=>jetRankValue(r.week,72))),bestTotal:Math.max(0,...entries.map(r=>jetRankValue(r.bestTotal,4995))),stats,races,bestScore:Math.max(0,...Object.values(races).map(v=>v.score))};
}
function jetBookTitle(db){
 const all=CHARACTERS.map(ch=>({ch,summary:jetBookSummary(db,ch.id)})),n=all.filter(x=>x.summary.known).length,normal=all.filter(x=>!isSCR(x.ch.id)&&x.summary.known).length,secret=all.filter(x=>isSCR(x.ch.id)&&x.summary.known).length,crown=all.filter(x=>x.summary.wins>0).length;
 const title=crown===21?'真・焼かれた伝説':n===21?'焼かれた伝説':normal===18?'たこ焼きJETマスター':secret===3?'秘密を知る者':n>=10?'熟練タコ民トレーナー':n>=5?'新米タコ民トレーナー':'称号未獲得';
 return {all,n,normal,secret,crown,title};
}

function jetSpriteFit(sw,sh,maxW,maxH,cx=0,cy=0,align='center'){
 if(!(sw>0&&sh>0&&maxW>0&&maxH>0))return null;
 const k=Math.min(maxW/sw,maxH/sh),w=sw*k,h=sh*k;
 return {x:cx-w/2,y:cy-(align==='bottom'?h:h/2),w,h};
}
const jetSpriteBoundsCache=new WeakMap();
function jetSpriteBounds(im){
 const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;
 if(!(w>0&&h>0))return null;
 const old=jetSpriteBoundsCache.get(im);if(old&&old.w0===w&&old.h0===h)return old;
 let b={sx:0,sy:0,sw:w,sh:h,w0:w,h0:h};
 // Read only once per asset. Cross-origin images without CORS fall back to their original dimensions.
 try{
  const probe=document.createElement('canvas'),scale=Math.min(1,256/Math.max(w,h));probe.width=Math.max(1,Math.round(w*scale));probe.height=Math.max(1,Math.round(h*scale));
  const ctx=probe.getContext('2d',{willReadFrequently:true});ctx.imageSmoothingEnabled=false;ctx.drawImage(im,0,0,probe.width,probe.height);
  const data=ctx.getImageData(0,0,probe.width,probe.height).data;let x0=probe.width,y0=probe.height,x1=-1,y1=-1;
  for(let y=0;y<probe.height;y++)for(let x=0;x<probe.width;x++)if(data[(y*probe.width+x)*4+3]>8){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
  if(x1>=x0&&y1>=y0){
   const left=Math.max(0,Math.floor((x0-1)*w/probe.width)),top=Math.max(0,Math.floor((y0-1)*h/probe.height)),right=Math.min(w,Math.ceil((x1+2)*w/probe.width)),bottom=Math.min(h,Math.ceil((y1+2)*h/probe.height));
   b={sx:left,sy:top,sw:right-left,sh:bottom-top,w0:w,h0:h};
  }
 }catch(_){}
 jetSpriteBoundsCache.set(im,b);return b;
}


/* v3.29: size by visible face, not by overall rider bounding rectangle.
   Ratios are face height / source image height; external artwork has conservative defaults. */
const JET_FACE_RATIO=[.20,.25,.28,.28,.28,.25,.25,.24,.25,.25,.32,.25,.25,.25,.25,.25,.25,.25,.18,.17,.24];
const jetFaceCache=new WeakMap();
function jetFacePixels(im,id){
 const old=jetFaceCache.get(im);if(old&&old.id===id)return old.pixels;
 const b=jetSpriteBounds(im);if(!b)return 0;
 let pixels=b.h0*(JET_FACE_RATIO[id]||.25);
 // Embedded artwork has individually calibrated values. For other artwork, measure
 // the largest connected face-coloured region in the upper part where readable.
 if([5,6,8,9,10,11,12,13,14,15,16,17].includes(id)){
  try{
   const p=document.createElement('canvas'),k=Math.min(1,180/Math.max(b.sw,b.sh));
   p.width=Math.max(1,Math.round(b.sw*k));p.height=Math.max(1,Math.round(b.sh*k));
   const g=p.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;g.drawImage(im,b.sx,b.sy,b.sw,b.sh,0,0,p.width,p.height);
   const w=p.width,h=p.height,limit=Math.floor(h*.51),d=g.getImageData(0,0,w,h).data,mask=new Uint8Array(w*limit);
   for(let y=0;y<limit;y++)for(let x=Math.floor(w*.12);x<Math.ceil(w*.91);x++){
    const n=y*w+x,j=n*4,R=d[j],G=d[j+1],B=d[j+2];
    if(d[j+3]>150&&R>155&&G>83&&G<R*1.03&&R-B>24&&G-B>8&&B>35&&R-G<115)mask[n]=1;
   }
   let best=null;
   for(let i=0;i<mask.length;i++)if(mask[i]){
    let q=[i],n=0,x0=w,x1=0,y0=h,y1=0;mask[i]=0;
    for(let j=0;j<q.length;j++){
     const z=q[j],x=z%w,y=Math.floor(z/w);n++;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
     for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]]){const X=x+dx,Y=y+dy;if(X<0||X>=w||Y<0||Y>=limit)continue;const t=Y*w+X;if(mask[t]){mask[t]=0;q.push(t);}}
    }
    const hh=y1-y0+1,ww=x1-x0+1;
    if(hh>=h*.10&&hh<=h*.38&&ww>=hh*.38&&ww<=hh*1.8&&y0<h*.36&&n>=hh*ww*.27){
     const score=n*(1-y0/h);if(!best||score>best.score)best={hh,score};
    }
   }
   if(best)pixels=best.hh*b.sh/h;
  }catch(_){}
 }
 pixels=Math.max(b.sh*.12,Math.min(b.sh*.44,pixels));
 jetFaceCache.set(im,{id,pixels});return pixels;
}
function jetFaceFit(b,face,target,maxW,maxH,cx=0,bottom=0){
 if(!b||!(face>0))return null;
 const k=Math.min(target/face,maxW/b.sw,maxH/b.sh),w=b.sw*k,h=b.sh*k;
 return {x:cx-w/2,y:bottom-h,w,h};
}
// CORS is optional. Never replace or block the original playable image if denied.
const jetCorsCache=new Map();
function jetReadableImage(im,done){
 const src=im.currentSrc||im.src;
 if(!/^https?:/i.test(src)||new URL(src,document.baseURI).origin===location.origin)return;
 let p=jetCorsCache.get(src);
 if(!p){p=new Promise(resolve=>{const a=new Image();a.crossOrigin='anonymous';a.onload=()=>resolve(a);a.onerror=()=>resolve(null);a.src=src;});jetCorsCache.set(src,p);}
 p.then(a=>{if(a&&a.naturalWidth===im.naturalWidth&&a.naturalHeight===im.naturalHeight)done(a);});
}

function jetBookNormalizeImages(){
 const cropCache=jetBookNormalizeImages.cache||(jetBookNormalizeImages.cache=new Map());
 document.querySelectorAll('.jbArt img').forEach(im=>{
  if(im.dataset.jbNormalized)return;im.dataset.jbNormalized='1';
  const art=im.closest('.jbArt'),isRide=im.closest('.jbJet')!==null,unknown=art.classList.contains('jbUnknown');
  const id=Number(art.dataset.rideId);
  const fit=(source,url)=>{
   if(!source.naturalWidth||!source.naturalHeight||!im.isConnected)return;
   const b=jetSpriteBounds(source);if(!b)return;
   if(isRide){
    const f=jetFaceFit(b,jetFacePixels(source,id),.135,.86,.66,0,0);
    if(f){im.parentElement.style.setProperty('--jet-w',(f.w*100)+'%');im.parentElement.style.setProperty('--jet-h',(f.h/1.17*100)+'%');}
   }
   const key=url+'|'+(unknown?'silhouette':'crop');
   let result=cropCache.get(key);
   if(result===undefined){
    try{
     const out=document.createElement('canvas'),k=Math.min(1,512/Math.max(b.sw,b.sh));
     out.width=Math.max(1,Math.round(b.sw*k));out.height=Math.max(1,Math.round(b.sh*k));
     const g=out.getContext('2d',{willReadFrequently:unknown});g.imageSmoothingEnabled=false;g.drawImage(source,b.sx,b.sy,b.sw,b.sh,0,0,out.width,out.height);
     if(unknown){const p=g.getImageData(0,0,out.width,out.height),v=p.data;for(let j=0;j<v.length;j+=4){v[j]=28;v[j+1]=23;v[j+2]=19;v[j+3]=v[j+3]>=100?255:0;}g.putImageData(p,0,0);}
     result=out.toDataURL('image/png');cropCache.set(key,result);
    }catch(_){result=null;}
   }
   if(result&&im.src!==result)im.src=result;
  };
  const ready=()=>{
   if(!im.naturalWidth)return;const url=im.currentSrc||im.src;
   jetReadableImage(im,a=>fit(a,url));fit(im,url);
  };
  if(im.complete&&im.naturalWidth)ready();else im.addEventListener('load',ready,{once:true});
 });
}
function jetBookArt(ch,known){
 const esc=escapeCardText,assets=jetBookAssets(),ride=assets[ch.name]?.ride||ch.url;
 const id=Object.keys(assets).indexOf(ch.name);
 return '<div class="jbArt'+(known?' jbKnown':' jbUnknown')+(isSCR(ch.id)?' jbSecretArt':'')+'" data-ride-id="'+id+'"><img class="jbPerson" src="'+esc(ch.url)+'" alt="" decoding="async" loading="lazy">'+(known?'<span class="jbJet"><img src="'+esc(ride)+'" alt="" decoding="async" loading="lazy"></span>':'')+'</div>';
}
function jetBookTile(ch,summary){
 const known=summary.known,rank=characterRarity(ch.id),name=known?ch.name:'未育成';
 return '<button type="button" class="jbTile'+(known?' jbUnlocked':' jbLocked')+'" data-jb-id="'+escapeCardText(ch.id)+'" data-rarity="'+rank+'" aria-label="'+escapeCardText(known?name+'の記録':rank+'の未育成タコ民')+'">'+jetBookArt(ch,known)+(summary.wins?'<span class="jbCrown" aria-label="最終決戦制覇">👑</span>':'')+'<span class="jbTileCaption"><small>'+ (rank==='SCR'?'SECRET':rank)+'</small><b>'+escapeCardText(name)+'</b></span></button>';
}
function jetBookDetail(id){
 const ch=CHARACTERS.find(c=>c.id===id);if(!ch)return;
 const db=jetBookSync(),m=jetBookSummary(db,id),esc=escapeCardText;
 if(!m.known){open('未育成のタコ民','<div class="jbDetail"><div class="jbDetailArt">'+jetBookArt(ch,false)+'</div><h3>未育成</h3><span class="jbDetailRank">'+(characterRarity(ch.id)==='SCR'?'SECRET':characterRarity(ch.id))+'</span><p>このタコ民で育成を始めると、姿と名前が解放されます。</p></div><button class="option" id="jbBack">← JET図鑑に戻る</button>');jetBookNormalizeImages();$('jbBack').onclick=()=>rosterScreen();return;}
 const skill=jetBookAssets()[ch.name];
 const stats=ABILITY_KEYS.map(k=>'<div class="jbStat"><span>'+esc(STAT_NAMES[k])+'</span><span class="jbStatTrack"><i style="width:'+m.stats[k]/999*100+'%"></i></span><b>'+m.stats[k]+'</b></div>').join('');
 const races=Array.from({length:6},(_,i)=>{const v=m.races['jet'+(i+1)];return '<div class="jbRace"><span>'+(i===5?'最終決戦':'第'+(i+1)+'防衛戦')+'</span><b>'+ (v?v.score.toLocaleString()+' PTS':'―')+'</b><small class="'+(v?.passed?'jbWin':'')+'">'+(v?v.passed?'突破':'未突破':'未挑戦')+'</small></div>';}).join('');
 open('たこ焼きJET図鑑・詳細','<div class="jbDetail"><div class="jbDetailArt">'+jetBookArt(ch,true)+'</div><h3>'+esc(ch.name)+(m.wins?' 👑':'')+'</h3><span class="jbDetailRank">'+characterRarity(ch.id)+'</span><div class="jbSkill"><small>必殺技</small><b>'+esc(skill?.skill||'―')+'</b><p>'+esc(skill?.desc||'')+'</p></div><div class="jbMetrics"><div><small>育成回数</small><b>'+m.count+'回</b></div><div><small>最終決戦制覇</small><b>'+m.wins+'回</b></div><div><small>最高スコア</small><b>'+m.bestScore.toLocaleString()+'</b></div><div><small>最高育成評価</small><b>'+rankOf(Math.round(m.bestTotal/5))+'</b></div></div><h4>過去最高ステータス</h4>'+stats+'<div class="jbStat"><span>必殺技 LV</span><span class="jbStatTrack"><i style="width:'+Math.min(100,specialLevel({speed:m.bestTotal,power:0,tech:0,stamina:0,guts:0})/10*100)+'%"></i></span><b>'+specialLevel({speed:m.bestTotal,power:0,tech:0,stamina:0,guts:0})+'</b></div><p class="jbNote">各能力の最高値・最高評価は別々の育成記録に基づきます。</p><h4>防衛戦別ベストスコア</h4>'+races+'</div><button class="option" id="jbBack">← JET図鑑に戻る</button>');jetBookNormalizeImages();$('jbBack').onclick=()=>rosterScreen();
}
function rosterScreen(offer=false){
 const db=jetBookSync(),m=jetBookTitle(db),esc=escapeCardText;
 const groups=['N','R','UR','LR','SCR'].map(rank=>{
  const members=m.all.filter(x=>characterRarity(x.ch.id)===rank).sort((a,b)=>a.ch.id.localeCompare(b.ch.id));
  const found=members.filter(x=>x.summary.known).length,total=members.length;
  return {rank,label:rank==='SCR'?'SECRET':rank,members,found,total,left:total-found};
 });
 const remaining=g=>g.left?'あと '+g.left+'体':'コンプリート！';
 const summary='<div class="jbRarityOverview" aria-label="レアリティ別の収集状況">'+groups.map(g=>'<button type="button" class="jbRarityChip" data-rarity="'+g.rank+'" data-jb-jump="'+g.rank+'" aria-label="'+g.label+' 全'+g.total+'体中'+g.found+'体育成済み、'+remaining(g)+'"><span>'+g.label+'</span><b>'+g.found+' / '+g.total+'</b><small class="'+(g.left?'':'jbComplete')+'">'+remaining(g)+'</small></button>').join('')+'</div>';
 const sections=groups.map(g=>'<section class="jbRaritySection" id="jbGroup'+g.rank+'" data-rarity="'+g.rank+'"><h3><span class="jbRarityLabel">'+g.label+'</span><span class="jbRarityCount">'+g.found+' / '+g.total+'体</span></h3><div class="jbRarityStatus"><span class="jbRarityMeter"><i style="width:'+(g.total?g.found/g.total*100:0)+'%"></i></span><small class="'+(g.left?'':'jbComplete')+'">'+remaining(g)+'</small></div><div class="jbGrid">'+g.members.map(x=>jetBookTile(x.ch,x.summary)).join('')+'</div></section>').join('');
 const offerText=offer&&state.characterId?'<p class="jbOffer">育成おつかれさまでした！ 図鑑に記録しました。</p>':'';
 open('🚀 たこ焼きJET図鑑','<div class="jbBook"><div class="jbHead"><div><small>COLLECTION / 発見率</small><strong>'+m.n+' <em>/ 21</em></strong></div><div class="jbPercent">'+Math.floor(m.n/21*100)+'%</div><span class="jbProgress"><i style="width:'+m.n/21*100+'%"></i></span><div class="jbHeadCounts"><span>通常 '+m.normal+'/18</span><span>SECRET '+m.secret+'/3</span><span>👑 '+m.crown+'/21</span></div><div class="jbTitle"><small>称号</small><b>'+esc(m.title)+'</b></div></div>'+offerText+(jetBookWrite.failed?'<p class="jbOffer">図鑑の保存ができません。ブラウザの保存設定を確認してください。</p>':'')+'<p class="jbNote">育成を開始するとカラー解放！ 最終決戦を突破すると王冠がつきます。</p>'+summary+sections+'<p class="jbNote">図鑑はこの端末に保存されます。育成の初期化や保存選手の削除では消えません。</p></div><button class="option" id="jbSaved">🏅 保存した育成選手（'+rosterRead().length+'/10）</button>');
 jetBookNormalizeImages();document.querySelectorAll('[data-jb-id]').forEach(btn=>btn.onclick=()=>jetBookDetail(btn.dataset.jbId));document.querySelectorAll('[data-jb-jump]').forEach(btn=>btn.onclick=()=>{const section=$('jbGroup'+btn.dataset.jbJump);if(section)section.scrollIntoView({block:'start',behavior:'auto'});});$('jbSaved').onclick=()=>savedAthleteScreen(offer);
}

function savedAthleteScreen(offer=false){
 const all=rosterRead();const rows=all.map((r,i)=>{const total=jetRankRecord({...r,ended:true}).total;return '<div class="jrRosterRow"><img src="'+escapeCardText(r.portrait||'')+'" alt=""><div><b>'+(i+1)+'. '+escapeCardText(r.name)+'</b><small>WEEK '+jetRankValue(r.week,72)+' ／ 能力合計 '+total.toLocaleString()+'</small><small>'+escapeCardText(r.reason)+'</small></div><div><button type="button" class="jrRosterDetail" data-index="'+i+'">詳細</button><button type="button" class="rosterDelete" data-index="'+i+'">削除</button></div></div>';}).join('');
 const canSave=state.careerEnded&&state.characterId&&all.length<10&&!state.registered;
 open('🏅 保存した育成選手','<p>登録 '+all.length+' / 10人。こちらはお気に入りの育成結果を手動で登録する別枠です。JET図鑑・カードバトル用の自動記録には10人制限はありません。</p>'+(offer?'<div class="notice">'+escapeCardText(state.characterName||'タコ民')+' ／ '+escapeCardText(state.careerReason||'育成終了')+'</div>':'')+(canSave?'<button class="option gachaGo" id="registerAthlete">🏅 この選手を登録する</button>':state.registered?'<p>この選手は登録済みです。</p>':all.length>=10?'<p>登録枠が満員です。不要な選手を削除すると登録できます。</p>':'')+'<button class="option" id="jbLegacyBack">← JET図鑑へ戻る</button><div>'+rows+'</div><button class="option" id="rosterExport">📋 登録選手データをコピー</button>');
 $('jbLegacyBack').onclick=()=>rosterScreen(offer);
 if(canSave)$('registerAthlete').onclick=()=>{
  const current=rosterRead();if(current.length>=10){savedAthleteScreen(true);return}
  current.push({id:'athlete-'+Date.now(),careerId:state.sponsorCareerId,playerName:jetProfile()?.name||'',name:state.characterName,characterId:state.characterId,portrait:portrait(),rarity:state.rarity,growth:state.growth,personality:state.personality,roomId:state.roomId,stats:{...state.stats},hp:state.hp,octo:state.octo,week:state.day,month:monthOf(state.day),reason:state.careerReason,raceResults:state.raceResults.map(x=>({...x})),createdAt:new Date().toISOString()});
  if(rosterWrite(current)){state.registered=true;save();collectJETRankRecords();void syncJETRank();savedAthleteScreen()}else alert('保存に失敗しました。端末の空き容量を確認してください。');
 };
 $('rosterExport').onclick=()=>{const payload=JSON.stringify(rosterRead(),null,2);if(navigator.clipboard?.writeText)navigator.clipboard.writeText(payload).then(()=>alert('選手データをコピーしました')).catch(()=>showRosterExport(payload));else showRosterExport(payload)};
 document.querySelectorAll('.jrRosterDetail').forEach(btn=>btn.onclick=()=>{const r=rosterRead()[Number(btn.dataset.index)];if(!r)return;const m=jetRankRecord({...r,ended:true});open('🏅 選手詳細','<div class="jrAthlete"><img src="'+escapeCardText(r.portrait||'')+'" alt=""><h3>'+escapeCardText(r.name)+'</h3><b>能力合計 '+m.total.toLocaleString()+' / 4,995</b><p>WEEK '+m.week+' ／ 必殺技 LV '+specialLevel(m.stats)+'</p></div><div class="jrStats">'+ABILITY_KEYS.map(k=>'<span>'+STAT_NAMES[k]+' '+m.stats[k]+'</span>').join('')+'</div>'+Object.entries(m.races).map(([k,v])=>'<p>第'+k.slice(3)+'防衛戦：'+v.score.toLocaleString()+' PTS '+(v.passed?'突破':'未達')+'</p>').join('')+'<button class="option" id="jrRosterBack">保存選手へ戻る</button>');$('jrRosterBack').onclick=()=>savedAthleteScreen();});
 document.querySelectorAll('.rosterDelete').forEach(btn=>btn.onclick=()=>{if(!confirm('この保存選手を削除しますか？ JET図鑑と過去の最高記録は残ります。'))return;jetBookSync();collectJETRankRecords();const a=rosterRead();a.splice(Number(btn.dataset.index),1);if(rosterWrite(a))savedAthleteScreen();else alert('削除を保存できませんでした。');});
}
function showRosterExport(payload){open('選手データ','<textarea rows="10" style="width:100%;box-sizing:border-box">'+escapeCardText(payload)+'</textarea>')}

const MINI_ABILITY_META={speed:['速度','⚡','#4589b1'],power:['パワー','💪','#c06d48'],tech:['技術','🎯','#528b67'],stamina:['持久力','♥','#b95d67'],guts:['根性','🔥','#ab812d']};
function miniAbilityHTML(values){return ABILITY_KEYS.map(k=>{const [label,icon,color]=MINI_ABILITY_META[k],v=Math.max(0,Math.min(MAX_ABILITY,Math.round(Number(values[k])||0)));return '<span class="miniStat" style="--stat-color:'+color+'"><span class="miniStatIcon" data-stat="'+k+'" aria-hidden="true">'+icon+'</span><span class="miniStatName">'+label+'</span><b>'+v+'</b><span class="miniStatTrack"><i style="width:'+v/MAX_ABILITY*100+'%"></i></span><span class="miniStatLv">LV '+abilityLevel(v)+'</span></span>'}).join('');}
function renderMiniAbility(){const grid=$('miniAbilityGrid');if(!grid)return;grid.innerHTML=miniAbilityHTML(state.stats);$('miniSpecial').textContent='必殺 LV '+specialLevel(state.stats);$('stats').disabled=state.eventPending||state.setup!=='ready';}
function render(){ensureGrowth();if(state.setup==='ready')sponsorInit();sponsorHUD();renderMiniAbility();if(state.setup==='ready'&&state.hp<=0&&state.fatigueWeek<=state.day)state.fatigueWeek=state.day+1;if(fatigueActive())state.done=true;renderSchedule();const room=ROOMS.find(x=>x.id===state.roomId);if(room){$('room').style.backgroundImage='url("'+room.url+'")';$('room').classList.add('hasRoom');}else{$('room').style.backgroundImage='';$('room').classList.remove('hasRoom');}const roomEl=$('room');roomEl.dataset.charId=state.characterId||'';roomEl.dataset.roomSize=isSCR(state.characterId)?'secret':state.characterId==='TN-056'?'navi':state.characterId==='TN-055'?'tōha':'large';if(state.characterId){$('room').querySelector('.character').src=portrait();$('room').querySelector('.character').alt=state.characterName;$('characterLabel').textContent=state.characterName||'タコ民';}$('rarityTag').textContent=state.rarity;$('rarityTag').dataset.rarity=state.rarity;$('growthline').textContent=GROWTH_NAMES[state.growth]+'型 ・ '+PERSONALITIES[state.personality].name+(room?' ・ 部屋 '+room.rarity+' ×'+roomGrowth(room,state.characterId).toFixed(2)+(room.characterId===state.characterId?' MATCH!':''):'')+(state.awakeLeft>0?'　✨覚醒中 残り'+state.awakeLeft+'日':'');$('room').classList.toggle('awakening',state.awakeLeft>0); $('day').textContent='WEEK '+String(state.day).padStart(2,'0')+' / '+MAX_WEEKS;$('hp').textContent=state.hp+' / '+maxTrainingHP();$('hpbar').style.width=hpPercent(state.hp)+'%';$('hpbar').style.background=hpPercent(state.hp)<=30?'#c65343':hpPercent(state.hp)<=50?'#d49943':'#69a36d';renderCharacterSpeech();$('octo').textContent=state.octo.toLocaleString()+' OCTO';renderRentRisk();$('jetEndingReplay').hidden=!latestFailedJET();$('train').disabled=fatigueActive()||state.setup!=='ready'||state.done||state.day>MAX_WEEKS||state.eventPending||(state.evicted||state.careerEnded);$('food').disabled=bentoBusy||!foodMenuAvailable();$('food').querySelector('span:last-child').textContent=bentoPending()?'ごはん・使用確認':'ごはん';$('rest').disabled=fatigueActive()||state.setup!=='ready'||state.done||state.day>MAX_WEEKS||state.eventPending||(state.evicted||state.careerEnded);$('next').disabled=state.setup!=='ready'||!state.done||state.day>MAX_WEEKS||state.eventPending||(state.evicted||state.careerEnded);if(bentoPending())for(const id of ['train','rest','next'])$(id).disabled=true;$('next').classList.toggle('waiting',!state.done&&!state.evicted&&!state.careerEnded);const normalWeek=state.setup==='ready'&&!state.evicted&&!state.careerEnded&&state.day<=MAX_WEEKS;const ordinaryWeek=normalWeek&&!fatigueActive();$('next').hidden=ordinaryWeek&&!state.done;$('weeklyActionTitle').textContent=normalWeek?(fatigueActive()?'今週は疲労回復':state.done?'今週の行動完了':'今週の行動を選ぼう'):'今週の行動';$('next').textContent=state.evicted?'🏚️ 退去・育成終了':state.careerEnded?'🏁 育成終了':state.day>MAX_WEEKS?'育成終了':fatigueActive()?'😴 疲労回復して翌週へ ▶':state.done?'🌅 次の週へ ▶':'今週の行動を選ぼう';$('hint').textContent=state.setup!=='ready'?'まずはタコ民ガチャ → お部屋ガチャの順番で決定！':state.evicted?'家賃未払いで退去となりました。育成終了です。':state.careerEnded?'防衛戦の結果により育成終了。JET図鑑に記録されます。':state.day>MAX_WEEKS?'育成が終了しました。':fatigueActive()?'疲労で今週は行動できません。翌週に体力35まで回復します。':state.done?'今週の行動は終了。次の週へ進もう！':'';$('hint').hidden=ordinaryWeek;save();}
function action(text){state.done=true;state.log.unshift('WEEK '+state.day+' '+text);msg(text);render();close();}
const TRAINING=[['🚲 たこ焼き配達','speed','stamina',18],['🥣 たこ焼き仕込み','power','tech',16],['🔥 鉄板で焼く','tech','guts',18],['📦 トレカ袋詰め','stamina','power',15],['🎯 ダーツ大会','guts','speed',20]];
const STAT_NAMES={speed:'スピード',power:'パワー',tech:'技術',stamina:'持久力',guts:'根性'};
function radarSVG(current, predicted, scale=999){
 const keys=['speed','power','tech','stamina','guts'], names=['速度','パワー','技術','持久力','根性'];
 const cx=160,cy=151,R=100;
 const pt=(i,v)=>{const ang=-Math.PI/2+i*2*Math.PI/5;const r=R*Math.max(0,v)/scale;return [(cx+Math.cos(ang)*r).toFixed(1),(cy+Math.sin(ang)*r).toFixed(1)].join(',')};
 const poly=v=>keys.map((k,i)=>pt(i,v[k]||0)).join(' ');
 let out='<svg viewBox="0 0 320 315" class="radarChart" role="img" aria-label="青は現在の能力、赤はトレーニング後の予測能力">';
 for(let t=1;t<=5;t++)out+='<polygon points="'+keys.map((k,i)=>pt(i,scale*t/5)).join(' ')+'" fill="none" stroke="#c2b292" stroke-width="1"/>';
 for(let i=0;i<5;i++){const ang=-Math.PI/2+i*2*Math.PI/5;out+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+Math.cos(ang)*R)+'" y2="'+(cy+Math.sin(ang)*R)+'" stroke="#c2b292"/>';out+='<text x="'+(cx+Math.cos(ang)*126)+'" y="'+(cy+Math.sin(ang)*126+5)+'" text-anchor="middle" font-size="13" font-weight="bold" fill="#514531">'+names[i]+'</text>'}
 out+='<polygon points="'+poly(current)+'" fill="#287bd329" stroke="#287bd3" stroke-width="3"/>';
 out+='<polygon points="'+poly(predicted)+'" fill="#e23b3b22" stroke="#e23b3b" stroke-width="4"/>';
 return out+'</svg><div class="radarLegend"><span style="color:#287bd3">━ 現在</span><span style="color:#d32f2f">━ 実行後の予測</span></div>';
}
const TRAIN_ART_KEYS=['delivery','prep','grill','packing','darts'];
function trainingArt(key){return './training-art/'+key+'-hd.webp'+(['delivery','prep','grill','packing'].includes(key)?'?v=267':'');}
function trainingFailRate(){return Math.max(.03,(50-hpPercent(state.hp))/120);}
function trainingPrediction(item){const [,a,b]=item,p={...state.stats};p[a]=Math.min(MAX_ABILITY,p[a]+trainingGain(TRAIN_GAIN.success[0],a));p[b]=Math.min(MAX_ABILITY,p[b]+trainingGain(TRAIN_GAIN.success[1],b));return p;}
function trainingScale(){const vals=[...Object.values(state.stats),...TRAINING.flatMap(item=>Object.values(trainingPrediction(item)))];return Math.min(MAX_ABILITY,Math.max(100,Math.ceil(Math.max(...vals)/100)*100));}
function trainingSponsorPreview(predicted){
 const sp=sponsorCurrent();if(!sp)return '<div class="trainingSponsorText"><b>スポンサー未契約</b><small>スポンサー詳細から契約できます。</small></div>';
 const now=sponsorGain(sp),after=Math.max(0,(predicted[sp.focus]||0)-(state.sponsorContract?.baseline||0));return '<div class="trainingSponsorText"><b>'+STAT_NAMES[sp.focus]+' +'+sp.gain+' ミッション</b><strong>'+now+(after!==now?' → '+after:'')+' / '+sp.gain+'</strong><span class="trainingSponsorBar"><i style="width:'+Math.min(100,after/sp.gain*100)+'%"></i></span><small>'+(after>=sp.gain?'達成'+(now<sp.gain?'チャンス！':'済み'):'達成ボーナス '+sponsorAmount(sp.bonus)+' OCTO')+'</small></div>';
}
function train(){
 if(state.done||state.eventPending||fatigueActive())return;
 open('トレーニング <small class="train413"><i class="octo413" aria-hidden="true"></i>'+state.octo.toLocaleString()+' OCTO</small>','<div class="compactTrain"><div class="trainOverview"><div id="radarPreview" class="compactRadar"></div><div id="trainHpPreview" class="trainHpPreview"></div></div><div class="trainChoiceLabel"><b>メニューを選択</b><small>能力上昇は成功時の予測</small></div><div id="options" class="trainTiles"></div><div class="trainAction"><button id="trainConfirm" class="trainConfirm" disabled>まずメニューを選んでね</button></div></div>');
 $('panel').classList.add('trainingPanel','artTrainingPanel');
 let selected=-1;const buttons=[],confirm=$('trainConfirm'),scale=trainingScale();
 const mission=document.createElement('div');mission.className='trainingSponsorTile';mission.innerHTML='<div class="trainingArt"><img src="'+(sponsorArtURL(sponsorCurrent())||trainingArt('sponsor'))+'" alt="スポンサー"><span class="sponsorArtTag">スポンサー</span></div><div id="trainSponsorPreview"></div>';
 function updatePreview(item){
  const predicted=item?trainingPrediction(item):state.stats,cost=item?item[3]:0,hp=state.hp,after=Math.max(0,hp-cost),max=maxTrainingHP(),nextMax=maxTrainingHP(predicted),success=Math.round((1-trainingFailRate())*100),denom=Math.max(max,nextMax);
  $('radarPreview').innerHTML='<div class="radarTitle">能力グラフ <small>目盛 '+scale+'</small></div>'+radarSVG(state.stats,predicted,scale).replace('viewBox="0 0 320 315"','viewBox="0 15 320 275"');
  $('trainHpPreview').innerHTML='<span class="previewLabel">体力</span><b class="previewHpNumber">'+hp+(item?' → '+after:'')+'</b><small>最大 '+max+(nextMax!==max?' → '+nextMax:'')+'</small><span class="previewHpTrack"><i style="width:'+hpPercent(after,denom)+'%"></i><em style="width:'+hpPercent(hp-after,denom)+'%"></em></span><small>'+(item?'消費 −'+Math.min(hp,cost):'選択すると消費を表示')+'</small><span class="previewSuccess"><small>成功率</small><b>'+success+'%</b></span>';
  $('trainSponsorPreview').innerHTML=trainingSponsorPreview(predicted);
 }
 TRAINING.forEach(([title,a,b,cost],idx)=>{
  const btn=document.createElement('button');btn.type='button';btn.className='trainTile';btn.setAttribute('aria-pressed','false');
  const name=title.slice(title.indexOf(' ')+1),apt=aptitude(state.characterId,a),p=trainingPrediction(TRAINING[idx]),major=p[a]-state.stats[a],minor=p[b]-state.stats[b],levelUp=abilityLevel(p[a])>abilityLevel(state.stats[a])||abilityLevel(p[b])>abilityLevel(state.stats[b]);
  btn.innerHTML='<span class="trainingArt"><img src="'+trainingArt(TRAIN_ART_KEYS[idx])+'" alt=""><span class="aptRibbon" style="--apt-color:'+apt.color+'">'+(apt.name==='得意'?'得意！':apt.name)+'</span>'+(levelUp?'<span class="trainLvChance">LV UP チャンス</span>':'')+'</span><span class="trainTileBody"><span class="tileName">'+name+'</span><span class="trainStatGains"><span style="color:'+aptitude(state.characterId,a).color+'"><small>'+STAT_NAMES[a]+'</small><b>+'+major+'</b></span><span style="color:'+aptitude(state.characterId,b).color+'"><small>'+STAT_NAMES[b]+'</small><b>+'+minor+'</b></span></span><span class="trainCost">♥ 体力 −'+cost+'</span></span>';
  btn.onclick=()=>{selected=idx;buttons.forEach((x,i)=>{x.classList.toggle('chosen',i===idx);x.setAttribute('aria-pressed',String(i===idx));});updatePreview(TRAINING[idx]);confirm.disabled=false;confirm.textContent=name+' を実行 ▶';};
  buttons.push(btn);$('options').appendChild(btn);
 });
 $('options').appendChild(mission);updatePreview(null);
 confirm.onclick=()=>{if(selected<0||confirm.disabled)return;confirm.disabled=true;const [title,a,b,cost]=TRAINING[selected];$('panel').classList.remove('trainingPanel','artTrainingPanel');trainingScene(title,a,b,cost)};
}
const TRAIN_RESULT_VOICES={"052":[["保管状態も成長も良好。","この成果、未開封のまま保存したい！"],["最高のコンディション！","これは永久保存版の記録だね。"],["まさかの傷あり判定……。","次は慎重に扱おう。"]],"053":[["即バリで完了！","次の練習も今すぐ始めたい！"],["自己ベスト更新！","結果が出る前から喜んでた！"],["早すぎたか！","次こそフライングしない……たぶん。"]],"054":[["なかなかいい出来だにゃ。","ごほうびはたこ焼きにゃ！"],["肉球史上最高の成果にゃ！","今日はお昼寝も大成功だにゃ。"],["今日は調子が出ないにゃ。","段ボールで反省会するにゃ。"]],"055":[["また一歩、進めたね。","この道も踏破できそう！"],["限界の向こうまで進めた！","次はもっと遠くへ行こう。"],["道に迷っちゃったな。","引き返すのも冒険のうち！"]],"056":[["予定ルート通り、成長確認。","次の目的地を検索中。"],["最適解を更新しました！","予想到着時刻より早い成長です。"],["ルートを再検索します。","目的地はまだ変わっていません。"]],"057":[["寄り道したけど成長した！","この成果、新企画に使えるかも。"],["寄り道が大発見につながった！","またやりたいことが増えちゃった。"],["別のことを考えすぎたかな。","失敗も次の企画のネタにしよう。"]],"058":[["いい投資だったな。","能力の資産価値が上がった！"],["大幅な黒字だ！","成長率が想定を超えているぞ。"],["今日は赤字か……。","損切りして次の投資に備えよう。"]],"059":[["今日も一歩リード！","先頭の自覚を持って進もう。"],["先頭からさらに差をつけた！","みんな、ついてきて！"],["今日は先頭を譲るよ。","次はまた前に出よう。"]],"060":[["せばだば、いい出来だべ！","今日もひとつ成長したなぁ。"],["おお、こりゃ大成功だべ！","もう一周したくなるなぁ！"],["せば、こんな日もあるべ。","向き変えて次へ行くべ。"]],"061":[["いい焼き加減。合格です。","この成長には深みがあるね。"],["文句なしの最高評価！","余韻まで完璧な仕上がりだ。"],["うーん、まだ判定は保留。","次はもう少し丁寧に確かめよう。"]],"062":[["ワン、ツー、スリー！","今日の勝負は一本取ったぞ！"],["完全勝利！文句なしの３カウント！","会場が沸いている……気がする！"],["おっと、カウントが止まった！","次のラウンドで取り返すぞ。"]],"063":[["水も滴るいい成果！","今日も防水性能は良好だ。"],["完璧な仕上がり！","水槽ごとひっくり返せそうだ！"],["どこかから水が入ったかも。","次はしっかり点検しよう。"]],"064":[["いいコーナリングだった！","この調子で加速するぜ！"],["完璧なドリフト！","たこ焼きもタイヤも絶好調だ！"],["ちょっと滑りすぎたな。","次はグリップを取り戻すぜ。"]],"065":[["異議なし！成長を認めます。","本日の審理はこれにて終了。"],["完全勝訴！","これ以上の証拠は必要ありません！"],["異議あり……自分に！","次回公判で逆転します。"]],"066":[["いい返しができたね。","焼き加減も腕前も上々。"],["完璧な一返し！","これは職人技と呼んでいい！"],["返すタイミングを間違えた。","次はきれいにひっくり返そう。"]],"067":[["今日もいい潮目だった。","しっかり成果を引き上げたよ。"],["大漁だ！","知内の海にも負けない成長だね。"],["今日は潮が悪かったかな。","次の潮目を待とう。"]],"068":[["これでまた守れるものが増えた。","覚悟はできている。"],["完璧な仕上がりだ。","何が来ても守り抜いてみせる！"],["まだ覚悟が足りなかったか。","次は絶対に守ってみせる。"]],"069":[["成長も追い盛りだ！","まだまだ盛れるぞ！"],["盛りすぎるくらい大成功！","これ以上の盛り方は……ある！"],["ちょっと盛り方を間違えた。","次こそ限界まで盛ってやる！"]]};
let trainingResultAudio=null;
function prepareTrainingResultAudio(){
 try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;if(!trainingResultAudio||trainingResultAudio.state==='closed')trainingResultAudio=new Audio();if(trainingResultAudio.state==='suspended')trainingResultAudio.resume().catch(()=>{});}catch(e){}
}
function playTrainingLevelChime(){
 try{const audio=trainingResultAudio;if(!audio||audio.state!=='running')return;const start=audio.currentTime;[523.25,659.25,783.99,1046.5].forEach((freq,i)=>{const t=start+i*.075,osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(0.001,t);gain.gain.exponentialRampToValueAtTime(.055,t+.012);gain.gain.exponentialRampToValueAtTime(.001,t+.18);osc.connect(gain);gain.connect(audio.destination);osc.start(t);osc.stop(t+.19);});}catch(e){}
}
function trainingResultModel(before,after,oldHp,newHp,maxHp,charId,outcome,week){
 const rows=ABILITY_KEYS.map(k=>{const old=Number(before[k])||0,now=Number(after[k])||0;return {k,label:STAT_NAMES[k],old,now,delta:now-old};});
 const scale=Math.min(MAX_ABILITY,Math.max(100,Math.ceil(Math.max(...rows.flatMap(r=>[r.old,r.now]))/100)*100));
 const key=String(charId||'').slice(-3),mood=outcome==='great'?1:outcome==='fail'?2:0;
 const lines=TRAIN_RESULT_VOICES[key]?.[mood]||['今日も一歩ずつ！','次の練習もがんばろう。'];
 return {rows,scale,total:rows.reduce((n,r)=>n+r.delta,0),oldHp,newHp,maxHp,hpLoss:Math.max(0,oldHp-newHp),levels:levelChanges(before,after),line:lines[(Math.max(1,Number(week)||1)-1)%lines.length],outcome};
}
function trainingResultHTML(m,title,characterName,url){
 const esc=escapeCardText,pct=n=>Math.max(0,Math.min(100,n/m.maxHp*100)),bar=n=>Math.max(0,Math.min(100,n/m.scale*100));
 const tag=m.outcome==='great'?'大成功！':m.outcome==='fail'?'失敗！':'成功！',en=m.outcome==='great'?'GREAT SUCCESS':m.outcome==='fail'?'TRY AGAIN':'SUCCESS';
 const change=n=>n>0?'+'+n:n<0?'−'+Math.abs(n):'±0';
 const levelHTML=m.levels.length?'<div class="trLevel"><b>✦ LEVEL UP!!</b><span>'+m.levels.map(r=>esc(LEVEL_LABELS[r.k])+' LV '+r.from+' → '+r.to).join(' ／ ')+'</span></div>':'';
 return '<div class="trResult tr-'+m.outcome+'"><div class="trHeader"><small>WEEKLY TRAINING ／ '+en+'</small><strong>'+tag+'</strong><span>'+esc(title)+'</span>'+(m.outcome==='great'?'<i class="trStars" aria-hidden="true">✦ ✧ ✦</i>':'')+'</div>'+
 '<div class="trReaction"><div class="trPortrait"><img src="'+esc(url)+'" alt="'+esc(characterName)+'"><span aria-hidden="true">'+(m.outcome==='great'?'✦':m.outcome==='fail'?'…':'♪')+'</span></div><div class="trSpeech"><small>'+esc(characterName)+'</small><b>'+esc(m.line)+'</b></div></div>'+
 '<div class="trStats"><div class="trSectionHead"><span>今回の成長</span><strong class="trTotal">合計 <b data-tr-total="'+m.total+'">'+change(m.total)+'</b></strong></div><div class="trLegend"><span>能力グラフ（目盛 '+m.scale+'）</span><span><i class="trKey trBlue"></i>前 <i class="trKey trOrange"></i>増加</span></div>'+
 m.rows.map(r=>'<div class="trStat '+(r.delta!==0?'trChanged':'')+'"><span class="trStatLabel">'+esc(r.label)+'</span><div class="trTrack" role="img" aria-label="'+esc(r.label)+' '+r.old+' から '+r.now+'、目盛 '+m.scale+'"><i class="trBefore" style="width:'+bar(r.old)+'%"></i><i class="trAdded" data-tr-width="'+Math.max(0,bar(r.now)-bar(r.old))+'" style="left:'+bar(r.old)+'%;width:'+Math.max(0,bar(r.now)-bar(r.old))+'%"></i></div><span class="trStatValues">'+(r.delta!==0?'<small>'+r.old+' → </small>':'')+'<b data-tr-from="'+r.old+'" data-tr-to="'+r.now+'">'+r.now+'</b></span><b class="trDelta">'+(r.delta?change(r.delta):'—')+'</b></div>').join('')+'</div>'+
 '<div class="trHP"><div class="trSectionHead"><span>♥ 体力</span><strong>'+m.oldHp+' → <b data-tr-from="'+m.oldHp+'" data-tr-to="'+m.newHp+'">'+m.newHp+'</b> / '+m.maxHp+' <em>−'+m.hpLoss+'</em></strong></div><div class="trHPTrack" role="img" aria-label="体力 '+m.oldHp+' から '+m.newHp+'、消費 '+m.hpLoss+'"><i class="trHPRemaining" style="width:'+pct(m.newHp)+'%"></i><i class="trHPLost" style="left:'+pct(m.newHp)+'%;width:'+pct(m.hpLoss)+'%"></i></div><div class="trLegend"><span><i class="trKey trGreen"></i>残り体力</span><span><i class="trKey trRed"></i>今回消費</span></div></div>'+levelHTML+
 '<button type="button" class="option nextWeekBtn" id="trainDone">🌅 次の週へ ▶</button></div>';
}
function animateTrainingResult(panel){
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 const root=panel.querySelector('.trResult');if(!root)return;
 const counters=[...root.querySelectorAll('[data-tr-from]')].filter(el=>el.dataset.trFrom!==el.dataset.trTo);
 const bars=[...root.querySelectorAll('[data-tr-width]')].filter(el=>Number(el.dataset.trWidth)>0);
 const total=root.querySelector('[data-tr-total]'),n=Number(total?.dataset.trTotal)||0;
 for(const el of counters)el.textContent=el.dataset.trFrom;
 for(const el of bars)el.style.width='0%';
 if(total)total.textContent='+0';
 let first=null;const tick=t=>{if(!root.isConnected)return;if(first===null)first=t;const p=Math.min(1,(t-first)/620),e=1-Math.pow(1-p,3);
 for(const el of counters){const a=Number(el.dataset.trFrom),b=Number(el.dataset.trTo);el.textContent=String(Math.round(a+(b-a)*e));}
 for(const el of bars)el.style.width=(Number(el.dataset.trWidth)*e)+'%';
 if(total)total.textContent=(n<0?'−':'+')+Math.round(Math.abs(n)*e);
 if(p<1)requestAnimationFrame(tick);else if(total&&n===0)total.textContent='±0';
 };requestAnimationFrame(tick);
}
function trainingScene(title,a,b,cost){
 if(state.done||state.eventPending)return;
 prepareTrainingResultAudio();
 const fail=Math.random()<trainingFailRate();
 const great=!fail&&Math.random()<.15;
 const gains=TRAIN_GAIN[fail?'fail':great?'great':'success'];const major=trainingGain(gains[0],a),minor=trainingGain(gains[1],b);
 const oldStats={...state.stats};const oldHp=state.hp;
 state.hp=Math.max(0,state.hp-cost);
 state.stats[a]=Math.min(999,state.stats[a]+major);state.stats[b]=Math.min(999,state.stats[b]+minor);
 state.done=true;state.log.unshift('WEEK '+state.day+' '+title);save();render();
 $('room').classList.add('training');msg(title+'に挑戦中！');
 const artKey=TRAIN_ART_KEYS[TRAINING.findIndex(x=>x[0]===title)]||'grill';$('panel').innerHTML='<h2>トレーニング中！</h2><div class="trainArtScene"><img src="'+trainingArt(artKey)+'" alt=""></div><h3>'+title.slice(title.indexOf(' ')+1)+'</h3><p>一生懸命がんばっている……！</p>';
 $('overlay').classList.remove('hidden');
 setTimeout(()=>{
  if(!$('overlay')||$('overlay').classList.contains('hidden'))return;
  const flash=document.createElement('div');flash.className='trainingFlash';flash.innerHTML='<div class="trainingFlashCore">✦</div>';document.body.appendChild(flash);
  setTimeout(()=>{
   $('room').classList.remove('training');
   $('panel').classList.add('trainResultPanel');
   const result=trainingResultModel(oldStats,{...state.stats},oldHp,state.hp,maxTrainingHP(),state.characterId,fail?'fail':great?'great':'success',state.day);
   $('panel').innerHTML=trainingResultHTML(result,title,state.characterName,portrait());
   animateTrainingResult($('panel'));
   if(result.levels.length)playTrainingLevelChime();
   $('trainDone').onclick=()=>{if($('trainDone').disabled)return;$('trainDone').disabled=true;msg(fail?'今回はうまくいかなかった…':'今回もよくがんばった！');$('panel').classList.remove('trainResultPanel');close();render();if(!state.eventDone&&!RENT_WEEKS.includes(state.day)&&!SPONSOR_WEEKS.includes(state.day)&&!RACE_WEEKS.includes(state.day)&&!CARD_EVENT_WEEKS.includes(state.day)&&!PACK_EVENT_WEEKS.includes(state.day)&&!fixed[state.day]&&Math.random()<.35){eventPopup();}else{nextDay();}};
   flash.classList.add('burst');
  },420);
  setTimeout(()=>flash.remove(),1250);
 },1300);
}

const PERSONAL_EVENTS={"52":["未開封のご褒美|限定パックを開けるか保存するか","湿度警報|湿度計が41%を示した","角の危機|カードの角が曲がりそうだ","保存棚増設|収納棚が足りない","開封の誘惑|仲間が目の前で開封している"],"53":["0秒スタート|準備前に走り出した","行列の壁|店の前に長い列がある","熱々注意|焼きたてが届いた","ロード画面|練習機材の起動が遅い","早すぎる集合|会場に誰もいない"],"54":["突然の昼寝|日なたが気持ちいい","肉球判定|鉄板の温度が気になる","かつお節代|おやつ予算が足りない","段ボール発見|練習場に空き箱がある","夜の大運動会|深夜に元気が出た"],"55":["18本目の帰り道|未知の道を発見","地図の空白|未踏の路地がある","逆方向の家|家とは反対に進んだ","坂道発見|急な坂が現れた","冒険の土産|道端で珍しい品を発見"],"56":["目的地到達率3%|全員たこ焼き屋に着いた","右へ右へ|案内ルートが一周した","迷子の仲間|道を聞かれた","最適解会議|近道を巡って意見が割れた","七度目の来店|また同じ店に着いた"],"57":["深夜の新企画|新ゲームを思いついた","農園構想|たこ焼き農園を作りたい","ダーツ再開|昔の道具を発見","世界観拡張|街に新施設を作りたい","本編が進まない|サブ企画が増えすぎた"],"58":["プレミアの予感|珍しいカードを発見","収納限界|部屋の空きがなくなった","相場急変|収集品の価値が動いた","買わなかった後悔|狙った品が売れた","交換交渉|仲間が交換を申し出た"],"59":["最後尾はこちら|立っていたら行列ができた","列がついてくる|歩くと全員がついてきた","先頭の責任|何を買うか聞かれた","本人だけ空腹|全員買ったのに自分は買えない","無人の店先|静かな店を発見"],"60":["反対向き営業|車を半回転させた","常連の声|いつもの場所で客が待つ","移動販売とは|半年同じ場所にいる","新天地計画|別の場所へ行くか悩む","景色だけ変わる|反対側から同じ客が来た"],"61":["三口目の正解|新作の試食を頼まれた","湿度の推理|味から天気を推測した","鉄板中央|焼き位置が気になる","店主の疲労|味から疲れを感じた","普通のお客|分析を忘れて食べていた"],"62":["鉄板タイトルマッチ|実況が止まらない","カウント開始|焼き上がりを数える","レディー！|鉄板に向かって叫んだ","逆転の3秒|最後の練習で勝負","実況延長|注文より実況が長い"],"63":["雨漏り予告|天井に異変を感じた","シーリング欲|隙間を発見","水の音|壁の奥から音がする","湿気対策|練習場が湿っている","防水点検|装備の点検を頼まれた"],"64":["タイヤ焼き直し|走行用たこ焼きを改良する","雨のコーナー|滑りやすい路面だ","ソースの匂い|走行後にいい匂いがする","説明会|タイヤについて質問された","回転熱|余熱でたこ焼きが焼けた"],"65":["焦げ玉裁判|廃棄予定のたこ焼きを弁護","異議あり|焼き加減に異議が出た","出禁の危機|店先で裁判を始めた","証拠品|焦げ玉を発見","店主が被告|議論が長引いた"],"66":["未来返し|失敗した練習を振り返る","湯気が遅れる|返しが速すぎる","会話返し|会話までひっくり返した","崩壊寸前|形が崩れそうな玉を発見","最後の一返し|焼き加減を救う機会"],"67":["港の謎の物体|釣り上げた品がある","牡蠣の思い出|昔の漁場を訪ねた","ぬめり手|道具が滑る","ソース画面|スマホがベタベタ","レアの潮目|珍しい品が流れてきた"],"68":["電柱異常なし|いつもの巡回に出た","焦げ玉訓練|迎撃の練習をする","柱の権利|柱の保護を提案した","巡回延長|別の柱が気になる","感謝なし|今日も電柱は無言"],"69":["まだ盛れる|装備をデコレーションしたい","原型不明|盛りすぎて元が分からない","隠されたたこ焼き|家族がたこ焼きを隠した","キラキラ追加|新しい飾りを発見","注文と違う|かわいくしたが頼まれた品と違う"]};
function personalEvent(){const id=Number((state.characterId||'').slice(-3)),pool=PERSONAL_EVENTS[id];if(!pool||state.eventDone)return false;const key=state.characterId+':'+state.day;state.personalSeen=state.personalSeen||{};if(state.personalSeen[key])return false;const i=(Math.floor(state.day/7)+id)%5;const [title,story]=pool[i].split('|');const stat=PERSONALITIES[state.personality]?.fav||'guts';state.eventPending=true;save();open('🐙 固有イベント：'+title,'<div class="eventPortrait"><img src="'+portrait()+'"></div><h3>'+state.characterName+'</h3><p>'+story+'。どうする？</p><button class="option" id="personalGo">思い切って挑戦する</button><button class="option" id="personalSafe">無理せず様子を見る</button>');$('closePanel').style.display='none';function resolve(go){const win=go&&Math.random()<Math.min(.85,.45+state.stats[stat]/1800);const gain=trainingGain(go?(win?9+i*2:3):4,stat);const money=go?(win?200+i*100:0):0;const hp=go?(win?-5:-12):5;state.stats[stat]=Math.min(999,state.stats[stat]+gain);state.hp=Math.max(0,Math.min(maxTrainingHP(),state.hp+hp));state.octo+=money;state.personalSeen[key]=true;state.eventDone=true;state.eventPending=false;state.log.unshift('WEEK '+state.day+' '+title+' '+(win?'大成功':go?'失敗':'慎重に対応'));save();render();open('🐙 '+title,'<h3>'+(win?'予想外の大成功！':go?'思い通りにはいかなかった…':'落ち着いて対応した！')+'</h3><p>'+STAT_NAMES[stat]+' +'+gain+' ／ 体力 '+(hp>0?'+':'')+hp+' ／ <i class="octo413" aria-hidden="true"></i> OCTO +'+money+'</p><button class="option" id="personalDone">育成に戻る</button>');$('personalDone').onclick=close;} $('personalGo').onclick=()=>resolve(true);$('personalSafe').onclick=()=>resolve(false);return true;}

// Free weekly draw. The draw is persisted before the reveal, independently of manual saves.
const takoLoto432=(()=>{
 const prizes=[1000,5000,20000,0,100000],ids=['SCR-072','SCR-070','SCR-071','TN-054'];
 function shuffle(){
  const a=[0,1,2,3];
  for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a;
 }
 const hits=(a,b)=>a.reduce((n,x,i)=>n+Number(x===b[i]),0);
 const money=n=>n.toLocaleString('ja-JP');
 let active=false;
 function run(next){
  const day=state.day;
  if(!RENT_WEEKS.includes(day+1)||state.done||state.eventDone||state.eventPending||state.evicted||state.careerEnded)return false;
  if(active)return true;
  const career=state.sponsorCareerId,key='takoLoto432:'+career+':'+day;
  let old;
  try{old=JSON.parse(localStorage.getItem(key));if(old?.done)return false}catch{return false}
  const cast=ids.map(id=>CHARACTERS.find(c=>c.id===id));
  const d=document.createElement('dialog');d.id='tako432';
  d.setAttribute('aria-labelledby','lotTitle432');
  d.innerHTML='<div class="lotTop">WEEK '+day+'　◆　参加無料・行動消費なし</div><h2 id="lotTitle432">タコロト</h2><div class="jack433">全一致で　<strong>100,000</strong> OCTO</div><div class="lotHost"><div class="face433" data-face="0"><img alt="たこぴ"></div><span role="status">運だめしたこ！</span></div><div class="lotBody"><b>あなたの予想</b><div class="lotRow guess"></div><b class="lotPrompt">左から順に4人をタップ</b><div class="lotRow pool"></div><div class="lotPrizes">2つ一致 20,000　1つ一致 5,000<br>参加賞 1,000 OCTO</div><div class="lotActions"><button class="lotSub">おまかせ</button><button class="lotGo">抽選スタート</button></div></div>';
  const q=s=>d.querySelector(s),status=q('[role=status]'),guess=q('.guess'),pool=q('.pool'),go=q('.lotGo'),sub=q('.lotSub');
  
  let superWeek=day===71;
  function setGold(on){
   superWeek=on;d.classList.toggle('gold436',on);
   q('.jack433').innerHTML=on?'👑 超タコロト　<strong>200,000</strong> OCTO':'全一致で　<strong>100,000</strong> OCTO';
   q('.lotPrizes').innerHTML='<div class="rule437">予想と同じ位置に出た絵柄の数で決定！<br>'+(on?'👑 全賞金2倍':'賞金表')+'（OCTO）</div><div class="pay437">'+[4,2,1,0].map(n=>'<div><span>'+(['0個・参加賞','1個一致','2個一致','','4個一致'][n])+'</span><b>'+money(prizes[n]*(on?2:1))+'</b></div>').join('')+'</div>';
  }
  setGold(superWeek);
  const vib=document.createElement('button'),vKey='takoloto_vibration_436';
  let enabled=false;
  try{enabled=typeof navigator.vibrate==='function'&&window.localStorage.getItem(vKey)!=='off'}catch{}
  function vibrate(pattern){if(enabled)try{navigator.vibrate(pattern)}catch{}}
  function paintVib(){vib.textContent=vib.disabled?'振動非対応':'振動 '+(enabled?'ON':'OFF');vib.setAttribute('aria-pressed',String(enabled))}
  vib.className='vib436';vib.type='button';vib.disabled=typeof navigator.vibrate!=='function';
  vib.onclick=()=>{vibrate(0);enabled=!enabled;try{window.localStorage.setItem(vKey,enabled?'on':'off')}catch{}paintVib();vibrate(35)};
  q('.lotTop').append(vib);paintVib();
  q('img').src=cast[0].url;
  status.textContent='来週は家賃の日！ 並び順を当てるたこ！';
  document.body.append(d);d.oncancel=e=>e.preventDefault();d.showModal();active=true;
  let lamp434=0;
  for(let side=0;side<4;side++){
   const rail=document.createElement('div');rail.className='rail434 side'+side;rail.setAttribute('aria-hidden','true');
   for(let n=0;n<(side%2?30:18);n++){
    const bulb=document.createElement('i');
    bulb.style.setProperty('--delay',String((lamp434%12)/12-1));
    bulb.style.setProperty('--h',String(lamp434*15));
    rail.append(bulb);lamp434++;
   }
   d.append(rail);
  }
  let pick=[],busy=false,ac;
  const sound=document.createElement('button'),Audio437=window.AudioContext||window.webkitAudioContext;
  sound.type='button';sound.className='vib436';q('.lotTop').append(sound);
  let audible=!document.querySelector('.chronicleBgmButton[aria-pressed="false"]'),phase='pick',clock,beat=0;
  try{const pref=window.localStorage.getItem('takoSound437');if(pref!==null)audible=pref==='1'}catch{}
  function soundLabel(){
   sound.disabled=!Audio437;sound.textContent=!Audio437?'音非対応':audible?'♪ ON':'♪ OFF';
   sound.setAttribute('aria-pressed',String(audible));sound.setAttribute('aria-label','タコロトの音楽と効果音');
  }
  function note(hz,len=.12,vol=.07,wave='triangle',delay=0){
   if(!active||!audible||!ac||ac.state==='closed'||document.hidden)return;
   try{
    const t=ac.currentTime+delay,o=ac.createOscillator(),v=ac.createGain();
    o.type=wave;o.frequency.value=hz;v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(vol,t+.006);v.gain.exponentialRampToValueAtTime(.0001,t+len);
    o.connect(v);v.connect(bus442);o.start(t);o.stop(t+len+.01);
   }catch{}
  }
  function tone(freq,length=.13){note(freq,length,.105)}
  function chime(notes){notes.forEach((n,i)=>note(n,.25,.095,'triangle',i*.09))}
  const tune=[76,79,81,0,79,76,72,0,74,76,79,74,71,0,67,0,69,72,76,81,79,76,72,0,74,77,76,74,72,0,67,0];
  const goldTune=[84,83,81,79,76,79,81,84,86,0,83,79,77,74,71,74,76,79,84,88,86,84,81,79,77,81,79,74,72,76,79,0];
  function music(){
   if(!active||!audible||!ac||ac.state!=='running'||document.hidden)return;
   const k=beat++%32,hz=n=>440*2**((n-69)/12);
   if(phase==='end'){if(k%2===0)note(hz([60,64,67,72,67,64,62,55][(k>>1)%8]),.44,.036);return}
   if(phase==='spin'){note(k%2?185:220,.045,.032,'square');if(k%4===0)note(98,.09,.08);return}
   const n=(superWeek?goldTune:tune)[k];
   if(n)note(hz(n),.19,.026,'square');
   if(k%2===0)note(hz([48,43,47,43,45,40,41,43][k>>2]),.23,.095);
   else note(1400,.032,.013,'triangle');
  }
  let bus442,shared442=false,intro442=true;
  function startMusic(){
   if(!audible||!Audio437||!active)return;
   try{
    if(!ac){
     ac=window.lottery442?.context();shared442=!!ac;
     if(!ac)ac=new Audio437();
     bus442=ac.createGain();bus442.connect(ac.destination);
     bus442.gain.setValueAtTime(.08,ac.currentTime);
     bus442.gain.linearRampToValueAtTime(1,ac.currentTime+.8);
    }
    const ready=()=>{
     if(!active||!audible||!ac||ac.state!=='running'||clock)return;
     if(intro442&&phase==='pick'){intro442=false;chime([523,659,784,1047])}
     music();clock=setInterval(music,phase==='spin'?90:superWeek?135:165);
    };
    if(ac.state!=='running')ac.resume().then(ready).catch(()=>{});else ready();
   }catch{}
  }
  function stopMusic(fade=false){
   clearInterval(clock);clock=null;
   if(!ac)return;
   const a=ac,b=bus442,own=!shared442,t=a.currentTime;
   const dispose=()=>{b.disconnect();if(own)a.close().catch(()=>{})};
   if(fade&&a.state==='running'){
    if(!document.hidden)[523,659,784,1047].forEach((n,i)=>note(n,.52,.045,'triangle',i*.085));
    const v=b.gain.value;b.gain.cancelScheduledValues(t);b.gain.setValueAtTime(v,t);
    b.gain.linearRampToValueAtTime(0,t+.8);setTimeout(dispose,850);
   }else dispose();
   ac=bus442=null;
  }
  sound.onclick=()=>{audible=!audible;try{window.localStorage.setItem('takoSound437',audible?'1':'0')}catch{}soundLabel();if(audible){startMusic();chime([523,784])}else stopMusic()};
  d.addEventListener('pointerdown',e=>{if(e.target!==sound)startMusic()},true);
  d.addEventListener('click',e=>{if(e.target!==sound)startMusic()},true);
  soundLabel();

  function face(i){
   const f=document.createElement('div'),img=document.createElement('img');
   f.className='face433';f.dataset.face=i;img.alt='';img.src=cast[i].url;f.append(img);return f;
  }
  function tile(i,action){
   const b=document.createElement(action?'button':'div');b.className='lotTile';
   if(i==null)b.textContent='？';
   else{b.append(face(i));b.setAttribute('aria-label',cast[i].name);b.title=cast[i].name}
   if(action){b.type='button';b.onclick=action}
   return b;
  }
  function paint(){
   guess.replaceChildren();pool.replaceChildren();
   for(let i=0;i<4;i++){
    const t=tile(pick[i],pick[i]!=null?()=>{if(!busy){tone(330);pick.splice(i,1);paint()}}:null);
    if(pick[i]!=null)t.setAttribute('aria-label',cast[pick[i]].name+'を外す');
    guess.append(t);
    const b=tile(i,()=>{if(!busy&&!pick.includes(i)){pick.push(i);tone([523,659,784,1047][pick.length-1],.2);paint()}});
    b.disabled=pick.includes(i);pool.append(b);
   }
   q('.lotPrompt').textContent=pick.length===4?'予想をタップすると外せます':'下の絵柄を好きな順にタップ';
   sub.textContent=pick.length?'選び直す':'おまかせ';
   go.disabled=pick.length!==4;
   status.textContent=pick.length===4?'この順番で勝負するたこ？':'来週は家賃の日！ あと'+(4-pick.length)+'人選ぶたこ！';
  }
  function leave(){
   if(!active)return;
   stopMusic(true);active=false;d.close();d.remove();window.lottery442?.exit();render();next();
  }
  function fail(){phase="end";clearInterval(clock);clock=null;
   status.textContent='保存できませんでした。空き容量を確認して再試行してください。';
   sub.hidden=false;sub.disabled=false;sub.textContent='先に進む';sub.onclick=leave;
   go.disabled=false;go.textContent='再試行';go.onclick=()=>draw(true);
  }
  async function locked(fn){
   return navigator.locks?navigator.locks.request(key,fn):fn();
  }
  async function draw(recover=false){
   busy=true;sub.disabled=true;sub.textContent='予想確定';go.disabled=true;go.textContent='抽選中…';
   pool.querySelectorAll('button').forEach(b=>b.disabled=true);
   try{
    if(!recover){phase='spin';clearInterval(clock);clock=null;startMusic();chime([392,523,784])}
    const r=await locked(()=>{
     const prior=JSON.parse(localStorage.getItem(key));if(prior)return prior;
     const record={pick:[...pick],answer:shuffle()};
     localStorage.setItem(key,JSON.stringify(record));return record;
    });
    if(r.done){leave();return}
    guess.replaceChildren(...r.pick.map(i=>tile(i)));pool.replaceChildren(...r.pick.map(()=>tile()));
    q('.lotPrompt').textContent='抽選結果';status.textContent='左から順に開くたこ！';
    const reduce=recover||matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finalHits=hits(r.pick,r.answer);
    const mode435='';
    const roll435=reduce?1:Math.random();
    const premium=finalHits===4&&(mode435==='rainbow'||(!mode435&&roll435>=.34&&roll435<.54));
    const heroes=['hammer','ink','fortune','paw'];
    const hero=heroes.includes(mode435)?heroes.indexOf(mode435):Math.floor(Math.random()*4);
    const revive435=!reduce&&finalHits>=2&&(heroes.includes(mode435)||mode435==='revive'||mode435==='jack'||(!mode435&&roll435<.34));
    const preview435=revive435?r.pick.slice(1).concat(r.pick[0]):r.answer;
    const wait435=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    async function cut435(words,gold,who=0){
     const layer=document.createElement('div'),band=document.createElement('div'),label=document.createElement('b');
     layer.className='cut435'+(gold?' gold':'');label.textContent=words;status.textContent=words;
     band.append(face(who),label);layer.append(band);d.append(layer);
     band.animate?.([{transform:'translateX(-105%) rotate(-5deg)'},{transform:'translateX(0) rotate(-5deg)'}],{duration:200});
     [392,523,659,gold?1047:784].forEach((n,k)=>setTimeout(()=>tone(n,.22),k*90));
     await wait435(1050);layer.remove();
    }
    if(superWeek&&!recover){
     const melody=[523,659,784,1047,988,784,880,659,587,740,880,1175,1047,784,659,523];
     melody.forEach((n,k)=>setTimeout(()=>tone(n,.18),k*190));
    }
    if(premium&&!reduce){
     d.classList.add('win434');vibrate([45,60,80]);await cut435('虹色！ 全一致確定！',true);
    }else if(!reduce&&!revive435&&(mode435==='chance'||finalHits===4||roll435>.78)){
     await cut435(finalHits===4?'激アツたこ！！':'なんか来そうたこ…！',finalHits===4);
     status.textContent='左から順に開くたこ！';
    }
    if(!reduce)q('.lotPrompt').textContent='抽選中';
    if(!reduce)Array.from(pool.children).forEach((slot,k)=>{
     const strip=document.createElement('div');strip.className='reels433';strip.style.animationDelay=(-k*.13)+'s';
     for(let n=0;n<5;n++){const f=face((n+k)%4);f.style.setProperty('--n',n);strip.append(f)}
     slot.replaceChildren(strip);
    });
    let correct=0;
    for(let i=0;i<4;i++){
     if(!reduce)await new Promise(resolve=>setTimeout(resolve,i===2&&correct===2?1250:570));
     if(!reduce){vibrate(15);note(112,.085,.13,'square')}
     const t=tile(preview435[i]);pool.children[i].replaceWith(t);
     if(!reduce)t.animate?.([{transform:'rotateY(90deg)'},{transform:'rotateY(0)'}],{duration:250});
     if(preview435[i]===r.pick[i]){correct++;t.classList.add('hit');guess.children[i].classList.add('hit');tone(523+correct*120)}else tone(245);
     if(i===1&&correct===2&&!reduce){for(let drum=0;drum<14;drum++)note(125+drum*9,.055,.05,'triangle',drum*.08);vibrate([30,65,30]);d.classList.add('reach433');q('.lotPrompt').textContent='★ リーチ ★';status.textContent='リーチ！ あと2つたこ！';[440,554,659,880].forEach((f,i)=>setTimeout(()=>tone(f,.22),i*160))}
    }
    if(revive435){
     status.textContent='あれれ…そろわないたこ…';await wait435(720);
     await cut435(['ちょっと待ったこ！！','イカ墨で大逆転！','運命のおみくじ！','招きの肉球にゃ！'][hero],true,hero);
     const fx=document.createElement('div');fx.className='magic436 fx'+hero;
     fx.textContent=['💥','', '大吉','🐾'][hero];d.append(fx);
     if(hero===1){
      for(let k=0;k<11;k++){
       const drop=document.createElement('i');drop.style.cssText='left:'+((k*37)%94)+'%;top:'+((k*59)%82)+'%;animation-delay:'+k*30+'ms';fx.append(drop);
      }
     }
     if(hero===2){tone(1175,.5);await wait435(720)}
     if(hero===1)await wait435(450);
     vibrate([35,55,50]);
     q('.lotPrompt').textContent='★ 復活チャンス ★';
     status.textContent='パネルをひっくり返すたこ！';
     correct=0;
     for(let j=0;j<4;j++){
      if(hero===0||hero===3){
       const box=pool.children[j].getBoundingClientRect(),rect=d.getBoundingClientRect();
       fx.style.left=(box.left-rect.left+box.width/2)+'px';fx.style.top=(box.top-rect.top+box.height/2+d.scrollTop)+'px';
       fx.animate?.([{transform:'translate(-50%,-115%) scale(1.3)'},{transform:'translate(-50%,-45%) scale(.8)'},{transform:'translate(-50%,-55%)'}],{duration:290});
      }
      if(hero===0)pool.children[j].animate?.([{transform:'translateY(6px)'},{transform:'translateY(0)'}],{duration:230});
      const before=pool.children[j];before.animate?.([{transform:'rotateX(0)'},{transform:'rotateX(90deg)'}],{duration:140});
      await wait435(140);
      const newTile=tile(r.answer[j]);before.replaceWith(newTile);
      if(r.answer[j]===r.pick[j]){correct++;newTile.classList.add('hit');guess.children[j].classList.add('hit')}
      newTile.animate?.([{transform:'rotateX(-90deg)'},{transform:'rotateX(0)'}],{duration:165});tone(440+130*j,.19);
      await wait435(175);
     }
     fx.remove();
    }
    d.classList.remove('reach433');q('.lotPrompt').textContent='抽選結果';
    phase='end';clearInterval(clock);clock=null;
    for(let k=0;k<4;k++){
     const match=r.pick[k]===r.answer[k];
     for(const box of [guess.children[k],pool.children[k]]){
      box.classList.toggle('hit',match);
      box.classList.toggle('miss438',!match);
      box.setAttribute('aria-label',(k+1)+'番目 '+box.title+(match?' 一致':' 不一致'));
     }
    }
    const amount=prizes[hits(r.pick,r.answer)]*(superWeek?2:1);
    const result=await locked(()=>{
     if(state.sponsorCareerId!==career||state.day!==day)throw Error();
     const grant=sponsorGrant('takoLoto',day,amount);
     if(grant.error)throw Error();
     return grant;
    });
    save();
    status.textContent=correct===4?'大当たり！ 全部そろったたこ！':correct?correct+'つ一致！ やったたこ！':'参加賞をどうぞたこ！';
    if(!recover)chime([[330,392],[523,659,784],[523,659,784,1047],[],[523,659,784,1047,1319,1568]][correct]);
    const rule440=q('.rule437'),payout440=document.createElement('span');
    const copy440=document.createElement('span');copy440.style.visibility='hidden';
    copy440.append(...rule440.childNodes);rule440.append(copy440);
    payout440.className='payout440';payout440.setAttribute('role','status');
    payout440.textContent=(correct?correct+'個一致':'参加賞')+'　'+(result.duplicate?'受取済み　':'+')+money(amount)+' OCTO';
    rule440.append(payout440);
    q('.lotPrizes').classList.add('settled440');
    if(!recover)startMusic();
    q('.pay437').children[[4,2,1,0].indexOf(correct)].classList.add('paid440');
    sub.textContent='抽選終了';
    if(!recover)vibrate(correct===4?[70,55,80,55,150]:correct===2?[40,60,55]:25);
    if(correct===4)d.classList.add('win434');
    if(correct===4&&!reduce&&typeof d.animate==='function'){

     for(let i=0;i<32;i++){
      const c=document.createElement('i');c.className='lotCoin';c.textContent='★';if(i%2){c.style.cssText='width:7px;height:13px;border-radius:1px;background:#ffeb74';c.textContent=''}c.style.left=Math.random()*94+'%';d.append(c);
      c.animate([{transform:'translateY(-30px)'},{transform:'translateY('+d.scrollHeight+'px) rotateY(720deg)'}],{duration:1350,delay:i*38}).onfinish=()=>c.remove();
     }
    }
    go.disabled=false;go.textContent='育成に戻る ▶';go.onclick=()=>{try{localStorage.setItem(key,JSON.stringify({...r,done:true}))}catch{}leave()};
   }catch{fail()}
  }
  sub.onclick=()=>{chime(pick.length?[494,330]:[523,659,784,1047]);pick=pick.length?[]:shuffle();paint()};
  go.onclick=()=>{if(!busy&&pick.length===4)draw()};
  window.lottery442?.enter();
  if(old)draw(true);else{paint();startMusic()}
  return true;
 }
 return run;
})();
function triggerWeeklyEvent(){
 if(state.evicted||state.careerEnded)return;
 sponsorInit();if(state.sponsorOfferStart&&state.sponsorOfferStart<=72){sponsorOffer();return;}
 if(takoLoto432(triggerWeeklyEvent))return;
 if(RENT_WEEKS.includes(state.day)&&!state.rentPaidWeeks.includes(state.day)){rentEvent();return;}
 if(SPONSOR_WEEKS.includes(state.day)){if(!state.eventDone)sponsorPayment();return;}
 if(RACE_WEEKS.includes(state.day)){raceEvent();return;}
 if(fatigueActive()||RENT_WEEKS.includes(state.day))return;
 if(CARD_EVENT_WEEKS.includes(state.day))cardEvent();
 else if(PACK_EVENT_WEEKS.includes(state.day))packPurchaseEvent();
 else if(fixed[state.day])eventPopup();
 else if(state.awakeToday&&!state.awakeSeen)showAwakening();
 else if(state.day>2&&state.day%4===3&&!state.eventDone)personalEvent();
}
function rentEvent(){
 if(state.evicted||state.rentPaidWeeks.includes(state.day))return;
 const room=ROOMS.find(x=>x.id===state.roomId),rank=room?.rarity||'N',rent=RENT[rank],canPay=state.octo>=rent;
 state.eventPending=true;save();
 open('🏠 家賃支払い WEEK '+state.day,'<div class="rentBill"><div class="rentIcon">🏠</div><h3>'+rank+'ランクのお部屋</h3><p>4週間分の家賃の支払日です</p><strong>'+rent.toLocaleString()+' OCTO</strong><p>所持：<i class="octo413" aria-hidden="true"></i>'+state.octo.toLocaleString()+' OCTO</p><p class="rentWarning">'+(canPay?'支払うと育成を続けられます':'⚠️ 所持OCTOが足りません。退去となります。')+'</p></div><button class="option nextWeekBtn" id="rentAction">'+(canPay?'<i class="octo413" aria-hidden="true"></i> 家賃を支払う':'🏚️ 退去する')+'</button>');
 $('closePanel').style.display='none';
 $('rentAction').onclick=()=>{
  state.rentPaidWeeks.push(state.day);
  if(canPay){state.octo-=rent;state.eventPending=false;state.log.unshift('WEEK '+state.day+' 家賃 '+rent+' OCTO 支払い');save();close();render();
   // 防衛戦週は家賃支払い後に防衛戦へ。
   if(RACE_WEEKS.includes(state.day)&&!state.eventDone)raceEvent();
  }else{state.evicted=true;state.eventPending=false;state.done=true;state.log.unshift('WEEK '+state.day+' 家賃未払いで退去・育成終了');save();render();
   open('🏚️ 強制退去！','<div class="rentBill"><div class="rentIcon">📦</div><h3>家賃が払えなかった！</h3><p>家賃 '+rent.toLocaleString()+' OCTO ／ 所持 '+state.octo.toLocaleString()+' OCTO</p><p>ここで育成終了です。</p></div><button class="option" id="evictionDone">結果を確認する</button>');$('closePanel').style.display='none';$('evictionDone').onclick=()=>{close();stats()};
  }
 };
}

// Town card collection: a paid pack is committed exactly once with its receipt in the same book write.
// Old career snapshots use per-card high-water counts; loading an earlier week never reverses town ownership.
const CHRONICLE_CARD_BOOK_KEY='tf_v1_book';
const CHRONICLE_CARD_MASTER=new Map(CARDS.map(c=>[c.id,c]));
function chronicleBookCount(v){const n=Number(v&&typeof v==='object'?(v.count??v.owned??v.qty??1):v);return Number.isSafeInteger(n)&&n>0?n:0;}
function chronicleBookObject(v){return !!v&&typeof v==='object'&&!Array.isArray(v);}
function chronicleBookRead(){
 const raw=localStorage.getItem(CHRONICLE_CARD_BOOK_KEY);
 const b=raw===null?{ver:1,got:{}}:JSON.parse(raw);
 if(!chronicleBookObject(b)||(!chronicleBookObject(b.got)&&!Array.isArray(b.got)))throw Error('図鑑の保存形式を確認できません。');
 // Preserve every unrelated card and all other book metadata. Normalize old array format without losing counts.
 if(Array.isArray(b.got)){const got=Object.create(null);for(const c of b.got){if(!c||typeof c!=='object'||!c.id)throw Error('図鑑のカード情報を確認できません。');const id=String(c.id),old=got[id];got[id]=old?{...old,...c,count:chronicleBookCount(old)+chronicleBookCount(c)}:{...c,count:chronicleBookCount(c)};}b.got=got;}
 if(b.chronicleCardsV1==null)b.chronicleCardsV1={receipts:{},legacy:{}};
 const l=b.chronicleCardsV1;
 if(!chronicleBookObject(l)||!chronicleBookObject(l.receipts)||!chronicleBookObject(l.legacy))throw Error('カードの登録履歴を確認できません。');
 return b;
}
function chronicleBookAdd(b,id,n){
 const c=CHRONICLE_CARD_MASTER.get(id);if(!c||!Number.isSafeInteger(n)||n<=0)throw Error('カード情報が不正です。');
 const key=Object.prototype.hasOwnProperty.call(b.got,id)?id:Object.keys(b.got).find(k=>b.got[k]?.id===id)||id;
 const old=b.got[key],base=chronicleBookObject(old)?old:{},now=Date.now(),count=chronicleBookCount(old)+n;
 b.got[key]={...base,id,name:base.name||c.name,img:base.img||c.img,rarity:c.rarity,tier:c.rarity,count,firstAt:base.firstAt||base.at||now,lastAt:now};
}
function chronicleBookCareerKey(c){
 const id=c.sponsorCareerId||c.careerId||localStorage.getItem('test18_sponsor_legacy_'+String(c.characterId||'none')+'_'+String(c.roomId));
 return 'career:'+String(id||('legacy:'+String(c.characterId||'none')+':'+String(c.roomId||'none')));
}
function chronicleBookReceipt(){return 'pack:'+ (globalThis.crypto?.randomUUID?.()||sponsorNewId()+'-'+sponsorNewId());}
function chronicleBookSyncSnapshot(c){
 if(!c||!chronicleBookObject(c.cards))return 0;
 const p=c.pendingTakoyakiPack,receipt=p?.bookReceipt;
 const legacy=c.chronicleBookVersion!==1;
 if(!legacy&&!receipt)return 0;
 const b=chronicleBookRead(),l=b.chronicleCardsV1;let added=0,changed=false;
 if(legacy){
  const key=chronicleBookCareerKey(c),seen=Object.prototype.hasOwnProperty.call(l.legacy,key)?l.legacy[key]:{};
  if(!chronicleBookObject(seen))throw Error('旧カードの登録履歴が不正です。');
  const next={...seen};
  for(const [id,n0] of Object.entries(c.cards)){if(!CHRONICLE_CARD_MASTER.has(id))continue;const n=chronicleBookCount(n0),old=chronicleBookCount(seen[id]);if(n>old){chronicleBookAdd(b,id,n-old);next[id]=n;added+=n-old;changed=true;}}
  if(changed)l.legacy[key]=next;
 }
 if(receipt){
  if(typeof receipt!=='string'||!/^pack:[a-z0-9-]{10,150}$/i.test(receipt)||!Array.isArray(p.items)||p.items.length!==3||p.items.some(x=>!CHRONICLE_CARD_MASTER.has(x?.id)))throw Error('購入済みパックの情報を確認できません。');
  if(!Object.prototype.hasOwnProperty.call(l.receipts,receipt)){
   // A receipt is one pack, not the cumulative career count shown on the reveal screen.
   for(const item of p.items)chronicleBookAdd(b,item.id,1);
   l.receipts[receipt]=Date.now();added+=3;changed=true;
  }
 }
 if(changed)localStorage.setItem(CHRONICLE_CARD_BOOK_KEY,JSON.stringify(b));
 c.chronicleBookVersion=1;return added;
}
function chronicleBookSyncSaved(){
 let added=0;
 // Read the latest saved current, manual and previous career. Same-career copies merge by maximum, not sum.
 for(const k of [MANUAL_SAVE_KEY,'test18_chronicle_previous_career_v1']){
  const raw=localStorage.getItem(k);if(!raw)continue;let c;try{c=JSON.parse(raw)}catch(_){continue}
  added+=chronicleBookSyncSnapshot(c);
 }
 added+=chronicleBookSyncSnapshot(state);
 return added;
}
function chronicleBookEnsure(c=state){try{chronicleBookSyncSnapshot(c);return true;}catch(e){console.warn('Chronicle card collection sync:',e);return false;}}
function chronicleBookRetry(p){
 open('📚 図鑑への登録を再試行','<div class="notice">パックは購入済みです。カードを共通図鑑に登録できませんでした。再試行してもOCTOは消費されません。ブラウザの保存設定・空き容量を確認してください。</div><button class="option" id="retryBookSync">図鑑への登録を再試行する</button>');
 $('closePanel').style.display='none';
 $('retryBookSync').onclick=()=>{if(pendingTakoyakiPack()===p)showTakoyakiPackOpening();};
}

function pendingTakoyakiPack(){const p=state.pendingTakoyakiPack;return p&&p.week===state.day&&Array.isArray(p.items)&&p.items.length===3?p:null;}
function recoverPurchasedPack(){
 const p=pendingTakoyakiPack();if(!p)return false;
 state.eventPending=true;
 if(!p.openingVersion){p.stackSeen=!!p.opened;p.openingVersion=124;}
 save();showTakoyakiPackOpening();return true;
}
function finishTakoyakiPackOpening(p){
 if(pendingTakoyakiPack()!==p)return;
 state.eventDone=true;state.eventPending=false;delete state.pendingTakoyakiPack;
 state.log.unshift('WEEK '+state.day+' 第2弾トレカ1パック購入（500 OCTO）');
 save();close();render();msg('新しいカードを3枚手に入れた！ 共通図鑑にも登録したよ！');
}
function showTakoyakiPackOpening(){
 const p=pendingTakoyakiPack();if(!p)return;
 if(!chronicleBookEnsure()){chronicleBookRetry(p);return;}
 save();
 const engine=window.TakoyakiPackOpening;
 const fallback=()=>{if(pendingTakoyakiPack()!==p)return;if(p.done){finishTakoyakiPackOpening(p);return;}p.opened=true;save();revealTakoyakiPack();};
 if(!engine||typeof engine.mount!=='function'){fallback();return;}
 p.index=Math.max(0,Math.min(2,Math.floor(Number(p.index)||0)));
 const cards=p.items.map(item=>{const c=CARDS.find(x=>x.id===item.id);return {id:item.id,name:c?c.name:item.id,rarity:c?c.rarity:'',img:c?cardActualImage(c):'',count:item.count};});
 open('🎴 第2弾トレカ パック開封','<div id="takoyakiPackOpening"></div>');
 $('closePanel').style.display='none';
 const host=$('takoyakiPackOpening');
 try{
  engine.mount(host,{receipt:p,cards,onSave:save,onDone:()=>finishTakoyakiPackOpening(p),
   isValid:()=>pendingTakoyakiPack()===p&&host.isConnected,
   onImageSetup:c=>{const u=prompt(c.id+' の公開画像URLを入力');if(!u||!/^https?:\/\//.test(u))return '';try{let m={};try{m=JSON.parse(localStorage.getItem(CARD_IMAGE_KEY)||'{}')||{}}catch(_){}m[c.id]=u;localStorage.setItem(CARD_IMAGE_KEY,JSON.stringify(m));return u;}catch(_){return '';}}
  });
 }catch(e){console.error('Pack opening animation failed',e);fallback();}
}
function revealTakoyakiPack(){
 const p=pendingTakoyakiPack();if(!p||!p.opened)return;
 const ix=Math.max(0,Math.min(2,Math.floor(Number(p.index)||0))),item=p.items[ix],c=CARDS.find(x=>x.id===item.id);
 const safe=escapeCardText;
 const body=c?'<div class="revealcard '+safe(c.rarity)+'"><div class="rarityflash">'+safe(c.rarity)+'</div><img id="cardImg" alt="'+safe(c.name)+'" src="'+safe(cardActualImage(c))+'"><div class="fallback" id="cardFallback" hidden></div></div><div class="revealname"><b>'+(item.count>1?'ダブり ×'+item.count:'✨ NEW!')+'</b><h3>'+safe(c.name)+'</h3><p>'+safe(c.id)+' / '+safe(c.rarity)+'</p></div>':'<p class="notice">'+safe(item.id)+' を獲得しました。</p>';
 open('🎴 '+(ix+1)+' / 3 枚目',body+'<button class="option gachaGo" id="revealNext">'+(ix===2?'開封結果を閉じる':'次のカードをめくる ▶')+'</button>');
 $('closePanel').style.display='none';
 if(c){
  const img=$('cardImg'),fallback=$('cardFallback');
  const missing=()=>{img.style.display='none';fallback.hidden=false;fallback.innerHTML='🖼️ 画像未登録<br><small>'+safe(c.id)+'<br>'+safe(c.name)+'</small><button class="cardImageSetup" id="setCardImage">画像URLを設定</button>';$('setCardImage').onclick=()=>{const u=prompt(c.id+' の公開画像URLを入力');if(u&&/^https?:\/\//.test(u)){let m={};try{m=JSON.parse(localStorage.getItem(CARD_IMAGE_KEY)||'{}')}catch(_){}m[c.id]=u;localStorage.setItem(CARD_IMAGE_KEY,JSON.stringify(m));img.style.display='block';fallback.hidden=true;img.src=u;}};};
  img.onerror=missing;if(!cardActualImage(c)||(img.complete&&!img.naturalWidth))missing();
 }
 $('revealNext').onclick=()=>{if(pendingTakoyakiPack()!==p||p.index!==ix)return;if(ix<2){p.index=ix+1;save();revealTakoyakiPack();return;}state.eventDone=true;state.eventPending=false;delete state.pendingTakoyakiPack;state.log.unshift('WEEK '+state.day+' 第2弾トレカ1パック購入（500 OCTO）');save();close();render();msg('新しいカードを3枚手に入れた！ 共通図鑑にも登録したよ！');};
}


function drawTakoyakiPack(rng=Math.random){
 const rarities=['N','R','SR','UR','LR','SA'];
 const pools=Object.fromEntries(rarities.map(r=>[r,CARDS.filter(c=>c.rarity===r)]));
 if(Object.values(pools).some(pool=>!pool.length))return null;
 function pick(r){const pool=pools[r];return pool[Math.floor(rng()*pool.length)];}
 // Exactly N,N,R or N,(N/R),SR+; retain 5% hologram chance and the previous SR rate.
 const roll=rng();
 let third='R';
 if(roll<.05){const high=rng();third=high<.75?'UR':high<.925?'LR':'SA';}
 else if(roll<.05+.95*9/96)third='SR';
 const second=third==='R'?'N':rng()<.5?'N':'R';
 return [pick('N'),pick(second),pick(third)];
}

function packPurchaseEvent(){
 if(recoverPurchasedPack())return;
 if(state.eventDone||fatigueActive())return;
 state.eventPending=true;save();
 const visit=PACK_EVENT_WEEKS.indexOf(state.day)+1;
 open('🛍️ 第2弾トレカ購入 第'+visit+'回','<div class="notice">🎴 たこ焼きトレカ第2弾<br>1パック500 OCTO・カード3枚入り<br>入手したカードは街の図鑑にも登録されます。</div><div class="packStage"><img class="packRealImage" src="'+escapeCardText(window.TakoyakiPackOpening?.image||'https://ul.h3z.jp/cAwD4qlr.png')+'" alt="たこ焼きトレカ第2弾パック"></div><p>所持：<i class="octo413" aria-hidden="true"></i>'+state.octo.toLocaleString()+' OCTO</p><button class="option gachaGo" id="buy"><i class="octo413" aria-hidden="true"></i> 500 OCTOで1パック購入！</button><button class="option" id="skipPack">今回は買わない</button>');
 $('closePanel').style.display='none';
 $('buy').disabled=state.octo<500;
 $('skipPack').onclick=()=>{state.eventDone=true;state.eventPending=false;state.log.unshift('WEEK '+state.day+' 第2弾トレカ購入を見送った');save();close();render();msg('今回は購入を見送った！')};
 $('buy').onclick=()=>{
 if(pendingTakoyakiPack()){recoverPurchasedPack();return;}
 if(state.eventDone||state.octo<500)return;
 try{chronicleBookRead();if(!chronicleBookEnsure())throw Error('sync');}catch(e){alert('共通図鑑に保存できません。ブラウザの保存設定をご確認ください。購入は行われていません。');return;}
 const button=$('buy');button.disabled=true;
 const picks=drawTakoyakiPack();
 if(!picks){button.disabled=false;alert('カード情報を読み込めませんでした。');return;}
 const previousOcto=state.octo,previousCards=state.cards,previousPending=state.eventPending;
 const cards={...previousCards};
 const items=picks.map(c=>{const count=(Number(cards[c.id])||0)+1;cards[c.id]=count;return {id:c.id,count};});
 let charged=false;
 try{
  state.octo=previousOcto-500;charged=true;
  state.cards=cards;state.pendingTakoyakiPack={week:state.day,items,bookReceipt:chronicleBookReceipt(),opened:false,index:0,openingVersion:180,stackSeen:false};state.eventPending=true;
  localStorage.setItem(KEY,JSON.stringify(state));
 }catch(e){
  state.cards=previousCards;delete state.pendingTakoyakiPack;state.eventPending=previousPending;
  if(charged){try{state.octo=previousOcto;}catch(_){}}
  button.disabled=false;alert('購入を保存できませんでした。ブラウザの保存設定をご確認ください。');return;
 }
 save();showTakoyakiPackOpening();
 };
}


const SPONSORS=[
{id:'local',brand:'TAKO',name:'地元のたこ焼き屋',pay:2000,bonus:1000,focus:'guts',gain:60,wins:0,min:0,color:'#d1a567'},
{id:'street',brand:'街',name:'タコ民商店街',pay:3500,bonus:1500,focus:'stamina',gain:100,wins:0,min:0,color:'#b6cb9b'},
{id:'cards',brand:'TC',name:'たこ焼きトレカショップ',pay:5000,bonus:2500,focus:'tech',gain:120,wins:1,min:120,color:'#b6afd0'},
{id:'food',brand:'FOOD',name:'たこ焼き食品メーカー',pay:7500,bonus:4000,focus:'power',gain:150,wins:2,min:200,color:'#dfb19c'},
{id:'jet',brand:'JET',name:'大手JET開発企業',pay:10000,bonus:6000,focus:'speed',gain:180,wins:3,min:300,color:'#a9cbd4'}];
const SPONSOR_LEDGER_KEY='test18_sponsor_payouts_v1';
function sponsorNewId(){return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);}
function sponsorPeriodStart(){
 if(state.setup!=='ready'||state.evicted||state.careerEnded)return null;
 const day=Number(state.day);if(!Number.isInteger(day)||day<1||day>72)return null;
 const wins=(state.raceResults||[]).filter(r=>r.mode==='JET RUSH スコアアタック'&&RACE_WEEKS.includes(Number(r.week))&&Number(r.week)<72&&Number(r.week)<=day&&(r.passed===true||(r.passed==null&&r.place===1)));
 const last=wins.reduce((n,r)=>Math.max(n,Number(r.week)),0);
 if(last&&day<=last+12)return last+1;
 if(day<=12)return 1;
 return null;
}
function sponsorWasSkipped(start){
 if(state.sponsorDecisions?.[start]==='skipped')return true;
 if(state.sponsorDecisions?.[start]==='signed')return false;
 const low=start===1?1:start-1,end=sponsorContractEnd(start);
 return (state.log||[]).some(line=>{const m=/^WEEK (\d+) スポンサー契約を見送り$/.exec(String(line));return m&&Number(m[1])>=low&&Number(m[1])<=end;});
}
function sponsorRemember(start,decision){state.sponsorDecisions={...(state.sponsorDecisions||{}),[start]:decision};}
function sponsorInit(){
 if(!state.sponsorCareerId){
 const k='test18_sponsor_legacy_'+String(state.characterId||'none')+'_'+String(state.roomId);try{state.sponsorCareerId=localStorage.getItem(k)||sponsorNewId();localStorage.setItem(k,state.sponsorCareerId)}catch(e){state.sponsorCareerId=sponsorNewId()}}
 if(!Object.prototype.hasOwnProperty.call(state,'sponsorContract'))state.sponsorContract=null;
 if(!Object.prototype.hasOwnProperty.call(state,'sponsorOfferStart'))state.sponsorOfferStart=state.day%12===0&&state.eventDone?state.day+1:state.day;
 if(!Array.isArray(state.sponsorPaidWeeks))state.sponsorPaidWeeks=[];
 if(!Array.isArray(state.sponsorSettledWeeks))state.sponsorSettledWeeks=[];
 const period=sponsorPeriodStart();
 if(period&&state.sponsorContract&&Number(state.sponsorContract.end)<state.day){state.sponsorContract=null;}
 if(period&&!state.sponsorContract&&!state.sponsorOfferStart&&!sponsorWasSkipped(period))state.sponsorOfferStart=period;
}
function sponsorCurrent(){return SPONSORS.find(x=>x.id===state.sponsorContract?.id)||null;}
function sponsorEligible(sp){return (state.raceWins||0)>=sp.wins&&(Number(state.stats[sp.focus])||0)>=sp.min;}
function sponsorAmount(n){return Number(n||0).toLocaleString('ja-JP');}
function sponsorGain(sp){return Math.max(0,(Number(state.stats[sp.focus])||0)-(Number(state.sponsorContract?.baseline)||0));}
function sponsorContractEnd(start){return Math.min(72,Math.ceil(start/12)*12);}
function sponsorGrant(kind,week,amount){
 let ledger={};try{ledger=JSON.parse(localStorage.getItem(SPONSOR_LEDGER_KEY)||'{}')||{}}catch(e){}
 const key=state.sponsorCareerId+':'+kind+':'+week;
 if(Object.prototype.hasOwnProperty.call(ledger,key))return {credited:0,duplicate:true};
 ledger[key]=amount;try{localStorage.setItem(SPONSOR_LEDGER_KEY,JSON.stringify(ledger))}catch(e){return {credited:0,error:true};}
 state.octo+=amount;return {credited:amount,duplicate:false};
}
function sponsorLogo(sp){return '<div class="sponsorLogo" style="background:'+sp.color+'">'+sp.brand+'</div>'}
function sponsorArtURL(sp){const url=sp&&window.TAKOMIN_SPONSOR_ART?.[sp.id];return typeof url==='string'&&url.startsWith('data:image/webp;base64,')?url:'';}
function sponsorPortrait(sp,kind='banner'){const url=sponsorArtURL(sp);if(!url)return sponsorLogo(sp);return '<div class="sponsorPicture sponsorPicture--'+kind+'"><img src="'+url+'" alt="'+sp.name+'" decoding="async"></div>';}
function sponsorBadge(sp){const url=sponsorArtURL(sp);return url?'<span class="sponsorHudBadge sponsorHudBadgeArt"><img src="'+url+'" alt="" decoding="async"></span>':'<span class="sponsorHudBadge" style="background:'+sp.color+'">'+sp.brand+'</span>';}

function sponsorHUD(){const b=$('sponsorInfo');if(!b)return;b.hidden=state.setup!=='ready';const sp=state.setup==='ready'?sponsorCurrent():null;b.disabled=state.eventPending;if(!sp){b.innerHTML='<span class="sponsorHudTop"><span class="sponsorHudBadge">🤝</span><span class="sponsorHudName"><small>スポンサー</small><b>未契約</b></span><span class="sponsorHudMoney">'+(sponsorPeriodStart()?'契約する ›':'詳細 ›')+'</span></span>';return;}const g=sponsorGain(sp),done=g>=sp.gain,c=state.sponsorContract;b.innerHTML='<span class="sponsorHudTop">'+sponsorBadge(sp)+'<span class="sponsorHudName"><small>契約中のスポンサー</small><b>'+sp.name+'</b></span><span class="sponsorHudMoney"><b>'+sponsorAmount(sp.pay)+'</b><small>OCTO / 4週 ›</small></span></span><span class="sponsorHudMission"><span>ミッション：'+STAT_NAMES[sp.focus]+' +'+sp.gain+'</span><b>'+(done?'達成！ ': '')+g+' / '+sp.gain+'</b></span><span class="sponsorHudTrack"><i style="width:'+Math.min(100,g/sp.gain*100)+'%"></i></span><span class="sponsorHudEnd">契約期限 WEEK '+c.end+' ・ 達成ボーナス '+sponsorAmount(sp.bonus)+' OCTO</span>';}
function sponsorMission(sp){const g=sponsorGain(sp);return '<div class="sponsorMission"><b>'+STAT_NAMES[sp.focus]+' +'+sp.gain+' のミッション</b><div class="sponsorProgress"><i style="width:'+Math.min(100,g/sp.gain*100)+'%"></i></div><p>'+g+' / '+sp.gain+' ｜ 達成ボーナス '+sponsorAmount(sp.bonus)+' OCTO</p></div>'}
function sponsorInfo(){if(state.eventPending)return;sponsorInit();const sp=sponsorCurrent();if(!sp){const start=sponsorPeriodStart();if(start){open('🤝 スポンサー','<p>現在は未契約です。次の防衛戦までのスポンサーを選べます。</p><button class="option gachaGo" id="sponsorReopen">🤝 スポンサーを選ぶ ▶</button><p class="sub">契約成立後の支援金から受け取れます。過去の支援金はさかのぼって加算されません。</p>');$('sponsorReopen').onclick=()=>sponsorOffer(start);}else open('🤝 スポンサー','<p>現在は未契約です。次の防衛戦終了後に契約を検討できます。</p>');return;}const c=state.sponsorContract;open('🤝 スポンサー情報','<div class="sponsorHero"><small>CURRENT SPONSOR</small><div class="sponsorCenter">'+sponsorPortrait(sp)+'</div><h3>'+sp.name+'</h3><strong>'+sponsorAmount(sp.pay)+' OCTO</strong><p>4週間ごとの支援金 ／ WEEK '+c.start+'〜'+c.end+'</p></div>'+sponsorMission(sp));}
function sponsorOffer(start=state.sponsorOfferStart){
 if(state.setup!=='ready'||state.evicted||state.careerEnded||!start||start>72||sponsorCurrent())return;
 state.sponsorOfferStart=start;state.eventPending=true;save();render();let chosen=null;const end=sponsorContractEnd(start);
 const options=SPONSORS.map(sp=>{const ok=sponsorEligible(sp);return '<button type="button" class="sponsorOffer '+(ok?'':'locked')+'" data-sponsor="'+sp.id+'" '+(ok?'':'disabled')+'>'+sponsorPortrait(sp,'offer')+'<div><b>'+sp.name+'</b><strong>'+sponsorAmount(sp.pay)+' OCTO <small>/ 4週</small></strong><span>'+(ok?STAT_NAMES[sp.focus]+' +'+sp.gain+' で追加 '+sponsorAmount(sp.bonus):'解放：防衛成功 '+sp.wins+'回 ＋ '+STAT_NAMES[sp.focus]+' '+sp.min+'以上')+'</span></div><em>'+(ok?'契約可':'未解放')+'</em></button>'}).join('');
 open('🤝 スポンサーオファー','<div class="sponsorHero"><small>NEW SPONSOR OFFER</small><h3>活動を応援したい企業が現れた！</h3><p>契約期間 WEEK '+start+'〜'+end+'<br>支援金は4週ごと・体力消費なし</p></div><div class="sponsorOffers">'+options+'</div><p class="sub">ミッション未達でも返還なし。防衛成功とミッション達成で追加ボーナス。</p><button class="option gachaGo" id="sponsorSign" disabled>契約先を選んでください</button><button class="option" id="sponsorSkip">契約せずに進む</button>');$('closePanel').style.display='none';
 document.querySelectorAll('[data-sponsor]').forEach(b=>b.onclick=()=>{chosen=SPONSORS.find(sp=>sp.id===b.dataset.sponsor);if(!chosen||!sponsorEligible(chosen))return;document.querySelectorAll('[data-sponsor]').forEach(x=>x.classList.toggle('selected',x===b));$('sponsorSign').disabled=false;$('sponsorSign').textContent=chosen.name+' と契約する ▶';});
 function after(){state.eventPending=false;save();close();render();resumeWeeklyEvents();}
 $('sponsorSign').onclick=()=>{if(!chosen||!sponsorEligible(chosen))return;state.sponsorContract={id:chosen.id,start:Math.max(start,state.day),end,baseline:Number(state.stats[chosen.focus])||0};sponsorRemember(start,'signed');state.sponsorOfferStart=null;state.log.unshift('WEEK '+state.day+' スポンサー契約：'+chosen.name);state.eventPending=false;save();render();open('🤝 契約成立！','<div class="sponsorHero"><small>CONTRACT SIGNED</small><div class="sponsorCenter">'+sponsorPortrait(chosen)+'</div><h3>スポンサー契約成立!!</h3><p>'+chosen.name+'</p><strong>'+sponsorAmount(chosen.pay)+' OCTO</strong><p>4週間ごとの活動支援金</p></div>'+sponsorMission(chosen)+'<button class="option gachaGo" id="sponsorAccepted">育成を続ける ▶</button>');$('closePanel').style.display='none';$('sponsorAccepted').onclick=after;};
 $('sponsorSkip').onclick=()=>{if(!confirm('スポンサー契約を見送りますか？ 今の契約期間中はスポンサー詳細から再選択できます。'))return;sponsorRemember(start,'skipped');state.sponsorContract=null;state.sponsorOfferStart=null;state.log.unshift('WEEK '+state.day+' スポンサー契約を見送り');after();};
}
function sponsorPayment(){
 if(state.setup!=='ready'||state.evicted||state.careerEnded||!SPONSOR_WEEKS.includes(state.day)||state.eventDone)return;
 sponsorInit();const week=state.day;
 if(state.sponsorPaidWeeks.includes(week)||state.workedWeek===week){state.eventDone=true;state.eventPending=false;save();close();render();return;}
 const sp=sponsorCurrent(),c=state.sponsorContract,amount=sp&&week>=c.start&&week<=c.end?sp.pay:0,grant=sponsorGrant('pay',week,amount);
 if(grant.error){state.eventPending=true;save();open('支援金の保存に失敗','<p>ブラウザの保存設定を確認してください。</p><button class="option" id="sponsorRetryPay">再試行</button>');$('closePanel').style.display='none';$('sponsorRetryPay').onclick=sponsorPayment;return;}
 state.sponsorPaidWeeks.push(week);state.eventDone=true;state.eventPending=false;state.log.unshift('WEEK '+week+' スポンサー支援金 +'+sponsorAmount(grant.credited)+(grant.duplicate?'（受取済み）':''));save();render();
 if(!amount&&!grant.duplicate){close();return;}
 open('<i class="octo413" aria-hidden="true"></i> スポンサー支援金','<div class="sponsorHero"><small>SUPPORT PAYMENT</small>'+(sp?'<div class="sponsorCenter">'+sponsorPortrait(sp)+'</div><h3>'+sp.name+'</h3>':'<h3>スポンサー支援金</h3>')+'<strong>+'+sponsorAmount(grant.credited)+' OCTO</strong><p>'+(grant.duplicate?'受取済みの支援金です。':'活動支援金が届きました！')+'<br>体力消費なし</p></div><button class="option gachaGo" id="sponsorPayDone">育成ルームに戻る ▶</button>');$('panel').classList.add('sponsorPaymentPanel');$('closePanel').style.display='none';$('sponsorPayDone').onclick=()=>{close();render()};
}
function sponsorSettle(passed,ending){
 sponsorInit();const sp=sponsorCurrent(),c=state.sponsorContract;let html='';
 if(sp&&c&&c.end===state.day&&!state.sponsorSettledWeeks.includes(state.day)){
 const gain=sponsorGain(sp),achieved=passed&&gain>=sp.gain,grant=sponsorGrant('bonus',state.day,achieved?sp.bonus:0);
 state.sponsorSettledWeeks.push(state.day);state.log.unshift('WEEK '+state.day+' 契約ミッション '+(achieved?'達成':'未達')+' / OCTO +'+sponsorAmount(grant.credited));
 html='<div class="sponsorMission"><b>'+sp.name+' 契約結果</b><p>'+STAT_NAMES[sp.focus]+' '+gain+' / '+sp.gain+'</p><strong>'+(achieved?'ミッション達成！':'ミッション未達')+'</strong><p>追加報酬 +'+sponsorAmount(grant.credited)+' OCTO'+(grant.duplicate?'（受取済み）':grant.error?'（保存失敗）':'')+'</p><small>支援金の返還なし</small></div>';
 }
 state.sponsorContract=null;state.sponsorOfferStart=passed&&!ending?state.day+1:null;return html;
}
function resumeWeeklyEvents(){
 if(recoverPurchasedPack())return;
 if(state.setup!=='ready'||!state.characterId||state.evicted)return;if(state.careerEnded){if(state.jetEndingPending)showJETFailureEnding();return;}sponsorInit();
 if(pendingKeySearch()){eventPopup();return;}
 if(state.sponsorOfferStart&&state.sponsorOfferStart<=72){sponsorOffer();return;}
 if(takoLoto432(resumeWeeklyEvents))return;
 if(RENT_WEEKS.includes(state.day)&&!state.rentPaidWeeks.includes(state.day)){rentEvent();return;}
 if(SPONSOR_WEEKS.includes(state.day)&&!state.eventDone){sponsorPayment();return;}
 if(RACE_WEEKS.includes(state.day)&&!state.eventDone){raceEvent();return;}
 if(fatigueActive())return;
 if(CARD_EVENT_WEEKS.includes(state.day)&&!state.eventDone){cardEvent();return;}
 if(PACK_EVENT_WEEKS.includes(state.day)&&!state.eventDone){packPurchaseEvent();return;}
 if(state.awakeToday&&!state.awakeSeen&&!state.eventPending){showAwakening();return;}
 if(!state.eventDone&&!RENT_WEEKS.includes(state.day)&&(state.eventPending||fixed[state.day]||roomVisitTicket455()))eventPopup();
}
const FOOD_MENU=[
 {name:'おにぎり',img:'./meal-onigiri-v372.png',icon:'🍙',price:500,heal:10,desc:'手軽にエネルギー補給'},
 {name:'焼きそば',img:'./meal-yakisoba-v372.png',icon:'🍜',price:1000,heal:15,desc:'香ばしいソースで元気をチャージ'},
 {name:'特製お弁当',img:'./meal-bento-v372.png',icon:'🍱',price:1800,heal:20,desc:'栄養バランスばっちり'},
 {name:'豪華海鮮丼',img:'./meal-seafood-v372.png',icon:'🍣',price:3000,heal:25,desc:'今日はちょっと贅沢に！'}
];
/* Gift inventory is separate from the regular weekly meal. */
function bentoEligible(){return state.setup==='ready'&&!state.done&&!state.eventPending&&!fatigueActive()&&!state.evicted&&!state.careerEnded&&state.day<=MAX_WEEKS&&state.bentoWeek!==state.day;}
function bentoHasBenefit(f){return state.hp<maxTrainingHP()||Object.keys(f.bonus).some(k=>Number(state.stats[k])<MAX_ABILITY);}
function bentoPending(){return !!state.pendingSocialBento;}
function foodMenuAvailable(){return state.setup==='ready'&&!state.eventPending&&!state.evicted&&!state.careerEnded&&state.day<=MAX_WEEKS;}
function normalFoodEligible(){return foodMenuAvailable()&&!state.done&&!fatigueActive()&&!bentoPending()&&!bentoBusy&&state.foodWeek!==state.day&&state.hp<maxTrainingHP();}
function groupBentoInventory(items,catalog){const groups=new Map(catalog.map(f=>[f.id,[]])),seen=new Set();for(const item of items){if(!item||typeof item.event_id!=='string'||seen.has(item.event_id)||!groups.has(item.flavor))continue;seen.add(item.event_id);groups.get(item.flavor).push(item);}return catalog.map(f=>({f,items:groups.get(f.id)}));}
async function bentoRequest(path,data){
 const {token}=await window.CreatorCardSession.ensure();
 const r=await fetch('https://takomin-chronicle-api.japan47pixel.workers.dev/pilot/social-interactions/'+path,{method:data?'POST':'GET',cache:'no-store',headers:{Authorization:'Bearer '+token,...(data?{'Content-Type':'application/json'}:{})},...(data?{body:JSON.stringify(data)}:{})});
 let x;try{x=await r.json()}catch{throw Error('お弁当サーバーに接続できません。再度お試しください。')}
 if(!r.ok){const e=Error(x.error||'お弁当を読み込めません');e.definite=x.committed===false;throw e;}return x;
}
let bentoBusy=false;
function bentoPersist(){localStorage.setItem(KEY,JSON.stringify(state));}
async function finishBento(item){
 if(bentoBusy)return;
 if(!state.pendingSocialBento&&(!bentoEligible()||!item||!bentoHasBenefit(window.SocialBentoCatalog.find(f=>f.id===item.flavor)||window.SocialBentoCatalog.find(f=>f.id==="plain"))))return;
 const owner=state;let p=state.pendingSocialBento;
 if(!p){p={event_id:item.event_id,career_id:state.sponsorCareerId,week:state.day};if(!p.career_id){msg('育成データを確認できません');return;}state.pendingSocialBento=p;try{bentoPersist()}catch(e){delete state.pendingSocialBento;msg('保存できないため使用を中止しました');return;}}
 bentoBusy=true;render();open('🍱 お弁当','<p id="bentoStatus" class="notice">使用を確認中…</p>');$('closePanel').style.display='none';
 try{
  const x=await bentoRequest('use',p);
  if(x.used!==true||x.committed!==true||x.event_id!==p.event_id||x.career_id!==p.career_id||x.week!==p.week||x.heal!==20||x.bonus_version!==1)throw Error('使用結果を確認できません。');
  if(state!==owner||state.sponsorCareerId!==p.career_id||state.day!==p.week)throw Error('育成データが切り替わりました。元の育成に戻って確認してください。');
  const f=window.SocialBentoCatalog.find(v=>v.id===x.flavor)||window.SocialBentoCatalog.find(v=>v.id==='plain');
  if(!x.bonus||Object.keys(x.bonus).length!==Object.keys(f.bonus).length||Object.entries(f.bonus).some(([k,n])=>x.bonus[k]!==n))throw Error('お弁当の効果を確認できません。更新して再試行してください。');
  const before=state.hp,oldWeek=state.bentoWeek,oldLog=state.log.slice(),oldStats={...state.stats},gains={};
  if(state.bentoWeek!==state.day){
   for(const [k,n] of Object.entries(f.bonus)){const old=Number(state.stats[k])||0;state.stats[k]=Math.min(MAX_ABILITY,old+n);gains[k]=state.stats[k]-old;}
   state.hp=Math.min(maxTrainingHP(),state.hp+20);state.bentoWeek=state.day;
   const detail=Object.entries(gains).map(([k,n])=>STAT_NAMES[k]+' +'+n).join(' / ');
   state.log.unshift('WEEK '+state.day+' お弁当：'+f.name+' / 無料 / 体力 +'+(state.hp-before)+' / '+detail);
  }
  delete state.pendingSocialBento;
  try{bentoPersist()}catch(e){state.hp=before;state.stats=oldStats;state.bentoWeek=oldWeek;state.log=oldLog;state.pendingSocialBento=p;throw Error('端末への保存に失敗しました。再試行してください。');}
  const after=state.hp;close();render();msg((x.sender_name||'仲間')+'さんのお弁当で体力が'+(after-before)+'回復！');
  showFoodRecovery({name:f.name,icon:'🍱',img:f.img,donor:x.sender_name||'仲間',bonusGains:gains},before,after,maxTrainingHP());
 }catch(e){
  if(state===owner&&e.definite){delete state.pendingSocialBento;try{bentoPersist()}catch{state.pendingSocialBento=p;}}
  render();open('🍱 お弁当','<p class="notice">'+escapeCardText(e.message)+'</p><button class="option" id="bentoRetry">もう一度確認する</button>');$('bentoRetry').onclick=showBento;
 }finally{bentoBusy=false;const button=$('food');if(button)button.disabled=!foodMenuAvailable();}
}
/* v3.72 retro RPG meal presentation. Existing consumption logic is unchanged. */
function mealHUD(){
 const hp=state.hp,max=maxTrainingHP(),pct=Math.max(0,Math.min(100,hp/Math.max(1,max)*100));
 return '<div class="mealRpgHud"><div class="mealRpgHp"><b>♥ HP</b><strong>'+hp+' / '+max+'</strong></div><div class="mealRpgTrack" role="progressbar" aria-label="体力" aria-valuemin="0" aria-valuemax="'+max+'" aria-valuenow="'+hp+'"><i style="width:'+pct+'%"></i></div><div class="mealRpgWallet">'+state.octo.toLocaleString()+' <small>OCTO</small></div></div>';
}
function mealOpen(title,body){open(title,'<div class="mealRpg">'+body+'</div>');}
function confirmMeal(f,item){
 const gift=!!item,owner=state,week=state.day,valid=()=>state===owner&&state.day===week&&(gift?bentoEligible()&&!bentoBusy&&bentoHasBenefit(f):normalFoodEligible()&&state.octo>=f.price);
 if(!valid())return;
 const next=Math.min(maxTrainingHP(),state.hp+f.heal);
 const bonus=gift?Object.entries(f.bonus).map(([k,n])=>escapeCardText(STAT_NAMES[k])+' ＋'+Math.max(0,Math.min(n,MAX_ABILITY-(Number(state.stats[k])||0)))).join('・'):'';
 mealOpen('食事の確認',mealHUD()+'<div class="mealRpgConfirm"><img src="'+f.img+'" alt=""><h3>'+escapeCardText(f.name)+'</h3>'+(gift?'<p class="mealRpgDonor">'+escapeCardText(item.sender_name||'仲間')+'さんからの手土産</p>':'')+'<div class="mealRpgGain">♥ HP '+state.hp+' → '+next+'</div>'+(gift?'<p class="mealRpgGain">'+bonus+'</p>':'')+'<div class="mealRpgCost">'+(gift?'消費 OCTO：0（無料）':'消費：'+f.price.toLocaleString()+' OCTO')+'</div><button class="option mealRpgYes" id="mealConfirmYes">▶ '+(gift?'無料で食べる':'食べる')+'</button><button class="option mealRpgBack" id="mealConfirmNo">← やめる</button></div>');
 $('mealConfirmNo').onclick=gift?showBento:food;
 $('mealConfirmYes').onclick=()=>{if(!valid())return;$('mealConfirmYes').disabled=true;if(gift){void finishBento(item);return;}eatNormalMeal(f);};
}
function eatNormalMeal(f){
 if(!normalFoodEligible()||state.octo<f.price)return;
 const before=state.hp;state.octo-=f.price;state.hp=Math.min(maxTrainingHP(),state.hp+f.heal);state.foodWeek=state.day;
 state.log.unshift('WEEK '+state.day+' ごはん：'+f.name+' / -'+f.price+' OCTO / 体力 +'+(state.hp-before));
 const after=state.hp,maxHp=maxTrainingHP(),gain=after-before;
 save();close();render();msg(f.icon+' '+f.name+'を食べて、体力が'+gain+'回復！');
 showFoodRecovery(f,before,after,maxHp);
}
async function showBento(){
 if(bentoBusy||!foodMenuAvailable())return;
 if(bentoPending()){await finishBento();return;}
 mealOpen('－ お土産箱 －',mealHUD()+'<div class="mealRpgGiftIntro"><img src="./meal-gift-v372.png" alt=""><div><b>交流広場限定の手土産</b><p>仲間から届いた特別な応援ごはん。無料で体力と能力をアップ！</p></div></div><div id="bentoList" aria-live="polite">所持お弁当を確認中…</div><button class="option mealRpgBack" id="bentoBack">◀ 食事処に戻る</button>');
 $('bentoBack').onclick=food;
 const root=$('bentoList'),owner=state,week=state.day;
 try{
  const d=await bentoRequest('inventory');if(d.gift_version!==1||d.bonus_version!==1||!Array.isArray(d.items))throw Error('お弁当の情報を確認できません');
  if(!root.isConnected||state!==owner||state.day!==week)return;
  const groups=groupBentoInventory(d.items,window.SocialBentoCatalog),total=groups.reduce((n,g)=>n+g.items.length,0);
  root.replaceChildren();const info=document.createElement('p');info.className='giftBentoInfo';info.textContent='所持 合計 '+total+'個 ／ 体力＋20・能力アップ ／ 週1個まで';root.append(info);
  if(!bentoEligible()){const p=document.createElement('p');p.className='notice';p.textContent=state.bentoWeek===state.day?'今週はたこ焼き弁当を使用済みです。次の週から食べられます。':'今は食べられません。所持数は確認できます。';root.append(p);}
  if(!total){const p=document.createElement('p');p.className='sub';p.textContent='まだお弁当がありません。交流広場で手土産を受け取れます。';root.append(p);}
  const grid=document.createElement('div');grid.className='giftBentoGrid';root.append(grid);
  for(const {f,items} of groups){
   const item=items[0],tile=document.createElement('article');tile.className='giftBentoTile'+(!items.length?' giftBentoEmpty':'');
   const visual=document.createElement('div');visual.className='giftBentoVisual';const img=document.createElement('img');img.src=f.img;img.alt=f.name;const count=document.createElement('b');count.className='giftBentoCount';count.textContent='× '+items.length;visual.append(img,count);
   const title=document.createElement('b');title.className='giftBentoName';title.textContent=f.name;const effect=document.createElement('div');effect.className='giftBentoEffect';effect.textContent='体力＋20 ／ '+window.SocialBentoBonusText(f);
   const donor=document.createElement('small');donor.className='giftBentoDonor';donor.textContent=item?(item.sender_name||'仲間')+'さんから（次に使う1個）':'未所持';
   const btn=document.createElement('button');btn.type='button';btn.className='option giftBentoEat';btn.disabled=!item||!bentoEligible()||!bentoHasBenefit(f);btn.textContent=!item?'所持なし':!bentoEligible()?'今は使用不可':!bentoHasBenefit(f)?'効果上限':'無料で食べる';
   btn.onclick=()=>{if(!item||!bentoEligible()||state!==owner||state.day!==week||!bentoHasBenefit(f))return;confirmMeal(f,item);};
   tile.append(visual,title,effect,donor,btn);grid.append(tile);
  }
 }catch(e){if(root.isConnected){root.textContent=e.message;const retry=document.createElement('button');retry.className='option';retry.textContent='再読み込み';retry.onclick=showBento;root.append(retry);}}
}

function food(){
 if(!foodMenuAvailable()||bentoBusy)return;
 if(bentoPending()){showBento();return;}
 const owner=state,week=state.day;
 const choices=FOOD_MENU.map((f,i)=>'<button class="option mealRpgFood" type="button" data-food="'+i+'" '+(!normalFoodEligible()||state.octo<f.price?'disabled':'')+'><img src="'+f.img+'" alt=""><b>'+f.name+'</b><span class="mealRpgFoodDesc">'+f.desc+'</span><strong class="mealRpgGain">♥ HP ＋'+f.heal+'</strong><span class="mealRpgPrice">'+f.price.toLocaleString()+' OCTO</span></button>').join('');
 const normalStatus=state.foodWeek===state.day?'今週使用済み':state.done||fatigueActive()?'今は食べられません':state.hp>=maxTrainingHP()?'体力満タン':'今週あと1回';
 mealOpen('－ 食事処 －',mealHUD()+'<p class="mealRpgFoot mealRpgLimit456">通常の食事・手土産弁当はそれぞれ週1回まで。<br>食べてもトレーニング・休養の行動回数は消費しません。</p><div class="mealRpgSection"><span>特別アイテム</span><small>SPECIAL ITEM</small></div><button class="option mealRpgGift" id="openGiftBento" type="button"><img src="./meal-gift-v372.png" alt=""><span class="mealRpgGiftText"><small>交流広場限定・手土産</small><b>たこ焼き弁当</b><span>体力＋20 ／ 能力アップ</span><strong>無料　<span id="mealGiftCount" aria-live="polite">所持数確認中…</span></strong><span>'+ (state.bentoWeek===state.day?'今週使用済み':bentoEligible()?'今週あと1回（通常ごはんとは別枠）':'今は食べられません（所持数は確認できます）')+'</span></span><span class="mealRpgArrow">▶</span></button><div class="mealRpgSection"><span>通常のごはん</span><small>'+normalStatus+'</small></div><div class="mealRpgGrid">'+choices+'</div>');
 $('openGiftBento').onclick=showBento;
 document.querySelectorAll('[data-food]').forEach(btn=>btn.onclick=()=>{const f=FOOD_MENU[Number(btn.dataset.food)];if(f&&state===owner&&state.day===week&&normalFoodEligible()&&state.octo>=f.price)confirmMeal(f,null);});
 const count=$('mealGiftCount');bentoRequest('inventory').then(d=>{if(!count.isConnected||state!==owner||state.day!==week)return;if(d.gift_version!==1||d.bonus_version!==1||!Array.isArray(d.items))throw Error('inventory');const total=groupBentoInventory(d.items,window.SocialBentoCatalog).reduce((n,g)=>n+g.items.length,0);count.textContent='所持 '+total+'個';}).catch(()=>{if(count.isConnected)count.textContent='所持数は箱で確認';});
}

function showFoodRecovery(f,before,after,maxHp){
 const gain=after-before,percent=v=>Math.max(0,Math.min(100,v/Math.max(1,maxHp)*100));
 open(f.icon+' 食事完了！','<div class="foodRecoveryResult" id="foodRecoveryResult"><div class="foodRecoveryIcon" aria-hidden="true">'+(f.img?'<img src="'+f.img+'" alt="" style="width:150px;height:90px;object-fit:contain;image-rendering:pixelated">':f.icon)+'</div><b class="foodRecoveryName">'+escapeCardText(f.name)+'を食べた！</b>'+(f.donor?'<p class="sub">'+escapeCardText(f.donor)+'さんからの手土産</p>':'')+(f.bonusGains?'<div class="foodSummary" style="color:#39734c"><b>能力アップ ／ 無料</b><br>'+Object.entries(f.bonusGains).map(([k,n])=>escapeCardText(STAT_NAMES[k])+' ＋'+n+(n===0?'（上限）':'')).join('<br>')+'</div>':'')+'<div class="foodRecoveryGain">❤️ 体力 <strong id="foodRecoveryGain">+0</strong> 回復</div><div class="foodRecoveryNumbers"><div><small>食事前</small><b>'+before+'</b></div><span aria-hidden="true">→</span><div><small>食事後</small><b id="foodRecoveryValue">'+before+'</b></div></div><div class="foodRecoveryTrack" id="foodRecoveryTrack" role="progressbar" aria-label="現在の体力" aria-valuemin="0" aria-valuemax="'+maxHp+'" aria-valuenow="'+before+'"><i id="foodRecoveryFill" style="width:'+percent(before)+'%"></i><i class="foodRecoveryBefore" style="width:'+percent(before)+'%"></i></div><p class="foodRecoveryMax" id="foodRecoveryMax">現在の体力 '+before+' / '+maxHp+'</p></div><button class="option gachaGo" id="foodRecoveryOk">育成に戻る ▶</button>');
 $('closePanel').style.display='none';
 const panel=$('foodRecoveryResult'),value=$('foodRecoveryValue'),amount=$('foodRecoveryGain'),fill=$('foodRecoveryFill'),track=$('foodRecoveryTrack'),label=$('foodRecoveryMax'),ok=$('foodRecoveryOk');
 let frame=0,finished=false;
 function paint(hp,progress=hp){
  value.textContent=String(hp);amount.textContent='+'+(hp-before);fill.style.width=percent(progress)+'%';track.setAttribute('aria-valuenow',String(hp));label.textContent='現在の体力 '+hp+' / '+maxHp;
 }
 function finish(){
  if(finished)return;finished=true;if(frame)cancelAnimationFrame(frame);frame=0;paint(after);
  panel.classList.remove('recovering');panel.classList.add('recoveryComplete');
  if(after>=maxHp)label.textContent+='　✨ 全回復！';
 }
 ok.onclick=()=>{finish();close();};
 if(gain<=0||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)){finish();return;}
 const begin=performance.now()+220,duration=950;
 function tick(now){
  if(finished||!panel.isConnected)return;
  const p=Math.max(0,Math.min(1,(now-begin)/duration));
  const eased=1-Math.pow(1-p,3),progress=before+gain*eased,hp=p===1?after:Math.min(after-1,Math.floor(progress));
  if(p>0)panel.classList.add('recovering');
  paint(hp,progress);
  if(p>=1)finish();else frame=requestAnimationFrame(tick);
 }
 frame=requestAnimationFrame(tick);
}
function rest(){if(state.done||state.eventPending||state.setup!=='ready'||fatigueActive())return;const before=state.hp;open('🛌 休養','<p class="sleepIntro">今週はおやすみ。ぐっすり寝て、次の週を迎えよう！</p><div class="sleepRecovery">❤️ 体力 '+before+' → '+Math.min(maxTrainingHP(),before+35)+'</div><button class="option gachaGo" id="sleep">🌙 おふとんに入る</button>');$('sleep').onclick=()=>{
state.hp=Math.min(maxTrainingHP(),state.hp+35);state.done=true;state.log.unshift('WEEK '+state.day+' 休養：体力 +'+(state.hp-before));save();render();close();startSleepTransition();
}}
let sleepBusy=false;
function startSleepTransition(){
 if(sleepBusy)return;const risk=currentRentRisk();if(risk&&risk.left===1&&risk.short>0){showRentAdvanceWarning(risk);return;}sleepBusy=true;
 const curtain=$('sleepCurtain');$('sleepMessage').textContent='おやすみなさい…';$('sleepWeek').textContent='WEEK '+state.day;
 curtain.classList.add('active');curtain.classList.remove('morning');
 setTimeout(()=>{$('sleepMessage').textContent='ぐっすり眠った…　❤️ 体力回復！';},1100);
 setTimeout(()=>{
 if(state.day<MAX_WEEKS){const advanced=nextDay();$('sleepMessage').textContent=advanced?'おはよう！ 新しい週が始まる！':'おはよう！ 家賃の確認をしよう。';$('sleepWeek').textContent='WEEK '+state.day;}
 else{$('sleepMessage').textContent='72週間の育成、おつかれさま！'}
 curtain.classList.add('morning');
 },2400);
 setTimeout(()=>{curtain.classList.remove('active','morning');sleepBusy=false;render();},3750);
}
function stats(){
 const names={speed:'⚡ スピード',power:'💪 パワー',tech:'🎯 技術',stamina:'🫁 持久力',guts:'🔥 根性'};
 const overall=totalScore(),rank=rankOf(overall);
 const rows=Object.entries(state.stats).map(([k,v])=>'<div class="rankStatRow"><span>'+names[k]+'</span><div class="rankBar"><i style="width:'+Math.min(100,v/999*100)+'%"></i></div><b>'+v+'</b><em style="color:'+aptitude(state.characterId,k).color+'">LV'+abilityLevel(v)+'<small style="display:block;font-size:10px">'+aptitude(state.characterId,k).name+'</small></em></div>').join('');
 open('📊 ステータス','<div class="overallRank"><small>総合ランク</small><strong>'+rank+'</strong><span>平均能力 '+overall+' ／ 999</span><span>必殺技 LV'+specialLevel(state.stats)+' ／ 合計 '+ABILITY_KEYS.reduce((n,k)=>n+state.stats[k],0)+'</span></div><div class="rankStats">'+rows+'</div><p class="rankFooter">WEEK '+state.day+' / 72　❤️ '+state.hp+' / '+maxTrainingHP()+'<br>キャラ '+state.rarity+' ／ '+GROWTH_NAMES[state.growth]+'型 ／ '+PERSONALITIES[state.personality].name+'<br>覚醒 '+state.awakeCount+'回 ／ 防衛戦 '+state.raceWins+'勝 '+state.raceRuns+'戦</p>');
}
function escapeCardText(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function book(){const owned=Object.entries(state.cards);open('📚 トレカ図鑑（所持カード）','<div class="creatorTabs"><button type="button" class="option" id="officialBookTab" aria-pressed="true">公式トレカ</button><button type="button" class="option" id="creatorBookTab" aria-pressed="false">クリエイターズカード</button></div><section id="officialBookPanel" class="creatorTabPanel"><button class="option" id="imageSettings">🖼️ カード画像の表示設定</button>'+(owned.length?owned.map(([id,count])=>{const c=CARDS.find(x=>x.id===id);return '<div class="statrow"><span style="display:flex;align-items:center;gap:8px">'+(c?'<img src="'+cardActualImage(c)+'" style="width:48px;height:65px;object-fit:contain" alt="">':'')+'<span>'+id+' '+(c?.name||'')+'</span></span><b>×'+count+'</b></div>'}).join(''):'まだ購入カードを持っていません。すごろくの購入イベントで集めよう！')+'</section><section id="creatorBookPanel" class="creatorTabPanel" hidden></section>');$('imageSettings').onclick=registerCardImages;const show=creator=>{$('officialBookTab').setAttribute('aria-pressed',String(!creator));$('creatorBookTab').setAttribute('aria-pressed',String(creator));$('officialBookPanel').hidden=creator;$('creatorBookPanel').hidden=!creator;if(creator){if(window.CreatorCardBook)void window.CreatorCardBook.mount($('creatorBookPanel'),state.madeCards);else $('creatorBookPanel').textContent='読み込みに失敗しました。ページを更新してください。';}};$('officialBookTab').onclick=()=>show(false);$('creatorBookTab').onclick=()=>show(true);}
const fixed={7:['初めての給料日','お店の手伝いをしたお礼にオクトをもらった！',[['ありがとう！',200,0],['もっと働きたい！',300,-10]]],13:['第1の試練','24枚の神経衰弱で勝負！',[['集中して挑戦する',0,12],['落ち着いて挑戦する',0,7]]],18:['タコ民交流会','仲間が遊びに来た！',[['一緒に遊ぶ',0,8],['お菓子を分ける',0,5]]],25:['第2の試練','ハイ＆ローの勝負だ！',[['HIGHを選ぶ',150,5],['LOWを選ぶ',150,5]]],30:['トレカ即売会','会場が大にぎわい！',[['売り子を手伝う',250,-8],['展示を見学する',0,10]]],38:['第3の試練','運命のルーレット！',[['勇気を出して挑む',0,14],['慎重に挑む',0,9]]],42:['最終調整','育成もいよいよ終盤！',[['走り込み',0,10],['ゆっくり整える',0,5]]],50:['新しい目標','街を守り抜こう！',[['がんばる',0,5],['準備する',0,5]]]};
function playEventBlackout(){
 const veil=document.createElement('div');veil.className='eventBlackout';veil.innerHTML='<div class="eventBlackoutLabel">！ EVENT ！</div>';
 document.body.appendChild(veil);
 requestAnimationFrame(()=>veil.classList.add('visible'));
 setTimeout(()=>veil.classList.add('reveal'),850);
 setTimeout(()=>veil.remove(),1450);
}
const randomEvents=[["なくした鍵","部屋の鍵を落としたみたいなんだ！ 一緒に探してくれない？",[["足元から探す",100,-4],["管理人に聞く",0,6]]],["消えたお弁当","楽しみにしていたお弁当がない！ 犯人を捜して！",[["聞き込みする",100,-4],["一緒に作り直す",0,6]]],["迷子の子ダコ","小さな子ダコが迷子なんだ。親を探そう！",[["一緒に案内する",100,-4],["交番へ連れていく",0,6]]],["飛んだ帽子","風でお気に入りの帽子が飛んだ！ 追いかけて！",[["全力で追う",100,-4],["落下地点を予想",0,6]]],["伝説のソース","幻のソースを見つけたんだけど、フタが開かない！",[["力いっぱい開ける",100,-4],["温めてみる",0,6]]],["謎の足あと","部屋の前に変な足あとがある！ 調べてくれない？",[["追跡する",100,-4],["写真を撮る",0,6]]],["開かずの箱","拾った箱からカタカタ音がするんだ……",[["そっと開ける",100,-4],["持ち主を探す",0,6]]],["消えた小銭","財布の小銭が一枚足りない！ 大事件だ！",[["床を探す",100,-4],["計算し直す",0,6]]],["たこ焼き迷路","屋台が迷路みたいに並んでる！ 出口がわからない！",[["地図を描く",100,-4],["勘で進む",0,6]]],["巨大な注文","たこ焼き100個の注文が入った！ 手を貸して！",[["焼くのを手伝う",100,-4],["箱詰めを手伝う",0,6]]],["寝坊の危機","目覚ましが壊れた！ 明日起こしてくれない？",[["朝迎えに行く",100,-4],["予備の時計を貸す",0,6]]],["雨宿りの約束","急に大雨！ 傘が一本しかないんだ。",[["一緒に走る",100,-4],["雨が止むのを待つ",0,6]]],["落とした写真","大事な写真が風に飛ばされた！",[["公園を探す",100,-4],["近所に聞く",0,6]]],["謎の応援団","知らない人たちが僕を応援してる！ どうしよう？",[["一緒に手を振る",100,-4],["理由を尋ねる",0,6]]],["逆さまの地図","この地図、どう見ても上下逆なんだ！",[["地図を回す",100,-4],["道を聞く",0,6]]],["冷めたたこ焼き","焼きたてのはずなのに冷たい！ なぜ！？",[["温め直す",100,-4],["原因を調べる",0,6]]],["幻のステッカー","限定ステッカーがあと一枚で揃うんだ！",[["交換相手を探す",100,-4],["一緒にくじを引く",0,6]]],["電車の忘れ物","電車に袋を忘れちゃった！ 中身は秘密！",[["駅員に相談",100,-4],["次の駅へ向かう",0,6]]],["タコの似顔絵","似顔絵を描いたけど誰にも似てない！",[["褒める",100,-4],["描き直しを手伝う",0,6]]],["すべる床","床がツルツルで歩けない！ なんとかして！",[["雑巾で拭く",100,-4],["滑らない道を探す",0,6]]],["秘密の特訓","誰にも言わないで！ 実はこっそり練習してるんだ。",[["一緒に特訓",100,-4],["見張りをする",0,6]]],["消えた靴下","靴下が片方だけ消えた！ これは事件だ！",[["洗濯機を調べる",100,-4],["似た靴下を探す",0,6]]],["夜の物音","夜中に屋根から音がするんだ……怖い！",[["一緒に見に行く",100,-4],["明るくなるまで待つ",0,6]]],["奇跡のレシート","レシートの合計が7777！ 何か起こるかな？",[["宝くじを買う",100,-4],["記念に保管する",0,6]]],["走る買い物袋","買い物袋が坂道を転がっていった！",[["ダッシュで追う",100,-4],["先回りする",0,6]]],["風船救出","子どもの風船が木に引っかかった！",[["長い棒を探す",100,-4],["踏み台を持ってくる",0,6]]],["迷惑な占い師","占い師に今日の運勢はたこ焼きだって言われた！",[["詳しく聞く",100,-4],["笑って流す",0,6]]],["消えた看板","お店の看板がなくなった！ 一緒に探して！",[["街を探す",100,-4],["新しく描く",0,6]]],["真夜中の配達","こんな時間に配達の依頼！ 一緒に来て！",[["同行する",100,-4],["道を調べる",0,6]]],["レアカードの噂","この近くで幻のカードが見つかったらしい！",[["探しに行く",100,-4],["情報を集める",0,6]]],["逃げた金魚","金魚が水槽から飛び出した！ 急いで！",[["タオルを用意",100,-4],["水槽を近づける",0,6]]],["謎の差し入れ","差し入れに名前がない！ 誰からだろう？",[["聞き込みする",100,-4],["お礼の札を置く",0,6]]],["踊る信号機","信号機が踊って見えるんだ！ 疲れてるのかな？",[["休憩を勧める",100,-4],["一緒に確認する",0,6]]],["お化けの正体","倉庫に白い影がいるんだ！ 見に来て！",[["勇気を出す",100,-4],["ライトを持っていく",0,6]]],["壊れたラジオ","ラジオからたこ焼きの音しか聞こえない！",[["修理する",100,-4],["一緒に聞いてみる",0,6]]],["お釣りの謎","お釣りが多かった！ 返しに行くの手伝って！",[["店へ戻る",100,-4],["レシートを確認",0,6]]],["大きすぎる荷物","この荷物、玄関を通らない！ どうしよう！",[["角度を変える",100,-4],["中身を分ける",0,6]]],["なぞなぞ勝負","勝ったらジュースおごる！ なぞなぞしよう！",[["勝負を受ける",100,-4],["ヒントをもらう",0,6]]],["幻の夕焼け","今すごい夕焼けなんだ！ 一緒に見に行こう！",[["屋上へ行く",100,-4],["海辺へ行く",0,6]]],["壊れた自転車","自転車のチェーンが外れた！ 助けて！",[["修理を手伝う",100,-4],["自転車屋へ運ぶ",0,6]]],["大事な手紙","手紙を渡す勇気が出ない！ 一緒に来てくれる？",[["背中を押す",100,-4],["渡す練習をする",0,6]]],["タコ民会議","会議なのに誰も来ない！ 一人で議事録書く？",[["仲間を呼ぶ",100,-4],["議題を考える",0,6]]],["謎の足音","後ろから足音がするのに誰もいない！",[["振り返る",100,-4],["立ち止まる",0,6]]],["小さな花束","花束を届けたいけど相手の家がわからない！",[["住所を調べる",100,-4],["近所で聞く",0,6]]],["忘れた合言葉","秘密基地の合言葉を忘れた！ 入れない！",[["思い出す",100,-4],["別の入口を探す",0,6]]],["たこ焼き大行列","列が長すぎて最後尾が見えない！",[["列整理を手伝う",100,-4],["案内板を作る",0,6]]],["消えた優勝杯","飾っていた優勝杯がない！ 一緒に探して！",[["棚の裏を調べる",100,-4],["写真を見返す",0,6]]],["星を数える夜","星が多すぎて数えられない！ 手伝って！",[["一緒に数える",100,-4],["星座を探す",0,6]]],["カギのない宝箱","宝箱を見つけたのに鍵がない！",[["周囲を探す",100,-4],["持ち主を探す",0,6]]],["最後の一個","最後のたこ焼きをどっちが食べるか決めよう！",[["じゃんけんする",100,-4],["半分に分ける",0,6]]]];

function memoryMatchEvent(npc){
 const game=window.TakoyakiMemoryMatch;
 if(!game){open('第1の試練・神経衰弱','<p>ゲーム素材を読み込めませんでした。再読み込みしてください。</p><button class="option" id="memoryReload">再読み込み</button>');$('closePanel').style.display='none';$('memoryReload').onclick=()=>location.reload();return;}
 if(!state.memoryMatchRound||state.memoryMatchRound.week!==state.day){
  state.memoryMatchRound=game.create(npc.id,CHARACTERS.filter(c=>scrDiscovered(c.id)));save();
 }
 const round=state.memoryMatchRound;
 const opponent=CHARACTERS.find(c=>c.id===round.npcId)||npc;
 const player=CHARACTERS.find(c=>c.id===state.characterId)||CHARACTERS[0];
 const valid=()=>state.memoryMatchRound===round&&state.day===round.week&&!state.eventDone;
 open('🃏 第1の試練・神経衰弱','<div id="memoryMatchHost"></div>');
 $('closePanel').style.display='none';
 if(!window.ChronicleRoomVisit?.active())playEventBlackout();
 game.mount($('memoryMatchHost'),{round,npc:opponent,player,roster:CHARACTERS,onSave:save,isValid:valid,onDone:sc=>{
  if(!valid()||round.settled||sc.player+sc.cpu!==12)return;
  const reward=game.reward(sc),oldHp=state.hp,oldStats={...state.stats};
  state.hp=reward.fullHp?maxTrainingHP():Math.min(maxTrainingHP(),state.hp+reward.hp);
  for(const k of ABILITY_KEYS)state.stats[k]=Math.min(MAX_ABILITY,(Number(state.stats[k])||0)+reward.stat);
  state.octo+=reward.octo;
  state.trial=(state.trial||0)+1;
  round.settled=true;state.eventDone=true;state.eventPending=false;delete state.roomVisit455;
  $('room').classList.remove('event');
  const hpDelta=state.hp-oldHp;
  const changes=ABILITY_KEYS.map(k=>({name:STAT_NAMES[k],gain:state.stats[k]-(Number(oldStats[k])||0)}));
  state.log.unshift('WEEK '+state.day+' 神経衰弱 '+reward.title+' '+sc.player+'対'+sc.cpu+' / OCTO +'+reward.octo+' / 体力 +'+hpDelta+' / '+changes.map(x=>x.name+' +'+x.gain).join(' / '));
  save();render();
  open('🎊 神経衰弱・対戦結果','<div class="eventOutcome"><div class="eventBig">'+reward.title+'</div><div class="eventSubtitle">全12組のカードで勝負！</div></div><div class="changeGrid"><div class="changePill"><span>あなた</span><strong>'+sc.player+'組</strong></div><div class="changePill"><span>'+escapeCardText(opponent.name)+'</span><strong>'+sc.cpu+'組</strong></div></div><div class="eventStatHero"><span>獲得 OCTO</span><strong>+'+reward.octo.toLocaleString()+'</strong></div><div class="changeGrid">'+changes.map(x=>'<div class="changePill"><span>'+escapeCardText(x.name)+'</span><strong>+'+x.gain+'</strong></div>').join('')+'<div class="changePill"><span>体力'+(reward.fullHp?'（全回復）':'')+'</span><strong>+'+hpDelta+'</strong></div></div><button class="option nextWeekBtn" id="memoryFinish">育成を続ける ▶</button>');
  $('closePanel').style.display='none';$('memoryFinish').onclick=()=>finishRoomEvent455(sc.player>sc.cpu?'参った！ また対戦しようね！':sc.player===sc.cpu?'いい勝負だったね！ また遊ぼう！':'楽しかった！ 次はきっと勝てるよ。',true);
 }});
}
function hiLowEvent(npc){
 const ranks=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
 const suits=['♠','♥','♦','♣'];
 if(!state.hiLowRound||state.hiLowRound.week!==state.day||(!state.hiLowRound.choice&&!state.hiLowRound.settled&&(state.hiLowRound.opponent===1||state.hiLowRound.opponent===13))){
  const first=Math.floor(Math.random()*11)+2;
  let second=Math.floor(Math.random()*13)+1;
  while(second===first)second=Math.floor(Math.random()*13)+1;
  state.hiLowRound={week:state.day,opponent:first,mine:second,suitOpponent:suits[Math.floor(Math.random()*4)],suitMine:suits[Math.floor(Math.random()*4)],choice:null,settled:false};
  save();
 }
 const round=state.hiLowRound;
 const face=(n,suit)=>'<div class="hlCardFace '+(['♥','♦'].includes(suit)?'hlRed':'')+'"><span class="hlCorner">'+ranks[n-1]+'<small>'+suit+'</small></span><span class="hlSuit">'+n+'<small>'+suit+'</small></span><span class="hlBottom">'+ranks[n-1]+'</span></div>';
 const style='<style>.hlBoard{display:flex;justify-content:center;gap:18px;align-items:center;margin:15px auto}.hlSlot{text-align:center;min-width:0}.hlSlot b{display:block;margin-bottom:8px}.hlCard{width:112px;height:158px;position:relative;perspective:800px;margin:auto}.hlCardInner{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.2,.8,.2,1)}.hlCard.revealed .hlCardInner{transform:rotateY(180deg)}.hlSide{position:absolute;inset:0;backface-visibility:hidden;border-radius:10px;border:4px solid white;box-shadow:0 3px 12px #6e533a77;overflow:hidden}.hlBack{border:0;background:#141116 url("./creator-battle-cardback.webp") center/110% auto no-repeat;image-rendering:pixelated}.hlFront{transform:rotateY(180deg);background:white}.hlCardFace{color:#252525;height:100%;position:relative;font-weight:900}.hlRed{color:#c82c40}.hlCorner{position:absolute;left:8px;top:6px;font-size:22px;line-height:1}.hlCorner small{display:block}.hlSuit{font-size:42px;display:block;padding-top:38px;line-height:1.02;text-align:center}.hlSuit small{display:block;font-size:23px}.hlBottom{position:absolute;bottom:7px;right:8px;font-size:21px;transform:rotate(180deg)}.hlActions{display:grid;grid-template-columns:1fr 1fr;gap:10px}.hlActions button{font-size:19px;text-align:center}.hlActions button small{display:block;font-size:11px;font-weight:700;margin-top:4px}.hlSide{-webkit-backface-visibility:hidden}.hlCard:not(.revealed) .hlFront{visibility:hidden}.hlResult{font-size:23px;font-weight:900;text-align:center;padding:14px;border-radius:10px;background:#fff0c9;margin:12px 0}@media(max-width:380px){.hlCard{width:94px;height:135px}.hlBoard{gap:10px}}</style>';
 const html=style+'<p style="text-align:center">左のカードの数字は <b>'+round.opponent+' </b>。<br>右のカードはこれより大きい？ 小さい？</p><div class="hlBoard"><div class="hlSlot"><b>基準のカード</b><div id="hlOpponentCard" class="hlCard revealed"><div class="hlCardInner"><div class="hlSide hlBack" aria-hidden="true"></div><div class="hlSide hlFront">'+face(round.opponent,round.suitOpponent)+'</div></div></div></div><div class="hlSlot"><b>次のカード</b><div id="hlMyCard" class="hlCard"><div class="hlCardInner"><div class="hlSide hlBack" aria-hidden="true"></div><div class="hlSide hlFront">'+face(round.mine,round.suitMine)+'</div></div></div></div></div><p style="text-align:center;font-size:13px">選ぶと右のカードがオープン！<br>A = 1、J = 11、Q = 12、K = 13。同じ数字は出ません。</p><div id="hlResult"></div><div class="hlActions" id="hlActions"><button class="option" id="hlHigh">▲ HIGH<small>右の方が大きい</small></button><button class="option" id="hlLow">▼ LOW<small>右の方が小さい</small></button></div><div id="hlContinue"></div>';
 open('🃏 第2の試練・ハイ＆ロー',html);
 $('closePanel').style.display='none';
 if(!window.ChronicleRoomVisit?.active())playEventBlackout();
 const settle=choice=>{
  if(round.settled||round.choice)return;
  round.choice=choice;save();
  $('hlActions').style.display='none';
  $('hlMyCard').classList.add('revealed');
  const win=choice==='HIGH'?round.mine>round.opponent:round.mine<round.opponent;
  setTimeout(()=>{
   if(round.settled)return;
   round.settled=true;
   const reward=win?1200:0, hp=win?5:-5, guts=win?12:4;
   state.octo+=reward;state.hp=Math.max(0,Math.min(maxTrainingHP(),state.hp+hp));
   state.stats.guts=Math.min(999,state.stats.guts+guts);
   state.trial=(state.trial||0)+1; 
   state.eventDone=true;state.eventPending=false;delete state.roomVisit455;
   $('room').classList.remove('event');
   state.log.unshift('WEEK '+state.day+' ハイ＆ロー：'+(win?'勝利':'敗北')+' / OCTO +'+reward+' / 根性 +'+guts);
   save();render();
   $('hlResult').innerHTML='<div class="hlResult">'+(win?'🎉 勝利！ 予想的中！':'💦 負け！ 惜しかった！')+'</div><p style="text-align:center">基準 '+ranks[round.opponent-1]+' ／ 次のカード '+ranks[round.mine-1]+'<br><i class="octo413" aria-hidden="true"></i> +'+reward.toLocaleString()+' OCTO　🔥 根性 +'+guts+'　❤️ '+(hp>=0?'+':'')+hp+'</p>';
   $('hlContinue').innerHTML='<button class="option gachaGo" id="hlFinish">🌟 育成に戻る ▶</button>';
   $('hlFinish').onclick=()=>finishRoomEvent455(win?'見事な予想だったね！ また勝負しよう！':'惜しかったね！ 次は当てよう！',false);
  },950);
 };
 $('hlHigh').onclick=()=>settle('HIGH');
 $('hlLow').onclick=()=>settle('LOW');
 if(round.choice){$('hlActions').style.display='none';$('hlMyCard').classList.add('revealed');if(round.settled){$('hlResult').innerHTML='<div class="hlResult">この試練は終了しました</div>'; $('hlContinue').innerHTML='<button class="option" id="hlFinish">育成に戻る</button>';$('hlFinish').onclick=()=>finishRoomEvent455('また勝負しようね！',false)}else{const savedChoice=round.choice;round.choice=null;settle(savedChoice)}}
}
function pendingKeySearch(){const r=state.keySearchRound;return r&&r.week===state.day&&!r.settled&&!state.eventDone?r:null;}
function keySearchEvent(npc){
 const game=window.TakoyakiKeySearch;
 state.eventPending=true;
 if(!game){save();open('なくした鍵','<p>探索ゲームを読み込めませんでした。</p><button class="option" id="keyReload">再読み込み</button>');$('closePanel').style.display='none';$('keyReload').onclick=()=>location.reload();return;}
 if(!pendingKeySearch()){state.keySearchRound=game.create(state.day,npc.id);}
 const round=state.keySearchRound,opponent=CHARACTERS.find(c=>c.id===round.npcId)||npc;
 save();$('room').classList.add('event');
 open('🔑 なくした鍵','<div id="keySearchHost"></div><div id="keySearchFinishArea"></div>');
 $('closePanel').style.display='none';
 const valid=()=>state.keySearchRound===round&&state.day===round.week&&!state.eventDone&&!round.settled;
 game.mount($('keySearchHost'),{round,npc:opponent,onSave:save,isValid:valid,onDone:(reward,r)=>{
  if(!valid()||r!==round||!r.finished)return;
  const oldStats={...state.stats},oldHp=state.hp;
  for(const k of ABILITY_KEYS)state.stats[k]=Math.min(MAX_ABILITY,(Number(state.stats[k])||0)+reward.stat);
  state.hp=reward.fullHp?maxTrainingHP():Math.min(maxTrainingHP(),state.hp+reward.hp);
  const receiptKey=KEY+':key-search-paid:'+round.token;
  let paid=0;
  if(!localStorage.getItem(receiptKey)){state.octo+=reward.octo;localStorage.setItem(receiptKey,'1');paid=reward.octo;}
  round.settled=true;state.eventDone=true;state.eventPending=false;delete state.roomVisit455;
  $('room').classList.remove('event');
  const delta=ABILITY_KEYS.map(k=>({name:STAT_NAMES[k],gain:state.stats[k]-(Number(oldStats[k])||0)})),hp=state.hp-oldHp;
  state.log.unshift('WEEK '+state.day+' なくした鍵 '+(r.won?r.seen.length+'回で発見':'捜索終了')+' / OCTO +'+paid+' / '+delta.map(x=>x.name+' +'+x.gain).join(' / ')+' / 体力 +'+hp);
  save();render();
  const area=$('keySearchFinishArea');if(!area)return;
  area.innerHTML='<div class="changeGrid">'+delta.map(x=>'<div class="changePill"><span>'+escapeCardText(x.name)+'</span><strong>+'+x.gain+'</strong></div>').join('')+'<div class="changePill"><span>体力'+(reward.fullHp?'（全回復）':'')+'</span><strong>+'+hp+'</strong></div></div>'+(paid===0?'<p class="sub">この捜索のOCTOは受け取り済みです。</p>':'')+'<button class="option nextWeekBtn" id="keySearchFinish">育成を続ける ▶</button>';
  $('keySearchFinish').onclick=()=>finishRoomEvent455(r.won?'見つかった！ 本当にありがとう！':'一緒に探してくれてありがとう！',true);
 }});
 render();
}
// v4.55: persist only the pending visitor identity and event; existing award logic is unchanged.
function roomVisitTicket455(){const t=state.roomVisit455;return !state.eventDone&&t&&t.week===state.day&&t.characterId===state.characterId&&t.careerId===state.sponsorCareerId?t:null;}
function roomVisitKnock455(){
 try{if(localStorage.getItem('takomin_chronicle_bgm_enabled_v1')==='0'||document.hidden)return;const ac=trainingResultAudio;if(!ac||ac.state!=='running')return;
  for(const offset of [0,.18]){const t=ac.currentTime+offset,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(155,t);o.frequency.exponentialRampToValueAtTime(88,t+.075);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.065,t+.009);g.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.1);o.onended=()=>{o.disconnect();g.disconnect();};}
 }catch(e){}
}
function finishRoomEvent455(line,awakening){
 close();const done=()=>{render();if(awakening&&state.awakeToday&&!state.awakeSeen)showAwakening();};
 if(!window.ChronicleRoomVisit?.finish(line,done))done();
}
function eventPopup(){
 if(state.eventDone||(!pendingKeySearch()&&RENT_WEEKS.includes(state.day))||window.ChronicleRoomVisit?.active())return;
 const ticket=roomVisitTicket455(),key=pendingKeySearch();
 const ev=key?randomEvents.find(e=>e[0]==='なくした鍵'):fixed[state.day]||randomEvents.find(e=>e[0]===ticket?.title)||randomEvents[Math.floor(Math.random()*randomEvents.length)];
 const npcCandidates=CHARACTERS.filter(c=>c.id!==state.characterId&&scrDiscovered(c.id));
 const memory=state.day===13&&state.memoryMatchRound?.week===state.day?state.memoryMatchRound:null;
 const npc=CHARACTERS.find(c=>c.id===(key?.npcId||memory?.npcId||ticket?.npcId))||npcCandidates[Math.floor(Math.random()*npcCandidates.length)]||CHARACTERS[0];
 const isKey=!!key||(!fixed[state.day]&&ev[0]==='なくした鍵');
 const action=isKey?'一緒に探す ▶':state.day===13||state.day===25?'勝負する ▶':null;
 const reply=characterEventReply(state.characterId,state.day);
 state.roomVisit455={week:state.day,characterId:state.characterId,careerId:state.sponsorCareerId,title:ev[0],npcId:npc.id};
 state.eventPending=true;save();$('room').classList.add('event');msg('！ '+ev[0]);render();
 const ready=()=>{if(isKey){keySearchEvent(npc);return;}if(state.day===13){memoryMatchEvent(npc);return;}if(state.day===25){hiLowEvent(npc);return;}roomEventChoices455(ev,npc,reply);};
 if(window.ChronicleRoomVisit){try{if(localStorage.getItem('takomin_chronicle_bgm_enabled_v1')!=='0')prepareTrainingResultAudio();}catch(e){}
  if(window.ChronicleRoomVisit.begin({npc,title:ev[0],line:ev[1],reply,owner:state.characterName||'タコ民',action,ready,knock:roomVisitKnock455}))return;}
 ready();
}
function roomEventChoices455(ev,npc,reply){
 const dialogueText=ev[1];
 const eventHtml='<div class="eventConversation"><div class="eventNpc"><img src="'+npc.url+'" alt="'+escapeCardText(npc.name)+'"><b>'+escapeCardText(npc.name)+'</b></div><div class="eventTalk"><span class="talkName">'+escapeCardText(npc.name)+'</span><p>'+escapeCardText(dialogueText)+'</p></div></div><div class="eventReply"><b>🐙 '+escapeCardText(state.characterName||'タコ民')+'</b><p>'+escapeCardText(reply)+'</p></div><div id="choices"></div>';
 let choices=window.ChronicleRoomVisit?.choices();
 if(!choices){open('💬 '+ev[0],eventHtml);playEventBlackout();$('closePanel').style.display='none';choices=$('choices');}
 for(const [label,money,hp] of ev[2]){const b=document.createElement('button');b.className='option';b.textContent='▶ '+label;b.onclick=()=>{if(state.eventDone||!state.eventPending)return;window.ChronicleRoomVisit?.result();const oldOcto=state.octo,oldHp=state.hp;state.octo=Math.max(0,state.octo+money);state.hp=Math.max(0,Math.min(maxTrainingHP(),state.hp+hp));const statKey=money>0?'speed':hp>0?'stamina':'guts';const gain=trainingGain(money>0?9:6,statKey);state.stats[statKey]=Math.min(999,state.stats[statKey]+gain);let trialText='';if([13,25,38].includes(state.day)){state.trial++;state.stats.guts=Math.min(999,state.stats.guts+8);trialText=' / 試練突破・根性＋8';}state.eventDone=true;state.eventPending=false;delete state.roomVisit455;$('room').classList.remove('event');msg(ev[0]+'：'+label+'！');const diffOcto=state.octo-oldOcto,diffHp=state.hp-oldHp;const fmt=n=>(n>=0?'+':'')+n;state.log.unshift('WEEK '+state.day+' '+ev[0]+'：'+label+' / OCTO '+fmt(diffOcto)+' / 体力 '+fmt(diffHp)+' / '+STAT_NAMES[statKey]+' +'+gain+trialText);save();render();const beforeStats={...state.stats};beforeStats[statKey]-=gain;if([13,25,38].includes(state.day))beforeStats.guts-=8;
const delta=(name,num)=>'<div class="changePill '+(num<0?'negative':'')+'"><span>'+name+'</span><strong>'+(num>=0?'+':'')+num+'</strong></div>';
const radar='<div class="eventGraph"><div class="eventGraphTitle">📈 能力の変化</div>'+radarSVG(beforeStats,state.stats)+'</div>';
const html='<div class="eventOutcome"><div class="eventBig">✨ イベント達成！</div><div class="eventSubtitle">'+ev[0]+' ／ '+label+'</div></div>'+radar+
'<div class="eventStatHero"><span>🎉 '+STAT_NAMES[statKey]+' UP!</span><strong>+'+gain+'</strong></div>'+
'<div class="changeGrid">'+delta('<i class="octo413" aria-hidden="true"></i> OCTO',diffOcto)+delta('❤️ 体力',diffHp)+'</div>'+
(trialText?'<div class="trialNotice">🏆 '+trialText.replace(' / ','')+'</div>':'')+
'<button class="option nextWeekBtn" id="eventFinish">🌟 育成を続ける ▶</button>';
open('🎊 イベントリザルト',html);$('panel').classList.add('eventResultPanel');if(window.ChronicleRoomVisit?.active())$('closePanel').style.display='none';$('eventFinish').onclick=()=>finishRoomEvent455('ありがとう！ また遊びに来るね！',true);};choices.appendChild(b)}render()}
function rentRiskModel(day,paidWeeks,balance,rent,grant=0,grantWeek=null){
 const paid=Array.isArray(paidWeeks)?paidWeeks:[];
 const week=RENT_WEEKS.find(w=>w>=day&&!paid.includes(w));
 if(week===undefined)return null;
 balance=Math.max(0,Math.floor(Number(balance)||0));
 rent=Math.max(0,Math.floor(Number(rent)||0));
 const left=week-day,short=Math.max(0,rent-balance),margin=balance-rent;
 const incoming=grantWeek!==null&&grantWeek>=day&&grantWeek<week?Math.max(0,Math.floor(Number(grant)||0)):0;
 const projected=balance+incoming,projectedShort=Math.max(0,rent-projected);
 const caution=short===0&&margin<3000&&left>0;
 if(!short&&!caution)return null;
 return {week,left,balance,rent,short,margin,incoming,grantWeek,projectedShort,caution,urgent:short>0&&projectedShort>0&&left<=1};
}
function currentRentRisk(){
 if(state.setup!=='ready'||state.roomId===null||state.evicted||state.careerEnded||state.day>MAX_WEEKS)return null;
 const room=ROOMS.find(x=>x.id===state.roomId),rent=RENT[room?.rarity||'N'],sp=sponsorCurrent(),c=state.sponsorContract;
 const paid=Array.isArray(state.sponsorPaidWeeks)?state.sponsorPaidWeeks:[];
 const grantWeek=sp&&c?SPONSOR_WEEKS.find(w=>w>=state.day&&w>=c.start&&w<=c.end&&!paid.includes(w)&&!(w===state.day&&state.eventDone)):undefined;
 return rentRiskModel(state.day,state.rentPaidWeeks,state.octo,rent,grantWeek===undefined?0:sp.pay,grantWeek??null);
}
function rentRiskDetails(m){
 const fmt=n=>n.toLocaleString('ja-JP');
 const timing=m.left===0?'本日が支払日':m.left===1?'来週が支払日':'支払いまであと '+m.left+' 週';
 const head=m.short?(m.incoming&&!m.projectedShort?'家賃の残高を確認しよう':m.urgent?'家賃不足！ 退去に注意':'家賃不足に注意'):'家賃の支払いに注意';
 const body=m.short?'現在あと '+fmt(m.short)+' OCTO 必要です。':'支払い後の残高は '+fmt(m.margin)+' OCTO です。';
 const note=m.incoming?'WEEK '+m.grantWeek+' に支援金 '+fmt(m.incoming)+' OCTO の受取予定'+(m.projectedShort?'（受取後も '+fmt(m.projectedShort)+' OCTO 不足）':'（受取後は支払い可能の見込み）')+'。':'家賃を払えないと育成終了になります。';
 return {head,timing,body,note};
}
function renderRentRisk(){
 const el=$('rentRiskBanner');if(!el)return;
 const m=currentRentRisk();el.hidden=!m;
 if(!m){el.innerHTML='';return;}
 const {head,timing,body,note}=rentRiskDetails(m),fmt=n=>n.toLocaleString('ja-JP');
 el.dataset.urgent=String(m.urgent);
 const content='<div class="rentRiskTop"><b>⚠ '+head+'</b><span>WEEK '+m.week+' ／ '+timing+'</span></div><div class="rentRiskAmounts"><span>家賃 <b>'+fmt(m.rent)+'</b></span><span>所持 <b>'+fmt(m.balance)+'</b></span></div><strong class="rentRiskShort">'+body+'</strong><small>'+note+'</small>';
 if(el.innerHTML!==content)el.innerHTML=content;
}
function showRentAdvanceWarning(m){
 const fmt=n=>n.toLocaleString('ja-JP');
 open('⚠ 家賃不足の警告','<div class="rentAdvanceCard"><small>WEEK '+m.week+' ／ 次の週は家賃支払日</small><h3>このまま進むと退去になります</h3><div><span>必要な家賃</span><b>'+fmt(m.rent)+' OCTO</b></div><div><span>現在の所持額</span><b>'+fmt(m.balance)+' OCTO</b></div><strong>あと '+fmt(m.short)+' OCTO 不足</strong><p>家賃を払えない場合、ここで育成終了です。今週に戻り、中断メニューからセーブできます。</p></div><button type="button" class="option nextWeekBtn" id="rentRiskBack">今週に戻る</button><button type="button" class="option rentRiskProceed" id="rentRiskProceed">警告を確認して次の週へ</button>');
 $('closePanel').hidden=true;
 $('rentRiskBack').onclick=()=>{close();render();};
 $('rentRiskProceed').onclick=()=>{const btn=$('rentRiskProceed');if(btn.disabled)return;btn.disabled=true;close();nextDay(true);};
}
function nextDay(skipRentWarning=false){if(bentoPending()||state.setup!=='ready'||!state.done||state.day>=MAX_WEEKS||state.eventPending||state.evicted||state.careerEnded)return false;sponsorInit();if(state.sponsorOfferStart&&!sponsorCurrent()){sponsorOffer();return false;}const risk=currentRentRisk();if(skipRentWarning!==true&&risk&&risk.left===1&&risk.short>0){showRentAdvanceWarning(risk);return false;}if(fatigueActive()){state.hp=35;state.fatigueWeek=0;}if(state.awakeLeft>0)state.awakeLeft--;state.awakeToday=false;state.day++;state.done=false;state.eventDone=false;const newlyAwake=rollAwakening();msg('次の週が始まった！');render();triggerWeeklyEvent();return true;}
function saveMenu(){
 const saved=(()=>{try{return JSON.parse(localStorage.getItem(MANUAL_SAVE_KEY)||'null')}catch(e){return null}})();
 const label=saved?'WEEK '+saved.day+' / '+(saved.characterName||'タコ民'):'まだセーブされていません';
 open('💾 中断・セーブ・再開',
 '<div class="notice">育成データとOCTOは別々に保存されます。OCTOはゲームの街と共通です。育成データを戻してもOCTOは戻りません。</div>'+
 '<p class="saveSummary">保存データ：<b>'+escapeCardText(label)+'</b></p>'+
 '<p class="saveSummary">共通OCTO残高：<b>'+sharedOctoRead().toLocaleString()+' OCTO</b></p>'+
 '<div class="pauseTiles"><button class="option saveAction" id="saveNow"><span aria-hidden="true">💾</span><b>セーブ</b><small>今の育成を保存</small></button>'+
 '<button class="option saveAction" id="loadNow" '+(!saved?'disabled':'')+'><span aria-hidden="true">↶</span><b>保存データから再開</b><small>保存した週に戻る</small></button>'+
 '<button class="option saveAction" id="goTown"><span aria-hidden="true">🏘️</span><b>ゲームの街へ</b><small>OCTOを稼ぐ</small></button><button class="option saveAction" id="pauseTitle"><span aria-hidden="true">🏰</span><b>タイトルへ戻る</b><small>セーブして終了</small></button></div>'+
 '<p class="sub">街で獲得したOCTOを使用できます。育成中に獲得・消費したOCTOも街に反映されます。</p>');
 $('pauseTitle').onclick=()=>{if(state.eventPending||window.__jetPending||window.__gachaPractice)return;try{localStorage.setItem(MANUAL_SAVE_KEY,JSON.stringify(state));save();close();chronicleShowTitle();}catch(e){alert('保存に失敗したためタイトルへ移動しませんでした。')}};
 $('saveNow').onclick=()=>{try{localStorage.setItem(MANUAL_SAVE_KEY,JSON.stringify(state));save();close();msg('💾 育成をセーブしたたこ！');render()}catch(e){alert('保存できませんでした。ブラウザの保存設定・容量を確認してください。')}};
 $('goTown').onclick=()=>{try{localStorage.setItem(MANUAL_SAVE_KEY,JSON.stringify(state));save();location.href=TOWN_URL}catch(e){alert('保存に失敗したため移動しませんでした。')}};
 if(saved)$('loadNow').onclick=()=>{
 if(!confirm('保存した週から育成を再開しますか？ 現在の育成進行は保存時点に戻ります。OCTO残高と共通図鑑は戻りません。'))return;
 if(!chronicleBookEnsure()||!chronicleBookEnsure(saved)){alert('共通図鑑への登録に失敗したため、育成データを変更していません。');return;}
 state=attachSharedOcto(JSON.parse(JSON.stringify(saved)));delete state.gender;delete state.ageGroup;
 state.eventPending=false;
 save();close();render();msg('💾 続きから再開！');
 resumeWeeklyEvents();
 };
}

$('saveGame').onclick=saveMenu;$('sponsorInfo').onclick=sponsorInfo;$('jetEndingReplay').onclick=showJETFailureEnding;
$('train').onclick=train;$('rest').onclick=rest;$('food').onclick=food;$('stats').onclick=stats;$('next').onclick=nextDay;$('home').onclick=()=>{if(!state.eventPending){close();window.scrollTo({top:0,behavior:'smooth'})}};$('book').onclick=book;$('rosterNav').onclick=()=>{if(!state.eventPending)rosterScreen()};function showGuide430(){
 const topics=[
 ['📅','1週間の流れ','トレーニングで能力を伸ばすか、休養で体力を戻そう。どちらかを週に1回選べます。','イベントでは会話の選択肢を決めてから、次の週へ。家賃と防衛戦が重なる週は家賃の支払いが先です。'],
 ['🌙','夜の防衛戦','12・24・36・48・60・72週に出撃。たこ焼きJETに乗り、夜のモンスターから街を守ろう！','各戦は最大3回。目標スコアに1回でも届けば防衛成功！ 残りの挑戦で記録を伸ばせます。最高スコアが記録されます。','戦闘中の中断も1回に数えます。3回とも目標に届かなければ育成終了です。'],
 ['🍱','ごはんと疲労','ごはんは週1回、OCTOで購入。行動回数を使わず体力を10〜25回復します。','広場でもらったたこ焼き弁当は別枠で週1個まで無料。体力と能力が上がります。','体力が0になると翌週は行動も食事もできません。その次の週に体力が35まで回復します。'],
 ['🎟️','タコロト','第3週から4週ごとに、家賃の前週に無料で1回開催。4人を左から順に選び、位置が一致した人数で賞金が決まります。','全員一致で100,000、2人で20,000、1人で5,000、0人でも1,000 OCTO。71週目の超タコロトは全賞金2倍！行動回数は減りません。'],
 ['💰','スポンサーと家賃','育成開始時と防衛成功後にスポンサーを選べます。4週ごとの支援金を受け取っても体力は減りません。','防衛に成功し、契約ミッションも達成すると追加報酬！ 家賃の支払いに備えてOCTOを残しておこう。'],
 ['💾','中断と育成の終了','下の「中断」で育成を保存。OCTOはゲームの街と共通なので、街で稼いでから「つづきから」で再開できます。','育成は最長18ヶ月（72週）。延長はありません。育成終了時の能力記録は、全21種類のタコ民ごとに自動記録されます。カードバトルでは、各タコ民の育成終了済み記録から能力合計が最も高い記録を使用できます。','「保存した育成選手」はお気に入りの育成結果を手動で保存する別枠（最大10人）です。登録しなくても過去最高の育成記録は残ります。']
 ];
 open('❔ 遊び方','<div id="guide430"><div class="mission430"><b>夜のモンスターから街を守ろう！</b><br>全72週　／　12週ごとに防衛戦</div>'+topics.map(([icon,label,...lines],i)=>'<details name="guide430" '+(i?'':'open')+'><summary>'+icon+'　'+label+'</summary><ul>'+lines.map(line=>'<li>'+line+'</li>').join('')+'</ul></details>').join('')+'</div>');
}
function settings430(options){
 const d=document.getElementById('settings430');
 if(!d)return showJETProfile();
 const sound=document.querySelector('.careerTools .chronicleBgmButton');
 if(sound)d.querySelector('.audio430').append(sound);
 d.querySelector('.audio430').hidden=!d.querySelector('.chronicleBgmButton');
 const plaza=typeof options?.avatar446==='function';
 const avatar=d.querySelector('.avatar446'),current=d.querySelector('.current446');
 if(avatar){
  avatar.hidden=!plaza;
  avatar.onclick=plaza?()=>{d.close();options.avatar446()}:null;
 }
 if(current){
  current.hidden=!plaza;
  if(plaza){
   let name=jetProfile()?.name;
   try{name=name||localStorage.getItem('ttc_user_name_v1')||localStorage.getItem('test18_auto_name_v444')}catch{}
   current.textContent=name?'現在の名前　'+name:'名前はまだ決まっていません';
  }
 }
 const profile=d.querySelector('.profile430');
 profile.textContent=plaza?'👤 名前を決める・変更する　🎲 ›':'👤 名前・ランキング公開設定　›';
 profile.onclick=()=>{d.close();showJETProfile(false,plaza?options.saved446:undefined)};
 d.showModal();
}
$('help').onclick=showGuide430;
const CHRONICLE_BACKUP_KEY='test18_chronicle_previous_career_v1';
let chronicleStarting=false,chronicleRankReady=false,chronicleArtObject='';
function chronicleHasCareer(c){return !!(c&&c.stats&&c.cards&&c.day&&(c.characterId||c.setup!=='character'||c.chronicleStarted));}
function chronicleManual(){try{const c=JSON.parse(localStorage.getItem(MANUAL_SAVE_KEY)||'null');return chronicleHasCareer(c)?c:null}catch(e){return null}}
function chronicleContinueData(){return chronicleHasCareer(state)?state:chronicleManual()}
function chronicleSetArt(src){
 const im=$('chronicleArt');im.onload=()=>{im.hidden=false;$('chronicleFallback').hidden=true;$('chronicleFallbackLogo').hidden=true};im.onerror=()=>{im.hidden=true;$('chronicleFallback').hidden=false;$('chronicleFallbackLogo').hidden=false};im.src=src;
}
function chronicleWalletRefresh(){const el=$('chronicleWallet');if(el)el.textContent='所持 '+sharedOctoRead().toLocaleString()+' OCTO（街と共通）';}
function chronicleShowTitle(){
 window.ChronicleRoomVisit?.cancel();
 chronicleWalletRefresh();
 window.__chronicleTitleActive=true;document.body.classList.add('chronicleTitleActive');document.querySelector('.app').inert=true;
 $('chronicleTitle').hidden=false;const c=chronicleContinueData();$('chronicleContinue').disabled=!c;$('chronicleSaveNote').textContent=c?(c.characterName||'育成準備中')+' / WEEK '+String(c.day).padStart(2,'0'):'セーブデータなし';roomBookSeed();window.__chronicleBgmController?.sceneChanged();
}
function chronicleHideTitle(){window.__chronicleTitleActive=false;document.body.classList.remove('chronicleTitleActive');document.querySelector('.app').inert=false;$('chronicleTitle').hidden=true;window.__chronicleBgmController?.sceneChanged();}
function chronicleCloseMovie(){chronicleStarting=false;$('chronicleOpening').hidden=true;const tools=$('chronicleOpening').querySelector('.chronicleMovieTools');if(tools)tools.style.display='';$('chronicleMovie').removeAttribute('src');}
function chronicleLaunch(){
 chronicleHideTitle();close();ensureGrowth();render();
 const begin=()=>{if(state.setup!=='ready')drawCharacter();else resumeWeeklyEvents();};
 if(!chronicleRankReady){
  chronicleRankReady=true;renderJETProfile();collectJETRankRecords();
  $('jetProfileButton').onclick=settings430;$('jetRankButton').onclick=()=>{if(typeof jrRankHub==='function')jrRankHub();else showJETRanking()};
 }
 if(!jetProfile())showJETProfile(true,begin);else{void syncJETRank();begin();}
}
function chronicleNewCareer(){
 if(!chronicleStarting)return;
 // No save or OCTO changes occur until the user has finished or explicitly skipped the movie.
 const old=chronicleContinueData();
 if(old&&!chronicleBookEnsure(old)){alert('共通図鑑への登録に失敗したため、育成データを変更していません。');chronicleCloseMovie();return;}
 if(old){try{localStorage.setItem(CHRONICLE_BACKUP_KEY,JSON.stringify(old));}catch(e){alert('以前の育成データの退避に失敗しました。育成データは変更していません。');chronicleCloseMovie();return;}}
 roomBookSeed();jetBookSync();collectJETRankRecords();
 state=attachSharedOcto(fresh());state.chronicleStarted=true;
 chronicleCloseMovie();save();chronicleLaunch();
}
let chronicleMovieTransition=false;
function chronicleTransitionToCareer(){
 if(!chronicleStarting||chronicleMovieTransition)return;
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){chronicleNewCareer();return;}
 chronicleMovieTransition=true;
 const opening=$('chronicleOpening'),cover=document.createElement('div');
 cover.className='chronicleSceneCurtain';cover.setAttribute('aria-hidden','true');
 document.body.append(cover);opening.inert=true;
 // Paint the old scene underneath the curtain until it is fully opaque.
 void cover.offsetWidth;cover.classList.add('covered');
 setTimeout(()=>{
  try{chronicleNewCareer();}
  finally{
   // The next panel is created synchronously. Let its layout paint while covered.
   setTimeout(()=>{
    cover.classList.remove('covered');
    setTimeout(()=>{cover.remove();opening.inert=false;chronicleMovieTransition=false;},720);
   },140);
  }
 },650);
}
function chronicleStartOpening(){
 if(chronicleStarting||chronicleMovieTransition)return;
 chronicleStarting=true;$('chronicleOpening').hidden=false;$('chronicleMovie').src='./opening.html?embed=1&v=360';
}
function chroniclePlayOpening(){
 if(chronicleStarting)return;const old=chronicleContinueData(),dialog=$('chronicleNewDialog');
 if(!old){chronicleStartOpening();return;}
 if(dialog.open)return;
 $('chronicleNewCurrent').textContent=(old.characterName||'育成準備中')+' / WEEK '+String(old.day).padStart(2,'0');
 if(typeof dialog.showModal==='function'){dialog.showModal();$('chronicleNewCancel').focus();}
 else if(confirm('新しく育成を始めますか？ 現在の育成は終了します。図鑑・ランキング・OCTOは引き継ぎます。'))chronicleStartOpening();
}
function chronicleContinue(){
 const c=chronicleContinueData();if(!c)return;
 if(!chronicleBookEnsure(c)){alert('共通図鑑への登録に失敗しました。保存設定を確認してから再開してください。');return;}
 if(c!==state){state=attachSharedOcto(JSON.parse(JSON.stringify(c)));delete state.gender;delete state.ageGroup;state.eventPending=false;save();}
 chronicleLaunch();
}
function chronicleInit(){
 try{chronicleBookSyncSaved();if(chronicleHasCareer(state))save();}catch(e){console.warn('Chronicle card migration:',e);alert('共通図鑑へのカード登録ができませんでした。保存設定を確認してください。育成データは消去していません。');}
 chronicleSetArt(window.CHRONICLE_TITLE_ART||'./chronicle-title.png?v=1');
 $('chronicleNew').onclick=chroniclePlayOpening;
 $('chronicleNewCancel').onclick=()=>$('chronicleNewDialog').close();
 $('chronicleNewConfirm').onclick=()=>{const dialog=$('chronicleNewDialog');if(!dialog.open)return;dialog.close();chronicleStartOpening();};
 $('chronicleNewDialog').addEventListener('close',()=>{if(!chronicleStarting&&window.__chronicleTitleActive)$('chronicleNew').focus();});
 $('chronicleContinue').onclick=chronicleContinue;
 $('chronicleJet').onclick=()=>rosterScreen();$('chronicleRooms').onclick=roomBookScreen;$('chronicleRank').onclick=()=>{if(typeof jrRankHub==='function')jrRankHub();else showJETRanking();};
 $('chronicleCancelMovie').onclick=chronicleCloseMovie;$('chronicleSkipMovie').onclick=chronicleTransitionToCareer;
 window.addEventListener('message',e=>{if(chronicleStarting&&e.origin===location.origin&&e.source===$('chronicleMovie').contentWindow&&e.data?.type==='chronicle-opening-finished')chronicleTransitionToCareer();});
 $('reset').onclick=()=>{if(state.eventPending||window.__jetPending||window.__gachaPractice)return;save();close();chronicleShowTitle();};
 chronicleShowTitle();
}

window.addEventListener('DOMContentLoaded',chronicleInit,{once:true});
window.addEventListener('storage',e=>{if(e.key===SHARED_OCTO_KEY||e.key===null){chronicleWalletRefresh();if(!window.__jetPending&&!window.__gachaPractice)render();}});
window.addEventListener('pageshow',chronicleWalletRefresh);window.addEventListener('focus',chronicleWalletRefresh);
window.addEventListener('pageshow',()=>{if(!window.__gachaPractice){render();renderJETProfile();}});window.addEventListener('focus',()=>{if(!window.__gachaPractice)render()});ensureGrowth();render();
