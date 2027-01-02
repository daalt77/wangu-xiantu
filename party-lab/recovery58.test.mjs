import test from 'node:test'
import assert from 'node:assert/strict'
import {act,profile,sample,reset,arts,stats,basicMana} from './hero.mjs'
import {cast29} from './beast29.mjs'
import {artTurn73} from './skills73.mjs'
for(const size of [1000,10000,100000])test('境界成長與各自上限 '+size,()=>{
 function cast(id,n=6){
  const party=[size,2*size].map(maxHP=>{
   const build=profile({...sample(0),maxHP,maxMP:size,moves:[id],unlocked:[id],companions:[]})
   const p={build};reset(p);p.swings=3;p.hp=size*.3;p.mp=size/2
   return p
  })
  const p=party[0],enemies=Array.from({length:n},(_,cell)=>({cell,hp:100000,max:100000}))
  const event=act(p,party,enemies,()=>.30)
  assert.equal(event.id,id)
  const paid=stats(p.build,arts.get(id)).mana
  return [p.hp-size*.3,party[1].hp-size*.3,p.mp+paid-size/2]
 }
 assert.equal(basicMana({maxMP:size,spirit:7}),size*.08+7)
 assert.deepEqual(cast(3),[0,size*.4,0])
 for(const i of [18,26,74,225])assert.deepEqual(cast(i),[size*.03,size*.06,0])
 assert.deepEqual(cast(139),[size*.03,0,0])
 assert.deepEqual(cast(10,1),[size*.03,0,0])
 for(const i of [15,60,223])assert.equal(cast(i)[2],size*.05)
 for(const n of [1,3,6])assert.equal(cast(27,n)[2],size*Math.min(5,n)*.02)
 const party=[{max:size},{max:2*size}]
 for(const [id,l,expected] of [[2,0,[.4]],[2,1,[.12,.24]],[20,2,[]]]){
  const gains=[]
  cast29({id,l,party,max:x=>x.max,foes:[{}],ratio:x=>size/x.max,carp(x,pct){assert.equal(pct,10)},heal:(x,d)=>gains.push(d/size),buff(){}})
  assert.deepEqual(gains,expected)
 }
})
test('納川歸海按不同命中目標回靈，重擊同一目標不重複計算',()=>{
 const self={hp:10,max:20,mpMax:1000,state:{}},e={hp:10,max:100}
 let gained=0
 const turn=artTurn73(50,{}, {self,team:[self],foes:[e],mana:n=>gained+=n,now:0,rand:()=>.3})
 turn.land(e,1);turn.land(e,1);turn.end()
 assert.equal(gained,20)
})
