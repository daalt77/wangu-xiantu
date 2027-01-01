import assert from 'node:assert/strict'
import test from 'node:test'
import {incoming} from './bosses.mjs'
import {grove44,petEl44,weakHit44,pathBonus44,divineScale44,weaponEl44} from './path44.mjs'
import {arts} from './hero.mjs'
function trial(traits=[]){
 const boss={traits,t:10,lord:true},e={hp:100000,max:100000}
 const p={build:{maxHP:10000,gear:{element:'雷'},weapon:'劍法'},hp:10000}
 const r={zone:112,players:[p,structuredClone(p)],battleMs:123,fight:{boss,enemies:[e]}}
 return {p,r,boss,hit:(a,player=p,crit=false)=>incoming(r,e,100,player,a,()=>.5,[],crit)}
}
test('attack element follows actual source, modifiers do not count as direct hits',()=>{
 const {hit,boss,p,r}=trial()
 assert.equal(weaponEl44({element:2}),'雷')
 assert.equal(hit(arts.get(0)),130)
 assert.equal(hit({id:1,school:'拳法',element:'火'}),100)
 assert.equal(hit({id:1,school:'神通',element:'雷',divine44:true}),130)
 assert.equal(hit({id:1,school:'靈獸',element:petEl44[3],pet44:true},null),130)
 assert.equal(hit({...arts.get(0),secondary44:true}),100)
 assert.equal(boss.direct,undefined)
 hit(arts.get(0),r.players[1]); assert.equal(boss.direct,undefined)
 assert.equal(weakHit44('劍','火',false),false)
 assert.equal(weakHit44('劍','火',true),true)
})
test('retired reflection cannot trigger from stale traits or repeated hits',()=>{
 const {p,r,hit}=trial([27,7])
 const art={id:1,school:'拳法',element:'火'}
 hit(art,p,true);assert.equal(p.hp,10000)
 r.battleMs+=100;hit(art,p,true);assert.equal(p.hp,10000)
 r.battleMs+=2000;hit({...art,secondary44:true},p,true);assert.equal(p.hp,10000)
 p.build.maxHP=100;hit(art,p,true);assert.equal(p.hp,10000)
})
test('life cost cannot cross 20 percent, and current MP uses display units',()=>{
 assert.equal(grove44(369,1000,8),null)
 assert.deepEqual(grove44(370,1000,8),{cost:20,damage:780})
 assert.equal(pathBonus44(7,1000,0),0)
 assert.equal(pathBonus44(7,1000,788)*10,23640)
 assert.equal(pathBonus44(12,1000,0,8),620)
 assert.equal(divineScale44(43,8),1)
})
