// Loaded after chronicle-core.js. Keep the existing JPEG format and card metadata.
const CUSTOM_CARD_FRAME='./creator-frame-v375.png';
function renderCustomCard(art,title,meta){return new Promise(resolve=>{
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
   x.drawImage(img,left+(w-dw)/2,top+(h-dh)/2,dw,dh);
   finish();
  };
  img.onerror=finish;img.src=art;
  function finish(){
   x.drawImage(frame,0,0,800,1096);
   const gold='#f4ce7c',cream='#fff3d9';
   function font(size,bold=true){x.font=(bold?'bold ':'')+size+'px "Noto Sans JP", sans-serif'}
   function label(value,px,py,size,width,color=cream,align='left',bold=true){
    const s=String(value??'');
    font(size,bold);
    while(size>14&&x.measureText(s).width>width)font(--size,bold);
    x.textBaseline='alphabetic';x.textAlign=align;x.fillStyle=color;x.fillText(s,px,py,width);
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
   label(title||'無題のトレカ',388,164,61,425,gold,'center');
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
   x.fillStyle='#59201b';x.fillRect(104,651,594,48);x.lineWidth=2;x.strokeStyle='#d9a452';x.strokeRect(104,651,594,48);
   label('◆ '+meta.attribute+'属性',120,685,27,204,gold);
   label('ATK',337,684,22,50,gold);label(meta.attack,391,686,32,122);
   label('DEF',526,684,22,51,gold);label(meta.defense,584,686,32,104);
   if(meta.skillEffect){
    label('必殺技',118,732,23,90,gold);label(meta.skill,218,733,31,465);
    label(meta.skillEffect,118,760,21,565,cream,'left',false);
   }else{
   label('必殺技',118,742,24,90,gold);label(meta.skill,218,744,36,465);
   }
   label('副作用',118,783,24,90,'#ff9980');
   label(meta.sideEffect||'たまに自分がびっくりする。',217,783,23,465,cream,'left',false);
   x.fillStyle='#b38846';for(const y of [800,940])x.fillRect(110,y,582,2);
   label('◆ カードストーリー',118,830,22,563,gold);
   const story=String(meta.flavor||'').replace(/\s+/g,' ');
   const chars=typeof Intl.Segmenter==='function'?
    Array.from(new Intl.Segmenter('ja',{granularity:'grapheme'}).segment(story),s=>s.segment):Array.from(story);
   let rows=[],size=24;
   for(;size>=14;size--){
    font(size,false);rows=[''];
    for(const ch of chars){
     const i=rows.length-1;
     if(rows[i]&&x.measureText(rows[i]+ch).width>558&&!/^[、。！？）」]/.test(ch))rows.push(ch);
     else rows[i]+=ch;
    }
    if(rows.length*(size+6)<=103)break;
   }
   const step=100/rows.length;
   rows.forEach((s,i)=>label(s,115,835+step*(i+.5)+size*.36,Math.min(size,step-1),570,cream,'left',false));
   label('店主の一言',116,971,22,115,gold);
   label(meta.ownerQuote||'店主「ほどほどにしてください。」',239,971,21,447);
   label(meta.number||'OC-00000',165,1000,18,219,gold);
   const author=meta.creator_name||meta.creatorName||window.TakominCollection?.profileName?.()||'タコ民';
   label('Illust. '+author,632,1000,19,238,gold,'right');
   resolve(c.toDataURL('image/jpeg',.94));
  }
 };frame.onerror=()=>resolve(art);frame.src=CUSTOM_CARD_FRAME;
})}