/* Social room appearances, not training state. Legacy unlocks are client asserted. */
const IDS=new Set(Array.from({length:36},(_,id)=>id));
const AVATAR=/^(?:TN-0(?:5[2-9]|6[0-9])|SCR-07[012])$/;
const q=(env,s,...a)=>env.DB.prepare(s).bind(...a);
const json=(x,status=200)=>Response.json(x,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
let ready;
// D1 batch is transactional: preserve every existing profile while widening its CHECK.
const createRoomTable=(name,ifMissing=false)=>"CREATE TABLE "+(ifMissing?"IF NOT EXISTS ":"")+name+" (player_id TEXT PRIMARY KEY REFERENCES players(player_id), room_id INTEGER CHECK(room_id IS NULL OR room_id BETWEEN 0 AND 35), avatar_id TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)";
export function ensureRoomSchema(env){
 return ready||(ready=(async()=>{
  await env.DB.prepare(createRoomTable("social_room_profiles",true)).run();
  const info=await env.DB.prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name='social_room_profiles'").first();
  if(/BETWEEN\s+0\s+AND\s+35\b/i.test(info?.sql||""))return;
  if(!/BETWEEN\s+0\s+AND\s+12\b/i.test(info?.sql||""))throw Error("Unexpected social room schema");
  await env.DB.batch([
   env.DB.prepare(createRoomTable("social_room_profiles_v449")),
   env.DB.prepare("INSERT INTO social_room_profiles_v449(player_id,room_id,avatar_id,updated_at) SELECT player_id,room_id,avatar_id,updated_at FROM social_room_profiles"),
   env.DB.prepare("DROP TABLE social_room_profiles"),
   env.DB.prepare("ALTER TABLE social_room_profiles_v449 RENAME TO social_room_profiles")
  ]);
 })().catch(e=>{ready=null;throw e;}));
}
export async function roomSnapshot(env,id){
 await ensureRoomSchema(env);
 const a=await env.DB.batch([
 q(env,"SELECT room_id,avatar_id FROM social_room_profiles WHERE player_id=?",id),
 q(env,"SELECT r.player_id,unixepoch()-a.last_seen AS inactive,p.username,r.room_id,COALESCE(sp.avatar_id,r.avatar_id) AS avatar_id FROM social_room_profiles r JOIN players p ON p.player_id=r.player_id LEFT JOIN market_shop_profiles sp ON sp.player_id=r.player_id LEFT JOIN chronicle_activity a ON a.player_id=r.player_id WHERE r.player_id<>? AND r.player_id GLOB 'pilot-player-*' ORDER BY a.last_seen DESC,r.updated_at DESC,r.player_id LIMIT 30",id)
 ]);
 return json({room_version:1,self:a[0].results[0]||null,players:a[1].results});
}
export async function saveRoom(env,id,d){
 if(!d||typeof d!=="object"||typeof d.avatar_id!=="string"||!AVATAR.test(d.avatar_id)||!Array.isArray(d.unlocked)||d.unlocked.length>IDS.size||!d.unlocked.every(x=>IDS.has(x))||(d.room_id!==null&&(!IDS.has(d.room_id)||!d.unlocked.includes(d.room_id))))return json({error:"未獲得のお部屋または不正な設定です"},400);
 await ensureRoomSchema(env);
 await env.DB.batch([
 q(env,"INSERT INTO social_room_profiles(player_id,room_id,avatar_id) VALUES (?,?,?) ON CONFLICT(player_id) DO UPDATE SET room_id=excluded.room_id,avatar_id=excluded.avatar_id,updated_at=CURRENT_TIMESTAMP",id,d.room_id,d.avatar_id),
 q(env,"INSERT INTO market_shop_profiles(player_id,avatar_id) VALUES (?,?) ON CONFLICT(player_id) DO UPDATE SET avatar_id=excluded.avatar_id,updated_at=CURRENT_TIMESTAMP",id,d.avatar_id)
 ]);
 return json({saved:true,room_id:d.room_id});
}