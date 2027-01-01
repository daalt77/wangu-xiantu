import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {defend37} from './battle-effects.mjs'
import {step,view} from './room.mjs'
import {counter37,guardCheck37,foeDefense37} from './rules37.mjs'
const g={base:25,spell:15,limit:75,def:200,strong:true,boost:true,hp:10,mp:5,dodge:0,physical:10,magical:20}
test('standalone rules and the cloud module cannot drift',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 const code=readFileSync(new URL('./rules37.mjs',import.meta.url),'utf8').split('export {')[0]
 assert.ok(html.includes(code))
})
test('physical, spell, cap, guaranteed guard and evasion precedence',()=>{
 const roll=(x,magic=false,bonus=0,forced=false,dodge=0,opts=g)=>guardCheck37(opts,magic,bonus,forced,dodge,()=>x)
 assert.equal(roll(.3),'格擋')
 for(const magic of [true,false])assert.equal(roll(.4,magic),'')
 assert.equal(roll(.3,true),'格擋')
 assert.equal(roll(.3,false,20),'格擋')
 assert.equal(roll(.75,true,80),'')
 assert.equal(roll(.1,true,0,false,1),'完全閃避')
 assert.equal(roll(.1,true,0,true,1),'格擋')
 assert.equal(roll(0,true,20,false,0,{...g,disabled:true}),'')
 assert.equal(foeDefense37(1000,5,.35),1300)
})
test('a single retaliation consumes barrier, recovers life/mana and preserves companion health',()=>{
 const p={build:{maxHP:500,maxMP:200,res47:{火:20},guard37:g},hp:475,mp:198,pets:[],shield:30}
 const e={cell:5,hp:500,barrier:40},events=[]
 defend37(e,p,100,()=>.3,ev=>events.push(ev),'焚心咒')
 assert.deepEqual([p.hp,p.mp,p.shield,e.hp,e.barrier,events.length,events[0].hits[0].damage],[485,200,14,370,0,1,130])
 defend37(e,p,100,()=>.3,ev=>events.push(ev),'普攻')
 assert.equal(p.hp,491) // 485 + 10 - (90 × 20% - 14)
 assert.equal(events.length,2)
})
for(const slot of [0,1,6])test('taunt, counter ownership, replay and expiration '+slot,()=>{
 let r=step(null,'a',{seq:1,action:'create'},0,true)
 r=step(r,'b',{seq:1,action:'join'},0,true)
 if(slot){r.pass=slot-1;r=step(r,'a',{action:'push',seq:2,zone:r.zone,wave:r.wave},0,true)}
 const e=r.fight.enemies[0]
 Object.assign(e,{hp:10000,max:10000,wait:1,tank29:1,rage29:200,shred29:.35})
 const p=r.players[1];p.build.guard37=g;p.ward=true
 const next=step(r,'b',{action:'sync',seq:2},1,true)
 const a=view(next,'a'),b=view(next,'b')
 assert.deepEqual(a.events,b.events)
 const hits=b.events.filter(ev=>ev.guard37)
 assert.equal(hits.length,1);assert.equal(hits[0].actor,1)
 assert.equal(hits[0].hits[0].damage,10000-b.fight.enemies[0].hp)
 assert.equal(next.players[1].ward,false)
 const again=step(JSON.parse(JSON.stringify(next)),'a',{action:'sync',seq:slot?3:2},1,true)
 assert.equal(view(again,'a').hp,b.hp)
 assert.equal(again.events.filter(ev=>ev.guard37).length,1)
})
import {act,profile,reset,sample} from './hero.mjs'
test('金身鎮岳 guarantees three rounds and clears on a new fight',()=>{
 const build=profile({...sample(0),moves:[129,-1,-1,-1],unlocked:[129],guard37:{...g,base:0}})
 const p={build},e={cell:1,hp:50000,max:50000},rng=()=>.99,events=[]
 reset(p);p.swings=3
 assert.equal(act(p,[p],[e],rng).id,129)
 for(let turn=0;turn<3;turn++){
  defend37(e,p,100,rng,ev=>events.push(ev))
  assert.equal(p.hp,build.maxHP-8*(turn+1))
  act(p,[p],[e],rng)
 }
 assert.equal(events.filter(x=>x.guard37).length,3)
 assert.equal(events.filter(x=>x.name==='金身鎮岳').length,2)
 defend37(e,p,100,rng,ev=>events.push(ev))
 assert.equal(p.hp,build.maxHP-24-90)
 reset(p);assert.equal(p.guardTurns37,0);assert.equal(p.ward,false)
})
test('temporary taunt changes damage only within its clock and never stacks',()=>{
 const p={build:{maxHP:500,maxMP:200,guard37:{...g,base:0,physical:0}},hp:500,mp:30,pets:[],shield:0}
 const e={hp:500,rage29:4000}
 for(const time of [0,3999,4000]){
  p.time29=time
  const before=p.hp
  defend37(e,p,100,()=>.99,()=>assert.fail())
  assert.equal(before-p.hp,time<4000?110:100)
 }
})
test('counter uses panel DEF, maximum HP and additive bonuses before mitigation',()=>{
 for(const [strong,boost,expected] of [[false,false,70],[false,true,105],[true,false,150],[true,true,200]]){
  assert.equal(counter37(100,200,1000,strong,boost),expected)
  for(const name of ['普攻','焚心咒','重擊']){
   const p={build:{maxHP:1000,maxMP:100,res47:{火:20},guard37:{...g,boost,strong,hp:0,mp:0}},hp:400,mp:10,pets:[],ward:true}
   const e={cell:0,hp:500}
   defend37(e,p,100,()=>.99,()=>{},name)
   assert.deepEqual([p.hp,e.hp],[name==='焚心咒'?384:382,500-expected])
  }
 }
})
test('80% after mitigation, consume existing shield before recovery and new shield',()=>{
 const p={build:{maxHP:1000,maxMP:100,dao42:[115],guard37:{...g,physical:40,base:75,hp:20}},hp:1000,mp:15,shield:50}
 const e={hp:5000}
 defend37(e,p,1000,()=>.5,()=>{})
 assert.deepEqual([p.hp,p.shield,p.gold45,p.mp],[950,0,50,20])
 p.ward=true
 defend37(e,p,1000,()=>.99,()=>{})
 assert.deepEqual([p.hp,p.shield,p.gold45,p.mp],[900,0,50,25])
})
test('fatal remainder does not heal before a once-only revival',()=>{
 const p={build:{maxHP:1000,maxMP:100,dao42:[115],guard37:g},hp:10,mp:15,ward:true}
 const e={hp:5000}
 defend37(e,p,100,()=>.99,()=>{})
 assert.deepEqual([p.hp,p.shield,p.mp],[200,0,15])
 p.ward=true;p.hp=10
 defend37(e,p,100,()=>.99,()=>{})
 assert.equal(p.hp,0)
})
