import test from 'node:test'
import assert from 'node:assert/strict'
import {act,arts,sample,reset,profile} from './hero.mjs'
const targets=()=>Array.from({length:9},(_,cell)=>({cell,hp:100000}))
function cast(id,overrides={},state={}){
 const build=profile({...sample(0),moves:[id],unlocked:[id],...overrides})
 const p={build}
 reset(p)
 Object.assign(p,{swings:3},state)
 const enemies=targets()
 const event=act(p,[p],enemies,()=>.3)
 return {event,p,enemies}
}
test('all catalog rows resolve with finite resources and recorded damage',()=>{
 assert.equal(arts.size,264)
 for(const id of arts.keys()){
   const {event,p,enemies}=cast(id)
   assert.equal(event.id,id)
   assert.ok(Number.isFinite(p.hp)&&Number.isFinite(p.mp)&&p.mp>=0)
   assert.equal(event.hits.reduce((n,e)=>n+e.damage,0),enemies.reduce((n,e)=>n+100000-e.hp,0))
 }
})
test('rows, columns, focus, triple attack and empty hand',()=>{
 const cells=i=>cast(i).event.hits.map(h=>h.cell)
 assert.deepEqual(cells(281),[0,3,6])
 assert.deepEqual(cells(285),[0,1,2])
 assert.deepEqual(cells(306),[0])
 assert.equal(cells(247).length,27)
 assert.equal(cast(0,{weapon:null}).event.school,'拳法')
})
test('resource lock, seal and fast cast',()=>{
 const low=cast(38,{},{mp:0})
 assert.equal(low.event.id,0)
 assert.equal(low.p.mp,20)
 assert.equal(low.p.pos,0)
 assert.equal(cast(130,{},{hp:27}).event.id,0)
 assert.equal(cast(38,{},{sealed:true}).event.id,0)
 assert.equal(cast(38,{},{fast:true,swings:2}).event.id,38)
})
