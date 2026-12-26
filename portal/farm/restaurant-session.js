import { residentsBook, customer } from './sim.js?v=15';

export const seatCount = r => Math.min(12, 6 + Math.floor((r.level - 1) / 2));
export const tables = [[-2.2,-1.35],[2.2,-1.35],[-2.2,1.7],[2.2,1.7],[-2.2,.18],[2.2,.18]];
export const seats = [...tables,...tables];
const entrance = [0,4.25], kitchen = [0,-2.65], register = [1,3.55];
const seated = g => seats[g.seat];
const chair = g => [seated(g)[0] - Math.sign(seated(g)[0])*.68*(g.seat<6?1:-1), seated(g)[1]];
const seatRoute = (g,from) => g.seat<6?route(from,chair(g)):[[0,from[1]],[0,seated(g)[1]+.66],[chair(g)[0],seated(g)[1]+.66],chair(g)];
const approach = g => [Math.sign(seated(g)[0])*.85,seated(g)[1]];
const route = (from,to) => [[0,from[1]], [0,to[1]],to];
const move = (actor, dt, speed) => {
  let t=actor.path?.[0];
  if(!t) return true;
  const dx=t[0]-actor.x,dz=t[1]-actor.z,d=Math.hypot(dx,dz);
  if(d>.015) actor.angle=Math.atan2(dx,dz);
  const step=dt*speed;
  if(d<=step+.015){actor.x=t[0];actor.z=t[1];actor.path.shift();}else{actor.x+=dx/d*step;actor.z+=dz/d*step;}
  return !actor.path.length;
};
const state=(g,s)=>{g.state=s;g.age=0;};
export function createRestaurantSession() {
  let guests=[], id=0, spawnIn=.4, clock=0, wasOpen=false, startSales=0, startRevenue=0;
  const server={x:0,z:-2.55,angle:0,path:[],job:null,age:0};
  const available=(r,name)=> (r.stock||[]).filter(p=>p.name===name).length-guests.filter(g=>g.reserved&&g.order===name).length;
  function request(g,game) {
    if(!g||server.job||!['call','servewait','cashwait'].includes(g.state)) return false;
    const kind=g.state;
    server.job={kind,id:g.id,stage:kind==='servewait'?'pickup':'approach'};
    server.age=0;
    if(kind==='servewait') {state(g,'serving'); server.path=route([server.x,server.z],kitchen);}
    else {state(g,kind==='call'?'ordering':'cashwork');server.path=route([server.x,server.z],kind==='cashwait'?register:approach(g));}
    return true;
  }
  function spawn(game){
    const free=seats.findIndex((_,i)=>i<seatCount(game.restaurant)&&!guests.some(g=>g.seat===i));
    if(free<0)return;
    const pool=Math.max(1,Math.min(residentsBook.length,game.residents+2));
    const p=customer({...game,residents:pool,sales:id++});
    const g={id,name:p.name,look:id%8+1,seat:free,x:entrance[0],z:entrance[1],angle:Math.PI,age:0,state:'arrive',reserved:false};
    g.path=seatRoute(g,entrance);guests.push(g);
  }
  function leave(g,from=[g.x,g.z]){g.reserved=false;state(g,'leave');g.path=route(from,entrance);}
  function tick(dt,game,act){
    const r=game.restaurant;
    if(r.open&&!wasOpen){clock=0;spawnIn=.4;startSales=game.sales;startRevenue=r.totalSales;}
    wasOpen=r.open;
    if(r.open){
      clock+=dt;spawnIn-=dt;
      if(clock>=300){if(act('restaurant-toggle',{}))wasOpen=false;}
      else if(spawnIn<=0&&guests.length<seatCount(r)){spawn(game);spawnIn=4.5+Math.random()*3;}
    }
    for(const g of [...guests]){
      g.age+=dt;
      if(g.state==='arrive'&&move(g,dt,2.05)){g.angle=Math.sign(seated(g)[0])*(g.seat<6?1:-1)*Math.PI/2;state(g,'think');}
      else if(g.state==='think'&&g.age>=2.3)state(g,'call');
      else if(g.state==='stockwait'&&available(r,g.order)>0){g.reserved=true;state(g,'cook');}
      else if(g.state==='cook'&&g.age>3)state(g,'servewait');
      else if(g.state==='eat'&&g.age>6){state(g,'walkcash');const line=guests.filter(q=>q!==g&&['walkcash','cashwait','cashwork'].includes(q.state)).length;g.path=route([g.x,g.z],[.45,3.2-line*.45]);}
      else if(g.state==='walkcash'&&move(g,dt,1.8))state(g,'cashwait');
      else if(g.state==='reaction'&&g.age>2.6)leave(g);
      else if(g.state==='leave'&&move(g,dt,2.1))guests=guests.filter(q=>q!==g);
      else if((g.state==='call'&&g.age>45)||(g.state==='stockwait'&&g.age>65)){
        act('restaurant-lost',{});g.sad=true;leave(g);
      }
    }
    const job=server.job;
    if(job){
      const g=guests.find(q=>q.id===job.id);
      if(!g){server.job=null;server.path=[];}
      else if(move(server,dt,2.5)){
        server.age+=dt;
        if(server.age>.65){
          if(job.stage==='pickup'){job.stage='approach';server.age=0;server.path=route([server.x,server.z],approach(g));}
          else{
            if(job.kind==='call'){
              const p=customer(game,g.name);
              const menus=[...r.menu].sort((a,b)=>{
                const score=n=>{let f=game.formulas[game.recipes.indexOf(n)]||'';return (available(r,n)>0?10:0)+(f.includes(p.item)?3:0)+(f.startsWith(p.sauce+':')?2:0);};return score(b)-score(a);
              });
              g.order=menus[0];
              if(!g.order){g.sad=true;leave(g);}
              else if(available(r,g.order)>0){g.reserved=true;state(g,'cook');}
              else state(g,'stockwait');
            }else if(job.kind==='servewait'){state(g,'eat');}
            else{
              if(act('restaurant-checkout',{name:g.order,guestName:g.name})){g.reserved=false;state(g,'reaction');}
              else {g.sad=true;leave(g);}
            }
            server.job=null;server.age=0;server.path=route([server.x,server.z],kitchen);
          }
        }
      }else server.age=0;
    }else {
      move(server,dt,2.1);
      if(r.staff.includes('hall')){
        const g=guests.find(g=>g.state==='cashwait')||guests.find(g=>g.state==='servewait')||guests.find(g=>g.state==='call');
        if(g)request(g,game);
      }
    }
  }
  return {get guests(){return guests;},server,get clock(){return clock;},get startSales(){return startSales;},get startRevenue(){return startRevenue;},request,tick,available};
}
