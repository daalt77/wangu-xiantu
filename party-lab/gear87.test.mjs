import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import {lordGear44,realm,depth,encounter} from './encounter.mjs'
import {lord77,pierce77} from './lord77.mjs'
import {bossAim51,bossBreak51} from './rules37.mjs'
import {monster44,foePower44} from './control44.mjs'
import route from './route.mjs'
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8')
const fn=name=>{const i=html.indexOf('function '+name+'(');assert.ok(i>=0);return html.slice(i,html.indexOf('\n}',i)+2)}
const solo={};vm.runInNewContext(['lordGear44','bossAim51','bossBreak51'].map(fn).join('\n')+'\n'+html.slice(html.indexOf('const lordTable77='),html.indexOf('function race77(')),Object.assign(solo,{dexAim52:d=>d*.0005,dexBreak52:d=>d*.06}))
const no=(gear,slot)=>gear.filter(g=>g.slot!==slot)
test('112 lord loadouts: seal HP, weapon attacks and penetration, ring accuracy and guard break',()=>{
 for(let z=1;z<=112;z++){
  const r=realm(z),gear=lordGear44(r),weapon=gear.find(g=>g.slot==='weapon')
  assert.deepEqual(JSON.parse(JSON.stringify(solo.lordGear44(r))),gear)
  for(const paired of [false,true]){
   const full=lord77(r,paired),unarmed=lord77(r,paired,no(gear,'weapon'))
   const raw=encounter(z,6,0,paired,1,5).enemies[0].max
   const bare=lord77(r,paired,no(gear,'seal'))
   assert.ok(Math.round(raw*full.hp)>Math.round(raw*bare.hp))
   assert.ok(Math.abs(full.hp/bare.hp-1-gear.find(g=>g.slot==='seal').pct/100)<1e-10)
   assert.ok(Math.abs(full.atk/unarmed.atk-1-weapon.pct/100)<1e-10)
   assert.deepEqual(JSON.parse(JSON.stringify(solo.lord77(r,paired))),full)
   assert.equal(full.atk,bare.atk);assert.equal(full.hp,unarmed.hp)
  }
  const m=monster44(z,r,6,false,0,5,route[z-1][2])
  Object.assign(m,{rank77:r,level51:1+Math.round(depth(z,6)*84)})
  for(const magic of [false,true]){
   const base=foePower44(10000,m,magic)
   assert.ok(base*lord77(r).atk>base*lord77(r,false,no(gear,'weapon')).atk)
   assert.ok(Math.abs(pierce77(m,'招式',magic,100)-pierce77({...m,gear:no(gear,'weapon')},'招式',magic,100)-weapon.pierce*1.05)<1e-8)
  }
  const bare={...m,gear:no(gear,'ring')}
  for(const [key,f] of [['bossAim51',bossAim51],['bossBreak51',bossBreak51]]){
   assert.equal(solo[key](6,m),f(6,m));assert.ok(f(6,m)>=f(6,bare))
   assert.equal(f(5,m),f(5,bare))
  }
  assert.equal(monster44(z,r,5,false,0,5,'小王').gear.length,0)
 }
})
