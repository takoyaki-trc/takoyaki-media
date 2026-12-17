/* Social room appearances, not training state. Legacy unlocks are client asserted. */
const IDS=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12]);
const AVATAR=/^(?:TN-0(?:5[2-9]|6[0-9])|SCR-07[012])$/;
const q=(env,s,...a)=>env.DB.prepare(s).bind(...a);
const json=(x,status=200)=>Response.json(x,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
let ready;
function schema(env){return ready||(ready=env.DB.prepare("CREATE TABLE IF NOT EXISTS social_room_profiles (player_id TEXT PRIMARY KEY REFERENCES players(player_id), room_id INTEGER CHECK(room_id IS NULL OR room_id BETWEEN 0 AND 12), avatar_id TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)").run().catch(e=>{ready=null;throw e;}));}
export async function roomSnapshot(env,id){
 await schema(env);
 const a=await env.DB.batch([
 q(env,"SELECT room_id,avatar_id FROM social_room_profiles WHERE player_id=?",id),
 q(env,"SELECT r.player_id,unixepoch()-a.last_seen AS inactive,p.username,r.room_id,COALESCE(sp.avatar_id,r.avatar_id) AS avatar_id FROM social_room_profiles r JOIN players p ON p.player_id=r.player_id LEFT JOIN market_shop_profiles sp ON sp.player_id=r.player_id LEFT JOIN chronicle_activity a ON a.player_id=r.player_id WHERE r.player_id<>? AND r.player_id GLOB 'pilot-player-*' ORDER BY a.last_seen DESC,r.updated_at DESC,r.player_id LIMIT 30",id)
 ]);
 return json({room_version:1,self:a[0].results[0]||null,players:a[1].results});
}
export async function saveRoom(env,id,d){
 if(!d||typeof d!=="object"||typeof d.avatar_id!=="string"||!AVATAR.test(d.avatar_id)||!Array.isArray(d.unlocked)||d.unlocked.length>IDS.size||!d.unlocked.every(x=>IDS.has(x))||(d.room_id!==null&&(!IDS.has(d.room_id)||!d.unlocked.includes(d.room_id))))return json({error:"未獲得のお部屋または不正な設定です"},400);
 await schema(env);
 await env.DB.batch([
 q(env,"INSERT INTO social_room_profiles(player_id,room_id,avatar_id) VALUES (?,?,?) ON CONFLICT(player_id) DO UPDATE SET room_id=excluded.room_id,avatar_id=excluded.avatar_id,updated_at=CURRENT_TIMESTAMP",id,d.room_id,d.avatar_id),
 q(env,"INSERT INTO market_shop_profiles(player_id,avatar_id) VALUES (?,?) ON CONFLICT(player_id) DO UPDATE SET avatar_id=excluded.avatar_id,updated_at=CURRENT_TIMESTAMP",id,d.avatar_id)
 ]);
 return json({saved:true,room_id:d.room_id});
}