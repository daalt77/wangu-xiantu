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
const ids57=Object.keys(rules73).map(Number)
assert.equal(ids57.length,303)
const before57=ids57.map(i=>skills[i][2])
describe10()
assert.deepEqual(ids57.map(i=>skills[i][2]),before57)
for(const i of ids57){
 const r=rules73[i],s=skills[i][2]
 if(r.p>0)assert(new RegExp('(^|[^0-9])'+r.p*(i<308?10:1)+(i>=308?'%':'(?![0-9])')).test(s),i+' '+s)
 assert(!/回血 (65|75)(?![0-9])/.test(s),s)
}
for(const [id,t] of [[51,'回復最大靈力 5%'],[60,'回復最大靈力 5%'],[28,'全體 940'],[139,'全體 1950，自身回血最大氣血 3%'],[10,'自身回血最大氣血 3%'],[74,'各回復最大氣血 3%'],[223,'回復最大靈力 5%'],[48,'12% 的護盾'],[168,'上限 40%'],[307,'基礎威力 1950']])assert(skills[id][2].includes(t),skills[id][2])
assert.equal(range226(139),'全體')
assert.equal(scale73(139,true),.9)
for(const j of [6,11]){
 const id=boneSkill(j)
 data.boneLevels[j]=2
 if(j<8)syncBone(j);else syncExtra(j)
 describe10([skills[id]])
 assert(skills[id][2].includes(String((rules73[id].p+15)*10)),skills[id][2])
}
reset89();h=hpMax();m=mpMax();t=0;end=false
en=Array.from({length:6},(_,cell)=>({n:'木樁',v:100000,max:100000,cell,locked:0,bleed:0}))
const original57=detonate57,seen57=[]
detonate57=(d,state)=>{seen57.push(d.left);return original57(d,state)}
for(const e of en.slice(0,2)){e.fire=2;e.dot124={fire:{left:3}};e.layers125={fire:[20,40]}}
const it57=castSteps86(139);while(!it57.next().done){}
assert(en.every(x=>x.v<100000))
assert.equal(seen57.join(','),'3,3')
assert.equal(en[0].layers125.fire.join(','),'20,40')
assert.equal(en[0].dot124.fire.left,3)
`,ctx)
import {detonate57} from './dot44.mjs'
import {act,reset,sample,profile} from './hero.mjs'
import {artTurn73,scale73} from './skills73.mjs'
assert.equal(scale73(139,true),.9)
const burn={values:[20,40],left:3}
const state={max:1000,hp:1000,shield:20,realm:0,now:0}
assert.deepEqual(detonate57(burn,state),{damage:70,shield:0})
assert.deepEqual(detonate57(burn,{...state,shield:150}),{damage:0,shield:60})
assert.deepEqual(detonate57(burn,{...state,shield:0,monster:{res47:{火:50}}}),{damage:45,shield:0})
assert.deepEqual(burn,{values:[20,40],left:3})
for(const solo of [true,false]){
 const e=solo?{cell:0,v:1000,max:1000,layers125:{fire:[20,40]},dot124:{fire:{left:3}}}:{cell:0,hp:1000,max:1000,dots:{fire:structuredClone(burn)}}
 const ally={hp:1000,max:1000,state:{}},out=[]
 const turn=artTurn73(139,{}, {self:ally,team:[ally],foes:[e],now:0,bar:()=>0,ignite57:(x,d)=>out.push(detonate57(d,state).damage)})
 turn.land(e,100,false,0,0);turn.land(e,100,false,0,1)
 assert.deepEqual(out,[70])
}
const p={build:profile({...sample(0),moves:[139],unlocked:[139],maxMP:500,physique:-1})}
reset(p);p.swings=3
const foes=Array.from({length:6},(_,cell)=>({cell,hp:100000,max:100000,...(cell<2?{dots:{fire:structuredClone(burn)}}:{})}))
const ev=act(p,[p],foes,()=>.45)
assert.equal(ev.id,139)
assert.equal(ev.hits.filter(h=>!h.ignite57).length,6)
assert.deepEqual(ev.hits.filter(h=>h.ignite57).map(h=>h.damage),[90,90])
assert.deepEqual(foes[0].dots.fire,burn)
console.log('303 descriptions, single/party, barriers and detonation OK')
