import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {divine44,divineTurn44} from './divine44.mjs'
import {advance,step,nextWave,view} from './room.mjs'
import {sample,profile} from './hero.mjs'
const ids=Object.keys(divine44).map(Number)
test('33 exclusive forms and same rules in the solo build',()=>{
 const file=s=>readFileSync(new URL(s,import.meta.url),'utf8')
 assert.equal(ids.length,33)
 assert.equal(new Set(Object.values(divine44).map(d=>d.name)).size,33)
 assert.ok(file('../index.html').includes(file('divine44.mjs').split('\n').slice(2).join('\n').replaceAll('export ','').trim()))
})
function kit(physique){return profile({...sample(0),physique,rank:8,basicOnlyG:true,maxHP:50000,companions:[],moves:[],unlocked:[],agility:20})}
function pair(i,j){
 const a=kit(i),b=kit(j)
 let r=step(null,'a',{action:'create',seq:1},0,a)
 r=step(r,'b',{action:'join',seq:1},0,b)
 r.players[0].build=a;r.players[1].build=b;r.zone=84;r.push=true;r.pass=5
 nextWave(r)
 for(const p of r.players)p.until=1e6
 for(const e of r.fight.enemies)e.wait=1e6
 r.fight.boss.wait=1e6
 return r
}
for(const [k,i] of ids.entries())test('duo fourth basic and reconnect '+divine44[i].name,()=>{
 const j=ids[(k+1)%ids.length],r=pair(i,j),dt=r.players[0].wait
 const peer=r.players[1].wait;r.players[1].wait=4*dt+100-3*peer
 advance(r,dt*3)
 assert.equal(r.players[0].chargeDiv44,3);assert.equal(r.players[1].chargeDiv44,peer>=dt+100?3:2)
 const copy=JSON.parse(JSON.stringify(r))
 for(const x of [r,copy]){
  advance(x,dt*4)
  assert.equal(x.players[0].chargeDiv44,0)
  assert.equal(x.players[1].chargeDiv44,3)
  advance(x,dt*4+100)
  assert.deepEqual(x.events.filter(e=>e.divine44).map(e=>e.name),[divine44[i].name,divine44[j].name])
  assert.equal(view(x,'a').party[1].chargeDiv44,0)
  assert.ok(x.fight.enemies.every(e=>Number.isFinite(e.hp)&&e.hp>=0))
 }
 assert.deepEqual(copy.events,r.events)
 nextWave(r);assert.ok(r.players.every(p=>!p.chargeDiv44&&!p.repeatDiv44&&!p.forceDiv44))
})
test('劍一 resolves one crit only, blocked hit cannot deal damage',()=>{
 const hits=[],x={chargeDiv44:3},io={id:43,hp:10,max:10,mp:1,now:0,foes:[{},{}],rng:()=>.9,alive:()=>true,defense:()=>({guard:0,dodge:0}),atk:100,magic:20,crit:0,mult:2.1,hit:1,element:()=>0,damage:(e,n,crit)=>hits.push([n,crit]),miss:()=>{}}
 divineTurn44(x,false,io);assert.equal(x.chargeDiv44,3)
 divineTurn44(x,true,io);assert.deepEqual(hits,[[Math.round(100*8*1.20*2.1),true]])
 x.chargeDiv44=3;divineTurn44(x,true,{...io,defense:()=>({guard:100,dodge:0})});assert.equal(hits.length,1)
})
test('生命長河 heal capped before payment, no overflow damage at full health',()=>{
 for(const hp of [1,200,800,1000]){
  const x={chargeDiv44:3},order=[];let life=hp
  const io={id:12,hp,max:1000,mp:1,now:0,foes:[{}],rng:()=>.5,alive:()=>true,defense:()=>({guard:0,dodge:0}),atk:300,magic:400,crit:0,mult:1.5,hit:1,element:()=>0,heal:v=>{order.push('heal');life=Math.min(1000,life+v*1000)},pay:v=>{life-=v;order.push(v)},damage:(e,n)=>order.push(n)}
  divineTurn44(x,true,io)
  assert.deepEqual(order,['heal',400,1280]);assert.equal(life,Math.min(1000,hp+500)-400)
 }
})
