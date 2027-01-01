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
test('登入和回前景時清除綠框，報告內不疊提示，關閉後恢復',()=>{
 const el={hidden:false,textContent:'舊提示'},log=[],data={created:true,zone:0,knownBooks:[],items:[],stash:[],jewels:[]}
 let timer,dialog=false,gain=[]
 const ctx={data,saveKey:'slot1',atGate:false,busy:false,echo86:false,offline45:false,document:{hidden:false,body:{appendChild(){}}},resume:{waiting:false},Party246:{bound:()=>true},D:{open:false,querySelector:()=>dialog,appendChild(){}},$:id=>id==='inkToast'?el:{textContent:'勝利'},setTimeout:f=>timer=f,clearTimeout(){},areas:[['','山門']],logG:x=>log.push(x),lootState:()=>new Set(gain),previousLoot:new Set(),plain73:x=>x,btn:x=>x,show:()=>{dialog=ctx.D.open=true},upgrades41:()=>[],toastTimer:null}
 for(const [a,b] of [['function idleLog28()','function resetLog28()'],['function notifyLoot()','const realmStory='],['function reportB()','function summary188()']])vm.runInNewContext(html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a))),ctx)
 ctx.prepare47();ctx.queueReport47();assert.ok(el.hidden)
 gain=['靈草'];ctx.notifyLoot();assert.ok(el.hidden);timer();assert.ok(dialog)
 ctx.reportB();gain.push('寶物');ctx.notifyLoot();assert.ok(el.hidden);assert.equal(log.length,1)
 ctx.D.open=dialog=false;ctx.notifyLoot();assert.ok(el.hidden)
 gain.push('新物品');ctx.notifyLoot();assert.equal(el.textContent,'獲得　新物品');assert.equal(el.hidden,false)
 ctx.resume.waiting=true;ctx.quietReport61();ctx.reportB();assert.ok(el.hidden)
 ctx.resume.waiting=false;ctx.reportB();assert.equal(el.hidden,false)
})

test('鎖屏26分鐘回到背包，先等雲端收據入帳才顯示本輪報告',()=>{
 let text='',timer,receipt=false,open=false
 const data={created:true,idleLog28:{xp:100,clears:3,stones:50,loot:{舊物:1}}}
 const ctx={data,saveKey:'slot1',atGate:false,busy:false,echo86:false,document:{hidden:false},D:{get open(){return open}},resume:{waiting:false},
  Party246:{bound:()=>false,active25:()=>true,reportReady72:()=>receipt},setTimeout:f=>timer=f,clearTimeout(){},plain73:String,$:()=>null,btn:x=>x,show:x=>{text=x;open=true},upgrades41:()=>[]}
 vm.runInNewContext(html.slice(html.indexOf('function idleLog28()'),html.indexOf('function resetLog28()')),ctx)
 ctx.prepare47();ctx.queueReport47();timer()
 assert.equal(text,'','不得用固定計時器顯示尚未入帳的零收益')
 assert.equal(data.idleLog28.base47.xp,100)
 ctx.creditLog28(1260,2,1000);ctx.treasure28('乘風靴');receipt=true;timer()
 assert.match(text,/1,260/);assert.match(text,/1,000/);assert.match(text,/2 關/);assert.match(text,/乘風靴/)
 assert.equal(data.idleLog28.base47.xp,1360)
})
