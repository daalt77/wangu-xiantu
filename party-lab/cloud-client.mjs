import {css,renderBattle} from './online21.mjs?v=25'
let stop
export function open({url,show,dialog,portrait,credentials,project}){
 stop?.()
 show('<div id="trial21"></div>')
 const root=dialog.querySelector('#trial21')
 root.innerHTML='<style>'+css+'</style><h2>雲端試戰</h2><small>使用入場時的角色配置。試戰收益獨立計算，不更動正式進度。</small><div id="arena23"></div><div class="notify21" role="status"></div><div id="buttons23"></div>'
 const arena=root.querySelector('#arena23'),actions=root.querySelector('#buttons23'),note=root.querySelector('.notify21')
 let room,timer,active=true,busy=false,key='',controller
 const alive=()=>active&&root.isConnected&&dialog.open
 const button=(title,fn)=>{const b=document.createElement('button');b.textContent=title;b.onclick=fn;actions.append(b)}
 function display(v){
  room=v.empty?null:v
  note.textContent=v.empty?'建房後可複製邀請碼，好友不必先退隊。':v.closed?'已結束試戰。':v.party.length===1?'單人戰鬥中，等待好友加入':v.party.find(p=>!p.self)?.online?'雙方在線':'好友離線，角色仍在參戰'
  if(room)renderBattle(arena,portrait,{host:v.leader},v.code+'-'+v.wave+'-'+v.party.length,v,v.cleared?'領地王已破':v.fight.slot?'':'掛機中')
  else arena.replaceChildren()
  const signature=[v.code,v.closed,v.leader,v.push,v.pass,v.cleared,v.party?.length,v.wave&&v.zone].join(':')
  if(key===signature)return
  key=signature;actions.replaceChildren()
  if(!room||v.closed){
   button('建立試戰房間',()=>send('create'))
   const input=document.createElement('input');input.placeholder='貼上好友邀請碼';input.maxLength=32;input.style.cssText='width:100%;box-sizing:border-box;padding:10px;color:#ffdf96;background:#101925;border:1px solid #ac874a'
   actions.append(input)
   button('加入試戰',()=>{
    const code=input.value.trim().toLowerCase().replace(/^w-/,'')
    if(!/^[a-f0-9]{24}$/.test(code)){note.textContent='請貼上完整試戰邀請碼';return}
    send('join',code)
   })
  }else{
   if(v.party.length===1)button('複製邀請碼',async()=>{
    try{await navigator.clipboard.writeText('W-'+v.code);note.textContent='已複製，請傳給好友'}catch{prompt('試戰邀請碼','W-'+v.code)}
   })
   if(v.leader&&!v.push&&(!v.cleared||v.zone<112))button(v.cleared?'前往下一領地':v.pass===5?'挑戰領地王':'繼續推圖',()=>send(room.cleared?'next':'push'))
   button('結束雙方試戰',()=>{if(confirm('清除本次試戰紀錄？正式隊伍與背包不受影響。'))send('leave')})
  }
 }
 async function send(action,invite){
  if(!alive()||busy)return
  busy=true;clearTimeout(timer)
  const start=action==='create'||action==='join'
  const body={action,code:invite??room?.code,seq:start?1:(room?.seq||0)+1,zone:room?.zone,wave:room?.wave}
  const errors={changed:'角色版次已更新，請重新核對。',invite:'邀請碼已過期、房間已滿或不存在。',auth:'請重新登入 Google。',invalid:'角色配置或戰場狀態有變，請重新核對。',save:'無法讀取個人雲端存檔。',unavailable:'目前無法讀取戰場或角色。'}
  let timeout
  try{
   const token=await credentials()
   if(!alive())return
   if(start)body.calculated=project()
   controller=new AbortController();timeout=setTimeout(()=>controller.abort(),12000)
   const res=await fetch(url+'/battle',{method:'POST',redirect:'error',signal:controller.signal,credentials:'omit',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)})
   const v=await res.json()
   if(!alive())return
   if(v.error==='reopen'){timer=setTimeout(()=>send('open'),300);return}
   if(!res.ok||v.error)throw Error(v.error)
   display(v)
   if(room&&!room.closed&&!document.hidden)timer=setTimeout(()=>send('sync'),5000)
  }catch(e){
   if(!alive())return
   note.textContent=errors[e.message]||'連線暫停，請重新核對。'
   actions.replaceChildren();key=''
   button('重新核對',()=>send('open'))
  }finally{clearTimeout(timeout);busy=false}
 }
 const visible=()=>{if(!alive())return;clearTimeout(timer);if(!document.hidden)send('open');else if(room&&!room.closed)send('pause')}
 const observer=new MutationObserver(()=>{if(!alive())close()})
 function close(){active=false;clearTimeout(timer);controller?.abort();observer.disconnect();document.removeEventListener('visibilitychange',visible);dialog.removeEventListener('close',close)}
 stop=close;observer.observe(dialog,{childList:true,subtree:true})
 document.addEventListener('visibilitychange',visible);dialog.addEventListener('close',close)
 send('open')
}
