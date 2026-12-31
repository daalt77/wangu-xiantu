import {bossRes47,resisted47} from './dot44.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pathBonus44,bodyHit44,bodyDefense44,pathFactor44} from './path44.mjs'
import {incoming} from './bosses.mjs'
import {after} from './battle-effects.mjs'
import {sample,profile,reset,stats,arts} from './hero.mjs'
import {step,advance,nextWave} from './room.mjs'
test('embedded paths match',()=>{
 const file=f=>readFileSync(new URL(f,import.meta.url),'utf8')
 assert.ok(file('../index.html').includes(file('path44.mjs').replaceAll('export ','').trim()))
})
test('displayed resource units and one bonus per struck target',()=>{
 for(const id of [6,7,12]){
  const n=id===12?400:id===7?3000:10
  assert.equal(pathBonus44(id,10000,1000),n)
  const p={build:profile({...sample(0),physique:id,maxHP:10000,maxMP:1000})};reset(p)
  const foes=[0,1,2].map(cell=>({hp:10000,max:10000,cell}))
  after(p,arts.get(2),foes,[0,0,1].map(cell=>({cell,damage:10})),()=>0)
  assert.deepEqual(foes.map(e=>e.hp),[10000-n,10000-n,10000])
 }
})
test('thunder magic and retaliation only',()=>{
 const c=profile({...sample(0),physique:38,strength:10,magic:100})
 for(const i of [0,2,220]){
  const base=stats({...c,physique:37},arts.get(i)).base
  assert.equal(stats(c,arts.get(i)).base,base)
 }
 assert.equal(pathFactor44(38,0,'',false),1)
 bodyHit44(38,0,'',{},0,()=>0,{})
 let hits=[]
 bodyDefense44(38,{},0,()=>0,100,{atk:100,hit:n=>hits.push(n),volt:n=>hits.push(n)})
 assert.deepEqual(hits,[160,2])
})
test('shatter lasts six seconds and sword crit respects phase ward',()=>{
 const e={hp:5000}
 bodyHit44(33,2,'雷',e,123,()=>0,{dot(){},layers:()=>0})
 assert.equal(e.break29,6123)
 const r={battleMs:123,fight:{boss:{lord:true,traits:[25]},enemies:[e]}}
 const pts=bossRes47(r.fight.boss,true,123);assert.equal(pts,80);assert.equal(incoming(r,e,resisted47(100,pts,0,1,1,false),{build:{physique:43}},arts.get(220),()=>0,[],true),25)
})
test('49 profiles in isolated one and two player rooms',()=>{
 for(let physique=0;physique<49;physique++)for(const n of [1,2]){
  const kit=profile({...sample(0),physique,maxHP:10000,maxMP:1000,companions:[],moves:[2],unlocked:[2]})
  let r=step(null,'a',{action:'create',seq:1},0,kit)
  if(n===2)r=step(r,'b',{action:'join',seq:1},0,kit)
  for(const p of r.players){p.build=kit;p.until=1e7}
  nextWave(r);const initial=r.wave;advance(r,12000)
  assert.equal(r.players.length,n)
  assert.ok(r.players.every(p=>Number.isFinite(p.hp))&&(r.battleMs>0||r.wave>initial))
 }
})
import {thunderWard44,wardAbsorb44,wardLeft44,frostHit44} from './path44.mjs'
import {shock37} from './rules37.mjs'
test('雷盾 refresh, consume and expire exactly after four seconds',()=>{
 const x={}
 thunderWard44(x,1000,500)
 assert.equal(wardAbsorb44(x,60,600),0)
 assert.equal(wardLeft44(x,600),40)
 thunderWard44(x,1000,700)
 assert.equal(wardLeft44(x,4699),100)
 assert.equal(wardAbsorb44(x,130,4700),130)
 thunderWard44(x,1000,4800)
 assert.equal(wardAbsorb44(x,130,4900),30)
})
test('寒氣 does not stack the bonus or persist after expiry',()=>{
 const e={cold29:4,coldEnd29:1000}
 assert.equal(frostHit44(25,e,999),1.25)
 assert.equal(frostHit44(25,e,1000),1)
 assert.equal(frostHit44(24,e,999),1)
 assert.equal(shock37(4,90,10),0)
 assert.equal(pathBonus44(7,1000,100000),300000)
})
test('純陽每次攻擊命中回2%，多段、群攻不疊加，未命中不回',()=>{
 const p={build:profile({...sample(0),physique:17,maxHP:10000,maxMP:1000,companions:[]})}
 reset(p);p.hp=5000
 const foes=[0,1].map(cell=>({cell,hp:10000,max:10000}))
 after(p,arts.get(0),foes,[],()=>0)
 assert.equal(p.hp,5000)
 after(p,arts.get(0),foes,[{cell:0},{cell:0},{cell:1}],()=>0)
 assert.equal(p.hp,5200)
})
test('純陰主動溢療1000%，零溢出無追傷',()=>{
 const p={build:profile({...sample(0),physique:25,maxHP:10000,maxMP:1000,companions:[]})}
 reset(p)
 const e={cell:0,hp:10000,max:10000}
 after(p,arts.get(3),[e],[],()=>0,null,0,true)
 assert.equal(e.hp,10000)
 after(p,arts.get(3),[e],[],()=>0,null,100,true)
 assert.equal(e.hp,9000)
})
import {thorns44,path44} from './path44.mjs'
import {add44} from './dot44.mjs'
import {enemyTurn} from './battle-effects.mjs'
test('金身反震用雙防轉換顯示單位，低階反震維持',()=>{
 assert.equal(thorns44(320,180),5000)
 assert.equal(thorns44(3672,229),39010)
 assert.equal(shock37(3,90,10),30)
})
test('道體毒傷和劍體穿透逐層保留',()=>{
 const d={values:[]}
 for(const id of [24,25,7])add44(d,'poison',10,1,100,id)
 assert.deepEqual(d.values,[100,400,100])
 const b={values:[]}
 for(const id of [42,43])add44(b,'bleed',6,1,100,id)
 assert.deepEqual(b.bypass,[.70,.75])
 assert.equal(path44(43).crit,20)
})
test('太極爆裂施加混亂，王半時，同目標冷卻且不吃隊友刷新',()=>{
 for(const chief of [false,true]){
  const e={chief,hp:1000,cell:0,basic:100}
  function blast(now){
   e.blast44=false
   bodyHit44(20,1,'火',e,now,()=>0,{layers:()=>1,consume(){},hit(){}})
  }
  blast(100)
  const duration=chief?2000:4000
  assert.equal(e.confuse188,100+duration)
  blast(7900);assert.equal(e.confuse188,100+duration)
  blast(8100);assert.equal(e.confuse188,8100+duration)
  const target={time29:8200,hp:500}
  enemyTurn(e,target,()=>1,()=>{})
  assert.equal(target.hp,500)
  assert.equal(e.hp,950)
 }
})
test('太極水火招式合計兩系，普攻和其他元素不變',()=>{
 for(const e of ['水','火']){
  assert.equal(pathFactor44(20,1,e,false),1.7)
  assert.equal(pathFactor44(20,0,e,false),1.35)
  assert.equal(pathFactor44(19,1,e,false),1.25)
 }
 assert.equal(pathFactor44(20,1,'雷',false),1)
})
