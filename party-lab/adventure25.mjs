import {css,renderBattle} from './online21.mjs?v=25'
export function delta(a,v){
 if(!a?.session||v.session!==a.session)throw Error('session')
 const diff=(x,y=0)=>{
  if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||x<y||y<0)throw Error('receipt')
  return x-y
 }
 const items=[]
 for(const key of new Set([...Object.keys(a.loot||{}),...Object.keys(v.loot||{})])){
  const [zone,type]=key.split('-').map(Number)
  if(!(zone>=1&&zone<=112&&[0,1,2].includes(type)))throw Error('loot')
  const n=diff(v.loot[key],a.loot?.[key])
  if(n)items.push({zone,type,n})
 }
 if(items.reduce((s,x)=>s+x.n,0)!==diff(v.drops,a.drops))throw Error('count')
 return {xp:diff(v.xp,a.xp),stones:diff(v.stones,a.stones),items}
}
export function connect(api){
 const {root,portrait,url,load,credentials,project,apply,prepare}=api
 let busy=false,timer,room,stopped=false,queued=false
 root.innerHTML='<style>'+css.replaceAll('#trial21','#live25')+'</style><h2>雲端同行</h2><div class="notify21" role="status"></div><div class="screen"></div><section></section>'
 const note=root.querySelector('.notify21'),arena=root.querySelector('.screen'),actions=root.querySelector('section')
 function button(label,fn){
  const b=document.createElement('button');b.textContent=label;b.onclick=fn;actions.append(b)
 }
 function lobby(){
  actions.replaceChildren();arena.replaceChildren()
  note.textContent='建房即可獨自掛機，好友可稍後加入。入場時鎖定配置，取代原冒險，收益存入角色。'
  button('建立雲端隊伍',()=>send('create'))
  const input=document.createElement('input')
  input.placeholder='貼上好友的 W- 邀請碼'
  input.style.cssText='width:100%;box-sizing:border-box;padding:12px;background:#111824;color:white;font-size:16px'
  actions.append(input)
  button('加入隊伍',()=>{
   const code=input.value.trim().toLowerCase().replace(/^w-/,'')
   if(!/^[a-f0-9]{24}$/.test(code)){note.textContent='邀請碼不完整';return}
   send('join',code)
  })
  button('返回個人冒險',api.back)
 }
 function paint(v){
  room=v
  note.textContent=v.party.length===1?'獨自掛機中 ・ 等待好友加入':v.party.some(p=>!p.self&&!p.online)?'好友離線 ・ 仍在同行':'雙方在線'
  renderBattle(arena,portrait,{host:v.leader},v.code+'-'+v.wave+'-'+v.party.length,v,v.cleared?'領地王已破':v.fight.slot?'':'掛機中')
  arena.lastChild.textContent='本隊累計　經驗 '+v.xp+' ・ 靈石 '+v.stones+' ・ 掉落 '+v.drops
  actions.replaceChildren()
  if(v.party.length===1)button('複製邀請碼',async()=>{
   try{await navigator.clipboard.writeText('W-'+v.code);note.textContent='已複製邀請碼'}catch{prompt('邀請碼','W-'+v.code)}
  })
  if(v.leader&&!v.push&&(!v.cleared||v.zone<112))button(v.cleared?'前往下一領地':v.pass===5?'挑戰領地王':'繼續推圖',()=>send(v.cleared?'next':'push'))
  button('退隊並結算',()=>{if(confirm('雙方將結束同行，離線好友下次登入時結算。'))send('leave')})
 }
 function retry(ms=5000){clearTimeout(timer);if(!document.hidden&&!stopped)timer=setTimeout(()=>send(room?'sync':'open'),ms)}
 async function send(action,invite){
  if(stopped||busy)return
  busy=true;clearTimeout(timer)
  const start=['create','join'].includes(action)
  try{
   if(start){note.textContent='正在儲存角色…';await prepare()}
   const a=load()
   if(!a)return lobby()
   const token=await credentials()
   if(stopped||load()?.session!==a.session)return
   const body={action,session:a.session,code:invite||room?.code,seq:start?1:(room?.seq||0)+1,zone:room?.zone,wave:room?.wave}
   if(start)body.calculated=project()
   const res=await fetch(url+'/adventure',{method:'POST',redirect:'error',signal:AbortSignal.timeout(14000),credentials:'omit',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)})
   const v=await res.json()
   if(stopped||load()?.session!==a.session)return
   if(v.error==='reopen'){room=null;retry(350);return}
   if(!res.ok||v.error)throw Error(v.error)
   if(v.empty&&!v.closed){
    note.textContent='尚未入隊，請取消後再建立或加入。'
    actions.replaceChildren();button('取消入隊',()=>send('cancel'));return
   }
   await apply(v,delta)
   if(v.closed){stop();api.back();return}
   paint(v);retry(action==='open'?50:5000)
  }catch(e){
   room=null
   note.textContent=({invite:'邀請碼無效、過期或隊伍已滿。',changed:'角色版次變動，請重新確認。',auth:'請重新登入 Google。',save:'儲存暫停，請重新登入核對。'})[e.message]||'連線暫停，尚未確認的收益保留在戰場。'
   actions.replaceChildren()
   button('重新連線',()=>send('open'))
   if(load()&&start)button('取消入隊',()=>send('cancel'))
   if(!load())button('返回個人冒險',api.back)
   if(!start&&load()&&action!=='cancel'&&e.message!=='save')retry(10000)
  }finally{busy=false;if(queued&&!stopped){queued=false;retry(50)}}
 }
 function visible(){clearTimeout(timer);if(!load())return;if(!document.hidden){if(busy)queued=true;else send('open')}else if(room)send('pause')}
 function stop(){stopped=true;clearTimeout(timer);document.removeEventListener('visibilitychange',visible)}
 document.addEventListener('visibilitychange',visible)
 if(load()){note.textContent='正在同步戰場…';send('open')}else lobby()
 return stop
}
