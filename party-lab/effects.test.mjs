import test from 'node:test'
import assert from 'node:assert/strict'
import {profile,sample,act,reset,arts} from './hero.mjs'
import {stack,enemyTurn,petAct,factor} from './battle-effects.mjs'
import {step,view} from './room.mjs'
import {pets,effects} from './catalog.mjs'
const rng=()=>0
const actor=(options={})=>{
 const p={build:profile({...sample(0),...options})}
 reset(p)
 return p
}
const enemy=(cell=0)=>({cell,hp:50000,max:50000,basic:100})
const room=()=>step(step(null,'a',{action:'create',seq:1},0,true),'b',{action:'join',seq:1},0,true)
test('server kit controls school, additive attack and conditional modifiers',()=>{
 const p=actor({physique:6,gear:{school:'刀法',attack:10,mods:{opening79:10,basic79:20}}})
 const e=enemy(),event=act(p,[p],[e],rng)
 assert.equal(event.school,'刀法')
 assert.equal(event.hits[0].damage,270)
 p.swings=3
 assert.equal(act(p,[p],[e],rng).school,'拳法')
 assert.equal(e.weak,2);e.weak=0 // Isolate affinity from the preceding fist vulnerability.
 assert.equal(factor(actor({physique:13}),arts.get(84),e),effects[84][0]==='火'?1.15:1)
 assert.equal(factor(actor({physique:13}),arts.get(9),e),1.15)
 const r=step(null,'a',{action:'create',seq:1,gear:{attack:999},companions:[23]},0,true)
 assert.equal(r.players[0].build.gear.attack,12)
 assert.deepEqual(r.players[0].pets.map(x=>x.id),[2,3])
})
test('24 pets target lowest HP, three basics then a skill, no overkill',()=>{
 assert.equal(pets.length,24)
 for(const [id] of pets.entries()){
   const p=actor({companions:[id]}),u=p.pets[0],foes=[enemy(0),enemy(1),enemy(4)]
   foes[1].hp=1000
   for(let j=0;j<4;j++){
    const before=foes.map(e=>e.hp)
    const event=petAct(p,u,foes,rng)
    assert.equal(event.name==='普攻',j<3)
    if(j<3)assert.equal(event.hits[0].cell,1)
    for(const h of event.hits){
     assert.ok(h.damage>0)
     const k=foes.findIndex(e=>e.cell===h.cell)
     assert.equal(before[k]-foes[k].hp,event.hits.filter(x=>x.cell===h.cell).reduce((n,x)=>n+x.damage,0))
    }
   }
   assert.equal(u.charge,0)
   assert.equal(petAct(p,u,[{...enemy(),hp:1}],rng).hits[0].damage,1)
   u.hp=0
   assert.equal(petAct(p,u,foes,rng),null)
 }
})
test('mixed sources retain poison strengths, burn cap, boss bleed, expiry and stun',()=>{
 const p=actor(),e=enemy(),log=[]
 e.chief=true;e.ice=1
 stack(p.build,e,'poison',rng,100)
 stack({...p.build,rank:2},e,'poison',rng,200)
 stack(p.build,e,'fire',rng,100,9)
 stack(p.build,e,'bleed',rng,0,1,2)
 enemyTurn(e,p,rng,x=>log.push(x.hits[0].damage))
 assert.deepEqual(log,[90,100,40])
 assert.equal(p.hp,574)
 enemyTurn(e,p,rng,()=>{})
 assert.equal(e.dots.bleed.left,2)
 stack(p.build,e,'fire',rng,1)
 enemyTurn(e,p,rng,()=>{})
 assert.equal(e.dots.poison,undefined)
 assert.equal(e.dots.fire.left,2)
})
test('defenders absorb in order, ward counters only once',()=>{
 const p=actor({companions:[5,9]}),e=enemy()
 p.ward=true
 enemyTurn(e,p,rng,()=>{})
 assert.equal(e.hp,50000-Math.round(100*.5+102/10))
 assert.equal(p.hp,563)
 enemyTurn(e,p,rng,()=>{})
 assert.deepEqual(p.pets.map(u=>u.max-u.hp),[17,36])
 assert.equal(p.hp,507)
})
test('both phones see identical pet and status state across JSON restore and split time',()=>{
 let r=room()
 for(const e of r.fight.enemies){e.max=e.hp=100000;e.basic=35}
 stack(r.players[0].build,r.fight.enemies[0],'fire',rng,120,2,3)
 const guard=r.players[1].pets[0];r.players[0].hp=1
 const batch=step(r,'a',{seq:2,action:'sync'},12500)
 const observed=[]
 for(const [k,t] of [2300,5500,9200,11500,12500].entries()){
   r=step(JSON.parse(JSON.stringify(r)),'b',{seq:k+2,action:'resume'},t)
   observed.push(...r.events)
 }
 assert.deepEqual(r.fight,batch.fight)
 assert.deepEqual(r.events,batch.events)
 assert.ok(observed.some(x=>x.pet===3&&x.name==='紫電穿梭'))
 assert.ok(observed.some(x=>x.dot==="fire"));assert.equal(r.fight.enemies[0].dots?.fire,undefined)
 assert.ok(r.players[1].pets[0].hp<guard.max)
 for(const [i,p] of r.players.entries())assert.deepEqual(p.pets,batch.players[i].pets)
 assert.deepEqual(view(r,'a').party.map(p=>p.pets),view(r,'b').party.map(p=>p.pets))
})
test('last foe killed by poison settles once before the next attack',()=>{
 const r=room(),e=r.fight.enemies[0]
 r.fight.enemies=[e];e.hp=1;e.wait=10
 stack(r.players[0].build,e,'poison',rng)
 const a=step(r,'a',{action:'sync',seq:2},10)
 const b=step(a,'b',{action:'sync',seq:2},10)
 assert.equal(b.wave,r.wave+1)
 assert.equal(b.events[0].hits[0].damage,1)
 assert.deepEqual(b.players.map(p=>p.xp),[r.fight.xp,r.fight.xp])
})
test('毒傷不等怪物行動且不提前結算，跨同步僅擊殺一次',()=>{
 const r=room(),e=r.fight.enemies[0]
 r.fight.enemies=[e];e.hp=1;e.wait=9000;e.now47=r.battleMs
 for(const p of r.players){p.wait=9000;for(const u of p.pets)u.wait=9000}
 stack(r.players[0].build,e,'poison',rng,100,1,3,true)
 const a=step(r,'a',{action:'sync',seq:2},999)
 assert.equal(a.wave,r.wave)
 const b=step(JSON.parse(JSON.stringify(a)),'b',{action:'sync',seq:2},1000)
 assert.equal(b.wave,r.wave+1)
 assert.deepEqual(b.players.map(p=>p.xp),[r.fight.xp,r.fight.xp])
})
