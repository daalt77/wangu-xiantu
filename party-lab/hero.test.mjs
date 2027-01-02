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
 assert.equal(arts.size,304)
 for(const id of arts.keys()){
   const {event,p,enemies}=cast(id,{maxMP:10000})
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
 assert.equal(cast(307,{single30:true,maxMP:150}).event.hits.length,9)
 assert.equal(cast(307,{maxMP:149}).event.id,0)
 assert.equal(cells(247).length,27)
 assert.equal(cast(0,{weapon:null}).event.school,'拳法')
})
test('resource lock, seal and fast cast',()=>{
 const low=cast(38,{},{mp:0})
 assert.equal(low.event.id,0)
 assert.equal(low.p.mp,Math.round(low.p.build.maxMP*.08))
 assert.equal(low.p.pos,0)
 assert.equal(cast(130,{},{hp:27}).event.id,0)
 assert.equal(cast(38,{},{sealed:true}).event.id,0)
 assert.equal(cast(38,{},{fast:true,swings:2}).event.id,38)
})
test('傳承可把全體集中至一人加成50%，原本集中的招式不重複翻倍',()=>{
 const normal=cast(1).event.hits,focus=cast(1,{single30:true}).event.hits
 assert.equal(normal.length,9)
 assert.equal(focus.length,1)
 assert.ok(Math.abs(focus[0].damage-normal[0].damage*1.5)<=1)
 assert.deepEqual(cast(306,{single30:true}).event.hits,cast(306).event.hits)
})
test('春生通用於治療招式，傳說專屬只加青木回春，混穿不重複',()=>{
 for(const id of [3,10,12,26,133]){
  const hp=mods=>cast(id,{gear:{mods}},{hp:50}).p.hp
  assert.equal(hp({heal:12})-hp({}),12)
  assert.equal(hp({heal:12,jadeHeal30:24})-hp({}),id===3?36:12)
 }
 assert.equal(cast(3,{gear:{mods:{heal:12}}},{hp:570}).p.hp,574)
})
test('double mana after discounts and preserve blood cost',()=>{
 const n=arts.get(38).cost
 assert.ok(n>0)
 assert.equal(cast(38,{},{mp:2*n-1}).event.id,0)
 assert.equal(cast(38,{},{mp:2*n}).event.id,38)
 assert.equal(cast(38,{frugal:true},{mp:2*Math.ceil(n*.8)}).event.id,38)
 assert.equal(cast(130,{},{hp:28,mp:0}).event.id,130)
})
