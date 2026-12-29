// The two streams are independent. Neither peer can lock the other's save.
// Replay from immutable builds + logical time rather than streaming every hit.
import {trial,css,renderBattle} from './online21.mjs?v=25'
const LEASE=15000, END=480000
const ok=x=>{if(!x)throw Error('戰場版本不符，請確認邀請碼')}
const validZone=x=>Number.isInteger(x)&&x>0&&x<=112
export function invite(id){
 ok(/^[1-9]\d{5}$/.test(id))
 return 'X'+id+'-'+String(Number(id)*37%97).padStart(2,'0')
}
export function decode(code){
 const t=code.trim().toUpperCase(),id=t.slice(1,7)
 ok(invite(id)===t)
 return id
}
export function state(r,at){
 ok(r?.key?.startsWith('F25-')&&r.owner&&Number.isSafeInteger(at))
 const rows=[r.owner,r.guest].map(k=>k&&r.builds?.[k]?JSON.parse(r.builds[k]):null)
 for(const x of rows)if(x)ok(x.field===r.key&&validZone(x.zone)&&x.build)
 const [a,b]=rows
 if(!a||!b)return {rows}
 ok(Number.isSafeInteger(r.joined))
 const initial={turn:1,zone:Math.min(a.zone,b.zone),at:r.joined,ms:0}
 const records=[initial,...rows.map(x=>x.mark).filter(Boolean)]
 for(const x of records)ok(Number.isSafeInteger(x.turn)&&x.turn>0&&validZone(x.zone)&&Number.isSafeInteger(x.at)&&Number.isSafeInteger(x.ms)&&x.ms>=0&&x.ms<=END)
 const turn=Math.max(...records.map(x=>x.turn))
 const current=records.filter(x=>x.turn===turn)
 const zone=current[0].zone
 ok(current.every(x=>x.zone===zone))
 // Take the furthest clock, never the sum. A gap beyond the lease is idle.
 const ms=Math.min(END,Math.max(...current.map(x=>x.ms+Math.max(0,Math.min(LEASE,at-x.at)))))
 return {rows,turn,zone,at,ms,id:r.key+'/'+turn}
}
export function frame(s){
 const [a,b]=s.rows
 const run=trial({at:0,build:a.build,zone:s.zone},{at:0,build:b.build})
 return ms=>run(2000+ms)
}
export function checkpoint(s,v,result,next=false){
 ok(s.turn&&(!next||result))
 return {turn:s.turn+(next?1:0),zone:next&&v.cleared?Math.min(112,s.zone+1):s.zone,
  ms:next?0:s.ms,at:s.at,hp:v.hp,pass:v.pass,wave:v.wave,done:!!result&&!next}
}
export function connect(api){
 const {R,rt,uid,allowed,load,remember,show,dialog,portrait}=api
 let linked=false,offset=0,room=null,off=[],error='',busy=false,writing=false,last=0,gen=0
 let run,match='',prev=-1,frameNow,box,tag=''
 const path=(id,k='')=>R.ref(rt,'rooms/'+id+k)
 const now=()=>Math.round(Date.now()+offset)
 const note=e=>{error=String(e?.code||e?.message||'連線失敗').slice(0,55)}
 function stop(){
  gen++;for(const fn of off)fn()
  off=[];linked=false;room=null;match='';last=0;frameNow=null;tag=''
 }
 function watch(){
  stop()
  const link=load()
  if(!link||!/^\d{6}$/.test(link.id))return
  const g=gen
  const listen=(ref,fn)=>off.push(R.onValue(ref,s=>{
   if(g!==gen)return
   try{fn(s.val())}catch(e){note(e)}
  },e=>{if(g===gen){note(e);linked=false}}))
  listen(R.ref(rt,'.info/serverTimeOffset'),n=>offset=n||0)
  listen(R.ref(rt,'.info/connected'),v=>linked=v===true)
  listen(path(link.id),r=>{
   ok(r?.key===link.key&&[r.owner,r.guest].includes(uid))
   room=r
   if(r.closed&&allowed()){stop();remember(null);error='本場已結束，個人掛機持續中。'}
  })
 }
 function row(key){
  const {zone,build}=api.snapshot()
  ok(build&&validZone(zone))
  return JSON.stringify({field:key,zone,build})
 }
 async function enter(code){
  const joining=code!==undefined,id=joining?decode(code):String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000)
  const ref=path(id)
  if(joining){
   try{await R.update(ref,{guest:uid,joined:R.serverTimestamp()})}
   catch(e){if(!/permission.denied/i.test(e.code))throw e}
  }else{
   const r=api.seed()
   r.builds={[uid]:row(r.key)}
   await R.set(ref,r)
  }
  const r=(await R.get(ref)).val()
  ok(allowed()&&!r?.closed&&r?.key?.startsWith('F25-')&&(joining?r.guest:r.owner)===uid)
  if(!r.builds?.[uid]){
   const value=row(r.key)
   await R.runTransaction(path(id,'/builds/'+uid),old=>old||value,{applyLocally:false})
  }
  ok(allowed())
  remember({id,key:r.key});watch()
 }
 async function commit(s,out,next){
  if(writing||!linked||!allowed()||!room||room.closed)return
  const id=load().id,own=s.rows[room.owner===uid?0:1],g=gen
  const mark=checkpoint(s,out.v,out.result,next)
  writing=true;last=now()
  try{
   await R.runTransaction(path(id,'/builds/'+uid),raw=>{
    if(g!==gen||!allowed()||!raw)return
    const old=JSON.parse(raw)
    if(old.field!==own.field||old.mark?.turn>s.turn||old.mark?.turn===s.turn&&old.mark.ms>mark.ms&&!next)return
    return JSON.stringify({...old,mark})
   },{applyLocally:false})
   if(g===gen)error=''
  }catch(e){if(g===gen)note(e)}
  finally{writing=false}
 }
 function sync(){
  frameNow=null
  if(room?.closed&&allowed()){stop();remember(null);error="本場已結束"}
  if(!room||room.closed||!allowed()||!linked)return
  const s=state(room,now())
  if(!s.id)return
  if(match!==s.id||s.ms<prev){match=s.id;run=frame(s)}
  prev=s.ms
  const out=run(s.ms)
  frameNow={s,out}
  const mine=s.rows[room.owner===uid?0:1].mark
  if((!out.result&&s.at-last>=8000)||(out.result&&(!mine?.done||mine.turn!==s.turn)&&s.at-last>=1800))void commit(s,out,false)
 }
 function act(fn){
  if(busy)return
  busy=true;error=''
  Promise.resolve().then(fn).catch(note).finally(()=>{busy=false;tag='';paint()})
 }
 function paint(){
  if(!box?.isConnected||!dialog.open)return
  const link=load(),f=frameNow
  const [heading,arena,msg,actions]=['.title25','.arena','.notify21','.actions25'].map(k=>box.querySelector(k))
  heading.textContent=link?'邀請碼 '+invite(link.id):'個人掛機中'
  msg.textContent=busy?'處理中…':error||(!allowed()?'請確認登入與個人存檔':!link?'建立戰場或貼上好友的邀請碼':!linked||!room?'連線核對中，個人掛機持續中':!f?'等候道友加入，個人掛機持續中':f.out.result||'共戰中 ・ '+Math.floor(f.s.ms/1000)+' 秒')
  if(f&&link&&room){
   const {s,out}=f
   if(arena.dataset.frame!==s.id+out.proof){
   arena.dataset.frame=s.id+out.proof
   renderBattle(arena,portrait,{host:uid===room.owner},s.id,out.v,out.result)
   arena.lastChild.textContent='第 '+s.zone+' 領地 ・ 已破 '+out.v.pass+'/5 ・ 第 '+s.turn+' 場'
   }
  }else{arena.replaceChildren();delete arena.dataset.match;delete arena.dataset.frame}
  const signature=[link?.id,busy,f?.s.id,f?.out.result,linked,!!room,!!error,allowed()].join('|')
  if(tag===signature)return
  tag=signature;actions.replaceChildren()
  function button(name,fn,primary=false){
   const el=document.createElement('button')
   el.type='button';el.textContent=name;el.disabled=busy
   if(primary)el.className='primary'
   el.onclick=()=>act(fn);actions.append(el)
  }
  if(!link){
   if(!allowed())return
   button('建立雲端戰場',()=>enter(),true)
   const input=document.createElement('input')
   input.placeholder=invite('123456');input.maxLength=16;input.style.cssText='width:95%;padding:9px;font-size:16px'
   actions.append(input)
   button('加入雲端戰場',()=>enter(input.value))
   return
  }
  if(f?.out.result)button(f.out.v.cleared&&f.s.zone<112?'前往下一領地':'再戰一次',()=>{
   if(frameNow?.s.id===f.s.id)return commit(frameNow.s,frameNow.out,true)
  },true)
  button('複製邀請碼',async()=>{try{await navigator.clipboard.writeText(invite(link.id));error='已複製'}catch{prompt('邀請碼',invite(link.id))}})
  button('重新連線',watch)
  button('退出並結束本場',async()=>{
   if(!confirm('結束雙方共用戰場？個人掛機和存檔會保留。'))return
   if(!allowed())throw Error('請先恢復個人連線')
   const close=linked&&room?.key===link.key
   stop();remember(null)
   if(close)R.set(path(link.id,'/closed'),true).catch(()=>{error='已退出，雲端結束未確認'})
   else error='已退出，未連線至對方'
  })
 }
 function tick(){
  if(document.hidden)return
  try{sync();paint()}catch(e){note(e);frameNow=null;try{paint()}catch{}}
 }
 function open(){
  show('<div id="trial21"></div>')
  box=dialog.querySelector('#trial21')
  box.innerHTML='<style>'+css+'</style><h2>雲端共用戰場</h2><div class="title25"></div><div class="arena"></div><div class="notify21" role="status"></div><div class="actions25"></div><small>以入場配裝挑戰較低領地。個人冒險照常發獎，共戰測試不另發獎。關閉視窗後仍可返回。</small>'
  tag='';tick()
 }
 watch()
 setInterval(tick,500)
 document.addEventListener('visibilitychange',tick)
 return {open,get busy(){return busy}}
}
