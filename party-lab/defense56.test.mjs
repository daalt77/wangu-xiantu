import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {defend37} from './battle-effects.mjs'
import {step,view} from './room.mjs'
import {realm,encounter} from './encounter.mjs'
const src=readFileSync(new URL('../index.html',import.meta.url),'utf8')
test('格擋全吸收與部分扣血的提示不同',()=>{
 for(const shield of [0,100]){
  const p={hp:500,mp:0,ward:true,shield,build:{maxHP:500,maxMP:100,guard37:{base:0,def:100,hp:0,mp:0,physical:0}}}
  const hits=[]
  defend37({cell:4,hp:500},p,100,()=>.9,e=>hits.push(e))
  assert.equal(hits.find(x=>x.guard37).zero56,shield>0)
  assert.equal(p.hp,shield?500:480)
 }
})
test('格擋文字標在受擊角色，減少動態模式仍顯示',()=>{
 const nodes=[],doc={body:{append:n=>nodes.push(n)},createElement:()=>({style:{},animate:()=>({})})}
 const f=Function('document','matchMedia','D','current',src.slice(src.indexOf('function pulse37('),src.indexOf('function tankMark37('))+';return pulse37')(doc,()=>({matches:true}),{},false)
 f({offsetWidth:100,getBoundingClientRect:()=>({left:200,width:100,top:300,height:200})},null,true,true)
 assert.equal(nodes[0].textContent,'格擋 0')
 assert.match(nodes[0].style.cssText,/left:250px;.*24px/)
})
test('隊員順序不影響快攻和一般蓄力',()=>{
 let r=step(null,'a',{seq:1,action:'create'},0,true)
 r=step(r,'b',{seq:1,action:'join'},0,true)
 Object.assign(r.players[0],{swings:1,fast:true})
 Object.assign(r.players[1],{swings:2,fast:false})
 for(const uid of ['a','b'])assert.deepEqual(view(r,uid).party.map(p=>[p.swings,p.goal56]),[[1,2],[2,3]])
})
test('同境與跨境小關王加強，護衛與領地王維持原值',()=>{
 for(const duo of [true,false])for(const z of [1,15,32,68,93]){
  const r=realm(z),wave=(s,k)=>encounter(z,s,k,duo,0,0).enemies
  for(let s=1;s<=5;s++){
   const a=wave(s,r),b=wave(s,r+1)
   assert.equal(a[0].max,Math.round(b[0].max*1.12))
   assert.equal(a[0].force,b[0].force*1.06)
   assert.deepEqual(a.slice(1),b.slice(1))
   if(r)assert.deepEqual(a,wave(s,r-1))
  }
  assert.deepEqual(wave(6,r),wave(6,r+1))
 }
})
