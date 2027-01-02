import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
 const boot=readFileSync(new URL('check-affixes57.cjs',import.meta.url),'utf8').split('p.evaluate(()=>')[0]
 const ctx=vm.createContext({assert,console,require:createRequire(import.meta.url),__dirname:fileURLToPath(new URL('.',import.meta.url)),setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){},URL,Blob,performance,TextEncoder,TextDecoder,structuredClone,atob,btoa,crypto})
 ctx.global=ctx
 ctx.require=((r)=>name=>name==='vm'?{runInThisContext:s=>vm.runInContext(s,ctx)}:r(name))(ctx.require)
 vm.runInContext("Math.random=()=>.45",ctx)
 vm.runInContext(boot,ctx)
vm.runInContext(`
draw=()=>{};Math.random=()=>.45
start(true)
const ring60=(id,mods)=>({slot:4,id,q:'稀有',v:7,name:'破邪戒',mods})
const one60=ring60(901,[['boss79',6],['pierce',3],['coin79',1]])
const two60=ring60(902,[['boss79',9],['art79',2],['petAtk79',8],['drop79',1],['coin79',1]])
data.items.push(one60,two60);data.worn={4:901}
const saved60=data.worn
const delta60=swapSheet30(two60,4)
for(const s of ['討逆','6% → 9%','+3%','通玄','獸牙','+8','尋寶','+1 個百分點','透甲','-3%'])assert(delta60.includes(s),s+' '+delta60)
assert(!delta60.includes('聚財'));assert.equal(data.worn,saved60)
two60.mods=one60.mods.slice()
assert(swapSheet30(two60,4).includes('無數值或效果變動'))
one60.mods=[]
for(const k of Object.getOwnPropertyNames(traits)){
 two60.mods=[[k,7]]
 const sheet=swapSheet30(two60,4)
 assert(!sheet.includes('無數值或效果變動')&&!/NaN|undefined/.test(sheet),k+' '+sheet)
 assert.equal(data.worn,saved60)
}
console.log(Object.getOwnPropertyNames(traits).length)
const dual60=variants57.dualDmg57[0]
one60.mods=links57[dual60].map(k=>[k,5]);two60.mods=[[dual60,5]]
assert(swapSheet30(two60,4).includes('無數值或效果變動'))
one60.mods=[];two60.mods=[];two60.baseId='ring-2';two60.implicitRolls=[4]
assert(swapSheet30(two60,4).includes('破勢'))
const bow60={slot:0,id:903,q:'傳說',v:10,name:'焚星神弓',weaponSchool:'弓法',spirit31:true,soul:30000,mods:[]}
data.items.push(bow60)
for(let j=0;j<innate184.length;j++){
 bow60.native184=[j,8]
 assert(swapKeys60(bow60).has(innate184[j][2]))
 assert(swapMods60(swapKeys60(bow60)).some(x=>x[4]===innate184[j][2]))
}
delete bow60.native184
assert(swapSheet30(bow60,0).includes('器靈・焚星神弓'))
bow60.soul=0
assert(!swapSheet30(bow60,0).includes('器靈・焚星神弓'))
`,ctx)
