import {samples,STAT_BUDGET,STAT_KEYS,TRAINERS,TIERS,attr,maxHP,result,finish,battleOutcome,buildTowerCPUDeck,shuffle} from "./tower-rules.js";
const reply=(v,status=200)=>Response.json(v,{status,headers:{"Cache-Control":"no-store"}});
const jp=f=>f>=77&&f<=977&&f%100===77;
const base=f=>[500,1500,1000,3000,5000,10000][f===999?5:(f-1)%6];
const ability=f=>Math.round((f-1)*999/998);
const cpu=f=>TRAINERS.filter(t=>t.rarity!=="SCR")[(f*7+1)%TRAINERS.filter(t=>t.rarity!=="SCR").length];
const season=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,7);
const die=()=>1+Math.floor(Math.random()*6);
const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
const clean=(s,n)=>String(s||"").replace(/[\u0000-\u001f\u007f]/g,"").slice(0,n);
const validId=s=>typeof s==="string"&&s.length>0&&s.length<=160;
const normalizeTrainer=t=>{if(!t||!TRAINERS.some(x=>x.id===t.id)||!STAT_KEYS.every(k=>integer(t.stats?.[k],0,999)))throw Error("育成済みタコ民を選択してください");return {id:t.id,stats:Object.fromEntries(STAT_KEYS.map(k=>[k,t.stats[k]]))}};
import {schema as walletSchema} from "./common-octo.js";
import {notRetired} from "./creator-retirement.js";
import {questEarned,applyQuestDice} from "./tower-quests.js";
const MAX=999999999999;
const q=(env,s,...a)=>env.DB.prepare(s).bind(...a);
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const today=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,10);
let prepared;
function prepare(env){
 return prepared||(prepared=(async()=>{
 await walletSchema(env);
 await env.DB.batch([
 env.DB.prepare("CREATE TABLE IF NOT EXISTS tower_live_seasons (month TEXT PRIMARY KEY, rev INTEGER NOT NULL, payload TEXT NOT NULL)"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS tower_octo_events (event_id TEXT PRIMARY KEY, player_id TEXT NOT NULL, month TEXT NOT NULL, delta INTEGER NOT NULL, recipient TEXT, recipient_delta INTEGER NOT NULL, applied INTEGER NOT NULL DEFAULT 0, created_at TEXT DEFAULT CURRENT_TIMESTAMP)"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS tower_floor_history (month TEXT NOT NULL, floor INTEGER NOT NULL, battle_id TEXT PRIMARY KEY, seq INTEGER NOT NULL, payload TEXT NOT NULL)"),
 env.DB.prepare("CREATE INDEX IF NOT EXISTS tower_floor_history_order ON tower_floor_history(month,floor,seq DESC)"),
 env.DB.prepare("CREATE TABLE IF NOT EXISTS tower_octo_debts (player_id TEXT PRIMARY KEY, debt_id TEXT NOT NULL UNIQUE, amount INTEGER NOT NULL CHECK(amount>0), recipient TEXT, month TEXT NOT NULL, floor INTEGER NOT NULL)")
 ]);
 // Fixed, one-time December grant. No client-supplied amount or date.
 if(season()==="2026-12"){
  await env.DB.batch([
   q(env,"INSERT OR IGNORE INTO tower_live_seasons VALUES (?,0,?)","2026-12",JSON.stringify({players:{},floors:{},jackpot:0})),
   q(env,"UPDATE tower_live_seasons SET payload=json_set(payload,'$.jackpot',json_extract(payload,'$.jackpot')+1000000,'$.jackpotGrant20261224',1000000),rev=rev+1 WHERE month=? AND json_type(payload,'$.jackpotGrant20261224') IS NULL","2026-12")
  ]);
 }
 })().catch(e=>{prepared=null;throw e}));
}
// Monthly opening balance: carry the most recent earlier season (including skipped months).
// The INSERT and legacy-row upgrade are serialized in one D1 transaction. The marker
// persists through normal CAS writes, so a jackpot payout never triggers another top-up.
const MONTHLY_JACKPOT_MIN=1000000;
const openingJackpotSql="MAX(?,COALESCE((SELECT CAST(json_extract(payload,'$.jackpot') AS INTEGER) FROM tower_live_seasons WHERE month<? ORDER BY month DESC LIMIT 1),0))";
async function ensureMonthlySeason(env,m){
 const existing=await q(env,"SELECT json_extract(payload,'$.jackpotMonthlyOpening') AS opening FROM tower_live_seasons WHERE month=?",m).first();
 if(existing?.opening!=null)return;
 const opening=openingJackpotSql;
 await env.DB.batch([
  q(env,"INSERT OR IGNORE INTO tower_live_seasons(month,rev,payload) SELECT ?,0,json_object('players',json('{}'),'floors',json('{}'),'jackpot',seed,'jackpotMonthlyOpening',seed) FROM (SELECT "+opening+" AS seed)",m,MONTHLY_JACKPOT_MIN,m),
  q(env,"UPDATE tower_live_seasons SET payload=json_set(payload,'$.jackpot',COALESCE(json_extract(payload,'$.jackpot'),0)+seed,'$.jackpotMonthlyOpening',seed),rev=rev+1 FROM (SELECT "+opening+" AS seed) WHERE month=? AND json_type(payload,'$.jackpotMonthlyOpening') IS NULL",MONTHLY_JACKPOT_MIN,m,m)
 ]);
}
// Public receipt for this fixed deployment grant; never accepts mutation parameters.
export async function jackpotGrantStatus(env){
 await prepare(env);
 const row=await q(env,"SELECT json_extract(payload,'$.jackpot') AS jackpot,json_extract(payload,'$.jackpotGrant20261224') AS grant FROM tower_live_seasons WHERE month=?","2026-12").first();
 const m=season();
 if(m<"2027-01")return {season:"2026-12",added:row?.grant===1000000?1000000:0,jackpot:row?.jackpot??null};
 await ensureMonthlySeason(env,m);
 const current=await q(env,"SELECT json_extract(payload,'$.jackpot') AS jackpot,json_extract(payload,'$.jackpotMonthlyOpening') AS opening FROM tower_live_seasons WHERE month=?",m).first();
 return {season:"2026-12",added:row?.grant===1000000?1000000:0,jackpot:row?.jackpot??null,current:{season:m,jackpot:current.jackpot,opening:current.opening}};
}
async function wallet(env,id){return await q(env,"SELECT balance FROM common_octo_wallets WHERE player_id=? AND imported=1",id).first()}
async function outstanding(env,id){return await q(env,"SELECT debt_id,amount,recipient,month,floor FROM tower_octo_debts WHERE player_id=?",id).first()}
function registeredCard(r){
 let m;try{m=JSON.parse(r.card_data).cardMeta}catch{return null}
 const a=Number(m?.attack),d=Number(m?.defense),limit=STAT_BUDGET[r.rarity];
 if(!limit||!integer(a,1,limit-1)||!integer(d,1,limit-1)||a+d>limit)return null;
 return {id:"cloud:"+r.card_id,name:clean(r.title,80)||"クリエイターズカード",rarity:r.rarity,attribute:attr(m.attribute),atk:a,def:d,skill:clean(m.skill,60),tone:"#69513d"};
}
async function owned(env,id){
 const rows=await q(env,"SELECT c.card_id,c.title,c.rarity,c.card_data FROM custom_cards c WHERE c.owner_id=? AND c.card_id GLOB 'pilot-card-*' AND "+notRetired()+" ORDER BY c.created_at DESC",id).all();
 return rows.results.map(registeredCard).filter(Boolean);
}
function normalizeDeck(ds,all){
 if(!Array.isArray(ds)||ds.length!==5||new Set(ds.map(c=>c?.id)).size!==5)throw Error("クラウド所持カードを5枚選択してください");
 return ds.map(c=>{const v=all.find(x=>x.id===c?.id);if(!v)throw Error("所持カードが変更されました。デッキを再編成してください");return v});
}
const getF=(s,f)=>s.floors[f]||{owner:null,losses:0};
const fee=(s,f)=>Math.round(base(f)*(10+getF(s,f).losses)/10);
function challenge(s,p,id){if(jp(p.position)||getF(s,p.position).owner===id)return;p.pending={id:crypto.randomUUID(),floor:p.position,battle:null}}
function player(s,me){return s.players[me.player_id]||(s.players[me.player_id]={name:me.username,position:1,day:today(),remaining:0,questVersion:1,questCredit:0,highest:1,wins:0,losses:0,draws:0,pending:null,last:null,rolls:{}})}
function view(s,p,id,m,w,debt){const floors={};for(const [f,r] of Object.entries(s.floors))floors[f]={owner:r.owner===id?"mine":r.owner?"other":"cpu",trainer:r.trainer?.id||null,username:r.name||null,losses:r.losses,stats:r.trainer?.stats||null};return {economy:"live-v1",season:m,position:p.position,remaining:p.remaining,pending:p.pending&&{id:p.pending.id,floor:p.pending.floor,started:!!p.pending.battle},last:p.last,jackpot:s.jackpot,wallet:{balance:w.balance},debt:debt?{amount:debt.amount,floor:debt.floor}:null,floors,ranking:Object.values(s.players).sort((a,b)=>b.highest-a.highest||b.wins-a.wins).slice(0,30).map(x=>({name:x.name,highest:x.highest,wins:x.wins,losses:x.losses,draws:x.draws}))}}
function snapshot(b){return {rulesVersion:b.rulesVersion||1,trainer:b.trainer,opponent:b.opponent,opponentName:b.opponentName,deck:b.deck,deckIds:b.deck.map(c=>c.id),round:b.round,myHP:b.myHP,cpuHP:b.cpuHP,myMax:b.myMax,cpuMax:b.cpuMax,used:b.used,log:b.log,done:b.done}}
function descend(p){const n=die(),mult=[1,2,3,0][Math.floor(Math.random()*4)],from=p.position,to=Math.max(1,from-n*mult);p.position=to;return {die:n,multiplier:mult,from,to,angel:mult===0}}
function settlement(key,delta,recipient=null,recipientDelta=0){return {key,delta,recipient,recipientDelta}}
function payLoss(s,p,amount,recipient,key){const pool=recipient?Math.floor(amount*.2):amount;s.jackpot+=pool;const retreat=descend(p);return {event:settlement(key,-amount,recipient,recipient?amount-pool:0),retreat}}
async function act(env,s,p,me,d,w,debt,m){
 const id=me.player_id;p.name=me.username;
 if(d.action==="pay"){
  if(!debt)return {};
  if(w.balance<debt.amount)throw Error("OCTOが不足しています。ファームなどで稼いでから再開してください");
  const pay=payLoss(s,p,debt.amount,debt.recipient,"debt:"+debt.debt_id);p.last={id:pay.event.key,floor:debt.floor,outcome:"paid",paid:debt.amount,delta:-debt.amount,retreat:pay.retreat};return {event:{...pay.event,clearDebt:debt.debt_id}};
 }
 if(d.action==="turn"&&p.receipt?.id===d.id&&p.receipt.round===d.round&&p.receipt.card===d.card)return {turn:p.receipt.turn};
 if(debt)throw Error("未払いOCTOを精算してから再開してください");
 if(d.action==="roll"){
  if(!uuid.test(d.key||""))throw Error("サイコロ操作が不正です");if(p.rolls?.[d.key])return {roll:p.rolls[d.key]};
  if(p.pending||p.remaining<=0||p.position>=999)throw Error("サイコロを振れません");
  const from=p.position,n=die(),to=Math.min(999,from+n);p.remaining--;p.position=to;p.highest=Math.max(p.highest,to);p.last=null;const roll={key:d.key,die:n,from,to};(p.rolls||={})[d.key]=roll;
  if(jp(to)){const amount=Math.floor(s.jackpot*.4),key=m+":"+id+":jp:"+d.key;s.jackpot-=amount;p.last={id:key,floor:to,outcome:"jackpot",amount,delta:amount};return {roll,event:settlement(key,amount)}}
  challenge(s,p,id);return {roll};
 }
 if(d.action==="challenge"){if(p.last?.floor===p.position||jp(p.position)||getF(s,p.position).owner===id)throw Error("この階では挑戦できません");if(!p.pending)challenge(s,p,id);return {}}
 if(d.action==="start"){
  if(p.pending?.id!==d.id)throw Error("対戦は終了済みです");if(p.pending.battle)return {battle:snapshot(p.pending.battle)};
  // Legacy career stats are bounded but not independently attested by the training game.
  const t=normalizeTrainer(d.trainer),all=await owned(env,id),deck=normalizeDeck(d.deck,all),defense=normalizeDeck(d.defense||d.deck,all),f=p.position,r=getF(s,f),a=ability(f),tier=TIERS.reduce((x,y)=>y.ability<=a?y:x,TIERS[0]);
  let opponent=r.owner?r.trainer:{id:cpu(f).id,stats:Object.fromEntries(STAT_KEYS.map(k=>[k,a]))};
  let cpuDeck=buildTowerCPUDeck(f,cpu(f).id);
  if(r.owner){const current=await owned(env,r.owner);try{cpuDeck=shuffle(normalizeDeck(r.deck,current))}catch{/* invalid/sold defense: floor guardian deck instead */}}
  const myMax=maxHP(t.stats),cpuMax=maxHP(opponent.stats),b={rulesVersion:2,trainer:t,opponent,opponentName:r.owner?r.name:null,defense,deck,cpu:cpuDeck,ownerAtStart:r.owner,round:1,myHP:myMax,cpuHP:cpuMax,myMax,cpuMax,used:[],log:[],done:false};p.pending.battle=b;return {battle:snapshot(b)};
 }
 if(d.action==="turn"){
  if(p.receipt?.id===d.id&&p.receipt.round===d.round&&p.receipt.card===d.card)return {turn:p.receipt.turn};
  const b=p.pending?.id===d.id&&p.pending.battle;if(!b||b.done||b.round!==d.round||b.used.includes(d.card))throw Error("対戦状態を更新してください");
  const c=b.deck.find(x=>x.id===d.card),op=b.cpu[b.round-1];if(!c||!op)throw Error("カードが不正です");
  const r=result(c,op,b.trainer.stats,b.opponent.stats,b.myHP,b.cpuHP,Math.random(),Math.random(),b.rulesVersion||1);b.myHP=Math.max(0,b.myHP-r.q.total);b.cpuHP=Math.max(0,b.cpuHP-r.p.total);b.used.push(c.id);b.log.push({round:b.round,mine:c.name,theirs:op.name,dealt:r.p.total,received:r.q.total});b.done=finish(b.myHP,b.cpuHP,b.round);const turn={r,cpu:op,myHP:b.myHP,cpuHP:b.cpuHP,done:b.done,last:null};let event=null,history=null;
  if(b.done){
   const battleDay=p.day;(p.questBattles||={})[battleDay]=(Number(p.questBattles[battleDay])||0)+1;
   const f=p.position,old=getF(s,f),outcome=battleOutcome(b.myHP,b.cpuHP,b.myMax,b.cpuMax),key=m+":"+id+":battle:"+d.id;
   if(old.owner!==b.ownerAtStart)p.last={id:key,floor:f,outcome:"stale",delta:0,paid:0,multiplier:1+old.losses/10};
   else if(outcome==="win"){p.wins++;s.floors[f]={owner:id,name:p.name,trainer:b.trainer,deck:b.defense,losses:0};p.last={id:key,floor:f,outcome,amount:base(f),delta:base(f),multiplier:1};event=settlement(key,base(f))}
   else if(outcome==="loss"){p.losses++;const amount=fee(s,f);s.floors[f]={...old,losses:Math.min(10000,old.losses+1)};p.last={id:key,floor:f,outcome,paid:0,delta:0,multiplier:1+getF(s,f).losses/10};
    if(w.balance<amount){p.last.debt=amount;event={...settlement(key,0),newDebt:{id:key,amount,recipient:old.owner||null,floor:f}}}
    else{const pay=payLoss(s,p,amount,old.owner||null,key);event=pay.event;Object.assign(p.last,{paid:amount,delta:-amount,retreat:pay.retreat})}
   }else{p.draws++;p.last={id:key,floor:f,outcome,delta:0,paid:0,multiplier:1+old.losses/10}}
   history={floor:f,id:key,record:{date:Date.now(),challenger:clean(p.name,32),defender:clean(b.opponentName||('CPU '+(TRAINERS.find(t=>t.id===b.opponent.id)?.name||'守護者')),48),outcome:p.last.outcome,myHP:b.myHP,myMax:b.myMax,cpuHP:b.cpuHP,cpuMax:b.cpuMax}};
   p.pending=null;turn.last=p.last;
  }else b.round++;
  p.receipt={id:d.id,round:d.round,card:d.card,turn};return {turn,event,history};
 }
 throw Error("不明な操作");
}
/* Reserve event + common wallet + persistent debt + tower CAS in one D1 batch.
   Every write depends on the exact pending event. A replay can't apply a second time. */
