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
test('法術和反擊類主擊可暴擊，格擋反擊無額外擲骰',()=>{
 for(const id of [291,54]){
  const rates42={[id]:{crit:20,mult:1.62,hit:1}}
  assert.ok(Math.abs(cast(id,{rates42},foe(),.1)/cast(id,{rates42},foe(),.7)-1.62)<.01)
 }
 const damage=v=>{
  const p=hero(54,{guard37:{base:100,limit:85,spell:0,def:100,physical:0,magical:0,dodge:0,hp:0,mp:0},rates42:{0:{crit:80,mult:2}}})
  p.ward=true;const e=foe();defend37(e,p,100,()=>v,()=>{});return e.max-e.hp
 }
 assert.equal(damage(.1),damage(.9))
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
 assert.equal(dot('poison'),138);assert.equal(dot('fire'),300);assert.equal(dot('fire',true),375)
 assert.ok(Math.abs(cast(291,{flame45:true},{...foe(),chief:true})/cast(291)-1.25)<.01)
})
