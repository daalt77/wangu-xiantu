import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {guardRate37,opposed52,bossAim51,bossBreak51} from './rules37.mjs'
import {defend37} from './battle-effects.mjs'
import {act,sample,profile,reset} from './hero.mjs'
import {advance,nextWave,step,view} from './room.mjs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
test('solo and server use DEX only once, overcap survives a cut',()=>{
 const c={stat:()=>100,boost31:()=>0,mod:()=>0,value29:()=>0,clock89:{},breakFromBooks:()=>0}
 const part=(a,b)=>html.slice(html.indexOf('function '+a+'('),html.indexOf('function '+b+'('))
 vm.runInNewContext(part('dexAim52','counter37')+part('gearBreak52','breakSkill')+part('hitBudget44','defenses44')+html.split('\n').find(l=>l.startsWith('function hitRate188(')),c)
 assert.equal(c.hitRate188(),1.05);assert.equal(c.breakPassive(),6)
 assert.equal(bossAim51(0,{dex:100}),.05);assert.equal(bossBreak51(0,{dex:100}),6)
 for(const g of [guardRate37,c.guardRate37]){
  assert.equal(g({base:90,limit:75},false,0,20),70)
  assert.equal(g({base:90,limit:75},false,0,10),75)
 }
 assert.equal(opposed52(.8,.1,.6),.6)
})
test('defend37 keeps excess evasion and block until attacked',()=>{
 const m=Object.assign((e,d)=>d,{monster:()=>({dex:200})})
 for(const [dodge,base,roll,hp] of [[.8,0,.55,1000],[.6,0,.55,900],[0,90,.70,980],[0,75,.70,900]]){
  const p={build:{maxHP:1000,guard37:{dodge,base,limit:75,physical:0,spell:0,hp:0,mp:0,def:0}},hp:1000,pets:[]}
  defend37({hp:1000},p,100,()=>roll,()=>{},'',m)
  assert.equal(p.hp,hp)
 }
})
test('DEX also pierces enemy guard on regular attacks',()=>{
 for(const wisdom of [0,100]){
 const p={build:profile({...sample(0),wisdom,companions:[],rates42:{0:{hit:1,cut:0,crit:0}}})}
 reset(p)
 const e={cell:0,hp:5000,max:5000}
 act(p,[p],[e],()=>.12,Object.assign((e,d)=>d,{guard42:()=>15,evasion44:()=>0}))
 assert.equal(e.hp<5000,!!wisdom)
 }
})
test('actual room progression DEX hit in solo and paired rooms with synchronized views',()=>{
 for(const n of [1,2])for(const wisdom of [0,100]){
 const kit=profile({...sample(0),wisdom,companions:[],rates42:{0:{hit:1,cut:0,crit:0}}})
 let r=step(null,'a',{seq:1,action:'create'},0,kit)
 if(n===2)r=step(r,'b',{seq:1,action:'join'},0,kit)
 r.zone=3;nextWave(r);r.players[0].wait=1;r.seed=1945
 const e=r.fight.enemies[0];e.hp=e.max=999999
 advance(r,r.at+2)
 assert.equal(e.hp<999999,!!wisdom)
 if(n===2)assert.deepEqual(view(r,'a').fight,view(r,'b').fight)
 }
})
test('all 672 slots run 5s with solo and paired server builds, no view divergence',()=>{
 for(const paired of [false,true])for(let zone=1;zone<=112;zone++)for(let pass=0;pass<6;pass++){
  let r=step(null,'a',{action:'create',seq:1},0,true)
  if(paired)r=step(r,'b',{action:'join',seq:1},0,true)
  r.zone=zone;r.pass=pass
  for(const p of r.players)Object.assign(p.build,{wisdom:100,physique:0,maxHP:10000000,companions:[],guard37:{limit:75,base:90,spell:0,physical:0,def:0,dodge:.72,hp:0,mp:0}})
  r=step(r,'a',{action:'push',zone,wave:r.wave,seq:2},0,true)
  assert.equal(r.fight.slot,pass+1)
  const e=r.fight.enemies[0];e.hp=e.max=1e7
  advance(r,5000)
  assert.ok(r.events.some(x=>x.incoming?.length))
  assert.ok(r.players.every(p=>Number.isFinite(p.hp)))
  if(paired)assert.deepEqual(view(r,'a').fight,view(r,'b').fight)
 }
})
test('solo UI raw avoidance and guard match room guard inputs',()=>{
 const c={id49:()=>0,clock89:{},giftBuff44:()=>0,value29:()=>0,voidDodge44:()=>0,live188:()=>false,boost31:()=>0,echoTimers:{},mod:()=>0,rune:()=>0,spirit57:()=>false,stat:()=>800,innate:()=>false,data:{slots:[]},trait:()=>0,baseGuard37:()=>({base:90,spell:0,limit:75})}
 const part=(a,b)=>html.slice(html.indexOf('function '+a+'('),html.indexOf('function '+b+'('))
 vm.runInNewContext(part('dexAim52','counter37')+part('block188','projectedGuard37')+part('dodgeChance','guardRecovery'),c)
 assert.equal(c.dodgeChance(true),.8)
 assert.equal(c.dodgeChance(false,.10),.6)
 c.id49=()=>30
 assert.equal(c.dodgeChance(false,.01),.75)
 c.id49=()=>0
 assert.equal(c.block188(false,20),70)
})
