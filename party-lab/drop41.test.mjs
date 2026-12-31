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
import {encounter} from './encounter.mjs'
import {delta} from './adventure25.mjs'
const rules=part('const drops41=', 'function type41(')
test('same live rates and actual lord rarity bins',()=>{
 const room=readFileSync(new URL('./room.mjs',import.meta.url),'utf8')
 assert.ok(room.includes(rules))
 const x={tier:()=>0,data:{zone:0},weapon:(t,z,rate,top)=>({rate,top})}
 vm.runInNewContext(rules+part('function type41(','function onlineRewards41(')+part('function gear41(','\n}')+'}'+part('function lordDrop188(','function passiveText188(')+';this.d=drops41',x)
 const expected=[[8,.0008,2],[100,1,8],[100,5,20],[15,.01,4],[100,.1,8],[100,.5,10]]
 for(const [i,[chance,legend,pet]] of expected.entries()){
  const [p,l,,b]=x.d[i]
  assert.ok(Math.abs(p*100-chance)<1e-9&&Math.abs(p*l*100-legend)<1e-9&&Math.abs(b*100-pet)<1e-9)
 }
 const {rate,top}=x.lordDrop188(),bins=[0,0,0,0,0]
 const grade=Function('r','rate','top','treasure','return '+part('const r=R(),k=r<rate?',',j=Math.floor').split('k=')[1])
 for(let i=0;i<10000;i++)bins[grade((i+.5)/10000,rate,top,false)]++
 assert.equal(bins[3],500);assert.equal(bins[2],4500)
 assert.deepEqual([1,3].map(m=>encounter(1,0,0,true,0,0,6,m).enemies[0].title),['守境長老','霜牙妖王'])
})
test('cloud live forge and pets are only granted once per player and exclude idle',()=>{
 const pets=[],mats=[],x={data:{adventure25:{}},rollPet29:p=>pets.push(p),grantMaterials:n=>mats.push(n),rollMaterials:n=>n}
 vm.runInNewContext(rules+part('function onlineRewards41(','function ordinaryDrop79('),x)
 const v={session:'a',drops:6,loot:{},xp:0,stones:0,online41:{}}
 for(let i=0;i<6;i++){v.online41[i]=1;v.loot['1-'+(i||6)]=1}
 assert.equal(delta({session:'a'},v).items.length,6)
 x.onlineRewards41({},v);x.onlineRewards41(x.data.adventure25,v)
 assert.deepEqual(pets,[.02,.08,.2,.04,.08,.1]);assert.deepEqual(mats,[6])
 v.idleForge41=2;x.onlineRewards41(x.data.adventure25,v);x.onlineRewards41(x.data.adventure25,v);assert.deepEqual(mats,[6,2]);assert.equal(pets.length,6)
})
test('新手雲端首批、重播及後續勝場依照已領取游標解鎖',()=>{
 const page=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 const a={},data={wins:0,adventure25:a},seen=[]
 const src=page.slice(page.indexOf('if(v.online41){'),page.indexOf('for(const [map,n] of Object.entries(v.progress))'))
 assert.ok(src.includes('earlyRewards'))
 const apply=online41=>vm.runInNewContext(src,{data,a,v:{online41},onlineRewards41(a,v){a.online41={...v.online41}},earlyRewards(){seen.push(data.wins)},beginner47(){}})
 apply({0:5});apply({0:5});apply({0:5,1:1})
 assert.deepEqual(seen,[1,2,3,4,5,6])
 assert.equal(data.wins,6)
})
