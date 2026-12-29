import {test} from 'node:test'
import assert from 'node:assert/strict'
import {invite,decode,state,frame,checkpoint} from './field25.mjs'
const player=(name,zone)=>JSON.stringify({field:'F25-test',zone,build:{name,hp:650,attack:80,mp:100,weapon:'琴法',pets:[[1,1]]}})
const sample=()=>({owner:'A',guest:'B',joined:1000,key:'F25-test',builds:{A:player('雲無涯',4),B:player('屏東大蟒蛇',2)}})
const put=(r,id,mark)=>r.builds[id]=JSON.stringify({...JSON.parse(r.builds[id]),mark})
test('separate invitation format, reject accidental legacy codes and malformed records',()=>{
 assert.equal(decode(invite('456123')),'456123')
 assert.throws(()=>decode('123456'))
 assert.throws(()=>decode('X123456-00'))
 assert.throws(()=>state({...sample(),key:'old'},3000))
 const r=sample();delete r.guest
 assert.equal(state(r,8000).turn,undefined)
})
test('two simultaneous heartbeats do not add time and either phone can continue alone',()=>{
 const r=sample(),first=state(r,9000)
 assert.equal(first.zone,2)
 const go=frame(first),out=go(first.ms)
 for(const id of ['A','B'])put(r,id,checkpoint(first,out.v,out.result))
 assert.equal(state(r,10000).ms,9000)
 for(let t=17000;t<61000;t+=8000){
  const s=state(r,t),v=go(s.ms)
  put(r,'B',checkpoint(s,v.v,v.result))
  assert.equal(s.ms,t-1000)
  assert.deepEqual(frame(s)(s.ms),v)
 }
 assert.equal(state(r,3600000).ms,71000)
})
test('no advance after both leases expire and no duplicate next turn',()=>{
 const r=sample(),s=state(r,500000)
 assert.equal(s.ms,15000)
 const out=frame(s)(s.ms)
 assert.throws(()=>checkpoint(s,out.v,'',true))
 const done=frame(s)(480000)
 for(const id of ['A','B'])put(r,id,checkpoint(s,done.v,done.result,true))
 const t=state(r,501000)
 assert.equal(t.turn,2);assert.equal(t.ms,1000)
 assert.equal(t.zone,done.v.cleared?3:2)
})
