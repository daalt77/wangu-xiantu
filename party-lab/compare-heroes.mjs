import {original} from './extract.mjs'
import {profile,arts,stats,speed,select,act,reset,basicMana} from './hero.mjs'
import {effects} from './catalog.mjs'
import rows from './arts.mjs'
import assert from 'node:assert/strict'
const ref=original(process.argv[2]||'../index.html')
assert.deepEqual(structuredClone(ref.all),rows)
assert.deepEqual(JSON.parse(JSON.stringify(ref.effects)),effects)
let count=0
for(const a of arts.values())for(let rank=0;rank<=10;rank++)for(let state=0;state<6;state++){
 const fast=state===1,level=rank%10+1,grade=Math.min(3,a.grade+1)
 const book=a.book===null?null:{id:a.book,grade:a.grade}
 const c=profile({rank,moves:[a.id,-1,-1,-1],slots:[],unlocked:[a.id],sequence:[],
   attack:104,maxMP:150,maxHP:800,agility:rank*50,bow184:rank,spirit:rank,thrift79:rank*5,
   books:book?{[a.book]:{level,grade,stage:3}}:{},levels:{[a.id]:level},blood:state===4,basicOnlyG:state===5})
 const p={build:c};reset(p)
 Object.assign(p,{mp:state===3?0:150,hp:state===4?1:800,swings:state===0?1:fast?2:3,fast})
 const skill=select(p),{base,mult,mana,life}=stats(c,skill)
 const type=skill.id===0?'basic':skill.scope==='單體'?'single':['全體','全體轉單體'].includes(skill.scope)?'all':'partial'
 const boneLevels=Array(80).fill(level)
 const ctx={...c,...p,grade,stage:3,bodyStage:level-1,boneLevels,moveRanks:c.levels,
   book:skill.id?book:null,bookRanks:{[a.book]:level-1},power:skill.power+(skill.id>=22&&skill.id<=29||skill.id>=147&&skill.id<=218?15*(level-1):0),type}
 const expected=structuredClone(ref.compare(ctx))
 const hit=act(p,[p],[{hp:100000,cell:4}],()=>.8)
 assert.deepEqual([hit.id,mana,life,base,mult,p.pos,p.swings,basicMana(c),speed(c)],expected,JSON.stringify([a.id,rank,state]))
 count++
}
console.log(count,'selection, cost, base, multiplier, cursor and speed comparisons passed')
