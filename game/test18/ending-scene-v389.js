function playCareerEnding389(model,eviction,onReturn){
 const layer=document.createElement('div');
  layer.id='jetEndingOverlay';
  layer.setAttribute('role','dialog');
  layer.setAttribute('aria-modal','true');
  layer.style.cssText='position:fixed;inset:0;z-index:2147483646;background:#100e1a;overflow:auto';
  layer.innerHTML=jetEndingSceneHTML(model);
  const set=(q,s)=>layer.querySelector(q).textContent=s;
  if(eviction){
   set('.jeIntro small','タコ民クロニクル ／ ENDING');
   set('.jeIntro h1','最後の引っ越し');
   set('.jeIntro span','家賃を払えず、部屋を出る日が来た。');
   set('.jeDialogue p','鍵は返したよ。……もう一回だけ、部屋を見てもいい？');
   set('.jeNarration','荷物は段ボールひとつ。思い出だけは、入りきらなかった。');
  }
  const btn=layer.querySelector('#jeShowRecord');
  document.body.appendChild(layer);
  const app=document.querySelector('.app');
  app.inert=true;
  let left=12;
  const label=()=>btn.textContent='トップへ戻る（あと'+left+'秒）';
  function finish(){
   if(!layer.isConnected)return;
   clearInterval(timer);
   layer.remove();
   onReturn();
  }
  label();btn.onclick=finish;
  const timer=setInterval(()=>{if(--left<=0)finish();else label()},1000);
  return true;
 }
