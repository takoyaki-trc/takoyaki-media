import {claimSchema,collectFarmClaims,claimReview,approveFarmClaims} from "./farm-trophy-claims.js";
// Cosmetic legacy awards: administrator-only writes, account-keyed durable D1 records.
const PID=/^pilot-player-[a-f0-9-]{36}$/;
const TYPES=new Set(["harvest","sales","fishing","tower"]);
const q=(env,s,...a)=>env.DB.prepare(s).bind(...a);
const hdr={"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const json=(d,status=200)=>Response.json(d,{status,headers:hdr});
let ready;
function schema(env){
 return ready||(ready=env.DB.batch([
  env.DB.prepare("CREATE TABLE IF NOT EXISTS farm_legacy_trophies (player_id TEXT NOT NULL REFERENCES players(player_id), month TEXT NOT NULL, category TEXT NOT NULL CHECK(category IN ('harvest','sales','fishing','tower')), rank INTEGER NOT NULL CHECK(rank BETWEEN 1 AND 5), score INTEGER NOT NULL CHECK(score>0), granted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(player_id,month,category))")
 ]).catch(e=>{ready=null;throw e;}));
}
function lastClosed(now=new Date()){
 const jst=new Date(now.getTime()+9*3600000),m=new Date(Date.UTC(jst.getUTCFullYear(),jst.getUTCMonth()-1,1));
 return m.toISOString().slice(0,7);
}
function validMonth(m,now){return /^202[67]-(0[1-9]|1[0-2])$/.test(m)&&m>="2026-04"&&m<="2027-01"&&m<=lastClosed(now);}
export function parseAwards(value,now){
 const lines=String(value||"").trim().split(/\r?\n/).filter(s=>s.trim());
 if(!lines.length||lines.length>40)return null;
 const result=[],seen=new Set();
 for(const line of lines){
  const parts=line.trim().split(/[,\t]/).map(s=>s.trim());
  if(parts.length!==4)return null;
  const [month,category,r,s]=parts,rank=Number(r),score=Number(s),key=month+"/"+category;
  if(!validMonth(month,now)||!TYPES.has(category)||!/^[1-5]$/.test(r)||!/^\d+$/.test(s)||!Number.isSafeInteger(score)||score<=0||seen.has(key))return null;
  seen.add(key);result.push({month,category,rank,score});
 }
 return result;
}
export async function farmTrophyCollect(env,id,d){await schema(env);return collectFarmClaims(env,id,d);}
export async function farmTrophySnapshot(env,id,target){
 const owner=target??id;if(!PID.test(owner))return json({error:"Invalid player"},400);
 await schema(env);
 const a=await q(env,"SELECT month,category,rank,score FROM farm_legacy_trophies WHERE player_id=? ORDER BY month DESC,rank ASC,category ASC",owner).all();
 return json({version:1,awards:a.results});
}
export function farmTrophyAdminPage(){
 const html=`<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>歴代トロフィー管理</title><h1>歴代トロフィー管理</h1><p>管理者専用。公式の確定ランキングと本人を確認してから授与してください。名前だけで照合しません。2026年4月〜2027年1月の確定済み月のみ対応。</p><p><a href="https://takoyaki-card.com/town/hall-of-fame.html">殿堂祭壇で記録を確認</a></p>
 <h2>自動照合した授与候補</h2><p>同じブラウザのファームIDで公式の入賞記録を照合し、候補を自動登録します。本人確認済みの候補を選んで一括授与できます。</p><form method="post" autocomplete="off"><input type="hidden" name="action" value="review_candidates"><label>ADMIN_KEY <input type="password" name="key" maxlength="256" required></label><button>授与候補を見る</button></form>
 <h2>1. アカウント確認</h2><form method="post" autocomplete="off"><input type="hidden" name="action" value="find"><label>ADMIN_KEY <input type="password" name="key" maxlength="256" required></label><p><label>現在の名前（完全一致、空欄なら一覧） <input name="name" maxlength="32"></label></p><button>検索</button></form>
 <h2>2. 授与（同一アカウントにまとめて登録）</h2><form method="post" autocomplete="off"><input type="hidden" name="action" value="grant"><label>ADMIN_KEY <input type="password" name="key" maxlength="256" required></label><p><label>確認済みの player_id <input name="player_id" required maxlength="49" size="48"></label></p><p>1行ごとに 年月,部門,順位,記録（例：2026-12,harvest,1,5000）。数値に桁区切りを入れない。部門は harvest（収穫）/ sales（売上）/ fishing（釣り）/ tower（タワー）。重複登録は既存記録を維持。</p><textarea name="awards" rows="8" cols="38" required maxlength="4000" placeholder="2026-12,harvest,1,5000"></textarea><p><label><input type="checkbox" name="confirmed" value="yes" required> 本人と公式の確定記録を確認した</label></p><button>授与する</button></form>
 <h2>3. 誤授与の取消</h2><form method="post" autocomplete="off"><input type="hidden" name="action" value="revoke"><label>ADMIN_KEY <input type="password" name="key" maxlength="256" required></label><p><label>player_id <input name="player_id" required maxlength="49" size="48"></label></p><p><label>年月 <input name="month" placeholder="2026-12" required maxlength="7"></label><label>部門 <select name="category"><option>harvest</option><option>sales</option><option>fishing</option><option>tower</option></select></label></p><p><label><input type="checkbox" name="confirmed" value="yes" required> 取消を確認した</label></p><button>指定した1件だけ取り消す</button></form></html>`;
 return new Response(html,{headers:{...hdr,"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":"default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"}});
}
export async function farmTrophyAdmin(env,f){
 await schema(env);const action=f.get("action");
 if(action==="review_candidates")return claimReview(env);
 if(action==="approve_candidates")return approveFarmClaims(env,f.getAll("player_id"));
 if(action==="find"){
  const name=f.get("name")?.trim()||"";
  const rows=await q(env,"SELECT player_id,username FROM players WHERE player_id GLOB 'pilot-player-*' AND (?='' OR username=?) ORDER BY username,player_id LIMIT 100",name,name).all();
  return json({players:rows.results});
 }
 const id=f.get("player_id");if(!id||!PID.test(id)||f.get("confirmed")!=="yes")return json({error:"本人確認済みのIDを指定してください"},400);
 const person=await q(env,"SELECT player_id,username FROM players WHERE player_id=?",id).first();
 if(!person)return json({error:"対象プレイヤーが存在しません"},404);
 if(action==="grant"){
  const awards=parseAwards(f.get("awards"));if(!awards)return json({error:"年月、部門、順位、記録を確認してください（確定済み月、各部門1〜5位、正の整数のみ）"},400);
  const result=await env.DB.batch(awards.map(a=>q(env,"INSERT OR IGNORE INTO farm_legacy_trophies(player_id,month,category,rank,score) VALUES(?,?,?,?,?)",id,a.month,a.category,a.rank,a.score)));
  const existing=await q(env,"SELECT month,category,rank,score FROM farm_legacy_trophies WHERE player_id=? ORDER BY month DESC,rank,category",id).all();
  return json({player:person,added:result.reduce((n,r)=>n+Number(r.meta.changes||0),0),submitted:awards.length,awards:existing.results});
 }
 if(action==="revoke"){
  const month=f.get("month")||"",category=f.get("category")||"";
  if(!validMonth(month)||!TYPES.has(category))return json({error:"年月・部門が不正です"},400);
  await claimSchema(env);
  const r=await env.DB.batch([q(env,"DELETE FROM farm_legacy_trophies WHERE player_id=? AND month=? AND category=?",id,month,category),q(env,"DELETE FROM farm_legacy_claim_rows WHERE player_id=? AND month=? AND category=?",id,month,category)]);
  return json({player:person,removed:r[0].meta.changes});
 }
 return json({error:"Invalid action"},400);
}
