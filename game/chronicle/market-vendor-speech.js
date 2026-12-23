/* Market vendor message: local preference only, never touches trade or training data. */
(()=>{'use strict';
const KEY='test18_market_vendor_message_v1',LIMIT=16,DEFAULT='いらっしゃいませ！';
const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ja',{granularity:'grapheme'}):null;
const parts=s=>segmenter?Array.from(segmenter.segment(s),x=>x.segment):Array.from(s);
const clean=s=>String(s??'').replace(/[\u0000-\u001f\u007f]/g,' ').trim();
function read(){try{const value=localStorage.getItem(KEY);return value===null?DEFAULT:parts(clean(value)).slice(0,LIMIT).join('')}catch(_){return DEFAULT}}
function save(value){const text=clean(value);if(parts(text).length>LIMIT)return false;try{localStorage.setItem(KEY,text);return true}catch(_){return false}}
function open(onSave){
 const d=document.getElementById('vendorSpeechDialog'),input=document.getElementById('vendorSpeechInput'),count=document.getElementById('vendorSpeechCount'),preview=document.getElementById('vendorSpeechPreview'),error=document.getElementById('vendorSpeechError'),submit=document.getElementById('vendorSpeechSave');
 if(d.open)return;
 input.value=read();error.textContent='';
 function update(){const text=clean(input.value),n=parts(text).length;count.textContent=n+' / '+LIMIT+'文字';preview.textContent=text||'（吹き出しなし）';submit.disabled=n>LIMIT;error.textContent=n>LIMIT?'16文字以内にしてください。':''}
 input.oninput=update;document.getElementById('vendorSpeechCancel').onclick=()=>d.close();document.getElementById('vendorSpeechClear').onclick=()=>{input.value='';update()};
 submit.onclick=()=>{if(!save(input.value)){error.textContent='保存できませんでした。文字数やブラウザの保存設定をご確認ください。';return}d.close();if(typeof onSave==='function')onSave(read())};
 update();d.showModal();
}
window.MARKET_VENDOR_SPEECH=Object.freeze({read,save,open,length:s=>parts(clean(s)).length,limit:LIMIT});
})();
