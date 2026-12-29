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
 vm.runInNewContext(part(' function check(x,hint',' function reason(')+part(' function noRollback(',' function verifyRoom(')+part(' function samePayload21',' async function enter(u,read)'),ctx)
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
