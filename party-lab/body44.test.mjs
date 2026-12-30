import test from 'node:test'
import assert from 'node:assert/strict'
import {aim44,voidDodge44,voidTurns44,voidDamage44,voidEvade44,miss44} from './control44.mjs'
import {onHit,factor,after,defend37,enemyTurn} from './battle-effects.mjs'
import {sample,profile,arts,reset,act} from './hero.mjs'
import {step,nextWave,advance,view} from './room.mjs'
const unit=physique=>{
 const p={build:profile({...sample(0),physique,companions:[],moves:[62],unlocked:[62],maxHP:1001,attack:100})}
 reset(p);p.time29=0;return p
}
const foe=()=>({hp:10000,max:10000,cell:2,basic:100})
test('daze reduces only available evasion, never accuracy or guard on an undefended target',()=>{
 for(const [rate,dazed] of [[0,0],[.06,0],[.2,0],[.3,.1]]){
  const e={dodge44:rate}
  assert.ok(Math.abs(aim44(.93,e)-(.93-rate))<1e-8)
  e.daze=4
  assert.ok(Math.abs(aim44(.93,e)-(.93-dazed))<1e-8)
  assert.equal(aim44(.05,e),Math.max(0,.05-Math.max(0,rate-.2)))
 }
 const p=unit(44),e=foe();e.dodge44=.15
 assert.equal(act(p,[p],[e],()=>.9).misses42.length,1)
 e.daze=1
 assert.ok(act(p,[p],[e],()=>.9).hits[0].damage>0)
})
test('highest tier only per stat, duration and additive healing preserved',()=>{
 for(const id of [44,45,46,47,48]){
  const p=unit(id),e=foe(),a=arts.get(62)
  assert.equal(voidDodge44(id),[.1,.1,.15,.2,.25][id-44])
  const base=factor(p,a,e)
  onHit(p.build,a,e,10,()=>.01)
  assert.equal(e.daze,id===44?3:4)
  assert.equal(factor(p,a,e)/base,id===48?1.4:id===47?1.3:1)
  p.hp=500;p.mp=10;after(p,a,[e],[],()=>.8)
  assert.equal(p.hp,id===48?521:500);assert.equal(p.mp,id>=47?20:10)
  after(p,arts.get(0),[e],[],()=>.8)
  assert.equal(p.hp,id===48?521:500);assert.equal(p.mp,id>=47?20:10)
  p.hp=1000;p.mp=p.build.maxMP
  after(p,a,[e],[],()=>.8)
  assert.ok(p.hp<=1001&&p.mp===p.build.maxMP)
 }
 assert.equal(voidDodge44(43),0);assert.equal(voidDamage44(43,true),1);assert.equal(voidTurns44(43),3)
})
test('single attacks can land, only true evasion triggers the 30 percent roll',()=>{
 const p=unit(46),e=foe()
 defend37(e,p,100,()=>.8,()=>{})
 assert.ok(p.hp<1001)
 for(const x of [.3,.299]){
  const draws=[.149,x]
  defend37(e,p,100,()=>draws.shift(),()=>{})
  assert.equal(e.daze||0,x===.3?0:4)
 }
 const other=unit(48)
 defend37(e,other,100,()=>.4,()=>assert.fail('a miss is not an evade'))
 assert.equal(e.hp,10000)
 assert.equal(miss44(e,0,.6),.90)
})
test('one counter per defender per enemy turn including multi-hit and serialized state',()=>{
 let e=foe();const a=unit(48),b=unit(48),events=[]
 const mit=Object.assign((x,d)=>d,{slot44:p=>p===b?1:0})
 const hit=p=>defend37(e,p,100,()=>.01,v=>events.push(v),null,mit)
 enemyTurn(e,a,()=>.01,()=>{},()=>{hit(a);hit(a);hit(b);hit(b)})
 assert.equal(e.hp,9800);assert.equal(e.daze,4)
 e=JSON.parse(JSON.stringify(e))
 enemyTurn(e,a,()=>.01,()=>{},()=>hit(a),true)
 assert.equal(e.hp,9800)
 enemyTurn(e,a,()=>.01,()=>{},()=>hit(a))
 assert.equal(e.hp,9700);assert.equal(events.length,3)
 assert.equal(voidEvade44(e,45,0,()=>.1),false)
})
test('isolated duo room uses each character and syncs void counter to both views',()=>{
 const kit=unit(48).build,cmd=action=>({seq:1,action})
 let r=step(null,'a',cmd('create'),0,kit)
 r=step(r,'b',cmd('join'),0,kit)
 nextWave(r)
 const e=r.fight.enemies[0];e.hp=e.max=10000;e.wait=1
 r.players[0].build.guard37={dodge:.35,base:0,spell:0,physical:0,magical:0,limit:75}
 r.seed=0;advance(r,r.at+20)
 const va=view(r,'a'),vb=view(r,'b')
 assert.deepEqual(va.fight,vb.fight)
 assert.equal(va.fight.enemies[0].daze,4)
 assert.ok(va.events.some(v=>v.name==='虛空反擊'))
})
