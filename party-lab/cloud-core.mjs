import {step,view,nextWave} from './room.mjs'
import {character} from './character.mjs'
import route from './route.mjs'
const requireOK=(v,msg='invalid')=>{if(!v)throw Error(msg)}
export function buildFromRecord(uid,record,projection){
 const a=JSON.parse(record.state),c=projection
 requireOK(record.schema===248&&a.base248===record.revision&&c?.revision===record.revision,'changed')
 requireOK(c.unlocked?.length<=7&&Object.keys(c.stages||{}).length<=48&&Object.keys(c.mods||{}).length<=40)
 const build=character(uid,{owner:uid,record,calculated:c})
 build.identity.gender188=build.identity.gender
 build.identity.form49=build.physique
 return {build,session:a.adventure25?.session,allowed:!record.roomId&&!a.pendingSettlement?.length&&!a.field25?.id,
  pass:Math.min(5,Math.max(0,Math.floor(a.passes74?.[a.zone]||0))),cleared:!!a.crowns?.includes(a.zone),zone:Math.max(1,route.findIndex(row=>row[0]===a.zone)+1)}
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
 let r=row&&JSON.parse(row.state)
 const now=Math.max(time,r?.at||0)
 if(action==='open')return {...view(r,uid),code:id}
 if(starting){
  requireOK(kit?.build&&seq===1)
  if(action==='join')requireOK(r&&!r.closed&&r.players.length===1&&now-r.created<86400000,'invite')
  else requireOK(!r,'reopen')
 }else{
  requireOK(['sync','leave','push','next','pause'].includes(action))
  const me=r?.players.find(p=>p.uid===uid)
  requireOK(me&&seq===me.lastSeq+1,'reopen')
 }
 const cmd={action,seq,zone:input.zone,wave:input.wave}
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
   next.push=!next.cleared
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
   if(next.closed)sql.exec('INSERT INTO settlements VALUES(?,?,?)',p.uid,p.session,JSON.stringify(receipt(next,p)))
  }
 }
 if(next.closed){
  sql.exec('DELETE FROM active WHERE code=?',id)
  sql.exec('DELETE FROM battles WHERE code=?',id)
 }else{
  if(starting)sql.exec('INSERT INTO active(uid,code) VALUES(?,?)',uid,id)
  sql.exec('INSERT INTO battles VALUES(?,?,?) ON CONFLICT(code) DO UPDATE SET state=excluded.state,updated=excluded.updated',id,JSON.stringify(next),now)
 }
 return {...view(next,uid),code:id}
}

function receipt(r,p){
 return {session:p.session,zone:r.zone,progress:p.progress,loot:p.loot||{},xp:p.xp,stones:p.stones,drops:p.drops,closed:r.closed}
}
// Separate Durable Object from the sandbox. A terminal receipt survives disband
// even when the other member is offline or the response is lost.
export function official(sql,uid,input,kit,time,random){
 const {session,action}=input
 requireOK(typeof session==='string'&&/^[a-f0-9-]{36}$/.test(session))
 const done=sql.exec('SELECT receipt FROM settlements WHERE uid=? AND session=?',uid,session).toArray()[0]
 if(done)return JSON.parse(done.receipt)
 const row=sql.exec('SELECT state FROM battles JOIN active USING(code) WHERE uid=?',uid).toArray()[0]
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
  const me=JSON.parse(row.state).players.find(p=>p.uid===uid)
  requireOK(me?.session===session,'changed')
  if(['create','join','cancel'].includes(action))throw Error('reopen')
 }
 const out=command(sql,uid,input,kit,time,random)
 if(out.closed)return official(sql,uid,{session,action:'open'},null,time,random)
 const r=JSON.parse(sql.exec('SELECT state FROM battles WHERE code=?',out.code).toArray()[0].state)
 return {...out,...receipt(r,r.players.find(p=>p.uid===uid))}
}
