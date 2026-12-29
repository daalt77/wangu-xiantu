import {gateway} from './gateway.mjs'
import { DurableObject } from 'cloudflare:workers'
import { step, view } from './room.mjs'

// No public ingress. Only a trusted service binding may provide a verified uid.
// The caller must also enforce one active room per character and validate invitations.
export default {fetch:gateway}

export class Party extends DurableObject {
  checkpoint(uid){
    const row=this.ctx.storage.sql.exec('SELECT state FROM room WHERE id=1').toArray()[0]
    const r=JSON.parse(row.state)
    if(!r.players.some(p=>p.uid===uid))throw Error('invalid member')
    const players=r.players.map(({uid,xp,stones,drops})=>({uid,xp,stones,drops}))
    return {instance:this.ctx.id.toString(),revision:r.revision,players}
  }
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
