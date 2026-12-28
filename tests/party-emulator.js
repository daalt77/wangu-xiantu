import {initializeApp} from 'firebase/app'
import * as fs from 'firebase/firestore'
import * as rt from 'firebase/database'
const app=initializeApp({projectId:'demo-party',databaseURL:'https://demo-party-default-rtdb.firebaseio.com',apiKey:'demo'})
const db=fs.initializeFirestore(app,{experimentalForceLongPolling:true})
const r=rt.getDatabase(app)
const user={uid:window.testID,providerData:[{providerId:'google.com'}]}
const options={mockUserToken:{sub:user.uid,user_id:user.uid,firebase:{sign_in_provider:'google.com',identities:{}}}}
fs.connectFirestoreEmulator(db,'127.0.0.1',8808,options)
rt.connectDatabaseEmulator(r,'127.0.0.1',9900,options)
const auth={currentUser:user,authStateReady:()=>Promise.resolve()}
window.testModules=[{initializeApp:()=>app},{getAuth:()=>auth,browserLocalPersistence:'local',setPersistence:async(a,m)=>{
 if(a!==auth||m!=='local')throw Error('Expected browserLocalPersistence')
}},{...fs,getFirestore:()=>db},{...rt,getDatabase:()=>r}]
window.q={
 async seed(a){const ref=fs.doc(db,'players',user.uid);await fs.setDoc(ref,{state:JSON.stringify(a),revision:a.base248,roomId:a.room248||'',schema:248,updatedAt:fs.serverTimestamp()})},
 async get(id=user.uid){let x=(await fs.getDocFromServer(fs.doc(db,'players',id))).data();return {...x,state:JSON.parse(x.state)}},
 reserve:id=>rt.update(rt.ref(r,'rooms/'+id),{guest:user.uid,joined:rt.serverTimestamp()}),
 read:async id=>(await rt.get(rt.ref(r,'rooms/'+id))).val(),
 write:(id,k,value)=>rt.set(rt.ref(r,'rooms/'+id+'/'+k),value),
 offline:()=>rt.goOffline(r),online:()=>rt.goOnline(r)
}
