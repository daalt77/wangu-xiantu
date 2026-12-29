import {test} from 'node:test'
import assert from 'node:assert/strict'
import {trial,pair} from './online21.mjs'
const host={id:crypto.randomUUID(),room:'roomA',at:1000,until:901000,zone:1,build:{name:'雲無涯',hp:680,mp:150,attack:95,weapon:'琴法',moves:[38],skills:[[38,3]],pets:[[3,1]],rank:1}}
const guest={...host,id:crypto.randomUUID(),offer:host.id,at:5000,until:905000,build:{name:'屏東大蟒蛇',hp:634,mp:120,attack:100,weapon:'劍法',pets:[[2,1]],moves:[2],skills:[[2,1]]}}
test('room, invitation, acceptance and expiry',()=>{
 const s={tickets:[host,guest],key:'roomA',now:5000}
 assert.equal(pair(s).length,2)
 assert.deepEqual(pair({...s,key:'roomB'}),[])
 assert.deepEqual(pair({...s,now:901000}),[])
 assert.deepEqual(pair({...s,tickets:[host,{...guest,offer:'previous'}]}),[host])
 assert.deepEqual(pair({...s,tickets:[null,guest]}),[])
})
test('late open, background and re-entry match both cards and rewards',()=>{
 const before=structuredClone([host,guest])
 const a=trial(host,guest),b=trial(...structuredClone(before))
 assert.equal(a(5000).delay,2)
 for(let t=7000;t<=23000;t+=1000)a(t)
 assert.deepEqual(a(23000),b(23000))
 assert.deepEqual(b(23000).v.party.map(p=>p.identity.name),['雲無涯','屏東大蟒蛇'])
 for(let t=24000;t<60000;t+=1000)b(t)
 assert.deepEqual(a(65000),b(65000))
 assert.deepEqual(a(500000),trial(host,guest)(500000))
 assert.deepEqual([host,guest],before)
})
test('all territories, direct boss and push modes finish with finite totals',()=>{
 for(let zone=1;zone<=112;zone++)for(const boss of [true,false]){
 const run=trial({...host,zone,boss},guest)
 assert.equal(run(7000).v.fight.slot,boss?6:1)
 const {result,proof}=run(500000)
 assert.ok(result)
 assert.doesNotMatch(proof,/NaN|undefined|Infinity/)
 }
})
test('strong party advances through five waves and defeats wolf',()=>{
 const strong=p=>({...p,build:{...p.build,hp:100000,attack:50000}})
 const end=trial(strong(host),strong(guest))(500000)
 assert.equal(end.result,'討伐成功')
 assert.equal(end.v.pass,5)
 assert.ok(end.v.xp>0)
})
