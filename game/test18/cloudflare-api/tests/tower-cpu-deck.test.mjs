import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {buildTowerCPUDeck as server} from '../tower-rules.js';
const ctx=vm.createContext({Math,document:{}});vm.runInContext(fs.readFileSync(new URL('../../creator-battle-data.js',import.meta.url),'utf8')+'\nglobalThis.testing={buildTowerCPUDeck,CPU_ATTRIBUTES,TRAINERS,STAT_BUDGET,cpuFloorRarities};',ctx);
const {buildTowerCPUDeck:client,CPU_ATTRIBUTES,TRAINERS,STAT_BUDGET,cpuFloorRarities}=ctx.testing;
let counts={},exceptions={R:{N:0,SR:0},SR:{R:0,UR:0}},mixedWeak=0,mixedStrong=0;
const ids=TRAINERS.filter(t=>t.rarity!=='SCR').map(t=>t.id);
for(let f=1;f<=999;f++){
 const id=ids[(f*7+1)%ids.length],d=server(f,id),rs=d.map(c=>c.rarity);
 assert.equal(JSON.stringify(d),JSON.stringify(client(f,id)));
 assert.equal(JSON.stringify(d),JSON.stringify(server(f,id)));
 assert.equal(d.length,5);assert.equal(new Set(d.map(c=>c.id)).size,5);
 assert(d.filter(c=>c.attribute===CPU_ATTRIBUTES[id]).length>=4);
 for(const c of d){assert(c.art&&c.name&&c.atk>0&&c.def>0);assert.equal(c.atk+c.def,STAT_BUDGET[c.rarity]);}
 if(f<=100)assert(rs.every(r=>r==='N'));
 else if(f<=200){assert(rs.every(r=>r==='N'||r==='R'));assert([2,3].includes(rs.filter(r=>r==='N').length))}
 else if(f<=300){assert(rs.filter(r=>r==='R').length>=4);assert(rs.every(r=>['N','R','SR'].includes(r)));for(const r of ['N','SR'])exceptions.R[r]+=rs.filter(x=>x===r).length;}
 else if(f<=400){assert(rs.every(r=>r==='R'||r==='SR'));assert([2,3].includes(rs.filter(r=>r==='SR').length))}
 else if(f<=500){assert(rs.filter(r=>r==='SR').length>=4);assert(rs.every(r=>['R','SR','UR'].includes(r)));for(const r of ['R','UR'])exceptions.SR[r]+=rs.filter(x=>x===r).length;}
 else {for(const r of rs)counts[r]=(counts[r]||0)+1;if(rs.every(r=>['N','R'].includes(r)))mixedWeak++;if(rs.every(r=>['UR','LR'].includes(r)))mixedStrong++}
}
for(const r of ['N','R','SR','UR','LR'])assert(counts[r]>350&&counts[r]<650);
assert(mixedWeak>0&&mixedStrong>0);for(const ex of Object.values(exceptions))for(const n of Object.values(ex))assert(n>0&&n<25);
console.log('PASS 999 floors/server-client identical, stat limits, CPU attributes, no duplicate cards; 501+ counts:',counts,'weak/strong decks:',mixedWeak,mixedStrong,'exceptions:',exceptions);
