import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {elementHit47,resist47,spellElement47,leechHit47,leechTime47} from './elements47.mjs'
test('same calculation in client and worker',()=>{
 const read=n=>readFileSync(new URL(n,import.meta.url),'utf8')
 assert.ok(read('../index.html').includes(read('./elements47.mjs').replaceAll('export ','')))
})
test('wood reduction, penetration, negative resistance, fire independent',()=>{
 const stats={res47:{木:10,火:75}},e={woodLoss47:20}
 assert.equal(elementHit47(100,'木',stats,e,5),115)
 assert.equal(elementHit47(100,'火',stats,e),25)
 assert.equal(elementHit47(100,'火',stats,e,25,20),60)
 assert.equal(resist47(100,20,5),70)
 assert.equal(resist47(0,20,100),-100)
 assert.equal(spellElement47('萬毒噬心'),'木')
})
test('leech drains over time, no overheal, no resurrection',()=>{
 const x={}
 leechHit47(x,100,1000,10000,38,'雷',false,false)
 assert.equal(x.siphon47[0],100)
 assert.equal(leechTime47(x,100,1000,500,38),10)
 assert.equal(leechTime47(x,110,1000,250,38),5)
 assert.equal(leechTime47(x,999,1000,1000,38),1)
 assert.deepEqual(x.siphon47,[])
 leechHit47(x,0,1000,200,38,'雷',false,false)
 assert.equal(leechTime47(x,0,1000,1000,38),0)
})
test('sword crit and lightning filters, per-second recovery limits',()=>{
 for(const [id,el,sword,crit,n] of [[43,'',true,true,100],[43,'',true,false,100],[38,'雷',false,false,80],[38,'水',false,false,0],[4,'',false,false,120]]){
 const x={}
 for(let j=0;j<20;j++)leechHit47(x,100,1000,10000,id,el,sword,crit,id===4?2:0)
 assert.equal(leechTime47(x,100,1000,1000,id),n)
 }
})
test('劍體常駐5%與劍系暴擊額外15%相加，非劍系無暴擊加成',()=>{
 for(const [id,sword,crit,n] of [[41,true,false,5],[42,false,true,5],[43,true,true,20],[43,true,false,5],[43,false,true,5],[40,true,true,0]]){
 const x={}
 leechHit47(x,100,1000,100,id,'',sword,crit)
 assert.equal(leechTime47(x,100,1000,1000,id),n)
 }
})
