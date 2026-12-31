import test from 'node:test'
import assert from 'node:assert/strict'
import {grove44} from './path44.mjs'
test('grove additive fire and wood with unchanged cost and pause',()=>{
 const p={}
 assert.equal(grove44(800,1000,8,0,p,25).damage,975)
 assert.deepEqual(grove44(800,1000,8,20,p,30),{cost:20,damage:1170})
 assert.equal(grove44(369,1000,8,20,p,30),null)
 assert.equal(grove44(449,1000,8,20,p,30),null)
 assert.equal(grove44(450,1000,8,20,p,30).damage,1170)
})
