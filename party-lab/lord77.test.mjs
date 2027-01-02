import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {basicBonus206,lordLife66,lord77,race77,traits77,speed77,charge77,stats77,pierce77} from './lord77.mjs'
import {checkPhase} from './bosses.mjs'
import {step,nextWave} from './room.mjs'
import {encounter} from './encounter.mjs'
import route from './route.mjs'
test('solo and team share all lord rules',()=>{
 const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
 assert.ok(read('../index.html').includes(read('./lord77.mjs').split('export {')[0]))
})
test('112 lord encounters per mode preserve base rewards and guard HP',()=>{
 for(const paired of [false,true]){
  let r=step(null,'a',{action:'create',seq:1},0,true)
  if(paired)r=step(r,'b',{action:'join',seq:1},0,true)
  for(let zone=1;zone<=112;zone++){
   Object.assign(r,{zone,push:true,pass:5});nextWave(r)
   const f=r.fight,b=f.boss,e=f.enemies[0],base=encounter(zone,6,r.players[0].build.rank,paired,r.players[0].build.companions?.length||0,5)
   assert.equal(e.max,lordLife66(base.enemies[0].max,b.t,paired))
   assert.equal(e.hp,e.max)
   if(b.t>=2){
    assert.equal(b.kind68,race77(e.title))
    assert.ok(Math.abs(e.wait-(1500-50*(b.t-2)))<=115)
    if(b.t===2)assert.equal(e.wait,[1545,1578,1582,1515,1503,1482,1445,1498,1437,1455][zone-25])
   }
   if(b.t===2){assert.ok(e.max>=178000&&e.max<=232000);if(zone===29)assert.equal(e.max,200000)}
   assert.equal(f.xp,base.xp);assert.equal(f.stones,base.stones)
   assert.deepEqual(f.enemies.slice(1).map(x=>x.max),base.enemies.slice(1).map(x=>x.max))
   e.hp=Math.floor(e.max/2);checkPhase(r)
   assert.equal(b.active77,race77(route[zone-1][2]));assert.ok(traits77[b.active77])
   if(b.active77==='甲'){
    const old=e.barrier;assert.ok(old>=Math.ceil(e.max*.1))
    checkPhase(r);assert.equal(e.barrier,old)
   }
  }
 }
})
test('rank scaling and species apply only once, penetration cannot exceed positive resistance',()=>{
 const m={dodge:.05},b={t:8,active77:'羽'}
 stats77(m,b);assert.ok(Math.abs(m.dodge-.15)<1e-6)
 stats77(m,{...b,active77:'靈'});assert.equal(m.status42,.6)
 stats77(m,{...b,active77:'力'})
 assert.equal(pierce77(m,'普攻',false,60),20*1.05)
 assert.equal(pierce77(m,'爪',false,60),28*1.05)
 assert.equal(pierce77(m,'火',true,60),12*1.05)
 assert.equal(pierce77(m,'火',true,4),4)
 assert.equal(pierce77(m,'普攻',false,-2),0)
 assert.equal(speed77({...b,active77:'迅'}),1.15)
 assert.equal(charge77({...b,active77:'人'}),3)
 assert.equal(charge77({...b,active77:'人',phase:1,id:10}),3)
 assert.equal(charge77({r:1,active77:'人'}),2)
})
test('領地王普攻試調及原有攻速',()=>{
 const life=[1.155,1.21,1.38,1.44,1.5625,1.625,1.62,1.62,1.30,1.08,.9775]
 const power=[1.05,1.1025,1.21,1.265,1.38,1.38,1.32,1.265,1.10,.945,.8]
 for(const duo of [false,true])for(let r=0;r<11;r++){
  const x=lord77(r,duo)
  const health=(duo?[5,3,1.25,1.25,1.1]:[4,3,1,1,1])[r-2]??1
  const damage=(duo?[.90,.64,.224,.204,.178,.19,.114,.135,.12]:[1,.70,.246,.225,.196,.21,.125,.149,.152])[r-2]??1
  assert.ok(Math.abs(x.hp-1.05*(r===3&&!duo?.85:1)*health*life[r]*(duo?1.1:1)*(r>=2&&r<=6?1.4:r===10&&duo?1.2:1))<1e-8)
  assert.ok(Math.abs(x.atk-(r===3?.9:1)*damage*power[r]*(duo?1.05:1))<1e-8)
  assert.equal(x.speed,1)
 }
})

import {rite65} from './lord77.mjs'
import rites65 from './rites.mjs'
test('30 項領地王招式按整招倍率分段，範圍依招式定義',()=>{
 for(const [id,def] of rites65.entries())for(const phase of [0,1,2]){
  const {single,hits,rate}=rite65(id,phase)
  assert.equal(single,def[3]>0)
  assert.equal(hits,id===10?5:id===15?3:id===2&&phase?4:def[3]||1)
  const expected=single?2.5:[1,5,12,20,21,28].includes(id)?1.2:[7,13].includes(id)?2:1.5
  assert.ok(Math.abs(rate*hits-expected)<1e-10)
 }
})

test('鍛骨起小關王與領地王只在普通攻擊減傷前增加五百六十點',()=>{
 for(let rank=0;rank<11;rank++)for(let slot=0;slot<=6;slot++){
  for(const name of ['','普攻'])assert.equal(basicBonus206(rank,slot,-1,name)*10,rank>=2&&slot?560:0)
  for(const [id,name] of [[-1,'破風擊'],[1,'普攻'],[-2,'神骨'],[30,'領域震盪']])assert.equal(basicBonus206(rank,slot,id,name),0)
 }
})
