import test from 'node:test'
import assert from 'node:assert/strict'
import {monster44,foeRating44,foePower44,foeEvade44,foePierce44,beastSkill44,extraBook44} from './control44.mjs'
import {foeDefense37} from './rules37.mjs'
import {grove44} from './path44.mjs'
import {tick44} from './dot44.mjs'
test('六維依境界和位置生成，物魔攻防獨立，命中不突破零迴避',()=>{
 for(let z=1;z<=112;z++)for(const slot of [0,3,6])for(let i=0;i<6;i++){
  const m=monster44(z,8,slot,false,i,6,'狼')
  for(const k of ['str','int','def','mdef','agi','dex'])assert.ok(Number.isFinite(m[k])&&m[k]>=0)
  assert.equal(m.agi/1000,m.dodge)
  assert.equal(foeEvade44(0,m),0)
  assert.ok(foeEvade44(.5,m)<.5)
  if(m.str>m.int){
   assert.ok(foePower44(1000,m,false)>foePower44(1000,m,true))
   assert.ok(foeRating44(m,true)>foeRating44(m,false))
  }
 }
})
test('雙穿透只作用對應防禦，舊透甲與體魄取高、總和最多100%',()=>{
 assert.equal(foePierce44(true,10,6,75),81)
 assert.equal(foePierce44(false,10,6,75),16)
 assert.equal(foePierce44(true,10,35,75),100)
 const m=monster44(111,10,6,false,0,5,'王')
 const magic=foeRating44(m,false)
 assert.ok(foeDefense37(1000,magic,0,10)>foeDefense37(1000,magic))
 assert.equal(foeDefense37(1000,magic,0,100),1000)
 const ctx={monster:m,max:1e5,hp:1e5,realm:10,shred:0}
 assert.equal(tick44('fire',{values:[1000]},ctx).damage,foeDefense37(1000,magic))
 assert.equal(tick44('poison',{values:[1000]},ctx).damage,1000)
})
test('焚生木傷只乘一次，耗血與停用條件不變',()=>{
 assert.deepEqual(grove44(10000,10000,8,22.4),{damage:4896,cost:200})
 assert.equal(grove44(2199,10000,8,100),null)
})
test('天外行藏錄與御靈增傷觸發條件',()=>{
 assert.equal(extraBook44(true,()=>.199),1)
 assert.equal(extraBook44(true,()=>.2),0)
 assert.equal(extraBook44(false,()=>0),0)
 assert.equal(beastSkill44(12,true),1.3)
 assert.equal(beastSkill44(12,false),1)
 assert.equal(beastSkill44(14,true),1)
})
test('領地王合道六維，護衛與原巡遊不套倍率',()=>{
 const m=monster44(93,8,6,false,0,5,'王')
 assert.deepEqual([m.str,m.int,m.def,m.mdef,m.agi,m.dex],[234,246,348,440,60,80])
 const g=monster44(93,8,6,false,1,5,'護衛')
 assert.deepEqual([g.str,g.int,g.def,g.mdef,g.agi,g.dex],[116,116,160,160,20,32])
})
