/* Server-authoritative social events, with no economy or training mutations. */
const PID=/^pilot-player-[a-f0-9-]{36}$/;
const BONUS=Object.freeze({"agedama":{"power":5},"salt":{"speed":5},"spicy":{"guts":5},"oyster":{"stamina":5},"mentai":{"tech":5},"teritama":{"power":3,"stamina":2},"plain":{"speed":1,"power":1,"tech":1,"stamina":1,"guts":1}});
const FLAVORS=new Set(Object.keys(BONUS));
const TYPES=new Set(["visit","hello","like","bye","gift"]);
const q=(env,s,...a)=>env.DB.prepare(s).bind(...a);
const json=(x,status=200)=>Response.json(x,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const day=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,10);
let ready;
function schema(env){return ready||(ready=env.DB.batch([
 env.DB.prepare("CREATE TABLE IF NOT EXISTS social_room_profiles (player_id TEXT PRIMARY KEY REFERENCES players(player_id), room_id INTEGER CHECK(room_id IS NULL OR room_id BETWEEN 0 AND 12), avatar_id TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS social_room_events (event_id TEXT PRIMARY KEY, sender_id TEXT NOT NULL REFERENCES players(player_id), recipient_id TEXT NOT NULL REFERENCES players(player_id), day_jst TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('visit','hello','like','bye','gift')), bucket TEXT NOT NULL CHECK(bucket IN ('visit','stamp','gift')), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, read_at TEXT, claimed_at TEXT, CHECK(sender_id<>recipient_id), UNIQUE(sender_id,recipient_id,day_jst,bucket))"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS social_gift_flavors (event_id TEXT PRIMARY KEY REFERENCES social_room_events(event_id), flavor TEXT NOT NULL)"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS social_gift_uses (event_id TEXT PRIMARY KEY REFERENCES social_room_events(event_id), player_id TEXT NOT NULL REFERENCES players(player_id), career_id TEXT NOT NULL, week INTEGER NOT NULL, used_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(player_id,career_id,week))"),
 env.DB.prepare("CREATE INDEX IF NOT EXISTS social_room_events_inbox ON social_room_events(recipient_id,created_at)"),
 env.DB.prepare("CREATE INDEX IF NOT EXISTS social_room_events_month ON social_room_events(day_jst,recipient_id,kind)")
]).catch(e=>{ready=null;throw e;}));}
export async function sendInteraction(env,id,d){
 const target=d?.recipient_id,kind=d?.kind;
 if(typeof target!=="string"||!PID.test(target)||target===id||!TYPES.has(kind))return json({error:"交流相手または操作が不正です"},400);
 const flavor=d.flavor??"plain";if(kind==="gift"&&!FLAVORS.has(flavor))return json({error:"たこ焼きの種類が不正です"},400);
 await schema(env);const date=day(),bucket=kind==="visit"||kind==="gift"?kind:"stamp",event="social-"+crypto.randomUUID();
 const a=await env.DB.batch([
 q(env,"INSERT OR IGNORE INTO social_room_events(event_id,sender_id,recipient_id,day_jst,kind,bucket) SELECT ?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM social_room_profiles WHERE player_id=?) AND EXISTS(SELECT 1 FROM social_room_profiles WHERE player_id=?)",event,id,target,date,kind,bucket,id,target),
 q(env,"INSERT OR IGNORE INTO social_gift_flavors(event_id,flavor) SELECT event_id,? FROM social_room_events WHERE event_id=? AND kind='gift'",flavor,event),
 q(env,"SELECT event_id,kind FROM social_room_events WHERE sender_id=? AND recipient_id=? AND day_jst=? AND bucket=?",id,target,date,bucket)
 ]);
 const row=a[2].results[0];return row?json({saved:true,created:a[0].meta.changes===1,kind:row.kind,day_jst:date}):json({error:"公開されたお部屋が見つかりません"},409);
}
export async function interactionSnapshot(env,id,target){
 if(target!==null&&(!PID.test(target)||target===id))return json({error:"交流相手が不正です"},400);
 await schema(env);const date=day(),month=date.slice(0,7),start=month+"-01";
 const fields="e.event_id,e.kind,e.created_at,e.read_at,e.claimed_at,p.username AS sender_name,COALESCE((SELECT flavor FROM social_gift_flavors f WHERE f.event_id=e.event_id),'plain') AS flavor";
 const a=await env.DB.batch([
 q(env,"SELECT "+fields+" FROM social_room_events e JOIN players p ON p.player_id=e.sender_id WHERE e.recipient_id=? ORDER BY (e.read_at IS NULL) DESC,e.created_at DESC,e.event_id DESC LIMIT 80",id),
 q(env,"SELECT "+fields+" FROM social_room_events e JOIN players p ON p.player_id=e.sender_id WHERE e.recipient_id=? AND e.kind='gift' AND e.claimed_at IS NULL ORDER BY e.created_at DESC,e.event_id DESC LIMIT 80",id),
 q(env,"SELECT COUNT(CASE WHEN read_at IS NULL THEN 1 END) AS unread,COUNT(CASE WHEN kind='gift' AND claimed_at IS NULL THEN 1 END) AS pending_gifts,COUNT(CASE WHEN kind='gift' AND claimed_at IS NOT NULL THEN 1 END) AS received_gifts,COUNT(CASE WHEN kind='like' THEN 1 END) AS likes FROM social_room_events WHERE recipient_id=?",id),
 q(env,"SELECT e.event_id,e.kind,e.created_at,COALESCE((SELECT flavor FROM social_gift_flavors f WHERE f.event_id=e.event_id),'plain') AS flavor,p.username AS recipient_name FROM social_room_events e JOIN players p ON p.player_id=e.recipient_id WHERE e.sender_id=? ORDER BY e.created_at DESC,e.event_id DESC LIMIT 80",id),
 q(env,"SELECT kind FROM social_room_events WHERE sender_id=? AND recipient_id=? AND day_jst=?",id,target||"",date),
 q(env,"SELECT p.player_id,p.username,COUNT(DISTINCT CASE WHEN e.kind='visit' THEN e.sender_id END) AS visitors,COUNT(CASE WHEN e.kind='like' THEN 1 END) AS likes,COUNT(CASE WHEN e.kind='gift' THEN 1 END) AS gifts FROM social_room_events e JOIN players p ON p.player_id=e.recipient_id WHERE e.day_jst>=? AND e.day_jst<=? GROUP BY p.player_id,p.username",start,date)
 ]);
 return json({interaction_version:1,day_jst:date,month,inbox:a[0].results,gifts:a[1].results,stats:a[2].results[0],outgoing:a[3].results,today:a[4].results.map(r=>r.kind),ranking:a[5].results});
}
export async function readInteractions(env,id,d){
 const ids=d?.event_ids;
 if(!Array.isArray(ids)||ids.length>80||!ids.every(x=>typeof x==="string"&&/^social-[a-f0-9-]{36}$/.test(x)))return json({error:"通知番号が不正です"},400);
 await schema(env);const unique=[...new Set(ids)];if(unique.length)await q(env,"UPDATE social_room_events SET read_at=COALESCE(read_at,CURRENT_TIMESTAMP) WHERE recipient_id=? AND event_id IN ("+unique.map(()=>"?").join(",")+")",id,...unique).run();
 return json({read:true});
}
export async function claimGift(env,id,d){
 const event=d?.event_id;if(typeof event!=="string"||!/^social-[a-f0-9-]{36}$/.test(event))return json({error:"手土産番号が不正です"},400);
 await schema(env);
 const a=await env.DB.batch([
 q(env,"UPDATE social_room_events SET claimed_at=CURRENT_TIMESTAMP,read_at=COALESCE(read_at,CURRENT_TIMESTAMP) WHERE event_id=? AND recipient_id=? AND kind='gift' AND claimed_at IS NULL AND (SELECT COUNT(*) FROM social_room_events e WHERE e.recipient_id=? AND e.kind='gift' AND e.claimed_at IS NOT NULL AND NOT EXISTS(SELECT 1 FROM social_gift_uses u WHERE u.event_id=e.event_id))<30",event,id,id),
 q(env,"SELECT claimed_at FROM social_room_events WHERE event_id=? AND recipient_id=? AND kind='gift'",event,id)
 ]);
 return a[1].results[0]?.claimed_at?json({claimed:true,created:a[0].meta.changes===1}):json({error:"受け取れる手土産がないか、お弁当の所持上限（30個）です"},409);
}

