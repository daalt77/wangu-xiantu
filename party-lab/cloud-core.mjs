const oldMaps48=[0,1,2,16,17,18,32,33,34,48,49,50,64,65,66,80,81,82,96,97,98,3,19,35,51,67,83,99,4,5,20,21,36,37,52,53,68,69,84,85,100,101,6,7,22,23,38,39,54,55,70,71,86,87,102,103,8,9,24,25,40,41,56,57,72,73,88,89,104,105,10,11,26,27,42,43,58,59,74,75,90,91,106,107,12,13,28,29,44,45,60,61,76,77,92,93,108,109,14,15,30,31,46,47,62,63,78,79,94,95,110,111]
function progress48(o){
 return Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[k.replace(/^(\d+)(?=-|$)/,(_,z)=>oldMaps48.includes(+z)?oldMaps48.indexOf(+z):z),v]))
}
function migrate48(d){
 if(!d||d.route48)return
 const n=new Set((d.crowns||[]).filter(z=>oldMaps48.includes(z))).size
 d.crowns=Array.from({length:n},(_,i)=>i)
 const old=oldMaps48[n],partial=Math.min(5,d.passes74?.[old]||0)
 for(const k of ['passes74','bounties','plots'])if(d[k])d[k]=progress48(d[k])
 d.passes74=Object.fromEntries(d.crowns.map(i=>[i,5]))
 if(n<112)d.passes74[n]=partial
 d.zone=Math.min(n,111)
 if(d.path186)d.path186={...d.path186,z:d.zone,stage:partial}
 if(d.adventure25?.progress)d.adventure25.progress=progress48(d.adventure25.progress)
 d.route48=true
}
function resume48(room){
 if(!room||room.route48)return room
 for(const p of room.players||[room])if(p.progress)p.progress=progress48(p.progress)
 if(room.fight)room.fight.map=room.zone-1
 room.route48=true
 return room
}
import {maxZone47,step,view,nextWave,idle,patrolRate207} from './room.mjs'
import {character} from './character.mjs'
import route from './route.mjs'
const requireOK=(v,msg='invalid')=>{if(!v)throw Error(msg)}
export function buildFromRecord(uid,record,projection){
 const a=JSON.parse(record.state),c=projection
 requireOK(record.schema===248&&a.base248===record.revision&&c?.revision===record.revision,'changed')
 requireOK(c.unlocked?.length<=7&&Object.keys(c.stages||{}).length<=48&&Object.keys(c.mods||{}).length<=64)
 migrate48(a)
 const build=character(uid,{owner:uid,record,calculated:c})
 // Save XP already includes the acknowledged portion of this session.
 const credited=a.adventure25?.xp??0
 if(a.adventure25?.session&&Number.isSafeInteger(credited)&&credited>=0&&credited<=a.xp)build.baseXP32=a.xp-credited
 build.practiceIds40=[...new Set([a.master,...(a.support||[]).slice(0,2)].filter(i=>Number.isSafeInteger(i)&&i>=0&&a.knownBooks.includes(i)))]
 build.identity.gender188=build.identity.gender
 build.identity.form49=build.physique
 const zone=Math.min(maxZone47([{build}]),Math.max(1,route.findIndex(row=>row[0]===a.zone)+1))
 const key=route[zone-1][0]
 return {build,session:a.adventure25?.session,allowed:!record.roomId&&(!a.pendingSettlement?.length||a.pendingSettlement.every(x=>x?.confirmed===true&&x.key&&x.claim248?.key===x.key&&['xp','g','n','sand','seq'].every(k=>Number.isSafeInteger(x.claim248[k])&&x.claim248[k]>=0)))&&!a.field25?.id,
  pass:Math.min(5,Math.max(0,Math.floor(a.passes74?.[key]||0))),cleared:!!a.crowns?.includes(key),zone}
}
export function tables(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS settlements (uid TEXT, session TEXT, receipt TEXT NOT NULL, PRIMARY KEY(uid,session))')
 sql.exec('CREATE TABLE IF NOT EXISTS battles (code TEXT PRIMARY KEY, state TEXT NOT NULL, updated INTEGER NOT NULL)')
 sql.exec('CREATE TABLE IF NOT EXISTS active (uid TEXT PRIMARY KEY, code TEXT NOT NULL)')
}
export function command(sql,uid,input,kit,time,random){
 const {action,code,seq}=input
 const member=sql.exec('SELECT code FROM active WHERE uid=?',uid).toArray()[0]?.code
 const starting=action==='create'||action==='join'
 if(!member&&action==='open')return {empty:true}
 const id=member||(action==='create'?random():code)
 requireOK(typeof id==='string'&&/^[a-f0-9]{24}$/.test(id),'invite')
 if(member&&action!=='open')requireOK(code===member&&!starting,'reopen')
 if(!member)requireOK(starting,'reopen')
 const row=sql.exec('SELECT state,updated FROM battles WHERE code=?',id).toArray()[0]
 let r=row&&resume48(JSON.parse(row.state))
 const now=Math.max(time,r?.at||0)
 if(action==='open')return {...view(r,uid),code:id}
 if(starting){
  requireOK(kit?.build&&seq===1)
  if(action==='join')requireOK(r&&!r.closed&&r.players.length===1&&(kit.formal||now-r.created<86400000),'invite')
  else requireOK(!r,'reopen')
 }else{
  requireOK(['sync','leave','push','retreat','next','pause'].includes(action))
  const me=r?.players.find(p=>p.uid===uid)
  requireOK(me&&seq===me.lastSeq+1,'reopen')
 }
 if(kit?.formal&&!starting){
  const p=r.players.find(p=>p.uid===uid)
  if(kit.build.revision>=(p.nextBuild||p.build).revision)p.nextBuild=kit.build
 }
 if(r&&!r.closed&&r.players[0].session&&r.zone>maxZone47(r.players)){
  r.zone=maxZone47(r.players)
  const progress=Math.min(...r.players.map(p=>p.progress?.[route[r.zone-1][0]]||0))
  r.pass=Math.min(5,progress);r.cleared=progress>=6;r.push=false
  nextWave(r)
 }
 const cmd={action,seq,zone:input.zone,wave:input.wave,pass:input.pass??(input.wave===r?.wave?r?.pass:-1)}
 let next=step(r,uid,cmd,now,kit?.build)
 if(kit?.formal&&starting){
   const p=next.players.find(x=>x.uid===uid)
   p.session=kit.session
   if(action==='create'||kit.zone<next.zone){
    next.zone=kit.zone;next.pass=kit.pass;next.cleared=kit.cleared&&kit.pass===5
   }else if(kit.zone===next.zone){
    next.pass=Math.min(next.pass,kit.pass)
    next.cleared=next.cleared&&kit.cleared&&next.pass===5
   }
   next.created??=now
   next.push=false
   nextWave(next)
 }else if(action==='create'){
   next.created=now
   next.zone=kit.zone
   if(!next.cleared)next=step(next,uid,{action:'push',seq:2,zone:next.zone,wave:next.wave},now)
 }
 if(action==='join'&&!kit.formal&&kit.zone<next.zone){
   // Begin a fresh shared wave in the lower territory. Preserve individual earnings.
   next.zone=kit.zone;next.cleared=false;if(!kit.formal)next.pass=0;next.push=false
   next=step(next,next.players[0].uid,{action:'push',zone:next.zone,wave:next.wave,seq:next.players[0].lastSeq+1},now)
 }
 if(next.players[0].session){
  for(const p of next.players){
   p.progress??={}
   const map=route[next.zone-1][0]
   p.progress[map]=Math.max(p.progress[map]||0,next.cleared?6:next.pass)
   if(next.closed)sql.exec('INSERT INTO settlements VALUES(?,?,?)',p.uid,p.session,JSON.stringify({...receipt(next,p),closedAt:now,pass:next.pass,
     xpDust:p.xpDust,goldDust:p.goldDust,lootDust:p.lootDust,pace41:p.pace41,partial41:p.partial41,window207:p.window207,mods207:p.build?.gear?.mods}))
  }
 }
 if(next.closed){
  sql.exec('DELETE FROM active WHERE code=?',id)
  sql.exec('DELETE FROM battles WHERE code=?',id)
 }else{
  if(starting)sql.exec('INSERT INTO active(uid,code) VALUES(?,?)',uid,id)
  sql.exec('INSERT INTO battles VALUES(?,?,?) ON CONFLICT(code) DO UPDATE SET state=excluded.state,updated=excluded.updated',id,JSON.stringify({...next,route48:true}),now)
 }
 return {...view(next,uid),code:id}
}

