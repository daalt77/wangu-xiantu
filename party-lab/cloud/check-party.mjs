// Build-only integration check. No production bindings or network credentials.
import {friends33,friendTables,friendJoin33} from '../friends33.mjs'
import {DatabaseSync} from 'node:sqlite'
import {official,tables} from '../cloud-core.mjs'
import {buildFromRecord} from '../cloud-core.mjs'
import assert from 'node:assert/strict'
const a={base248:9,created:true,room248:'',xp:11563,name:'雲無涯',gender188:'男',race:0,zone:2,form49:31,items:[{id:'private-1',v:37,slot:0,weaponSchool:'琴法'}],worn:{0:'private-1'},moves:[38,2,-1,-1],slots:[-1,-1,-1],knownBooks:[0],pet:2,pets:{2:true}}
a.items.push({id:'bell-1',slot:5,q:'傳說',name:'引雷幡',spirit31:true,soul:30000},{id:'bell-2',slot:5,q:'傳說',name:'紅蓮燈',spirit31:true,soul:500})
a.worn[5]='bell-1'
a.worn[6]='bell-2'
const c={revision:9,unlocked:[2,38],maxHP:800,maxMP:130,attack:102,agility:13,strength:9,root:1,mind:5,wisdom:4,magic:0,mods:{},stages:{0:2}}
const record={state:JSON.stringify(a),schema:248,revision:9,roomId:''}
const dense60=Object.fromEntries(Array.from({length:64},(_,i)=>["stat"+i,1]))
assert.ok(buildFromRecord("a",record,{...c,mods:dense60}))
assert.throws(()=>buildFromRecord("a",record,{...c,mods:{...dense60,overflow:1}}),/invalid/)
const equipped66=structuredClone(a)
Object.assign(equipped66.items[0],{name:'九曜琴',q:'傳說'})
const build66=()=>buildFromRecord('a',{...record,state:JSON.stringify(equipped66)},c)
assert.equal(build66().build.legend66,'九曜琴')
delete equipped66.worn[0]
assert.equal(build66().build.legend66,undefined)
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){
 const rows=db.prepare(q).all(...args)
 return {toArray:()=>rows}
}}
tables(sql)
friendTables(sql)
let now=1000
async function run(uid,action,prev){
 const session=uid.repeat(36)
 const state=JSON.stringify({...a,items:uid==='a'?equipped66.items:a.items,knownBooks:[0,1,2,3],master:uid==='a'?0:1,support:uid==='a'?[2,3]:[2,null],name:uid==='a'?'甲仙':'乙仙',adventure25:{session},evo29:{2:uid==='a'?2:1}})
 const kit=prev&&action!=='join'?null:buildFromRecord(uid,{...record,state},c)
 const input={action,snapshot46:action==='sync',session,wave:prev?.wave,pass:prev?.pass,zone:prev?.zone,code:prev?.code,seq:(prev?.seq||0)+1}
 const v=JSON.parse(JSON.stringify(official(sql,uid,input,kit,now,()=> '0123456789ab0123456789ab')))
 assert.ok(!v.error,action+' '+v.error)
 return v
}
try{
 const x=await run('a','create')
 const social=(u,op,tag)=>friends33(sql,u,{op,tag,profile:{name:u,map:2,rank:0,power:300}},now,()=>u.repeat(16))
 const aTag=social('a','sync').tag,bTag=social('b','sync').tag
 social('a','add',bTag);social('b','accept',aTag)
 assert.ok(social('a','invite',bTag).list[0].sent)
 const y=await run('b','join',{code:friendJoin33(sql,'b',aTag,now),seq:0})
 const [u,v]=await Promise.all([run('a','open',x),run('b','open',y)])
 for(const view of [u,v]){
  assert.equal(view.code,x.code)
  assert.deepEqual(view.party.map(p=>p.legend66).filter(Boolean),['九曜琴'])
  assert.deepEqual(view.party.map(p=>p.pets[0].stage29).sort(),[1,2])
  assert.equal(view.party.filter(p=>p.self).length,1)
 }
 assert.equal(x.push,false);assert.equal(v.push,false)
 const challenge=await run('b','push',v)
 assert.equal(challenge.fight.slot,v.pass+1)
 const observed=await run('a','open',u)
 assert.equal(observed.wave,challenge.wave)
 const back=await run('a','retreat',observed)
 assert.equal(back.fight.slot,0);assert.equal(back.pass,v.pass)
 now+=12000
 let next=await run('b','sync',challenge)
 assert.equal(next.push,false)
 assert.ok(next.seq>v.seq)
 const replay46=await run('b','sync',challenge)
 assert.equal(replay46.resynced46,true)
 delete replay46.resynced46
 assert.deepEqual(replay46,next)
 await assert.rejects(run('b','push',challenge),/reopen/)
 for(let i=0;i<5&&!next.training31["bell-1"];i++){now+=12000;next=await run("b","sync",next)}
 assert.ok(next.training31['bell-1']>0)
 assert.ok(Object.values(next.books33).reduce((x,y)=>x+y,0)>0)
 assert.equal(next.training31['bell-2'],next.training31['bell-1'])
 assert.ok((await run('b','leave',next)).closed)
 const receipt=await run('a','open',u)
 assert.ok(receipt.closed)
 assert.equal(social('a','sync').list[0].state,'friend')
 assert.equal(social('b','sync').list[0].incoming,false)
 assert.deepEqual(receipt.books33,next.books33)
 const victories=Object.values(next.books33).reduce((x,y)=>x+y,0)
 assert.deepEqual(next.study40,{1:victories,2:victories})
 assert.deepEqual(receipt.study40,{0:victories,2:victories,3:victories})
 assert.deepEqual((await run('b','open',next)).study40,next.study40)
 console.log('Study per member, primary and supports, no inheritance or replay',victories)
 assert.deepEqual(await run('a','open',u),receipt)
 console.log('OK: two players, evolved pets, reconnect, guest sync, close and replay')
}finally{db.close()}
