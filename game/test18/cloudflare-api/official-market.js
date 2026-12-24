import {open408,away408,canList408} from "./presence.js";
/* Official-card escrow for the unreleased market.
 * Legacy book ownership is locally asserted; not a public anti-cheat boundary. */
const IDS=new Set(["TN-051","TN-052","TN-053","TN-054","TN-055","TN-056","TN-057","TN-058","TN-059","TN-060","TN-061","TN-062","TN-063","TN-064","TN-065","TN-066","TN-067","TN-068","TN-069","TN-070","TN-071","TN-072","TN-073","TN-074","TN-075","TN-076","TN-077","TN-078","TN-079","TN-080","TN-081","TN-082","TN-083","TN-084","TN-085","TN-086","TN-087","TN-088","TN-089","TN-090","TN-091","TN-092","TN-093","TN-094","TN-095","TN-096","TN-097","TN-098","TN-099","TN-100","TN-101","TN-102","TN-103","TN-104","TN-105","TN-106","TN-107","TN-108","TN-109","TN-110","TN-111","TN-112","TN-113","TN-114","TN-115","TN-116","TN-117","TN-118","TN-119","TN-120","TN-121","TN-122","TN-123","TN-124","TN-125","TN-126","TN-127","TN-128","TN-129","TN-130","TN-131","TN-132","TN-133"]);
const LID=/^official-list-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const MAX=999999999999;
const q=(env,s,...a)=>env.DB.prepare(s).bind(...a);
const json=(x,status=200)=>Response.json(x,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const validPrice=n=>Number.isSafeInteger(n)&&n>0&&n<=MAX;
let ready;
export function schema(env){return ready||(ready=env.DB.batch([
 env.DB.prepare("CREATE TABLE IF NOT EXISTS common_octo_wallets (player_id TEXT PRIMARY KEY REFERENCES players(player_id), balance INTEGER NOT NULL DEFAULT 0 CHECK(balance BETWEEN 0 AND 999999999999), imported INTEGER NOT NULL DEFAULT 0 CHECK(imported IN (0,1)))"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS official_market_escrow (listing_id TEXT PRIMARY KEY, seller_id TEXT NOT NULL REFERENCES players(player_id), card_id TEXT NOT NULL, price INTEGER NOT NULL CHECK(price BETWEEN 1 AND 999999999999), status TEXT NOT NULL CHECK(status IN ('active','cancelled','sold','rejected')), buyer_id TEXT REFERENCES players(player_id), settled INTEGER NOT NULL DEFAULT 0 CHECK(settled IN (0,1)), delivered INTEGER NOT NULL DEFAULT 0 CHECK(delivered IN (0,1)), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, closed_at TEXT)"),
 env.DB.prepare("CREATE INDEX IF NOT EXISTS official_market_seller ON official_market_escrow(seller_id,status)"),
 env.DB.prepare("CREATE INDEX IF NOT EXISTS official_market_buyer ON official_market_escrow(buyer_id,status)")
]).catch(e=>{ready=null;throw e;}));}
export async function officialSnapshot(env,id){
 await schema(env);
 const a=await env.DB.batch([
 q(env,"SELECT l.listing_id,l.card_id AS official_id,l.seller_id,l.price,"+away408+" AS away,p.username AS seller_name,sp.avatar_id AS seller_avatar_id,sp.speech AS seller_speech FROM official_market_escrow l JOIN players p ON p.player_id=l.seller_id LEFT JOIN market_shop_profiles sp ON sp.player_id=l.seller_id WHERE l.status='active' AND (l.seller_id=? OR "+open408+") ORDER BY (l.seller_id=?) DESC,l.created_at DESC,l.listing_id LIMIT 1000",id,id),
 q(env,"SELECT listing_id,card_id AS official_id FROM official_market_escrow WHERE delivered=0 AND ((status='cancelled' AND seller_id=?) OR (status='sold' AND settled=1 AND buyer_id=?)) ORDER BY closed_at,listing_id LIMIT 100",id,id),
 q(env,"SELECT listing_id AS transaction_id,card_id AS official_id,seller_id,buyer_id,price,closed_at AS created_at FROM official_market_escrow WHERE status='sold' AND settled=1 AND (seller_id=? OR buyer_id=?) ORDER BY closed_at DESC,listing_id LIMIT 100",id,id)
 ]);
 return json({official_version:1,listings:a[0].results,deliveries:a[1].results,transactions:a[2].results});
}
export async function officialList(env,id,d){
 if(!d||!LID.test(d.listing_id||"")||!IDS.has(d.card_id)||!validPrice(d.price))return json({error:"公式カード・価格が不正です",accepted:false},400);
 await schema(env);
 const lid=d.listing_id;
 const a=await env.DB.batch([
 q(env,"INSERT OR IGNORE INTO official_market_escrow(listing_id,seller_id,card_id,price,status) VALUES (?,?,?,?,CASE WHEN "+canList408+" THEN 'active' ELSE 'rejected' END)",lid,id,d.card_id,d.price,id,id,id),
 q(env,"SELECT seller_id,card_id,price,status FROM official_market_escrow WHERE listing_id=?",lid)
 ]);
 const r=a[1].results[0];
 if(!r||r.seller_id!==id||r.card_id!==d.card_id||r.price!==d.price)return json({error:"出品番号が一致しません",accepted:false},409);
 if(r.status==="rejected")return json({error:"出品枠がいっぱいです（公式・作品共通）",accepted:false},409);
 return json({accepted:true,listing_id:lid,status:r.status});
}
export async function officialCancel(env,id,lid){
 if(!LID.test(lid))return json({error:"出品番号が不正です"},400);
 await schema(env);
 const a=await env.DB.batch([
 q(env,"UPDATE official_market_escrow SET status='cancelled',closed_at=CURRENT_TIMESTAMP WHERE listing_id=? AND seller_id=? AND status='active'",lid,id),
 q(env,"SELECT status FROM official_market_escrow WHERE listing_id=? AND seller_id=?",lid,id)
 ]);
 return a[1].results[0]?.status==="cancelled"?json({cancelled:true}):json({error:"売却済みまたは出品がありません"},409);
}
export async function officialAck(env,id,d){
 if(!d||!LID.test(d.listing_id||""))return json({error:"受取番号が不正です"},400);
 await schema(env);
 const a=await env.DB.batch([
 q(env,"UPDATE official_market_escrow SET delivered=1 WHERE listing_id=? AND ((status='cancelled' AND seller_id=?) OR (status='sold' AND settled=1 AND buyer_id=?))",d.listing_id,id,id),
 q(env,"SELECT delivered FROM official_market_escrow WHERE listing_id=? AND ((status='cancelled' AND seller_id=?) OR (status='sold' AND settled=1 AND buyer_id=?))",d.listing_id,id,id)
 ]);
 return a[1].results[0]?.delivered===1?json({acknowledged:true}):json({error:"受取対象がありません"},409);
}
export async function buyOfficial(env,id,lid,d){
 if(!LID.test(lid)||!d||!validPrice(d.price))return json({error:"価格・出品番号が不正です",committed:false},400);
 await schema(env);
 const a=await env.DB.batch([
 q(env,"INSERT OR IGNORE INTO common_octo_wallets(player_id,balance,imported) SELECT seller_id,0,0 FROM official_market_escrow WHERE listing_id=? AND status='active'",lid),
 q(env,"UPDATE official_market_escrow SET status='sold',buyer_id=?,closed_at=CURRENT_TIMESTAMP WHERE listing_id=? AND status='active' AND price=? AND seller_id<>? AND "+open408.replaceAll("l.seller_id","official_market_escrow.seller_id")+" AND EXISTS(SELECT 1 FROM common_octo_wallets b WHERE b.player_id=? AND b.imported=1 AND b.balance>=official_market_escrow.price) AND EXISTS(SELECT 1 FROM common_octo_wallets s WHERE s.player_id=official_market_escrow.seller_id AND s.balance<=?-official_market_escrow.price)",id,lid,d.price,id,id,MAX),
 q(env,"UPDATE common_octo_wallets SET balance=balance-(SELECT price FROM official_market_escrow WHERE listing_id=?) WHERE player_id=? AND EXISTS(SELECT 1 FROM official_market_escrow WHERE listing_id=? AND status='sold' AND buyer_id=? AND settled=0)",lid,id,lid,id),
 q(env,"UPDATE common_octo_wallets SET balance=balance+(SELECT price FROM official_market_escrow WHERE listing_id=?) WHERE player_id=(SELECT seller_id FROM official_market_escrow WHERE listing_id=?) AND EXISTS(SELECT 1 FROM official_market_escrow WHERE listing_id=? AND status='sold' AND buyer_id=? AND settled=0)",lid,lid,lid,id),
 q(env,"UPDATE official_market_escrow SET settled=1 WHERE listing_id=? AND status='sold' AND buyer_id=? AND settled=0",lid,id),
 q(env,"SELECT status,buyer_id,price,settled FROM official_market_escrow WHERE listing_id=?",lid)
 ]);
 const r=a[5].results[0];
 if(!r||r.status!=="sold"||r.buyer_id!==id||r.price!==d.price||r.settled!==1)return json({error:"売り切れ・価格変更・残高不足・自分の出品のいずれかです",committed:false},409);
 return json({purchased:true,committed:true,transaction_id:lid});
}