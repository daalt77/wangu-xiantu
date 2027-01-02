import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {inherit29,growth29,routes29,natal29,contracts29,wild29,sync29,unlock29,evolve29,titles29,effects29} from './beast29.mjs'
import {profile,reset,sample} from './hero.mjs'
import {petAct,protect29} from './battle-effects.mjs'
test('all eight roots, no repeated grants, legacy pets and fragment persistence',()=>{
 for(const [j,id] of natal29.entries()){
  let d={root49:j*2,pets:{20:true},knownBooks:[51,89,108,133]}
  sync29(d);sync29(d)
  assert.equal(d.pet2,id);assert.ok(d.pets[20]);assert.deepEqual(d.shards29,{})
  for(const k in contracts29)assert.ok(d.pets[k])
  for(let l=0;l<2;l++){
   for(let k=0;k<99;k++)unlock29(d,id,true)
   assert.equal(evolve29(d,id),false)
   unlock29(d,id,true);d=JSON.parse(JSON.stringify(d))
   d.realmIndex=l?3:1
   assert.equal(evolve29(d,id),false);assert.equal(d.shards29[id],100)
   d.realmIndex++
   assert.ok(evolve29(d,id));assert.equal(d.shards29[id],0)
  }
  d.shards29[id]=100;assert.equal(evolve29(d,id),false)
 }
 assert.equal(wild29.length,13)
})
test('all 78 stage names, art, three basics, skill, taunt, ignition and chill',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 assert.ok(html.includes(readFileSync(new URL('./beast29.mjs',import.meta.url),'utf8').replaceAll('export ','')))
 assert.equal(new Set(routes29.flat()).size,78)
 for(const [id,line] of routes29.entries())for(const [l,name] of line.entries()){
  const img=readFileSync(new URL('../beasts/'+name+'.webp',import.meta.url))
  assert.equal(img.toString('ascii',8,12),'WEBP')
  const p={build:profile({...sample(0),companions:[id],evo29:{[id]:l}})}
  reset(p);const u=p.pets[0];assert.equal(u.name,name)
  const f=[0,1,2].map(cell=>({cell,hp:100000,max:100000}))
  const run=()=>petAct(p,u,f,()=>.1,null,[p],1000)
  for(let j=0;j<3;j++)assert.equal(run().name,'普攻')
  const ev=run()
  assert.equal(ev.name,titles29[id][l]);assert.ok(effects29[id][l])
  assert.ok(f.every(x=>Number.isFinite(x.hp)))
  if(id===4)assert.equal(f[0].dots.fire.values.length,2+l)
  if(id===21)assert.equal(f[0].cold29,2+l)
  if(id===1)assert.equal(p.buff29.wind.end,7000+l*2000)
  if(id===5){assert.equal(f[0].rage29,9000+l*4000);p.time29=2000;assert.equal(protect29(f[0],p,100,()=>1),110);assert.equal(f[0].tank29,0)}
 }
})
test('靈獸繼承主人的數值與三階倍率',()=>{
 assert.deepEqual(inherit29(11880,430,220),{hp:2970,atk:77,heal:33})
 assert.deepEqual([0,1,2].map(growth29),[1,1.35,1.70])
})

test('overflow becomes universal, no retroactive conversion',()=>{
 const d={pets:{0:true,1:true},shards29:{0:130,1:99},realmIndex:4}
 unlock29(d,0,true);assert.equal(d.shards29[0],130);assert.equal(d.wildShard41,1)
 assert.ok(evolve29(d,1));assert.equal(d.wildShard41,0);assert.equal(d.shards29[1],0)
 d.evo29[1]=2;unlock29(d,1,true);assert.equal(d.wildShard41,1)
})

import {expireCarp62} from './battle-effects.mjs'
test('鯉魚全隊雙上限，不直接補值，刷新不疊加，期滿還原，三階單體免死',()=>{
 for(const l of [0,1,2])for(const duo of [false,true]){
  const make=()=>{const p={build:profile({...sample(0),companions:[20],evo29:{20:l}})};reset(p);p.build.maxHP=10000;p.build.maxMP=1000;p.hp=4000;p.mp=600;return p}
  const p=make(),party=duo?[p,make()]:[p],low=party.at(-1)
  low.hp=2000
  const cast=now=>{p.pets[0].charge=3;petAct(p,p.pets[0],[{hp:99999,max:99999,cell:0}],()=>.1,null,party,now)}
  cast(1000);cast(8000)
  for(const x of party){
   expireCarp62(x,15999)
   assert.deepEqual([x.build.maxHP,x.build.maxMP,x.hp,x.mp],[[10500,10800,11000][l],[1050,1080,1100][l],x===low?2000:4000,600])
   assert.equal(x.buff29?.regen,undefined)
   assert.equal(x.buff29?.rescue?.v,l===2&&x===low?1:undefined)
   x.hp=x.build.maxHP;x.mp=x.build.maxMP;expireCarp62(x,16000)
   assert.deepEqual([x.hp,x.mp,x.build.maxHP,x.build.maxMP],[10000,1000,10000,1000])
  }
 }
})

import {step,nextWave,advance} from './room.mjs'
import vm from 'node:vm'
test('單人靈獸優先，嘲諷覆蓋、群攻保留、倒下後回到主人',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 const c={team:[null,{hp:1},{hp:0}],h:100,clock89:{ms:1},companionPet177:()=>null}
 vm.runInNewContext(html.slice(html.indexOf('function targets177('),html.indexOf('function firstWolf194(')),c)
 assert.equal(c.targets177({},null,true)[0],1)
 assert.equal(c.targets177({rage29:10,tank:3},null,true)[0],3)
 assert.equal(c.targets177({},null,false).length,2)
 c.team[1].hp=0;assert.equal(c.targets177({},null,true)[0],3)
})
for(const slot of [0,1,6])test('雙人優先選存活靈獸，保留嘲諷和群攻 '+slot,()=>{
 for(const mode of ['pet','taunt','dead',...(slot===6?['all']:[])]){
  const kit=profile({...sample(0),companions:[2],rank:2,maxHP:50000})
  let r=step(null,'a',{action:'create',seq:1},0,kit)
  r=step(r,'b',{action:'join',seq:1},0,kit)
  r.zone=29;r.pass=slot?slot-1:0;r.push=!!slot
  for(const p of r.players){p.build=kit;p.until=1e7}
  nextWave(r)
  const e=r.fight.enemies[0];e.wait=1
  r.players[0].pets[0].hp=0
  if(mode==='dead')r.players[1].pets[0].hp=0
  if(mode==='taunt'){e.rage29=1000;e.tank29=0}
  if(mode==='all')r.fight.boss.cast=5
  advance(r,10)
  const hits=r.events.filter(x=>x.enemy===e.cell).flatMap(x=>x.incoming||[])
  if(mode==='all'){assert.ok(hits.some(x=>x.slot===-1)&&hits.some(x=>x.slot===0));continue}
  if(mode==='pet')assert.ok(hits.some(x=>x.i===1&&x.slot===0))
  else {assert.ok(!hits.some(x=>x.slot===0));if(slot)assert.ok(hits.some(x=>x.slot===-1))}
 }
})
