/* Tower CPU card collection. Add new entries here; preserve stable TC IDs. */
const TOWER_CPU_CARDS=[
  {
    "towerCardId": "TC-001",
    "name": "七か月無料の罠",
    "rarity": "N",
    "attribute": "無",
    "atk": 750,
    "def": 1250,
    "skill": "前払いの錬金術",
    "sideEffect": "毎月1個しか食べられない。",
    "story": "無料の二文字に胸が躍る。支払いは今月、完食は八か月後だった。",
    "shopLine": "計算は合ってますよ。",
    "template": "tower-cpu-cards/cpu-001.webp"
  },
  {
    "towerCardId": "TC-002",
    "name": "夕暮れの指定席",
    "rarity": "SR",
    "attribute": "自然",
    "atk": 1700,
    "def": 4300,
    "skill": "思い出のぬくもり",
    "sideEffect": "少しだけ帰りたくなくなる。",
    "story": "いつもの席に、今もあの人がいる気がした。焼ける音が二人の時間を結ぶ。",
    "shopLine": "今日も、いつもの味で。",
    "template": "tower-cpu-cards/cpu-002.webp"
  },
  {
    "towerCardId": "TC-003",
    "name": "ワンエイティの鉄板",
    "rarity": "R",
    "attribute": "炎",
    "atk": 2830,
    "def": 1170,
    "skill": "百八十連返し",
    "sideEffect": "店主の腕がもう一本欲しい。",
    "story": "ダーツで180点を出した客。約束を守るため、鉄板の上で店主の限界突破が始まった。",
    "shopLine": "誰だ、この企画を考えたの。",
    "template": "tower-cpu-cards/cpu-003.webp"
  },
  {
    "towerCardId": "TC-004",
    "name": "灼熱のたこ焼き街道",
    "rarity": "UR",
    "attribute": "炎",
    "atk": 5200,
    "def": 2800,
    "skill": "炎斧・ソースブレイク",
    "sideEffect": "道のたこ焼きが気になる。",
    "story": "勇者を導く一列のたこ焼き。宝箱の先に待つのは、灼熱の守護者だった。",
    "shopLine": "寄り道してもいいよ。",
    "template": "tower-cpu-cards/cpu-004.webp"
  },
  {
    "towerCardId": "TC-005",
    "name": "半世紀の備蓄",
    "rarity": "N",
    "attribute": "自然",
    "atk": 550,
    "def": 1450,
    "skill": "時を超える一球",
    "sideEffect": "開けると時代を感じる。",
    "story": "五十年後の架空のたこ焼き。店主は未来でも変わらず焼きたてを目指す。",
    "shopLine": "これはゲームの中の話。",
    "template": "tower-cpu-cards/cpu-005.webp"
  },
  {
    "towerCardId": "TC-006",
    "name": "鉄板の覚醒",
    "rarity": "SR",
    "attribute": "炎",
    "atk": 4050,
    "def": 1950,
    "skill": "灼熱・八球乱舞",
    "sideEffect": "ソースまで熱くなる。",
    "story": "限界を超えた店主の情熱が炎となり、八つのたこ焼きが夜空を照らした。",
    "shopLine": "気合いだけは焼きすぎ注意。",
    "template": "tower-cpu-cards/cpu-006.webp"
  },
  {
    "towerCardId": "TC-007",
    "name": "転売禁止焼き事件",
    "rarity": "R",
    "attribute": "無",
    "atk": 1100,
    "def": 2900,
    "skill": "規約違反・封印",
    "sideEffect": "反省文が長くなる。",
    "story": "街の架空の取調室に運ばれた一皿。ルールを守る大切さを、焦げた味が語る。",
    "shopLine": "カードは楽しく集めよう。",
    "template": "tower-cpu-cards/cpu-007.webp"
  },
  {
    "towerCardId": "TC-008",
    "name": "聖夜の一球",
    "rarity": "N",
    "attribute": "水",
    "atk": 1280,
    "def": 720,
    "skill": "クリスマス・タコマジック",
    "sideEffect": "トナカイの機嫌が悪くなる。",
    "story": "聖夜の店先で現れた巨大なたこ焼き。助手は驚くより先に鉄板を見つめた。",
    "shopLine": "プレゼントは焼きたてで。",
    "template": "tower-cpu-cards/cpu-008.webp"
  },
  {
    "towerCardId": "TC-009",
    "name": "港の二大王者",
    "rarity": "R",
    "attribute": "水",
    "atk": 2350,
    "def": 1650,
    "skill": "虹色タコスイング",
    "sideEffect": "勝負を忘れて食べたくなる。",
    "story": "港で激突するタコヤキキングとカキキング。勝負の行方はまだ誰にも分からない。",
    "shopLine": "どっちも応援してるよ。",
    "template": "tower-cpu-cards/cpu-009.webp"
  },
  {
    "towerCardId": "TC-010",
    "name": "海辺のたこ焼き王",
    "rarity": "LR",
    "attribute": "水",
    "atk": 5850,
    "def": 4150,
    "skill": "王座・潮風の祝福",
    "sideEffect": "観客までお腹がすく。",
    "story": "海辺に集う人々の歓声。王は黄金の椅子から、一球の幸せをみんなに分けた。",
    "shopLine": "王様もおかわりどうぞ。",
    "template": "tower-cpu-cards/cpu-010.webp"
  }
];
function fixedTowerCPUDeck(rarities,attrs,rng){
 const used=new Map();
 return rarities.map((rarity,i)=>{
  const same=TOWER_CPU_CARDS.filter(c=>c.rarity===rarity);
  if(!same.length)throw new Error("Missing CPU rarity "+rarity);
  // Maximize distinct cards of each required rarity before repeating any.
  // When repeats are unavoidable, distribute them evenly; affinity breaks ties.
  const count=c=>used.get(c.towerCardId)||0;
  const min=Math.min(...same.map(count));
  const least=same.filter(c=>count(c)===min);
  const preferred=least.filter(c=>c.attribute===attrs[i]);
  const options=preferred.length?preferred:least;
  const c=options[Math.floor(rng()*options.length)];
  used.set(c.towerCardId,count(c)+1);
  return {...c,id:'cpu-tower-'+i+'-'+c.towerCardId};
 });
}

export {TOWER_CPU_CARDS,fixedTowerCPUDeck};
