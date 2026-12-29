import {character} from './character.mjs'
import { DurableObject } from 'cloudflare:workers'
import { step, view } from './room.mjs'

// No public ingress. Only a trusted service binding may provide a verified uid.
// The caller must also enforce one active room per character and validate invitations.
export default {
  async fetch(request,env) {
    if(request.method!=='POST'||!env.TEST_USERS) return new Response(null,{status:403})
    const {room,uid,command}=await request.json()
    if(!env.TEST_USERS.split(',').includes(uid)||typeof room!=='string'||!/^[0-9]{6}$/.test(room))
      return new Response(null,{status:403})
    let build=true
    if(env.CHARACTERS&&['create','join'].includes(command?.action)){
      try{build=character(uid,await env.CHARACTERS.getCharacter(uid))}
      catch{return new Response(null,{status:503})}
    }
    const key=(env.CHARACTERS?'records5-':'party5-')+room
    return Response.json(await env.PARTIES.getByName(key).run(uid,command,build),{
      headers:{'Cache-Control':'no-store'}
    })
  }
}

export class Party extends DurableObject {
  run(uid,command,build=true) {
    const sql=this.ctx.storage.sql
    sql.exec('CREATE TABLE IF NOT EXISTS room (id INTEGER PRIMARY KEY, state TEXT NOT NULL)')
    const row=sql.exec('SELECT state FROM room WHERE id=1').toArray()[0]
    const before=row && JSON.parse(row.state)
    if(command.action==='read') return view(before,uid)
    // No await between read and atomic single-row update.
    const after=step(before,uid,command,Math.max(Date.now(),before?.at||0),build)
    if(after!==before) sql.exec('INSERT INTO room VALUES (1,?) ON CONFLICT(id) DO UPDATE SET state=excluded.state',JSON.stringify(after))
    return view(after,uid)
  }
}
