(()=>{
let last=0,previous="";
function ping(key=window.CreatorCardSession?.get()){
 if(document.hidden||!key||(key===previous&&Date.now()-last<60000))return;
 previous=key;last=Date.now();
 fetch("https://takomin-chronicle-api.japan47pixel.workers.dev/pilot/presence",{method:"POST",headers:{Authorization:"Bearer "+key}}).then(r=>{if(!r.ok)last=0}).catch(()=>{last=0});
}
window.pingPlaza=ping;
document.addEventListener("visibilitychange",()=>ping());
window.addEventListener("pageshow",()=>ping());
setInterval(()=>ping(),120000);
ping();
})();
