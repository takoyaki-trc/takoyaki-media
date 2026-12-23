/* Monthly patron monuments, with an idempotent server-side OCTO burn. */
import {TRAINERS,STAT_KEYS} from "./tower-rules.js";
import {schema as walletSchema} from "./market-skins.js";
const MAX=999999999999,MIN=1000,LIMIT=1000000000;
const q=(env,s,...a)=>env.DB.prepare(s).bind(...a);
const reply=(x,status=200)=>Response.json(x,{status,headers:{"Cache-Control":"no-store"}});
const month=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,7);
let ready;
async function schema(env){await walletSchema(env);return ready||(ready=env.DB.batch([
 env.DB.prepare("CREATE TABLE IF NOT EXISTS plaza_statue_burns (player_id TEXT NOT NULL REFERENCES players(player_id), op TEXT NOT NULL, month TEXT NOT NULL, amount INTEGER NOT NULL CHECK(amount>=1000 AND amount<=1000000000), trainer TEXT NOT NULL, stats TEXT NOT NULL, settled INTEGER NOT NULL DEFAULT 0 CHECK(settled IN (0,1)), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(player_id,op))"),
 env.DB.prepare("CREATE INDEX IF NOT EXISTS plaza_statue_month_idx ON plaza_statue_burns(month,settled,player_id)")
 ]).catch(e=>{ready=null;throw e}));}
function grade(stats){const v=Math.round(STAT_KEYS.reduce((n,k)=>n+stats[k],0)/5);return v>=700?'SS':v>=520?'S':v>=370?'A':v>=250?'B':v>=150?'C':v>=75?'D':'E'}
async function snapshot(env,id,receipt=null){
 const m=month();const a=await env.DB.batch([
 q(env,"WITH totals AS (SELECT player_id,SUM(amount) AS amount,MAX(rowid) AS latest FROM plaza_statue_burns WHERE month=? AND settled=1 GROUP BY player_id) SELECT t.player_id,t.amount,b.trainer,b.stats,b.created_at date,p.username FROM totals t JOIN plaza_statue_burns b ON b.rowid=t.latest JOIN players p ON p.player_id=t.player_id ORDER BY t.amount DESC,t.latest ASC LIMIT 30",m),
 q(env,"SELECT COALESCE(SUM(amount),0) AS amount FROM plaza_statue_burns WHERE month=? AND player_id=? AND settled=1",m,id),
 q(env,"SELECT balance FROM common_octo_wallets WHERE player_id=? AND imported=1",id),
 q(env,"SELECT COALESCE(SUM(amount),0) AS amount FROM plaza_statue_burns WHERE month=? AND settled=1",m),
 q(env,"WITH totals AS (SELECT month,player_id,SUM(amount) amount,MAX(rowid) latest FROM plaza_statue_burns WHERE month<? AND settled=1 GROUP BY month,player_id), ranks AS (SELECT *,ROW_NUMBER() OVER(PARTITION BY month ORDER BY amount DESC,latest ASC) rank FROM totals) SELECT r.month,r.amount,p.username name FROM ranks r JOIN players p ON p.player_id=r.player_id WHERE rank=1 ORDER BY month DESC LIMIT 12",m)
 ]);
 const ranking=a[0].results.map((r,i)=>{const stats=JSON.parse(r.stats);return {rank:i+1,mine:r.player_id===id,name:r.username,amount:r.amount,trainer:r.trainer,stats,grade:grade(stats),date:r.date}});
 const w=a[2].results[0];return {season:m,ranking,mine:a[1].results[0].amount,total:a[3].results[0].amount,history:a[4].results,wallet:w?{balance:w.balance}:null,receipt};
}
export async function statueSnapshot(env,id){await schema(env);return reply(await snapshot(env,id))}
export async function donateStatue(env,me,d){
 const id=me.player_id,op=d?.op,amount=d?.amount,trainer=d?.trainer,stats=d?.stats,m=month();
 if(typeof op!=="string"||!(/^[0-9a-f-]{36}$/i.test(op)))return reply({error:"奉納IDが不正です",committed:false},400);
 await schema(env);
 const prior=await q(env,"SELECT amount,month,settled FROM plaza_statue_burns WHERE player_id=? AND op=?",id,op).first();
 if(prior?.settled===1)return reply(await snapshot(env,id,{op,amount:prior.amount,month:prior.month,committed:true}));
 if(d?.month!==m||!Number.isSafeInteger(amount)||amount<MIN||amount>LIMIT||!TRAINERS.some(c=>c.id===trainer)||!stats||!STAT_KEYS.every(k=>Number.isInteger(stats[k])&&stats[k]>=0&&stats[k]<=999))return reply({error:"奉納額・育成記録・開催月を確認してください",committed:false},400);
 const canonical=JSON.stringify(Object.fromEntries(STAT_KEYS.map(k=>[k,stats[k]])));
 const pending="EXISTS(SELECT 1 FROM plaza_statue_burns WHERE player_id=? AND op=? AND settled=0)";
 const a=await env.DB.batch([
 q(env,"INSERT OR IGNORE INTO plaza_statue_burns(player_id,op,month,amount,trainer,stats) SELECT ?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM common_octo_wallets WHERE player_id=? AND imported=1 AND balance>=?) AND (SELECT COALESCE(SUM(amount),0) FROM plaza_statue_burns WHERE player_id=? AND month=? AND settled=1)<=?",id,op,m,amount,trainer,canonical,id,amount,id,m,MAX-amount),
 q(env,"UPDATE common_octo_wallets SET balance=balance-(SELECT amount FROM plaza_statue_burns WHERE player_id=? AND op=?) WHERE player_id=? AND "+pending,id,op,id,id,op),
 q(env,"UPDATE plaza_statue_burns SET settled=1 WHERE player_id=? AND op=? AND settled=0",id,op),
 q(env,"SELECT amount,month,settled FROM plaza_statue_burns WHERE player_id=? AND op=?",id,op)
 ]);
 const row=a[3].results[0];if(row?.settled!==1)return reply({error:"OCTOが不足しているか、月間奉納上限に達しています",committed:false},409);
 return reply(await snapshot(env,id,{op,amount:row.amount,month:row.month,committed:true}));
}
