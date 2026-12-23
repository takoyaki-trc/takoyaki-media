import {DatabaseSync} from 'node:sqlite';
import assert from 'node:assert/strict';
import {handleLiveTower} from '../tower-live.js';
import {schema} from '../common-octo.js';
import {TRAINERS} from '../tower-rules.js';
const db=new DatabaseSync(':memory:');
db.exec("CREATE TABLE players(player_id TEXT PRIMARY KEY); CREATE TABLE custom_cards(card_id TEXT PRIMARY KEY, owner_id TEXT, title TEXT, rarity TEXT, card_data TEXT,created_at TEXT DEFAULT CURRENT_TIMESTAMP,image_key TEXT);");
const wrap=(s,args=[])=>({bind:(...a)=>wrap(s,a),run:async()=>run(s,args),first:async()=>db.prepare(s).get(...args),all:async()=>({results:db.prepare(s).all(...args)})});
function run(s,args){if(/^SELECT /i.test(s))return {results:db.prepare(s).all(...args)};return {meta:{changes:Number(db.prepare(s).run(...args).changes)}}}
const env={DB:{prepare:s=>wrap(s),batch:async xs=>{db.exec('BEGIN');try{const res=[];for(const x of xs)res.push(await x.run());db.exec('COMMIT');return res}catch(e){db.exec('ROLLBACK');throw e}}}};
await schema(env);for(const id of ['a','b']){db.prepare('INSERT INTO players VALUES(?)').run(id);db.prepare('INSERT INTO common_octo_wallets VALUES(?,?,1)').run(id,id==='a'?100000:10000)}
for(const [id,prefix,rarity,a,d] of [['a','a','LR',9999,1],['b','b','N',1,1999]])for(let i=0;i<5;i++){const cid='pilot-card-'+prefix.repeat(63)+i;db.prepare('INSERT INTO custom_cards(card_id,owner_id,title,rarity,card_data) VALUES(?,?,?,?,?)').run(cid,id,cid,rarity,JSON.stringify({cardMeta:{attack:a,defense:d,attribute:'無'}}))}
const call=async(id,action,data={},status=200)=>{const r=await handleLiveTower(env,{player_id:id,username:id},{action,...data});const x=await r.json();assert.equal(r.status,status,JSON.stringify(x));return x};
const balance=id=>db.prepare('SELECT balance FROM common_octo_wallets WHERE player_id=?').get(id).balance;
const stats=Object.fromEntries(['speed','power','tech','stamina','guts'].map(k=>[k,999])),weak=Object.fromEntries(Object.keys(stats).map(k=>[k,0]));
const trainer={id:TRAINERS[0].id,stats};
const deckA=(await call('a','cards')).cards,deckB=(await call('b','cards')).cards;
assert.equal(deckA.length,5);assert.equal(deckB.length,5);
let a=await call('a','view');let b=await call('b','view');
let ch=await call('a','challenge');
await call('a','start',{id:ch.pending.id,trainer,deck:deckB},409);
let m=await call('a','start',{id:ch.pending.id,trainer,deck:deckA.map(c=>({...c,atk:1}))});
assert.equal(m.battle.deck[0].atk,9999);
let w=await call('a','turn',{id:ch.pending.id,round:1,card:deckA[0].id});
assert.equal(w.turn.last.outcome,'win');assert.equal(w.turn.last.delta,500);assert.equal(balance('a'),100500);
await call('a','turn',{id:ch.pending.id,round:1,card:deckA[0].id});assert.equal(balance('a'),100500);
assert.equal((await call('b','view')).floors[1].owner,'other');
ch=await call('b','challenge');await call('b','start',{id:ch.pending.id,trainer:{...trainer,stats:weak},deck:deckB});
w=await call('b','turn',{id:ch.pending.id,round:1,card:deckB[0].id});
assert.equal(w.turn.last.outcome,'loss');assert.equal(balance('b'),9500);assert.equal(balance('a'),100900);assert.equal(w.jackpot,100);
await call('b','turn',{id:ch.pending.id,round:1,card:deckB[0].id});assert.equal(balance('b'),9500);assert.equal(balance('a'),100900);
function fixture(id,f,update={}){const row=db.prepare('SELECT * FROM tower_live_seasons').get();const s=JSON.parse(row.payload);const p=s.players[id];Object.assign(p,{position:f,pending:null,last:null,...update});db.prepare('UPDATE tower_live_seasons SET payload=?,rev=rev+1 WHERE month=?').run(JSON.stringify(s),row.month)}
fixture('b',1);db.prepare("UPDATE common_octo_wallets SET balance=0 WHERE player_id='b'").run();
ch=await call('b','challenge');await call('b','start',{id:ch.pending.id,trainer:{...trainer,stats:weak},deck:deckB});
w=await call('b','turn',{id:ch.pending.id,round:1,card:deckB[0].id});
assert.equal(w.debt.amount,550);assert.equal(w.jackpot,100);assert.equal(balance('a'),100900);
await call('b','roll',{key:crypto.randomUUID()},409);
await call('b','pay',{},409);db.prepare("UPDATE common_octo_wallets SET balance=1000 WHERE player_id='b'").run();
w=await call('b','pay');assert.equal(w.debt,null);assert.equal(w.jackpot,210);assert.equal(balance('b'),450);assert.equal(balance('a'),101340);
await call('b','pay');assert.equal(balance('b'),450);
fixture('a',76);const save=Math.random;Math.random=()=>0;
const key=crypto.randomUUID();w=await call('a','roll',{key});Math.random=save;
assert.equal(w.position,77);assert.equal(w.last.amount,84);assert.equal(w.jackpot,126);assert.equal(balance('a'),101424);
await call('a','roll',{key});assert.equal(balance('a'),101424);
assert.equal(db.prepare('SELECT COUNT(*) n FROM tower_octo_events WHERE applied=1').get().n,5);
console.log('PASS CPU win, ownership validation, server card values, PVP loss and split, duplicate, debt block+resume, real jackpot and roll replay');
