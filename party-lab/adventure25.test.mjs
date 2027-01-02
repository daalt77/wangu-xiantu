import {test} from 'node:test'
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {command,buildFromRecord,tables} from './cloud-core.mjs'
const code='0123456789ab0123456789ab'
const a={route48:true,base248:9,created:true,room248:'',xp:11563,name:'雲無涯',gender188:'男',race:0,zone:2,form49:31,items:[{id:'private-1',v:37,slot:0,weaponSchool:'琴法'}],worn:{0:'private-1'},moves:[38,2,-1,-1],slots:[-1,-1,-1],knownBooks:[0],pet:2,pets:{2:true}}
const c={revision:9,unlocked:[2,38],maxHP:800,maxMP:130,attack:102,agility:13,strength:9,root:1,mind:5,wisdom:4,magic:0,mods:{},stages:{0:2}}
const record={state:JSON.stringify(a),schema:248,revision:9,roomId:''}
const actor=buildFromRecord('A',record,c)
import {official} from './cloud-core.mjs'
import {delta,cadence35} from './adventure25.mjs'
function setup(){
 const db=new DatabaseSync(':memory:')
 const sql={exec:(q,...args)=>({toArray:((rows)=>()=>rows)(db.prepare(q).all(...args))})}
 tables(sql)
 return (uid,action,time,seq=1,opts={})=>{
  const session=uid.repeat(36)
  const kit=buildFromRecord(uid,{...record,state:JSON.stringify({...a,adventure25:{session}})},c)
  return official(sql,uid,{session,action,code,seq,...opts},kit,time,()=>code)
 }
}
test('shared room, simultaneous sync, offline close and lost response replay',t=>{
 t.mock.method(Math,'random',()=>.05)
 const run=setup(),first=run('a','create',0),b=run('b','join',1)
 assert.equal(b.party.length,2)
 const x=run('a','sync',5000,first.seq+1)
 const y=run('b','sync',5000,b.seq+1)
 assert.equal(x.wave,y.wave);assert.deepEqual(x.fight,y.fight)
 assert.throws(()=>run('b','sync',5001,b.seq+1))
 assert.equal(run('b','push',5002,y.seq+1,{zone:y.zone,wave:y.wave,pass:y.pass}).zone,y.zone)
 const closed=run('a','leave',3600000,x.seq+1)
 assert.ok(closed.closed&&closed.xp>0&&closed.stones>0&&closed.drops>0)
 assert.deepEqual(run('a','open',4000000),closed)
 const receipt=run('b','open',4000001)
 assert.ok(receipt.closed&&receipt.xp>0&&receipt.drops>0)
 assert.deepEqual(run('b','open',8000000),receipt)
 assert.deepEqual(delta(receipt,receipt),{xp:0,stones:0,items:[]})
 assert.ok(delta({session:receipt.session},receipt).items.length)
 assert.throws(()=>delta(closed,receipt))
 assert.throws(()=>delta(receipt,y))
})
test('cancel fences delayed create and wrong invite cannot claim',()=>{
 const run=setup()
 assert.throws(()=>run('a','join',1))
 assert.ok(run('a','cancel',2).closed)
 assert.ok(run('a','create',3).closed)
 assert.ok(run('b','open',5).empty)
})
test('prior trial or legacy room cannot authorize cloud adventure',()=>{
 const kit=buildFromRecord('a',{...record,roomId:'123456',state:JSON.stringify({...a,room248:'123456'})},c)
 assert.equal(kit.allowed,false)
 assert.equal(actor.session,undefined)
})
test('returning guest receives post-disband idle once',()=>{
 const run=setup(),first=run('a','create',0)
 run('b','join',1)
 const last=run('a','leave',2,first.seq+1)
 const resumed=run('b','open',28800002)
 assert.ok(resumed.xp>last.xp&&Object.values(resumed.books33).reduce((x,y)=>x+y,0)===480)
 assert.deepEqual(resumed,run('b','open',86400002))
})
test('existing solo invitation remains usable after one day; open is current',()=>{
 const run=setup()
 run('a','create',0)
 const f=run('a','open',86400001)
 assert.ok(f.xp>0&&f.at===86400001)
 const guest=run('b','join',86400002)
 assert.equal(guest.party.length,2);assert.equal(guest.xp,0)
})
test('offline host, patrol wave changes, one guest challenge and no duplicate push',()=>{
 const run=setup()
 const old={...a},atk=c.attack,hp=c.maxHP
 try{
  a.zone=0;a.passes74={0:5};a.crowns=[0]
  c.attack=1200;c.maxHP=15000
  run('a','create',0)
  const f=run('b','join',1)
  const later=run('b','sync',16001,f.seq+1)
  assert.equal(later.party[0].online,false)
  assert.ok(later.wave>f.wave)
  const target={zone:f.zone,wave:f.wave,pass:f.pass}
  const next=run('b','next',16002,later.seq+1,target)
  assert.equal(next.zone,f.zone+1)
  assert.equal(run('a','next',16003,2,target).zone,next.zone)
 }finally{Object.assign(a,old);delete a.passes74;delete a.crowns;c.attack=atk;c.maxHP=hp}
})
test('new configuration takes effect on next wave',()=>{
 const run=setup(),first=run('a','create',0),hp=c.maxHP
 try{
  c.maxHP=7777
  const mid=run('a','sync',1,first.seq+1,{refresh:true})
  assert.equal(mid.party[0].maxHP,hp)
  let v=mid
  for(let i=1;i<=25&&v.wave===mid.wave;i++)v=run('a','sync',i*5000,v.seq+1)
  assert.equal(v.party[0].maxHP,7777)
 }finally{c.maxHP=hp}
})
test('report counts only shared stage wins, including offline partner and final receipt',()=>{
 const run=setup(),old=[a.zone,c.attack,c.maxHP]
 try{
  a.zone=0;c.attack=1200;c.maxHP=15000
  let host=run('a','create',0)
  host=run('a','sync',14000,host.seq+1)
  assert.equal(host.teamClears28,0)
  let guest=run('b','join',14001)
  assert.equal(guest.teamClears28,0)
  assert.equal(guest.push,false)
  for(let i=1;i<=20;i++){
   const t=14001+5000*i
   if(!guest.push&&guest.pass<5)guest=run('b','push',t-4999,guest.seq+1,{zone:guest.zone,wave:guest.wave,pass:guest.pass})
   guest=run('b','sync',t,guest.seq+1)
  }
  assert.equal(guest.party[0].online,false)
  assert.equal(guest.teamClears28,5)
  assert.equal(guest.pass,5)
  const last=run('b','leave',114002,guest.seq+1)
  assert.equal(last.teamClears28,5)
  assert.equal(run('a','open',2000000).teamClears28,5)
  assert.equal(run('a','open',3000000).teamClears28,5)
 }finally{[a.zone,c.attack,c.maxHP]=old}
})
test('online guest may advance and a simultaneous host action cannot skip a zone',()=>{
 const run=setup(),saved=structuredClone(a)
 try{
  a.zone=0;a.passes74={0:5};a.crowns=[0]
  const host=run('a','create',0),f=run('b','join',1)
  assert.ok(f.party.every(p=>p.online))
  const target={zone:f.zone,wave:f.wave,pass:f.pass}
  const next=run('b','next',2,f.seq+1,target)
  assert.equal(next.zone,f.zone+1)
  assert.equal(run('a','next',2,host.seq+1,target).zone,next.zone)
 }finally{delete a.passes74;delete a.crowns;Object.assign(a,saved)}
})
test('隔夜八小時只由隊友喚醒，離線者卡片與重登入帳一致',()=>{
 const run=setup()
 run('a','create',0)
 const guest=run('b','join',1)
 const now=8*3600000
 const leader=run('a','open',now)
 const other=leader.party.find(p=>!p.self)
 assert.ok(other.earned32>0&&!other.online)
 const back=run('b','open',now)
 assert.equal(other.xp32,a.xp+back.xp)
 assert.equal(delta(guest,back).xp,other.earned32)
 assert.equal(delta(back,run('b','open',now)).xp,0)
})
test('僅一人連線八小時，兩張卡的收益與本人結算相符',()=>{
 const run=setup()
 let leader=run('a','create',0)
 run('b','join',1)
 for(let t=12000;t<=28800000;t+=12000)leader=run('a','sync',t,leader.seq+1)
 const other=leader.party.find(p=>!p.self)
 const back=run('b','open',28800000)
 assert.ok(other.earned32>0)
 assert.equal(other.earned32,back.xp)
 assert.equal(other.xp32,a.xp+back.xp)
 assert.equal(leader.party.find(p=>p.self).earned32,leader.xp)
})
test('old receipt permits cloud play only after personal settlement',()=>{
 const allowed=x=>buildFromRecord('a',{...record,state:JSON.stringify({...a,pendingSettlement:[x]})},c).allowed
 const entry={key:'prior',claim248:{key:'prior',xp:1,g:2,n:0,sand:0,seq:0}}
 assert.equal(allowed(entry),false)
 assert.equal(allowed({...entry,confirmed:true}),true)
 assert.equal(allowed({...entry,confirmed:true,key:'another'}),false)
 assert.equal(allowed({confirmed:true}),false)
})
test('guest can close without host and both recover receipts',()=>{
 const run=setup();run('a','create',0)
 const b=run('b','join',1)
 const receipt=run('b','leave',60000,b.seq+1)
 assert.ok(receipt.closed)
 assert.deepEqual(run('b','open',61000),receipt)
 assert.ok(run('a','open',62000).closed)
})

