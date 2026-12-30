import test from 'node:test'
import assert from 'node:assert/strict'
import {act,sample,reset,profile} from './hero.mjs'
import {defend37,petTempo21} from './battle-effects.mjs'
import {step,view} from './room.mjs'
function attack(v={},buff29={},roll=.95,guard=0){
 const p={build:profile({...sample(0),moves:[2],unlocked:[2],rates42:{2:{hit:.93,crit:0,cut:0,mult:1.5,...v}}})}
 reset(p);Object.assign(p,{swings:3,time29:1,buff29})
 const e={cell:4,hp:10000,max:10000}
 const mitigate=Object.assign((e,d)=>d,{guard42:()=>guard})
 const event=act(p,[p],[e],()=>roll,mitigate)
 return {event,e}
}
test('MISS and enemy guard skip damage and paralysis, aim and cut restore hits',()=>{
 const miss=attack()
 assert.equal(miss.event.misses42.length,1)
 assert.equal(miss.e.hp,10000);assert.equal(miss.e.paralysis,undefined)
 assert.ok(attack({},{aim:{v:.15,end:2}}).e.hp<10000)
 const block=attack({}, {},.1,15)
 assert.ok(block.event.misses42[0].guard);assert.equal(block.e.hp,10000);assert.equal(block.e.paralysis,undefined)
 assert.ok(attack({cut:10},{},.1,15).e.paralysis)
 const base=10000-attack({}, {},.1).e.hp
 const crit=10000-attack({crit:15},{},.1).e.hp
 assert.ok(Math.abs(crit-1.5*base)<=1)
})
test('pet block grants 80% mitigation with retaliation, evasion cap and blind do not counter',()=>{
 const p={build:{maxHP:500,maxMP:10,guard37:{base:0,limit:75,physical:0,hp:0,mp:0,dodge:.55}},time29:1,hp:500,mp:1,buff29:{block:{end:2,v:.2},dodge:{end:2,v:.1}}}
 const e={hp:500}
 let count=0,rolls=[.61,.19]
 defend37(e,p,100,()=>rolls.shift(),()=>count++)
 assert.equal(p.hp,480);assert.equal(count,1)
 defend37(e,p,100,()=>.59,()=>count++)
 e.blind29=100
 defend37(e,p,100,()=>.1,()=>count++)
 assert.equal(count,1);assert.equal(p.hp,480)
})
test('two members charge independently, both see 2 vs 3 and immediate cast',()=>{
 let r=step(null,'a',{action:'create',seq:1},0,true)
 r=step(r,'b',{action:'join',seq:1},0,true)
 for(const [i,p] of r.players.entries()){
  p.build.companions=[3];p.build.dao42=i?[119]:[];reset(p)
 }
 for(const e of r.fight.enemies){e.hp=e.max=999999;e.basic=1}
 r=step(r,'a',{action:'sync',seq:2},2*petTempo21(3)[0])
 assert.deepEqual(r.players.map(p=>p.pets[0].charge),[2,0])
 assert.deepEqual(view(r,'a').party.map(p=>p.pets[0].goal42),[3,2])
 assert.ok(r.events.some(x=>x.actor===1&&x.name==='紫電穿梭'))
 r=step(JSON.parse(JSON.stringify(r)),'b',{action:'resume',seq:2},3*petTempo21(3)[0])
 assert.deepEqual(r.players.map(p=>p.pets[0].charge),[0,1])
 assert.ok(r.events.some(x=>x.actor===0&&x.name==='紫電穿梭'))
 assert.deepEqual(view(r,'a').events,view(r,'b').events)
})