function historyWrites(env,m,rev,h,guard='',args=[]){
 if(!h)return [];
 return [q(env,'INSERT OR IGNORE INTO tower_floor_history(month,floor,battle_id,seq,payload) SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM tower_live_seasons WHERE month=? AND rev=?) AND NOT EXISTS(SELECT 1 FROM tower_live_seasons WHERE month>?)'+guard,m,h.floor,h.id,rev+1,JSON.stringify(h.record),m,rev,m,...args),q(env,'DELETE FROM tower_floor_history WHERE month=? AND floor=? AND battle_id NOT IN (SELECT battle_id FROM tower_floor_history WHERE month=? AND floor=? ORDER BY seq DESC LIMIT 10) AND EXISTS(SELECT 1 FROM tower_floor_history WHERE battle_id=?)',m,h.floor,m,h.floor,h.id)];
}
async function commit(env,m,rev,payload,id,w,event,history){
 if(!event){const update=q(env,"UPDATE tower_live_seasons SET rev=rev+1,payload=? WHERE month=? AND rev=? AND NOT EXISTS(SELECT 1 FROM tower_live_seasons WHERE month>?)",payload,m,rev,m);if(!history)return (await update.run()).meta.changes===1;const a=await env.DB.batch([...historyWrites(env,m,rev,history),update]);return a[2].meta.changes===1}
 const e=event,pending="EXISTS(SELECT 1 FROM tower_octo_events WHERE event_id=? AND player_id=? AND applied=0)";
 const statements=[
  q(env,"INSERT OR IGNORE INTO tower_octo_events(event_id,player_id,month,delta,recipient,recipient_delta) SELECT ?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM tower_live_seasons WHERE month=? AND rev=?) AND NOT EXISTS(SELECT 1 FROM tower_live_seasons WHERE month>?) AND EXISTS(SELECT 1 FROM common_octo_wallets WHERE player_id=? AND imported=1 AND balance=? AND balance+? BETWEEN 0 AND ?) AND (? IS NULL OR EXISTS(SELECT 1 FROM common_octo_wallets WHERE player_id=? AND imported=1 AND balance+?<=?)) AND ((? IS NULL AND NOT EXISTS(SELECT 1 FROM tower_octo_debts WHERE player_id=?)) OR EXISTS(SELECT 1 FROM tower_octo_debts WHERE player_id=? AND debt_id=?))",e.key,id,m,e.delta,e.recipient,e.recipientDelta,m,rev,m,id,w.balance,e.delta,MAX,e.recipient,e.recipient,e.recipientDelta,MAX,e.clearDebt||null,id,id,e.clearDebt||null),
  q(env,"UPDATE common_octo_wallets SET balance=balance+? WHERE player_id=? AND "+pending,e.delta,id,e.key,id)
 ];
 if(e.recipient&&e.recipientDelta)statements.push(q(env,"UPDATE common_octo_wallets SET balance=balance+? WHERE player_id=? AND "+pending,e.recipientDelta,e.recipient,e.key,id));
 if(e.newDebt)statements.push(q(env,"INSERT INTO tower_octo_debts(player_id,debt_id,amount,recipient,month,floor) SELECT ?,?,?,?,?,? WHERE "+pending,id,e.newDebt.id,e.newDebt.amount,e.newDebt.recipient,m,e.newDebt.floor,e.key,id));
 if(e.clearDebt)statements.push(q(env,"DELETE FROM tower_octo_debts WHERE player_id=? AND debt_id=? AND "+pending,id,e.clearDebt,e.key,id));
 statements.push(...historyWrites(env,m,rev,history,' AND '+pending,[e.key,id]));
 statements.push(q(env,"UPDATE tower_live_seasons SET rev=rev+1,payload=? WHERE month=? AND rev=? AND "+pending,payload,m,rev,e.key,id),q(env,"UPDATE tower_octo_events SET applied=1 WHERE event_id=? AND player_id=? AND applied=0",e.key,id));
 const a=await env.DB.batch(statements);return a[0].meta.changes===1;
}
export async function handleLiveTower(env,me,d){
 await prepare(env);if(d?.action==="cards")return reply({economy:"live-v1",cards:await owned(env,me.player_id)});
 if(d?.action==="image"){const id=me.player_id,cid=String(d.id||"");if(!/^cloud:pilot-card-[a-f0-9]{64}$/.test(cid))return reply({error:"カードなし"},404);const row=await q(env,"SELECT image_key,owner_id FROM custom_cards WHERE card_id=?",cid.slice(6)).first();const st=await q(env,"SELECT payload FROM tower_live_seasons WHERE month=?",season()).first();const p=st?JSON.parse(st.payload).players[id]:null;if(!row||!(row.owner_id===id||p?.receipt?.turn?.cpu?.id===cid))return reply({error:"カードなし"},404);const obj=await env.CARD_IMAGES.get(row.image_key);return obj?new Response(obj.body,{headers:{"Content-Type":"image/jpeg","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}}):reply({error:"画像なし"},404)}
 const m=season(),id=me.player_id;
 if(d?.action==='history'){if(!integer(d.floor,1,999))return reply({error:'階数が正しくありません'},400);const rows=await q(env,'SELECT payload FROM tower_floor_history WHERE month=? AND floor=? ORDER BY seq DESC LIMIT 10',m,d.floor).all();return reply({economy:'live-v1',season:m,floor:d.floor,records:rows.results.map(x=>JSON.parse(x.payload))})}
 if(m>="2027-01")await ensureMonthlySeason(env,m);
 else await q(env,"INSERT OR IGNORE INTO tower_live_seasons VALUES (?,0,?)",m,JSON.stringify({players:{},floors:{},jackpot:0})).run();
 for(let attempt=0;attempt<8;attempt++){
  const row=await q(env,"SELECT rev,payload FROM tower_live_seasons WHERE month=?",m).first(),w=await wallet(env,id),debt=await outstanding(env,id);
  if(!w)return reply({error:"先に共通OCTOを同期してください"},409);
  const s=JSON.parse(row.payload),existing=s.players[id],p=player(s,me),date=today();
  if(date.slice(0,7)!==m)return reply({error:"月が変わりました。更新してください"},409);
  const earned=await questEarned(env,id,m),changed=applyQuestDice(p,earned,date);
  if(d.action==="view"&&existing&&!changed)return reply(view(s,p,id,m,w,debt));
  let extra={};try{if(d.action!=="view")extra=await act(env,s,p,me,d,w,debt,m)}catch(e){return reply({error:e.message},409)}
  const {event,history,...response}=extra,payload=JSON.stringify(s);
  if(new TextEncoder().encode(payload).length>1500000)return reply({error:"タワーサーバーの上限に達しました"},503);
  if(await commit(env,m,row.rev,payload,id,w,event,history)){
   const balance=await wallet(env,id),owed=await outstanding(env,id);
   return reply({...view(s,p,id,m,balance,owed),...response});
  }
 }
 return reply({error:"混雑中、またはOCTO残高が変わりました。再試行してください"},503);
}
