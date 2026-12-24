import {ensureRoomSchema} from "./social-rooms.js";
const q=(e,s,...a)=>e.DB.prepare(s).bind(...a);
const json=(d,status=200)=>Response.json(d,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const pid=/^pilot-player-[a-f0-9-]{36}$/,nid=/^[a-f0-9-]{36}$/;
let ready;
function schema(e){return ready||(ready=(async()=>{await ensureRoomSchema(e);await e.DB.batch([
 q(e,"CREATE TABLE IF NOT EXISTS room_notebook_entries (note_id TEXT PRIMARY KEY, room_id TEXT NOT NULL REFERENCES players(player_id), author_id TEXT NOT NULL REFERENCES players(player_id), reply_to TEXT, body TEXT NOT NULL, created_at INTEGER NOT NULL, deleted_at INTEGER)"),
 q(e,"CREATE INDEX IF NOT EXISTS rn_room ON room_notebook_entries(room_id,created_at DESC)"),
 q(e,"CREATE INDEX IF NOT EXISTS rn_author ON room_notebook_entries(author_id,created_at DESC)"),
 q(e,"CREATE TABLE IF NOT EXISTS room_notebook_blocks (blocker_id TEXT NOT NULL, blocked_id TEXT NOT NULL, PRIMARY KEY(blocker_id,blocked_id))"),
 q(e,"CREATE TABLE IF NOT EXISTS room_notebook_reports (note_id TEXT NOT NULL, reporter_id TEXT NOT NULL, created_at INTEGER NOT NULL, resolved_at INTEGER, PRIMARY KEY(note_id,reporter_id))"),
 q(e,"CREATE TABLE IF NOT EXISTS room_notebook_notifications (recipient_id TEXT NOT NULL, note_id TEXT NOT NULL, read_at INTEGER, PRIMARY KEY(recipient_id,note_id))"),
 q(e,"CREATE INDEX IF NOT EXISTS rn_unread ON room_notebook_notifications(recipient_id,read_at)")
]);})().catch(err=>{ready=null;throw err;}));}
const block=(a,b)=>"NOT EXISTS (SELECT 1 FROM room_notebook_blocks b WHERE (b.blocker_id="+a+" AND b.blocked_id="+b+") OR (b.blocker_id="+b+" AND b.blocked_id="+a+"))";
// A visitor owns their own thread. A host's reply belongs only to the visitor
// whose message it answers. Legacy host self-posts/replies without a direct
// visitor parent are host-only (fail closed); never infer another recipient.
const guest=a=>"(CASE WHEN "+a+".author_id<>"+a+".room_id THEN "+a+".author_id ELSE (SELECT parent.author_id FROM room_notebook_entries parent WHERE parent.note_id="+a+".reply_to AND parent.room_id="+a+".room_id AND parent.author_id<>parent.room_id) END)";
const visible="e.deleted_at IS NULL AND (e.room_id=? OR "+guest("e")+"=?) AND ("+guest("e")+" IS NULL OR "+block("e.room_id",guest("e"))+")";
const vis=id=>[id,id];
// Do not leak even a reply ID from an old public cross-visitor conversation.
const privateReply="CASE WHEN EXISTS(SELECT 1 FROM room_notebook_entries parentEntry WHERE parentEntry.note_id=e.reply_to AND parentEntry.room_id=e.room_id AND parentEntry.deleted_at IS NULL AND "+guest("parentEntry")+"="+guest("e")+") THEN e.reply_to ELSE NULL END";

const profile=(e,id)=>q(e,"SELECT p.username FROM social_room_profiles r JOIN players p ON p.player_id=r.player_id WHERE r.player_id=?",id).first();
const allowed=(e,id,room)=>q(e,"SELECT 1 AS ok WHERE "+block("?","?"),id,room,room,id).first();
const err=(text,status=400)=>json({error:text},status);
const find=(e,id,n)=>q(e,"SELECT e.* FROM room_notebook_entries e WHERE e.note_id=? AND "+visible,n,...vis(id)).first();
export async function notebookSnapshot(e,id,target,summary=false){
 await schema(e);const room=target||id;if(!pid.test(room))return err("お部屋が不明です");
 const unread=await q(e,"SELECT COUNT(*) AS n FROM room_notebook_notifications n JOIN room_notebook_entries e ON e.note_id=n.note_id WHERE n.recipient_id=? AND n.read_at IS NULL AND "+visible,id,...vis(id)).first();
 if(summary)return json({version:1,privacy:"participants",unread:unread.n});
 const host=await profile(e,room);if(!host)return err("お部屋の公開情報がありません",404);
 if(!await allowed(e,id,room))return err("このお手紙ノートは利用できません",403);
 const entries=await q(e,"SELECT e.note_id,e.author_id,p.username,e.body,e.created_at,"+privateReply+" AS reply_to FROM room_notebook_entries e JOIN players p ON p.player_id=e.author_id WHERE e.room_id=? AND "+visible+" ORDER BY e.created_at DESC,e.note_id DESC LIMIT 30",room,...vis(id)).all();
 let notifications=[],blocks=[];
 if(room===id){
  notifications=(await q(e,"SELECT e.note_id,e.room_id,e.author_id,e.body,e.created_at,p.username,h.username AS room_name FROM room_notebook_notifications n JOIN room_notebook_entries e ON e.note_id=n.note_id JOIN players p ON p.player_id=e.author_id JOIN players h ON h.player_id=e.room_id WHERE n.recipient_id=? AND n.read_at IS NULL AND "+visible+" ORDER BY e.created_at DESC LIMIT 30",id,...vis(id)).all()).results;
  blocks=(await q(e,"SELECT b.blocked_id,p.username FROM room_notebook_blocks b JOIN players p ON p.player_id=b.blocked_id WHERE b.blocker_id=? ORDER BY p.username",id).all()).results;
 }
 return json({version:1,privacy:"participants",self:id,room,host:host.username,entries:entries.results,unread:unread.n,notifications,blocks});
}
export async function notebookAction(e,id,d){
 await schema(e);if(!d||typeof d!=="object")return err("入力が不正です");
 const act=d.action,now=Math.floor(Date.now()/1000);
 if(act==="read"){
  const ids=Array.isArray(d.ids)?[...new Set(d.ids)].slice(0,30):[];
  if(!ids.length||ids.some(x=>typeof x!=="string"||!nid.test(x)))return err("通知が不正です");
  await q(e,"UPDATE room_notebook_notifications SET read_at=? WHERE recipient_id=? AND note_id IN ("+ids.map(()=>"?").join(",")+")",now,id,...ids).run();return json({ok:true});
 }
 if(act==="block"||act==="unblock"){
  if(typeof d.target!=="string"||!pid.test(d.target)||d.target===id)return err("対象が不正です");
  if(act==="block"){if(!await profile(e,d.target))return err("ユーザーが見つかりません",404);await q(e,"INSERT OR IGNORE INTO room_notebook_blocks(blocker_id,blocked_id) VALUES (?,?)",id,d.target).run();}
  else await q(e,"DELETE FROM room_notebook_blocks WHERE blocker_id=? AND blocked_id=?",id,d.target).run();
  return json({ok:true});
 }
 if(act==="delete"){
  if(typeof d.note_id!=="string"||!nid.test(d.note_id))return err("投稿が不正です");
  const r=await q(e,"UPDATE room_notebook_entries SET deleted_at=? WHERE note_id=? AND deleted_at IS NULL AND (author_id=? OR room_id=?)",now,d.note_id,id,id).run();
  return r.meta.changes?json({ok:true}):err("削除できません",403);
 }
 if(act==="report"){
  if(typeof d.note_id!=="string"||!nid.test(d.note_id))return err("投稿が不正です");
  const n=await find(e,id,d.note_id);if(!n||n.author_id===id)return err("通報できません",403);
  await q(e,"INSERT OR IGNORE INTO room_notebook_reports(note_id,reporter_id,created_at) VALUES (?,?,?)",n.note_id,id,now).run();return json({ok:true});
 }
 if(act!=="post")return err("操作が不明です");
 const room=d.room,note=d.note_id,reply=d.reply_to||null;
 if(typeof room!=="string"||!pid.test(room)||typeof note!=="string"||!nid.test(note)||(reply!==null&&(typeof reply!=="string"||!nid.test(reply))))return err("投稿先が不正です");
 const body=typeof d.body==="string"?d.body.trim():"";
 if(!body||Array.from(body).length>100||/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/u.test(body))return err("コメントは改行なしの1〜100文字です");
 if(/(?:https?\s*[:：]|www\.|[\w-]+\s*\.\s*(?:com|net|org|jp|io|me|xyz|co|ly|gg|app|dev|info)(?![a-z])|[\w.+-]+@[\w.-]+|\b\d{2,4}[- ]\d{2,4}[- ]\d{3,4}\b)/i.test(body.normalize("NFKC")))return err("URLや連絡先は書き込めません");
 if(!await profile(e,id)||!await profile(e,room))return err("先にマイホームを登録してください",403);
 if(!await allowed(e,id,room))return err("このお手紙ノートは利用できません",403);
 const old=await q(e,"SELECT * FROM room_notebook_entries WHERE note_id=?",note).first();
 if(old)return old.author_id===id&&old.room_id===room&&old.body===body&&old.reply_to===reply?json({ok:true}):err("投稿IDが重複しています",409);
 if(!reply&&room===id)return err("返信するお手紙を選んでください");
 if(reply){const parent=await find(e,id,reply);if(!parent||parent.room_id!==room||parent.author_id===id)return err("返信先が見つかりません",404);}
 const statements=[q(e,"INSERT OR IGNORE INTO room_notebook_entries(note_id,room_id,author_id,reply_to,body,created_at) SELECT ?,?,?,?,?,? WHERE "+block("?","?")+" AND NOT EXISTS(SELECT 1 FROM room_notebook_entries WHERE author_id=? AND created_at>?) AND (SELECT COUNT(*) FROM room_notebook_entries WHERE author_id=? AND created_at>?)<30 AND (SELECT COUNT(*) FROM room_notebook_entries WHERE author_id=? AND room_id=? AND created_at>?)<10 AND (? IS NULL OR EXISTS(SELECT 1 FROM room_notebook_entries e WHERE e.note_id=? AND e.room_id=? AND "+visible+" AND e.author_id<>?))",note,room,id,reply,body,now,id,room,room,id,id,now-15,id,now-86400,id,room,now-86400,reply,reply,room,...vis(id),id),
 q(e,"INSERT OR IGNORE INTO room_notebook_notifications(recipient_id,note_id) SELECT CASE WHEN c.author_id=c.room_id THEN "+guest("c")+" ELSE c.room_id END,c.note_id FROM room_notebook_entries c WHERE c.note_id=? AND c.author_id=? AND "+guest("c")+" IS NOT NULL",note,id)];
 const result=await e.DB.batch(statements);if(result[0].meta.changes)return json({ok:true},201);
 const saved=await q(e,"SELECT * FROM room_notebook_entries WHERE note_id=?",note).first();
 if(saved&&saved.author_id===id&&saved.room_id===room&&saved.body===body&&saved.reply_to===reply)return json({ok:true});
 return err("15秒以上おいて再試行してください（24時間で全体30件・同じ部屋10件まで）",429);
}
export function notebookAdminPage(){return new Response('<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><h1>お手紙ノート 通報管理</h1><p>ADMIN_KEYで未処理の通報を確認できます。非表示・却下には投稿IDが必要です。</p><form method="post" autocomplete="off"><label>ADMIN_KEY <input type="password" name="key" required maxlength="256"></label><p><select name="action"><option value="list">未処理一覧</option><option value="hide">投稿を非表示にして解決</option><option value="dismiss">通報を却下</option></select></p><label>投稿ID <input name="note_id" maxlength="36"></label><p><button>実行</button></p></form></html>',{headers:{"Content-Type":"text/html;charset=utf-8","Cache-Control":"no-store","Content-Security-Policy":"default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"}});}
export async function notebookAdmin(e,action,note){
 await schema(e);if(action==="list")return json({reports:(await q(e,"SELECT e.note_id,e.body,e.deleted_at,e.room_id,p.username AS author_name,COUNT(*) AS reports,MAX(r.created_at) AS last_report FROM room_notebook_reports r JOIN room_notebook_entries e ON e.note_id=r.note_id JOIN players p ON p.player_id=e.author_id WHERE r.resolved_at IS NULL GROUP BY e.note_id ORDER BY last_report DESC LIMIT 100").all()).results});
 if(!["hide","dismiss"].includes(action)||!nid.test(note||""))return err("操作が不正です");
 const now=Math.floor(Date.now()/1000),stmts=[];
 if(action==="hide")stmts.push(q(e,"UPDATE room_notebook_entries SET deleted_at=? WHERE note_id=? AND deleted_at IS NULL AND EXISTS(SELECT 1 FROM room_notebook_reports WHERE note_id=? AND resolved_at IS NULL)",now,note,note));
 stmts.push(q(e,"UPDATE room_notebook_reports SET resolved_at=? WHERE note_id=? AND resolved_at IS NULL",now,note));
 await e.DB.batch(stmts);return json({ok:true});
}
