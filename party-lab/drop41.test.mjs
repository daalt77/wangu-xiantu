import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import rows from './arts.mjs'
import {effects} from './catalog.mjs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
function part(a,b){
 const i=html.indexOf(a),j=html.indexOf(b,i+a.length)
 assert.ok(i>=0&&j>i)
 return html.slice(i,j)
}
test('elemental arts use the declared element, not an equipped weapon',()=>{
 let count=0
 for(const [id,name,,,school] of rows)if(['火系','雷系'].includes(school)){
  assert.equal(school,effects[id][0]+'系',name);count++
 }
 assert.equal(count,35)
})
test('ordinary draws without pity: full titles and pages per 10000',()=>{
 const x={}
 vm.runInNewContext(part('function roll221(s,r)','function seek221(n)'),x)
 const bins=[[0,0,0,0],[0,0,0,0]]
 for(let i=0;i<10000;i++){
  const q=x.roll221({minor:0,major:0},(i+.5)/10000)
  bins[+q.page][q.g]++
 }
 assert.deepEqual(bins,[[1650,1000,300,50],[2000,1500,3000,500]])
})
test('territory lord differs between local and cloud. audit only',()=>{
 const x={R:()=>x.r,weapon:(treasure,zone,rate)=>({treasure,rate}),data:{zone:0}}
 vm.runInNewContext(part('const rareRate=','function rate181(')+part('function prize188(','function passiveText188('),x)
 const counts=[0,0,0]
 for(let i=0;i<10000;i++){
  x.r=(i+.5)/10000
  const row=x.lordDrop188()
  counts[!row?0:row.rate===1?2:1]++
 }
 assert.deepEqual(counts,[7000,2500,500])
 assert.ok(html.includes('weapon(type===2,trail[z-1],type===2?rates181.lord:type===1?.0005:rareRate)'))
 assert.ok(html.includes('r<rate?3:treasure===true||r<.10?2:r<.46?1:r<.70?4:0'))
})
