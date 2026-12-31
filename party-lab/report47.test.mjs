import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
test('歸來報告只計本輪，保留總計，列升重升階與出售',()=>{
 let text=''
 const data={idleLog28:{xp:47,clears:1,loot:{舊物:1}}}
 const ctx={data,plain73:x=>x,$:()=>null,btn:(x)=>x,show:x=>text=x,upgrades41:()=>[['rank',0,'功法','升重','一'],['soul',1,'寶劍','器靈升階','二']]}
 vm.runInNewContext(html.slice(html.indexOf('function idleLog28()'),html.indexOf('function resetLog28()')),ctx)
 ctx.prepare47();ctx.creditLog28(1200,3,810);ctx.treasure28('靈草',2);ctx.recent33('凝靈砂',8)
 ctx.idleReport28(true)
 for(const t of ['1,200','810','靈草','凝靈砂','升重','器靈升階','3 關'])assert.ok(text.includes(t),t)
 assert.ok(!text.includes('舊物'))
 ctx.idleReport28(true);assert.doesNotMatch(text,/1,200|810|靈草/)
 ctx.idleReport28();assert.match(text,/1,247/);assert.match(text,/舊物/)
})
test('單人卡置中，雙人保留隊伍，仙途可開組隊',()=>{
 const a=readFileSync(new URL('./adventure25.mjs',import.meta.url),'utf8')
 assert.match(a,/toggle\('solo47',order.length===1\)/)
 assert.doesNotMatch(a,/＋ 等待同行/)
 assert.match(html,/party93:not\(.paired93\)>#self93/)
 assert.match(html,/mapButton47\(\)}.*仙友錄・組隊/)
})
