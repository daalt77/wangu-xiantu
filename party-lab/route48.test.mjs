import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import route from './route.mjs'
import {intervalBoss44} from './bosses.mjs'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')
const html=read('../index.html'),core=read('cloud-core.mjs')
const between=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const chunk=between(html,'const oldMaps48=','function miniBossD(')
const {oldMaps48:ids,migrate48}=new Function(chunk+';return {oldMaps48,migrate48}')()
test('seven consecutive worlds, 112 lords and 560 mini boss names and asset indices',()=>{
 const worlds=JSON.parse(between(html,'const route206=','\n// IDs follow').split('=')[1])
 const names=JSON.parse(html.split('const miniNamesD=')[1].split('\n')[0])
 const art=JSON.parse(read('adventure25.mjs').split('=')[1].split('\n')[0])
 assert.equal(new Set(worlds.map(t=>t[1])).size,7)
 assert.equal(route.length,112)
 for(const [i,[id,land,boss,minis]] of route.entries()){
  assert.equal(id,i);assert.equal(worlds[i][0],i)
  assert.equal(worlds[i][1],worlds[i-i%16][1])
  assert.equal(art[i],ids.indexOf(i)+1)
  assert.deepEqual(names.slice(i*5,i*5+5),minis)
 }
})
test('all 113 clear counts migrate once and retain loot, party, partial progress',()=>{
 assert.ok(core.includes(chunk.trim()))
 for(let n=0;n<=112;n++){
  const d={zone:ids[0],crowns:ids.slice(0,n),passes74:{[ids[n]]:3},items:[{id:51}],stones:78,mat:5,adventure25:{session:'party',progress:{16:4}},bounties:{'16-0':{done:true}}}
  migrate48(d)
  assert.equal(d.zone,Math.min(n,111))
  assert.deepEqual(d.crowns,Array.from({length:n},(_,i)=>i))
  if(n<112)assert.equal(d.passes74[n],3)
  assert.deepEqual(d.items,[{id:51}]);assert.equal(d.stones,78);assert.equal(d.mat,5)
  assert.equal(d.bounties['3-0'].done,true)
  assert.deepEqual(d.adventure25,{session:'party',progress:{3:4}})
  d.zone=0;const snapshot=structuredClone(d);migrate48(d);assert.deepEqual(d,snapshot)
 }
})
test('preserve active room counters and terminal settlement on retry',()=>{
 const resume=new Function(between(core,'const oldMaps48=','import {maxZone47')+';return resume48')()
 const r={zone:4,fight:{map:16},players:[{progress:{16:4},xp:125,loot:{'4-6':2}}]}
 resume(r);assert.equal(r.fight.map,3);assert.equal(r.players[0].progress[3],4)
 assert.deepEqual(resume(r).players[0],{progress:{3:4},xp:125,loot:{'4-6':2}})
 const end={zone:4,progress:{16:6},stones:587};resume(end);resume(end)
 assert.equal(end.progress[3],6);assert.equal(end.stones,587)
})
test('all lord phases and minor bosses halve basic attack intervals',()=>{
 assert.equal(intervalBoss44({lord:false}),875)
 for(const id of [0,10])for(const phase of [0,1,2])for(const rush of [0,3]){
 const old=(id===10?1550:2250)/1.1025/1.1/1.05/(1+.08*rush+(id===10&&phase?.25:0)+(phase===2?.2:0))
 assert.ok(Math.abs(intervalBoss44({lord:true,id,phase,rush})*2-old)<=1)
 }
})
