import {retiredCreator,notRetired} from "./creator-retirement.js";
import {handleTower} from "./tower-trial.js";
import {handleLiveTower} from "./tower-live.js";
import {handleQuests} from "./tower-quests.js";
import {statueSnapshot,donateStatue} from "./plaza-statue.js";
import {activitySchema,touch,open408,away408,canList408,activeCreatorListing} from "./presence.js";
import {schema as skins408} from "./market-skins.js";
import {schema as official408} from "./official-market.js";
import {validate as validateCard} from "./vault.js";
import {syncWallet,buyCreator} from "./common-octo.js";
import {officialSnapshot,officialList,officialCancel,officialAck,buyOfficial} from "./official-market.js";
import {skinSnapshot,equipSkin,buySkin} from "./market-skins.js";
import {roomSnapshot,saveRoom} from "./social-rooms.js";
import {farmTrophySnapshot,farmTrophyAdmin,farmTrophyAdminPage,farmTrophyCollect} from "./farm-trophies-api.js";
import {sendInteraction,interactionSnapshot,readInteractions,claimGift,giftInventory,useGift} from "./social-interactions.js";
import {notebookSnapshot,notebookAction,notebookAdmin,notebookAdminPage} from "./room-notebook.js";
const SITE="https://takoyaki-card.com",MAX=999999999999,PID=/^pilot-player-[a-f0-9-]{36}$/,CID=/^pilot-card-[a-f0-9]{64}$/,LID=/^pilot-list-[a-f0-9-]{36}$/;
const hdr={"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const json=(data,status=200)=>Response.json(data,{status,headers:hdr});
const enc=new TextEncoder(),hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,"0")).join("");
const digest=async v=>hex(await crypto.subtle.digest("SHA-256",typeof v==="string"?enc.encode(v):v));
const sql=(env,q,...a)=>env.DB.prepare(q).bind(...a);
const price=n=>Number.isSafeInteger(n)&&n>0&&n<=MAX;
async function read(req,max){const r=req.body?.getReader();if(!r)throw Error("body");let n=0,s="";const d=new TextDecoder("utf-8",{fatal:true});try{for(;;){const {done,value}=await r.read();if(done)break;n+=value.byteLength;if(n>max){await r.cancel();throw Error("size");}s+=d.decode(value,{stream:true});}return s+d.decode();}finally{r.releaseLock();}}
async function data(req,max=4096){if(!req.headers.get("Content-Type")?.startsWith("application/json"))throw Error("media");return JSON.parse(await read(req,max));}
async function admin(key,env){if(!env.ADMIN_KEY||!key||key.length>256)return false;return crypto.subtle.timingSafeEqual(await crypto.subtle.digest("SHA-256",enc.encode(key)),await crypto.subtle.digest("SHA-256",enc.encode(env.ADMIN_KEY)));}
async function account(req,env){const t=req.headers.get("Authorization")?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];if(!t)return null;const p=await sql(env,"SELECT p.player_id,p.username,p.octo FROM player_sessions s JOIN players p ON p.player_id=s.player_id WHERE s.token_hash=? AND datetime(s.expires_at)>CURRENT_TIMESTAMP AND p.player_id GLOB 'pilot-player-*'",await digest(t)).first();return p&&PID.test(p.player_id)?p:null;}
const AVATAR=/^(?:TN-0(?:5[2-9]|6[0-9])|SCR-07[012])$/;
let profileReady;
function ensureShopProfiles(env){return profileReady||(profileReady=env.DB.prepare("CREATE TABLE IF NOT EXISTS market_shop_profiles (player_id TEXT PRIMARY KEY REFERENCES players(player_id), avatar_id TEXT, speech TEXT, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)").run().catch(e=>{profileReady=null;throw e;}));}
const fields="c.card_id,c.title,c.rarity,c.score,c.creator_name,c.created_at,c.owner_id,json_extract(c.card_data,'$.cardMeta.number') AS creation_number,json_extract(c.card_data,'$.producedAt') AS produced_at";
function adminPage(){return new Response('<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><h1>青空フリマ 試験アカウント発行</h1><p>管理者専用・最大10名・各10,000試験OCTO。実際のゲーム残高とは無関係。発行キーは本人にだけ渡してください。</p><form method="POST" action="/pilot-admin" autocomplete="off"><label>ADMIN_KEY <input type="password" name="key" maxlength="256" required></label><p><label>ユーザー名 <input name="name" maxlength="16" required></label></p><button>発行</button></form><a href="/">保存診断</a></html>',{headers:{...hdr,"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":"default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"}});}
async function issue(env,name){if(typeof name!=="string"||!name.trim()||Array.from(name.trim()).length>16||/[\u0000-\u001f\u007f]/.test(name))return json({error:"名前は1〜16文字"},400);const id="pilot-player-"+crypto.randomUUID(),t=hex(crypto.getRandomValues(new Uint8Array(32))),exp=new Date(Date.now()+90*86400000).toISOString();const q=await env.DB.batch([sql(env,"INSERT INTO players(player_id,username,octo) SELECT ?,?,10000 WHERE (SELECT COUNT(*) FROM players WHERE player_id GLOB 'pilot-player-*')<10",id,name.trim()),sql(env,"INSERT INTO player_sessions(token_hash,player_id,expires_at) SELECT ?,player_id,? FROM players WHERE player_id=?",await digest(t),exp,id)]);return q[0].meta.changes===1&&q[1].meta.changes===1?json({username:name.trim(),player_id:id,login_key:t,expires_at:exp,test_octo:10000},201):json({error:"試験アカウント上限"},409);}
async function route(req,env,url){const path=url.pathname,method=req.method;
 if(path==="/pilot/farm-trophy-admin"){
  if(method==="GET")return farmTrophyAdminPage();
  if(method!=="POST"||req.headers.get("Origin")!==url.origin)return json({error:"Forbidden"},403);
  if(!req.headers.get("Content-Type")?.startsWith("application/x-www-form-urlencoded"))return json({error:"Invalid request"},400);
  const f=new URLSearchParams(await read(req,8192));if(!await admin(f.get("key"),env))return json({error:"Unauthorized"},401);
  return farmTrophyAdmin(env,f);
 }
 if(path==="/pilot/room-notebook-admin"){
  if(method==="GET")return notebookAdminPage();
  if(method!=="POST"||req.headers.get("Origin")!==url.origin)return json({error:"Forbidden"},403);
  if(!req.headers.get("Content-Type")?.startsWith("application/x-www-form-urlencoded"))return json({error:"Invalid request"},400);
  const f=new URLSearchParams(await read(req,4096));if(!await admin(f.get("key"),env))return json({error:"Unauthorized"},401);
  return notebookAdmin(env,f.get("action"),f.get("note_id"));
 }
 if(path==="/pilot-admin"){
  if(method==="GET")return adminPage();
  if(method!=="POST"||req.headers.get("Origin")!==url.origin)return json({error:"Forbidden"},403);
  if(!req.headers.get("Content-Type")?.startsWith("application/x-www-form-urlencoded"))return json({error:"Invalid request"},400);
  const f=new URLSearchParams(await read(req,4096));if(!await admin(f.get("key"),env))return json({error:"Unauthorized"},401);return issue(env,f.get("name"));
 }
 if(path==="/pilot/device"&&method==="POST"){
  if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);
  const t=req.headers.get("Authorization")?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];
  if(!t)return json({error:"Invalid device credential"},400);
  const existing=await account(req,env);
  if(existing){
   const d=await data(req).catch(()=>null);
   if(d?.rename===true&&typeof d.name==="string"&&d.name.trim()&&Array.from(d.name).length<=16&&!/[\u0000-\u001f\u007f-\u009f<>]/.test(d.name)&&existing.username!==d.name.trim()){
    await sql(env,"UPDATE players SET username=? WHERE player_id=?",d.name.trim(),existing.player_id).run();
    existing.username=d.name.trim();
   }
   return json({player:existing,test:true});
  }
  const d=await data(req),raw=typeof d?.name==="string"?d.name.trim().replace(/[\u0000-\u001f\u007f]/g,""):"";
  const name=Array.from(raw).slice(0,16).join("")||"タコ民";
  const th=await digest(t),id="pilot-player-"+th.slice(0,8)+"-"+th.slice(8,12)+"-"+th.slice(12,16)+"-"+th.slice(16,20)+"-"+th.slice(20,32);
  const exp=new Date(Date.now()+3650*86400000).toISOString();
  // Bounded development accounts. Repeated requests with the same credential
  // do not create new balances. Do not attach to the legacy local wallet.
  await env.DB.batch([
   sql(env,"INSERT OR IGNORE INTO players(player_id,username,octo) SELECT ?,?,0 WHERE (SELECT COUNT(*) FROM players WHERE player_id GLOB 'pilot-player-*')<30",id,name),
   sql(env,"INSERT OR IGNORE INTO player_sessions(token_hash,player_id,expires_at) SELECT ?,player_id,? FROM players WHERE player_id=? AND NOT EXISTS(SELECT 1 FROM player_sessions WHERE player_id=?)",th,exp,id,id)
  ]);
  const me=await account(req,env);return me?json({player:me,test:true}):json({error:"開発用アカウントの上限または接続エラー"},409);
 }
 const me=await account(req,env);if(!me)return json({error:"招待キーが無効または期限切れ"},401);const id=me.player_id;
 if(path==="/pilot/farm-trophies/collect"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return farmTrophyCollect(env,id,await data(req));}
 if(path==="/pilot/farm-trophies"&&method==="GET")return farmTrophySnapshot(env,id,url.searchParams.get("player_id"));
 if(path==="/pilot/tower-quests"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return handleQuests(env,id,await data(req));}
 if(path==="/pilot/statue"&&method==="GET")return statueSnapshot(env,id);
 if(path==="/pilot/statue"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return donateStatue(env,me,await data(req,8192));}
 if(path==="/pilot/tower-trial"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);const d=await data(req,16000);return d?.economy==="live-v1"?handleLiveTower(env,me,d):handleTower(env,me,d);}
 if(["/pilot/presence","/pilot/social-rooms","/pilot/listings","/pilot/official-market"].includes(path)||path.endsWith("/buy"))await activitySchema(env);
 if(path==="/pilot/presence"&&method==="POST"){
  if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);
  await touch(env,id);return json({ok:true});
 }
 if(method==="POST"&&(path==="/pilot/listings"||path==="/pilot/official-market"))await Promise.all([skins408(env),official408(env)]);
 if((path==="/pilot/room-notebook"||path==="/pilot/room-notebook-private")&&method==="GET")return notebookSnapshot(env,id,url.searchParams.get("target"),url.searchParams.get("summary")==="1");
 if((path==="/pilot/room-notebook"||path==="/pilot/room-notebook-private")&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return notebookAction(env,id,await data(req));}
 if(path==="/pilot/social-interactions/inventory"&&method==="GET")return giftInventory(env,id);
 if(path==="/pilot/social-interactions/use"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return useGift(env,id,await data(req));}
 if(path==="/pilot/social-interactions"&&method==="GET")return interactionSnapshot(env,id,url.searchParams.get("target"));
 if(path==="/pilot/social-interactions"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return sendInteraction(env,id,await data(req));}
 if(path==="/pilot/social-interactions/read"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return readInteractions(env,id,await data(req));}
 if(path==="/pilot/social-interactions/claim"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return claimGift(env,id,await data(req));}
 if(path==="/pilot/social-rooms"&&method==="GET"){await ensureShopProfiles(env);return roomSnapshot(env,id);}
 if(path==="/pilot/social-rooms"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);await ensureShopProfiles(env);return saveRoom(env,id,await data(req));}
 if(path==="/pilot/market-skins"&&method==="GET")return skinSnapshot(env,id);
 if(path==="/pilot/market-skins/equip"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return equipSkin(env,id,await data(req));}
 const skinBuyMatch=path.match(/^\/pilot\/listings\/skin-list-([a-z]+)\/buy$/);
 if(skinBuyMatch&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return buySkin(env,id,skinBuyMatch[1],await data(req));}

 if(path==="/pilot/official-market"&&method==="GET"){await ensureShopProfiles(env);return officialSnapshot(env,id);}
 if(path==="/pilot/official-market"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return officialList(env,id,await data(req));}
 if(path==="/pilot/official-market/ack"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return officialAck(env,id,await data(req));}
 const officialCancelMatch=path.match(/^\/pilot\/official-market\/(official-list-[a-f0-9-]+)$/);
 if(officialCancelMatch&&method==="DELETE"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return officialCancel(env,id,officialCancelMatch[1]);}
 const officialBuyMatch=path.match(/^\/pilot\/listings\/(official-list-[a-f0-9-]+)\/buy$/);
 if(officialBuyMatch&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return buyOfficial(env,id,officialBuyMatch[1],await data(req));}

 if(path==="/pilot/shop-profile"&&method==="POST"){
  if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);
  const d=await data(req);if(!d||typeof d!=="object"||Array.isArray(d))return json({error:"プロフィールが不正です"},400);
  const avatar=d.avatar_id??null,speech=d.speech??null;
  if(avatar!==null&&(typeof avatar!=="string"||!AVATAR.test(avatar)))return json({error:"アバターが不正です"},400);
  if(speech!==null&&(typeof speech!=="string"||speech.length>128||/[\u0000-\u001f\u007f]/.test(speech)||Array.from(new Intl.Segmenter("ja",{granularity:"grapheme"}).segment(speech)).length>16))return json({error:"ひと言は16文字以内"},400);
  await ensureShopProfiles(env);
  await sql(env,"INSERT INTO market_shop_profiles(player_id,avatar_id,speech) VALUES (?,?,?) ON CONFLICT(player_id) DO UPDATE SET avatar_id=COALESCE(excluded.avatar_id,market_shop_profiles.avatar_id),speech=COALESCE(excluded.speech,market_shop_profiles.speech),updated_at=CURRENT_TIMESTAMP",id,avatar,speech).run();
  return json({saved:true});
 }
 if(path==="/pilot/wallet/sync"&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return syncWallet(env,id,await data(req));}
 if(path==="/pilot/me"&&method==="GET")return json({player:me,test:true});
 if(path==="/pilot/collection"&&method==="GET"){
  const q=await env.DB.batch([
   sql(env,"SELECT "+fields+",p.username AS owner_name,l.listing_id,l.price FROM custom_cards c JOIN players p ON p.player_id=c.owner_id LEFT JOIN market_listings l ON l.card_id=c.card_id WHERE c.owner_id=? AND c.card_id GLOB 'pilot-card-*' AND "+notRetired()+" ORDER BY c.created_at DESC",id),
   sql(env,"SELECT card_id,owner_id FROM custom_cards WHERE creator_id=? AND card_id GLOB 'pilot-card-*'",id),
   sql(env,"SELECT t.card_id,t.price,t.created_at,s.username AS seller_name,b.username AS buyer_name FROM market_transactions t JOIN custom_cards c ON c.card_id=t.card_id JOIN players s ON s.player_id=t.seller_id JOIN players b ON b.player_id=t.buyer_id WHERE c.owner_id=? AND c.card_id GLOB 'pilot-card-*' AND (t.transaction_id GLOB 'pilot-tx-*' OR t.transaction_id GLOB 'live-tx-*') ORDER BY t.created_at DESC LIMIT 500",id)
  ]);return json({player:me,creatorLimit:500,owned:q[0].results,created:q[1].results,history:q[2].results});
 }
 if(path==="/pilot/cards"&&method==="GET"){const q=await sql(env,"SELECT "+fields+",l.listing_id,l.price FROM custom_cards c LEFT JOIN market_listings l ON l.card_id=c.card_id WHERE c.owner_id=? AND c.card_id GLOB 'pilot-card-*' AND "+notRetired()+" ORDER BY c.created_at DESC",id).all();return json({cards:q.results});}
 if(path==="/pilot/cards"&&method==="POST"){
  const raw=await data(req,1450000),d=validateCard(raw);if(!d)return json({error:"カード形式が不正"},400);
  const meta=JSON.parse(d.data).cardMeta;if(retiredCreator(meta,d.rarity))return json({error:"旧規格のカードは登録できません"},400);
  const date=typeof raw.producedAt==="string"?Date.parse(raw.producedAt):NaN;
  const producedAt=Number.isFinite(date)&&date<=Date.now()+86400000?new Date(date).toISOString():null;
  const number=typeof meta.number==="string"?meta.number:"";
  const daily=/^CC-\d{8}-(?:\d{3,8}|T\d{13})$/;
  if(number.startsWith("CC-")&&(!daily.test(number)||!producedAt||number.slice(3,11)!==new Date(date+9*3600000).toISOString().slice(0,10).replace(/-/g,"")))return json({error:"制作番号・制作日が不正です"},400);
  if(!daily.test(number)&&!/^OC-\d{5}$/.test(number))delete meta.number;
  const cid="pilot-card-"+await digest(id+":"+await digest(d.bytes)),key="online-pilot/"+cid+".jpg";
  const old=await sql(env,"SELECT owner_id FROM custom_cards WHERE card_id=? AND creator_id=?",cid,id).first();
  if(old&&old.owner_id!==id)return json({card_id:cid,already_imported:true,transferred:true});
  if(!old){const q=await sql(env,"INSERT OR IGNORE INTO custom_cards(card_id,creator_id,owner_id,creator_name,title,rarity,score,image_key,card_data) SELECT ?,?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM custom_cards WHERE creator_id=?)<500 AND (?=0 OR NOT EXISTS(SELECT 1 FROM custom_cards WHERE creator_id=? AND json_extract(card_data,'$.cardMeta.number')=?))",cid,id,id,me.username,d.title,d.rarity,d.score,key,JSON.stringify({source:"unverified-pilot",cardMeta:meta,producedAt}),id,daily.test(number)?1:0,id,number).run();if(q.meta.changes!==1){const found=await sql(env,"SELECT owner_id FROM custom_cards WHERE card_id=? AND creator_id=?",cid,id).first();if(!found){const count=await sql(env,"SELECT COUNT(*) AS total FROM custom_cards WHERE creator_id=?",id).first();return Number(count?.total)>=500?json({error:"カード登録上限500枚に達しました",code:"CREATOR_LIMIT"},409):json({error:"制作番号が重複しています"},409);}if(found.owner_id!==id)return json({card_id:cid,already_imported:true,transferred:true});}}
  await env.CARD_IMAGES.put(key,d.bytes,{httpMetadata:{contentType:"image/jpeg"}});return json({card_id:cid,already_imported:!!old},old?200:201);
 }
 if(path==="/pilot/listings"&&method==="GET"){await ensureShopProfiles(env);const q=await sql(env,"SELECT "+fields+",l.listing_id,l.seller_id,l.price,"+away408+" AS away,p.username AS seller_name,sp.avatar_id AS seller_avatar_id,sp.speech AS seller_speech FROM market_listings l JOIN custom_cards c ON c.card_id=l.card_id JOIN players p ON p.player_id=l.seller_id LEFT JOIN market_shop_profiles sp ON sp.player_id=l.seller_id WHERE "+activeCreatorListing+" AND (l.seller_id=? OR "+open408+") ORDER BY (l.seller_id=?) DESC,l.created_at DESC,l.listing_id LIMIT 1000",id,id).all();return json({listings:q.results});}
 if(path==="/pilot/listings"&&method==="POST"){const d=await data(req);if(!CID.test(d?.card_id||"")||!price(d.price))return json({error:"カード・価格が不正"},400);const c=await sql(env,"SELECT image_key FROM custom_cards c WHERE card_id=? AND owner_id=? AND "+notRetired()+"",d.card_id,id).first();if(!c||c.image_key!=="online-pilot/"+d.card_id+".jpg"||!await env.CARD_IMAGES.head(c.image_key))return json({error:"所有カードまたは画像を確認できません"},409);await sql(env,"DELETE FROM market_listings WHERE seller_id=? AND card_id IN (SELECT c.card_id FROM custom_cards c WHERE NOT ("+notRetired()+"))",id).run();const lid="pilot-list-"+crypto.randomUUID();const q=await sql(env,"INSERT OR IGNORE INTO market_listings(listing_id,card_id,seller_id,price) SELECT ?,card_id,owner_id,? FROM custom_cards c WHERE card_id=? AND owner_id=? AND "+notRetired()+" AND "+canList408,lid,d.price,d.card_id,id,id,id,id).run();return q.meta.changes===1?json({listing_id:lid},201):json({error:"出品枠が満杯、出品済み、または所有権が変わりました"},409);}
 const cancel=path.match(/^\/pilot\/listings\/([^/]+)$/);
 if(cancel&&LID.test(cancel[1])&&method==="DELETE"){const q=await sql(env,"DELETE FROM market_listings WHERE listing_id=? AND seller_id=?",cancel[1],id).run();return q.meta.changes===1?json({cancelled:true}):json({error:"出品なし"},409);}
 const buy=path.match(/^\/pilot\/listings\/([^/]+)\/buy$/);
 if(buy&&LID.test(buy[1])&&method==="POST"){if(req.headers.get("Origin")!==SITE)return json({error:"Forbidden"},403);return buyCreator(env,id,buy[1],await data(req));}
 if(path==="/pilot/history"&&method==="GET"){const q=await sql(env,"SELECT t.transaction_id,t.card_id,t.seller_id,t.buyer_id,t.price,t.created_at,c.title FROM market_transactions t JOIN custom_cards c ON c.card_id=t.card_id WHERE (t.transaction_id GLOB 'pilot-tx-*' OR t.transaction_id GLOB 'live-tx-*') AND (t.buyer_id=? OR t.seller_id=?) ORDER BY t.created_at DESC LIMIT 100",id,id).all();return json({transactions:q.results});}
 const image=path.match(/^\/pilot\/cards\/([^/]+)\/image$/);
 if(image&&CID.test(image[1])&&method==="GET"){const row=await sql(env,"SELECT c.image_key FROM custom_cards c WHERE c.card_id=? AND "+notRetired()+" AND (c.owner_id=? OR EXISTS (SELECT 1 FROM market_listings l WHERE l.card_id=c.card_id AND l.seller_id=c.owner_id))",image[1],id).first();if(!row||row.image_key!=="online-pilot/"+image[1]+".jpg")return json({error:"Not Found"},404);const obj=await env.CARD_IMAGES.get(row.image_key);return obj?new Response(obj.body,{headers:{...hdr,"Content-Type":"image/jpeg","Content-Security-Policy":"default-src 'none'"}}):json({error:"画像未保存"},404);}
 return json({error:"Not Found"},404);
}
export async function handlePilot(req,env,url){
 if(url.pathname!=="/pilot-admin"&&!url.pathname.startsWith("/pilot/"))return null;const origin=req.headers.get("Origin");if(origin&&origin!==SITE&&origin!==url.origin)return json({error:"Forbidden"},403);if(url.pathname==="/pilot-admin"&&origin&&origin!==url.origin)return json({error:"Forbidden"},403);
 const cors=origin===SITE&&url.pathname.startsWith("/pilot/")?{"Access-Control-Allow-Origin":SITE,"Vary":"Origin","Access-Control-Allow-Methods":"GET,POST,DELETE,OPTIONS","Access-Control-Allow-Headers":"Authorization,Content-Type"}:{};
 let response;try{response=req.method==="OPTIONS"&&origin===SITE&&url.pathname.startsWith("/pilot/")?new Response(null,{status:204}):await route(req,env,url);}catch{return new Response(JSON.stringify({error:"処理できませんでした。接続または入力を確認して再試行してください"}),{status:503,headers:{...hdr,...cors,"Content-Type":"application/json"}});}
 const out=new Headers(response.headers);for(const [k,v] of Object.entries(cors))out.set(k,v);return new Response(response.body,{status:response.status,headers:out});
}