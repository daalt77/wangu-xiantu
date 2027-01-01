import {step,view} from './room.mjs?pets=1'
import {profile,arts} from './hero.mjs?pets=1'
const realms='練皮 健體 鍛骨 練神 金丹 元嬰 大成 洞虛 合道 渡劫 至尊'.split(' ')
const mods=['art79','basic79','opening79','boss79','weak79','bone79','blood79','staffCounter73','petAtk79','petLife79','petHeal79',...'空間 風 雷 金 木 水 火 土'.split(' ').map(e=>'e79'+e),'heal','jadeHeal30','legacyArt30']
const int=(x,lo,hi)=>Number.isFinite(x)?Math.trunc(Math.min(hi,Math.max(lo,x))):lo
const list=(x,n)=>Array.isArray(x)?x.slice(0,n):[]
function unpack(v){
 if(!v||typeof v.name!=='string'||!/^([一-鿿A-Za-z0-9]){1,6}$/.test(v.name)||!(v.hp>0))throw Error('build')
 const identity={name:v.name,race:int(v.race,0,15),gender188:v.gender==='女'?'女':'男',form49:int(v.physique,-1,48)}
 const levels={},books={},unlocked=[],study={}
 for(const row of list(v.skills,7)){
  if(!Array.isArray(row))continue
  const [id,l,g,n,s]=row,a=arts.get(id)
  if(!a||!id)continue
  unlocked.push(id);levels[id]=int(l,1,10)
  if(a.book!=null&&g>=0)books[a.book]={grade:int(g,a.grade,3),level:int(n,1,10),stage:int(s,0,7)}
 }
 for(const row of list(v.pets,2))if(Array.isArray(row)&&Number.isInteger(row[0])&&row[0]>=0&&row[0]<26)study[row[0]]=int(row[1],0,7)
 const stats=Object.fromEntries(['strength','root','agility','magic','mind','wisdom'].map((k,j)=>[k,int(v.stats?.[j],0,100000)]))
 return profile({...stats,evo29:Object.fromEntries(list(v.pets,2).filter(x=>Number.isInteger(x?.[0])).map(x=>[x[0],int(x[2]??0,0,2)])),identity,rank:int(v.rank,0,10),physique:identity.form49,maxHP:int(v.hp,1,1e8),maxMP:int(v.mp,1,1e7),
  weapon:v.weapon,gear:{attack:int(v.gear,0,1e6),mods:Object.fromEntries(mods.map((k,j)=>[k,int(v.mods?.[j],0,1e4)]))},
  attack:int(v.attack,0,1e6),moves:list(v.moves,4).map(i=>unlocked.includes(i)?i:-1),slots:list(v.slots,3).map(i=>unlocked.includes(i)?i:-1),
  sequence:list(v.sequence,7).filter(Number.isInteger),basicOnlyG:v.only===true,unlocked,levels,books,study,
  companions:list(v.pets,2).map(x=>x?.[0]).filter(i=>Number.isInteger(i)&&Object.hasOwn(study,i)).filter((v,i,a)=>a.indexOf(v)===i)})
}
const valid=(v,s)=>v?.room===s.key&&typeof v?.id==='string'&&/^[a-f0-9-]{36}$/.test(v.id)&&Number.isSafeInteger(v.at)&&v.at<=s.now+10000&&v.until===v.at+900000&&v.until>s.now
export function pair(s){
 const [o,g]=s.tickets
 if(!valid(o,s)||!Number.isInteger(o.zone)||o.zone<1||o.zone>112)return []
 return valid(g,s)&&g.offer===o.id?[o,g]:[o]
}
export function trial(o,g){
 const start=Math.max(o.at,g.at)+2000
 let r=step(null,'host',{action:'create',seq:1},0,unpack(o.build))
 r=step(r,'guest',{action:'join',seq:1},0,unpack(g.build))
 r.zone=o.zone;r.pass=o.boss?5:0
 const act=action=>{r=step(r,'host',{action,seq:r.players[0].lastSeq+1,zone:r.zone,wave:r.wave},r.at,true)}
 act('push')
 let result=''
 return now=>{
  const time=Math.min(480000,Math.floor((now-start)/1000)*1000)
  while(!result&&r.at<time){
   const at=r.at+1000
   for(const p of ['host','guest'])r=step(r,p,{action:'sync',seq:r.players[p==='host'?0:1].lastSeq+1},at,true)
   if(r.cleared)result='討伐成功'
   else if(!r.push){
     if(r.pass===5&&!o.boss&&!r.lordTried){r.lordTried=true;act('push')}
     else result='挑戰結束'
   }
   if(!result&&at===480000)result='試戰時間到'
  }
  const v=view(r,'host')
  return {v,result,delay:Math.max(0,Math.ceil((start-now)/1000)),proof:[r.at,r.wave,r.serial,r.seed,v.hp,...v.party.map(x=>x.hp),v.xp,v.stones,v.drops].join('-')}
 }
}
const css=`
#trial21{font:15px/1.5 system-ui;color:#f7eaca;text-align:center;width:100%;min-width:0}
#trial21 h2{font:700 22px serif;color:#ffe0a2;margin:2px}
#trial21 small{display:block;font-size:12px;color:#d0cebe;line-height:1.55}
#trial21 button{margin:5px auto;min-height:44px;width:100%;font:700 16px serif;color:#ffdf96;background:linear-gradient(#33445b,#111b2d);border:1px solid #cba34d;border-radius:7px;display:block}
#trial21 button.primary{background:linear-gradient(#913e2d,#471912)}
#trial21 .scene21{position:relative;margin:8px 0;padding:8px 5px;border:3px double #ac874a;border-radius:9px;background-size:cover;overflow:hidden}
#trial21 .hero21{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:8px}
#trial21 article{background:#101722ce;min-width:0;border:1px solid #b18e4d;border-radius:8px;padding:4px}
#trial21 .paintingB{display:block;position:relative;width:100%!important;height:clamp(88px,19dvh,180px)!important;aspect-ratio:auto;margin:auto}
#trial21 .art21{width:100%;display:block;height:clamp(80px,17dvh,175px);object-fit:contain}
#trial21 progress{width:95%;height:10px;display:block;margin:3px auto;accent-color:#43cd9c}
#trial21 strong{color:#ffdf96}#trial21 .notify21{color:#94e6c5;margin:6px auto}
`
let stop
export function open(api){
 stop?.()
 const {dialog,state,write,build,portrait,show}=api
 show('<div id="trial21"></div>')
 const root=dialog.querySelector('#trial21')
 if(!root)return
 root.innerHTML='<style>'+css+'</style><h2>雙人試戰</h2><small id="who21"></small><div id="arena21"></div><div class="notify21" role="status"></div><div id="actions21"></div><small>試戰不入帳，原隊伍仍照常掛機。關閉後可再進來查看。</small>'
 const arena=root.querySelector('#arena21'),msg=root.querySelector('.notify21'),actions=root.querySelector('#actions21')
 const key=state()?.key
 let busy=false,error='',last='',run,match='',timer,posted='',prev=''
 const button=(text,fn,primary=false)=>{
  const x=document.createElement('button');x.type='button';x.textContent=text;x.className=primary?'primary':'';x.onclick=fn;actions.append(x)
 }
 async function send(s,ticket){
   if(busy||!s||key!==s.key)return
   busy=true;error='';prev=''
   try{await write(key,JSON.stringify(s.tickets[s.host?0:1]??null),ticket)}
   catch(e){error='同步失敗，請確認兩人都已更新並連線。'+(e?.code||'')}
   finally{busy=false;prev='';if(root.isConnected)tick()}
 }
 function invite(s,o,boss=false){
  if(!s?.ready||s.key!==key||!s.online)return
  let c
  try{c=build()}catch{error='無法讀取角色，請重新開啟試戰。';return}
  if(!c){error='角色資料切換中，請稍後再試。';return}
  send(s,{room:key,id:crypto.randomUUID(),at:s.now,until:s.now+900000,build:c,...(s.host?{zone:s.zone,boss}:{offer:o.id})})
 }
 function paint(){
  if(!dialog.open||!root.isConnected){stopLocal();return}
  const s=state()
  if(!s||s.key!==key){arena.textContent='原隊伍已結束';actions.replaceChildren();msg.textContent='';stopLocal();return}
  const [o,g]=pair(s)
  const tag=[s.ready,s.paired,s.online,o?.id,g?.id,busy,error].join('/')
  root.querySelector('#who21').textContent='房號 '+s.id+' ・ '+(s.host?'房主':'隊員')+' ・ '+(s.online?'道友在線':'等待道友上線')
  if(tag!==prev){
   prev=tag;actions.replaceChildren()
   if(!busy&&s.ready&&s.paired){
    if(error&&posted)button('重試核對',()=>{posted='';error='';prev=''})
    if(s.host&&!o&&s.online){
      button('邀請推圖・目前領地',()=>invite(state(),null),true)
      button('直接試打領地王',()=>invite(state(),null,true))
    }
    if(!s.host&&o&&!g&&s.online)button('接受邀請・共同出戰',()=>invite(state(),o),true)
    if(s.host&&o||!s.host&&g)button('結束試戰・保留隊伍',()=>send(state(),null))
   }
  }
  msg.textContent=busy?'正在同步…':error||(!s.ready?'等候房間重連…':'')
  if(!g){
    match='';last='';delete arena.dataset.match
    arena.textContent=!s.paired?'請先讓好友加入這個房間。':o?(s.host?'邀請已送出，請好友打開「同行 → 雙人試戰」。':'房主邀請你挑戰第 '+o.zone+' 領地'+(o.boss?'王':'小關')):s.host?'雙方在線後，選擇試戰方式。':'請房主先開啟試戰。'
    return
  }
  const id=o.id+g.id
  if(match!==id){run=trial(o,g);match=id;last=''}
  const {v,result,delay,proof}=run(s.now)
  const mine=s.host?o:g,other=s.host?g:o
  if(!msg.textContent)msg.textContent=delay?'倒數 '+delay+' 秒':result?result+' ・ '+(other.proof?.match!==id?'等待對方核對':other.proof.value===proof?'雙方結果一致':'雙方結果不同'):'試戰中 ・ '+v.at/1000+' 秒'
  if(result&&s.ready&&!busy&&posted!==id&&mine.proof?.match!==id){
    posted=id;send(s,{...mine,proof:{match:id,value:proof}})
  }
  if(last===proof)return
  last=proof
  renderBattle(arena,portrait,s,id,v,result)
 }

 function tick(){try{paint()}catch{msg.textContent='試戰資料不完整，請結束試戰後重新邀請。'}}
 function stopLocal(){clearInterval(timer)}
 stop=stopLocal;timer=setInterval(tick,500);tick()
}

