import {DatabaseSync} from 'node:sqlite';
import assert from 'node:assert/strict';
import {activitySchema,activeCreatorListing,canList408} from '../presence.js';
import {officialList,officialCancel,officialSnapshot,schema as officialSchema} from '../official-market.js';
import {schema as skinSchema} from '../market-skins.js';
import {notRetired} from '../creator-retirement.js';

const db=new DatabaseSync(':memory:');
db.exec(`CREATE TABLE players(player_id TEXT PRIMARY KEY,username TEXT);
 CREATE TABLE custom_cards(card_id TEXT PRIMARY KEY,owner_id TEXT,rarity TEXT,card_data TEXT);
 CREATE TABLE market_listings(listing_id TEXT PRIMARY KEY,card_id TEXT UNIQUE,seller_id TEXT,price INTEGER,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
 CREATE TABLE market_shop_profiles(player_id TEXT PRIMARY KEY,avatar_id TEXT,speech TEXT);`);
const run=(s,a)=>/^SELECT /i.test(s)?{results:db.prepare(s).all(...a)}:{meta:{changes:Number(db.prepare(s).run(...a).changes)}};
const wrap=(s,a=[])=>({bind:(...v)=>wrap(s,v),run:async()=>run(s,a),first:async()=>db.prepare(s).get(...a),all:async()=>({results:db.prepare(s).all(...a)})});
const env={DB:{prepare:s=>wrap(s),batch:async stmts=>{db.exec('BEGIN');try{const result=[];for(const stmt of stmts)result.push(await stmt.run());db.exec('COMMIT');return result;}catch(e){db.exec('ROLLBACK');throw e;}}}};
const a='pilot-player-00000000-0000-4000-8000-000000000001',b='pilot-player-00000000-0000-4000-8000-000000000002';
const lid=n=>'official-list-00000000-0000-4000-8000-'+String(n).padStart(12,'0');
const cid=n=>'pilot-card-'+String(n).padStart(64,'0');
const allowed=id=>Boolean(db.prepare('SELECT '+canList408+' AS allowed').get(id,id,id).allowed);
const visible=id=>db.prepare('SELECT l.card_id FROM market_listings l JOIN custom_cards c ON c.card_id=l.card_id WHERE l.seller_id=? AND '+activeCreatorListing).all(id).map(r=>r.card_id);
function card(n,owner,attack,defense,id=cid(n)){db.prepare('INSERT INTO custom_cards VALUES (?,?,?,?)').run(id,owner,'N',JSON.stringify({cardMeta:{attack,defense}}));return id;}
function listing(n,id,seller){db.prepare('INSERT INTO market_listings(listing_id,card_id,seller_id,price) VALUES (?,?,?,?)').run('pilot-list-'+n,id,seller,1000);}
async function list(id,n,status=200){const r=await officialList(env,id,{listing_id:lid(n),card_id:'TN-055',price:2000});const data=await r.json();assert.equal(r.status,status,JSON.stringify(data));return data;}
function listCreator(n,id,owner){return Number(db.prepare('INSERT OR IGNORE INTO market_listings(listing_id,card_id,seller_id,price) SELECT ?,card_id,owner_id,? FROM custom_cards c WHERE card_id=? AND owner_id=? AND '+notRetired()+' AND '+canList408).run('pilot-list-'+n,1000,id,owner,owner,owner,owner).changes);}
try{
 await activitySchema(env);await officialSchema(env);await skinSchema(env);
 for(const [id,name] of [[a,'A'],[b,'B']])db.prepare('INSERT INTO players VALUES (?,?)').run(id,name);
 // Exact reported shape: one displayed official, one hidden retired creator listing.
 const retired=card(1,a,3000,1000);listing(1,retired,a);assert.deepEqual(visible(a),[]);
 assert((await list(a,1)).accepted);assert(allowed(a));
 // The previous COUNT(*) implementation incorrectly reports full here.
 const old=db.prepare("SELECT (SELECT COUNT(*) FROM market_listings WHERE seller_id=?)+(SELECT COUNT(*) FROM official_market_escrow WHERE seller_id=? AND status='active') AS n").get(a,a).n;
 assert.equal(old,2);assert((await list(a,2)).accepted);assert(!allowed(a));
 assert.equal((await list(a,3,409)).accepted,false);assert(!allowed(a));
 assert.equal((await list(a,2)).accepted,true); // idempotent official retry
 assert.equal(db.prepare('SELECT COUNT(*) AS n FROM market_listings WHERE card_id=?').get(retired).n,1);
 assert.equal(db.prepare('SELECT owner_id FROM custom_cards WHERE card_id=?').get(retired).owner_id,a);
 // Cancellation releases one physical slot; mixed official + valid creator fills it.
 assert.equal((await officialCancel(env,a,lid(2))).status,200);assert(allowed(a));
 const good=card(2,a,1000,1000);assert.equal(listCreator(2,good,a),1);assert.deepEqual(visible(a),[good]);assert(!allowed(a));
 const extra=card(3,a,1,1999);assert.equal(listCreator(3,extra,a),0);
 // Legacy stale ownership/non-pilot entries are not shown and cannot reserve slots.
 listing(4,card(4,a,1200,800),b);listing(5,card(5,b,1000,1000,'old-legacy-card'),b);
 assert.deepEqual(visible(b),[]);assert((await list(b,4)).accepted);assert((await list(b,5)).accepted);assert(!allowed(b));
 // Purchased settled counter upgrades retain their exact existing capacities.
 for(const [price,cap] of [[5000,3],[25000,4],[65000,6],[145000,8],[330000,10]]){
  db.prepare('DELETE FROM market_skin_owned WHERE player_id=?').run(a);
  db.prepare('INSERT INTO market_skin_owned(player_id,skin_id,price,settled) VALUES (?,?,?,1)').run(a,'fixture',price);
  db.prepare("DELETE FROM official_market_escrow WHERE seller_id=? AND status='active'").run(a);
  for(let n=0;n<cap-1;n++)assert((await list(a,100+price+n)).accepted);
  assert(!allowed(a));assert.equal((await list(a,200+price,409)).accepted,false);
 }
 // Unsettled purchases do not expand capacity.
 db.prepare('UPDATE market_skin_owned SET settled=0 WHERE player_id=?').run(a);assert(!allowed(a));
 // Large public shelf still gives own active listings priority (the account's old
 // fixture timestamps deliberately predate all 1,001 other active listings).
 db.prepare("UPDATE official_market_escrow SET created_at='2025-01-01' WHERE seller_id=?").run(a);
 const insert=db.prepare("INSERT INTO official_market_escrow(listing_id,seller_id,card_id,price,status,created_at) VALUES (?,?,?,?,'active','2026-12-25')");
 for(let i=0;i<1001;i++)insert.run(lid(900000+i),b,'TN-056',1000);
 const snap=await officialSnapshot(env,a),json=await snap.json();assert.equal(json.listings.length,1000);
 assert.equal(json.listings.filter(x=>x.seller_id===a).length,9);
 console.log('market slots: hidden retired/stale rows, official and mixed caps, retries, cancellation, counter tiers, own shelf priority passed');
}finally{db.close();}