function receipt(r,p){
 const rate=patrolRate207(p,r.zone)
 return {...(p.clear50?{clear50:p.clear50}:{}),route48:true,...(rate?{rate207:{xp:rate.xp,g:rate.g,duration:rate.duration}}:{}),session:p.session,online41:p.online41||{},idleForge41:p.idleForge41||0,study40:p.practice40||{},books33:p.books33||{},training31:p.training31||{},sand30:p.sand30||0,teamClears28:p.teamClears28||0,zone:r.zone,progress:p.progress,loot:p.loot||{},xp:p.xp,stones:p.stones,drops:p.drops,closed:r.closed}
}
// Separate Durable Object from the sandbox. A terminal receipt survives disband
// even when the other member is offline or the response is lost.
export function official(sql,uid,input,kit,time,random){
 const {session,action}=input
 requireOK(typeof session==='string'&&/^[a-f0-9-]{36}$/.test(session))
 const done=sql.exec('SELECT receipt FROM settlements WHERE uid=? AND session=?',uid,session).toArray()[0]
 if(done){
  const final=resume48(JSON.parse(done.receipt))
  // Freeze catch-up once, so a retry can't credit a second interval.
  if(final.closedAt!=null&&!final.empty&&final.resumedAt==null){
   const elapsed=Math.max(0,Math.min(86400000,time-final.closedAt))
   idle({players:[final],zone:final.zone,pass:final.pass},elapsed)
   final.resumedAt=time
   sql.exec('UPDATE settlements SET receipt=? WHERE uid=? AND session=?',JSON.stringify(final),uid,session)
  }
  return final
 }
 const row=sql.exec('SELECT state,code FROM battles JOIN active USING(code) WHERE uid=?',uid).toArray()[0]
 if(!row){
  if(action==='open')return {empty:true,session}
  if(action==='cancel'){
   const end={closed:true,empty:true,session}
   sql.exec('INSERT INTO settlements VALUES(?,?,?)',uid,session,JSON.stringify(end))
   return end
  }
  requireOK(kit?.allowed&&kit.session===session&&['create','join'].includes(action),'changed')
  kit={...kit,formal:true}
 }else{
  const stored=resume48(JSON.parse(row.state)),me=stored.players.find(p=>p.uid===uid)
  requireOK(me?.session===session,'changed')
  if(['create','join','cancel'].includes(action))throw Error('reopen')
  // An acknowledged sync may be retried after its response was lost. Read only.
  if(action==='sync'&&input.snapshot46===true&&input.code===row.code&&Number.isSafeInteger(input.seq)&&input.seq>0&&input.seq<=me.lastSeq)
   return {...view(stored,uid),code:row.code,...receipt(stored,me),resynced46:true}
  if(action==='open')input={...input,action:'sync',code:row.code,seq:me.lastSeq+1}
  if(input.refresh){
   requireOK(kit?.allowed&&kit.session===session,'changed')
   kit={...kit,formal:true}
  }else kit=null
 }
 const out=command(sql,uid,input,kit,time,random)
 if(out.closed)return official(sql,uid,{session,action:'open'},null,time,random)
 const r=JSON.parse(sql.exec('SELECT state FROM battles WHERE code=?',out.code).toArray()[0].state)
 const me=r.players.find(p=>p.uid===uid)
 return {...out,...receipt(r,me)}
}
