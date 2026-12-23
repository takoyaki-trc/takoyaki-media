/* Plaza landmark, assembled from the existing floor sprites. */
(function(g){'use strict';
 function create(onLocked){
 const open=g.TowerUnlock.isUnlocked(),b=document.createElement('button');b.type='button';b.className='plazaTower'+(open?'':' towerLocked');
 b.setAttribute('aria-label','たこ焼きすごろくタワー'+(open?'へ入る':'：育成を一度終了すると解放'));b.setAttribute('aria-disabled',String(!open));
 const stack=document.createElement('span');stack.className='plazaTowerStack';stack.setAttribute('aria-hidden','true');
 for(const [x,y] of [['0%','20.95%'],['50%','89.9%'],['100%','20.95%'],['0%','89.9%'],['50%','20.95%'],['100%','89.9%']]){
 const part=document.createElement('span');part.className='plazaTowerFloor';part.style.setProperty('--floor-x',x);part.style.setProperty('--floor-y',y);stack.append(part)}
 const sign=document.createElement('span');sign.className='plazaTowerSign';
 for(const t of ['たこ焼き','すごろくタワー']){const line=document.createElement('strong');line.textContent=t;sign.append(line)}
 b.append(stack,sign);
 if(!open){const lock=document.createElement('span');lock.className='plazaTowerLock';const icon=document.createElement('span');icon.textContent='🔒';const text=document.createElement('small');text.textContent='育成を一度終えると解放';lock.append(icon,text);b.append(lock)}
 b.onclick=ev=>{ev.stopPropagation();if(!g.TowerUnlock.isUnlocked()){onLocked('育成を一度終えると、タワーに入れます。');return}location.href='./takoyaki-tower-test.html?v=481&from=plaza'};
 return b
 }g.PlazaTower={create};
})(globalThis);
