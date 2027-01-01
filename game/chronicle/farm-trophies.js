/* Public achievement display; all award records are read from the authenticated API. */
(function(){
 "use strict";
 const API="https://takomin-chronicle-api.japan47pixel.workers.dev/pilot/farm-trophies";
 const categories=["harvest","sales","fishing","tower"],names=["収穫","売上","釣り","タワー"],units=["枚"," OCTO","点","階"];
 const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
 const valid=a=>a&&typeof a.month==="string"&&/^202[67]-(0[1-9]|1[0-2])$/.test(a.month)&&a.month>="2026-04"&&a.month<="2027-01"&&categories.includes(a.category)&&Number.isInteger(a.rank)&&a.rank>=1&&a.rank<=5&&Number.isSafeInteger(a.score)&&a.score>0;
 const date=a=>a.month.slice(0,4)+"年"+Number(a.month.slice(5))+"月";
 const prize=a=>a.rank===1?"金トロフィー":a.rank===2?"銀トロフィー":a.rank===3?"銅トロフィー":"入賞記念盾";
 function detail(a){
  document.getElementById("farmTrophyDetail")?.remove();
  const d=make("dialog","farmTrophyDetail");d.id="farmTrophyDetail";
  const title=make("h2","",names[categories.indexOf(a.category)]+" "+prize(a));title.id="farmTrophyTitle";d.setAttribute("aria-labelledby",title.id);
  const close=make("button","farmTrophyClose","閉じる");close.type="button";close.onclick=()=>d.close();
  const info=make("p","",date(a)+" ／ 第"+a.rank+"位");
  d.append(title,art(a),info,make("p","","記録："+a.score.toLocaleString("ja-JP")+units[categories.indexOf(a.category)]),make("p","","たこ焼きファーム 月間ランキング"),close);
  d.addEventListener("close",()=>d.remove(),{once:true}); document.body.append(d);d.showModal();
 }
 function art(a){
  const tier=Math.min(a.rank,4)-1,col=categories.indexOf(a.category),wrap=make("span","farmTrophyArt");
  const cup=make("span","farmTrophyCup"),base=make("span","farmTrophyBase");
  cup.style.backgroundPosition=(col*100/3)+"% "+(tier*100/3)+"%";
  base.style.backgroundPosition=(tier*100/3)+"% 0";
  base.append(make("span","farmTrophyDate",date(a)));wrap.append(cup,base);return wrap;
 }
 let generation=0;
 function clear(){generation++;document.getElementById("farmTrophyGallery")?.remove();document.getElementById("farmTrophyDetail")?.remove();}
 let collector=null;
 function months(){
  const now=new Date(Date.now()+9*3600000),limit=now.toISOString().slice(0,7),out=[];
  for(let n=0;n<10;n++){const m=new Date(Date.UTC(2026,3+n,1)).toISOString().slice(0,7);if(m<limit)out.push(m);}
  return out;
 }
 function collect(session){
  if(collector)return collector;
  collector=(async()=>{
   try{
    const legacy=localStorage.getItem("ttc_user_id_v1"),name=localStorage.getItem("ttc_user_name_v1")||"";
    const player=session.player?.player_id;if(!legacy||!player)return false;
    let changed=false;
    for(const month of months()){
     if(window.CreatorCardSession.get()!==session.token)break;
     const key="farm_trophy_checked_v1:"+player+":"+legacy+":"+month;
     if(localStorage.getItem(key)==="done")continue;
     const res=await fetch(API+"/collect",{method:"POST",cache:"no-store",headers:{Authorization:"Bearer "+session.token,"Content-Type":"application/json"},body:JSON.stringify({legacy_id:legacy,local_name:name,month})});
     if(!res.ok)break;
     const d=await res.json();if(d?.version!==1)break;
     if(d.status==="manual")break;
     if(d.status==="done"){localStorage.setItem(key,"done");changed=changed||Number(d.matches)>0;}
    }
    return changed;
   }catch{return false;}
  })().finally(()=>{collector=null;});
  return collector;
 }
 async function mount(scene,p,check=true){
  clear();const gen=generation;
  if(p.key!==0&&!p.online)return;
  try{
   const session=await window.CreatorCardSession.ensure(),{token}=session;
   if(check&&p.key===0)collect(session).then(changed=>{if(changed&&gen===generation&&scene.isConnected)mount(scene,p,false);});
   const url=new URL(API);if(p.key!==0)url.searchParams.set("player_id",p.key);
   const r=await fetch(url,{cache:"no-store",headers:{Authorization:"Bearer "+token}});
   if(!r.ok)return;const data=await r.json();
   if(gen!==generation||!scene.isConnected||data.version!==1||!Array.isArray(data.awards))return;
   const awards=data.awards.filter(valid);if(!awards.length)return;
   const shelf=make("section","farmTrophyGallery");shelf.id="farmTrophyGallery";shelf.setAttribute("aria-label","歴代トロフィー");
   const header=make("div","farmTrophyHeader");header.append(make("strong","","歴代トロフィー"),make("span","",awards.length+"個"));
   const strip=make("div","farmTrophyStrip");strip.tabIndex=0;strip.setAttribute("aria-label","横にスクロールしてトロフィーを見る");
   for(const a of awards){
    const b=make("button","farmTrophyItem");b.type="button";b.setAttribute("aria-label",date(a)+" "+names[categories.indexOf(a.category)]+" 第"+a.rank+"位");
    b.append(art(a),make("span","farmTrophyCaption",names[categories.indexOf(a.category)]+" ／ "+a.rank+"位"));b.onclick=()=>detail(a);strip.append(b);
   }
   shelf.append(header,strip);scene.after(shelf);
  }catch{/* A trophy API outage must not prevent room visits or interactions. */}
 }
 window.FarmTrophies={mount,clear};
})();
