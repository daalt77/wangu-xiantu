import {css} from './online21.mjs?v=25'
import {arts} from './hero.mjs?pets=1'
const layout=`
#live25.play26{display:flex;flex-direction:column;gap:4px;min-height:0;background-size:cover!important;background-position:center!important}
#live25.play26 h2{display:none}
#live25.play26 .notify21{font-size:13px;margin:0;background:#101925dd;border-radius:7px;padding:3px}
#live25.play26 section{display:flex;gap:5px}
#live25.play26 section button{margin:0;font-size:14px;min-width:0}
#live25.play26 .screen{display:flex;flex:1;flex-direction:column;gap:4px;min-height:445px}
#live25 .foes26{flex:1;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);gap:3px;position:relative;min-height:166px}
#live25 .enemy26,#live25 .banner26{background:#101622dc;border:1px solid #b99250;border-radius:10px;padding:4px 2px;font:700 14px/1.4 serif;color:#ffe7af;display:grid;align-content:center;z-index:1}
#live25 .enemy26{font-size:clamp(11px,3.5vw,16px)}
#live25 .boss26{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
#live25 .hero21{margin:0;grid-template-columns:repeat(2,minmax(0,1fr))}
#live25 .hero21 article{position:relative;overflow:hidden;padding:2px;box-sizing:border-box;width:100%;min-width:0}
#live25 .hero21 .paintingB{margin-top:clamp(50px,14vw,86px)!important;height:clamp(80px,17dvh,170px)!important}
#live25 .hero21 small{font-size:11px;color:#ffedc9}
#live25 progress{height:9px}
#live25 progress::-webkit-progress-value{transition:width .48s ease-out;background:#d14532}
#live25 progress.mp26::-webkit-progress-value{background:#369ade}
#live25 .pet26{position:absolute;top:0;width:48%;background:#121727dd;border:1px solid #ae8949;border-radius:6px;font-size:10px;z-index:2}
#live25 .pet26 img{display:block;width:100%;aspect-ratio:714/456;object-fit:cover}
#live25 .bank26{font:12px system-ui;background:#0f141fcc;border-radius:6px;padding:4px}
`
function draw26(root,arena,v,api){
 const key=[v.code,v.wave,v.party.length,v.zone].join('/')
 const fresh=arena.dataset.match!==key
 const title=v.fight.name+' ・ '+(v.cleared?'小關全破':v.fight.slot===6?'討伐領地王':v.fight.slot?'第 '+v.fight.slot+' 關':'巡邏')+'　已破 '+v.pass+'/5'
 const order=[...v.party].sort((a,b)=>Number(b.self)-Number(a.self))
 if(fresh){
  root.classList.add('play26')
  root.style.backgroundImage='linear-gradient(#09102155,#080d1980),url("./領地場景/'+v.fight.name+'.webp")'
  arena.dataset.match=key
  arena.innerHTML='<div class="banner26"></div><div class="foes26"></div><div class="hero21"></div><div class="bank26"></div>'
  const field=arena.children[1]
  for(const [i,e] of v.fight.enemies.entries()){
   const n=document.createElement('div')
   n.className='enemy26';n.dataset.cell=e.cell
   n.style.gridArea=(1+Math.floor(e.cell/3))+' / '+(1+e.cell%3)
   n.innerHTML='<span></span><progress></progress><small></small>'
   n.firstChild.textContent=e.title
   if(!i&&v.fight.slot){
    const img=document.createElement('img');img.className='boss26'
    img.src=v.fight.slot===6?'./領地王立繪/'+e.title+'.webp':'./關卡王立繪/'+String(v.zone).padStart(3,'0')+'-0'+v.fight.slot+'-'+e.title+'.webp'
    img.onerror=()=>img.remove();field.append(img)
    n.style.gridArea=v.fight.slot===6?'1 / 1 / 2 / 2':'1 / 1 / 2 / 3';n.style.alignSelf='start'
   }
   field.append(n)
  }
  for(const p of order){
   const card=document.createElement('article')
   card.innerHTML=api.portrait(p.identity)+'<strong></strong><small></small><progress></progress><small></small><progress class="mp26"></progress><small class="xp32"></small>'
   card.querySelector('strong').textContent=p.identity.name
   for(const u of p.pets||[]){
    const pet=document.createElement('div');pet.className='pet26';pet.style[u.slot?'right':'left']='1px'
    const img=document.createElement('img');img.src=api.petSrc(u.id,u.stage29||0);img.alt=u.name;pet.append(img,document.createElement('progress'));card.append(pet)
   }
   arena.children[2].append(card)
  }
  if(order.length===1)arena.children[2].insertAdjacentHTML('beforeend','<article style="display:grid;place-content:center;color:#f6d99c">＋ 等待同行</article>')
 }
 const serial=arena.serial26??Infinity
 arena.serial26=v.events.at(-1)?.serial??0
 const events=v.events.filter(e=>e.serial>serial&&e.wave===v.wave).slice(-20)
 const now=performance.now(),gap=Math.min(500,3600/Math.max(1,events.length))
 const cells=new Map([...arena.querySelectorAll('[data-cell]')].map(n=>[+n.dataset.cell,n]))
 const boss=arena.querySelector('.boss26'),chief=v.fight.enemies[0]?.cell
 const dest=cell=>cell===chief&&boss||cells.get(cell)
 events.forEach((e,i)=>{
  for(const hit of e.hits||[]){
   const n=cells.get(hit.cell)
   if(n&&hit.damage)n.hold28=Math.max(n.hold28||0,now+i*gap+1550)
  }
 })
 const rage=v.fight.boss?.lord&&v.battleMs>=180000?20*(1+Math.floor((v.battleMs-180000)/10000)):0
 arena.firstChild.dataset.raging=String(!!rage)
 arena.firstChild.textContent=title+(rage?' ・ 狂暴 +'+rage+'%':'')
 for(const e of v.fight.enemies){
  const n=cells.get(e.cell)
  clearTimeout(n.hide28)
  const remaining=(n.hold28||0)-now
  n.style.visibility=e.hp||remaining>0?'visible':'hidden'
  if(!e.hp&&remaining>0)n.hide28=setTimeout(()=>n.style.visibility='hidden',remaining)
  n.querySelector('progress').value=e.hp/e.max;n.lastChild.textContent=api.points10(e.hp)+' / '+api.points10(e.max)
 }
 order.forEach((p,i)=>{
  const n=arena.children[2].children[i],bars=n.querySelectorAll(':scope > progress'),labels=n.querySelectorAll(':scope > small')
  labels[0].textContent='練皮 健體 鍛骨 練神 金丹 元嬰 大成 洞虛 合道 渡劫 至尊'.split(' ')[p.rank]+'境 ・ 氣血 '+api.points10(p.hp)+'/'+api.points10(p.maxHP)
  if(Number.isSafeInteger(p.xp32)&&api.xpLine32){
   labels[0].textContent='氣血 '+api.points10(p.hp)+'/'+api.points10(p.maxHP)
   labels[2].textContent=api.xpLine32(p.xp32,p.rank)
  }else labels[2].textContent=Number.isSafeInteger(p.earned32)?'本次同行經驗 +'+p.earned32:'經驗同步中'
  labels[1].textContent='靈力 '+p.mp+'/'+p.maxMP+' ・ 蓄力 '+p.swings
  bars[0].value=p.hp/p.maxHP;bars[1].value=p.mp/p.maxMP
  n.querySelectorAll('.pet26 progress').forEach((bar,j)=>bar.value=p.pets[j].hp/p.pets[j].max)
 })
 events.forEach((e,i)=>setTimeout(()=>{
  if(!arena.isConnected||arena.dataset.match!==key||document.hidden||!arena.offsetWidth)return
  const p=v.party[e.actor],card=arena.children[2].children[order.indexOf(p)]
  const name=e.name||arts.get(e.id)?.name
  if(p&&card&&e.pet!=null&&name&&name!=='普攻')api.petLabel29?.(card.querySelectorAll('.pet26')[e.slot],name,p.pets[e.slot]?.stage29)
  if(p&&card&&name&&e.id&&e.pet==null&&!e.hits?.some(h=>h.damage))api.cast?.(card,name)
  const hits=(e.hits||[]).filter(h=>h.damage&&dest(h.cell))
  const targets=[...new Set(hits.map(h=>dest(h.cell)))]
  const view={...e}
  for(const hit of hits){
   if(e.dot)api.fx(null,dest(hit.cell),null,view,hit.damage)
   else if(p&&card){
    const src=e.pet!=null?card.querySelectorAll('.pet26')[e.slot]||card:card
    api.fx(src,dest(hit.cell),p,view,hit.damage,name,targets,hit.spirit31)
   }
  }
  for(const hit of e.incoming||[]){
   const victim=arena.children[2].children[order.indexOf(v.party[hit.i??e.victim])]
   const source=e.enemy===v.fight.enemies[0].cell&&arena.querySelector('.boss26')||arena.querySelector('[data-cell="'+e.enemy+'"]')
   if(victim)api.fx(source,(hit.slot>=0&&victim.querySelectorAll('.pet26')[hit.slot])||victim,null,e,hit.damage)
  }
 },i*gap))
}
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
 if(!api.signature){root.textContent="請重新整理至 v2.0.26，您的隊伍會保留。";return ()=>{}}
 let busy=false,timer,room,stopped=false,queued=false,pending=null,lastBuild=null
 root.innerHTML='<style>'+css.replaceAll('#trial21','#live25')+layout+'</style><h2>雲端戰場</h2><div class="notify21" role="status"></div><div class="screen"></div><section></section>'
 const note=root.querySelector('.notify21'),arena=root.querySelector('.screen'),actions=root.querySelector('section')
 function button(label,fn){
  const b=document.createElement('button');b.textContent=label;b.onclick=fn;actions.append(b)
 }
 function lobby(){
  delete actions.dataset.controls;delete arena.dataset.match;actions.replaceChildren();arena.replaceChildren()
  note.textContent='建房即可獨自掛機，好友可稍後加入。換裝於同步後下一場生效，取代原冒險，收益存入角色。'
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
  note.textContent+=' ・ 已同步 '+new Date().toLocaleTimeString('zh-TW',{hour12:false})
  draw26(root,arena,v,api)
  arena.lastChild.textContent=api.progress()+' ｜ 本人同行經驗 '+v.xp+' ・ 靈石 '+v.stones+' ・ 掉落 '+v.drops
  const controls=[v.code,v.party.length,v.push,v.cleared,v.zone,v.pass].join('/')
  if(actions.childElementCount&&actions.dataset.controls===controls)return
  actions.dataset.controls=controls
  actions.replaceChildren()
  if(v.party.length===1)button('複製邀請碼',async()=>{
   try{await navigator.clipboard.writeText('W-'+v.code);note.textContent='已複製邀請碼'}catch{prompt('邀請碼','W-'+v.code)}
  })
  if(!v.push&&(!v.cleared||v.zone<112))button(v.cleared?'前往下一領地':v.pass===5?'挑戰領地王':'繼續推圖',()=>send(v.cleared?'next':'push'))
  if(api.report)button('報告',api.report)
  button('退隊並結算',()=>{if(confirm('雙方將結束同行，離線好友下次登入時結算。'))send('leave')})
 }
 function retry(ms=5000){clearTimeout(timer);if(!document.hidden&&!stopped)timer=setTimeout(()=>send(room?'sync':'open'),ms)}
 async function send(action,invite){
  if(stopped)return
  if(busy){
   if(action==='leave'||(['next','push'].includes(action)&&pending?.action!=='leave')){
    pending={action,zone:room?.zone,pass:room?.pass}
    note.textContent='同步完成後執行…'
   }
   return
  }
  busy=true;clearTimeout(timer)
  const start=['create','join'].includes(action)
  try{
   if(start){note.textContent='正在儲存角色…';await prepare()}
   const a=load()
   if(!a)return lobby()
   const token=await credentials()
   if(stopped||load()?.session!==a.session)return
   const body={action,session:a.session,code:invite||room?.code,seq:start?1:(room?.seq||0)+1,zone:room?.zone,wave:room?.wave,pass:room?.pass}
   let signature
   if(start||action==='sync'){
    signature=api.signature()
    if(start)body.calculated=project()
    else if(signature!==lastBuild){
     body.calculated=await api.refresh()
     body.refresh=true
    }
   }
   const res=await fetch(url+'/adventure',{method:'POST',redirect:'error',signal:AbortSignal.timeout(14000),credentials:'omit',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)})
   const v=await res.json()
   if(stopped||load()?.session!==a.session)return
   if(v.error==='reopen'){room=null;actions.replaceChildren();delete actions.dataset.controls;note.textContent='正在重新取得戰場…';retry(350);return}
   if(!res.ok||v.error)throw Error(v.error)
   if(v.empty&&!v.closed){
    note.textContent='尚未入隊，請取消後再建立或加入。'
    delete actions.dataset.controls;actions.replaceChildren();button('取消入隊',()=>send('cancel'));return
   }
   if(body.calculated)lastBuild=signature
   await apply(v,delta)
   if(stopped)return
   if(v.closed){stop();api.back();return}
   paint(v);retry(action==='open'?300:5000)
  }catch(e){
   if(stopped)return
   room=null;delete actions.dataset.controls
   note.textContent=({invite:'邀請碼無效、過期或隊伍已滿。',changed:'角色版次變動，請重新確認。',auth:'請重新登入 Google。',save:'儲存暫停，請重新登入核對。'})[e.message]||'連線暫停，尚未確認的收益保留在戰場。'
   actions.replaceChildren()
   button('重新連線',()=>send('open'))
   if(load()&&start)button('取消入隊',()=>send('cancel'))
   if(!load())button('返回個人冒險',api.back)
   if(!start&&load()&&action!=='cancel'&&e.message!=='save')retry(10000)
  }finally{busy=false
   if(pending&&room&&!stopped){
    const job=pending;pending=null
    if(job.action==='leave'||(room.zone===job.zone&&room.pass===job.pass&&!room.push))return send(job.action)
   }
   if(queued&&!stopped){queued=false;retry(50)}}
 }
 function visible(){clearTimeout(timer);if(!load())return;if(!document.hidden){if(busy)queued=true;else send('open')}else if(room)send('pause')}
 function stop(){stopped=true;clearTimeout(timer);document.removeEventListener('visibilitychange',visible)}
 document.addEventListener('visibilitychange',visible)
 if(load()){note.textContent='正在同步戰場…';send('open')}else lobby()
 return stop
}
