import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import {idle} from './room.mjs'
const src=path=>readFileSync(new URL(path,import.meta.url),'utf8')
const html=src('../index.html'),room=src('room.mjs')
const blank=()=>({session:'s',drops:0,xp:0,stones:0,xpDust:0,goldDust:0,lootDust:0})
test('ordinary patrol: identical offline pace, independent sand and coupled gear/pet',t=>{
 const start='function observePatrol41('
 assert.equal(html.slice(html.indexOf(start),html.indexOf('function idleLoot41(')),room.slice(room.indexOf(start),room.indexOf('export function idle(')))
 const p=blank(),data={zone:1},log=[]
 const rolls=()=>[.009,.01,.5,.5,.5,.5,.0799,.4,.5,.5,.5,.5,.5,.08]
 const a=rolls(),b=rolls()
 t.mock.method(Math,'random',()=>a.shift())
 const ctx={data,R:()=>b.shift(),rareRate:.0001,weapon:()=>1,receive:()=>log.push('gear'),recent33(){},rollPet29:r=>log.push(r),manualRoll33:k=>log.push(k)}
 vm.runInNewContext(html.slice(html.indexOf(start),html.indexOf('function tick242(')),ctx)
 for(const s of [p,data]){
  ctx.observePatrol41(s,1,7500,true)
  ctx.observePatrol41(s,1,7500,false)
 }
 for(const ms of [15000,25000]){
  idle({players:[p],zone:1,pass:0},ms);ctx.idleLoot41(ms/1000)
 }
 assert.deepEqual(log,['normal',.25,'gear','normal'])
 assert.equal(p.books33['normal:0'],2);assert.equal(p.sand30,3);assert.equal(data.mat,3)
 assert.equal(p.drops,1);assert.equal(p.loot['1-0'],1);assert.equal(a.length+b.length,0)
})
test('cold start and no wins',()=>{
 const p=blank(),r={players:[p],zone:1,pass:0}
 idle(r,60000);assert.equal(p.books33['normal:0'],1)
 p.pace41={z:1,rows:[[15000,0]]}
 idle(r,60000);assert.equal(p.books33['normal:0'],1)
})
