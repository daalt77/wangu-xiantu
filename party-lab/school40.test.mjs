import {test} from 'node:test'
import assert from 'node:assert/strict'
import {arts,act,stats,reset,sample,profile} from './hero.mjs'
import {kit31} from './spirits31.mjs'
test('every cloud move owns its school; only basic and Sword One override',()=>{
 for(const a of arts.values())for(const weapon of ['劍法','刀法','杖法','弓法','鎚法','琴法','暗器','槍法','扇法']){
  const c={...sample(0),weapon,levels:{}}
  if(a.id)assert.ok(a.school,a.name)
  assert.equal(stats(c,a).school,a.id?a.school:weapon)
  if(a.id)for(let physique=39;physique<=43;physique++)assert.equal(stats({...c,physique},a).school,'劍法')
 }
})
test('weapon rolls, armor and raw attack stay separate through a cloud cast',()=>{
 function run(id,school,physique=0){
  const build=profile({...sample(0),moves:[id],slots:[],unlocked:[id],gear:{attack:33,school,mods:{art79:85,legacyArt30:42}},other40:{art79:5,legacyArt30:12},kitOther:kit31([]),physique,levels:{}})
  const p={build};reset(p);p.swings=3
  const e=act(p,[p],[{hp:99999,max:99999,cell:1}],()=>.9)
  assert.equal(e.id,id);assert.equal(p.build,build)
  return e.hits[0].damage
 }
 assert.ok(run(1,'劍法')>run(1,'琴法'))
 assert.equal(run(38,'劍法'),run(38,'琴法'))
 assert.ok(run(38,'劍法',39)>run(38,'琴法',39))
})
