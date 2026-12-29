import {test} from 'node:test'
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {command,buildFromRecord,tables} from './cloud-core.mjs'
const code='0123456789ab0123456789ab'
const a={base248:9,created:true,room248:'',xp:11563,name:'雲無涯',gender188:'男',race:0,zone:2,form49:31,items:[{id:'private-1',v:37,slot:0,weaponSchool:'琴法'}],worn:{0:'private-1'},moves:[38,2,-1,-1],slots:[-1,-1,-1],knownBooks:[0],pet:2,pets:{2:true}}
const c={revision:9,unlocked:[2,38],maxHP:800,maxMP:130,attack:102,agility:13,strength:9,root:1,mind:5,wisdom:4,magic:0,mods:{},stages:{0:2}}
const record={state:JSON.stringify(a),schema:248,revision:9,roomId:''}
const actor=buildFromRecord('A',record,c)
import {official} from './cloud-core.mjs'
import {delta} from './adventure25.mjs'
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
test('shared room, simultaneous sync, offline close and lost response replay',()=>{
 const run=setup(),first=run('a','create',0),b=run('b','join',1)
 assert.equal(b.party.length,2)
 const x=run('a','sync',5000,first.seq+1)
 const y=run('b','sync',5000,b.seq+1)
 assert.equal(x.wave,y.wave);assert.deepEqual(x.fight,y.fight)
 assert.throws(()=>run('b','sync',5001,b.seq+1))
 assert.throws(()=>run('b','push',5002,y.seq+1,{zone:y.zone,wave:y.wave}))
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
