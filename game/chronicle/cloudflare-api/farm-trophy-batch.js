import {claimSchema} from "./farm-trophy-claims.js";
const archive = `
12 harvest よしおくん:5325 はちべえ:4108 カキ民のやま🦪:597 たむちゃん:455 あか:42
12 sales よしおくん:5300462 はちべえ:4770050 カキ民のやま🦪:702395 たむちゃん:420556 garage:4999
12 fishing よしおくん:7199 みざるいわざる🐻:5505 たむちゃん:4286 あか:3143 たこぴ🐙:2520
12 tower よしおくん:64 たむちゃん:58 みざるいわざる🐻:41 たこぴ🐙:39 あか:32
11 harvest よしおくん:4225 はちべえ:3026 たむちゃん:1075 カキ民のやま🦪:479 たこぴ:285
11 sales よしおくん:4745585 はちべえ:3596719 たむちゃん:1030495 カキ民のやま🦪:529790 たこぴ:20204
11 fishing よしおくん:7769 みざるいわざる🐻:6016 たむちゃん:4214 たこぴ:4001 garage:2888
11 tower よしおくん:55 たむちゃん:52 みざるいわざる🐻:49 たこぴ:42 カキ民のやま🦪:39
10 harvest よしおくん:5475 はちべえ:4817 garage:3167 みざるいわざる🐻:201 たむちゃん:121
10 sales はちべえ:6223825 よしおくん:5843751 garage:1295640 みざるいわざる🐻:68100 カキ民のやま🦪:25262
10 fishing よしおくん:7677 maimsi:6524 みざるいわざる🐻:5487 カキ民のやま🦪:4126 しょうたろう:3695
10 tower よしおくん:65 みざるいわざる🐻:49 カキ民のやま🦪:44 気まぐれコースケ:41 garage:39
9 harvest よしおくん:3125 はちべえ:2357 たむちゃん:1208 みざるいわざる🐻:629 たこぴ:253
9 sales よしおくん:2199462 はちべえ:2159247 たむちゃん:1163385 ＮＵ:155791 みざるいわざる🐻:69089
9 fishing よしおくん:6090 はちべえ:5973 みざるいわざる🐻:5761 たこぴ:4345 たむちゃん:4227
9 tower よしおくん:60 たむちゃん:57 みざるいわざる🐻:51 はちべえ:47 たこぴ:45
8 harvest よしおくん:5233 はちべえ:4295 みざるいわざる🐻:2058 山本:1300 たむちゃん:1116
8 sales よしおくん:5645785 はちべえ:5377405 山本:1544724 たむちゃん:1223661 みざるいわざる🐻:593343
8 fishing よしおくん:7402 甘党:6737 みざるいわざる🐻:6309 はちべえ:5266 たむちゃん:5166
8 tower よしおくん:65 甘党:61 たむちゃん:56 みざるいわざる🐻:51 たこぴ:48
7 harvest よしおくん:6317 はちべえ:5150 タコスロ:4255 山本:4005 みざるいわざる🐻:3038
7 sales よしおくん:6698856 はちべえ:6053233 山本:5124701 タコスロ:4907926 たむちゃん:1362054
7 fishing よしおくん:8656 はちべえ:8165 タコスロ:7735 みざるいわざる🐻:6546 山本:5899
7 tower よしおくん:66 タコスロ:63 たむちゃん:62 山本:51 みざるいわざる🐻:51
6 harvest よしおくん:6847 はちべえ:5159 山本:3204 みざるいわざる🐻:3014 タコスロ:1738
6 sales よしおくん:7502785 はちべえ:6514384 山本:4453450 みざるいわざる🐻:1368238 タコスロ:602699
6 fishing よしおくん:8150 はちべえ:7439 たむちゃん:6658 タコスロ:6600 みざるいわざる🐻:6462
6 tower よしおくん:60 たむちゃん:56 たこぴ:53 山本:51 みざるいわざる🐻:50
5 harvest よしおくん:5508 はちべえ:4526 山本:4440 みざるいわざる🐻:3061 不具合出たら教えてね:1949
5 sales 山本:5351656 はちべえ:5346351 よしおくん:5274909 みざるいわざる🐻:1636390 コジッキー:974120
5 fishing はちべえ:6343 よしおくん:6162 コジッキー:6110 山本:5986 きゅうべえ:5634
5 tower よしおくん:57 不具合出たら教えてね:55 山本:55 みざるいわざる🐻:53 コジッキー:48
4 harvest よしおくん:2172 山本:1925 NU:1792 みざるいわざる🐻:1006 不具合出たら教えてね:889
4 sales 山本:2042311 よしおくん:1840645 NU:1409859 くろ:101765 ブレイズ:16860
4 fishing よしおくん:5817 みざるいわざる🐻:5625 くろ:5033 不具合出たら教えてね:4539 山本:4244
4 tower よしおくん:47 みざるいわざる🐻:45 くろ:37 山本:36 たこぴ🐙:30
`;
// Fixed, owner-authorized one-time import of the public hall-of-fame snapshot.
// No request data is accepted. Never retry name matching after the receipt exists.
const q=(env,s,...a)=>env.DB.prepare(s).bind(...a);
export function archiveRows(){
 const records=[],groups=new Set();
 for(const line of archive.trim().split("\n")){
  const [m,c,...entries]=line.split(" "),month="2026-"+m.padStart(2,"0"),key=month+"/"+c;
  if(+m<4||+m>12||!["harvest","sales","fishing","tower"].includes(c)||groups.has(key)||entries.length!==5)throw Error("invalid archive");
  groups.add(key);
  const names=new Set(),scores=entries.map(e=>Number(e.split(":")[1]));
  entries.forEach((e,i)=>{
   const [name,raw]=e.split(":"),score=Number(raw);
   if(!name||names.has(name)||!Number.isSafeInteger(score)||score<=0||(i>0&&score>scores[i-1]))throw Error("invalid archive entry");
   names.add(name);records.push({month,category:c,name,score,rank:scores.indexOf(score)+1});
  });
 }
 if(groups.size!==36||records.length!==180)throw Error("incomplete archive");
 return records;
}
const receipt="farm_legacy_batch_2026_receipt";
const plan="farm_legacy_batch_2026_plan";
const readReceipt=env=>q(env,"SELECT total,granted,existing,missing,ambiguous,conflict,recipients,completed_at FROM "+receipt+" WHERE id=1").first();
let completed;
export async function runLegacyBatch(env){
 if(completed)return completed;
 const records=archiveRows();
 await env.DB.batch([
  env.DB.prepare("CREATE TABLE IF NOT EXISTS farm_legacy_trophies (player_id TEXT NOT NULL REFERENCES players(player_id), month TEXT NOT NULL, category TEXT NOT NULL CHECK(category IN ('harvest','sales','fishing','tower')), rank INTEGER NOT NULL CHECK(rank BETWEEN 1 AND 5), score INTEGER NOT NULL CHECK(score>0), granted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(player_id,month,category))"),
  env.DB.prepare("CREATE TABLE IF NOT EXISTS "+receipt+"(id INTEGER PRIMARY KEY CHECK(id=1),total INTEGER NOT NULL,granted INTEGER NOT NULL,existing INTEGER NOT NULL,missing INTEGER NOT NULL,ambiguous INTEGER NOT NULL,conflict INTEGER NOT NULL,recipients INTEGER NOT NULL,completed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)"),
  env.DB.prepare("CREATE TABLE IF NOT EXISTS "+plan+"(month TEXT NOT NULL,category TEXT NOT NULL,name TEXT NOT NULL,rank INTEGER NOT NULL,score INTEGER NOT NULL,player_id TEXT,reason TEXT NOT NULL,PRIMARY KEY(month,category,name))")
 ]);
 const old=await readReceipt(env);if(old){completed=old;return old;}
 await claimSchema(env);
 // Count all exact-name pilot accounts (binary comparison, not normalized). Only uniquely
 // matched IDs are eligible; an approved conflicting historical link is held for review.
 await env.DB.batch([
 q(env,`INSERT OR IGNORE INTO ${plan}(month,category,name,rank,score,player_id,reason)
 WITH source AS (
  SELECT json_extract(value,'$.month') month,json_extract(value,'$.category') category,
  json_extract(value,'$.name') name,json_extract(value,'$.rank') rank,json_extract(value,'$.score') score
  FROM json_each(?)
 ), matches AS (
  SELECT s.*,count(p.player_id) n,min(p.player_id) pid FROM source s
  LEFT JOIN players p ON p.username COLLATE BINARY=s.name AND p.player_id GLOB 'pilot-player-*'
  GROUP BY s.month,s.category,s.name
 )
 SELECT m.month,m.category,m.name,m.rank,m.score,CASE WHEN m.n=1 THEN m.pid ELSE NULL END,
 CASE WHEN m.n=0 THEN 'missing'
 WHEN m.n<>1 THEN 'ambiguous'
 WHEN length(m.pid)<>49 OR m.pid NOT GLOB 'pilot-player-????????-????-????-????-????????????' THEN 'conflict'
 WHEN EXISTS(SELECT 1 FROM farm_legacy_claim_rows c JOIN farm_legacy_claim_links l ON l.player_id=c.player_id
   WHERE c.month=m.month AND c.category=m.category AND c.official_name COLLATE BINARY=m.name AND c.score=m.score AND c.player_id<>m.pid) THEN 'conflict'
 WHEN EXISTS(SELECT 1 FROM farm_legacy_trophies t WHERE t.player_id=m.pid AND t.month=m.month AND t.category=m.category AND (t.rank<>m.rank OR t.score<>m.score)) THEN 'conflict'
 WHEN EXISTS(SELECT 1 FROM farm_legacy_trophies t WHERE t.player_id=m.pid AND t.month=m.month AND t.category=m.category) THEN 'existing'
 ELSE 'grant' END
 FROM matches m WHERE NOT EXISTS(SELECT 1 FROM ${receipt})`,JSON.stringify(records)),
 q(env,`INSERT OR IGNORE INTO farm_legacy_trophies(player_id,month,category,rank,score)
 SELECT player_id,month,category,rank,score FROM ${plan}
 WHERE reason='grant' AND NOT EXISTS(SELECT 1 FROM ${receipt})`),
 q(env,`INSERT OR IGNORE INTO ${receipt}(id,total,granted,existing,missing,ambiguous,conflict,recipients)
 SELECT 1,count(*),sum(reason='grant'),sum(reason='existing'),sum(reason='missing'),sum(reason='ambiguous'),sum(reason='conflict'),count(DISTINCT CASE WHEN reason IN ('grant','existing') THEN player_id END)
 FROM ${plan} HAVING count(*)=180`)
 ]);
 const result=await readReceipt(env);if(!result)throw Error("batch receipt missing");
 completed=result;return result;
}
