import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {character} from './character.mjs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const scaled=new Function(html.match(/^function scaled30\(.*$/m)[0]+';return scaled30')()
const realms=[1,1.25,1.6,2.05,2.6,3.3,4.15,5.2,6.5,8.1,10]
const quality={普通:.55,精良:.7,稀有:.85,史詩:1,傳說:1.1,套裝:1}
test('all 7 gear slots, 11 realms, 6 qualities and 51 forge levels preserve stored gear',()=>{
  let count=0
  for(let slot=0;slot<7;slot++)for(const [q,factor] of Object.entries(quality))for(let forge=0;forge<=50;forge++){
    let last=0
    for(let realm=0;realm<11;realm++){
      const gear=Object.freeze({slot,v:(slot===0?10:4)+realm*(slot===0?5:1),q,gearTier77:realm})
      const value=scaled(gear,forge)
      assert.equal(value,Math.round(gear.v*(1000+18*forge)*factor*realms[realm])/1000)
      assert.ok(value>last)
      last=value;count++
    }
  }
  assert.equal(count,7*6*51*11)
  assert.equal(scaled({slot:2,v:5,q:'史詩',gearTier77:0},10)*10,59)
  assert.equal(scaled({slot:2,v:6,q:'精良',gearTier77:2},10)*10,79.3)
  assert.equal(scaled({slot:2,v:5},10)*10,59)
})
test('Cloud projection weapon and standalone formula agree across all realms and qualities',()=>{
 for(let r=0;r<11;r++)for(const q of Object.keys(quality))for(const level of [0,10,50]){
  const item={slot:0,id:'w',v:10+r*5,gearTier77:r,q,weaponSchool:'劍法'}
  const a={created:true,name:'測試',race:0,gender188:'男',form49:31,xp:14400000,realmIndex:10,realmSchema:11,items:[item],worn:{0:'w'},slotForge30:[level],moves:[-1,-1,-1,-1],slots:[-1,-1,-1],sequence:[0],knownBooks:[],pets:{},base248:4,room248:''}
  const doc={owner:'a',record:{schema:248,roomId:'',revision:4,state:JSON.stringify(a)},calculated:{revision:4,maxHP:600,maxMP:122,strength:10,root:20,agility:21,magic:10,wisdom:12,mind:14,attack:100,unlocked:[],mods:{},stages:{}}}
  assert.equal(character('a',doc).gear.attack,Math.round(scaled(item,level)))
  assert.equal(doc.record.state,JSON.stringify(a))
 }
})

import vm from 'node:vm'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
test('actual gear list/detail/bag HTML reflects score and distinct quality colors; no inventory mutation',()=>{
 const boot=readFileSync(new URL('check-affixes57.cjs',import.meta.url),'utf8').split('p.evaluate(()=>')[0]
 const ctx=vm.createContext({assert,console,require:createRequire(import.meta.url),__dirname:fileURLToPath(new URL('.',import.meta.url)),setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){},URL,performance,TextEncoder,TextDecoder,structuredClone,atob,btoa,crypto})
 ctx.global=ctx
 ctx.require=((r)=>name=>name==='vm'?{runInThisContext:s=>vm.runInContext(s,ctx)}:r(name))(ctx.require)
 vm.runInContext(boot,ctx)
 vm.runInContext(`
  const sample71=(q,name,v,realm,slot=2)=>tagGear({id:crypto.randomUUID(),name,q,v,gearTier77:realm,slot,mods:[],feed77:0})
  const old71=sample71('史詩','紫電靴',5,0)
  const pick71=sample71('精良','乘風靴',6,2)
  const rare71=sample71('稀有','渡海履',6,2)
  const normal71=sample71('普通','踏雲靴',6,2)
  const legend71=sample71('傳說','雷霆靴',6,2)
  const set71=sample71('套裝','風行靴',6,2)
  data.items=[normal71,pick71,old71,rare71,set71,legend71];data.worn={2:old71.id};data.slotForge30=[0,0,10,0,0,0,0]
  const raw71=JSON.stringify(data.items)
  let out71=''
  show=x=>{out71=x}
  // Capture actual HTML without a DOM. This does not test CSS layout.
  assert.equal(value10(old71,2),59);assert.equal(value10(pick71,2),79.3)
  assert.ok(score66(rare71)>score66(pick71)&&score66(pick71)>score66(normal71))
  const colors71=['普通','精良','稀有','史詩','傳說','套裝','特殊至寶'].map(q=>tint223({q}))
  assert.equal(new Set(colors71).size,7)
  assert.equal(sort188,true)
  current=1
  assert.ok(equippedRow29(2).includes('史詩・紫電靴'))
  findGear(2)
  const sorted71=[...data.items].filter(a=>!equipped(a)).sort(compare63)
  const rows71=[...out71.matchAll(/class="gearQuality71" style="color:([^"]+)">([^<]+)</g)]
  assert.deepEqual(rows71.slice(1).map(x=>x[2]),sorted71.map(a=>a.q+'・'+a.name))
  assert.deepEqual(rows71.slice(1).map(x=>x[1]),sorted71.map(a=>tint223(a)+'!important'))
  assert.equal(new Set(rows71.map(x=>x[1])).size,6)
  assert.ok(out71.includes('79.3'))
  // Isolate layout-only detail markup from the full panel calculations.
  swapSheet30=()=>'';describeGear=()=>'';progress77=()=>''
  detail223(pick71)
  assert.ok(out71.includes('<h2>'+qualityName71(pick71)))
  assert.ok(out71.includes(qualityName71(old71))&&out71.includes('79.3'))
  assert.ok(out71.includes('20.3'))
  tab=0;filter188=-1
  assert.deepEqual(stock().map(a=>a.name),sorted71.map(a=>a.name))
  assert.ok(tile223(pick71,0).includes(tint223(pick71)+'!important'))
  assert.equal(JSON.stringify(data.items),raw71)
  `,ctx)
})
