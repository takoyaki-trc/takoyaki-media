import {DatabaseSync} from 'node:sqlite';
import assert from 'node:assert/strict';
import {notebookSnapshot,notebookAction,notebookAdmin} from '../room-notebook.js';
import {ensureRoomSchema} from '../social-rooms.js';

const db=new DatabaseSync(':memory:');
db.exec('CREATE TABLE players(player_id TEXT PRIMARY KEY, username TEXT NOT NULL)');
const run=(s,a)=>/^SELECT /i.test(s)?{results:db.prepare(s).all(...a)}:{meta:{changes:Number(db.prepare(s).run(...a).changes)}};
const wrap=(s,a=[])=>({bind:(...v)=>wrap(s,v),run:async()=>run(s,a),first:async()=>db.prepare(s).get(...a),all:async()=>({results:db.prepare(s).all(...a)})});
const env={DB:{prepare:s=>wrap(s),batch:async stmts=>{db.exec('BEGIN');try{const r=[];for(const s of stmts)r.push(await s.run());db.exec('COMMIT');return r;}catch(e){db.exec('ROLLBACK');throw e;}}}};
const uuid=n=>'00000000-0000-4000-8000-'+String(n).padStart(12,'0');
const [a,b,c,d]=[1,2,3,4].map(n=>'pilot-player-'+uuid(n));
const actualNow=Date.now;let time=Date.parse('2026-12-25T03:00:00Z');Date.now=()=>time;
try{
 await ensureRoomSchema(env);
 for(const [id,name] of [[a,'部屋主'],[b,'訪問者B'],[c,'訪問者C'],[d,'第三者D']]){
  db.prepare('INSERT INTO players VALUES (?,?)').run(id,name);
  db.prepare('INSERT INTO social_room_profiles(player_id,room_id,avatar_id) VALUES (?,?,?)').run(id,0,'TN-052');
 }
 async function snap(id,target=id,summary=false){
  const r=await notebookSnapshot(env,id,target,summary),j=await r.json();
  assert.equal(r.status,200,JSON.stringify(j));assert.equal(j.privacy,'participants');return j;
 }
 async function act(id,action,params,status=200){
  const r=await notebookAction(env,id,{action,...params}),j=await r.json();
  assert.equal(r.status,status,JSON.stringify(j));return j;
 }
 const post=async(id,n,reply=null,status=201,room=a)=>{time+=16000;return act(id,'post',{room,note_id:uuid(n),reply_to:reply===null?null:uuid(reply),body:'手紙 '+n},status);};
 await snap(a);
 // Existing public data: two visitors, cross-visitor reply, host responses,
 // and legacy host post without an identifiable visitor.
 const seed=(n,author,parent,body)=>db.prepare('INSERT INTO room_notebook_entries VALUES(?,?,?,?,?,?,NULL)').run(uuid(n),a,author,parent===null?null:uuid(parent),body,Math.floor(time/1000)-3600+n);
 seed(11,b,null,'Bの秘密');seed(12,c,null,'Cの秘密');seed(13,b,12,'旧公開時代の他人宛返信');seed(14,a,11,'Bだけへの返信');seed(15,a,12,'Cだけへの返信');seed(16,a,null,'旧部屋主だけ');
 for(const [recipient,n] of [[a,11],[a,12],[a,13],[b,14],[c,15],[c,13],[d,11]])db.prepare('INSERT INTO room_notebook_notifications VALUES(?,?,NULL)').run(recipient,uuid(n));
 const ids=s=>s.entries.map(r=>r.note_id).sort();
 const expected=(...n)=>n.map(uuid).sort();
 assert.deepEqual(ids(await snap(a)),expected(11,12,13,14,15,16));
 const bs=await snap(b,a),cs=await snap(c,a),ds=await snap(d,a);
 assert.deepEqual(ids(bs),expected(11,13,14));assert.deepEqual(ids(cs),expected(12,15));assert.deepEqual(ids(ds),[]);
 assert.equal(bs.entries.find(x=>x.note_id===uuid(13)).reply_to,null);
 assert.equal((await snap(a)).entries.find(x=>x.note_id===uuid(13)).reply_to,null);
 assert.equal(bs.entries.find(x=>x.note_id===uuid(14)).reply_to,uuid(11));
 assert(!JSON.stringify(bs).includes('Cの秘密'));assert(!JSON.stringify(cs).includes('Bの秘密'));
 assert.deepEqual((await snap(b)).notifications.map(x=>x.note_id),[uuid(14)]);
 assert.deepEqual((await snap(c)).notifications.map(x=>x.note_id),[uuid(15)]);
 assert.equal((await snap(d,d,true)).unread,0);assert.equal((await snap(c,c,true)).unread,1);
 // Direct note IDs cannot bypass privacy for replies, reports or deletion.
 await post(d,20,11,404);await post(b,21,12,404);await post(b,22,15,404);
 await act(d,'report',{note_id:uuid(11)},403);await act(c,'report',{note_id:uuid(14)},403);
 await act(d,'delete',{note_id:uuid(11)},403);await act(b,'delete',{note_id:uuid(14)},403);
 await post(a,23,null,400);await post(a,24,14,404);await post(b,25,11,404);
 // New private thread, two-way reply and recipient-only notifications.
 await post(b,30);await post(a,31,30);await post(b,32,31);
 assert.deepEqual(ids(await snap(b,a)),expected(11,13,14,30,31,32));
 assert.deepEqual(ids(await snap(c,a)),expected(12,15));assert.deepEqual(ids(await snap(d,a)),[]);
 assert.equal((await snap(b)).notifications.filter(x=>x.note_id===uuid(31)).length,1);
 assert.equal((await snap(a)).notifications.filter(x=>[uuid(30),uuid(32)].includes(x.note_id)).length,2);
 assert.equal((await snap(c)).notifications.some(x=>[uuid(30),uuid(31),uuid(32)].includes(x.note_id)),false);
 await act(b,'read',{ids:[uuid(31)]});assert.equal((await snap(b)).notifications.some(x=>x.note_id===uuid(31)),false);
 // Block applies symmetrically to visitor messages AND host replies.
 await act(a,'block',{target:b});assert.deepEqual(ids(await snap(a)),expected(12,15,16));
 assert.equal((await notebookSnapshot(env,b,a)).status,403);
 assert.equal((await snap(b,b,true)).unread,0);
 await act(a,'unblock',{target:b});assert.deepEqual(ids(await snap(b,a)),expected(11,13,14,30,31,32));
 // Participant report is still available; admin can review only reported entries.
 await act(b,'report',{note_id:uuid(31)});let report=await notebookAdmin(env,'list');
 assert.deepEqual((await report.json()).reports.map(x=>x.note_id),[uuid(31)]);
 await notebookAdmin(env,'hide',uuid(31));assert(!ids(await snap(b,a)).includes(uuid(31)));
 assert.equal((await snap(b,a)).entries.find(x=>x.note_id===uuid(32)).reply_to,null);
 // Existing data remained in DB, including legacy cross-visitor posts and soft deletion.
 assert.equal(db.prepare('SELECT body FROM room_notebook_entries WHERE note_id=?').get(uuid(13)).body,'旧公開時代の他人宛返信');
 assert.equal(db.prepare('SELECT COUNT(*) n FROM room_notebook_entries').get().n,9);
 await act(b,'delete',{note_id:uuid(30)});assert(!ids(await snap(a)).includes(uuid(30)));
 console.log('room notebook: participant-only snapshots, legacy ACL, replies/reports, notifications, blocks, moderation, retained data passed');
}finally{Date.now=actualNow;db.close();}
