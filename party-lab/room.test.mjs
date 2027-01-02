import test from 'node:test'
import assert from 'node:assert/strict'
import {step,view} from './room.mjs'
const send=(r,uid,action,now)=>step(r,uid,{action,seq:(r?.players.find(p=>p.uid===uid)?.lastSeq||0)+1,zone:r?.zone,wave:r?.wave},now)
const solo=()=>send(null,'a','create',0)
const pair=()=>send(solo(),'b','join',0)
const paused=()=>send(send(pair(),'a','pause',0),'b','pause',0)
const day=86400000

test('cannot join a third player or read another room',()=>{
  assert.throws(()=>send(pair(),'c','join',0))
  assert.throws(()=>view(pair(),'c'))
  assert.throws(()=>send(pair(),'b','push',1))
})
test('both members syncing at the same instant causes one attack',()=>{
  let r=send(send(pair(),'a','push',0),'a','sync',6000)
  const hp=view(r,'a').hp
  r=send(r,'b','sync',6000)
  assert.equal(view(r,'b').hp,hp)
  assert.equal(r.players[0].foe74.daze,2)
  assert.equal(view(r,'a').party[1].swings,3)
  r=send(JSON.parse(JSON.stringify(r)),'b','resume',12000)
  assert.equal(hp,493) // 裂牙山豬的震波造成失神，固定種子少命中一次
  assert.equal(r.pass,1)
  assert.equal(r.fight.slot,2)
  assert.equal(r.players[0].xp,8)
})
test('one phone can finish a wave for both',()=>{
  let r=send(pair(),'a','push',0)
  r=send(r,'a','pause',0)
  r=send(r,'b','sync',12000)
  assert.equal(r.pass,1)
  assert.equal(view(r,'a').xp,8)
  assert.equal(view(r,'b').xp,8)
  assert.equal(view(r,'a').party[0].online,false)
})
test('idle cap and no offline advancement regardless of login order',()=>{
  for(const first of ['a','b']) {
    let r=send(pair(),'a','push',0)
    r=send(send(r,'a','pause',0),'b','pause',0)
    r=send(r,first,'resume',day*3)
    r=send(r,first==='a'?'b':'a','resume',day*3)
    assert.equal(r.pass,0)
    assert.equal(r.wave,3)
    for(const p of r.players) assert.deepEqual([p.xp,p.stones,p.drops],[6912,23040,96])
  }
})
test('late join and duplicate or reordered command',()=>{
  let r=send(solo(),'a','pause',0)
  r=send(r,'b','join',900000)
  assert.equal(view(r,'b').xp,0)
  assert.equal(view(r,'a').xp,72)
  assert.equal(step(r,'b',{action:'join',seq:1},910000),r)
  assert.throws(()=>step(r,'b',{action:'sync',seq:3},910000))
})
test('leave does not wait for other device, closed totals remain available',()=>{
  let r=send(paused(),'b','leave',900000)
  const old=structuredClone(r.players[0])
  r=send(r,'a','claim',day)
  assert.equal(r.closed,true)
  assert.equal(r.players[0].xp,old.xp)
  assert.equal(r.players[0].drops,1)
  assert.throws(()=>send(r,'b','resume',day))
})
test('automatic push stops before lord and requires a new command',()=>{
  // Pin the loss fixture independently of starting move and status tuning.
  let r=send(pair(),'a','push',0)
  for(let i=1;i<=12;i++) r=send(r,'b','sync',i*10000)
  assert.equal(r.pass,5)
  assert.equal(r.cleared,false)
  assert.throws(()=>send(r,'a','next',120000))
  const fragile=structuredClone(r);for(const p of fragile.players)p.hp=p.build.maxHP=1;const weak=send(fragile,'a','push',120000);let lost=weak;for(let i=13;i<=16;i++)lost=send(lost,'a','sync',i*10000);assert.equal(lost.cleared,false);assert.equal(lost.push,false)
  // Keep the victory path deterministic with the new first lord HP.
  for(const p of r.players)p.build.attack=3000
  r=send(r,'a','push',120000)
  for(let i=13;i<=32&&!r.cleared;i++) r=send(r,'a','sync',i*10000)
  assert.equal(r.cleared,true)
  r=send(r,'a','next',r.at+1)
  assert.equal(r.zone,2)
  assert.equal(r.pass,0)
})
test('unannounced disconnect has a bounded grace period',()=>{
  let r=send(pair(),'a','push',0)
  r=send(r,'b','resume',day*2)
  assert.equal(r.pass,1)
  assert.equal(r.players[1].xp,8+7488)
})
import {settle} from './room.mjs'
test('per-user receipt rejects stale and duplicate totals after purchases',()=>{
  const first=send(paused(),'b','resume',900000)
  const second=send(first,'b','sync',910000)
  const post=(save,r)=>settle(save,'unique-room-1',r,'a')
  let save=post({uid:'a',xp:0,stones:0,drops:0},first)
  save.stones-=100
  save=post(save,second)
  assert.equal(save.stones,176)
  assert.equal(post(save,first),save)
  assert.equal(post(save,second),save)
  assert.throws(()=>post({...save,uid:'b'},second))
})
test('territory lord formation, stale challenges and player privacy',()=>{
  let r=send(pair(),'a','push',0)
  for(let i=1;i<=12;i++)r=send(r,'a','sync',10000*i)
  const before=r.wave
  r=send(r,'a','push',120000)
  const screen=view(r,'b')
  assert.equal(screen.fight.enemies[0].title,'蒼鈴狼王')
  assert.deepEqual(screen.fight.enemies.map(e=>e.cell),[4,7,6,8,1])
  assert.ok(screen.party.every(p=>!('uid' in p)))
  assert.throws(()=>step(r,'a',{action:'push',seq:16,zone:1,wave:before},120000))
  const hp=screen.fight.enemies[0].hp
  screen.fight.enemies[0].hp=0
  assert.equal(r.fight.enemies[0].hp,hp)
})
test('identical outcome across split clock updates and reconnects',()=>{
  let r=send(pair(),'a','push',0)
  const batch=send(r,'b','sync',14525)
  for(const t of [120,5100,7301,8001,14525])r=send(r,'b','sync',t)
  assert.deepEqual(r.fight,batch.fight)
  assert.equal(r.battleMs,batch.battleMs)
  assert.equal(r.players[0].xp,batch.players[0].xp)
})
test('qin normal hit then fist move, other actor retains own rotation across reconnect',()=>{
  let r=send(pair(),'a','push',0)
  r=send(r,'a','sync',6000)
  assert.deepEqual(r.events.map(e=>e.school),['琴法','劍法','琴法','劍法','琴法','劍法'])
  const resumed=send(JSON.parse(JSON.stringify(r)),'b','resume',8000)
  assert.deepEqual(resumed.events.slice(-2).map(e=>[e.actor,e.id,e.school]),[[0,38,'拳法'],[1,2,'純術法']])
  assert.deepEqual(resumed.events,send(r,'b','sync',8000).events)
})
test('settings keep charge; only the chosen member changes behavior',()=>{
  let r=send(pair(),'a','push',0)
  const edit={action:'settings',seq:3,sequence:[1,0],basicOnlyG:true,attack:99999}
  r=step(r,'a',edit,6000)
  assert.equal(r.players[0].swings,3)
  assert.equal(r.players[0].build.attack,104)
  assert.equal(r.players[0].build.rotation[0],38)
  r=send(r,'b','sync',8000)
  assert.deepEqual(r.events.slice(-2).map(e=>e.id),[0,2])
  r=send(r,'b','sync',12000)
  assert.equal(r.players[0].build.rotation[0],219)
  assert.equal(r.players[1].build.rotation[0],2)
  assert.throws(()=>step(r,'a',{...edit,seq:4,sequence:[1,1]},12000))
})

