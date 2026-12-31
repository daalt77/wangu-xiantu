import {resisted47} from './dot44.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {directGuard47,wardAbsorb44,wardLeft44,path44,grove44} from './path44.mjs'
test('混元保留禁格擋，靈力不足只抵可付部分',()=>{
 let mp=8;const hit=d=>directGuard47(7,d,1000,mp,n=>mp-=n)
 assert.ok(path44(7).noGuard)
 assert.equal(hit(250),175);assert.equal(mp,4)
 assert.equal(hit(500),420);assert.equal(mp,0)
 assert.equal(hit(500),500)
})
test('太初僅對單次超額部分減傷',()=>{
 for(const [n,v] of [[250,250],[350,320],[1000,775]])assert.equal(resisted47(n,0,33,1000,1000,false),v)
})
test('劍體單次封頂且不要求滿血',()=>{
 const p={gold45:80}
 for(const id of [41,42,43])assert.equal(path44(id).pierce,[30,40,50][id-41])
 for(const id of [41,42,43])for(const hp of [1000,500])for(const v of [899,900,901,5000])assert.equal(directGuard47(id,v,1000,0,()=>{},hp),Math.min(v,900))
})
test('焚生再提高30%，保留木傷及停損',()=>{
 assert.deepEqual(grove44(800,1000,8,25),{damage:975,cost:20})
 assert.equal(grove44(369,1000,8,25),null)
})