export async function giftInventory(env,id){
 await schema(env);
 const a=await q(env,"SELECT e.event_id,p.username AS sender_name,COALESCE(f.flavor,'plain') AS flavor FROM social_room_events e JOIN players p ON p.player_id=e.sender_id LEFT JOIN social_gift_flavors f ON f.event_id=e.event_id WHERE e.recipient_id=? AND e.kind='gift' AND e.claimed_at IS NOT NULL AND NOT EXISTS(SELECT 1 FROM social_gift_uses u WHERE u.event_id=e.event_id) ORDER BY e.claimed_at,e.event_id LIMIT 100",id).all();
 return json({gift_version:1,bonus_version:1,items:a.results.map(r=>({...r,bonus:BONUS[r.flavor]||BONUS.plain}))});
}
export async function useGift(env,id,d){
 const event=d?.event_id,career=d?.career_id,week=d?.week;
 if(typeof event!=="string"||!/^social-[a-f0-9-]{36}$/.test(event)||typeof career!=="string"||!/^[a-zA-Z0-9_-]{1,100}$/.test(career)||!Number.isInteger(week)||week<1||week>72)return json({error:"お弁当の使用情報が不正です",committed:false},400);
 await schema(env);
 const a=await env.DB.batch([
 q(env,"INSERT OR IGNORE INTO social_gift_uses(event_id,player_id,career_id,week) SELECT event_id,recipient_id,?,? FROM social_room_events WHERE event_id=? AND recipient_id=? AND kind='gift' AND claimed_at IS NOT NULL",career,week,event,id),
 q(env,"SELECT u.event_id,u.career_id,u.week,p.username AS sender_name,COALESCE(f.flavor,'plain') AS flavor FROM social_gift_uses u JOIN social_room_events e ON e.event_id=u.event_id JOIN players p ON p.player_id=e.sender_id LEFT JOIN social_gift_flavors f ON f.event_id=e.event_id WHERE u.event_id=? AND u.player_id=?",event,id)
 ]);
 const r=a[1].results[0];return r&&r.career_id===career&&r.week===week?json({used:true,committed:true,heal:20,bonus_version:1,bonus:BONUS[r.flavor]||BONUS.plain,...r}):json({error:"未所持・使用済み、または今週は使用済みです",committed:false},409);
}
