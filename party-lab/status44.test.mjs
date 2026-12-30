import test from 'node:test'
import assert from 'node:assert/strict'
import {addVolt44,charged44,electric44,discharge44,daze44,drain44,miss44,hard44} from './control44.mjs'
import {enemyTurn,onHit} from './battle-effects.mjs'
import {arts,act,profile,sample,reset} from './hero.mjs'
import {effects} from './catalog.mjs'
import {context44,tick44} from './dot44.mjs'
import {effects31} from './spirits31.mjs'
import {step,view} from './room.mjs'
test('13 native spatial sources only, not crowd control',()=>{
 const sources=[]
 for(const [i,a] of arts)if(effects[i][0]==='空間'){
  const e={hp:10000}
  onHit({status42:.95},a,e,10,()=>.1)
  if(e.daze){sources.push(i);assert.equal(e.daze,3);assert.equal(hard44(e,10,2000,.5),0)}
 }
 assert.deepEqual(sources.sort((a,b)=>a-b),[62,63,64,65,107,108,131,143,153,154,233,250,302])
})
test('daze allows normal turns, drains once, refreshes, leaves windup alone',()=>{
 const e={hp:999},b={charge:2,cast:1}
 daze44(e);drain44(e,b);assert.equal(b.charge,1)
 assert.equal(miss44(e,0,.2).toFixed(1),'0.6')
 const turn=casting=>enemyTurn(e,{time29:10},()=>.2,()=>{},blocked=>assert.equal(blocked,false),casting)
 turn(true);assert.equal(e.daze,3);turn(false);assert.equal(e.daze,2)
 daze44(e);drain44(e,b);assert.equal(b.charge,1);assert.equal(e.daze,3)
 for(let i=0;i<3;i++)turn(false)
 assert.equal(miss44(e,0,.2),.2)
 daze44(e);drain44(e,b);assert.equal(b.charge,0)
})
test('conduct, expiry, additive bleed and poison immunity',()=>{
 const e={hp:2000,max:2000,weak:2},other={hp:20}
 electric44(e,61,0,[e,other]);assert.equal(other.volt44,1)
 addVolt44(e,7900,6);assert.equal(charged44(e,15899),5);assert.equal(charged44(e,15900),0)
 const ctx=context44(e,null,8000,0,false)
 for(const [key,d] of [['fire',125],['poison',100],['bleed',154]])assert.equal(tick44(key,{values:[100]},ctx).damage,d)
 assert.equal(discharge44(e,8000,100),200);assert.equal(charged44(e,8000),0)
})
test('two actors see same stack and can consume it after reload',()=>{
 const cmd=action=>({action,seq:1})
 let r=step(null,'a',cmd('create'),0,true)
 r=step(r,'b',cmd('join'),0,true)
 const e=r.fight.enemies[0];e.hp=e.max=100000
 onHit({status42:.95},arts.get(2),e,100,()=>.1,true,1)
 assert.equal(view(r,'b').fight.enemies[0].volt44,2)
 r=JSON.parse(JSON.stringify(r))
 const foe=r.fight.enemies[0]
 const p={build:profile({...sample(0),moves:[11],unlocked:[11],attack:100,gear:null})}
 reset(p);Object.assign(p,{swings:3,time29:2})
 const event=act(p,[p],[foe],()=>.2)
 assert.equal(event.hits.find(h=>h.spirit31==='雷霆引爆')?.damage,80)
 assert.equal(view(r,'a').fight.enemies[0].volt44,0)
})
test('spirit daze no longer freezes',()=>{
 const e={hp:100}
 effects31({status:['失神','感電'],one:0,all:0},[e],e,100,()=>{},()=>{},1)
 assert.equal(e.ice29,undefined);assert.equal(e.daze,3);assert.equal(e.volt44,1)
})
