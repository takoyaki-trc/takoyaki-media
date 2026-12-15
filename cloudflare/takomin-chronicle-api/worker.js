// API bootstrap v0.1.0. No public storage-write API.
const VERSION="0.1.0";
const headers={"Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"};
const json=(data,status=200)=>Response.json(data,{status,headers});
async function equalSecret(a,b){
 if(typeof a!=="string"||typeof b!=="string"||!a||!b||a.length>256)return false;
 const enc=new TextEncoder(),x=new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(a))),y=new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(b)));
 let diff=0;for(let i=0;i<x.length;i++)diff|=x[i]^y[i];return diff===0;
}
export default {
 async fetch(request,env){
 const url=new URL(request.url);
 if(request.method==="GET"&&url.pathname==="/health")return json({service:"Takomin Chronicle",version:VERSION,mode:"bootstrap",D1:!!env.DB,R2:!!env.CARD_IMAGES,adminConfigured:!!env.ADMIN_KEY});
 if(request.method==="GET"&&url.pathname==="/")return new Response('<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Takomin Chronicle API</title><body><h2>タコ民クロニクル API '+VERSION+'</h2><p>GitHub連携・管理者限定保存テスト</p><form method="POST" action="/test" autocomplete="off"><label>ADMIN_KEY <input type="password" name="key" required maxlength="256"></label><button type="submit">テスト開始</button></form><p>テスト用データは削除します。</p></body></html>',{headers:{...headers,"Content-Type":"text/html;charset=utf-8","Content-Security-Policy":"default-src 'none'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"}});
 if(request.method!=="POST"||url.pathname!=="/test")return json({error:"Not Found"},404);
 if(request.headers.get("Origin")!==url.origin)return json({error:"Forbidden"},403);
 if(!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/x-www-form-urlencoded"))return json({error:"Unsupported media type"},415);
 if(Number(request.headers.get("Content-Length")||0)>4096||!request.body)return json({error:"Invalid body"},413);
 let body="";
 try{const reader=request.body.getReader(),decoder=new TextDecoder();let size=0;while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>4096){await reader.cancel();return json({error:"Too large"},413)}body+=decoder.decode(value,{stream:true})}body+=decoder.decode()}catch{return json({error:"Bad request"},400)}
 if(!await equalSecret(new URLSearchParams(body).get("key"),env.ADMIN_KEY))return json({error:"Unauthorized"},401);
 const id="test-"+crypto.randomUUID(),objectKey="_connection_test/"+id+".txt";
 const result={service:"Takomin Chronicle",version:VERSION,D1:"ERROR",R2:"ERROR",cleanup:"OK"};
 try{const rows=await env.DB.batch([env.DB.prepare("INSERT INTO players(player_id,username) VALUES (?,?)").bind(id,"Connection Test"),env.DB.prepare("SELECT player_id FROM players WHERE player_id=?").bind(id),env.DB.prepare("DELETE FROM players WHERE player_id=?").bind(id)]);if(rows[1].results[0]?.player_id===id&&rows[2].meta.changes===1)result.D1="OK"}catch{result.D1="ERROR"}
 try{await env.CARD_IMAGES.put(objectKey,id);const obj=await env.CARD_IMAGES.get(objectKey);if(obj&&await obj.text()===id)result.R2="OK"}catch{result.R2="ERROR"}finally{try{await env.CARD_IMAGES.delete(objectKey)}catch{result.cleanup="ERROR"}}
 return json(result);
 }
};
