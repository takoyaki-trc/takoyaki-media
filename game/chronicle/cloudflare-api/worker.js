import { handleVault } from "./vault.js";
import { handlePilot } from "./pilot.js";
import { jackpotGrantStatus } from "./tower-live.js";
import { runLegacyBatch } from "./farm-trophy-batch.js";
const VERSION = "0.3.45";
const headers = {"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const json = (data,status=200) => Response.json(data,{status,headers});
export default {
  async fetch(request,env) {
    const url = new URL(request.url);
    if(url.pathname==="/creator-ai"||url.pathname==="/creator-ai-admin")return Response.json({ok:false,reason:"disabled"},{status:410,headers:{"Cache-Control":"no-store"}});
    const pilotResponse = await handlePilot(request,env,url);
    if(pilotResponse) return pilotResponse;
    const vaultResponse = await handleVault(request,env,url);
    if(vaultResponse) return vaultResponse;
    if(request.method==="GET" && url.pathname==="/version") {
      let farmTrophyBatch;try{farmTrophyBatch=await runLegacyBatch(env);}catch(e){console.error("farm legacy batch failed",e.message);farmTrophyBatch={status:"pending"};}
      return json({service:"Takomin Chronicle",version:VERSION,stage:"online-pilot",farmTrophyBatch});
    }
    if(request.method==="GET" && url.pathname==="/tower-jackpot-grant") return json(await jackpotGrantStatus(env));
    if(request.method==="GET" && url.pathname==="/") return new Response('<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Takomin Chronicle</title><h2>タコ民クロニクル 保存テスト</h2><p>API v0.3.12</p><form method="POST" action="/test" autocomplete="off"><label>ADMIN_KEY <input type="password" name="key" maxlength="256" required></label><button type="submit">テスト開始</button></form></html>',{headers:{...headers,"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":"default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"}});
    if(request.method!=="POST" || url.pathname!=="/test") return json({error:"Not Found"},404);
    if(request.headers.get("Origin")!==url.origin) return json({error:"Forbidden"},403);
    if(!env.ADMIN_KEY) return json({error:"Unavailable"},503);
    if(!request.headers.get("Content-Type")?.startsWith("application/x-www-form-urlencoded")) return json({error:"Unsupported media type"},415);
    const reader=request.body?.getReader();
    if(!reader) return json({error:"Bad request"},400);
    let size=0;const decoder=new TextDecoder();let body="";
    try {
      for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>4096){await reader.cancel();return json({error:"Too large"},413);}body+=decoder.decode(value,{stream:true});}
      body+=decoder.decode();
    } catch {return json({error:"Bad request"},400);}
    const key=new URLSearchParams(body).get("key");
    if(!key||key.length>256) return json({error:"Unauthorized"},401);
    const encoder=new TextEncoder();
    const a=await crypto.subtle.digest("SHA-256",encoder.encode(key));
    const b=await crypto.subtle.digest("SHA-256",encoder.encode(env.ADMIN_KEY));
    if(!crypto.subtle.timingSafeEqual(a,b)) return json({error:"Unauthorized"},401);
    const id="test-"+crypto.randomUUID();
    const result={service:"Takomin Chronicle",version:VERSION,D1:"ERROR",R2:"ERROR",cleanup:"OK"};
    try {
      const rows=await env.DB.batch([
        env.DB.prepare("INSERT INTO players(player_id,username) VALUES (?,?)").bind(id,"Connection Test"),
        env.DB.prepare("SELECT player_id FROM players WHERE player_id=?").bind(id),
        env.DB.prepare("DELETE FROM players WHERE player_id=?").bind(id)
      ]);
      if(rows[1].results[0]?.player_id===id && rows[2].meta.changes===1) result.D1="OK";
    } catch {}
    const objectKey="_connection_test/"+id+".txt";
    try {
      await env.CARD_IMAGES.put(objectKey,id);
      const object=await env.CARD_IMAGES.get(objectKey);
      if(object && await object.text()===id) result.R2="OK";
    } catch {} finally {
      try {await env.CARD_IMAGES.delete(objectKey);} catch {result.cleanup="ERROR";}
    }
    return json(result,result.D1==="OK"&&result.R2==="OK"&&result.cleanup==="OK"?200:503);
  }
};