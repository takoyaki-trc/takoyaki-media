// Read-only verification against the legacy ranking API. Legacy IDs are not secrets:
// verified results are candidates until an administrator confirms the account link.
const API="https://script.google.com/macros/s/AKfycbxZ6s4bgrR4CywdgGiOAk7l9istFjPEK7ph2laKc14NvqGPbNTCQFrFNoqDkgnOK84kJA/exec";
const PID=/^pilot-player-[a-f0-9-]{36}$/;
const LEGACY=/^user_(?:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|\d{10,14}_[a-z0-9]{1,32})$/;
const TYPES=["harvest","sales","fishing","tower"];
const q=(env,s,...a)=>env.DB.prepare(s).bind(...a);
const hdr={"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const json=(d,status=200)=>Response.json(d,{status,headers:hdr});
let ready;
export function claimSchema(env){
 return ready||(ready=env.DB.batch([
  env.DB.prepare("CREATE TABLE IF NOT EXISTS farm_legacy_claim_profiles(player_id TEXT PRIMARY KEY REFERENCES players(player_id),legacy_id TEXT NOT NULL,local_name TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)"),
  env.DB.prepare("CREATE TABLE IF NOT EXISTS farm_legacy_claim_months(player_id TEXT NOT NULL,month TEXT NOT NULL,status TEXT NOT NULL,checked_at INTEGER NOT NULL,PRIMARY KEY(player_id,month))"),
  env.DB.prepare("CREATE TABLE IF NOT EXISTS farm_legacy_claim_rows(player_id TEXT NOT NULL,month TEXT NOT NULL,category TEXT NOT NULL,rank INTEGER NOT NULL,score INTEGER NOT NULL,official_name TEXT NOT NULL,PRIMARY KEY(player_id,month,category))"),
  env.DB.prepare("CREATE TABLE IF NOT EXISTS farm_legacy_claim_links(legacy_id TEXT PRIMARY KEY,player_id TEXT UNIQUE NOT NULL REFERENCES players(player_id),approved_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)")
 ]).catch(e=>{ready=null;throw e;}));
}
export function closedMonth(m,now=new Date()){
 const j=new Date(now.getTime()+9*3600000),last=new Date(Date.UTC(j.getUTCFullYear(),j.getUTCMonth()-1,1)).toISOString().slice(0,7);
 return typeof m==="string"&&/^202[67]-(0[1-9]|1[0-2])$/.test(m)&&m>="2026-04"&&m<="2027-01"&&m<=last;
}
async function get(action,month,type,id){
 const u=new URL(API);u.searchParams.set("action",action);u.searchParams.set("monthKey",month);u.searchParams.set("type",type);
 if(id)u.searchParams.set("userId",id); // Intentionally omit name: legacy API falls back to arbitrary public names.
 const r=await fetch(u,{redirect:"follow",signal:AbortSignal.timeout(15000)});
 if(!r.ok)throw Error("legacy API");
 const d=await r.json();if(d?.ok!==true||d.monthKey!==month||d.type!==type)throw Error("legacy response");
 return d;
}
export function matchRanking(mine,ranking,id){
 if(mine.found!==true||mine.matchedBy!=="userId"||mine.userId!==id||typeof mine.userName!=="string"||!Number.isSafeInteger(Number(mine.score))||Number(mine.score)<=0||!Array.isArray(ranking.ranking))return null;
 const rows=ranking.ranking.slice().sort((a,b)=>Number(b.score||0)-Number(a.score||0)).slice(0,5);
 const matching=rows.map((r,i)=>({r,i})).filter(({r})=>r.userName===mine.userName&&Number(r.score)===Number(mine.score));
 if(matching.length!==1)return null;
 const {i}=matching[0],score=Number(mine.score),rank=rows.findIndex(r=>Number(r.score)===score)+1;
 return {rank,score,official_name:mine.userName};
}
async function verify(month,type,id){
 const mine=await get("getMyScore",month,type,id);
 if(mine.found!==true||mine.matchedBy!=="userId"||mine.userId!==id||Number(mine.score)<=0)return null;
 return matchRanking(mine,await get("getRanking",month,type),id);
}
const grantSql="INSERT OR IGNORE INTO farm_legacy_trophies(player_id,month,category,rank,score) SELECT c.player_id,c.month,c.category,c.rank,c.score FROM farm_legacy_claim_rows c JOIN farm_legacy_claim_profiles p ON p.player_id=c.player_id JOIN farm_legacy_claim_links l ON l.player_id=p.player_id AND l.legacy_id=p.legacy_id WHERE c.player_id=?";
export async function collectFarmClaims(env,id,d){
 if(!d||typeof d.legacy_id!=="string"||!LEGACY.test(d.legacy_id)||!closedMonth(d.month))return json({error:"Invalid legacy record"},400);
 await claimSchema(env);
 const local=typeof d.local_name==="string"?Array.from(d.local_name).slice(0,40).join(""):"";
 await q(env,"INSERT OR IGNORE INTO farm_legacy_claim_profiles(player_id,legacy_id,local_name) VALUES(?,?,?)",id,d.legacy_id,local).run();
 const p=await q(env,"SELECT legacy_id FROM farm_legacy_claim_profiles WHERE player_id=?",id).first();
 if(p?.legacy_id!==d.legacy_id)return json({version:1,status:"manual"});
 // One request per closed month; failed network checks may retry after an hour.
 const gate=await q(env,"INSERT INTO farm_legacy_claim_months(player_id,month,status,checked_at) VALUES(?,?,'checking',unixepoch()) ON CONFLICT(player_id,month) DO UPDATE SET status='checking',checked_at=unixepoch() WHERE status<>'done' AND checked_at<=unixepoch()-3600",id,d.month).run();
 if(gate.meta.changes!==1){
  const existing=await q(env,"SELECT status FROM farm_legacy_claim_months WHERE player_id=? AND month=?",id,d.month).first();
  return json({version:1,status:existing?.status==="done"?"done":"retry"});
 }
 try{
  const matches=await Promise.all(TYPES.map(type=>verify(d.month,type,d.legacy_id)));
  const writes=matches.flatMap((a,i)=>a?[q(env,"INSERT OR IGNORE INTO farm_legacy_claim_rows(player_id,month,category,rank,score,official_name) VALUES(?,?,?,?,?,?)",id,d.month,TYPES[i],a.rank,a.score,a.official_name)]:[]);
  writes.push(q(env,grantSql,id),q(env,"UPDATE farm_legacy_claim_months SET status='done' WHERE player_id=? AND month=?",id,d.month));
  await env.DB.batch(writes);
  return json({version:1,status:"done",matches:matches.filter(Boolean).length});
 }catch{await q(env,"UPDATE farm_legacy_claim_months SET status='retry' WHERE player_id=? AND month=?",id,d.month).run();return json({version:1,status:"retry"});}
}
const esc=v=>String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const categoryName={harvest:"収穫",sales:"売上",fishing:"釣り",tower:"タワー"};
export async function claimReview(env){
 await claimSchema(env);
 const rows=(await q(env,"SELECT c.player_id,p.legacy_id,p.local_name,u.username,c.month,c.category,c.rank,c.score,c.official_name,l.player_id AS linked_owner FROM farm_legacy_claim_rows c JOIN farm_legacy_claim_profiles p ON p.player_id=c.player_id JOIN players u ON u.player_id=c.player_id LEFT JOIN farm_legacy_claim_links l ON l.legacy_id=p.legacy_id WHERE l.player_id IS NULL OR l.player_id<>c.player_id ORDER BY c.player_id,c.month DESC,c.category").all()).results;
 const groups=new Map();for(const r of rows){if(!groups.has(r.player_id))groups.set(r.player_id,[]);groups.get(r.player_id).push(r);}
 const cards=[...groups.values()].map(g=>{const p=g[0],conflict=Boolean(p.linked_owner);return '<fieldset><legend>'+esc(p.username)+'（クロニクル）</legend><p>ファーム登録名：'+esc(p.local_name)+' ／ ID：'+esc(p.legacy_id)+'</p><p>クロニクルID：'+esc(p.player_id)+'</p><ul>'+g.map(a=>'<li>'+esc(a.month)+' '+esc(categoryName[a.category])+' '+a.rank+'位 '+a.score.toLocaleString('ja-JP')+' ／ '+esc(a.official_name)+'</li>').join('')+'</ul>'+ (conflict?'<p>別のアカウントに紐付け済み。承認不可。</p>':'<label><input type="checkbox" name="player_id" value="'+esc(p.player_id)+'"> 本人であることを確認済み</label>')+'</fieldset>';}).join("");
 const html='<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>歴代トロフィー 授与候補</title><h1>自動照合済みの授与候補</h1><p>ランキングのID・スコア・順位は確認済みですが、旧IDは公開情報から取得可能です。本人を確認した候補だけ選択してください。</p><form method="post" action="/pilot/farm-trophy-admin" autocomplete="off"><input type="hidden" name="action" value="approve_candidates">'+(cards||'<p>現在、承認待ちの候補はありません。</p>')+'<p><label>ADMIN_KEY <input type="password" name="key" required maxlength="256"></label></p><button>選択した本人の全記録を一括授与</button></form><p><a href="/pilot/farm-trophy-admin">管理画面へ戻る</a></p></html>';
 return new Response(html,{headers:{...hdr,"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":"default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"}});
}
export async function approveFarmClaims(env,ids){
 if(!Array.isArray(ids)||ids.length<1||ids.length>100||ids.some(id=>!PID.test(id)))return json({error:"本人確認済みの候補を選んでください"},400);
 await claimSchema(env);const result=[],selected=[...new Set(ids)],legacyIds=new Set();
 for(const id of selected){const p=await q(env,"SELECT legacy_id FROM farm_legacy_claim_profiles WHERE player_id=?",id).first();if(!p||legacyIds.has(p.legacy_id))return json({error:"同じファームIDの複数候補は一括承認できません"},409);legacyIds.add(p.legacy_id);}
 for(const id of selected){
  const r=await env.DB.batch([
   q(env,"INSERT OR IGNORE INTO farm_legacy_claim_links(legacy_id,player_id) SELECT p.legacy_id,p.player_id FROM farm_legacy_claim_profiles p WHERE p.player_id=? AND EXISTS(SELECT 1 FROM farm_legacy_claim_rows c WHERE c.player_id=p.player_id)",id),
   q(env,grantSql,id)
  ]);
  const link=await q(env,"SELECT player_id FROM farm_legacy_claim_links WHERE player_id=?",id).first();
  result.push({player_id:id,approved:link?.player_id===id,added:r[1].meta.changes});
 }
 return json({results:result});
}
