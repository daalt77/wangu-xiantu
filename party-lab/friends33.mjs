// Shares the official arena's SQLite transaction, never player save records.
export function friendTables(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS friends33(uid TEXT PRIMARY KEY,tag TEXT UNIQUE,profile TEXT,seen INTEGER,login INTEGER)')
 sql.exec("CREATE TABLE IF NOT EXISTS links33(src TEXT,dst TEXT,state TEXT,trust INTEGER DEFAULT 0,invite TEXT,expires INTEGER DEFAULT 0,PRIMARY KEY(src,dst))")
 sql.exec('CREATE INDEX IF NOT EXISTS inbox33 ON links33(dst,state)')
 sql.exec('CREATE TABLE IF NOT EXISTS history33(src TEXT,dst TEXT,room TEXT,PRIMARY KEY(src,dst,room))')
}
export function friends33(sql,u,q,now,random){
 const run=(s,...v)=>sql.exec(s,...v).toArray(),one=(s,...v)=>run(s,...v)[0]
 const get=id=>one('SELECT * FROM friends33 WHERE uid=?',id)
 const link=(a,b)=>one('SELECT * FROM links33 WHERE src=? AND dst=?',a,b)
 const set=(a,b,state)=>run('INSERT OR REPLACE INTO links33(src,dst,state) VALUES(?,?,?)',a,b,state)
 const active=id=>one('SELECT code FROM active WHERE uid=?',id)?.code
 function single(id){
  const r=one('SELECT state FROM battles JOIN active USING(code) WHERE uid=?',id)
  return r&&JSON.parse(r.state).players.length===1?active(id):null
 }
 const p=q.profile
 if(!p||typeof p.name!=='string'||!p.name||p.name.length>32||![p.rank,p.power,p.map].every(Number.isSafeInteger)||p.rank<0||p.rank>10||p.map<0||p.map>111||p.power<0)return {error:'profile'}
 const self=get(u),tag=self?.tag||random().slice(0,16)
 const profile=JSON.stringify({name:p.name,rank:p.rank,power:p.power,map:p.map})
 run('INSERT OR REPLACE INTO friends33 VALUES(?,?,?,?,?)',u,tag,profile,now,!self||now-self.seen>90000||q.login?now:self.login)
 const op=q.op,peer=typeof q.tag==='string'&&one('SELECT * FROM friends33 WHERE tag=?',q.tag),v=peer?.uid
 if(op==='sync'){
  // No one-sided client import can create a friendship or undo deletion.
  for(const h of Array.isArray(q.history)?q.history.slice(0,40):[]){
   if(typeof h?.id!=='string'||!h.id||h.id===u||h.id.length>128||typeof h.key!=='string'||!h.key||h.key.length>128)continue
   run('INSERT OR IGNORE INTO history33 VALUES(?,?,?)',u,h.id,h.key)
   if(!link(u,h.id)&&one('SELECT 1 FROM history33 WHERE src=? AND dst=? AND room=?',h.id,u,h.key)){
    set(u,h.id,'friend');set(h.id,u,'friend')
   }
  }
 }else{
  if(!v||v===u)return {error:'missing'}
  const a=link(u,v),b=link(v,u)
  if(op==='add'&&(!a||a.state==='removed')){
   set(u,v,'sent');set(v,u,'pending')
  }else if(op==='accept'&&a?.state==='pending'&&b?.state==='sent'){
   set(u,v,'friend');set(v,u,'friend')
  }else if(op==='remove'&&a){
   set(u,v,'removed');set(v,u,'removed')
  }else if(a?.state==='friend'&&b?.state==='friend'){
   if(op==='trust'){
    run('UPDATE links33 SET trust=? WHERE src=? AND dst=?',q.allow===true?1:0,u,v)
    if(!q.allow)run('UPDATE links33 SET invite=NULL WHERE src=? AND dst=?',v,u)
   }else if(op==='invite'){
    const code=single(u)
    if(!code)return {error:'solo'}
    if(active(v))return {error:'occupied'}
    if(now-peer.seen>90000&&!b.trust)return {error:'offline'}
    run('UPDATE links33 SET invite=?,expires=? WHERE src=? AND dst=?',code,now+86400000,u,v)
   }else if(op==='decline'||op==='cancel'){
    run('UPDATE links33 SET invite=NULL WHERE src=? AND dst=?',op==='decline'?v:u,op==='decline'?u:v)
   }else return {error:'changed'}
  }else return {error:'changed'}
 }
 if(op==='ping')return {pending:!!one("SELECT 1 FROM links33 WHERE dst=? AND (state='sent' OR (invite IS NOT NULL AND expires>?)) LIMIT 1",u,now)}
 const rows=run("SELECT f.*,l.state,l.trust FROM links33 l JOIN friends33 f ON f.uid=l.dst WHERE l.src=? AND l.state!='removed'",u)
 const valid=(a,id)=>!!(a.invite&&a.expires>now&&single(id)===a.invite)
 const list=rows.map(f=>{
  const x=JSON.parse(f.profile),base={tag:f.tag,state:f.state,name:x.name}
  if(f.state!=='friend')return base
  const b=link(f.uid,u)
  return {...base,...x,online:now-f.seen<=90000,login:f.login,trust:!!f.trust,allowed:!!b.trust,incoming:valid(b,f.uid),sent:valid(link(u,f.uid),u)}
 })
 return {tag,list,solo:!!single(u),active:!!active(u)}
}
export function friendJoin33(sql,uid,tag,now){
 const row=sql.exec("SELECT l.invite FROM links33 l JOIN friends33 f ON f.uid=l.src JOIN active a ON a.uid=l.src AND a.code=l.invite WHERE f.tag=? AND l.dst=? AND l.state='friend' AND l.expires>?",tag,uid,now).toArray()[0]
 if(!row)throw Error('invite')
 return row.invite
}
