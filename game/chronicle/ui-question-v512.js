// Native dialog supplies focus containment and Android Back handling.
// Decisions are resolved by an explicit button only. Escape always cancels.
const GameDialog405=(()=>{
 const queue=[];
 let active=false;
 function next(){
  if(active||!queue.length)return;
  active=true;
  const {title,message,label,danger,mode,value,resolve}=queue.shift();
  const box=document.createElement('dialog');
  box.id='gameQuestion405';
  box.setAttribute('aria-labelledby','gqTitle405');box.setAttribute('aria-describedby','gqText405');
  box.innerHTML=`<style>
  #gameQuestion405{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(91vw,396px);height:fit-content;max-height:86vh;max-height:86dvh;overflow:auto;overscroll-behavior:contain;background:#452330;color:#492a20;border:3px solid #ffda81;border-radius:18px;padding:6px;box-shadow:0 0 0 4px #301b21,0 8px 0 #24101b,0 18px 45px #17091988;font:700 16px/1.65 system-ui,sans-serif;letter-spacing:normal;text-align:center;z-index:2147483647}
  #gameQuestion405::backdrop{background:rgba(19,11,28,.72)}
  #gameQuestion405 article{background:#fff5d9;border:2px solid #bc8b4d;border-radius:10px;padding:0 13px 16px}
  #gameQuestion405 header{background:#893937;color:#ffe8a9;border-bottom:3px solid #daa151;font-size:17px;margin:0 -13px;padding:11px 2px;border-radius:8px 8px 0 0;text-shadow:0 2px #572923;display:flex;align-items:center;justify-content:center;gap:10px}
  #gameQuestion405 header:before,#gameQuestion405 header:after{content:'◆';font-size:12px;color:#ffce6c}
  #gameQuestion405 p{margin:18px 0;color:#482b20;font:inherit;white-space:pre-line;overflow-wrap:anywhere;text-align:center}
  #gameQuestion405 strong{display:block;font-size:17px;line-height:1.55}
  #gameQuestion405 small{display:block;color:#765139;font-weight:600;font-size:14px;margin-top:9px}
  #gameQuestion405 footer{display:flex;gap:10px;flex-wrap:wrap;position:static}
  #gameQuestion405 button{box-sizing:border-box;flex:1 1 116px;width:auto;min-height:48px;margin:0;border:2px solid #ac804e;border-radius:11px;background:#fffaf0;color:#492918;box-shadow:0 3px #97734f;font:800 16px/1.35 system-ui;padding:10px 4px;cursor:pointer;touch-action:manipulation}
  #gameQuestion405 button:last-child{background:linear-gradient(#ffe695,#ffad40);border-color:#a56424;box-shadow:0 3px #8a4d24}
  #gameQuestion405 button.danger:last-child{background:linear-gradient(#c95040,#98332e);border-color:#812c25;box-shadow:0 3px #65211e;color:white}
  #gameQuestion405 button:active{transform:translateY(2px);box-shadow:none}
  #gameQuestion405 button:focus-visible{outline:3px solid #336a98;outline-offset:2px}
  #gameQuestion405 textarea{box-sizing:border-box;width:100%;font:16px/1.5 system-ui;resize:vertical;padding:8px;border:2px solid #c39153;border-radius:8px;margin:0 0 12px;background:#fff;color:#3b241a;user-select:text}
  </style><article><header id="gqTitle405"></header><p id="gqText405"><strong></strong><small></small></p><footer><button type="button">やめる</button><button type="button"></button></footer></article>`;
  const get=q=>box.querySelector(q),[no,yes]=box.querySelectorAll('button');
  get('header').textContent=title;
  const parts=message.split(/(?<=[？?])\s+/);
  get('strong').textContent=parts.shift();
  if(parts.length)get('small').textContent=parts.join(' ');else get('small').remove();
  if(mode==='notice'||mode==='copy')no.remove();
  else if(title==='スポンサー契約')no.textContent='選び直す';
  yes.textContent=label;
  if(danger)yes.className='danger';
  let field;
  if(mode==='url'||mode==='copy'){
   field=document.createElement('textarea');field.rows=mode==='copy'?5:2;
   field.readOnly=mode==='copy';field.value=value;field.setAttribute('aria-label',title);
   if(mode==='url'){field.inputMode='url';field.placeholder='https://…'}
   get('footer').before(field)
  }
  let finished=false;
  function end(ok){
   if(finished)return;finished=true;
   const answer=mode==='url'?(ok?field.value.trim():null):ok;
   if(box.open)box.close();box.remove();active=false;resolve(answer);queueMicrotask(next)
  }
  no.onclick=()=>end(false);yes.onclick=()=>end(true);
  box.oncancel=e=>{e.preventDefault();end(false)};
  box.onclose=()=>end(false);
  box.addEventListener('keydown',e=>e.stopPropagation());
  document.body.append(box);
  if(typeof box.showModal==='function')box.showModal();else box.setAttribute('open','');
  (field||(no.isConnected?no:yes)).focus({preventScroll:true});
  if(mode==='copy')field.select()
 }
 function show(title,message,label,danger=false,mode='ask',value=''){
  return new Promise(resolve=>{queue.push({title,message:String(message),label,danger,mode,value,resolve});next()})
 }
 return {ask:show,notice:m=>show('お知らせ',m,'閉じる',false,'notice'),url:m=>show('カード画像',m,'設定する',false,'url'),copy:(m,v)=>show('投稿文のコピー',m,'閉じる',false,'copy',v)}
})();
