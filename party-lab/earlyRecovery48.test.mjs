import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {encounter} from './encounter.mjs'
import {chiefState} from './bosses.mjs'
import {bossRes47} from './dot44.mjs'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')
const html=read('../index.html'),cloud=read('bosses.mjs')
const part=(s,x,y)=>s.slice(s.indexOf(x),s.indexOf(y,s.indexOf(x)))
const proc=new Function(part(cloud,'function shield(','function summon(')+part(cloud,'function effect(','function erosion(')+';return effect')()
const local=new Function('b','a','id',`const en=[a],clock89={ms:100},tell128=()=>{},cap187=r=>10+2*r;
${part(html,'function healBudget53(','function minions128(')}
${part(html,'function castEffect128(','function badTick128(')}
castEffect128(b,id,0)`)
test('spider hp, pulses and resistance restricted to 16',()=>{
 for(const paired of [true,false]){
 const fight=encounter(16,6,2,paired,2,5),e=fight.enemies[0]
 assert.equal(e.max,paired?52800:32000)
 const b=fight.boss=chiefState({zone:16,fight})
 assert.deepEqual(b.acts,[5,10])
 Object.assign(b,{cast:10,pulses:5})
 assert.equal(bossRes47(b,true,100),30)
 assert.equal(bossRes47({...b,zone48:35},true,100),70)
 assert.equal(bossRes47({...b,pulses:0},true,100),5)
 const a={v:1,max:e.max};e.hp=1
 for(let i=0;i<5;i++){local(b,a,10);proc({fight,zone:16,battleMs:100},10)}
 assert.equal(e.hp,1+e.max*.0125);assert.equal(a.v,e.hp)
 }
})
test('deer recovery, antiheal and shield scale equally, other lords unchanged',()=>{
 for(const zone of [18,30,35])for(const state of [{},{wound:120},{stop:120},{full:true}]){
 const fight=encounter(zone,6,2,false,2,5),e=fight.enemies[0]
 const b=fight.boss={...chiefState({zone,fight}),r:fight.realm,traits:[4],shield:0,...state}
 e.max=10000;e.hp=state.full?10000:1000
 const a={v:e.hp,max:e.max}
 local(b,a,4);proc({fight,zone,battleMs:100},4)
 assert.equal(a.v,e.hp);assert.equal(b.shield,e.barrier||0)
 assert.equal(e.hp,state.full?10000:1000+(state.stop?0:(zone<=34?100:800)*(state.wound?.5:1)))
 assert.equal(b.shield,state.full||state.stop?0:zone<=34?50:600)
 }
})
test('zone 34 ends clone cap, cooldown and temporary resist limits',()=>{
 const summon=new Function('teamPeriod33',part(cloud,'function summon(','export function cancel(')+';return summon')(ms=>ms)
 const spawn=new Function('en','clock89',part(html,'function spawn128(','function phase128(')+';return spawn128')
 for(const zone of [19,34,35,112]){
  const early=zone<=34,b={zone48:zone,guards:5,traits:[25],cast:15,pulses:3}
  const clock={ms:0,due:{}},en=Array.from({length:5},(_,cell)=>({cell,v:10,hp:10,max:10000}))
  const r={zone,battleMs:0,players:[{},{}],fight:{slot:6,boss:structuredClone(b),enemies:structuredClone(en)}}
  const cast=spawn(en,clock)
  for(const ms of [0,10000,19999,20000]){
   r.battleMs=clock.ms=ms
   summon(r,'幻影',.3,2);cast(b,'幻影',.3,2)
   for(const group of [en,r.fight.enemies]){
    assert.equal(group.length,early?6:7)
    assert.equal(group[5].max,early?500:3000)
    assert.equal(!!(group[5].hp||group[5].v),!early||ms===0||ms===20000)
   }
   en[5].v=r.fight.enemies[5].hp=0
  }
  assert.equal(bossRes47(b,false,0),early?25:80)
  b.pulses=0;assert.equal(bossRes47(b,true,0),early?25:80)
 }
})
test('wolf limits',()=>{
 const summon=new Function('teamPeriod33',part(cloud,'function summon(','export function cancel(')+';return summon')(ms=>ms)
 const spawn=new Function('en','clock89',part(html,'function spawn128(','function phase128(')+';return spawn128')
 for(const zone of [21,25,31,35]){
  const early=zone!==35,b={zone48:zone,guards:5,traits:[25],cast:15,pulses:3}
  const clock={ms:0,due:{}},en=Array.from({length:5},(_,cell)=>({cell,basic:100,v:10,hp:10,max:10000}))
  const r={zone,battleMs:0,players:[{},{}],fight:{slot:6,boss:structuredClone(b),enemies:structuredClone(en)}}
  const cast=spawn(en,clock)
 
  for(const ms of [0,10000,19999,20000]){
   r.battleMs=clock.ms=ms
   summon(r,'山狼',.055,2);cast(b,'山狼',.055,2)
   for(const group of [en,r.fight.enemies]){
    assert.equal(group.length,early?6:7)
    assert.equal(group[5].max,early?200:550)
    assert.equal(!!(group[5].hp||group[5].v),!early||ms===0||ms===20000)
   }
   assert.equal(r.fight.enemies[5].basic,early?50:100)
   for(let j=5;j<en.length;j++)en[j].v=r.fight.enemies[j].hp=0
  }
 }
})
test('27 turtle uses body resistance and active pulse without rotating passive',()=>{
 const fight=encounter(27,6,2,true,2,5),e=fight.enemies[0]
 const b=fight.boss=chiefState({zone:27,fight})
 Object.assign(b,{cast:15,pulses:3})
 const a={v:100,max:10000};e.hp=100;e.max=10000
 for(let i=0;i<3;i++){local(b,a,15);proc({fight,zone:27,battleMs:100},15)}
 assert.equal(e.hp,175);assert.equal(a.v,e.hp)
 const values=()=>[0,8000].flatMap(t=>[true,false].map(p=>bossRes47(b,p,t)))
 b.pulses=3;assert.deepEqual(values(),[15,15,15,15])
 b.pulses=0;assert.deepEqual(values(),[5,5,5,5])
})
test('29 poison stack limit, drain and 32 armor cap',()=>{
 const zone=29,fight=encounter(zone,6,2,true,2,5),b=fight.boss=chiefState({zone,fight})
 const r={fight,zone,battleMs:100,players:[{hp:10,mp:100,build:{}}]}
 const solo=new Function('b','a','id',`const chance188=()=>1,R=()=>0,en=[a],clock89={ms:100},value29=()=>0,live188=()=>false,proc188=()=>true,boost31=()=>0,mod=()=>0,id49=()=>0;
 ${part(html,'function castEffect128(','function badTick128(')}
 castEffect128(b,id,0)`)
 const s=structuredClone(b)
 for(let i=0;i<7;i++){proc(r,5,1,()=>0);solo(s,{},5)}
 assert.equal(s.poison,3);assert.equal(s.toxinN,3)
 assert.deepEqual([b.bad.poison.count,b.bad.poison.left,b.bad.poison.until],[3,3,12100])
 proc(r,11);assert.equal(r.players[0].mp,90)
 const f=encounter(32,6,2,true,2,5),t=chiefState({zone:32,fight:f})
 assert.equal(bossRes47(t,true,0),5)
 assert.equal(bossRes47(t,true,8000),5)
 assert.equal(bossRes47({...t,pulses:3},true,0),15)
})
