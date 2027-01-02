import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
test('six elemental effects preserve weapon contact and reduced motion',()=>{
 const shots=[],motion={},ctx={document:{body:{},createElement:()=>({style:{}})},reduced:{matches:false},contact28:{skill:900},point226:()=>[42,58],pose226:(...p)=>({p}),layer226:(...p)=>shots.push(p),weapon226:()=>motion,schoolBase40:()=> '劍法',school226:()=> '劍法',range226:()=> '單體',banner226(){},element41:()=>'',palette226:{},pictures226:new Map(),schools226:['劍法']}
 vm.runInNewContext(html.slice(html.indexOf('function legacyFx72('),html.indexOf('function schoolBase40('))+html.slice(html.indexOf('const motifs64='),html.indexOf('function signal226(')),ctx)
 const art=new Set()
 for(const el of ['金','木','水','土','風','空間']){
  for(const school of [null,'劍法']){
   shots.length=0
   const flight={}
   ctx.moveElement=()=>el
   ctx.cast226(30,{},[{},{}],'招式',1,{},'',flight,school)
   assert.equal(flight.animation,motion)
   assert.equal(shots.length,4)
   for(const s of shots){
    assert.equal(s[5][1].offset*s[6]+s[7],900)
    art.add(s[8].innerHTML)
   }
  }
 }
 assert.equal(art.size,12)
 shots.length=0
 for(const e of ['火','雷'])ctx.impact64({},{},e,'red',false)
 ctx.reduced.matches=true
 ctx.cast226(30,{},[{}],'招式',1)
 assert.equal(shots.length,0)
})
