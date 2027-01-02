import test from 'node:test'
import assert from 'node:assert/strict'
import {act,profile,sample,reset} from './hero.mjs'
import {enemyTurn} from './battle-effects.mjs'
import {step,view} from './room.mjs'
const foe=(cell,chief=false)=>({cell,chief,hp:22603,max:22603,basic:0})
function cast(id,enemies,roll=.2,linked9=false){
 const p={build:profile({...sample(0),moves:[id],unlocked:[id],rates42:{[id]:{hit:1,status:.45,cut:0,crit:0,linked9}}})}
 reset(p);p.swings=3;if(id===9)p.hp-=100
 assert.equal(act(p,[p],enemies,()=>roll).id,id)
 return p
}
test('燎原血契 rolls per foe, ticks four times, then expires on boss and guards',()=>{
 const foes=[foe(4,true),foe(7),foe(6),foe(8),foe(1)]
 const p=cast(28,foes)
 for(const e of foes){
  assert.equal(e.dots.bleed.values.length,1)
  assert.equal(e.dots.bleed.left,4)
  const events=[],before=e.hp,first=e.dots.bleed.values[0]
  for(let i=0;i<5;i++)enemyTurn(e,p,()=>.8,x=>events.push(x))
  assert.equal(events.filter(x=>x.dot==='bleed').length,4)
  assert.equal(before-e.hp,4*Math.round(first+e.max*(e.chief?.0008:.003)))
  assert.equal(e.dots.bleed,undefined)
 }
})
test('resist, stack refresh, linked 赤潮斬, 赤羽焚野 and shared room',()=>{
 const e=foe(4)
 const native=foe(4);cast(28,[native],.9);assert.equal(native.dots.bleed.values.length,1)
 // 赤潮斬 consumes up to three stacks and heals 2% max HP per stack.
 for(const linked of [false,true]){
  cast(28,[e]);cast(20,[e]);assert.equal(e.dots.bleed.left,4)
  const p=cast(9,[e],.2,linked)
  assert.equal(e.dots.bleed,undefined)
  assert.equal(p.hp,p.build.maxHP-100+Math.round(p.build.maxHP*.06))
 }
 cast(28,[e]);cast(20,[e])
 cast(28,[e]);cast(20,[e]);assert.equal(e.dots.bleed.left,4)
 assert.equal(e.dots.bleed.values.length,4)
 let r=step(null,'a',{seq:1,action:'create'},0,true)
 r=step(r,'b',{seq:1,action:'join'},0,true)
 r.fight.enemies=[e];r=JSON.parse(JSON.stringify(r))
 assert.deepEqual(view(r,'a').fight.enemies[0].dots,view(r,'b').fight.enemies[0].dots)
})
