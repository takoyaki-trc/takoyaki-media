import * as T from '../vendor/three.module.min.js';
import { batch, person, clear } from './art.js?v=15';
import { tables, seats, seatCount } from './restaurant-session.js?v=15';

export function createRestaurantWorld({canvas,overlay,read,session,act,onStatus}) {
  const scene=new T.Scene();scene.background=new T.Color(0x8ebbb0);
  const camera=new T.OrthographicCamera(-5,5,5,-5,.1,80);
  camera.position.set(0,13.5,9.5);camera.lookAt(0,.25,0);
  const renderer=new T.WebGLRenderer({canvas,antialias:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  scene.add(new T.HemisphereLight(0xfff6dd,0x6c7c70,2.15));
  const sun=new T.DirectionalLight(0xffe6bb,2.3);sun.position.set(-5,9,7);scene.add(sun);
  const room=new T.Group(), furniture=new T.Group(), actors=new T.Group();scene.add(room,furniture,actors);
  const b=batch(room);
  const wood=0x865336,trim=0xe6b16f,cream=0xf4dfa9,green=0x397c55;
  b(0,-.32,0,8.9,.32,8.6,wood);
  for(let x=-4;x<4;x++)for(let z=-4;z<4;z++)for(let j=0;j<3;j++) b(x+.5+j*.32-.32,-.015,z+.5,.315,.04,.99,((x+z+j)&1)?0xbd8652:0xcb965f);
  b(0,.03,1.0,1.15,.025,5.4,0x9a433c);
  for(let k of [-1,1]){
    b(k*.53,.057,1,0.06,.02,5.4,trim);
    b(k*4.18,0,0,.18,.72,8.1,wood);
    for(let z=-3;z<=3;z+=2){b(k*4.15,.72,z,.18,.56,1.93,cream);b(k*4.15,1.28,z,.24,.1,1.95,trim);}
    b(k*3.37,0,3.15,.55,.48,.55,wood);
    b(k*3.37,.48,3.15,.81,.45,.81,green);b(k*3.37,.93,3.15,.54,.28,.54,0x75a95d);
    b(k*3.08,0,3.88,2.1,.65,.23,wood);
    b(k*3.08,.65,3.88,2.1,.12,.28,trim);
  }
  b(0,0,-4.08,8.45,2.3,.24,cream);b(0,0,-3.92,8.4,.7,.1,wood);b(0,2.2,-3.9,8.5,.14,.35,wood);
  for(const x of [-2.9,2.9]){
    b(x,1,-3.9,1.65,1.02,.14,wood);b(x,1.1,-3.8,1.4,.82,.08,0x8bd0d6);
    b(x,1.08,-3.74,.08,.9,.08,cream);b(x,1.49,-3.73,1.43,.08,.08,cream);
  }
  // Cutaway kitchen with stove, prep space, crockery, shelves and register.
  for(let x=-4;x<4;x++) b(x+.5,.025,-3.12,.98,.03,1.73,0xa9b5ac);
  b(-2.1,0,-3.17,2.85,.76,.78,wood);b(-2.1,.76,-3.17,2.9,.12,.83,trim);
  b(-2.1,.89,-3.17,1.55,.07,.61,0x363f42);
  for(let i=0;i<5;i++)for(let j=0;j<2;j++) b(-2.7+i*.3,.96,-3.35+j*.36,.23,.14,.23,0xe3a145);
  b(2.5,0,-3.1,2.7,.76,.82,wood);b(2.5,.76,-3.1,2.75,.11,.86,trim);
  for(let j=0;j<5;j++){b(1.6+j*.35,.87,-3.15,.27,.11,.27,0xfff5d7);b(1.6+j*.35,1,-3.15,.18,.04,.18,0xffffff);}
  b(0,.98,-3.83,1.65,.12,.43,wood);for(let j=0;j<4;j++)b(-.6+j*.4,1.1,-3.83,.29,.36,.24,j%2?0xf1e5cb:0x9c513a);
  b(0,1.81,-3.8,1.8,.35,.14,0x28645c);b(0,1.94,-3.71,1.35,.1,.045,trim);
  b(1.8,0,3.05,.9,.76,.65,wood);b(1.8,.76,3.05,1,.13,.75,trim);b(1.8,.89,3.05,.48,.25,.35,0x333c42);b(1.8,1.05,3.24,.3,.09,.02,0xa7df9d);
  b(0,-.04,4.14,1.5,.14,.42,0xd7c3a1);b(-.85,0,3.95,.18,1.18,.18,wood);b(.85,0,3.95,.18,1.18,.18,wood);
  b.bake(false,false);
  let lastSeats=0;
  function buildTables(n){
    clear(furniture);const q=batch(furniture);
    for(const [i,[x,z]] of tables.entries()){
      const k=Math.sign(x);
      q(x,0,z,.18,.64,.18,wood);q(x,.64,z,.95,.13,.80,wood);q(x,.77,z,.85,.035,.70,0xf5d9ad);
      for(const side of [1,-1]){if(side<0&&i+6>=n)continue;const cx=x-k*.68*side;q(cx,.30,z,.40,.14,.50,wood);q(cx-k*.25*side,.42,z,.10,.43,.5,wood);
      for(const dx of [-.15,.15])for(const dz of [-.17,.17])q(cx+dx,0,z+dz,.08,.3,.08,wood);}
      q(x,.81,z,.26,.05,.26,0xf8f3db);q(x+k*.28,.81,z-.17,.12,.14,.12,0x3e8272);
    }
    q.bake(false,false);lastSeats=n;
  }
  const models=new Map(), nodes=new Map(), plates=new Map();
  const server=person(actors,2,'hall');server.g.scale.setScalar(1.76);
  const chef=person(actors,3,'chef');chef.g.scale.setScalar(1.76);
  const cleaner=person(actors,4,'cleaner');cleaner.g.scale.setScalar(1.6);
  const tray=new T.Group();actors.add(tray);const tb=batch(tray);tb(0,0,0,.36,.045,.28,0xefe1cb);for(let i=0;i<3;i++)tb(-.1+i*.1,.045,0,.09,.08,.09,0xd99342);tb.bake(false,false);
  const labels={arrive:'いらっしゃいませ',think:'…',call:'✋ 注文',ordering:'注文中',stockwait:'仕込み待ち',cook:'調理中',servewait:'🍽 配膳',serving:'配膳中',eat:'もぐもぐ',walkcash:'お会計へ',cashwait:'会計',cashwork:'会計中',reaction:'ごちそうさま！',leave:''};
  let dead=false,raf=0,last=performance.now(),w=0,h=0,lastStatus=0;
  const setSize=()=>{
    const nw=canvas.clientWidth,nh=canvas.clientHeight;if(nw===w&&nh===h||!nw||!nh)return;
    w=nw;h=nh;renderer.setSize(w,h,false);
    const aspect=w/h,halfW=Math.max(4.7,4.9*aspect),halfH=halfW/aspect;
    camera.left=-halfW;camera.right=halfW;camera.top=halfH;camera.bottom=-halfH;camera.updateProjectionMatrix();
  };
  function remove(id){const m=models.get(id);if(m){clear(m.g);m.g.removeFromParent();models.delete(id);}nodes.get(id)?.remove();nodes.delete(id);const plate=plates.get(id);if(plate){clear(plate);plate.removeFromParent();plates.delete(id);}}
  function project(el,x,y,z){const p=new T.Vector3(x,y,z).project(camera);el.style.left=(p.x+1)*50+'%';el.style.top=(1-p.y)*50+'%';}
  function render(now){
    if(dead)return;raf=requestAnimationFrame(render);if(!canvas.isConnected){dispose();return;}
    const dt=Math.min(.1,(now-last)/1000);last=now;setSize();
    session.tick(dt,read(),act);
    const r=read().restaurant,gs=session.guests,n=seatCount(r);
    if(lastSeats!==n)buildTables(n);
    const ids=new Set(gs.map(g=>g.id));
    for(const id of models.keys())if(!ids.has(id))remove(id);
    for(const g of gs){
      let m=models.get(g.id),el=nodes.get(g.id);
      if(!m){m=person(actors,g.look);m.g.scale.setScalar(1.72);models.set(g.id,m);el=document.createElement('button');el.type='button';el.className='restaurant-guest-call';el.onclick=()=>session.request(g,read());overlay.append(el);nodes.set(g.id,el);}
      const sit=!['arrive','walkcash','cashwait','cashwork','reaction','leave'].includes(g.state);
      m.g.position.set(g.x,sit?.29:0,g.z);m.g.rotation.y=g.angle;m.pose(now/1000,g.path?.length?1:0,sit);m.gesture(g.state==='call');
      const actionable=['call','servewait','cashwait'].includes(g.state);
      el.disabled=!actionable||!!session.server.job;el.classList.toggle('actionable',actionable);el.hidden=!labels[g.state]&&!g.sad;el.textContent=g.state==='leave'&&g.sad?'また今度…':labels[g.state];el.title=g.name+(g.order?'：'+g.order:'');project(el,g.x,sit?1.45:1.15,g.z);
      const eating=g.state==='eat';let plate=plates.get(g.id);
      if(eating&&!plate){plate=new T.Group();actors.add(plate);const [tx,z]=seats[g.seat],x=tx-Math.sign(tx)*(g.seat<6?1:-1)*.20,a=batch(plate);for(let i=0;i<2;i++)for(let j=0;j<2;j++)a(x-.1+i*.2,.85,z-.1+j*.2,.15,.13,.15,0xcf8b42);a.bake(false,false);plates.set(g.id,plate);}
      if(plate)plate.visible=eating;
    }
    const p=session.server;
    server.g.position.set(p.x,0,p.z);server.g.rotation.y=p.angle;server.pose(now/1000,p.path.length?1:0);
    tray.visible=p.job?.kind==='servewait'&&p.job.stage==='approach';tray.position.set(p.x+Math.sin(p.angle)*.27,.63,p.z+Math.cos(p.angle)*.27);tray.rotation.y=p.angle;
    chef.g.position.set(-1.8,0,-2.5);chef.g.rotation.y=Math.PI;chef.pose(now/1000,gs.some(g=>g.state==='cook')?.8:0);
    cleaner.g.visible=r.staff.includes('cleaner');cleaner.g.position.set(-3.7,0,Math.sin(now/2100)*2.1);cleaner.pose(now/1000,.6);
    if(now-lastStatus>250){onStatus(gs,session.clock,session.server);lastStatus=now;}
    renderer.render(scene,camera);
  }
  function dispose(){if(dead)return;dead=true;cancelAnimationFrame(raf);for(const id of models.keys())remove(id);clear(actors);clear(room);clear(furniture);renderer.dispose();}
  raf=requestAnimationFrame(render);return{dispose};
}
