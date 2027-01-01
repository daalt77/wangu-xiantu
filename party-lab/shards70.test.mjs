import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {test} from 'node:test'
const src=readFileSync(new URL('../index.html',import.meta.url),'utf8')
function fn(name){
 const start=src.indexOf('function '+name+'(')
 assert.ok(start>=0)
 return src.slice(start,src.indexOf('\n}',start)+2)
}
function setup(){
 const data={pets:{},knownBooks:[],bookRanks:{},root49:0,adventure25:{}}
 const code=src.slice(src.indexOf('const routes29='),src.indexOf('function evolve29('))
 return Function('data',code+`
 const trail=[1],drops41=[[.08,0,0,.02]],library=[],log=[]
 const R=()=>data.knownBooks.length ? .99999 : 0,petMilestones=()=>sync29(data),treasure28=(...a)=>log.push(a)
 const grade2=()=>0,addPages33=()=>'',manualRoll33=()=>{},grantMaterials=()=>{},rollMaterials=()=>{}
 ${['receive221','rollPet29','cloudBooks33','onlineRewards41'].map(fn).join('\n')}
 sync29(data)
 return {data,log,rollPet29,apply(v){const a=structuredClone(data.adventure25);cloudBooks33(a,v);if(v.online41)onlineRewards41(a,v)},
 book(i){library[i]={name:'test'};receive221(i)}}
 `)(data)
}
test('first book unlocks, repeats give ten per pet and convert overflow',()=>{
 const {book,data,log}=setup()
 for(const [i,ids] of [[133,[9,10]],[51,[13]],[108,[24]],[89,[25]]]){
  book(i)
  for(const id of ids){assert.ok(data.pets[id]);assert.equal(data.shards29[id],undefined)}
  book(i)
  for(const id of ids)assert.equal(data.shards29[id],10)
 }
 data.shards29[9]=95;data.evo29[10]=2;book(133)
 assert.equal(data.shards29[9],100);assert.equal(data.wildShard41,15)
 assert.deepEqual(log.slice(-3).map(x=>x[1]),[5,5,10])
})
test('unlocked contracts enter random pool',()=>{
 const {book,data,rollPet29}=setup()
 for(const [i,id] of [[133,10],[51,13],[108,24],[89,25]]){
  book(i);rollPet29(1);assert.equal(data.shards29[id],1)
 }
})
test('mixed online and offline normal wins count once, including replay',()=>{
 const {apply,data}=setup()
 const v={session:'a',books33:{'normal:1':8},online41:{0:3}}
 apply(v);apply(v);assert.equal(data.shards29[2],7)
})
test('offline without online counters',()=>{
 const {apply,data}=setup()
 apply({session:'b',books33:{'normal:1':5}})
 assert.equal(data.shards29[2],4)
})
