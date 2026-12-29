import {step,view} from './room.mjs'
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
 return {build,zone:Math.max(1,route.findIndex(row=>row[0]===a.zone)+1)}
}
export function tables(sql){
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
 if(action==='create'){
   next.created=now
   next.zone=kit.zone
   next=step(next,uid,{action:'push',seq:2,zone:next.zone,wave:next.wave},now)
 }
 if(action==='join'&&kit.zone<next.zone){
   // Begin a fresh shared wave in the lower territory. Preserve individual earnings.
   next.zone=kit.zone;next.cleared=false;next.pass=0;next.push=false
   next=step(next,next.players[0].uid,{action:'push',zone:next.zone,wave:next.wave,seq:next.players[0].lastSeq+1},now)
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
