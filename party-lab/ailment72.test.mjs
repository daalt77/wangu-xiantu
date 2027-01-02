import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {ailment72,bonus72} from './ailment72.mjs'
import {onHit} from './battle-effects.mjs'
import {arts} from './hero.mjs'
import {foeApply74} from './foe74.mjs'
import {cast29} from './beast29.mjs'
import {encounter,realm,depth} from './encounter.mjs'
import {teamHealth37} from './rules37.mjs'
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
test('solo and team share additive roll, no chance from mind alone',()=>{
 assert.ok(read('../index.html').includes(read('ailment72.mjs').replaceAll('export ','')))
 assert.equal(ailment72(()=>0,.35,0),false)
 assert.equal(ailment72(()=>.999,.35,.45,.3),true)
 assert.equal(bonus72({mind:300}),.175)
 for(const roll of [.6499,.6501]){
 const e={hp:999},c={status42:.60,venom45:1,venomChance46:.30,rates42:{1:{dart:20}}}
 let calls=0
 onHit(c,arts.get(1),e,100,()=>{calls++;return roll})
 assert.equal(calls,1);assert.equal(e.dots?.poison.values.length||0,roll<.65?1:0)
 }
})
test('native monster statuses bypass proc roll but respect immunity',()=>{
 for(const [title,key] of [['星斑蛛','poison'],['野狼','bleed'],['火狐','fire'],['雷獸','volt44']]){
 const p={}
 const run=immune=>foeApply74(p,title,'普攻',100,0,()=>.999,0,immune)
 run(true);assert.ok(!p.foe74);run(false);assert.ok(p.foe74[key])
 }
})
test('pet poison guaranteed, pet explicit shock chance adds mind once',()=>{
 for(const id of [19,3]){
 let count=0
 cast29({id,l:0,foes:[{}],alive:()=>true,party:[],p:{},now:0,rng:()=>.39,statusBonus:.1,hit(){},dot:(e,k)=>{if(k==='poison')count++},status:(e,k)=>{if(k==='shock')count++}})
 assert.ok(count>0)
 }
})
test('112 zones, solo and duo, +75% after original guard rounding',()=>{
 for(let z=1;z<=112;z++)for(const paired of [false,true]){
 const r=realm(z),d=depth(z,6),growth=(1+.43*d+.018*d*d)*Math.sqrt(Math.min(1,.42+.15*r+.09*(d-r)))
 const old=Math.round(294*growth*teamHealth37(paired,6)*(r>=1?1.25:1))
 const guards=encounter(z,6,r,paired,2,5).enemies.slice(1)
 assert.equal(guards.length,4)
 for(const e of guards)assert.equal(e.hp,Math.round(old*1.75))
 }
})