test('manual challenge only, one victory per press, either partner can retreat',()=>{
 const run=setup(),saved=[a.zone,c.attack,c.maxHP]
 try{
  a.zone=0;c.attack=1200;c.maxHP=15000
  const host=run('a','create',0),g=run('b','join',1)
  assert.equal(host.push,false);assert.equal(g.push,false)
  const target=v=>({zone:v.zone,pass:v.pass,wave:v.wave})
  const f=run('a','push',2,host.seq+1,target(g))
  assert.equal(f.fight.slot,1)
  const back=run('b','retreat',3,g.seq+1,target(f))
  assert.equal(back.fight.slot,0);assert.equal(back.pass,0)
  const again=run('b','push',4,back.seq+1,target(back))
  const done=run('b','sync',60004,again.seq+1)
  assert.equal(done.pass,1);assert.equal(done.push,false);assert.equal(done.fight.slot,0)
  assert.equal(run('a','open',90000).pass,1)
 }finally{[a.zone,c.attack,c.maxHP]=saved}
})

test('巡邏、小關每秒同步，領地王每 800ms 同步',()=>{
 assert.deepEqual([0,1,2,3,4,5,6].map(cadence35),[1000,1000,1000,1000,1000,1000,800])
})
test('停止輪詢後恢復可取回離線收益，重讀不重複領取',()=>{
 const run=setup(),a=run('a','create',0)
 run('b','join',1)
 const after=run('a','open',1800000)
 assert.ok(after.xp>a.xp&&after.stones>a.stones&&after.drops>=a.drops&&Object.entries(after.books33).some(([k,n])=>/^(normal|elite|elder|king):/.test(k)&&n>0))
 assert.equal(after.pass,a.pass)
 assert.deepEqual(delta(after,run('a','open',1800000)),{xp:0,stones:0,items:[]})
})
test('雙人離線26分鐘，重新開啟後報酬可讀取且重送不重複',()=>{
 const run=setup(),first=run('a','create',0)
 const guest=run('b','join',1)
 const back=run('a','open',26*60*1000)
 const team=run('b','open',26*60*1000)
 const res=delta(first,back),other=delta(guest,team)
 assert.ok(res.xp>0&&res.stones>0)
 assert.ok(other.xp>0&&other.stones>0)
 assert.deepEqual(delta(back,run('a','open',26*60*1000)),{xp:0,stones:0,items:[]})
 console.log('26-minute isolated receipt: host XP',res.xp,'stones',res.stones,'guest XP',other.xp,'stones',other.stones)
})
