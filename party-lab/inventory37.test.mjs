import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
function part(a,b){
 const i=html.indexOf(a),j=html.indexOf(b,i)
 assert.ok(i>=0&&j>i)
 return html.slice(i,j)
}
test('cloud rewards preserve gear accessors, settings, stash and stale tile selection',async()=>{
 const run=vm.runInNewContext(`(async()=>{
 const clone=x=>JSON.parse(JSON.stringify(x))
 const authOK=()=>{},ready=true,fault=false,rid=false,gearSaving=false,busy=false,echo86=false,active25=()=>true
 const rank=()=>1,creditLog28=()=>{},recent33=()=>{},cloudBooks33=()=>{},trail=[0],importProgress=()=>{},savedRealm=rank,advance188=()=>{},now245=()=>1,storeSlot=()=>true
 const equipped=a=>data.worn[0]===a.id,save=()=>{},panel=()=>{},inspectGear=()=>{},show=()=>{}
 const current=3;let sel
 ${part('const forgeGrades=', 'function bindBase(')}
 ${part(' async function apply25(', ' function oldFriends33(')}
 ${part('function pick223(', 'function bagFilter223(')}
 const item={id:'one',instanceId:'one',slot:0,name:'撼地神鎚',q:'傳說',v:39,roll184:[34,18,34],feed77:200,fresh:false,lock:true,mods:[['a',1],['b',2],['c',3],['d',4]]}
 let data=hydrateGear({xp:0,g:0,mat:0,zone:0,knownBooks:[],adventure25:{session:'w',zone:1},worn:{0:'one'},items:[item,{...item,id:'two',instanceId:'two'}],stash:[{...item,id:'three',instanceId:'three'}],slotForge30:{0:10},keepForge:{keys:['a']}})
 const visible223=[data.items[1]],raw=JSON.stringify(data.items)
 for(let xp=1;xp<=3;xp++)await apply25({session:'w',xp,zone:1,progress:{}},()=>({xp:1,stones:0,items:[]}))
 const a=data.items[0]
 pick223(0)
 const result=[raw===JSON.stringify(data.items),a.gearExp,a.baseRoll,a.locked,a.explicitAffixes.length,a.realmAffixes.length,data.stash[0].gearExp,sel,data.keepForge.keys[0],data.slotForge30[0]]
 data.items.pop();sel=null;pick223(0)
 return [...result,sel]
 })()`)
 assert.deepEqual(Array.from(await run),[true,200,34,true,3,1,200,'two','a',10,null])
})
