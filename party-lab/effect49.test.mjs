import test from 'node:test'
import assert from 'node:assert/strict'
import {act,arts,profile,reset} from './hero.mjs'
import {foeDefense37} from './rules37.mjs'
const foe=()=>({hp:1e6,max:1e6,cell:4})
function hero(id,extra={}){
 const p={build:profile({rank:1,attack:600,maxHP:2000,maxMP:5000,agility:0,books:{},levels:{},moves:[id,-1,-1,-1],slots:[],sequence:[],unlocked:[id],...extra})}
 reset(p);p.swings=3;return p
}
import {rules47,signature46} from './path44.mjs'
test('115 原書招式逐項比較開啟與停用專屬被動的戰鬥結果',()=>{
 const errors=[]
 for(const r of Object.values(rules47)){
  const a=[...arts.values()].find(x=>x.book===+r.id&&![3,4,9,10].includes(x.id))
  const s=signature46(r.id,a.grade)
  function run(enabled){
   const p=hero(a.id,{signatures46:enabled?{[a.id]:s}:{},maxHP:50000})
   p.hp=r.when==='健'?30000:15000;p.mp=r.when==='盈'?3500:1500
   p.time29=2000;p.shield=r.when==='盾'?5:0;p.pets=[{hp:100}]
   p.uses47={[r.id]:r.when==='三'?2:r.when==='雙'?1:0}
   const enemies=[{...foe(),chief:r.when==='王'}]
   if(r.when==='群')enemies.push({...foe(),cell:5})
   let pen=0
   const event=act(p,[p,hero(a.id)],enemies,()=>s.control ? .27 : .01,(e,d,p,art)=>{
    pen=art.pen45?.phys||0
    assert.equal(pen,art.pen45?.magic||0)
    return foeDefense37(d,20,0,pen)
   })
   const e=enemies[0]
   assert.equal(event.id,a.id)
   return {生:p.hp,靈:p.mp,盾:p.shield,穿:e.max-e.hp,攻:e.max-e.hp,雷:e.volt44||0,火:e.dots?.fire?.values.length||0,控:e.confuse188||0}
  }
  const off=run(false),on=run(true)
  for(const k of s.keys)if(!(on[k]>off[k]))errors.push([r.id,a.id,k,off[k],on[k]])
 }
 assert.deepEqual(errors,[])
})
