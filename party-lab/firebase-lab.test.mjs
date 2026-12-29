import test from 'node:test'
import assert from 'node:assert/strict'
import {firebaseLab} from './firebase-lab.mjs'
import {gateway} from './gateway.mjs'
function setup(){
 let rows=new Map()
 const snap=k=>({exists:rows.has(k),data:()=>structuredClone(rows.get(k))})
 const db={doc:k=>({k,get:async()=>snap(k)}),runTransaction:async fn=>{
   const pending=new Map(rows)
   const result=await fn({get:ref=>snap(ref.k),set:(ref,v)=>pending.set(ref.k,v)})
   rows=pending
   return result
 }}
 const auth={async verifyIdToken(token,revoked){
   assert.equal(revoked,true)
   if(token==='expired')throw Error()
   return {uid:'a',firebase:{sign_in_provider:token}}
 }}
 const service=firebaseLab({db,auth,authorize:async(uid,room)=>uid==='a'&&room==='123456'})
 return {service,get:k=>rows.get('partyLabWallets/'+k)}
}
const checkpoint=(revision=1,xp=20)=>({instance:'test-instance',revision,players:['a','b'].map(uid=>({uid,xp,stones:30,drops:2}))})
test('Firebase adapter rejects non-Google, expired, and unauthorized sessions',async()=>{
 const {service}=setup()
 for(const token of ['expired','anonymous'])await assert.rejects(service.authenticate(token,'123456','read'))
 await assert.rejects(service.authenticate('google.com','234567','read'))
 assert.equal(await service.authenticate('google.com','123456','read'),'a')
})
test('paired settlement credits offline member once, ignores stale retries and aborts both on regression',async()=>{
 const {service,get}=setup()
 await service.credit(checkpoint())
 await service.credit(checkpoint())
 await service.credit(checkpoint(2,42))
 await service.credit(checkpoint(1,10))
 const bad=checkpoint(3,99);bad.players[1].xp=5
 await assert.rejects(service.credit(bad))
 for(const uid of ['a','b'])assert.deepEqual(get(uid),{xp:42,stones:30,drops:2})
 assert.equal(get('a/rooms/test-instance').revision,2)
})
test('gateway ignores client totals, fails closed, keeps closed room retryable on settlement outage',async()=>{
 const {service,get}=setup()
 const party={run:async uid=>({closed:true}),checkpoint:async()=>checkpoint()}
 const env={TEST_USERS:'a,b',PARTIES:{getByName:()=>party}}
 const call=(body={})=>gateway(new Request('https://local.invalid',{method:'POST',headers:{Authorization:'Bearer google.com'},
   body:JSON.stringify({room:'123456',command:{action:'leave'},xp:99999,...body})}),env)
 assert.equal((await call({uid:'b'})).status,503)
 env.FIREBASE_LAB={...service,credit:async()=>{throw Error()}}
 assert.equal((await call({uid:'b'})).status,403)
 assert.deepEqual(await (await call()).json(),{closed:true,receipt:'pending'})
 env.FIREBASE_LAB=service
 assert.equal((await (await call({command:{action:'claim'}})).json()).receipt,'confirmed')
 assert.equal(get('b').xp,20)
})
