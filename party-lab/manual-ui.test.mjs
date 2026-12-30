import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
function part(start,end){
 const i=html.indexOf(start),j=html.indexOf(end,i)
 assert.ok(i>=0&&j>i,start)
 return html.slice(i,j)
}
test('all 27 expansion manuals have illustrated plates, vertical titles and cached covers',async()=>{
 const c=vm.createContext({URL,Blob,atob,atlasElements:['空間','風','雷','金','木','水','火','土'],library:[],branches:Array(17).fill([])})
 vm.runInContext(part('function focusBooks239','function filter227')+part('function plate23','</script>')+';addBooks227();focusBooks239()',c)
 assert.equal(c.library.length,27)
 const seen=new Set()
 for(const b of c.library){
  const url=c.cover227(b),svg=await (await fetch(url)).text()
  assert.equal(c.cover227(b),url)
  assert.match(svg,/image\/webp;base64,UklGR/)
  assert.equal([...svg.matchAll(/<text [^>]*>(.)<\/text>/gu)].map(x=>x[1]).join(''),b.name+'仙')
  seen.add(url)
 }
 assert.equal(seen.size,27)
 assert.notEqual(c.plate23(c.library.find(b=>b.name==='霆光法錄')).url,c.plate23({element:2}).url)
})
test('page deficit, exact cost, retention, overflow and max grade',()=>{
 for(let g=0;g<3;g++){
  const n=30+10*g,price=[30000,60000,100000][g],k=['yellow','mystic','earth'][g]
  const data={knownBooks:[0],bookRanks:[9],practice:[220],lord187:{[k]:1},g:price,sutra221:{pages:{0:0}}}
  const c=vm.createContext({data,busy:false,library:[{grade:g,name:'書'}],grades221:['黃','玄','地','天'],slotCheck:()=>true,save:()=>true,Party246:{urgent(){}},panel(){},bookInfo(){},current:2})
  vm.runInContext(part('function ledger221','function volume221')+part('function grade2(i)','function passive2')+part('function quote2(i)','</script>'),c)
  assert.match(c.promotion2(0),new RegExp('還缺 '+(n-1)+' 張'))
  c.promote2(0);assert.equal(data.g,price)
  data.sutra221.pages[0]=n-1;c.promote2(0)
  assert.equal(data.g,0);assert.equal(data.lord187[k],0);assert.equal(data.sutra221.pages[0],0)
  assert.equal(c.grade2(0),g+1);assert.equal(data.bookRanks[0],0);assert.equal(data.practice[0],220)
  data.bookRanks[0]=9;c.receive221(0)
  assert.equal(data.lord187[c.key221(g+1)],0)
  assert.equal(data.lord187[k],g===2?1:0)
  assert.equal(data.sutra221.pages[c.pageKey2(0,g+1)]||0,g===2?0:1)
  if(g===2)assert.match(c.promotion2(0),/十重圓滿/)
 }
})
test('active passives come before optional formulas',()=>{
 const c=vm.createContext({data:{master:0},inherited30:()=>[],capacity30:()=>1,activePassives71:()=>[0],btn:s=>s,library:[{name:'春雨篇'}],passiveStatus:()=>'主修',atlasGrades:['黃品'],grade2:()=>0,passive2:()=>'回復',dots124:{poison55:[5,82,105,'中毒']},limit124:()=>5,layer125:()=>30,show:s=>c.result=s})
 vm.runInContext(part('function detailStyle23','function bookInfo(i)')+part('function passiveMenu()','function passiveInfo('),c)
 c.passiveMenu()
 assert.ok(c.result.indexOf('春雨篇')<c.result.indexOf('中毒 5 層'))
 assert.match(c.result,/<details><summary>傷害與持續時間/)
})
