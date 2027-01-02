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
let page61=''
show=x=>page61=x
let r61=0
rank=()=>r61
data.form49=-1;data.race=0;data.passiveD=[]
const base61=activePassives71().length
passiveMenu()
assert(page61.includes('目前為凡體')&&page61.includes('鍛骨境開放'))
for(let i=0;i<cards49.length;i++){
 data.form49=i;passiveMenu()
 assert(page61.includes(cards49[i].name)&&page61.includes(cards49[i].desc))
 assert.equal(passiveState61().total,base61+1)
}
const first61=clan188()*6
data.passiveD=[first61,first61+1,first61+2]
for(r61=0;r61<=10;r61++){
 const n=[2,5,7].filter(x=>r61>=x).length
 const old=JSON.stringify(data)
 passiveMenu()
 assert.equal(JSON.stringify(data),old)
 const total=activePassives71().length+1+n
 assert.equal(passiveState61().total,total)
 assert(studyTools().includes('被動管理・'+total))
 assert(page61.includes('管理圓滿傳承')&&page61.includes('管理天賦神通'))
 for(let j=0;j<3;j++){
  assert.equal(page61.includes(giftsD[first61+j][0]),j<n)
  if(j<n)assert(page61.includes('×'+pD(first61+j).toFixed(2)))
 }
}
data.passiveD=[first61,first61,first61+6];r61=10
assert.deepEqual(passiveState61().gifts,[first61])
bookStage=()=>6
data.knownBooks=[0,1,2,3,4,5,6,7,8,9]
data.master=0;data.support=[1,2];data.inherit30=[3,4,5,6,7,8,9]
for(const form of [-1,1,48])for(const count of [0,1,2,3]){
 data.form49=form;data.passiveD=[first61,first61+1,first61+2].slice(0,count)
 for(r61=0;r61<=10;r61++){
  const cap=Math.min(r61,6)
  assert.equal(capacity30(),cap)
  assert.deepEqual(inherited30(),[3,4,5,6,7,8].slice(0,cap))
  passiveMenu()
  assert(page61.includes('管理圓滿傳承　'+cap+' / '+cap))
 }
}
manage30();assert(page61.includes('圓滿傳承　6 / 6'))
`,ctx)
