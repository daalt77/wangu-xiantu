import test from 'node:test'
import assert from 'node:assert/strict'
import {arts} from './hero.mjs'
import {effects} from './catalog.mjs'
import {onHit,after,enemyTurn} from './battle-effects.mjs'
import {reply} from './bosses.mjs'
const foe=cell=>({cell,hp:50000,max:50000,basic:100})
const c={rank:0,status42:.45,maxHP:1000}
test('native statuses and shields across active catalog',()=>{
 for(const [i,a] of arts){
  const type=effects[i][1],key=({感電:'volt44',冰凍:'ice',衰弱:'frail',禁錮:'bind',失神:'daze'})[type]
  for(const roll of [.44,.46]){
   const e=foe(0),p={build:c,shield:0,pets:[]}
   onHit(c,a,e,100,()=>roll)
   after(p,a,[e],[{cell:0}],()=>roll)
   if(key)assert.equal(!!e[key],['感電','衰弱'].includes(type)||roll<.45,i+' '+type)
   if(type==='護盾')assert.ok(p.shield>0)
   if(type==='中毒'||type==='燃燒')assert.equal(e.dots?.[type==='中毒'?'poison':'fire']?.values.length||0,(i===132?3:1),i+' '+type)
  }
 }
})
test('native poison skips chance roll, bypasses mitigation and expires after reconnect',()=>{
 let calls=0;const e=foe(0)
 onHit(c,arts.get(132),e,100,()=>++calls===1?.2:.9)
 assert.equal(calls,0)
 const copy=JSON.parse(JSON.stringify(e))
 for(let i=0;i<6;i++)enemyTurn(copy,{},()=>0,()=>{},()=>{},false,{dot44:()=>({hp:copy.hp,max:copy.max,realm:10,shield:50000,shred:0})})
 assert.equal(copy.hp,50000-270);assert.deepEqual(copy.dots,{})
})
test('interrupt consumes ice once without advancing dots',()=>{
 const e=foe(0),blocks=[]
 e.ice=1;e.weak=2
 for(const casting of [true,false])enemyTurn(e,{},()=>0,()=>{},x=>blocks.push(!!x),casting)
 assert.deepEqual(blocks,[true,false]);assert.equal(e.weak,1)
})
test('countermeasures only mark struck enemies',()=>{
 const enemies=[foe(0),foe(1)],r={fight:{enemies},battleMs:100}
 for(const [id,k,d] of [[6,'break',6000],[9,'wound',8000],[28,'stop',6000],[29,'taunt',2000]]){
 reply(r,1,arts.get(id),{hits:[{cell:1}]})
 assert.equal(enemies[1][k],100+d);assert.equal(enemies[0][k],undefined)
 }
})
