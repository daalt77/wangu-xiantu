import test from 'node:test'
import assert from 'node:assert/strict'
import {pulse31} from './spirits31.mjs'
test('independent item cooldowns at exact boundaries',()=>{
 const k={levels:{},stats:{蓄力:100},list:[['掣電靴','攻加速'],['星芒戒','王穿透'],['掣電靴','攻10蓄力'],['掣電靴','首雙蓄']]}
 const s={}
 function act(now,state=s){
 const o=pulse31(k,state,{type:'act',basic:true,boss:true,attack:true,now},()=>0)
 return [o.charge,state.fast,state.pierce]}
 assert.deepEqual(act(0),[3,3,30])
 assert.deepEqual(act(1999),[0,2,0])
 assert.deepEqual(act(2000),[1,1,0])
 assert.deepEqual(act(3000),[0,0,30])
 assert.deepEqual(act(5000),[1,3,0])
 assert.deepEqual(act(5000,{}),[3,3,30])
})
