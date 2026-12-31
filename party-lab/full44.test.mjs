import test from 'node:test'
import assert from 'node:assert/strict'
import {divineTurn44,giftBuff44} from './divine44.mjs'
import {defend37} from './battle-effects.mjs'
import {path44} from './path44.mjs'
test('道體神行百變 trades speed for temporary dodge above capped base',()=>{
 const p={chargeDiv44:3,build:{physique:30,agility:760,guard37:{dodge:.75,base:0,limit:75,physical:0,magical:0},maxHP:1000,attack:10},pets:[],hp:1000,time29:100}
 const e={hp:5000,max:5000}
 divineTurn44(p,true,{id:30,now:100,foes:[e],rng:()=>.5,hp:1000,max:1000,mp:100,atk:10,magic:10,def:10,hit:1,crit:0,mult:1.5,alive:()=>true,defense:()=>({dodge:0,guard:0}),element:()=>0,damage:()=>{}})
 assert.equal(giftBuff44(p,'speed',8099),.1)
 assert.equal(giftBuff44(p,'windDodge',8099),.1)
 assert.equal(giftBuff44(p,'windDodge',8100),0)
 defend37(e,p,100,()=>.80,()=>{})
 assert.equal(p.hp,1000)
 p.time29=8100;defend37(e,p,100,()=>.80,()=>{})
 assert.ok(p.hp<1000)
})
test('six-stat bonus is limited to 太極體',()=>{
 assert.deepEqual(Array.from({length:49},(_,i)=>i).filter(i=>path44(i).attributes),[20])
 assert.equal(path44(20).attributes,25);assert.equal(path44(20).blast,350)
})
import {act,sample,profile,reset} from './hero.mjs'
test('training factor applies once per hit, old projections stay valid',()=>{
 const hit=(id,training44)=>{
  const build=profile({...sample(0),moves:[2],unlocked:[2],rates42:{[id]:{training44,crit:0,hit:1}}})
  const p={build};reset(p);if(id)p.swings=3
  const ev=act(p,[p],[{hp:50000,max:50000,cell:0}],()=>.5)
  assert.equal(ev.id,id)
  return ev.hits[0].damage
 }
 for(const id of [0,2]){
  assert.equal(hit(id,undefined),hit(id,1))
  assert.equal(hit(id,1.5),Math.round(hit(id,1)*1.5))
 }
})
