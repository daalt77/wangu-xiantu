import {test} from 'node:test'
import assert from 'node:assert/strict'
import {rules47,signature46,trigger47,conditions47} from './path44.mjs'
import {maxZone47} from './room.mjs'
import {realm} from './encounter.mjs'
test('115 independent conditions and effect sets, ignoring magnitude and ordering',()=>{
 const rows=Object.values(rules47)
 for(const key of [s=>s.name,s=>s.when+[...s.keys].sort().join('')])assert.equal(new Set(rows.map(key)).size,115)
 for(const r of rows){
  assert.ok(conditions47[r.when])
  const s=signature46(r.id,0),p={}
  const run=()=>trigger47(s,p,r.when==='健'?51:50,100,r.when==='盈'?51:50,100,r.when==='盾'?1:0,true,r.when==='群'?2:1,true)
  const first=r.when==='三'?3:r.when==='雙'?2:1
  for(let i=1;i<first;i++)assert.deepEqual(run(),{})
  assert.equal(run(),s)
  if('初雙三'.includes(r.when))assert.deepEqual(run(),{})
 }
})
test('lower realm limits the party to one higher realm at every boundary',()=>{
 for(let rank=0;rank<=10;rank++){
  const limit=maxZone47([{build:{rank:10}},{build:{rank}}])
  assert.equal(realm(limit),Math.min(rank+1,10))
  assert.ok(limit===112||realm(limit+1)>rank+1)
 }
})
import {step,nextWave,view} from './room.mjs'
test('cloud next cannot bypass the lower partner, then unlocks on rank up',()=>{
 let r=step(null,'a',{action:'create',seq:1},0,true)
 r=step(r,'b',{action:'join',seq:1},0,true)
 r.players[0].build.rank=5;r.players[1].build.rank=0
 for(const p of r.players)p.session=p.uid
 r.zone=24;r.pass=5;r.cleared=true
 nextWave(r)
 const next=seq=>step(r,'a',{action:'next',zone:24,pass:5,seq},0)
 assert.equal(view(r,'b').maxZone47,24)
 r=next(2)
 assert.equal(r.zone,24)
 assert.equal(r.cleared,true)
 r.players[1].build.rank=1
 r=next(3)
 assert.equal(r.zone,25)
 assert.equal(r.pass,0)
})
