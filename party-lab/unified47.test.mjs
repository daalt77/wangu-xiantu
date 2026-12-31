import test from 'node:test'
import assert from 'node:assert/strict'
import {bossRes47,resisted47,tick44,schedulePoison47,add44,pulsePoison47} from './dot44.mjs'
import {foeDefense37,guardedDamage42} from './rules37.mjs'
import {resist47} from './elements47.mjs'
test('敵我抗性、穿透及上下限',()=>{
 for(const [base,loss,pen,out] of [[40,10,20,900],[120,20,10,250],[5,70,100,2000],[20,40,0,1200]]){
  assert.equal(foeDefense37(1000,base,loss/100,pen),out)
  assert.equal(resisted47(1000,base-loss-pen,0,1,1,false),out)
  assert.equal(Math.round(1000*(1-resist47(base,loss,pen)/100)),out)
 }
 assert.equal(guardedDamage42(resisted47(1000,75,38,1,1,true)),50)
})
test('王的護體和護衛轉成抗性，只結算一次',()=>{
 const b={traits:[10,22],pulses:1,cast:10}
 assert.equal(bossRes47(b,true,0,1),115)
 assert.equal(tick44('bleed',{values:[1000]},{max:0,hp:1e4,monster:{def:200},b,guards47:1,shred:0}).damage,250)
})
test('腐化多一秒，異步毒層不互相延長',()=>{
 const d={values:[]}
 for(let n=0;n<2;n++){add44(d,'poison',15,1,100,0);schedulePoison47(d,0,0,n)}
 assert.deepEqual([1,2,3,4,5].map(t=>pulsePoison47(d,t*1000,{hp:1e5})),[200,200,200,100,0])
})
import {venomBurst46} from './path44.mjs'
test('毒爆依來源減抗，套用限時抗性，保留冷卻',()=>{
 const e={poisonLoss47:20},d={cap:2,values:[100,200],cut47:[0,10]},ctx={monster:{poisonRes47:20},bonus47:30}
 assert.equal(venomBurst46(e,d,0,ctx),690)
 assert.equal(venomBurst46(e,d,4999,ctx),0)
})
