// The adapter supplies authenticated identity and server time. No player save writes.
const DAY = 86400000
const LEASE = 15000
const stages = [14,24,34,44,54,63,73,83,93,103,112]
const valid = condition => { if (!condition) throw new Error('invalid action') }
function member(uid, now) {
  return {uid, until:now+LEASE, swings:0, xp:0, stones:0, drops:0, lastSeq:0, xpDust:0, goldDust:0, lootDust:0}
}
function add(r, xp, stones, drops) {
  for (const p of r.players) {
    p.xp += xp
    p.stones += stones
    p.drops += drops
  }
}
function idle(r, ms) {
  // Unmodified idleRate() expressed as integer fractions. Prototype loot only.
  for(const p of r.players) {
    p.xpDust+=ms*(12+r.zone-1+r.pass)
    p.goldDust+=ms*6*(2+stages.findIndex(x=>r.zone<=x))
    p.lootDust+=ms
    p.xp+=Math.floor(p.xpDust/150000)
    p.stones+=Math.floor(p.goldDust/90000)
    p.drops+=Math.floor(p.lootDust/900000)
    p.xpDust%=150000
    p.goldDust%=90000
    p.lootDust%=900000
  }
}
function nextWave(r) {
  r.hp=(r.pass===5?500:200)+10*r.zone
  r.wave++
}
// Fixture for integration testing only. Replace with the shared combat engine.
function attack(r) {
  for (const p of r.players) {
    p.swings=(p.swings+1)%4
    r.hp-=p.swings===0?45:15
  }
  if (r.hp>0) return
  add(r, 8+r.zone-1+r.pass, 12, r.wave%3===0?1:0)
  if (r.push && r.pass<5) {
    r.pass++
    if(r.pass===5) r.push=false
  } else if (r.push && r.pass===5) {
    r.cleared=true
    r.push=false
  }
  nextWave(r)
}
function advance(r, now) {
  const lastOnline=Math.max(...r.players.map(p=>p.until))
  const active=Math.max(0,Math.min(now,lastOnline)-r.at)
  r.battleMs+=active
  while(r.battleMs>=2000) {
    attack(r)
    r.battleMs-=2000
  }
  const away=Math.max(0,Math.min(now,lastOnline+DAY)-Math.max(lastOnline,r.at))
  if(away) idle(r,away)
  r.at=now
}
// Commands are serialized per room. seq is per member, including retries.
export function step(previous, uid, command, now) {
  valid(typeof uid==='string' && uid.length>0 && Number.isSafeInteger(now) && now>=0)
  const {action,seq}=command
  valid(Number.isSafeInteger(seq) && seq>0)
  let r=structuredClone(previous)
  if(!r) {
    valid(action==='create' && seq===1)
    r={players:[member(uid,now)],zone:1,pass:0,at:now,closed:false,cleared:false,
       push:false,wave:0,battleMs:0,revision:0}
    nextWave(r)
  }
  let me=r.players.find(p=>p.uid===uid)
  if(me && seq<=me.lastSeq) return previous
  valid(seq===(me?.lastSeq??0)+1 && now>=r.at)
  if(!me) valid(!r.closed && action==='join' && r.players.length===1)
  if(r.closed) valid(action==='claim'||action==='leave')
  else {
    advance(r,now)
    if(!me) {
      // Do not let a late joiner inherit fractional rewards earned before joining.
      me=member(uid,now)
      r.players.push(me)
    } else {
      valid(['resume','sync','pause','push','next','leave','claim'].includes(action) ||
            (action==='create' && !previous))
      if(action==='pause') me.until=now
      if(['sync','resume','next','push'].includes(action)) me.until=now+LEASE
      if(action==='push'||action==='next') {
        valid(r.players[0]===me && command.zone===r.zone && command.wave===r.wave)
        if(action==='push') {
          valid(!r.cleared)
          r.push=true
        } else {
          valid(r.cleared && r.zone<112)
          r.zone++; r.pass=0; r.cleared=false; r.push=false
          nextWave(r)
        }
      }
      if(action==='leave') r.closed=true
    }
  }
  me.lastSeq=seq
  r.revision++
  return r
}
// Cumulative totals only. A future persistent save must commit cursor and delta together.
export function view(r,uid) {
  const me=r.players.find(p=>p.uid===uid)
  valid(me)
  const {zone,pass,hp,wave,revision,at,closed,push,cleared}=r
  return {zone,pass,hp,wave,revision,at,closed,push,cleared,
    party:r.players.map(p=>({self:p===me,online:!closed&&p.until>at,swings:p.swings})),
    leader:r.players[0]===me,seq:me.lastSeq,xp:me.xp,stones:me.stones,drops:me.drops}
}

// Model a single atomic save update. The authoritative caller must fetch the
// room itself, verify membership, and derive the immutable room instance ID.
export function settle(save, roomInstance, room, uid) {
  valid(save.uid===uid && /^[a-zA-Z0-9-]{8,80}$/.test(roomInstance))
  const totals=view(room,uid)
  const key='lab-'+roomInstance
  const cursor=save.receipts?.[key]??{revision:0,xp:0,stones:0,drops:0}
  if(totals.revision<=cursor.revision) return save
  const next=structuredClone(save)
  const record={revision:totals.revision}
  for(const field of ['xp','stones','drops']) {
    const delta=totals[field]-cursor[field]
    valid(Number.isSafeInteger(delta)&&delta>=0)
    next[field]+=delta
    valid(Number.isSafeInteger(next[field]))
    record[field]=totals[field]
  }
  next.receipts??={}
  next.receipts[key]=record
  return next
}
