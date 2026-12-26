import * as T from '../vendor/three.module.min.js';
import { batch, person, group } from './art.js';

// A small, fully voxel-built restaurant. Guest state is deliberately kept in
// this scene so the room can show arrival, seating, calling and departure.
export function createRestaurantWorld({ canvas, overlay, read, onOrder }) {
  const scene = new T.Scene();
  scene.background = new T.Color(0x9bc7c5);
  const camera = new T.PerspectiveCamera(39, 1, .1, 80);
  camera.position.set(0, 7.8, 10.7);
  camera.lookAt(0, 1.1, 0);
  const renderer = new T.WebGLRenderer({ canvas, antialias: false, alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  scene.add(new T.HemisphereLight(0xfff2d3, 0x526a63, 2.1));
  const sun = new T.DirectionalLight(0xffe2b4, 2.5);
  sun.position.set(-4, 9, 6); sun.castShadow = true; scene.add(sun);

  const room = new T.Group(); scene.add(room);
  const b = batch(room);
  const block = (x,y,z,w,h,d,c) => b(x,y,z,w,h,d,c);
  // Checkerboard floor, back wall, side walls and a front entrance opening.
  for (let x=-5;x<5;x++) for(let z=-4;z<4;z++) block(x+.5,-.12,z+.5,.98,.22,.98,(x+z)&1?0xb77c4e:0xc58a58);
  block(0,2.05,-4.15,10,.24,.28,0x78472e);
  block(-4.9,1.3,0,.24,2.8,8.2,0xecd39e); block(4.9,1.3,0,.24,2.8,8.2,0xecd39e);
  // back and side wall panels, trimmed with chunky beams
  for(let x=-4.5;x<=4.5;x+=1.5) block(x,1.02,-4.05,1.42,1.82,.17, x%3?0xf4dda9:0xf7e7bc);
  block(0,2.0,-3.94,9.8,.16,.3,0x814b2e);
  for(let z=-3.2;z<=3.2;z+=1.6){block(-4.72,1.12,z,.17,2.15,1.5,0xf0d9aa);block(4.72,1.12,z,.17,2.15,1.5,0xf0d9aa);}
  // windows, kitchen counter, takoyaki grill, shelves and sign
  for(const x of [-3.35,3.35]) { block(x,1.47,-3.91,1.32,.9,.09,0x6a4832); block(x,1.47,-3.84,1.12,.68,.07,0x8ad0d3); block(x,1.47,-3.78,.07,.75,.07,0xffe2a0); block(x,1.47,-3.77,1.18,.07,.07,0xffe2a0); }
  block(0,1.18,-3.38,3.1,.72,.72,0x9b5630); block(0,1.58,-3.32,3.25,.12,.85,0xe4a654);
  block(-.45,1.68,-3.28,1.15,.08,.55,0x535b60);
  for(let i=0;i<3;i++) for(let j=0;j<3;j++) block(-.82+i*.32,1.76,-3.47+j*.17,.19,.1,.13,0xe9a343);
  block(0,2.42,-3.93,2.1,.38,.18,0x17665d); block(0,2.43,-3.82,1.58,.11,.03,0xffe08a);
  block(0,2.45,-3.79,.72,.08,.03,0xfff5db); // sign plate
  for(let x=-3.8;x<=3.8;x+=1.9){block(x,2.62,-2.9,.12,.54,.12,0x71452f);block(x,2.35,-2.9,.6,.18,.6,0xffd77a);}
  // Four dining tables with seats and little plates.
  const seats=[[-2.6,-1.6], [2.6,-1.6],[-2.6,1.35],[2.6,1.35]];
  for(const [x,z] of seats){
    block(x,.62,z,.95,.13,.78,0xb86d39); block(x,.04,z,.13,1.05,.13,0x75462f);
    for(const k of [-1,1]) {block(x+k*.66,.25,z,.45,.12,.46,0x825035);block(x+k*.66,.53,z+k*.22,.4,.45,.12,0x9d6040);}
    block(x,.72,z,.23,.035,.23,0xf7e9c8); block(x-.28,.74,z,.11,.06,.11,0xe3a444);
  }
  // Entrance threshold and little plants.
  block(0,-.005,3.65,2.1,.1,.45,0xead9ad);
  for(const x of [-4.1,4.1]){block(x,.27,3.1,.48,.5,.48,0x9b6040);block(x,.76,3.1,.85,.62,.82,0x398650);block(x,.97,3.1,.53,.45,.52,0x60a84d);}
  b.bake();

  const actors = new T.Group(); scene.add(actors);
  let guests=[], waiter=null, lastSpawn=0, nextId=1, disposed=false, raf=0, last=performance.now();
  const overlayNodes = new Map();
  const names=['港の船長','ねぎ好きの園芸家','チーズ好きの学生','卵好きの親子','コーン好きの旅人','小さなたこ民'];
  const seatsTarget=[[-2.6,-1.6],[2.6,-1.6],[-2.6,1.35],[2.6,1.35]];
  const spawn=()=>{
    if(guests.length>=4) return;
    const id=nextId++, idx=(id-1)%names.length, model=person(actors,idx+1);
    model.g.position.set(0,0,4.2); model.g.rotation.y=Math.PI;
    const seat=seatsTarget.find((_,i)=>!guests.some(g=>g.seat===i)); if(!seat)return;
    guests.push({id, name:names[idx], model, seat:seatsTarget.indexOf(seat), state:'arrive', age:0, x:0,z:4.2, target:seat, served:false});
  };
  const makeOverlay=()=>{
    for(const g of guests){
      let el=overlayNodes.get(g.id);
      if(!el){ el=document.createElement('button'); el.className='restaurant-guest-call'; el.textContent='✋ 注文'; el.type='button'; el.onclick=()=>{if(g.state==='call'){g.state='ordered';g.model.gesture(false);el.textContent='注文受付！';onOrder({name:g.name});}}; overlay.append(el); overlayNodes.set(g.id,el); }
      const p=new T.Vector3(g.x,.95,g.z).project(camera);
      el.style.left=((p.x+1)*50)+'%'; el.style.top=((1-p.y)*50)+'%';
      el.hidden=g.state!=='call';
    }
    for(const [id,el] of overlayNodes) if(!guests.some(g=>g.id===id)){el.remove();overlayNodes.delete(id);}
  };
  const resize=()=>{const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
  const loop=(now)=>{
    if(disposed)return; raf=requestAnimationFrame(loop); resize(); const dt=Math.min(.06,(now-last)/1000);last=now;
    const r=read().restaurant;
    if(r.open && now-lastSpawn>6200 && guests.length<4){spawn();lastSpawn=now;}
    for(const g of [...guests]){
      g.age+=dt; let speed=0;
      if(g.state==='arrive'||g.state==='leave'){
        const dx=g.target[0]-g.x,dz=g.target[1]-g.z,d=Math.hypot(dx,dz),step=dt*1.25;
        if(d<step+.04){g.x=g.target[0];g.z=g.target[1];if(g.state==='arrive'){g.state='think';g.age=0;}else{g.model.g.removeFromParent();guests=guests.filter(x=>x!==g);}}
        else {g.x+=dx/d*step;g.z+=dz/d*step;speed=1;}
        g.model.g.position.set(g.x,0,g.z);
      }
      if(g.state==='think'&&g.age>2.4){g.state='call';g.age=0;g.model.gesture(true);}
      if(g.state==='served'&&g.age>3.1){g.state='leave';g.target=[0,4.2];g.age=0;g.model.gesture(false);}
      if(g.state==='ordered') {g.age+=0; if(g.age>45){g.state='call';g.model.gesture(true);}}
      g.model.pose(now/1000,speed);
    }
    const hasHall=r.staff.includes('hall');
    if(hasHall&&!waiter){waiter=person(actors,0);waiter.g.position.set(3.8,0,3.1);}
    if(!hasHall&&waiter){waiter.g.removeFromParent();waiter=null;}
    if(waiter){waiter.g.position.x=-3.8+Math.sin(now/1700)*.12;waiter.pose(now/1000,1);}
    makeOverlay();renderer.render(scene,camera);
  };
  raf=requestAnimationFrame(loop);
  return { served(name){const g=guests.find(x=>x.name===name&&x.state==='ordered');if(g){g.state='served';g.age=0;}}, dispose(){disposed=true;cancelAnimationFrame(raf);for(const el of overlayNodes.values())el.remove();renderer.dispose();} };
}
