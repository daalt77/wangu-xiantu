import test from 'node:test'
import assert from 'node:assert/strict'
import {encounter,lordScale44,realm} from './encounter.mjs'
import {arts,stats,sample} from './hero.mjs'
test('late lord multipliers apply to the chief, not guards or patrols',()=>{
 let prev=0
 for(let z=1;z<=112;z++){
  const hp=encounter(z,6,realm(z),false,2,5).enemies[0].max
  assert.ok(hp>prev)
  if(z>1&&realm(z-1)!==realm(z))assert.equal(hp,Math.round(prev*1.25*(z===74?1.15*1.1:z===84?1.44:z===94?1/1.2:1)))
  assert.equal(encounter(z,6,realm(z),true,2,5).enemies[0].max,Math.round(hp*(z>=74?1.90:1.65+[.30,.345,.39,.38,.48][Math.min(4,z-1)]*Math.max(0,Math.min(1,(14-z)/9)))))
  prev=hp
 }
 assert.equal(prev,16698000)
 assert.deepEqual(lordScale44(10,0),lordScale44(10,8))
 for(const n of [93,103,112]){
  const a=encounter(n,6,8,false,2,5),b=encounter(n,6,8,true,2,5)
  assert.ok(Math.abs(b.enemies[0].max/a.enemies[0].max-1.90)<.002)
  assert.ok(Math.abs(b.enemies[0].basic/a.enemies[0].basic-1.05)<.002)
  for(let rank=0;rank<=10;rank++)assert.deepEqual(a.enemies,encounter(n,6,rank,false,2,5).enemies)
  for(let i=0;i<6;i++)assert.deepEqual(encounter(n,i,7,false,2,0).enemies,encounter(n,i,8,false,2,0).enemies)
 }
})
test('projected skill attack includes its own gear bonus once and leaves the basic attack alone',()=>{
 const c={...sample(0),gear:{attack:5,mods:{legacyArt30:25}}}
 const a=arts.get(2),p={...c,rates42:{2:{attack44:500}}}
 assert.equal(stats(p,a).base,500+a.power)
 assert.equal(stats(c,arts.get(0)).base,stats(p,arts.get(0)).base)
 assert.equal(stats(c,a).base,c.attack+30+a.power)
})
import {intervalBoss44,chiefTurn} from './bosses.mjs'
test('lord trial shortens only attack periods, including rush',()=>{
 assert.equal(intervalBoss44({lord:false}),1750)
 for(const id of [2,10])for(const rush of [0,3]){
  assert.equal(intervalBoss44({lord:true,id,rush,phase:0}),Math.round((id===10?1550:2250)/1.1025/(1+.08*rush)))
 }
})
test('lord poison and basic attack increase once before defense',()=>{
 const pet={hp:5000,max:5000,id:1}
 const b={lord:true,t:6,depth:6,turn:1,traits:[],charge:0,cast:null,spirit:0,bad:{poison:{count:1,until:2000,left:3}}}
 const r={battleMs:1000,zone:93,players:[{hp:5000,build:{maxHP:5000,rank:6},pets:[pet]}],fight:{boss:b,slot:6,enemies:[{hp:100,max:100}]}}
 chiefTurn(r,()=>1,()=>{},false,false,1,false)
 assert.equal(5000-pet.hp,166+Math.round(Math.round(215*1.6*1.386)*1.48))
})
import {advance,step,nextWave} from './room.mjs'
import {bodyStrike44} from './path44.mjs'
test('體擊術每5000毫秒全體結算一次，重連保留剩餘時間，死亡停用',()=>{
 assert.equal(bodyStrike44(3672,229),3901)
 let r=step(null,'a',{action:'create',seq:1},0,sample(0))
 r.players[0].build.physique=4
 r.players[0].build.guard37={def:300,mdef:200}
 r.players[0].until=1e7
 nextWave(r)
 const p=r.players[0]
 for(const u of [p,...p.pets,...r.fight.enemies]){u.wait=30000;u.hp=100000}
 advance(r,4999)
 assert.equal(r.bodyStrike44.wait,1)
 r=structuredClone(r)
 advance(r,5000)
 const strikes=()=>r.events.filter(e=>e.name==='體擊術')
 assert.equal(strikes().length,1)
 assert.equal(strikes()[0].hits.length,r.fight.enemies.length)
 assert.ok(strikes()[0].hits.every(x=>x.damage>0&&x.damage<=600))
 advance(r,10000)
 assert.equal(strikes().length,2)
 r.players[0].hp=0
 advance(r,15000)
 assert.equal(strikes().length,2)
})
import {swiftDelta44} from './path44.mjs'
test('神行動態身法補入物理快照一次，保留攻速溢出',()=>{
 assert.equal(swiftDelta44(30,200,100),100)
 assert.equal(swiftDelta44(30,600,500),125)
 assert.equal(swiftDelta44(30,500,500),0)
 assert.equal(swiftDelta44(43,600,500),0)
 const c=sample(0),a=arts.get(2)
 const v={...c,rates42:{2:{attack44:500}}}
 assert.equal(stats({...v,swiftDelta:100},a).base-stats(v,a).base,100)
})
import {novice47} from './encounter.mjs'
test('novice lord curve returns to standard at 14',()=>{
 for(let z=1;z<=112;z++){
  if(z<=5)assert.equal(encounter(z,6,0,false,1,5).enemies[0].max,[1280,2180,3060,3370,3650][z-1])
  assert.ok(novice47(z)<=1&&novice47(z)>0)
  if(z>1&&z!==5)assert.ok(novice47(z)>=novice47(z-1))
  if(z===5)assert.equal(novice47(z),.7176)
  if(z>=14)assert.equal(novice47(z),1)
 }
})
