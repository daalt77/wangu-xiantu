import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
function part(start,end){return html.slice(html.indexOf('function '+start+'('),html.indexOf('function '+end+'(',html.indexOf('function '+start+'(')))}
test('舊強化只轉一次，雙法寶獨立，換裝沿用等級',()=>{
 const data={items:[{slot:0,id:'a',v:38,forge:5},{slot:5,id:'b',v:9,forge:2},{slot:5,id:'c',v:8,forge:1}],worn:{0:'a',5:'c',6:'b'},mat:0,g:0}
 const c=vm.createContext({data,rank:()=>10})
 vm.runInContext(part('migrateForge30','gearValue')+html.match(/function gearValue\(a,i=.*$/m)[0],c)
 c.migrateForge30(data);c.migrateForge30(data)
 assert.deepEqual([...data.slotForge30],[5,0,0,0,0,1,2])
 assert.equal(data.items[0].v,23)
 assert.equal(c.gearValue(data.items[0]),25.07)
 assert.equal(c.gearValue({v:27,slot:0}),29.43)
 assert.equal(c.cap30(),50)
 data.slotForge30[0]=50
 assert.equal(c.gearValue({v:27,slot:0}),51.3)
 assert.equal(c.pct30(50),90)
})
test('輔修卸下後退出被動清單，再裝備恢復',()=>{
 const data={master:1,support:[0,2],knownBooks:[0,1,2,3]}
 const c=vm.createContext({data,library:[1,1,1,1],passiveText:['慈心','甲','乙','丙'],bookStage:i=>i===2?0:1})
 vm.runInContext(part('activeVolumes45','rune'),c)
 assert.deepEqual([...c.activePassives71()],[1,0])
 data.support=[]
 assert.deepEqual([...c.activePassives71()],[1])
 assert.equal(c.hasP(0),false)
 data.support=[0]
 assert.equal(c.hasP(0),true)
})
test('圓滿傳承依境界解鎖、排除未圓滿與重複，九個封頂',()=>{
 const data={master:0,support:[1,2],knownBooks:Array.from({length:12},(_,i)=>i),inherit30:[0,1,3,4,4,5,6,7,8,9,10]}
 const c=vm.createContext({data,library:Array(12).fill(1),passiveText:Array(12).fill('a'),rank:()=>data.r,bookStage:i=>i===3?5:6})
 vm.runInContext(part('activeVolumes45','rune'),c)
 for(let r=0;r<=10;r++){data.r=r;assert.equal(c.activePassives71().length,Math.min(9,3+r))}
 assert.deepEqual([...c.inherited30()],[4,5,6,7,8,9])
 assert.equal(c.hasP(10),false)
})