export {css}
export function renderBattle(arena,portrait,s,id,v,result){
  const f=v.fight
  if(arena.dataset.match!==id){
   arena.dataset.match=id
   arena.innerHTML='<div class="scene21"><strong></strong><progress style="accent-color:#f55"></progress><small></small><img class="art21" alt=""><div class="hero21"></div></div><small></small><small></small>'
   arena.firstChild.style.backgroundImage='linear-gradient(#06101780,#061017cc),url("./領地場景/'+f.name+'.webp")'
   const cards=arena.querySelector('.hero21')
   for(const [i,p] of v.party.entries()){
    const x=document.createElement('article')
    x.innerHTML=portrait(p.identity)+'<strong></strong><small></small><progress></progress><small></small>'
    x.querySelector('strong').textContent=(s.host===(i===0)?'我・':'')+p.identity.name
    cards.append(x)
   }
  }
  const scene=arena.firstChild,art=scene.querySelector('.art21')
  scene.querySelector('strong').textContent=f.name+' ・ '+(result?result:f.slot===6?'領地王':'第 '+f.slot+' 關')
  scene.querySelector('progress').value=v.hp/f.enemies.reduce((sum,e)=>sum+e.max,0)
  scene.querySelector('small').textContent=result?'已破 '+v.pass+'/5':f.enemies.filter(x=>x.hp).length+' 敵 ・ 氣血 '+v.hp
  const url=!f.slot?'':f.slot===6?'./領地王立繪/'+f.enemies[0].title+'.webp':'./關卡王立繪/'+String(v.zone).padStart(3,'0')+'-0'+f.slot+'-'+f.enemies[0].title+'.webp'
  if(!url){art.hidden=true;art.style.display='none';scene.querySelector('progress').style.display='none'}else if(art.getAttribute('src')!==url){art.style.visibility=result?'hidden':'visible';art.onerror=()=>art.style.visibility='hidden';art.src=url}
  arena.querySelectorAll('article').forEach((x,i)=>{
   const p=v.party[i],small=x.querySelectorAll('small')
   small[0].textContent=realms[p.rank]+'境 ・ '+p.hp+'/'+p.maxHP
   x.querySelector('progress').value=p.hp/p.maxHP
   small[small.length-1].textContent='靈力 '+p.mp+' ・ 蓄力 '+p.swings
  })
  const ev=v.events.at(-1)
  scene.nextSibling.textContent=ev?((v.party[ev.actor]?.identity.name||'敵方')+' ・ '+(ev.name||arts.get(ev.id)?.name||'持續傷害')+'　'+(ev.hits||ev.incoming||[]).reduce((n,h)=>n+h.damage,0)):'準備出戰'
  arena.lastChild.textContent='試算經驗 '+v.xp+' ・ 靈石 '+v.stones+' ・ 掉落 '+v.drops
}
