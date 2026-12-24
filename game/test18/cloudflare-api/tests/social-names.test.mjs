import {DatabaseSync} from 'node:sqlite';
import assert from 'node:assert/strict';
import {sendInteraction,interactionSnapshot,claimGift,giftInventory,useGift} from '../social-interactions.js';
import {ensureRoomSchema} from '../social-rooms.js';

const db=new DatabaseSync(':memory:');
db.exec('CREATE TABLE players(player_id TEXT PRIMARY KEY,username TEXT NOT NULL)');
const run=(s,a)=>/^SELECT /i.test(s)?{results:db.prepare(s).all(...a)}:{meta:{changes:Number(db.prepare(s).run(...a).changes)}};
const wrap=(s,a=[])=>({bind:(...v)=>wrap(s,v),run:async()=>run(s,a),first:async()=>db.prepare(s).get(...a),all:async()=>({results:db.prepare(s).all(...a)})});
const env={DB:{prepare:s=>wrap(s),batch:async stmts=>{db.exec('BEGIN');try{const result=[];for(const stmt of stmts)result.push(await stmt.run());db.exec('COMMIT');return result;}catch(e){db.exec('ROLLBACK');throw e;}}}};
const sender='pilot-player-00000001-0000-4000-8000-000000000001',receiver='pilot-player-00000002-0000-4000-8000-000000000002',manual='pilot-player-00000003-0000-4000-8000-000000000003';
const now=Date.now;Date.now=()=>Date.parse('2026-12-25T04:00:00+09:00');
try{
 await ensureRoomSchema(env);
 for(const [id,name] of [[sender,'タコ民'],[receiver,'タコ民'],[manual,'みざるいわざる🐻']]){
  db.prepare('INSERT INTO players VALUES (?,?)').run(id,name);
  db.prepare('INSERT INTO social_room_profiles(player_id,room_id,avatar_id) VALUES (?,?,?)').run(id,0,'TN-052');
 }
 const j=async p=>{const r=await p,x=await r.json();assert.equal(r.status,200,JSON.stringify(x));return x;};
 for(const kind of ['visit','like','gift'])assert((await j(sendInteraction(env,sender,{recipient_id:receiver,kind,flavor:'spicy'}))).created);
 assert((await j(sendInteraction(env,manual,{recipient_id:receiver,kind:'gift',flavor:'agedama'}))).created);
 const state=await j(interactionSnapshot(env,receiver,null));
 assert.equal(state.inbox.length,4);assert.equal(state.gifts.length,2);assert.equal(state.stats.pending_gifts,2);
 for(const x of state.inbox.filter(e=>e.sender_name==='タコ民'))assert.equal(x.sender_id,sender);
 for(const x of state.gifts)assert.equal(x.sender_id,x.sender_name==='タコ民'?sender:manual);
 const out=await j(interactionSnapshot(env,sender,null));assert(out.outgoing.every(x=>x.recipient_id===receiver&&x.recipient_name==='タコ民'));
 const gift=state.gifts.find(x=>x.sender_id===sender);
 // Existing notifications' IDs are read from records, not inferred by nickname.
 assert.equal((await j(claimGift(env,receiver,{event_id:gift.event_id}))).claimed,true);
 let inv=await j(giftInventory(env,receiver));assert.equal(inv.items.length,1);assert.equal(inv.items[0].sender_id,sender);assert.deepEqual(inv.items[0].bonus,{guts:5});
 const used=await j(useGift(env,receiver,{event_id:gift.event_id,career_id:'test-career',week:1}));assert.equal(used.sender_id,sender);assert.equal(used.heal,20);assert.deepEqual(used.bonus,{guts:5});
 inv=await j(giftInventory(env,receiver));assert.equal(inv.items.length,0);
 assert.equal((await j(interactionSnapshot(env,receiver,null))).stats.received_gifts,1);
 assert.equal(db.prepare('SELECT username FROM players WHERE player_id=?').get(sender).username,'タコ民');
 console.log('social names: actual IDs in existing notices, outgoing, unclaimed/claimed gift and use response; manual names and gift effects unchanged');
}finally{Date.now=now;db.close();}
