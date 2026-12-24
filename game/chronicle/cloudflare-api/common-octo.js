import {notRetired} from "./creator-retirement.js";
import {open408} from "./presence.js";
/* Compatibility bridge for the existing browser-managed game economy.
 * Market settlement is atomic. Legacy game earnings are not server-verified.
 * No legacy pilot balance is transferred. */
const MAX=999999999999;
const q=(env,s,...a)=>env.DB.prepare(s).bind(...a);
const json=(x,status=200)=>Response.json(x,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
let ready;
export function schema(env){return ready||(ready=env.DB.batch([
 env.DB.prepare("CREATE TABLE IF NOT EXISTS common_octo_wallets (player_id TEXT PRIMARY KEY REFERENCES players(player_id), balance INTEGER NOT NULL DEFAULT 0 CHECK(balance BETWEEN 0 AND 999999999999), imported INTEGER NOT NULL DEFAULT 0 CHECK(imported IN (0,1)))"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS common_octo_syncs (operation_id TEXT PRIMARY KEY, player_id TEXT NOT NULL REFERENCES players(player_id), delta INTEGER NOT NULL, initial INTEGER NOT NULL, applied INTEGER NOT NULL DEFAULT 0)")
]).catch(e=>{ready=null;throw e;}));}
const valid=n=>Number.isSafeInteger(n)&&Math.abs(n)<=MAX;
export async function syncWallet(env,id,d){
 if(d?.support==="welcome-v1")return welcome(env,id,d.operation_id);
 if(d?.support==="beginner-v1")return beginnerReward(env,id,d);
 if(!d||!uuid.test(d.operation_id||"")||!valid(d.delta)||typeof d.initial!=="boolean"||(d.initial&&d.delta<0))return json({error:"残高同期データが不正",applied:false},400);
 await schema(env);const op=id+":"+d.operation_id,initial=d.initial?1:0;
 const rows=await env.DB.batch([
 q(env,"INSERT OR IGNORE INTO common_octo_wallets(player_id,balance,imported) VALUES (?,0,0)",id),
 q(env,"INSERT OR IGNORE INTO common_octo_syncs(operation_id,player_id,delta,initial) SELECT ?,player_id,?,? FROM common_octo_wallets WHERE player_id=? AND imported=? AND balance+? BETWEEN 0 AND ?",op,d.delta,initial,id,initial?0:1,d.delta,MAX),
 q(env,"UPDATE common_octo_wallets SET balance=balance+?,imported=1 WHERE player_id=? AND EXISTS(SELECT 1 FROM common_octo_syncs WHERE operation_id=? AND player_id=? AND delta=? AND initial=? AND applied=0)",d.delta,id,op,id,d.delta,initial),
 q(env,"UPDATE common_octo_syncs SET applied=1 WHERE operation_id=? AND player_id=? AND delta=? AND initial=? AND applied=0",op,id,d.delta,initial),
 q(env,"SELECT w.balance,w.imported,s.delta,s.initial,s.applied FROM common_octo_wallets w LEFT JOIN common_octo_syncs s ON s.operation_id=? AND s.player_id=w.player_id WHERE w.player_id=?",op,id)
 ]);
 const x=rows[4].results[0];if(!x||x.applied!==1||x.delta!==d.delta||x.initial!==initial)return json({error:initial&&x?.imported?"この端末の残高は移行済みです。同期記録を消さないでください。":"残高の同期に矛盾があります。再読み込みしてください。",applied:false},409);
 return json({balance:x.balance,applied:true});
}
export async function buyCreator(env,id,lid,d){
 if(!d||!Number.isSafeInteger(d.price)||d.price<1||d.price>MAX)return json({error:"価格が不正",committed:false},400);
 await schema(env);const tx="live-tx-"+lid.slice("pilot-list-".length);
 const rows=await env.DB.batch([
 q(env,"INSERT OR IGNORE INTO common_octo_wallets(player_id,balance,imported) SELECT seller_id,0,0 FROM market_listings WHERE listing_id=? AND seller_id GLOB 'pilot-player-*'",lid),
 q(env,"INSERT OR IGNORE INTO market_transactions(transaction_id,listing_id,card_id,seller_id,buyer_id,price) SELECT ?,l.listing_id,l.card_id,l.seller_id,b.player_id,l.price FROM market_listings l JOIN custom_cards c ON c.card_id=l.card_id JOIN common_octo_wallets b ON b.player_id=? JOIN common_octo_wallets s ON s.player_id=l.seller_id WHERE l.listing_id=? AND l.price=? AND c.owner_id=l.seller_id AND c.card_id GLOB 'pilot-card-*' AND "+notRetired()+" AND l.seller_id GLOB 'pilot-player-*' AND b.player_id<>s.player_id AND "+open408+" AND b.imported=1 AND b.balance>=l.price AND s.balance<=?-l.price",tx,id,lid,d.price,MAX),
 // All mutations depend on the newly reserved transaction AND the still-present listing.
 // The listing is deleted last, making replay a no-op, even with the same tx ID.
 q(env,"UPDATE common_octo_wallets SET balance=balance-(SELECT price FROM market_transactions WHERE transaction_id=?) WHERE player_id=? AND EXISTS(SELECT 1 FROM market_transactions t JOIN market_listings l ON l.listing_id=t.listing_id WHERE t.transaction_id=? AND t.buyer_id=?)",tx,id,tx,id),
 q(env,"UPDATE common_octo_wallets SET balance=balance+(SELECT price FROM market_transactions WHERE transaction_id=?) WHERE player_id=(SELECT seller_id FROM market_transactions WHERE transaction_id=?) AND EXISTS(SELECT 1 FROM market_transactions t JOIN market_listings l ON l.listing_id=t.listing_id WHERE t.transaction_id=? AND t.buyer_id=?)",tx,tx,tx,id),
 q(env,"UPDATE custom_cards SET owner_id=? WHERE card_id=(SELECT card_id FROM market_transactions WHERE transaction_id=?) AND EXISTS(SELECT 1 FROM market_transactions t JOIN market_listings l ON l.listing_id=t.listing_id WHERE t.transaction_id=? AND t.buyer_id=?)",id,tx,tx,id),
 q(env,"DELETE FROM market_listings WHERE listing_id=? AND EXISTS(SELECT 1 FROM market_transactions WHERE transaction_id=? AND buyer_id=?)",lid,tx,id),
 q(env,"SELECT transaction_id,price,buyer_id FROM market_transactions WHERE transaction_id=? AND listing_id=?",tx,lid)
 ]);
 const rec=rows[6].results[0];if(rec?.buyer_id!==id||rec.price!==d.price)return json({error:"売り切れ・価格変更・残高不足・自分の出品のいずれかです",committed:false},409);
 return json({purchased:true,transaction_id:tx,committed:true});
}

// A D1 batch serializes verification, receipt and credit. Never accept client amounts.
async function welcome(env,id,op){
 if(typeof op!=="string"||!uuid.test(op))return json({error:"invalid operation"},400);
 await schema(env);
 const rows=await env.DB.batch([
 env.DB.prepare("CREATE TABLE IF NOT EXISTS chronicle_support_v1(player_id TEXT PRIMARY KEY REFERENCES players(player_id), operation_id TEXT NOT NULL, applied INTEGER NOT NULL DEFAULT 0, created_at TEXT DEFAULT CURRENT_TIMESTAMP)"),
 q(env,"INSERT OR IGNORE INTO chronicle_support_v1(player_id,operation_id) SELECT player_id,? FROM common_octo_wallets WHERE player_id=? AND imported=1 AND balance BETWEEN 0 AND 50000",op,id),
 q(env,"UPDATE common_octo_wallets SET balance=balance+30000 WHERE player_id=? AND EXISTS(SELECT 1 FROM chronicle_support_v1 WHERE player_id=? AND operation_id=? AND applied=0)",id,id,op),
 q(env,"UPDATE chronicle_support_v1 SET applied=1 WHERE player_id=? AND operation_id=? AND applied=0",id,op),
 q(env,"SELECT w.balance,s.operation_id FROM common_octo_wallets w LEFT JOIN chronicle_support_v1 s ON s.player_id=w.player_id WHERE w.player_id=? AND w.imported=1",id)
 ]);
 const row=rows[4].results[0];
 if(!row)return json({error:"wallet unavailable"},409);
 return json({balance:row.balance,support:row.operation_id===op?"credited":row.operation_id?"received":"above"});
}
async function beginnerReward(env,id,d){
 if(typeof d.operation_id!=="string"||!uuid.test(d.operation_id)||d.completed!==63)return json({error:"クエスト達成情報が不正です"},400);
 const op=d.operation_id;
 await schema(env);
 const rows=await env.DB.batch([
 env.DB.prepare("CREATE TABLE IF NOT EXISTS chronicle_beginner_support_v1(player_id TEXT PRIMARY KEY REFERENCES players(player_id), operation_id TEXT NOT NULL, applied INTEGER NOT NULL DEFAULT 0, created_at TEXT DEFAULT CURRENT_TIMESTAMP)"),
 q(env,"INSERT OR IGNORE INTO chronicle_beginner_support_v1(player_id,operation_id) SELECT player_id,? FROM common_octo_wallets WHERE player_id=? AND imported=1 AND balance BETWEEN 0 AND ? AND EXISTS(SELECT 1 FROM custom_cards WHERE creator_id=? AND card_id GLOB 'pilot-card-*')",op,id,MAX-3000,id),
 q(env,"UPDATE common_octo_wallets SET balance=balance+3000 WHERE player_id=? AND EXISTS(SELECT 1 FROM chronicle_beginner_support_v1 WHERE player_id=? AND operation_id=? AND applied=0)",id,id,op),
 q(env,"UPDATE chronicle_beginner_support_v1 SET applied=1 WHERE player_id=? AND operation_id=? AND applied=0",id,op),
 q(env,"SELECT w.balance,s.operation_id FROM common_octo_wallets w LEFT JOIN chronicle_beginner_support_v1 s ON s.player_id=w.player_id AND s.applied=1 WHERE w.player_id=? AND w.imported=1",id)
 ]);
 const row=rows[4].results[0];
 if(!row?.operation_id)return json({error:"カードのオンライン登録とOCTO残高を確認してください。登録完了後に再試行できます。"},409);
 return json({balance:row.balance,support:row.operation_id===op?"credited":"received"});
}
