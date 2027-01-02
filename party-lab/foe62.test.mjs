import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import route from './route.mjs'
import {bossWeapon51,bossMove51} from './rules37.mjs'
const read=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8')
const html=read('../index.html')
const section=(a,b)=>html.slice(html.indexOf('function '+a+'('),html.indexOf('function '+b+'('))
const init=section('gearOwnerWeapon','resolveAttackSchool')+section('foeFX51','bossCue50')+section('point226','layer226')
const {style,fx,schools}=Function('bossWeapon51','bossMove51','gearFits','combat98',
 'const '+html.match(/gearSchools=\[.*?\]/)[0]+
 ';const reduced={matches:false},document={},current=0,D={},offline45=false,atGate=false,flight28=ms=>ms;'+init+
 'return {style:foeStyle62,fx:foeFX51,schools:gearSchools}')(bossWeapon51,bossMove51,()=>true,{foe62:()=>true,visualTiming:()=>({first:.6})})
test('boss and minor boss presentation coverage',()=>{
 for(const row of route)for(const title of [row[2],...row[3]])assert.ok([...schools,'wave','claw','feather','bite'].includes(style(title)),title)
 for(const [title,type] of Object.entries({'映魂妖狐王':'claw','血羽鉤隼':'feather','負島龍龜':'wave','霧鬃幻狼':'bite'}))assert.equal(style(title),type)
 for(const [name,type] of Object.entries({'斷岳・震波':'quake','萬鈞・追擊':'slam','赤鬃獅・裂喉':'rend','狐火燎原':'foxFire'}))assert.equal(style('映魂妖狐王',name),type)
})
test('equipped school overrides role and shares player timing',()=>{
 for(const weaponSchool of schools){
  const actor={worn:[3],items:[{id:3,weaponSchool}]}
  assert.equal(style('城尉','普攻',actor),weaponSchool)
  assert.equal(fx({offsetWidth:1},{offsetWidth:1},'城尉','普攻',actor),600)
 }
 assert.ok(html.includes('if(!shot.visualOnly62&&!shot.surface'))
})
test('solo and cloud pass attacker to shared presentation',()=>{
 assert.ok(html.includes('target,a.n,name,a)'))
 assert.ok(html.includes('foeFX51(actor,target,event.foeName51,event.name,event.foe62)'))
 assert.ok(read('adventure25.mjs').includes('foe62,foeName51:foe62?.title'))
})
test('beast animation contact, cleanup and reduced motion',()=>{
 const nodes=new Set(),reduced={matches:false}
 const document={body:{append:n=>nodes.add(n)},createElement:()=>({
  style:{},setAttribute(){},animate(frames,opts){
   assert.ok(frames.every(f=>!f.transform.includes('NaN')))
   return this.animation={...opts}
  },remove(){nodes.delete(this)}
 })}
 const play=Function('document','reduced',
  'const gearSchools=[],current=0,D={},offline45=false,atGate=false,contact28={enemy:355},clock89={ms:0};'+init+
  section('flight28','onContact28')+'return foeFX51')(document,reduced)
 const card=top=>({offsetWidth:100,getBoundingClientRect:()=>({left:20,top,width:100,height:120}),animate(){}})
 for(const [title,name] of [['狐'],['鷹'],['狼'],['龜'],...['斷岳・震波','萬鈞・追擊','赤鬃獅・裂喉','狐火燎原'].map(n=>['狐',n])]){
  const flight=play(card(120),card(480),title,name)
  assert.equal(flight.ms,name?475:355)
  assert.equal(flight.animation.duration,flight.ms)
  assert.ok(nodes.size>=2&&nodes.size<=4)
  for(const node of nodes)node.animation[name?'onfinish':'oncancel']()
  assert.equal(nodes.size,0)
 }
 reduced.matches=true
 assert.equal(play(card(120),card(480),'狐'),undefined)
 assert.equal(nodes.size,0)
})
