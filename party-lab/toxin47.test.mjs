import test from 'node:test'
import assert from 'node:assert/strict'
import {resisted47,schedulePoison47,pulsePoison47,effectivePoison47,value44,add44,agePoison47,tick44} from './dot44.mjs'
import {directGuard47} from './path44.mjs'
test('毒抗與各層各自到期',()=>{
 const d={values:[]},x={hp:5000,max:5000,monster:{allRes47:70,poisonRes47:30},shield:1000}
 add44(d,'poison',15,1,value44('poison',1000,7),0)
 assert.equal(tick44('poison',d,x).damage,210)
 assert.equal(tick44('poison',d,{...x,poisonLoss47:20}).damage,270)
 agePoison47(d);agePoison47(d);add44(d,'poison',15,1,100,0)
 assert.equal(agePoison47(d),2);assert.deepEqual(d.values,[100])
 assert.equal(agePoison47(d),1);assert.equal(agePoison47(d),0)
})
test('低血與雷盾時限',()=>{
 assert.equal(resisted47(100,0,33,350,1000,false),85)
 assert.equal(resisted47(100,0,33,351,1000,false),100)
 assert.equal(resisted47(100,0,38,500,1000,true),92)
 assert.equal(resisted47(100,0,38,500,1000,false),100)
})
test('八系全抗與毒抗獨立，單人與隊友的毒抗消減分開',()=>{
 const x={max:1e5,hp:1e5,shield:1e5,monster:{allRes47:75,res47:{木:75}}}
 const d={values:[100,100],cut47:[0,10]}
 assert.equal(tick44('poison',d,x).damage,210)
 x.monster.poisonRes47=20
 assert.equal(tick44('poison',d,x).damage,170)
 x.poisonLoss47=20
 assert.equal(tick44('poison',d,x).damage,210)
 assert.equal(effectivePoison47({poisonRes47:95}),75)
 assert.equal(effectivePoison47({},20,98),-100)
})
test('非同步施毒各結算三次，重連保留計時',()=>{
 let d={values:[]};const x={max:1e5,hp:1e5,monster:{poisonRes47:20}}
 add44(d,'poison',15,1,100,0);schedulePoison47(d,150,0)
 add44(d,'poison',15,1,200,0);schedulePoison47(d,480,10)
 for(const [t,loss] of [[1149,0],[1150,80],[1480,180],[2150,80],[2480,180],[3150,80],[3480,180],[4480,0]]){
  d=JSON.parse(JSON.stringify(d));assert.equal(pulsePoison47(d,t,x),loss)
 }
 assert.equal(d.values.length,0)
})
import {stack} from './battle-effects.mjs'
test('毒牙採面板單位，攻擊和毒素一次計入，不吃原本招式倍率',()=>{
 const e={hp:20000,now47:0}
 const c={physBase47:1000,gear:{mods:{toxinFlat47:100,toxinCut47:6}}}
 stack(c,e,'poison',()=>0,9000,1,3,true)
 assert.deepEqual(e.dots.poison.values,[303])
 assert.equal(pulsePoison47(e.dots.poison,1000,{hp:e.hp,monster:{poisonRes47:16}}),273)
})
