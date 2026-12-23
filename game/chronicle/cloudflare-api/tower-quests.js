// Authenticated quest rewards; the server calculates progress from committed activity.
const q=(env,s,...a)=>env.DB.prepare(s).bind(...a);
const json=(x,status=200)=>Response.json(x,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const day=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,10);
export function questWeek(date){const x=new Date(date+"T00:00:00Z");x.setUTCDate(x.getUTCDate()-(x.getUTCDay()+6)%7);return x.toISOString().slice(0,10)}
const DAILY=[
 ["check","掲示板を確認しよう","今日のクエストを確認する",1,3,"check"],
 ["visit","お宅訪問","ほかのタコ民の家に遊びに行く",1,3,"visit"],
 ["stamp","あいさつをしよう","ほかのタコ民にスタンプを送る",1,3,"stamp"],
 ["gift","おすそ分け","ほかのタコ民に手土産を贈る",1,3,"gift"],
 ["battle","タワーに挑戦","すごろくタワーのカードバトルを最後まで1回戦う",1,3,"battle"],
 ["train","今日のトレーニング","育成ルームでトレーニングを1回行う",1,3,"train"],
 ["market","青空フリマへ","青空フリマを訪れる（購入不要）",1,3,"market"]
];
// Keep today's already-visible quests intact during rollout; rotate at the next 00:00 JST.
const ROTATION_START="2026-12-25";
const ROTATION=[
 ["自由行動の日",{check:1,train:1,market:1,visit:1,stamp:1,gift:1,battle:1}], // Sun
 ["トレーニングの日",{check:1,train:2,market:1,visit:1,stamp:1,battle:1}],
 ["ふれあいの日",{check:1,train:1,market:1,visit:2,stamp:2,gift:1}],
 ["タワーチャレンジの日",{check:1,train:1,market:1,visit:1,stamp:1,battle:2}],
 ["おすそ分けの日",{check:1,train:1,market:1,visit:1,gift:2,battle:1}],
 ["街をめぐる日",{check:1,train:1,market:1,visit:2,gift:1,stamp:1}],
 ["冒険の日",{check:1,train:2,market:1,stamp:1,gift:1,battle:2}]
];
const VARIANTS={train:["特訓に励もう","育成ルームでトレーニングを2回行う"],visit:["お宅めぐり","ほかのタコ民の家を2軒訪問する"],stamp:["あいさつの輪","ほかのタコ民2人にスタンプを送る"],gift:["おすそ分け名人","ほかのタコ民2人に手土産を贈る"],battle:["タワー連戦","すごろくタワーのカードバトルを最後まで2回戦う"]};
export function dailyPlan(date){
 const weekday=new Date(date+"T00:00:00Z").getUTCDay();
 if(date<ROTATION_START)return {weekday,theme:"自由行動の日",defs:DAILY};
 const [theme,targets]=ROTATION[weekday];
 return {weekday,theme,defs:DAILY.filter(d=>targets[d[0]]).map(d=>targets[d[0]]===1?d:[d[0],...VARIANTS[d[0]],targets[d[0]],d[4],d[5]])};
}
const WEEKLY=[
 ["active","タコ民の日課","5日間、掲示板を確認する",5,10,"check"],
 ["friends","街の交流マスター","お宅訪問を7回行う（同じ相手は1日1回）",7,10,"visit"],
 ["fighter","タワーの挑戦者","すごろくタワーのカードバトルを最後まで10回戦う",10,10,"battle"],
 ["coach","育成に夢中","育成ルームでトレーニングを10回行う",10,10,"train"],
 ["shopper","フリマめぐり","3日間、青空フリマを訪れる（購入不要）",3,10,"market"]
];
const CAPS={daily:15,weekly:30};
let ready;
export function questSchema(env){return ready||(ready=env.DB.batch([
 env.DB.prepare("CREATE TABLE IF NOT EXISTS tower_quest_checkins (player_id TEXT NOT NULL, day_jst TEXT NOT NULL, PRIMARY KEY(player_id,day_jst))"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS tower_quest_claims (player_id TEXT NOT NULL, period TEXT NOT NULL, quest_id TEXT NOT NULL, month TEXT NOT NULL, dice INTEGER NOT NULL CHECK(dice>0), PRIMARY KEY(player_id,period,quest_id))"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS tower_quest_activities (player_id TEXT NOT NULL,kind TEXT NOT NULL,activity_key TEXT NOT NULL,day_jst TEXT NOT NULL,PRIMARY KEY(player_id,kind,activity_key))"),
 env.DB.prepare("CREATE INDEX IF NOT EXISTS tower_quest_activity_day ON tower_quest_activities(player_id,day_jst,kind)"),
 env.DB.prepare("CREATE INDEX IF NOT EXISTS tower_quest_month ON tower_quest_claims(player_id,month)"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS tower_live_seasons (month TEXT PRIMARY KEY, rev INTEGER NOT NULL, payload TEXT NOT NULL)")
]).catch(e=>{ready=null;throw e}))}
export async function questEarned(env,id,month){await questSchema(env);const r=await q(env,"SELECT COALESCE(SUM(dice),0) AS total FROM tower_quest_claims WHERE player_id=? AND month=?",id,month).first();return Number(r?.total)||0}
export function questBalance(p,earned,date){const credit=p?.questVersion===1?Number(p.questCredit)||0:0;const old=p?.questVersion===1||p?.day===date?Number(p?.remaining)||0:0;return Math.max(0,old+Math.max(0,earned-credit))}
export function applyQuestDice(p,earned,date){const dirty=p.questVersion!==1||p.day!==date||p.questCredit!==earned;const remaining=questBalance(p,earned,date);if(p.day!==date){p.day=date;p.rolls={}}p.remaining=remaining;p.questVersion=1;p.questCredit=earned;return dirty}
function rows(defs,period,counts,claimed){const order={check:0,train:1,market:2,visit:3,stamp:4,gift:5,battle:6,active:0,coach:1,shopper:2,friends:3,fighter:4};return [...defs].sort((a,b)=>order[a[0]]-order[b[0]]).map(([id,title,desc,target,reward,key])=>({id,title,desc,target,reward,progress:Math.min(target,Math.max(0,Number(counts[key])||0)),claimed:claimed.has(period+":"+id)}))}
async function snapshot(env,id,date){
 const week=questWeek(date),month=date.slice(0,7),prior=week.slice(0,7);
 const [checkins,claims,tower,socialTable,activities]=await env.DB.batch([
 q(env,"SELECT day_jst FROM tower_quest_checkins WHERE player_id=? AND day_jst BETWEEN ? AND ?",id,week,date),
 q(env,"SELECT period,quest_id,dice,month FROM tower_quest_claims WHERE player_id=? AND (period=? OR period=? OR month=?)",id,date,week,month),
 q(env,"SELECT month,payload FROM tower_live_seasons WHERE month IN (?,?)",prior,month),
 q(env,"SELECT name FROM sqlite_master WHERE type='table' AND name='social_room_events'"),
 q(env,"SELECT kind,day_jst,COUNT(*) AS n FROM tower_quest_activities WHERE player_id=? AND day_jst BETWEEN ? AND ? GROUP BY kind,day_jst",id,week,date)
 ]);
 let events=[];if(socialTable.results.length){const result=await q(env,"SELECT day_jst,bucket,COUNT(*) AS n FROM social_room_events WHERE sender_id=? AND day_jst BETWEEN ? AND ? GROUP BY day_jst,bucket",id,week,date).all();events=result.results}
 const dates=checkins.results.map(r=>r.day_jst),daily={check:dates.includes(date)?1:0,visit:0,stamp:0,gift:0,battle:0,train:0,market:0},weekly={check:dates.length,visit:0,stamp:0,gift:0,battle:0,train:0,market:0};let player=null;
 for(const r of events){if(!["visit","stamp","gift"].includes(r.bucket))continue;weekly[r.bucket]+=Number(r.n)||0;if(r.day_jst===date)daily[r.bucket]+=Number(r.n)||0}
 for(const r of activities.results){if(!["train","market"].includes(r.kind))continue;weekly[r.kind]+=Number(r.n)||0;if(r.day_jst===date)daily[r.kind]+=Number(r.n)||0}
 for(const r of tower.results){const p=JSON.parse(r.payload).players[id];if(r.month===month)player=p;for(const [when,n] of Object.entries(p?.questBattles||{})){if(when>=week&&when<=date){weekly.battle+=Number(n)||0;if(when===date)daily.battle+=Number(n)||0}}}
 const plan=dailyPlan(date),claimed=new Set(claims.results.map(r=>r.period+":"+r.quest_id)),earned=claims.results.filter(r=>r.month===month).reduce((n,r)=>n+Number(r.dice),0);
 return {questVersion:1,caps:CAPS,date,week,month,remaining:questBalance(player,earned,date),weekday:plan.weekday,theme:plan.theme,daily:rows(plan.defs,date,daily,claimed),weekly:rows(WEEKLY,week,weekly,claimed)};
}
export async function handleQuests(env,id,d){
 if(!d||!["view","claim","activity"].includes(d.action))return json({error:"不明な操作"},400);
 await questSchema(env);const date=day();
 if(d.action==="activity"){
  if(d.date!==date)return json({error:"活動期限切れ"},409);
  let key;if(d.kind==="market")key=date;else if(d.kind==="train"&&typeof d.career==="string"&&/^[a-zA-Z0-9_:-]{1,128}$/.test(d.career)&&Number.isInteger(d.week)&&d.week>=1&&d.week<=60)key=d.career+":"+d.week;else return json({error:"活動データが不正"},400);
  const r=await q(env,"INSERT OR IGNORE INTO tower_quest_activities(player_id,kind,activity_key,day_jst) VALUES (?,?,?,?)",id,d.kind,key,date).run();return json({ok:true,recorded:r.meta.changes===1});
 }
 await q(env,"INSERT OR IGNORE INTO tower_quest_checkins(player_id,day_jst) VALUES (?,?)",id,date).run();
 const initial=await snapshot(env,id,date);
 if(d.action==="view")return json(initial);
 if(!["daily","weekly"].includes(d.group))return json({error:"クエストが不正です"},400);
 const period=d.group==="daily"?initial.date:initial.week;if(d.period!==period)return json({error:"期間が変わりました。更新してください"},409);
 const item=initial[d.group].find(x=>x.id===d.id);if(!item)return json({error:"クエストが不正です"},400);
 if(item.progress<item.target&&!item.claimed)return json({error:"クエストは未達成です"},409);
 if(day()!==date)return json({error:"期間が変わりました。更新してください"},409);
 const ids=(d.group==="daily"?DAILY:WEEKLY).map(x=>x[0]),slots=ids.map(()=>"?").join(",");
 const result=await q(env,"INSERT OR IGNORE INTO tower_quest_claims(player_id,period,quest_id,month,dice) SELECT ?,?,?,?,? WHERE (SELECT COALESCE(SUM(dice),0) FROM tower_quest_claims WHERE player_id=? AND period=? AND quest_id IN ("+slots+"))+?<=?",id,period,item.id,initial.month,item.reward,id,period,...ids,item.reward,CAPS[d.group]).run();
 const latest=await snapshot(env,id,date);
 if(!result.meta.changes&&!latest[d.group].find(x=>x.id===item.id)?.claimed)return json({error:"この期間の報酬上限に達しました"},409);
 return json({...latest,received:result.meta.changes===1?item.reward:0});
}
