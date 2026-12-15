// Admin-only pilot. Never expose ADMIN_KEY to game clients.
// All records belong to the isolated pilot account, never a real player.
const OWNER = "vault-pilot-v1";
const PREFIX = "vault-pilot/";
const MAX_IMAGE = 1024 * 1024;
const MAX_BODY = 1450000;
const MAX_CARDS = 20;
const ID = /^vault-pilot-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const HEADERS = {"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const json=(data,status=200)=>Response.json(data,{status,headers:HEADERS});
async function authorized(req,env) {
  const value=req.headers.get("Authorization")||"";
  if(!env.ADMIN_KEY || !value.startsWith("Bearer ") || value.length>263) return false;
  const e=new TextEncoder();
  const a=await crypto.subtle.digest("SHA-256",e.encode(value.slice(7)));
  const b=await crypto.subtle.digest("SHA-256",e.encode(env.ADMIN_KEY));
  return crypto.subtle.timingSafeEqual(a,b);
}
async function readJSON(req) {
  if(!req.headers.get("Content-Type")?.toLowerCase().startsWith("application/json")) throw new Error("media");
  if(Number(req.headers.get("Content-Length")||0)>MAX_BODY) throw new Error("size");
  const reader=req.body?.getReader(); if(!reader) throw new Error("body");
  const d=new TextDecoder("utf-8",{fatal:true});let body="",size=0;
  try {
    for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>MAX_BODY){await reader.cancel();throw new Error("size");}body+=d.decode(value,{stream:true});}
    return JSON.parse(body+d.decode());
  } finally {reader.releaseLock();}
}
// Validate the JPEG container's declared dimensions. Images remain private.
function jpegDimensions(b) {
  if(b.length<12 || b[0]!==255 || b[1]!==216 || b[b.length-2]!==255 || b[b.length-1]!==217) return null;
  let p=2;
  while(p+4<=b.length){
    if(b[p++]!==255)return null;
    while(b[p]===255)p++;
    const m=b[p++];if(m===218||m===217)return null;
    if(p+2>b.length)return null;
    const n=b[p]*256+b[p+1];if(n<2||p+n>b.length)return null;
    if([192,193,194].includes(m)){if(n<8)return null;return [b[p+5]*256+b[p+6],b[p+3]*256+b[p+4]];}
    p+=n;
  }
  return null;
}
export function validate(d) {
  if(!d||typeof d!=="object"||typeof d.title!=="string"||typeof d.image!=="string")return null;
  const title=d.title.trim();
  if(!title||Array.from(title).length>80||/[\u0000-\u001f\u007f]/.test(title))return null;
  if(!["N","R","SR","UR","LR"].includes(d.rarity)||!Number.isInteger(d.score)||d.score<0||d.score>100)return null;
  const prefix="data:image/jpeg;base64,";
  if(!d.image.startsWith(prefix)||d.image.length>prefix.length+Math.ceil(MAX_IMAGE/3)*4)return null;
  let bytes;try{bytes=Uint8Array.from(atob(d.image.slice(prefix.length)),c=>c.charCodeAt(0));}catch{return null;}
  if(bytes.length>MAX_IMAGE)return null;
  const dim=jpegDimensions(bytes);if(!dim||dim[0]!==800||dim[1]!==1096)return null;
  const meta=d.cardMeta??{};
  if(typeof meta!=="object"||meta===null||Array.isArray(meta))return null;
  const data=JSON.stringify({cardMeta:meta,source:"admin-pilot"});
  if(data.length>12000)return null;
  return {title,rarity:d.rarity,score:d.score,bytes,data};
}
export async function handleVault(req,env,url) {
  if(!url.pathname.startsWith("/admin/vault/"))return null;
  if(!await authorized(req,env))return json({error:"Unauthorized"},401);
  try {
    if(url.pathname==="/admin/vault/cards" && req.method==="GET"){
      const rows=await env.DB.prepare("SELECT card_id,title,rarity,score,creator_name,created_at FROM custom_cards WHERE owner_id=? AND creator_id=? ORDER BY created_at DESC,card_id DESC LIMIT 20").bind(OWNER,OWNER).all();
      return json({pilot:true,cards:rows.results,limit:MAX_CARDS});
    }
    if(url.pathname==="/admin/vault/cards" && req.method==="POST"){
      let d;try{d=validate(await readJSON(req));}catch{return json({error:"Invalid request"},400);}
      if(!d)return json({error:"Invalid card: JPEG 800x1096, <=1 MiB, title, rarity, score 0-100 required"},400);
      const id="vault-pilot-"+crypto.randomUUID(),key=PREFIX+id+".jpg";
      await env.DB.prepare("INSERT OR IGNORE INTO players(player_id,username,octo) VALUES (?,?,0)").bind(OWNER,"Vault Pilot").run();
      // Reserve a bounded slot atomically before object upload. A failed upload
      // removes only this pilot record. Incomplete records are never public.
      const row=await env.DB.prepare("INSERT INTO custom_cards(card_id,creator_id,owner_id,creator_name,title,rarity,score,image_key,card_data) SELECT ?,?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM custom_cards WHERE creator_id=?) < ?").bind(id,OWNER,OWNER,"Vault Pilot",d.title,d.rarity,d.score,key,d.data,OWNER,MAX_CARDS).run();
      if(row.meta.changes!==1)return json({error:"Pilot limit reached"},409);
      try {await env.CARD_IMAGES.put(key,d.bytes,{httpMetadata:{contentType:"image/jpeg"}});}
      catch {
        try{await env.CARD_IMAGES.delete(key);}catch{}
        try{await env.DB.prepare("DELETE FROM custom_cards WHERE card_id=? AND creator_id=? AND owner_id=?").bind(id,OWNER,OWNER).run();}catch{}
        return json({error:"Storage failed"},503);
      }
      return json({pilot:true,card_id:id,title:d.title,rarity:d.rarity,score:d.score},201);
    }
    const match=url.pathname.match(/^\/admin\/vault\/cards\/([^/]+)\/image$/);
    if(match && req.method==="GET" && ID.test(match[1])){
      const row=await env.DB.prepare("SELECT image_key FROM custom_cards WHERE card_id=? AND creator_id=? AND owner_id=?").bind(match[1],OWNER,OWNER).first();
      if(!row||row.image_key!==PREFIX+match[1]+".jpg")return json({error:"Not Found"},404);
      const obj=await env.CARD_IMAGES.get(row.image_key);if(!obj)return json({error:"Not Found"},404);
      return new Response(obj.body,{headers:{...HEADERS,"Content-Type":"image/jpeg","Content-Disposition":"attachment","Content-Security-Policy":"default-src 'none'"}});
    }
    const del=url.pathname.match(/^\/admin\/vault\/cards\/([^/]+)$/);
    if(del&&req.method==="DELETE"&&ID.test(del[1])){
      const row=await env.DB.prepare("SELECT image_key FROM custom_cards WHERE card_id=? AND creator_id=? AND owner_id=?").bind(del[1],OWNER,OWNER).first();
      if(!row||row.image_key!==PREFIX+del[1]+".jpg")return json({error:"Not Found"},404);
      await env.CARD_IMAGES.delete(row.image_key);
      await env.DB.prepare("DELETE FROM custom_cards WHERE card_id=? AND creator_id=? AND owner_id=?").bind(del[1],OWNER,OWNER).run();
      return json({deleted:true});
    }
    return json({error:"Not Found"},404);
  } catch {return json({error:"Vault unavailable"},503);}
}
