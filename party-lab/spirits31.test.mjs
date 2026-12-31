import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {kit31,book31,spiritLevel,label31,pulse31} from './spirits31.mjs'
const item=(name,soul=30000)=>({q:'傳說',name,soul,spirit31:true})
test('79 種傳說與本機圖鑑、雲端使用相同規則',()=>{
 const text=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 const engine=readFileSync(new URL('spirits31.mjs',import.meta.url),'utf8').split('\nexport {')[0]
 assert.ok(text.includes(engine))
 const names=Array.from(text.matchAll(/\["(?:legend-\d+-\d+|vault-\d+)","([^"]+)"/g),m=>m[1])
 assert.equal(book31.size,79)
 assert.deepEqual(names,[...book31.keys()])
 for(const row of book31.values()){
  assert.equal(row.moves.length,3)
  for(const move of row.moves)assert.doesNotMatch(label31(move),/undefined|秒/)
  for(const [level,old] of [0,10,40,100,250,600].entries()){
   assert.equal(spiritLevel({soul:old}),level)
   const gear=item(row.name,[0,100,500,2000,8000,30000][level])
   assert.equal(spiritLevel(gear),level)
   assert.deepEqual(kit31([gear]).stats,{})
   assert.deepEqual(kit31([gear]).list,row.moves.slice(0,Math.max(0,level-2)).map(m=>[row.name,m]))
  }
 }
})
test('重複法寶僅取最高階，落雷每五次普攻一次，受到傷害與施招不計數',()=>{
 const k=kit31([item('引雷幡'),item('引雷幡',500)]),s={}
 assert.deepEqual(k.stats,{})
 for(let i=1;i<=15;i++){
  for(const type of ['hurt','act'])assert.equal(pulse31(k,s,{type},Math.random).one,0)
  const o=pulse31(k,s,{type:'act',basic:true},Math.random)
  assert.equal(o.one,i%5?0:50)
  assert.equal(o.all,i%5?0:40)
 }
})
test('紅蓮燈與歸潮珠獨立計數，施招十二次同時觸發',()=>{
 const k=kit31([item('紅蓮燈'),item('歸潮珠')]),s={}
 for(let i=1;i<=12;i++){
  const o=pulse31(k,s,{type:'act'},Math.random)
  assert.equal(o.status.includes('點燃'),i%3===0)
  assert.equal(o.groupHP||0,i%4?0:5.4)
 }
})
import {trigger31} from './hero.mjs'
test('引雷幡追擊合併原命中，群體保留雷光標記，完全抵銷不顯示',()=>{
 const p={hp:100,mp:20,shield:0,swings:0,build:{maxHP:100,maxMP:20,attack:100,kit31:kit31([item('引雷幡')])}}
 const targets=[0,1,2].map(cell=>({cell,hp:500}))
 for(let i=1;i<=5;i++){
  const ev={hits:[{cell:0,damage:10}]}
  trigger31(p,[p],targets,Math.random,(e,d)=>e.cell===2?0:d,ev,{type:'act',basic:true,attack:true,foe:targets[0]})
  assert.deepEqual(ev.hits,i<5?[{cell:0,damage:10}]:[{cell:0,damage:64,spirit31:'雷'},{cell:1,damage:24,spirit31:'雷'}])
 }
})
test('器靈自身護盾共用三秒冷卻，群盾獨立',()=>{
 const k=kit31([item('山岳甲'),item('玄山印')]),s={}
 const pulse=(now,type='格')=>pulse31(k,s,{type,now},()=>0)
 assert.equal(pulse(0).shield,7.2)
 assert.equal(pulse(1,'act').groupShield,7.2)
 assert.equal(pulse(2999).shield,0)
 assert.equal(pulse(3000).shield,7.2)
})
