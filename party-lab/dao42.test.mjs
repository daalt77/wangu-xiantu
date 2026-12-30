import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {arts,profile,reset,act,stats} from './hero.mjs'
const src=readFileSync(new URL('hero.mjs',import.meta.url),'utf8')
const rules=src.slice(src.indexOf('function daoFactor42'),src.indexOf('export function profile')).trim()
test('same dao damage, mana and shield rules in both engines',()=>{
 assert.ok(readFileSync(new URL('../index.html',import.meta.url),'utf8').includes(rules))
 const factor=Function(rules+';return daoFactor42')()
 for(const [id,school,el,hp,d,w,s,n] of [[116,'','',1,1,0,0,18],[129,'刀法','',.5,0,0,0,18],[137,'槍法','',.51,0,0,0,16],[141,'扇法','',1,0,0,0,25],[145,'杖法','',1,0,1,0,20],[149,'鎚法','',1,0,0,1,22],[153,'弓法','',.3,0,0,0,25],[160,'','雷',1,0,0,1,18]]){
  assert.equal(factor(i=>i===id,school,el,hp,d,w,s),1+n/100)
  assert.equal(factor(()=>false,school,el,hp,d,w,s),1)
 }
})
function make(id){
 const a=arts.get(id)
 return profile({rank:1,moves:[id,-1,-1,-1],slots:[],sequence:[],unlocked:[id],maxMP:200,maxHP:1000,attack:660,agility:10,books:{[a.book]:{grade:3,level:10,stage:7}},levels:{[id]:10},dao42:[114]})
}
test('promoted sword vs native sword, extra hit only on proc',()=>{
 const value=id=>{const {base,mult}=stats(make(id),arts.get(id));return base*mult}
 assert.ok(Math.abs(value(33)/value(141)-1.3)<1e-6)
 for(const chance of [.1,.15]){
  const p={build:make(141)};reset(p);p.swings=3
  const {hits}=act(p,[p],[{cell:4,hp:1e6,max:1e6}],()=>chance)
  assert.equal(hits.length,chance<.15?2:1)
  if(hits[1])assert.equal(hits[1].damage,Math.round(hits[0].damage*.5))
 }
})
