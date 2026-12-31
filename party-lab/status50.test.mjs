import test from 'node:test'
import assert from 'node:assert/strict'
import {step,view} from './room.mjs'
import {chiefTurn,reply,checkPhase} from './bosses.mjs'
import {arts} from './hero.mjs'
import rites from './rites.mjs'
import route from './route.mjs'
const rng=()=>0
function fight(zone=1,pass=5){
 let r=step(null,'a',{action:'create',seq:1},0,true)
 r=step(r,'b',{action:'join',seq:1},0,true)
 r.zone=zone;r.pass=pass
 // Keep the boss timeline isolated from area powers that kill the guard fixtures.
 for(const p of r.players){p.build.physique=0;p.build.maxHP=10000000;p.build.basicOnlyG=true;p.build.companions=[]}
 r=step(r,'a',{action:'push',zone,wave:r.wave,seq:2},0,true)
 const e=r.fight.enemies[0]
 e.max=e.hp=1e7
 return r
}
const sync=(r,time,uid='a')=>step(r,uid,{action:'sync',seq:r.players.find(p=>p.uid===uid).lastSeq+1},time,true)
const act50=(r,id)=>{r.fight.boss.cast=id;chiefTurn(r,rng,()=>{},false,false,1,false)}
test('王重傷、禁療、霸體實際改變治療與狀態',()=>{
 const r=fight(),b=r.fight.boss,e=r.fight.enemies[0]
 e.hp=e.max/2
 const hp=r.players.map(p=>p.hp);for(const p of r.players)p.hp=0
 const full=structuredClone(r),half=structuredClone(r);half.fight.boss.wound=1000;act50(full,4);act50(half,4);assert.equal(full.fight.enemies[0].hp-half.fight.enemies[0].hp,400000)
 b.stop=1000;act50(r,4);assert.equal(full.fight.enemies[0].hp-e.hp,800000)
 r.players.forEach((p,i)=>p.hp=hp[i])
 b.protect=1000;act50(r,21);assert.deepEqual(b.bad,{})
 b.protect=0;act50(r,21);assert.ok(b.bad.poison&&b.bad.curse)
 for(const [i,k] of [[1,'burn'],[6,'cuts'],[20,'slow'],[28,'seal']]){
  act50(r,i);assert.ok(b.bad[k].until>0,k)
 }
 for(const k of ['burn','poison','cuts']){
  const x=structuredClone(r),base=structuredClone(r)
  x.fight.boss.bad={[k]:x.fight.boss.bad[k]};base.fight.boss.bad={}
  for(const room of [x,base])chiefTurn(room,rng,()=>{},false,false,1,false)
  for(const i of [0,1])assert.ok(x.players[i].hp<base.players[i].hp,k+' '+i)
 }
})
test('兩人各自結算封招、緩速 35% 與減時，重連投影一致',()=>{
 const r=fight()
 r.battleMs=3000
 for(const p of r.players)p.wait=1
 r.players[1].build.physique=33
 const base=sync(structuredClone(r),1)
 r.fight.boss.bad={seal:{start44:0,until:6000},slow:{start44:0,until:6000}}
 const result=sync(r,1)
 for(const [i,p] of result.players.entries()){
  assert.equal(p.sealed,!i)
  assert.ok(Math.abs(p.wait-base.players[i].wait/(i?1:.65))<=1)
 }
 for(const uid of ['a','b'])assert.deepEqual(view(JSON.parse(JSON.stringify(result)),uid).party.map(p=>p.short50),[false,true])
})
