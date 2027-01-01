import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {original} from './extract.mjs'
import arts from './arts.mjs'
import {effects} from './catalog.mjs'
const html=new URL('../index.html',import.meta.url)
test('school and element match across 264 solo and cloud entries',()=>{
 const {all,effects:solo}=original(html)
 assert.equal(all.length,265)
 const totals={}
 for(const [id,,cost,power,school] of all.slice(1)){
  const row=arts.find(x=>x[0]===id)
  assert.deepEqual(row.slice(2,5),[cost,power,school])
  assert.equal(solo[id][0],effects[id][0])
  totals[school]=(totals[school]||0)+1
 }
 assert.deepEqual(totals,{劍法:21,刀法:17,杖法:44,弓法:13,鎚法:15,琴法:31,暗器:24,槍法:16,扇法:24,拳法:17,掌法:26,指法:16})
})
test('picker intersects school, practice and element',()=>{
 const src=readFileSync(html,'utf8'),i=src.indexOf('function filter227(')
 const filter=Function('return '+src.slice(i,src.indexOf('\n}',i)+2))()
 const rows=arts.slice(1).map(([id,,,,arm])=>({id,dataset:{arm,dao:'道',element:effects[id][0]},style:{setProperty(k,v){this.visible=v!=='none'}}}))
 const box={querySelectorAll:()=>['刀法','道','火'].map(value=>({value})),nextElementSibling:{querySelector:()=>null,querySelectorAll:()=>rows}}
 filter(box)
 assert.ok(rows.find(x=>x.id===28).style.visible)
 assert.ok(rows.filter(x=>x.style.visible).every(x=>x.dataset.arm==='刀法'&&x.dataset.element==='火'))
})