test('live combat runs at 75% with no rounding drift across devices or reconnects',()=>{
 for(const init of [solo,pair]){
  const r=init()
  r.players[0].session='active'
  const one=send(r,'a','sync',1000)
  let split=r
  for(const t of [1,179,251,753,1000]){
   split=send(JSON.parse(JSON.stringify(split)),split.players.at(-1).uid,'sync',t)
  }
  assert.equal(one.battleMs,750)
  assert.equal(split.battleMs,one.battleMs)
  assert.equal(split.at,1000)
 }
})

test('live victory bonus carries thirds per member across JSON and retries',()=>{
 let r=pair()
 for(const p of r.players)p.session=p.uid
 for(let i=1;i<=3;i++){
  r=JSON.parse(JSON.stringify(r))
  r.fight.xp=10;r.fight.stones=11
  for(const e of r.fight.enemies)e.hp=0
  r.players[0].wait=1
  const now=i*4
  r=send(r,'a','sync',now)
  const retry=step(r,'a',{action:'sync',seq:r.players[0].lastSeq},now)
  assert.deepEqual(retry,r)
  for(const p of r.players){
   assert.equal(p.xp,Math.floor((p.build.rank>=1?2:10)*4*i/3))
   assert.equal(p.stones,Math.floor(11*4*i/3))
  }
 }
})
