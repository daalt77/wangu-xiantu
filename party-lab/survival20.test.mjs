import test from 'node:test'
import assert from 'node:assert/strict'
import {grove44,wind44,wardAbsorb44,wardLeft44,fireHeal44} from './path44.mjs'
import {add44,tick44} from './dot44.mjs'
test('焚生暫停與重啟',()=>{
 const p={}
 assert.equal(grove44(369,1000,8,0,p),null)
 assert.equal(grove44(449,1000,8,0,p),null)
 assert.equal(grove44(450,1000,8,0,p).cost,20)
 assert.equal(grove44(370,1000,8,0,p).damage,780)
})
test('風影護盾刷新、上限、扣除與消失',()=>{
 const p={}
 assert.equal(wind44(p,1000,0,950),970)
 assert.equal(wind44(p,1000,0,999),1000)
 for(let i=1;i<=6;i++)wind44(p,1000,i)
 assert.equal(wardLeft44(p,5005),250)
 assert.equal(wardAbsorb44(p,90,5005),0)
 assert.equal(wardAbsorb44(p,90,5006),90)
})
test('純陽治療按實傷，滾動一秒上限且不可復活',()=>{
 const p={}
 assert.equal(fireHeal44(p,0,1000,100,1000),40)
 assert.equal(fireHeal44(p,999,2000,100,1000),20)
 assert.equal(fireHeal44(p,1000,2000,100,1000),40)
 assert.equal(fireHeal44(p,2000,2000,0,1000),0)
 const d={values:[]}
 for(const i of [0,1])add44(d,'fire',2,1,100,17,i)
 add44(d,'fire',2,1,200,17,1)
 assert.deepEqual(d.owners44,[1,1])
 tick44('fire',d,{hp:70,max:100,realm:0,shred:0})
 assert.equal(d.pureLoss44,70)
})
