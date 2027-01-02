import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {foePower44} from './control44.mjs'
import {basicBonus206} from './lord77.mjs'
const page=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const part=(a,b)=>page.slice(page.indexOf('function '+a+'('),page.indexOf('function '+b+'(',page.indexOf('function '+a+'(')))
test('合併出售收入，保留不同品質',()=>{
 const group=Function(part('groupLoot207','idleReport28')+';return groupLoot207')()
 assert.deepEqual(group([['已售・槍 ＋25 靈石',2],['已售・槍 ＋8 靈石',1],['史詩・槍',1],['史詩・槍',2],['稀有・槍',1]]),[['已售・槍 ＋58 靈石',3],['史詩・槍',3],['稀有・槍',1]])
})
test('單抽與十連各自檢查餘額',()=>{
 const button=Function('data',part('seekButton207','more')+';return seekButton207')({g:42399})
 assert.match(button(10),/disabled.*尚缺 57,601/)
 assert.match(button(1),/onclick="seek221\(1\)"/)
})
test('裝備待突破、可升境與滿境分開',()=>{
 const rows=Function('data','routes29','rank','levels','full77','gearTier77','canRise77','gearName77',part('upgrades41','refreshReady41')+';return upgrades41()')({items:[0,1,2].map(i=>({slot:1,name:'甲'+i,id:i}))},[],()=>1,['甲','乙','丙'],()=>true,a=>a.id,a=>a.id===0,()=>'甲')
 assert.equal(rows.length,2)
 assert.match(rows[1][4],/待突破/)
 assert.equal(rows[0][3],'升境')
})
test('單人與雲端王普攻不再疊加一成，招式保留',()=>{
 const solo=Function(part('foePower44','foeEvade44')+';return foePower44')()
 for(const fn of [solo,foePower44]){
  const m={bossScale73:1.05,base:1,str:1}
  assert.equal(fn(1000,m,false,true)+basicBonus206(2,6,-1,''),1056)
  assert.equal(fn(1000,m,false,false)+basicBonus206(2,6,3,'招式'),1100)
 }
})
test('雲端死亡卡片逾時隱藏，重生時復原',()=>{
 const code=readFileSync(new URL('./adventure25.mjs',import.meta.url),'utf8')
 const render=Function('n','e','now','wave51','setTimeout','boss','chief',code.slice(code.indexOf('  const alive=e.hp>0'),code.indexOf("  update38(n.querySelector('progress'),'value',e.hp")))
 const n={hold28:5000,style:new Map()};n.style.setProperty=n.style.set;n.style.removeProperty=n.style.delete
 let delay,hide
 render(n,{hp:0},100,'A',(fn,t)=>{delay=t;hide=fn},null,1)
 assert.equal(delay,900);hide();assert.equal(n.style.get('display'),'none')
 render(n,{hp:10},1200,'B',null,null,1)
 assert.equal(n.style.has('display'),false)
})
