import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const src=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
function setup(){
 const buttons=[],store=new Map(),user={uid:'A'}
 const ctx={auth:{currentUser:user},num:n=>n||0,savedRealm:()=>0,keys:['xp'],parseSlot:JSON.parse,
  document:{createElement:()=>({style:{},append(el){if(el.onclick)buttons.push(el)}})},$:()=>({after(){}}),
  status:s=>ctx.message=s,reason:e=>e.code,confirm:()=>true,signingIn:false,choosing:false,uid:'',
  crypto:{randomUUID:()=>'id'},sessionStorage:{removeItem(){},setItem(){}},location:{reload(){ctx.reload=true}},
  localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},db:{},
  step:(_,fn)=>fn(),F:{doc(){},getDocFromServer:async()=>({data:()=>ctx.remote})}}
 vm.runInNewContext(part(' function retireRooms55(',' function active25(')+part(' function check(x,hint',' function reason(')+part(' function noRollback(',' function verifyRoom(')+part(' function samePayload21',' async function enter(u,read)'),ctx)
 const local={created:true,name:'雲',xp:50,g:10,items:[],base248:4,commit248:'old',room248:'',dirty248:true}
 const cloud={...local,base248:5,commit248:'new',dirty248:false}
 const open=()=>{
  const v={revision:5,state:JSON.stringify(cloud),roomId:''}
  ctx.remote={...v}
  store.set('slot',JSON.stringify(local))
  ctx.conflict21('slot',store.get('slot'),user,v,local,cloud)
  return buttons.at(-1).onclick
 }
 return {ctx,store,local,cloud,open}
}
test('lost ack with identical old format payload',()=>{
 const {ctx,local,cloud}=setup()
 ctx.reconcile21(local,cloud,5);assert.equal(local.dirty248,false)
})
test('only matching receipt can preserve post-submit changes',()=>{
 const {ctx,local,cloud}=setup()
 local.g=20;local.sending21='other'
 ctx.reconcile21(local,cloud,5);assert.equal(local.base248,4);assert.ok(local.dirty248)
 local.sending21='new';ctx.reconcile21(local,cloud,5)
 assert.equal(local.base248,5);assert.equal(local.g,20);assert.ok(local.dirty248)
})
test('backup exactly before switching local cache',async()=>{
 const {ctx,store,local,cloud,open}=setup()
 cloud.xp=55;await open()()
 assert.equal(store.get('slot.recovery21.id'),JSON.stringify(local))
 assert.equal(store.get('slot'),JSON.stringify(cloud));assert.ok(ctx.reload)
})
for(const mode of ['older','account','race','quota','pending','tab'])test('preserve local on '+mode,async()=>{
 const {ctx,store,local,cloud,open}=setup()
 if(mode==='older')cloud.xp--
 if(mode==='pending')local.pendingSettlement=[{}]
 const use=open()
 if(mode==='race')ctx.remote.revision++
 if(mode==='account')ctx.auth.currentUser={uid:'B'}
 if(mode==='quota')ctx.localStorage.setItem=()=>{throw Error()}
 if(mode==='tab')store.set('slot','changed')
 const raw=store.get('slot')
 await use();assert.equal(store.get('slot'),raw);assert.ok(!ctx.reload)
})
test('same progress across revisions ignores save timestamps and key order',()=>{
 const {ctx,local,cloud}=setup()
 local.stamp84=111
 const reordered={g:10,...cloud,base248:8,backupAt:222}
 ctx.reconcile21(local,reordered,8)
 assert.equal(local.dirty248,false)
})
test('matching totals never hide changed gear or an unresolved exit',()=>{
 for(const diff of [{items:[{id:1,locked:true}]},{pendingSettlement:[{id:'123456'}]}]){
  const {ctx,local,cloud}=setup()
  local.items=cloud.items=[{id:1,locked:false}]
  Object.assign(local,diff)
  ctx.reconcile21(local,cloud,5)
  assert.equal(local.dirty248,true)
 }
})

