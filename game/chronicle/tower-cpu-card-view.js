/* Render the original template and exact authoritative card fields. No raster repaint. */
function isTowerCPUCard(c){
 return !!(c&&/^TC-[0-9]{3}$/.test(String(c.towerCardId||''))&&new RegExp('^cpu-tower-[0-4]-'+c.towerCardId+'$').test(String(c.id||'')));
}
function cpuCardEl(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e}
function renderTowerCPUCard(c){
 const frame=cpuCardEl('div','tower-cpu-layout tower-rarity-'+c.rarity),picture=cpuCardEl('img','tower-cpu-template');
 picture.src='./tower-cpu-cards/cpu-'+c.towerCardId.slice(3)+'.webp';picture.alt=c.name+'のイラスト（Illust. みざるいわざるきかざる）';picture.decoding='async';frame.append(picture);
 const cols=[['title',c.name],['rarity',c.rarity],['attribute',c.attribute+'属性'],['atk',c.atk.toLocaleString('ja-JP')],['def',c.def.toLocaleString('ja-JP')],['skill',c.skill],['side',c.sideEffect],['story',c.story],['shop',c.shopLine]];
 for(const [cls,txt] of cols){const e=cpuCardEl('span','tower-cpu-'+cls,txt);if(cls==='attribute')e.dataset.element=c.attribute;frame.append(e)}
 return frame;
}
let towerCPUDetail;
function openTowerCPUCard(c){
 if(!isTowerCPUCard(c))return;
 if(!towerCPUDetail){towerCPUDetail=cpuCardEl('dialog','tower-cpu-detail');towerCPUDetail.setAttribute('aria-label','CPUカード詳細');document.body.append(towerCPUDetail)}
 const top=cpuCardEl('div','tower-cpu-detail-top');top.append(cpuCardEl('strong','',c.towerCardId+'　CPU専用'));
 const close=cpuCardEl('button','tower-cpu-detail-close','閉じる ×');close.type='button';close.onclick=()=>towerCPUDetail.close();top.append(close);
 const description=cpuCardEl('div','tower-cpu-description');
 for(const [label,txt] of [['必殺技',c.skill],['副作用',c.sideEffect],['カードストーリー',c.story],['店主のひと言',c.shopLine]]){
  const p=cpuCardEl('p','');p.append(cpuCardEl('b','',label+'：'),document.createTextNode(txt));description.append(p);
 }
 description.append(cpuCardEl('small','','必殺技・副作用の文章はカードの世界観です。対戦では属性・ATK・DEFと育成能力を使用します。'));
 towerCPUDetail.replaceChildren(top,renderTowerCPUCard(c),description);
 if(!towerCPUDetail.open)towerCPUDetail.showModal();
}
