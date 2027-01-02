import test from 'node:test'
import assert from 'node:assert/strict'
import {monster44} from './control44.mjs'
import {realm} from './encounter.mjs'
import {defend37} from './battle-effects.mjs'
test('穿透依王本身境界，巡遊、精英、小王及護衛不繼承',()=>{
 for(let z=1;z<=112;z++){
  const rank=realm(z)
  for(const [slot,k] of [[0,0],[1,0],[5,0],[6,0],[6,1]]){
   const value=monster44(z,rank,slot,false,k,5,'王')
   assert.equal(value.pen47,slot===6&&!k&&rank>=7?[5,8,12,15][rank-7]:0)
   if(slot===6&&!k&&rank>=7)assert.equal(value.poisonRes47,(2*rank+9)*1.05)
  }
 }
})
test('至尊領地王的物理與元素穿透只各結算一次',()=>{
 const g={base:0,limit:75,dodge:0,spell:0,physical:25}
 for(const name of ['普攻','天火滅世'])for(const pen47 of [0,15]){
  const p={hp:10000,mp:0,build:{maxHP:10000,maxMP:50,guard37:g,res47:{火:25}},pets:[]}
  defend37({hp:10000},p,1000,()=>.99,()=>{},name,{monster:()=>({pen47})})
  assert.equal(p.hp,10000-750-10*pen47)
 }
})
