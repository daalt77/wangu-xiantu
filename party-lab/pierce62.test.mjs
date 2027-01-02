import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {bossPierce62} from './rules37.mjs'
import {defend37} from './battle-effects.mjs'
test('單人與雙人破甲一致，保留原穿透、法術和無甲目標',()=>{
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8')
 assert.ok(html.includes(bossPierce62.toString()))
 for(const [slot,basic,skill] of [[0,0,0],[1,2,4],[5,2,4],[6,3,7]]){
  for(const name of ['','普攻','爪擊']){
   assert.equal(bossPierce62(slot,name,false,60,5),5+(name==='爪擊'?skill:basic))
   assert.equal(bossPierce62(slot,name,true,60,5),5)
   assert.equal(bossPierce62(slot,name,false,0),0)
   assert.equal(bossPierce62(slot,name,false,4,5),5)
  }
 }
})
test('雲端王物理直擊穿甲後仍可格擋',()=>{
 function hit(slot51,name,block=false){
 const p={build:{maxHP:2000,maxMP:10,physique:-1,gear:{mods:{}},guard37:{base:block?75:0,physical:60,limit:75,def:100,mp:0,hp:0,dodge:0}},time29:0,hp:2000,mp:10,shield:0,pets:[]}
 defend37({hp:2000,cell:0},p,1000,()=>.4,()=>{},name,Object.assign((e,d)=>d,{monster:()=>({slot51})}))
 return 2000-p.hp
 }
 assert.equal(hit(0,''),400)
 assert.equal(hit(3,''),420)
 assert.equal(hit(6,'普攻'),430)
 assert.equal(hit(6,'爪擊'),470)
 assert.equal(hit(6,'爪擊',true),94)
})
