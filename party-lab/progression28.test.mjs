import assert from 'node:assert/strict'
import test from 'node:test'
import {idle,step,nextWave} from './room.mjs'
import {profile,sample} from './hero.mjs'
import {character} from './character.mjs'
import {encounter} from './encounter.mjs'

test('offline XP is additive and preserves the starting territory and loot',()=>{
 const blank=()=>({xp:0,xpDust:0,stones:0,goldDust:0,drops:0,lootDust:0})
 const a=blank(),b=blank(),c=blank()
 idle({zone:1,pass:0,players:[a]},3600000)
 idle({zone:19,pass:2,players:[b]},3600000)
 for(let i=0;i<60;i++)idle({zone:19,pass:2,players:[c]},60000)
 assert.equal(a.xp,288)
 assert.equal(b.xp,691)
 assert.deepEqual(b,c)
 assert.equal(b.drops,4)
})
test('passive requires both equipped manual and learned stage',()=>{
 const save={created:true,base248:1,room248:'',name:'道友',race:0,xp:0,items:[],moves:[1,-1,-1,-1],slots:[],knownBooks:[119,133],pet:9,pets:{9:true}}
 const calculated={revision:1,unlocked:[1],maxHP:900,maxMP:150,attack:120,agility:10,strength:5,root:5,mind:5,wisdom:5,magic:5,stages:{119:1}}
 const build=()=>character('a',{owner:'a',record:{schema:248,roomId:'',revision:1,state:JSON.stringify(save)},calculated})
 assert.equal(build().petBoost,false)
 save.master=119
 assert.equal(build().petBoost,true)
 save.master=null;save.support=[119]
 assert.equal(build().petBoost,true)
 save.support=[]
 assert.equal(build().petBoost,false)
 save.support=[119]
 assert.deepEqual(build().companions,[])
 calculated.stages[119]=0
 assert.equal(build().petBoost,false)
})
test('first realm 1 patrol awards scaled XP once, including sync replay',()=>{
 const kit=profile({...sample(1),attack:180,rank:1,maxHP:950,maxMP:190,companions:[2,6]})
 let r=step(null,'a',{action:'create',seq:1},0,kit)
 r.zone=19;r.pass=2;nextWave(r)
 const base=encounter(19,0,1,false,2,2).xp
 let seq=1,now=0
 while(!r.players[0].xp&&now<120000)r=step(r,'a',{action:'sync',seq:++seq},now+=1000,kit)
 assert.equal(r.players[0].xp,Math.round(base*.22))
 assert.equal(step(r,'a',{action:'sync',seq},now,kit).players[0].xp,r.players[0].xp)
})
test('paired patrols, minibosses and lords scale HP and attack without changing rewards',()=>{
 for(const zone of [1,24,19,112])for(const slot of [0,1,5,6]){
  const single=encounter(zone,slot,1,false,2,2)
  const pair=encounter(zone,slot,1,true,2,2)
  assert.equal(pair.xp,single.xp)
  assert.equal(pair.stones,single.stones)
  for(const [k,e] of pair.enemies.entries()){
   const base=single.enemies[k]
   assert.ok(Math.abs(e.max/base.max-(slot===6&&zone===1&&k===0?1.95:slot===6&&zone>=74&&k===0?1.90:slot?1.65:2.376))<.015)
   assert.equal(e.hp,e.max)
   assert.equal(e.basic,Math.round(base.basic*(slot?1.05:1.26)))
   assert.equal(e.force,base.force)
  }
 }
})
test('玉髓礦脈雙人領地王氣血',()=>assert.equal(encounter(24,6,1,true,2,5).enemies[0].max,Math.round(125400*.65)))
