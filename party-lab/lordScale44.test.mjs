import test from 'node:test'
import assert from 'node:assert/strict'
import {encounter,lordScale44} from './encounter.mjs'
import {arts,stats,sample} from './hero.mjs'
test('late lord multipliers apply to the chief, not guards or patrols',()=>{
 for(let r=0;r<5;r++)assert.deepEqual(lordScale44(r,0),[1,1])
 assert.deepEqual(lordScale44(8,8),[6.5,3])
 assert.deepEqual(lordScale44(9,8),[8,7])
 assert.deepEqual(lordScale44(10,8),[9,15])
 assert.deepEqual(lordScale44(10,0),lordScale44(10,8))
 for(const n of [93,103,112]){
  const a=encounter(n,6,8,false,2,5),b=encounter(n,6,8,true,2,5)
  assert.ok(Math.abs(b.enemies[0].max/a.enemies[0].max-1.65)<.002)
  assert.ok(Math.abs(b.enemies[0].basic/a.enemies[0].basic-1.05)<.002)
  assert.deepEqual(a.enemies.slice(1),encounter(n,6,7,false,2,5).enemies.slice(1))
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
