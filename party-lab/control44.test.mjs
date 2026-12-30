import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {speed44,hard44,resistance44,break44,shred44} from './control44.mjs'
import {cast29} from './beast29.mjs'
import {enemyTurn,petTempo21} from './battle-effects.mjs'
import {tick44,context44} from './dot44.mjs'
import {step,nextWave,advance} from './room.mjs'
test('offline control code and clock agree with worker',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 assert.ok(html.includes(readFileSync(new URL('./control44.mjs',import.meta.url),'utf8').split('\n').slice(1).join('\n').replaceAll('export ','')))
 assert.deepEqual([[0,0,0,false],[0,0,1,true],[0,3,0,false],[3,0,0,false],[6,0,0,false]].map(a=>resistance44(...a)),[1,.8,.7,.6,.5])
})
test('ice, boss diminishing returns, refresh and restore',()=>{
 let e={ice:1}
 for(const [now,delay] of [[0,1000],[2100,700],[4200,400],[6300,200],[14300,1000]]){
  if(now)e.ice=1
  assert.equal(hard44(e,now,2000,.5),delay)
  e=JSON.parse(JSON.stringify(e))
  assert.equal(hard44(e,now+1,2000,.5),0)
 }
 e={ice:1};assert.equal(hard44(e,0,2000,.5),1000)
 e.stun37=1;assert.equal(hard44(e,100,2000,.5),0)
})
test('all three dragon stages reach freeze alone, expire after 8s, frost does not multiply true damage',()=>{
 const period=3*petTempo21(21)[0]
 assert.equal(period,7680)
 for(const l of [0,1,2]){
  const foes=Array.from({length:5},()=>({hp:1e6,max:1e6}))
  const cast=now=>cast29({id:21,l,foes,now,hit:()=>0,status:(x,k,d)=>x[k+'29']=now+d})
  cast(0)
  const a=foes[0]
  assert.equal(foes.filter(x=>x.cold29).length,[1,3,5][l])
  assert.equal(speed44(a,100),1-.05*(2+l))
  assert.equal(speed44(a,8000),1)
  cast(period);if(!l)cast(2*period)
  const now=l?period:period*2
  assert.equal(a.cold29,0);assert.equal(hard44(a,now,2250,.5),1000)
  const c=context44(a,null,now,0,true)
  assert.equal(tick44('fire',{values:[100]},c).damage,l===2?130:100)
  assert.equal(tick44('poison',{values:[100]},c).damage,100)
 }
})
test('seal permits normal attacks, bind stops charge, paralysis rolls at 40%, frailty scales to 75%',()=>{
 const events=[]
 for(const roll of [.39,.4]){
  const e={hp:1e4,basic:1,paralysis:2,locked:1,bind:1,frail:2}
  enemyTurn(e,{time29:0},()=>roll,()=>{},(...args)=>events.push(args))
 }
 assert.deepEqual(events,[[true,true,.75,true],[false,true,.75,true]])
 const r=step(null,'a',{seq:1,action:'create'},0,true)
 r.pass=5;r.push=true;nextWave(r)
 const e=r.fight.enemies[0],b=r.fight.boss
 e.wait=1;e.locked=1;b.charge=2
 advance(r,1)
 assert.equal(b.turn,1);assert.equal(b.cast,null);assert.equal(b.charge,3)
 e.wait=1;e.bind=2;advance(r,2)
 assert.equal(b.turn,2);assert.equal(b.charge,0)
})
test('armor refresh keeps the stronger remaining effect, aging and chill multiply speed',()=>{
 const b={};break44(b,6,0);break44(b,188,3000)
 assert.equal(shred44({},b,4000),.7)
 assert.equal(shred44({},b,6500),.4)
 assert.equal(shred44({},b,9000),0)
 assert.equal(speed44({age:3,coldEnd29:8000,cold29:4},500),.85*.8)
})
