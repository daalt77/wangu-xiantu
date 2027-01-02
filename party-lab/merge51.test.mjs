import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import arts from './arts.mjs'
import route from './route.mjs'
import {monster44} from "./control44.mjs"
import {depth,realm} from "./encounter.mjs"
import {bossBreak51,bossAim51,bossMove51,bossWeapon51,guardCheck37} from './rules37.mjs'
import {clampHeal} from './battle-effects.mjs'
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8')
test('boss accuracy and block penetration, forced guard stays guaranteed',()=>{
 const g={base:50,spell:0,limit:75}
 const m={level51:300,dex:30,agi:40,str:140,int:130,def:160,allRes47:25}
 for(const slot of [1,5,6]){
  const boosted={...m,dex:m.dex+10}
  assert.ok(Math.abs(bossAim51(slot,boosted)-bossAim51(slot,m)-.005)<1e-10)
  assert.ok(Math.abs(bossBreak51(slot,boosted)-bossBreak51(slot,m)-.6)<1e-10)
  for(const magic of [true,false]){
   const check=(x,forced=false,stats=m)=>guardCheck37(g,magic,0,forced,0,()=>x,slot,stats)
   const edge=(50-bossBreak51(slot,m))/100
   assert.equal(check(edge-.003),'格擋')
   assert.equal(check(edge-.003,false,boosted),'')
   assert.equal(check(edge+.001),'')
   assert.equal(check(.99,true,boosted),'格擋')
  }
 }
 assert.equal(bossAim51(0,m),.015);assert.ok(Math.abs(bossBreak51(0,m)-1.8)<1e-12)
})
test('112 territories, 672 boss slots scale by native level within role caps',()=>{
 for(let slot=1;slot<=6;slot++){
  let a=0,b=0
  for(let z=1;z<=112;z++){
   const m=monster44(z,realm(z),slot,false,0,5,'王')
   m.level51=1+Math.round(depth(z,slot)*84)
   const hit=bossAim51(slot,m),cut=bossBreak51(slot,m)
   assert.ok(hit>=a&&cut>=b,z+' / '+slot)
   assert.ok(hit<=(slot===6?.16:.10)&&cut<=(slot===6?23:14))
   a=hit;b=cut
  }
 }
})
test('all 112 regions use valid player art, unchanged special mechanics',()=>{
 assert.equal(route.length,112)
 const solo={};vm.runInNewContext(html.slice(html.indexOf('function bossWeapon51('),html.indexOf('// Total evasion offset',html.indexOf('function bossWeapon51('))),solo)
 for(const [, ,lord,minis] of route)for(const name of [lord,...minis]){
  for(const key of ['瀾甲迴潮','攝靈嘯'])assert.equal(bossMove51(name,key),null)
  for(const key of ['追風雙擊','破山爪','獵魂三噬','裂石重擊']){
   const m=bossMove51(name,key),row=arts.find(x=>x[0]===m.id)
   assert.deepEqual({...solo.bossMove51(name,key)},m)
   assert.deepEqual([m.name,m.power,m.fx,m.wide],[m.id===51?'枯木抽芽':row[1],row[3]/100,({155:'棍法',24:'雷系',2:'雷系',28:'火系',201:'火系'})[m.id]||row[4],row[5]==='全體'])
  }
 }
 assert.deepEqual(['負劍白猿','斷戟騎兵','風弩校尉','夢境琴師','劍羽鷹'].map(bossWeapon51),['劍法','槍法','弓法','琴法',''])
})
test('control onset once, refresh suppressed, reapplication visible',()=>{
 const out=[],c={rune51:(n,x)=>out.push(x)},n={}
 vm.runInNewContext(html.slice(html.indexOf('function controlFX51('),html.indexOf('function foeFX51(')),c)
 for(const s of [[['冰凍']], [{name:'冰凍'}],[],[{name:'冰凍'}],[{name:'混亂'}]])c.controlFX51(n,s,1)
 assert.deepEqual(out,['冰凍','冰凍','混亂'])
})
test('actual gain excludes overheal, keeps separate leech and healing',()=>{
 const p={hp:100,build:{maxHP:120}}
 clampHeal(p,9);clampHeal(p,80,false,'drain51');clampHeal(p,12)
 assert.deepEqual([p.hp,p.regen51,p.drain51],[120,9,11])
})
import {spellHits188} from './rules37.mjs'
import {spellElement47} from './elements47.mjs'
import {effects} from './catalog.mjs'
test('shared arts resolve the player elemental type',()=>{
 for(const name of ['雷','火','棍','扇','琴','劍'])for(const old of ['追風雙擊','破山爪']){
  const m=bossMove51(name,old)
  if(m.id===92)continue
  assert.ok(spellHits188.has(m.name))
  assert.equal(spellElement47(m.name),effects[m.id][0])
 }
})
test('configured moves precede training moves in cast order',()=>{
 const c={atlasElements:['火'],moveElement:()=> '火',skills:[0,1,2,3,4],schools226:[],practices227:()=>[],ids195:()=>[2,3],order176:()=>[1,0],data:{},record31:()=>true,worn:()=>null,allowed188:i=>i,volume221:id=>({id}),training42:id=>id===4?'主修':'',move242:i=>({level:i}),btn:t=>'<button>'+t+'</button>',moveIcon195:i=>'招'+i,arm227:()=>'',school226:()=>'',practice227:()=>''}
 vm.runInNewContext(html.slice(html.indexOf('function movePicker188('),html.indexOf('function clean188(')),c)
 assert.deepEqual(c.movePicker188(1).match(/招[1-4]/g),['招3','招2','招4','招1'])
})
