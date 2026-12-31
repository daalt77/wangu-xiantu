import test from 'node:test'
import assert from 'node:assert/strict'
import {act,arts,profile,reset,select,stats} from './hero.mjs'
import {defend37,stack} from './battle-effects.mjs'
const foe=()=>({hp:1e6,max:1e6,cell:4})
function hero(id,extra={}){
 const p={build:profile({rank:1,attack:600,maxHP:2000,maxMP:5000,agility:0,books:{},levels:{},moves:[id,-1,-1,-1],slots:[],sequence:[],unlocked:[id],...extra})}
 reset(p);p.swings=3;return p
}
function cast(id,extra={},e=foe(),chance=.5){
 const p=hero(id,extra)
 const event=act(p,[p],[e],()=>chance)
 return event.hits[0].damage
}
test('法術和反擊類主擊可暴擊，格擋自動反擊獨立暴擊',()=>{
 for(const id of [291,54]){
  const rates42={[id]:{crit:20,mult:1.62,hit:1}}
  assert.ok(Math.abs(cast(id,{rates42},foe(),.1)/cast(id,{rates42},foe(),.7)-1.62)<.01)
 }
 const damage=v=>{
  const p=hero(54,{guard37:{base:100,limit:85,spell:0,def:100,physical:0,magical:0,dodge:0,hp:0,mp:0},rates42:{0:{crit:80,mult:2}}})
  p.ward=true;const e=foe();defend37(e,p,100,()=>v,()=>{});return e.max-e.hp
 }
 assert.equal(damage(.1),2*damage(.9))
})
test('護道第四次格擋爆裂，群攻不消耗其他護盾',()=>{
 const p=hero(54,{dao42:[115],guard37:{base:100,limit:85,spell:0,def:100,physical:0,magical:0,dodge:0,hp:0,mp:0}})
 const foes=[foe(),{...foe(),cell:1}],mitigate=Object.assign((e,d)=>d,{foes})
 p.shield=500
 const log=[]
 for(let i=1;i<=4;i++){p.ward=true;defend37(foes[0],p,100,()=>.3,x=>log.push(x),'',mitigate);assert.equal(p.gold45,(i%4)*100)}
 assert.equal(p.shield,420)
 assert.deepEqual(log.filter(x=>x.name==='金身護道').map(x=>x.hits.map(y=>y.damage)),[[400,400]])
})
test('長河雙耗，血量不足改普攻，傷害加二成',()=>{
 const id=291,c=arts.get(id).cost,p=hero(id,{river45:true})
 assert.equal(stats(p.build,arts.get(id)).mana,c*4)
 p.hp=c;assert.equal(select(p).id,0)
 p.hp=2000;act(p,[p],[foe()],()=>.5)
 assert.equal(p.hp,2000-c);assert.equal(p.mp,5000-4*c)
 assert.ok(Math.abs(cast(id,{river45:true})/cast(id)-1.2)<.01)
})
test('連擊增傷、風招逐次累積並於新戰鬥重置',()=>{
 assert.ok(Math.abs(cast(247,{fan45:true})/cast(247)-1.12)<.01)
 const p=hero(4,{fan45:true})
 for(let i=0;i<7;i++){p.swings=3;act(p,[p],[foe()],()=>.5)}
 assert.equal(p.fan45,5);reset(p);assert.equal(p.fan45,0)
})
test('毒經每招每敵必疊一次，離火僅對首領追加倍率',()=>{
 const e=foe()
 cast(247,{gu45:true,extraCap:{poison:5},status42:0},e,.99)
 assert.equal(e.dots.poison.values.length,1);assert.equal(e.dots.poison.cap,20)
 const dot=(key,chief=false)=>{
  const t={...foe(),chief}
  stack({gu45:true,flame45:true,rank:0},t,key,()=>0,800,1,3,true)
  return t.dots[key].values[0]
 }
 assert.equal(dot('poison'),300);assert.equal(dot('fire'),300);assert.equal(dot('fire',true),375)
 assert.ok(Math.abs(cast(291,{flame45:true},{...foe(),chief:true})/cast(291)-1.25)<.01)
})

