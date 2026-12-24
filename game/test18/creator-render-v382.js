// Loaded after chronicle-core.js. Keep the existing JPEG format and card metadata.
const CUSTOM_CARD_FRAME='./creator-frame-v375.png';
const CREATOR_NOTO_FONT='"Noto Sans JP", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif';
const CREATOR_FALLBACK_FONT='"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif';
// Explicitly request every used Japanese glyph at both weights; CSS display=swap alone
// does not wait for font subsets before canvas permanently rasterizes the card.
async function prepareCreatorFont(title,meta){
 const author=meta.creator_name||meta.creatorName||window.TakominCollection?.profileName?.()||'タコ民';
 const sample=[title,meta.rarity,meta.attribute,meta.skill,meta.skillEffect,meta.sideEffect,meta.flavor,meta.ownerQuote,meta.number,author,'無題のトレカ 炎水自然無属性 ATK DEF 0123456789 必殺技 副作用 カードストーリー 店主の一言 Illust. ほどほどにしてください。たまに自分がびっくりする。'].join(' ');
 if(!document.fonts?.load)return CREATOR_FALLBACK_FONT;
 let timer;
 try{
  const ready=Promise.all([700].map(weight=>document.fonts.load(weight+' 32px "Noto Sans JP"',sample))).then(faces=>faces.every(f=>f.length>0));
  const ok=await Promise.race([ready,new Promise(resolve=>{timer=setTimeout(()=>resolve(false),4200)})]);
  return ok?CREATOR_NOTO_FONT:CREATOR_FALLBACK_FONT;
 }catch{return CREATOR_FALLBACK_FONT}finally{clearTimeout(timer)}
}
async function renderCustomCard(art,title,meta){
 const fontFamily=await prepareCreatorFont(title,meta);
 return new Promise(resolve=>{
 const frame=new Image();frame.onload=()=>{
  const c=document.createElement('canvas');c.width=800;c.height=1096;const x=c.getContext('2d');
  x.fillStyle='#150e07';x.fillRect(0,0,800,1096);
  const sx=800/1391,sy=1096/1906;
  const rect=(a,b,w,h)=>[a*sx,b*sy,w*sx,h*sy];
  // The supplied PNG masks the drawing at the ornamental corners.
  const slot=rect(194,382,1010,735);
  x.fillStyle='#fff';x.fillRect(...slot);
  const img=new Image();
  img.onload=()=>{
   const [left,top,w,h]=slot;
   const scale=Math.min(w/img.naturalWidth,h/img.naturalHeight);
   const dw=img.naturalWidth*scale,dh=img.naturalHeight*scale;
   const dx=left+(w-dw)/2,dy=top+(h-dh)/2;
   if(meta.extendEdges){
    // Extend the outermost pixels underneath the ornate border without cropping the drawing.
    const iw=img.naturalWidth,ih=img.naturalHeight;
    x.drawImage(img,0,0,1,ih,left-2,dy,dx-left+3,dh);
    x.drawImage(img,iw-1,0,1,ih,dx+dw-1,dy,dx-left+3,dh);
    x.drawImage(img,0,0,iw,1,left-2,top-2,w+4,dy-top+3);
    x.drawImage(img,0,ih-1,iw,1,left-2,dy+dh-1,w+4,dy-top+3);
   }
   x.drawImage(img,dx,dy,dw,dh);
   finish();
  };
  img.onerror=finish;img.src=art;
  function finish(){
   x.drawImage(frame,0,0,800,1096);
   const gold='#f4ce7c',cream='#fff3d9';
   function font(size,bold=true){x.font='700 '+size+'px '+fontFamily}
   function label(value,px,py,size,width,color=cream,align='left',bold=true){
    const s=String(value??'');
    font(size,bold);
    while(size>14&&x.measureText(s).width>width)font(--size,bold);
    x.textBaseline='alphabetic';x.textAlign=align;x.fillStyle=color;
    // Safari may rasterize the regular face despite a 700 request. Give every glyph a visible same-color outline.
    x.strokeStyle=color;x.lineJoin='round';x.lineWidth=Math.max(.8,size*(bold ? .065 : .052));
    if(typeof x.strokeText==='function')x.strokeText(s,px,py,width);
    x.fillText(s,px,py,width);
   }
   function gradient(y,h,colors){
    const g=x.createLinearGradient(0,y,0,y+h);
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g;
   }
   const rarity=meta.rarity||'N';
   const colors={
    N:['#ff5333','#bf150c','#590500'],R:['#57baff','#185ec7','#09244d'],
    SR:['#ffffff','#d2dbe5','#8692a5'],UR:['#fff8ae','#ffcc36','#ba6904'],
    LR:['#ff7d92','#ffb357','#fff691','#64f2c3','#69caff','#b495ff']
   };
   label(title||'無題のトレカ',383,164,61,410,gold,'center');
   x.save();x.translate(660,138);
   const edge=gradient(-65,130,['#fff7ad','#eda526','#fff6a2','#b3660d']);
   x.beginPath();
   for(let i=0;i<16;i++){
    const r=i%2?53:66,a=i*Math.PI/8;
    x.lineTo(Math.cos(a)*r,Math.sin(a)*r);
   }
   x.closePath();x.fillStyle=edge;x.fill();x.lineWidth=3;x.strokeStyle='#371604';x.stroke();
   function ring(r,fill,stroke,w){
    x.beginPath();x.arc(0,0,r,0,Math.PI*2);x.fillStyle=fill;x.fill();x.lineWidth=w;x.strokeStyle=stroke;x.stroke();
   }
   ring(53,'#471803',edge,5);
   ring(46,gradient(-46,92,colors[rarity]||colors.N),'#ffdf80',3);
   label(rarity,0,rarity.length>1?19:26,rarity.length>1?51:73,78,['N','R'].includes(rarity)?'#fffde5':'#28170e','center');
   x.restore();
   x.fillStyle='#190e08';x.fillRect(104,651,594,352);
   drawCreatorAttributeStrip(x,meta,fontFamily);
   // Fit complete phrases to the measured width, preserving the final line.
   function block(value,left,top,width,height,maxSize,rowsMax,bold=false){
    const str=String(value||'').replace(/\s+/g,' ').trim();
    const glyphs=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter('ja',{granularity:'grapheme'}).segment(str),a=>a.segment):Array.from(str);
    let size=maxSize,lines;
    for(;size>=13;size--){
     font(size,bold);lines=[''];
     for(let i=0;i<glyphs.length;i++){
      const ch=glyphs[i],last=lines.length-1;
      const pair=/^[、。！？）」』]/.test(glyphs[i+1]||'')||/^[「『（]/.test(ch)?glyphs[i+1]||'':'';
      if(lines[last]&&x.measureText(lines[last]+ch+pair).width>width&&!/^[、。！？）」』]/.test(ch))lines.push(ch);
      else lines[last]+=ch;
     }
     if(lines.length<=rowsMax&&lines.length*(size+3)<=height)break;
    }
    const step=Math.min(size+6,height/lines.length);
    lines.forEach((s,i)=>label(s,left,top+height/2+(i-(lines.length-1)/2)*step+Math.min(size,step-2)*.36,Math.min(size,step-2),width,cream,'left',bold));
   }
   const hasEffect=!!meta.skillEffect;
   label('必殺技',117,hasEffect?730:742,22,88,gold);
   label(meta.skill,216,hasEffect?731:744,hasEffect?29:36,467);
   if(hasEffect)label(meta.skillEffect,117,757,21,566,cream,'left',false);
   label('副作用',117,784,22,88,'#ff9980');
   label(meta.sideEffect||'たまに自分がびっくりする。',216,784,22,467,cream,'left',false);
   x.fillStyle='#b38846';for(const y of [797,927])x.fillRect(110,y,582,2);
   label('◆ カードストーリー',118,824,21,563,gold);
   block(meta.flavor,115,829,570,94,24,4);
   label('店主の一言',116,962,21,115,gold);
   block(String(meta.ownerQuote||'ほどほどにしてください。').replace(/^店主(?=「)/,''),239,931,445,48,21,2,true);
   label(meta.number||'OC-00000',165,1000,18,219,gold);
   const author=meta.creator_name||meta.creatorName||window.TakominCollection?.profileName?.()||'タコ民';
   label('Illust. '+author,632,1000,19,238,gold,'right');
   resolve(c.toDataURL('image/jpeg',.94));
  }
 };frame.onerror=()=>resolve(art);frame.src=CUSTOM_CARD_FRAME;
})}
function formatTakopi382(el){
 if(!el)return;
 el.textContent=el.textContent.replace(/([！!][！!？?]*[」』）]*)\s*/gu,'$1\n').trim();
 el.style.whiteSpace='pre-line';el.style.lineHeight='1.75';el.style.overflowWrap='anywhere';
}

// Alternate local stories for the shoe sample and shoe drawings.
function shoeStory382(meta,title){
 if(!/靴|くつ|スニーカー|ブーツ/.test(title))return;
 const options=[
 ['片道ダッシュ','行きだけ世界最速になる。','帰りは靴が抱っこをせがむ。','運動会で一着を取った。二着も取った。左右の靴が別々に表彰され、僕はまだスタート地点にいる。','本人も連れてけ。'],
 ['玄関ワープ','一歩で自宅に帰れる。','玄関も一緒についてくる。','迷子の靴を交番に届けた。翌朝、うちの玄関に青い制服の靴が二足。親まで迎えに来た。','靴にも保護者いるのか。'],
 ['靴ひも縁結び','気の合う二人を結びつける。','解散にはハサミが必要。','朝、隣の席の子と靴ひもが結ばれた。卒業式まで誰もほどかなかった。二人三脚だけは全国に行った。','体育の先生、知ってたな。']
 ];
 [meta.skill,meta.skillEffect,meta.sideEffect,meta.flavor,meta.ownerQuote]=options[Math.floor(Math.random()*options.length)];
}
