import test from 'node:test'
import assert from 'node:assert/strict'
import {hitBudget44,aim44,miss44,defenses44} from './control44.mjs'
import {encounter} from './encounter.mjs'
import {sample,profile,act,reset} from './hero.mjs'
import {step,nextWave,advance,view} from './room.mjs'
test('patrol, pass, elder, demon, lord and guards use identical rates on all routes',()=>{
 for(let z=1;z<=112;z++)for(const slot of [0,1,2,3,4,5,6])for(const special of slot?[0]:[0,1,3]){
  function rates(pair){
   const wave=encounter(z,slot,0,pair,0,0,6,special)
   return wave.enemies.map((e,k)=>defenses44(z,slot,special,k,wave.enemies.length,e.title))
  }
  const list=rates(false)
  assert.deepEqual(list,rates(true))
  assert.ok(list.every(v=>v.dodge>=.01&&v.dodge<=.08))
  if(slot||special)assert.deepEqual(list[0],{guard:z===1?0:15,dodge:slot===6?.03:special?.05:.04})
  else assert.equal(list[1].dodge,.03)
 }
 assert.equal(defenses44(1,0,0,0,6,'影衛').dodge,.01)
 assert.equal(defenses44(2,0,0,0,6,'影衛').dodge,.08)
 assert.equal(defenses44(2,0,0,0,6,'狼').dodge,.02)
})
test('precision beyond 100 offsets evasion, cannot pierce guard; player avoidance capped at 90%',()=>{
 assert.equal(hitBudget44(35),1.0175)
 assert.equal(hitBudget44(100),1.05)
 assert.ok(Math.abs(aim44(hitBudget44(35,.05),{},.08)-.9875)<1e-12)
 assert.equal(aim44(hitBudget44(35,.08),{},.08),1)
 assert.equal(aim44(.95,{daze:3},.08),.95)
 assert.equal(miss44({daze:1,blind29:2},0,.6),.9)
 const p={build:profile({...sample(0),companions:[],rates42:{0:{hit:1,reserve44:.08}}})}
 reset(p)
 const target={hp:5000,max:5000,cell:0}
 const m=Object.assign((e,d)=>d,{guard42:()=>15,evasion44:()=>.08})
 assert.ok(act(p,[p],[target],()=>.14,m).misses42[0].guard)
 assert.ok(act(p,[p],[target],()=>.16,m).hits[0].damage)
})
test('same high roll misses ordinary patrol, then hits with gear or daze in one and two actor rooms',()=>{
 for(const count of [1,2])for(const [reserve44,daze] of [[0,0],[.02,0],[0,3]]){
  const kit=profile({...sample(0),companions:[],rates42:{0:{hit:1,reserve44,crit:0}}})
  let r=step(null,'a',{seq:1,action:'create'},0,kit)
  if(count===2)r=step(r,'b',{seq:1,action:'join'},0,kit)
  r.zone=3;nextWave(r);r.players[0].wait=1
  const e=r.fight.enemies[0];e.daze=daze;e.hp=e.max=999999
  r.seed=1945
  const roll=((Math.imul(r.seed,1664525)+1013904223)>>>0)/4294967296
  assert.ok(roll>.98)
  advance(r,r.at+2)
  assert.equal(e.hp<999999,!!(reserve44||daze))
  if(count===2)assert.deepEqual(view(r,'a').fight,view(r,'b').fight)
 }
})
