// Build-only integration check. No production bindings or network credentials.
import {Miniflare} from 'miniflare'
import {build} from 'esbuild'
import {fileURLToPath} from 'node:url'
import {buildFromRecord} from '../cloud-core.mjs'
import assert from 'node:assert/strict'
const a={base248:9,created:true,room248:'',xp:11563,name:'雲無涯',gender188:'男',race:0,zone:2,form49:31,items:[{id:'private-1',v:37,slot:0,weaponSchool:'琴法'}],worn:{0:'private-1'},moves:[38,2,-1,-1],slots:[-1,-1,-1],knownBooks:[0],pet:2,pets:{2:true}}
const c={revision:9,unlocked:[2,38],maxHP:800,maxMP:130,attack:102,agility:13,strength:9,root:1,mind:5,wisdom:4,magic:0,mods:{},stages:{0:2}}
const record={state:JSON.stringify(a),schema:248,revision:9,roomId:''}
const bundle=await build({stdin:{contents:`
 export {Arena} from './cloud-worker.mjs'
 export default {async fetch(req,env){
  const [uid,input,kit]=await req.json()
  return Response.json(await env.ARENA.getByName('isolated').handle(uid,input,kit,true))
 }}
`,resolveDir:fileURLToPath(new URL('.',import.meta.url))},external:['cloudflare:workers'],bundle:true,format:'esm',write:false})
const mf=new Miniflare({modules:true,script:bundle.outputFiles[0].text,compatibilityDate:'2026-01-01',durableObjects:{ARENA:{className:'Arena',useSQLite:true}}})
async function run(uid,action,prev){
 const session=uid.repeat(36)
 const state=JSON.stringify({...a,name:uid==='a'?'甲仙':'乙仙',adventure25:{session},evo29:{2:uid==='a'?2:1}})
 const kit=prev&&action!=='join'?null:buildFromRecord(uid,{...record,state},c)
 const input={action,session,code:prev?.code,seq:(prev?.seq||0)+1}
 const res=await mf.dispatchFetch('https://test.invalid/',{method:'POST',body:JSON.stringify([uid,input,kit])})
 const v=await res.json()
 assert.ok(!v.error,action+' '+v.error)
 return v
}
try{
 const x=await run('a','create')
 const y=await run('b','join',{code:x.code,seq:0})
 const [u,v]=await Promise.all([run('a','open',x),run('b','open',y)])
 for(const view of [u,v]){
  assert.equal(view.code,x.code)
  assert.deepEqual(view.party.map(p=>p.pets[0].stage29).sort(),[1,2])
  assert.equal(view.party.filter(p=>p.self).length,1)
 }
 await new Promise(resolve=>setTimeout(resolve,5200))
 const next=await run('b','sync',v)
 assert.ok(next.seq>v.seq)
 assert.ok((await run('b','leave',next)).closed)
 const receipt=await run('a','open',u)
 assert.ok(receipt.closed)
 assert.deepEqual(await run('a','open',u),receipt)
 console.log('OK: two players, evolved pets, reconnect, guest sync, close and replay')
}finally{await mf.dispose()}
