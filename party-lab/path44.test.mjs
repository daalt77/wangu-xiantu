import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pathBonus44,bodyHit44,bodyDefense44,pathFactor44} from './path44.mjs'
import {incoming} from './bosses.mjs'
import {after} from './battle-effects.mjs'
import {sample,profile,reset,stats,arts} from './hero.mjs'
import {step,advance,nextWave} from './room.mjs'
test('embedded paths match',()=>{
 const file=f=>readFileSync(new URL(f,import.meta.url),'utf8')
 assert.ok(file('../index.html').includes(file('path44.mjs').replaceAll('export ','').trim()))
})
test('displayed resource units and one bonus per struck target',()=>{
 for(const id of [6,7,12]){
  const n=id===12?200:10
  assert.equal(pathBonus44(id,10000,1000),n)
  const p={build:profile({...sample(0),physique:id,maxHP:10000,maxMP:1000})};reset(p)
  const foes=[0,1,2].map(cell=>({hp:10000,max:10000,cell}))
  after(p,arts.get(2),foes,[0,0,1].map(cell=>({cell,damage:10})),()=>0)
  assert.deepEqual(foes.map(e=>e.hp),[10000-n,10000-n,10000])
 }
})
test('thunder magic and retaliation only',()=>{
 const c=profile({...sample(0),physique:38,strength:10,magic:100})
 for(const i of [0,2,220]){
  const base=stats({...c,physique:37},arts.get(i)).base
  assert.equal(stats(c,arts.get(i)).base>base,i===2)
 }
 assert.equal(pathFactor44(38,0,'',false),1)
 bodyHit44(38,0,'',{},0,()=>0,{})
 let hits=[]
 bodyDefense44(38,{},0,()=>0,100,{atk:100,hit:n=>hits.push(n),volt:n=>hits.push(n)})
 assert.deepEqual(hits,[160,2])
})
test('shatter lasts six seconds and sword crit respects phase ward',()=>{
 const e={hp:5000}
 bodyHit44(33,2,'雷',e,123,()=>0,{dot(){},layers:()=>0})
 assert.equal(e.break29,6123)
 const r={battleMs:123,fight:{boss:{lord:true,traits:[25]},enemies:[e]}}
 assert.equal(incoming(r,e,100,{build:{physique:43}},arts.get(220),()=>0,[],true),20)
})
test('49 profiles in isolated one and two player rooms',()=>{
 for(let physique=0;physique<49;physique++)for(const n of [1,2]){
  const kit=profile({...sample(0),physique,maxHP:10000,maxMP:1000,companions:[],moves:[2],unlocked:[2]})
  let r=step(null,'a',{action:'create',seq:1},0,kit)
  if(n===2)r=step(r,'b',{action:'join',seq:1},0,kit)
  for(const p of r.players){p.build=kit;p.until=1e7}
  nextWave(r);advance(r,12000)
  assert.equal(r.players.length,n)
  assert.ok(r.players.every(p=>Number.isFinite(p.hp))&&r.battleMs>0)
 }
})
