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
test('112 rotations valid, both phones agree across reload mid-cast and pulses',()=>{
 for(let z=1;z<=112;z++){
  let r=fight(z)
  const b=r.fight.boss
  assert.equal(b.acts[0],route[z-1][4])
  assert.ok(b.acts.every(i=>rites[i]))
  assert.equal(b.acts.length,new Set(b.acts).size)
  const full=sync(r,14900)
  let observed=false
  for(let t=500;t<14900;t+=500){
   r=sync(JSON.parse(JSON.stringify(r)),t,'b')
   observed ||= r.events.some(x=>x.rite===b.id)
  }
  r=sync(r,14900,'b')
  assert.deepEqual(r.fight,full.fight)
  assert.deepEqual(r.events,full.events)
  assert.ok(observed||r.events.some(x=>x.rite===b.id),String(z))
  assert.deepEqual(view(r,'a').fight,view(r,'b').fight)
 }
})
test('wolf summon capped and interrupted cast cannot replay',()=>{
 const fresh=fight(),castTime=fresh.fight.enemies[0].period*3+1,r=sync(fresh,castTime),e=r.fight.enemies[0]
 assert.equal(r.fight.boss.cast,0)
 reply(r,0,arts.get(2),{hits:[{cell:e.cell}]})
 assert.equal(sync(r,castTime+2500).fight.enemies.length,5)
 let a=fight()
 for(let t=10000;t<=50000;t+=10000)a=sync(a,t)
 assert.equal(a.fight.enemies.length,9)
 assert.equal(new Set(a.fight.enemies.map(x=>x.cell)).size,9)
})
test('all rite handlers finish, consume spirit once, and produce the expected pulse count',()=>{
 for(let id=0;id<30;id++){
  const r=fight(),b=r.fight.boss,events=[]
  b.cast=id
  for(let i=0;i<7&&b.cast!==null;i++)chiefTurn(r,rng,x=>events.push(x),false,false,1)
  assert.equal(b.cast,null)
  assert.equal(b.spirit,90)
  assert.equal(events.filter(x=>x.rite===id).length,id===10?5:id===15?3:1)
  assert.ok(r.players.every(p=>Number.isFinite(p.hp)))
 }
})
test('upper realm phase triggers once, timeout returns to patrol with no clear',()=>{
 let r=fight(112)
 r.fight.enemies[0].hp=1e6
 checkPhase(r);checkPhase(r)
 assert.equal(r.fight.boss.phase,2)
 assert.equal(r.fight.enemies.filter(e=>e.title==='元嬰').length,1)
 assert.ok(r.fight.enemies[0].barrier)
 r.battleMs=239000
 r=sync(r,1000)
 assert.equal(r.push,false)
 assert.equal(r.cleared,false)
 assert.equal(r.players[0].xp,0)
})
test('minor boss releases immediately on its third action',()=>{
 for(let pass=0;pass<5;pass++){
  const a=sync(fight(1,pass),2625)
  assert.equal(a.fight.boss.spirit,50)
  assert.equal(a.events.at(-1).name,pass%2?'瀾甲迴潮':'玄岩震地')
 }
})
test('temporary summons vanish on boss death, original guards stay',()=>{
 const r=sync(fight(),9200),a=r.fight.enemies
 assert.equal(a.filter(x=>x.summoned).length,2)
 a[0].hp=0
 checkPhase(r)
 assert.equal(a.filter(x=>x.hp).length,4)
})
test('team damage sharing consumes guard HP and records actual loss',()=>{
 const r=fight(),a=r.fight.enemies
 r.fight.boss.traits=[23]
 const hp=a[1].hp
 const x=sync(r,2010)
 const h=x.events.flatMap(ev=>ev.hits||[]).filter(hit=>hit.shared)
 assert.ok(h.length)
 assert.equal(h.reduce((n,v)=>n+v.damage,0),hp-x.fight.enemies[1].hp)
})
test('領地王狂暴會增加實際扣血，180 秒起每十秒再提升一次',()=>{
 const damage=ms=>{
  const r=fight()
  r.battleMs=ms
  const total=()=>r.players.reduce((n,p)=>n+p.hp,0)
  const before=total()
  chiefTurn(r,()=>.99,()=>{},false,false,1)
  return before-total()
 }
 const base=damage(179999)
 const first=damage(180000),second=damage(190000)
 console.log({base,first,second})
 assert.ok(base>0&&first>base&&second>first)
 assert.equal(damage(189999),first)
})
