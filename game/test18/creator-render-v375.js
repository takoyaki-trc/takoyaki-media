// Loaded after chronicle-core.js. Keep the existing JPEG format and card metadata.
const CUSTOM_CARD_FRAME='./creator-frame-v375.png';
function renderCustomCard(art,title,meta){return new Promise(resolve=>{
 const frame=new Image();frame.onload=()=>{
  const c=document.createElement('canvas');c.width=800;c.height=1096;const x=c.getContext('2d');
  x.fillStyle='#150e07';x.fillRect(0,0,800,1096);
  const sx=800/1391,sy=1096/1906;
  const rect=(a,b,w,h)=>[a*sx,b*sy,w*sx,h*sy];
  const box=(px,py,w,h,fill,stroke='#a77b30',lw=2)=>{x.fillStyle=fill;x.fillRect(px,py,w,h);if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.strokeRect(px+1,py+1,w-2,h-2)}};
  const font=(size,bold=false)=>{x.font=(bold?'bold ':'')+size+'px "Noto Sans JP",sans-serif'};
  const fit=(str,max,base=26,min=13)=>{let z=base;font(z,true);while(z>min&&x.measureText(str).width>max){z--;font(z,true)}return z};
  const wrap=(str,max,size,lines)=>{font(size);let result=[],line='';for(const ch of str){if(line&&x.measureText(line+ch).width>max){result.push(line);line=''}line+=ch}if(line)result.push(line);if(result.length>lines){result=result.slice(0,lines);let last=result[lines-1];while(last&&x.measureText(last+'…').width>max)last=last.slice(0,-1);result[lines-1]=last+'…'}return result};
  const textLines=(str,px,py,max,size,lines,lineHeight,color)=>{x.fillStyle=color;font(size);wrap(str,max,size,lines).forEach((t,i)=>x.fillText(t,px,py+i*lineHeight))};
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
   x.textAlign='center';x.textBaseline='middle';x.fillStyle='#e6b65b';
   const name=title||'無題のトレカ';fit(name,430,59,13);x.fillText(name,392,143,430);
   x.textAlign='center';x.textBaseline='middle';x.lineWidth=4;x.strokeStyle='#f8f2d8';x.fillStyle=meta.rarity==='N'?'#c63831':meta.rarity==='R'?'#3186c8':meta.rarity==='SR'?'#a85fd4':meta.rarity==='UR'?'#d59d25':'#df3c76';
   font(meta.rarity.length>1?30:38,true);x.strokeText(meta.rarity,665,210,90);x.fillText(meta.rarity,665,210,90);
   // Information starts directly beneath the artwork and follows the supplied real-card design.
   box(105,651,590,45,'#761e23','#e7bd64',3);
   x.textAlign='left';x.textBaseline='middle';x.fillStyle='#fff2d6';font(19,true);x.fillText('◆ '+meta.attribute+'属性',123,674);
   x.textAlign='right';font(16,true);x.fillText('ATK '+meta.attack+'   DEF '+meta.defense,680,674);
   // Card story (left), signature move and side effect (right).
   box(105,704,342,248,'#f9f2df','#aa6e43',3);
   box(455,704,240,120,'#fff7e8','#ae673e',3);
   box(455,831,240,121,'#f7eef7','#89579d',3);
   x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle='#7b3b21';font(16,true);x.fillText('◆ カードストーリー',120,729);
   textLines(meta.flavor,121,761,311,20,7,27,'#3b2c27');
   x.fillStyle='#a83b25';font(17,true);x.fillText('✦ 必殺技',468,729);
   x.fillStyle='#912d23';fit(meta.skill,212,20,13);x.fillText(meta.skill,469,757,211);
   x.fillStyle='#a07442';font(13);x.fillText('SPECIAL MOVE',469,801);
   x.fillStyle='#7440a0';font(17,true);x.fillText('☠ 副作用',468,855);
   textLines(meta.sideEffect||'たまに自分がびっくりする。',468,879,212,16,3,20,'#3e3043');
   // Owner quote: distinct footer ribbon.
   box(105,959,590,58,'#24180f','#d7ae60',2);
   x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle='#e9c77d';font(13,true);x.fillText('店主の一言',120,978);
   textLines(meta.ownerQuote||'店主「ほどほどにしてください。」',120,1000,555,18,1,19,'#fff3db');
   x.textAlign='left';x.fillStyle='#e6bb76';fit(meta.number||'OC-00000',212,14,9);x.fillText(meta.number||'OC-00000',108,1038,212);
   x.textAlign='center';font(14,true);x.fillText('◆ TAKOYAKI ORIGINAL CARD ◆',402,1038);
   resolve(c.toDataURL('image/jpeg',.94));
  }
 };frame.onerror=()=>resolve(art);frame.src=CUSTOM_CARD_FRAME;
})}