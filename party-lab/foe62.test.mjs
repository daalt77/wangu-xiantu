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
test('無框三弧爪波與命中粒子，燃燒不觸發爪擊',()=>{
 const layers=[]
 const document={body:{append:n=>layers.push(n)},createElement:()=>({
  style:{},setAttribute(){},animate(frames,opts){return this.anim=opts}
 })}
 const impact=Function('document','const point226=()=>[100,100],contact28={enemy:355},flight28=ms=>ms;'+section('beastImpact62','bossCue50')+'return beastImpact62')(document)
 const card={getBoundingClientRect:()=>({width:86})}
 for(const strong of [true,false]){
  layers.length=0
  const ms=impact(strong?'rend':'claw',card,card,strong)
  assert.equal(layers.length,3)
  for(const n of layers)assert.match(n.innerHTML,/width:100%;height:100%;margin:0;background:none;border:0/)
  assert.equal(layers[0].innerHTML.match(/<g /g).length,3)
  assert.equal(layers[1].innerHTML.match(/<path /g).length,strong?26:18)
  assert.equal(layers[1].anim.delay,ms)
  assert.equal(layers[2].anim.delay,ms)
 }
 layers.length=0
 impact('ember',card,card,false)
 assert.equal(layers.length,1)
 assert.equal(layers[0].innerHTML.includes('<g '),false)
})
test('羽襲、咬擊、震波與狐火共用無框粒子，限制同屏附加動畫',()=>{
 const layers=[],reduced={matches:false}
 const document={body:{append:n=>layers.push(n)},getElementsByClassName:()=>layers,createElement:()=>({
  style:{},setAttribute(){},animate(frames,opts){return this.anim=opts}
 })}
 const {impact,burst}=Function('document','reduced','const current=0,offline45=false,atGate=false,D={},point226=()=>[100,100],contact28={enemy:355},flight28=ms=>ms;'+section('burst64','bossCue50')+'return {impact:beastImpact62,burst:burst64}')(document,reduced)
 const card={offsetWidth:88,isConnected:true,animate(){},getBoundingClientRect:()=>({width:88})}
 for(const kind of ['feather','bite','wave','foxFire','quake','slam']){
  layers.length=0
  const ms=impact(kind,card,card,true)
  assert.equal(layers.at(-1).anim.delay,ms)
  assert.equal(layers.at(-1).innerHTML.match(/<path transform="rotate/g).length,26)
  assert.ok(layers.every(n=>n.innerHTML.includes('background:none;border:0')))
 }
 layers.length=0
 reduced.matches=true
 burst(card,'#ff0000',560,true)
 assert.equal(layers.length,0)
 reduced.matches=false
 for(let i=0;i<16;i++)burst(card,'#42ffcf',560,true)
 assert.equal(layers.length,12)
 assert.equal(layers[0].anim.delay,560)
 assert.equal(layers[0].innerHTML.match(/<path transform="rotate/g).length,12)
})
