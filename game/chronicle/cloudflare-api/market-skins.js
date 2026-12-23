/* Market counter ownership, equipped appearance and OCTO settlement.
 * Prices are server-defined; the existing common wallet journal is reused. */
const PRICES=Object.freeze({"wood":0,"cardboard":5000,"rust":12000,"cheese":18000,"takoyaki":25000,"brick":35000,"cake":48000,"slime":65000,"machine":85000,"ice":110000,"amethyst":145000,"neon":190000,"lava":220000,"dragon":250000,"cash":330000,"gold":450000,"rainbow":480000});
const valid=id=>typeof id==="string"&&Object.hasOwn(PRICES,id);
const q=(env,s,...a)=>env.DB.prepare(s).bind(...a);
const json=(x,status=200)=>Response.json(x,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
let ready;
export function schema(env){return ready||(ready=env.DB.batch([
 env.DB.prepare("CREATE TABLE IF NOT EXISTS common_octo_wallets (player_id TEXT PRIMARY KEY REFERENCES players(player_id), balance INTEGER NOT NULL DEFAULT 0 CHECK(balance BETWEEN 0 AND 999999999999), imported INTEGER NOT NULL DEFAULT 0 CHECK(imported IN (0,1)))"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS market_skin_owned (player_id TEXT NOT NULL REFERENCES players(player_id), skin_id TEXT NOT NULL, price INTEGER NOT NULL CHECK(price>0), settled INTEGER NOT NULL DEFAULT 0 CHECK(settled IN (0,1)), purchased_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(player_id,skin_id))"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS market_skin_equipped (player_id TEXT PRIMARY KEY REFERENCES players(player_id), skin_id TEXT NOT NULL)")
]).catch(e=>{ready=null;throw e;}));}
export async function skinSnapshot(env,id){
 await schema(env);
 const a=await env.DB.batch([
 q(env,"SELECT skin_id FROM market_skin_owned WHERE player_id=? AND settled=1",id),
 q(env,"SELECT skin_id FROM market_skin_equipped WHERE player_id=?",id),
 q(env,"SELECT e.player_id,e.skin_id FROM market_skin_equipped e WHERE e.skin_id='wood' OR EXISTS(SELECT 1 FROM market_skin_owned o WHERE o.player_id=e.player_id AND o.skin_id=e.skin_id AND o.settled=1)")
 ]);
 const owned=["wood",...a[0].results.map(r=>r.skin_id).filter(s=>valid(s)&&s!=="wood")],chosen=a[1].results[0]?.skin_id;
 return json({skin_version:1,owned,equipped:owned.includes(chosen)?chosen:"wood",public_equipped:Object.fromEntries(a[2].results.filter(r=>valid(r.skin_id)).map(r=>[r.player_id,r.skin_id]))});
}
export async function equipSkin(env,id,d){
 const skin=d?.skin_id;if(!valid(skin))return json({error:"カウンターが不正です"},400);
 await schema(env);
 const a=await env.DB.batch([
 q(env,"INSERT INTO market_skin_equipped(player_id,skin_id) SELECT ?,? WHERE ?='wood' OR EXISTS(SELECT 1 FROM market_skin_owned WHERE player_id=? AND skin_id=? AND settled=1) ON CONFLICT(player_id) DO UPDATE SET skin_id=excluded.skin_id",id,skin,skin,id,skin),
 q(env,"SELECT skin_id FROM market_skin_equipped WHERE player_id=?",id)
 ]);
 return a[0].meta.changes===1&&a[1].results[0]?.skin_id===skin?json({equipped:skin}):json({error:"未購入のカウンターです"},409);
}
export async function buySkin(env,id,skin,d){
 if(!valid(skin)||skin==="wood"||d?.price!==PRICES[skin])return json({error:"カウンター・価格が不正です",committed:false},400);
 await schema(env);const price=PRICES[skin];
 const a=await env.DB.batch([
 q(env,"INSERT OR IGNORE INTO market_skin_owned(player_id,skin_id,price) SELECT player_id,?,? FROM common_octo_wallets WHERE player_id=? AND imported=1 AND balance>=?",skin,price,id,price),
 q(env,"UPDATE common_octo_wallets SET balance=balance-? WHERE player_id=? AND EXISTS(SELECT 1 FROM market_skin_owned WHERE player_id=? AND skin_id=? AND settled=0)",price,id,id,skin),
 q(env,"INSERT INTO market_skin_equipped(player_id,skin_id) SELECT ?,? WHERE EXISTS(SELECT 1 FROM market_skin_owned WHERE player_id=? AND skin_id=? AND settled=0) ON CONFLICT(player_id) DO UPDATE SET skin_id=excluded.skin_id",id,skin,id,skin),
 q(env,"UPDATE market_skin_owned SET settled=1 WHERE player_id=? AND skin_id=? AND settled=0",id,skin),
 q(env,"SELECT settled FROM market_skin_owned WHERE player_id=? AND skin_id=?",id,skin)
 ]);
 return a[4].results[0]?.settled===1?json({purchased:true,committed:true,skin_id:skin}):json({error:"OCTOが不足しているか同期が必要です",committed:false},409);
}