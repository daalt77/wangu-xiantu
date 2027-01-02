import {lordGear44} from './encounter.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {basic79,shield79} from './lord77.mjs'
import {bossAim51,bossBreak51} from './rules37.mjs'
import rites from './rites.mjs'
test('lord accuracy and basic attack brackets',()=>{
 for(const [rank77,extra] of [0,0,10,10,15,15,15,5,5,5,5].entries()){
  assert.equal(bossAim51(6,{rank77,gear:lordGear44(rank77)}),(8+extra)/100)
  assert.equal(bossAim51(5,{rank77}),.01)
  assert.equal(basic79(rank77,'普攻'),rank77>=2&&rank77<=6?1.56:1)
  assert.equal(basic79(rank77,'普攻',true),rank77===10?1.15:basic79(rank77,'普攻'))
  assert.equal(basic79(rank77,'天火滅世'),1)
 }
 assert.equal(rites.find(r=>r[0]==='天火滅世')[2],2.8)
})
test('no extra damage beyond shields',()=>{
 assert.equal(shield79(100,1),100)
 assert.equal(shield79(100,2),130)
 assert.equal(shield79(130-65,2,true),50)
 for(let d=0;d<1000;d++)assert.equal(shield79(shield79(d,10),10,true),d)
})
test('lord aim and block penetration gain 5 points before existing caps',()=>{
 assert.equal(bossBreak51(6,{gear:lordGear44(0)}),10)
 assert.equal(bossBreak51(5,{}),2)
 assert.equal(bossAim51(6,{dex:2000,rank77:2}),.26)
 assert.equal(bossBreak51(6,{dex:2000}),23)
})
