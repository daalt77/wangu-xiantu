import test from 'node:test'
import assert from 'node:assert/strict'
import {encounter,lordScale44,realm} from './encounter.mjs'
import {arts,stats,sample} from './hero.mjs'
test('late lord multipliers apply to the chief, not guards or patrols',()=>{
 let prev=0
 for(let z=1;z<=112;z++){
  const hp=encounter(z,6,realm(z),false,2,5).enemies[0].max
  const tuned={14:17600,18:31855,26:58223,27:59472,29:65930,31:72836,33:71772,94:8197200}
  if(z in tuned)assert.equal(hp,tuned[z])
  else assert.ok(hp>prev)
  assert.ok((z===94?hp/.9:hp)/({14:.8,18:.8,26:.8,27:.8,25:.85,29:.85,31:.9,33:.85}[z]||1)>prev/({14:.8,18:.8,26:.8,27:.8,25:.85,29:.85,31:.9,33:.85}[z-1]||1))
  if(z>64&&realm(z-1)!==realm(z))assert.equal(hp,Math.round((z===104?1:.9)*prev*1.25*(z===74?1.15*1.1:z===84?1.44:z===94?1/1.2:1)))
  if(z>=64)assert.ok(Math.abs(encounter(z,6,realm(z),true,2,5).enemies[0].max-Math.round(hp*(z>=74?1.90:1.65+[.30,.345,.39,.38,.48][Math.min(4,z-1)]*Math.max(0,Math.min(1,(14-z)/9)))))<=1)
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
 assert.equal(intervalBoss44({lord:false}),875)
 for(const id of [2,10])for(const rush of [0,3]){
  assert.equal(intervalBoss44({lord:true,id,rush,phase:0}),Math.round((id===10?1550:2250)/2/1.1025/1.1/1.05/(1+.08*rush)))
 }
})
test('lord poison and basic attack increase once before defense',()=>{
 const pet={hp:5000,max:5000,id:1,slot:0}
 const b={lord:true,t:6,depth:6,turn:1,traits:[],charge:0,cast:null,spirit:0,bad:{poison:{count:1,until:2000,left:3}}}
 const r={battleMs:1000,zone:93,players:[{hp:5000,build:{maxHP:5000,rank:6},pets:[pet]}],fight:{boss:b,slot:6,enemies:[{hp:100,max:100}]}}
 chiefTurn(r,()=>1,()=>{},false,false,1,false)
 assert.equal(5000-pet.hp,166+Math.round(Math.round(215*1.6*1.386)*1.48*1.20*1.10*1.2*1.3* .196))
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
test('early curve uses territory only and returns to standard by 64',()=>{
 for(let z=1;z<=112;z++){
  const factor=z<=5?.65:z<=15?.6:z<=25?.7:z<=34?.8:z<=44?.85:z<=54?.90:z<=63?.95:1
  const original=z<=14?([.5,.66,.76,.77,.7176][z-1]??.7176+.2824*(z-5)/9):1
  assert.equal(novice47(z),factor*original)
  if(z<=5)assert.equal(encounter(z,6,0,false,1,5).enemies[0].max,Math.round([1280,2180,3060,3370,3650][z-1]*.65))
 }
})
