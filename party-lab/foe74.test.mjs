import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {foeKind74,foeApply74,foeList74,foeTick74,foeDue74} from './foe74.mjs'
import {step,view} from './room.mjs'
import {defend37} from './battle-effects.mjs'
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
const html=read('../index.html')
test('solo shares cloud implementation and maps weapon skills and species',()=>{
 assert.ok(html.includes(read('foe74.mjs').slice(read('foe74.mjs').indexOf('function foeKind74'))))
 for(const [key,list] of Object.entries({poison:['星斑蛛','永夜蛇','碧瘴蜈皇'],bleed:['霧鬃幻狼','血羽鉤隼','山虎','黑豹'],fire:['赤焰狐'],volt:['天雷獸'],daze:['負島龍龜']}))
  for(const title of list)assert.equal(foeKind74(title,'普攻'),key)
 assert.equal(foeKind74('劍客','踏隙斬'),'')
 assert.equal(foeKind74('扇客','十里紅霧'),'fire')
})
const bite=(p,t=0,r=0,immune=false,res=0)=>foeApply74(p,'星斑蛛','普攻',100,t,()=>r,res,immune)
test('player proc boundary, protection, immunity, independent clocks, poison resistance',()=>{
 const p={}
 bite(p,0,.45);bite(p,0,0,true);bite(p,0,0,false,100)
 assert.equal(p.foe74,undefined)
 bite(p,0,.449);bite(p,500)
 const x={hp:1000,max:1000,shield:300,monster:{poisonRes47:50}}
 for(const t of [1000,1500,2000,2500,3000,3500]){
  assert.equal(foeDue74(p.foe74),t)
  foeTick74(p.foe74,t,x,()=>{})
 }
 assert.equal(x.hp,910);assert.equal(x.shield,300)
 assert.deepEqual(foeList74(p.foe74,3500),[])
})
test('charge loss once, refresh, shock cap, bleed and burn absorb',()=>{
 const p={};let lost=0
 for(const n of ['巨猿','巨猿',...Array(7).fill('雷獸'),'火狐','野狼'])
  foeApply74(p,n,'',100,0,()=>0,0,false,null,()=>lost++)
 assert.equal(lost,1);assert.equal(p.foe74.volt44,5)
 const x={hp:1000,max:1000,shield:300,monster:{def:0}}
 foeTick74(p.foe74,1000,x,()=>{})
 assert.equal(x.hp,1000);assert.ok(x.shield<265)
 assert.ok(!foeList74(p.foe74,8000).some(a=>a[0]==='感電'))
})
function fight(){
 let r=step(null,'a',{action:'create',seq:1},0,true)
 r=step(r,'b',{action:'join',seq:1},0,true)
 r.zone=29;r.pass=0
 for(const p of r.players){p.build.physique=0;p.build.maxHP=10000000;p.build.basicOnlyG=true;p.build.companions=[]}
 r=step(r,'a',{action:'push',zone:29,wave:r.wave,seq:2},0,true)
 assert.equal(r.fight.enemies[0].title,'星斑蛛')
 return r
}
test('real spider, evasion, hit, room tick, both clients see only bitten hero',()=>{
 let r=fight()
 const p=r.players[0],e=r.fight.enemies[0]
 p.build.guard37={dodge:.6,physical:0,base:0,limit:90}
 assert.equal(defend37(e,p,100,()=>0,()=>{}),false)
 assert.ok(!p.foe74)
 p.build.guard37.dodge=0
 defend37(e,p,100,()=>.1,()=>{})
 assert.equal(p.foe74.poison.values.length,1)
 for(const uid of ['a','b'])assert.deepEqual(view(r,uid).party.map(x=>x.foe74),[[['中毒',1,'3秒']],[]])
 for(const actor of [...r.fight.enemies,...r.players])actor.wait=5000
 r=step(r,'a',{action:'sync',seq:3},1100,true)
 assert.ok(r.events.some(e=>e.dot==='poison'&&e.incoming[0].i===0&&e.incoming[0].damage>0))
 assert.ok(!r.players[1].foe74)
})
test('neutral control retains previous 343 HP at six seconds; cleansing and new waves remove poison',async()=>{
 const {nextWave}=await import('./room.mjs')
 const send=(r,uid,action,now)=>step(r,uid,{action,seq:(r?.players.find(p=>p.uid===uid)?.lastSeq||0)+1,zone:r?.zone,wave:r?.wave},now)
 let r=send(send(send(null,'a','create',0),'b','join',0),'a','push',0)
 r.fight.enemies[0].title='隨行護衛'
 r=send(r,'a','sync',6000)
 assert.equal(view(r,'a').hp,343)
 r=fight()
 bite(r.players[0]);r.players[0].clean29=3000
 r=step(r,'a',{action:'sync',seq:3},1100,true)
 assert.ok(!r.players[0].foe74)
 bite(r.players[1]);nextWave(r)
 assert.ok(!r.players[1].foe74)
})
test('execute solo inline spider code and compare each tick to cloud',()=>{
 const part=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)))
 const solo=Function(part('function bossWeapon51(','function bossMove51(')+part('function charged44(','function discharge44(')+part('const rules44={fire:','function kind44(')+part('function foeKind74(','function states196(')+';return {foeApply74,foeTick74,foeList74}')()
 function run(api){
  const p={},log=[],x={hp:2500,max:2500,shield:50,monster:{def:200,poisonRes47:25,res47:{火:20}}}
  for(const title of ['星斑蛛','星斑蛛','火狐','巨狼','雷獸'])api.foeApply74(p,title,'普攻',120,0,()=>.1,0)
  for(let t=1000;t<=4000;t+=1000){
   api.foeTick74(p.foe74,t,x,(...hit)=>log.push(hit))
   log.push([x.hp,x.shield,api.foeList74(p.foe74,t)])
  }
  return log
 }
 assert.deepEqual(run(solo),run({foeApply74,foeTick74,foeList74}))
})
test('cleanse removes party ailments and protection blocks new ones even on patrol',async()=>{
 const {reply}=await import('./bosses.mjs')
 for(const patrol of [false,true]){
  const r=fight(),e=r.fight.enemies[0]
  if(patrol)delete r.fight.boss
  for(const p of r.players)bite(p)
  reply(r,0,{id:3},{hits:[]})
  assert.ok(r.players.every(p=>!p.foe74))
  reply(r,0,{id:4},{hits:[]})
  const p=r.players[1]
  p.build.guard37={dodge:0,physical:0,base:0,limit:90}
  defend37(e,p,100,()=>.1,()=>{})
  assert.ok(!p.foe74)
  p.time29=5001
  defend37(e,p,100,()=>.1,()=>{})
  assert.equal(p.foe74.poison.values.length,1)
 }
})
