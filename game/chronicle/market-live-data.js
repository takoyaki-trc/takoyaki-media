/* Production-facing read adapter. Never creates or changes OCTO or card counts. */
(function(){
 "use strict";
 function wallet(){const raw=localStorage.getItem("roten_v1_octo");if(raw===null)return 0;const n=Number(raw);if(!Number.isSafeInteger(n)||n<0)throw Error("共通OCTOの保存形式を確認できません");return n;}
 function profile(){try{return String(JSON.parse(localStorage.getItem("test18_jet_profile_v1")||"null")?.name||localStorage.getItem("ttc_user_name_v1")||"あなた");}catch{return "あなた";}}
 function stock(catalog){
  const raw=localStorage.getItem("tf_v1_book");if(raw===null)return {};
  const b=JSON.parse(raw);if(!b||!b.got||typeof b.got!=="object")throw Error("共通図鑑の保存形式を確認できません");
  const ids=new Set(catalog.map(c=>c.id)),out=Object.create(null);
  const entries=Array.isArray(b.got)?b.got.map(c=>[c?.id,c]):Object.entries(b.got);
  for(const [k,c] of entries){const id=String(c&&typeof c==="object"&&c.id?c.id:k);if(!ids.has(id))continue;const n=Number(c&&typeof c==="object"?(c.count??c.owned??c.qty??1):c);if(Number.isSafeInteger(n)&&n>0)out[id]=(out[id]||0)+n;}
  return out;
 }
 window.createMarketLiveData=function(catalog,skins){
  const owned=["wood"];let equipped="wood";
  return {catalog,account(id){if(id!=="me")throw Error("未登録の店舗");let balance=null,cards={},error="";try{balance=wallet();}catch(e){error=e.message;}try{cards=stock(catalog);}catch(e){error+=(error?" ／ ":"")+e.message;}return {name:profile(),wallet:balance,stock:cards,error};},
   list:()=>[],history:()=>[],skinState:()=>({owned:owned.slice(),equipped}),equipSkin(id){if(!owned.includes(id))throw Error("外観購入は準備中です");equipped=id;},buySkin(){throw Error("外観購入は準備中です");}};
 };
})();