import {manualPen45,manualEcho45,divineShield45} from './path44.mjs'
test('槍弓門檻、失神感電魔穿與未裝備',()=>{
 const pen=(s,r,h=()=>true)=>manualPen45(h,s,'雷',r,true,2)
 assert.deepEqual(pen('槍法',.51),{phys:20,magic:35})
 assert.equal(pen('槍法',.5).phys,0)
 assert.equal(pen('弓法',.3).phys,35)
 assert.equal(pen('弓法',.31).phys,0)
 assert.deepEqual(pen('弓法',.3,()=>false),{phys:0,magic:0})
})
test('同目標共用琴鎚冷卻，首領混亂減半',()=>{
 const e={},cast=(s,t,b=true)=>manualEcho45(()=>true,e,s,true,t,b)
 cast('琴法',0);cast('琴法',5000);assert.equal(e.confuse188,2000)
 cast('琴法',10000,false);assert.equal(e.confuse188,14000)
 cast('鎚法',0);cast('鎚法',5999);assert.equal(e.volt44,1)
 cast('鎚法',6000);assert.equal(e.volt44,2)
})
test('本命補盾 6%，不削減既有高盾',()=>{
 assert.deepEqual([0,160,280].map(x=>divineShield45(x,1000)),[60,200,280])
})
test('八九玄功物法直擊與三種持續傷害分別只乘一次',()=>{
 for(const id of [54,291])assert.ok(Math.abs(cast(id,{awake89:true})/cast(id)-1.25)<.01)
 for(const key of ['fire','poison','bleed']){
  const value=awake89=>{
   const e=foe()
   stack({rank:1,awake89},e,key,()=>0,800,1,3,true)
   return e.dots[key].values[0]
  }
  assert.equal(value(true),Math.round(value(false)*1.25))
 }
})
import {boardStats46,ward46,venomBurst46,controlled46} from './path44.mjs'
import {receive,clampHeal} from './battle-effects.mjs'
import {advance,step} from './room.mjs'
test('雙人毒盾破裂、溢療、淨化與重連後獨立重生',()=>{
 let r=step(null,'a',{action:'create',seq:1},0,hero(51,{spring46:true}).build)
 r=step(r,'b',{action:'join',seq:1},0,hero(87,{chess46:true}).build)
 const [p,b]=r.players,e=r.fight.enemies[0]
 assert.equal(p.toxic46,300);assert.equal(b.toxic46,undefined)
 p.shield=0;clampHeal(p,1000);assert.equal(p.shield,500)
 receive(e,p,300,()=>{})
 assert.equal(e.dots.poison.values.length,1);assert.equal(p.toxic46,0);assert.equal(p.shield,500)
 p.hp=410;p.shield=0;receive(e,p,20,()=>{})
 assert.equal(p.hp,1190);assert.equal(p.purge46,true)
 p.hp=400;receive(e,p,10,()=>{});assert.equal(p.hp,390)
 for(const a of [...r.players,...r.fight.enemies])a.wait=20000
 r=JSON.parse(JSON.stringify(r))
 advance(r,14999);assert.equal(r.players[0].toxic46,0)
 advance(r,15000);assert.equal(r.players[0].toxic46,300)
 assert.equal(r.players[1].toxic46,undefined)
})
test('雙人棋局第三次施招，王三秒與普通六秒，暫停後精確結算',()=>{
 let r=step(null,'a',{action:'create',seq:1},0,hero(87,{chess46:true}).build)
 r=step(r,'b',{action:'join',seq:1},0,hero(51).build)
 const p=r.players[0],es=r.fight.enemies
 for(const u of [...r.players,...es])u.wait=20000
 for(const e of es)e.hp=e.max=1e7
 es[0].chief=true
 for(let n=1;n<=3;n++){
  p.swings=3;act(p,r.players,es,()=>.1)
  assert.equal(!!es[0].board46,n===3)
 }
 const stats={def:100,res47:{木:35},dodge:.12}
 assert.equal(boardStats46(es[1],stats,1).res47.木,25)
 assert.equal(boardStats46(es[1],stats,1).def,80)
 assert.ok(Math.abs(boardStats46(es[1],stats,1).dodge-.02)<1e-6)
 const before=es.map(e=>e.hp)
 r=JSON.parse(JSON.stringify(r))
 advance(r,2999);assert.equal(r.fight.enemies[0].hp,before[0])
 advance(r,3000);const boss=r.fight.enemies[0].hp
 assert.ok(boss<before[0]);assert.equal(r.fight.enemies[1].hp,before[1])
 advance(r,6000);assert.equal(r.fight.enemies[0].hp,boss);assert.ok(r.fight.enemies[1].hp<before[1])
})
test('毒經保證層、毒爆倍率與五秒冷卻，不耗層數',()=>{
 const e=foe(),c={toxin46:true,gu45:true,extraCap:{poison:10},status42:0}
 cast(66,c,e,.6);assert.equal(e.dots.poison.values.length,2);assert.equal(e.dots.poison.cap,25)
 assert.equal(e.dots.bleed,undefined)
 const d=e.dots.poison;d.values=Array(25).fill(80)
 assert.equal(venomBurst46(e,d,0),6000);assert.equal(venomBurst46(e,d,4999),0)
 assert.equal(venomBurst46(e,d,5000),6000);assert.equal(d.values.length,25)
})
test('受控增傷、枯木抽芽與每次行動回復',()=>{
 const ratio=cast(87,{chess46:true},{...foe(),daze:2})/cast(87,{},{...foe(),daze:2})
 assert.ok(Math.abs(ratio-1.25)<.01)
 const p=hero(51,{regen46:.03});p.hp=500;p.mp=2000
 const cost=stats(p.build,arts.get(51)).mana
 act(p,[p],[foe()],()=>.1)
 assert.equal(p.hp,660);assert.equal(p.mp,2000-cost+10+150)
})
test('毒盾反毒達上限，該次敵方攻擊就能毒爆',()=>{
 let r=step(null,'a',{action:'create',seq:1},0,hero(51,{spring46:true,toxin46:true}).build)
 const e=r.fight.enemies[0]
 e.max=e.hp=1e7
 e.dots={poison:{values:Array(14).fill(10),cap:15,left:5}}
 e.wait=1;r.players[0].ward=true
 advance(r,1)
 assert.equal(e.dots.poison.values.length,15)
 assert.equal(r.events.filter(x=>x.name==='毒爆').length,1)
})
test('落葉刀法命中半血敵人增傷 50%，飛簷步護隊至下次行動',()=>{
 const low={...foe(),hp:500000}
 assert.ok(Math.abs(cast(34,{},low)/cast(34)-1.5)<.01)
 const p=hero(46),q=hero(51),e=foe()
 act(p,[p,q],[e],()=>.9)
 assert.ok(p.guarded46&&q.guarded46)
 defend37(e,q,100,()=>.99,()=>{})
 assert.equal(q.hp,1925)
 act(p,[p,q],[e],()=>.9)
 assert.equal(q.guarded46,false)
})
