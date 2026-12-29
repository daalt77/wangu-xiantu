// Private Node service only. Inject getAuth() and getFirestore() from the same
// Firebase Admin app. Do not expose the service or its RPC methods publicly.
import {character} from './character.mjs'
const valid=x=>{if(!x)throw Error('invalid party request')}
const isUid=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)
const fields=['xp','stones','drops']
const count=x=>Number.isSafeInteger(x)&&x>=0
export function firebaseLab({auth,db,calculate,authorize}){
 return {
  async authenticate(token,room,action){
   valid(typeof token==='string'&&token.length>0&&token.length<16384&&/^\d{6}$/.test(room))
   const claims=await auth.verifyIdToken(token,true)
   valid(claims.firebase?.sign_in_provider==='google.com'&&isUid(claims.uid))
   valid(await authorize(claims.uid,room,action)===true)
   return claims.uid
  },
  async getCharacter(uid){
   valid(isUid(uid))
   const doc=await db.doc('players/'+uid).get()
   valid(doc.exists)
   const record=doc.data()
   valid(record.schema===248&&record.roomId===''&&typeof record.state==='string'&&record.state.length<900000)
   const calculated=await calculate(JSON.parse(record.state),record.revision)
   const projection={owner:uid,record,calculated}
   return character(uid,projection)
  },
  // Called solely with a private Durable Object's checkpoint. One transaction
  // writes both wallets plus their independent cursors, even on offline leave.
  async credit({instance,revision,players}){
   valid(typeof instance==='string'&&/^[a-zA-Z0-9-]{8,80}$/.test(instance)&&count(revision)&&revision>0)
   valid(Array.isArray(players)&&players.length>=1&&players.length<=2&&new Set(players.map(p=>p.uid)).size===players.length)
   const entries=players.map(p=>{
    valid(isUid(p.uid)&&fields.every(k=>count(p[k])))
    const path='partyLabWallets/'+p.uid
    return {p,wallet:db.doc(path),receipt:db.doc(path+'/rooms/'+instance)}
   })
   return db.runTransaction(async tx=>{
    const docs=await Promise.all(entries.map(({wallet,receipt})=>Promise.all([tx.get(wallet),tx.get(receipt)])))
    for(const [i,{p,wallet,receipt}] of entries.entries()){
     const [w,s]=docs[i],balance=w.exists?w.data():{xp:0,stones:0,drops:0}
     const last=s.exists?s.data():{revision:0,xp:0,stones:0,drops:0}
     valid(count(last.revision)&&(!s.exists||w.exists))
     if(last.revision>revision)continue
     if(last.revision===revision){valid(fields.every(k=>last[k]===p[k]));continue}
     const next={},cursor={revision}
     for(const k of fields){
      valid(count(balance[k])&&count(last[k])&&last[k]<=p[k])
      const diff=p[k]-last[k]
      next[k]=balance[k]+diff
      valid(count(next[k]))
      cursor[k]=p[k]
     }
     tx.set(wallet,next,{merge:true})
     tx.set(receipt,cursor)
    }
    return revision
   })
  }
 }
}