async function login24(mode){
 const {ctx,store,local,cloud}=setup()
 const k='wangu_xiantu_v2.g248.A.ink2'
 Object.assign(local,{xp:2707,g:2625,items:[1],moves:[]})
 Object.assign(cloud,{xp:15196,g:34188,items:Array(8).fill(2),moves:[]})
 if(mode==='pending')local.pendingSettlement=[{id:1}]
 if(mode==='video'){Object.assign(local,{base248:5,xp:26053,g:56351,items:Array(29).fill(1)});Object.assign(cloud,{xp:26360,g:56790,items:Array(29).fill(2)})}
 if(mode==='higher')local.xp=16000
 const raw=JSON.stringify(local)
 store.set(k,raw)
 Object.assign(ctx,{joining:false,roomId:()=>'',scope:'A',expectedSave:raw,sessionStorage:{getItem(){},setItem(){}},
  remote:{state:JSON.stringify(cloud),revision:5,roomId:''},$:()=>null})
 if(mode==='quota')ctx.localStorage.setItem=()=>{throw Error()}
 if(mode==='silent')ctx.localStorage.setItem=()=>{}
 vm.runInNewContext(part(' function validateSave(',' function noRollback(')+part(' async function enter(u,read)',' function setting()'),ctx)
 let reads=0
 const read=async(name,fn)=>{
  if(name==='重新載入角色'){ctx.reloaded=true;return}
  if(++reads===2&&mode==='race')ctx.remote.revision++
  return fn()
 }
 ctx.conflict21=()=>{ctx.prompted=true}
 try{await ctx.enter({uid:'A',providerData:[{providerId:'google.com'}]},read)}catch(e){ctx.error=e.code||e.message}
 return {ctx,store,k,raw,cloud}
}
test('cloud ahead: backup exact old slot before reload, no prompt',async()=>{
 const {ctx,store,k,raw,cloud}=await login24()
 assert.equal(ctx.error,undefined)
 assert.ok(ctx.reloaded&&!ctx.prompted)
 assert.equal(store.get(k+'.auto24'),raw)
 assert.deepEqual(JSON.parse(store.get(k)),cloud)
})
test('retired room receipt remains in exact backup, newer cloud state loads once',async()=>{
 const {ctx,store,k,raw,cloud}=await login24('pending')
 assert.equal(ctx.error,undefined)
 assert.ok(ctx.reloaded&&!ctx.prompted)
 assert.equal(store.get(k+'.auto24'),raw)
 assert.deepEqual(JSON.parse(raw).pendingSettlement,[{id:1}])
 assert.deepEqual(JSON.parse(store.get(k)),cloud)
})
for(const [mode,code] of Object.entries({quota:'backup-failed',silent:'backup-failed',race:'revision-changed',higher:'revision-conflict'})){
 test('automatic login preserves phone on '+mode,async()=>{
  const {ctx,store,k,raw}=await login24(mode)
  assert.equal(ctx.error,code)
  assert.equal(store.get(k),raw)
  assert.ok(!ctx.reloaded)
 })
}
test('same revision, different commits, visibly higher cloud totals: auto backup and load',async()=>{
 const {ctx,store,raw,k}=await login24('video')
 assert.ok(ctx.reloaded&&!ctx.prompted)
 assert.equal(store.get(k+'.auto24'),raw)
 assert.equal(JSON.parse(store.get(k)).xp,26360)
})
function migration49(ctx){
 vm.runInNewContext(part('const oldMaps48=','function miniBossD(')+';this.ids=oldMaps48',ctx)
}
test('mixed routes: 113 clear counts, partial passes, immutable inputs and genuine rollback',()=>{
 const {ctx,cloud}=setup();migration49(ctx)
 const decline=e=>e.code==='progress-regression'
 for(let n=0;n<=112;n++)for(let step=0;step<=5;step++){
  const old={...cloud,crowns:ctx.ids.slice(0,n),passes74:n<112?{[ctx.ids[n]]:step}:{},highest248:n+1}
  const next=structuredClone(old);ctx.migrate48(next)
  const before=JSON.stringify([old,next])
  ctx.noRollback(next,old);ctx.noRollback(old,next)
  assert.equal(JSON.stringify([old,next]),before)
  if(n)assert.throws(()=>ctx.noRollback({...next,crowns:next.crowns.slice(1)},old),decline)
  if(n<112&&step)assert.throws(()=>ctx.noRollback({...next,passes74:{...next.passes74,[n]:step-1}},old),decline)
 }
})
test('login compares migrated memory with old remote and backup without writing the slot',async()=>{
 const {ctx,store,cloud}=setup();migration49(ctx)
 const k='wangu_xiantu_v2.g248.A.ink2'
 Object.assign(cloud,{moves:[],crowns:ctx.ids.slice(0,25),passes74:{[ctx.ids[25]]:4}})
 const raw=JSON.stringify(cloud);store.set(k,raw);store.set(k+'.bak',raw)
 const data=structuredClone(cloud);ctx.migrate48(data)
 Object.assign(ctx,{data,joining:false,roomId:()=>'',scope:'A',expectedSave:raw,sessionStorage:{getItem(){},setItem(){},removeItem(){}},loginSlot:()=>{ctx.opened=true},active25:()=>false,fieldActive:()=>false,ended:()=>false,socialPulse33(){},remote:{state:raw,revision:5,roomId:''},$:()=>null})
 vm.runInNewContext(part(' function validateSave(',' function noRollback(')+part(' async function enter(u,read)',' function setting()'),ctx)
 await ctx.enter({uid:'A',providerData:[{providerId:'google.com'}]},async(name,fn)=>{assert.notEqual(name,'重新載入角色');return fn()})
 assert.equal(ctx.opened,true);assert.equal(store.get(k),raw);assert.equal(store.get(k+'.bak'),raw)
 const a={...data,highest248:1,room248:'123456',claim248:{key:'x',forgeTick:5,xp:11}}
 const b={...cloud,highest248:1,room248:a.room248,claim248:a.claim248}
 for(const diff of [{xp:1},{highest248:0}])assert.throws(()=>ctx.noRollback({...a,...diff},b),e=>e.code==='progress-regression')
 assert.throws(()=>ctx.noRollback({...a,claim248:{...a.claim248,xp:10}},b),e=>e.code==='cursor-regression')
})
