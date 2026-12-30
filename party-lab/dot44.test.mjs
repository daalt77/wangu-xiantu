import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {stack,enemyTurn} from './battle-effects.mjs'
import {armor44,ward44,context44,tick44,cap44,add44,value44} from './dot44.mjs'
test('offline bundle includes the same rules as the Worker',()=>{
 const source=readFileSync(new URL('./dot44.mjs',import.meta.url),'utf8').split('\n').slice(1).join('\n').replaceAll('export ','')
 assert.ok(readFileSync(new URL('../index.html',import.meta.url),'utf8').includes(source))
})
const ctx={max:1000000,hp:1000000,king:true,realm:0,shred:0,now:0}
test('full caps, scaling, armor, true damage and aggregate bleed health ceiling',()=>{
 for(const [k,cap,max,n] of [['fire',4,15,10000],['poison',15,30,16350],['bleed',6,20,10800]]){
  const d={values:[]}
  assert.equal(cap44(k,0),cap);assert.equal(cap44(k,100),max)
  add44(d,k,cap,100,value44(k,10000,4,false,0,0),0)
  assert.equal(tick44(k,d,ctx).damage,n)
  if(k==='bleed'){
   add44(d,k,max,100,1000,0)
   assert.equal(tick44(k,d,ctx).damage,35000)
   assert.equal(tick44(k,d,{...ctx,king:false}).damage,80000)
   assert.equal(tick44(k,d,{...ctx,weak:1,exposed:true}).damage,52500)
  }
 }
})
test('strong fire inherits the new source, refresh without extending beyond 3 ticks',()=>{
 const d={values:[]}
 for(const [v,f] of [[5,0],[8,0],[20,17],[1,0]])add44(d,'fire',2,1,v,f)
 assert.deepEqual(d.values,[20,8]);assert.equal(d.left,3)
 assert.deepEqual(tick44('fire',d,{...ctx,b:{traits:[],pulses:1,cast:10},shield:99}),{damage:7,shield:96})
})
test('paired bleed keeps each source physical piercing across a JSON restore',()=>{
 const e={hp:1e6,max:1e6,chief:true,barrier:100}
 for(const physique of [32,0])stack({physique,rank:0},e,'bleed',()=>0,10000)
 const copy=JSON.parse(JSON.stringify(e))
 enemyTurn(copy,{},()=>0,()=>{},()=>{},false,{dot44:a=>context44(a,{traits:[15]},0,0,true)})
 assert.equal(copy.hp,997760);assert.equal(copy.barrier,0)
})
test('all 30 traits, cast phases, break, resistance cycle, guards and repeated elements',()=>{
 for(let i=0;i<30;i++)for(const physical of [true,false])for(const broken of [true,false])for(const bypass of [true,false])for(const cast of [null,10,15]){
  const b={traits:[i],pulses:cast==null?0:1,cast}
  const base=physical&&!broken&&!bypass?([10,26].includes(i)?.7:i===15?.5:1):1
  assert.equal(armor44(b,physical,broken,bypass),base*(cast===null?1:cast===10?.35:.2))
  const exp=i===22?.4:i===25&&physical?.2:1
  assert.ok(Math.abs(ward44(b,physical,0,5,'火')-exp)<1e-8)
  if(i===16)assert.equal(ward44(b,physical,100,5,'火'),.88)
 }
})
test('純陰額外十層，其他來源保留已建立的共用上限',()=>{
 assert.equal(cap44('poison',0,25),25)
 assert.equal(cap44('poison',100,25),40)
 assert.equal(cap44('poison',100,24),30)
 const d={values:[]}
 add44(d,'poison',40,39,1,25)
 add44(d,'poison',30,3,1,24)
 assert.equal(d.values.length,40)
})
