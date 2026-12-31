import {test} from 'node:test'
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {command,buildFromRecord,tables} from './cloud-core.mjs'
const code='0123456789ab0123456789ab'
const a={crowns:[0,1],base248:9,created:true,room248:'',xp:11563,name:'雲無涯',gender188:'男',race:0,zone:2,form49:31,items:[{id:'private-1',v:37,slot:0,weaponSchool:'琴法'}],worn:{0:'private-1'},moves:[38,2,-1,-1],slots:[-1,-1,-1],knownBooks:[0],pet:2,pets:{2:true}}
const c={revision:9,unlocked:[2,38],maxHP:800,maxMP:130,attack:102,agility:13,strength:9,root:1,mind:5,wisdom:4,magic:0,mods:{},stages:{0:2}}
const record={state:JSON.stringify(a),schema:248,revision:9,roomId:''}
const actor=buildFromRecord('A',record,c)
function db(){
 const store=new DatabaseSync(':memory:')
 const sql={exec:(q,...args)=>({toArray:((rows)=>()=>rows)(store.prepare(q).all(...args))})}
 tables(sql)
 return (uid,action,seq,t,kit=actor,id=code)=>command(sql,uid,{action,seq,code:id},kit,t,()=>code)
}
test('revision-bound gear, physique and pet in a private projection',()=>{
 assert.throws(()=>buildFromRecord('A',record,{...c,revision:8}))
 assert.equal(actor.build.gear.attack,37)
 assert.equal(actor.build.physique,31)
 assert.equal(actor.zone,3)
 assert.deepEqual(actor.build.companions,[2])
 assert.ok(!JSON.stringify(actor).includes('private-1'))
})
test('one membership, invitation, replay, offline and unilateral leave',()=>{
 const run=db()
 const first=run('A','create',1,0)
 assert.equal(first.seq,2)
 assert.equal(first.zone,3)
 assert.throws(()=>run('A','create',1,100))
 assert.throws(()=>run('B','join',1,200,actor,'a'.repeat(24)))
 const pair=run('B','join',1,1000)
 assert.equal(pair.party.length,2)
 assert.throws(()=>run('C','join',1,1000))
 const one=run('A','sync',3,5000)
 const two=run('B','sync',2,5000)
 assert.equal(one.hp,two.hp)
 assert.throws(()=>run('A','sync',3,5000))
 const late=run('B','sync',3,3600000)
 assert.ok(late.xp>two.xp)
 assert.equal(late.party[0].online,false)
 assert.equal(run('A','open',0,3600000).xp,late.xp)
 assert.ok(run('B','leave',4,3600001).closed)
 assert.ok(run('A','open',0,3600002).empty)
})
