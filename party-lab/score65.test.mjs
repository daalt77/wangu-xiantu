import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
test('all skill presentation routes in local and party modes',()=>{
 const boot=readFileSync(new URL('check-affixes57.cjs',import.meta.url),'utf8').split('p.evaluate(()=>')[0]
 const ctx=vm.createContext({assert,console,require:createRequire(import.meta.url),__dirname:fileURLToPath(new URL('.',import.meta.url)),setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){},URL,performance,TextEncoder,TextDecoder,structuredClone,atob,btoa})
 ctx.global=ctx
 ctx.require=((r)=>name=>name==='vm'?{runInThisContext:s=>vm.runInContext(s,ctx)}:r(name))(ctx.require)
 vm.runInContext(boot,ctx)
 vm.runInContext(`
 const counts65={}
 for(let id=1;id<skills.length;id++){
  if(!skills[id])continue
  const school=schoolBase40(id),kind=style65(id,school)
  if(!kind)continue
  counts65[kind]=(counts65[kind]||0)+1
  assert.ok(signs65[kind])
  if(school!=='劍法')assert.equal(style65(id,'劍法'),'')
 }
 console.log(counts65)
 for(const [id,k] of [[52,'琴刃'],[225,'琴癒'],[250,'琴縛'],[303,'琴潮'],[214,'獸吼'],[176,'金蟬'],[194,'甘雨'],[109,'血蠱'],[110,'炎印']])assert.equal(style65(id,schoolBase40(id)),k)
 `,ctx)
 const html65=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 const shots=[],ctx2={shots,current:0,atGate:false,offline45:false,D:{open:false},setTimeout:f=>f(),document:{body:{},createElement:()=>({style:{}})},reduced:{matches:false},contact28:{skill:1100},point226:()=>[20,50],pose226:(...p)=>({p}),layer226:(...args)=>{shots.push(args);return {motion28:args}},schoolBase40:i=>vm.runInContext('schoolBase40('+i+')',ctx),range226:()=> '單體',banner226(){},element41:()=>'',palette226:{},pictures226:new Map(),schools226:['琴法'],moveElement:()=> '木'}
 ctx2.school226=ctx2.schoolBase40
 vm.runInNewContext(html65.slice(html65.indexOf('function legacyFx72('),html65.indexOf('function schoolBase40('))+html65.slice(html65.indexOf('const motifs64='),html65.indexOf('function signal226(')),ctx2)
 for(const id of [52,77,107,146,214,194,242,5,109,110,12,303]){
  for(const event of [null,ctx2.schoolBase40(id)]){
   shots.length=0
   const flight={}
   ctx2.cast226(id,{offsetWidth:85},[{offsetWidth:85},{offsetWidth:85}],'招式',1,{},'',flight,event)
   const a=flight.animation
   assert.equal(a[5][3].offset*a[6],1100)
   assert.ok(a[8].innerHTML.includes('<svg'))
   assert.ok(!a[8].innerHTML.includes('undefined'))
  }
 }
})
