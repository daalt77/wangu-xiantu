import {step,view,settle} from './room.mjs'
import {arts} from './hero.mjs'
const el=id=>document.getElementById(id)
const ids=['a','b'],names=['琴修','劍修']
let r,online,balances
function send(i,action,at=r?.at||0){
 const seq=(r?.players[i]?.lastSeq||0)+1
 r=step(r,ids[i],{action,seq,zone:r?.zone,wave:r?.wave},at,true)
}
function advance(ms){
 while(ms>0&&!r.closed){
  const delta=Math.min(ms,5000),at=r.at+delta
  for(let i=0;i<2;i++)if(online[i])send(i,'sync',at)
  if(!online.some(Boolean))send(0,'claim',at)
  ms-=delta
 }
 render()
}
function render(){
 const v=view(r,'a')
 el('stage').textContent=v.fight.name+'・'+(v.closed?'已結算':v.fight.slot===6?'領地王':v.push?'第 '+v.fight.slot+' 關':'巡邏')
 el('wave').textContent='已破 '+v.pass+'/5　敵方氣血 '+v.hp
 el('time').textContent='累計 '+Math.floor(v.at/1000)+' 秒'
 el('hp').max=v.fight.enemies.reduce((n,e)=>n+e.max,0)
 el('hp').value=v.hp
 el('notes').textContent=v.events.slice(-2).reverse().map(x=>{
   const who=names[x.actor]||'敵方'
   return who+'・'+(x.pet!=null?'靈獸 ':'')+(x.name||arts.get(x.id)?.name||'持續傷害')+'　'+(x.hits||x.incoming||[]).reduce((s,h)=>s+h.damage,0)
 }).join('\n')||'等待出手'
 el('status').textContent=v.closed?'已解散':online.every(Boolean)?'雙人同行':online.some(Boolean)?'一人在線':'離線掛機'
 for(const [i,p] of v.party.entries()){
  const s=v.closed?balances[i]:view(r,ids[i])
  el('health'+i).value=p.hp/p.maxHP
  el('info'+i).textContent=p.hp+' / '+p.maxHP+' 氣血'
  el('gain'+i).textContent='經驗 '+s.xp+'　靈石 '+s.stones+'　掉落 '+s.drops
  el('toggle'+i).textContent=v.closed?'已退隊':online[i]?'模擬離線':'重新上線'
  el('toggle'+i).disabled=v.closed
 }
 el('push').disabled=v.closed||!online[0]||v.push||v.cleared&&v.zone===112
 el('push').textContent=v.cleared?'下一領地':v.push?'推圖中':v.pass===5?'挑戰領地王':'隊長推圖'
 el('jump').disabled=v.closed
 el('leave').textContent=v.closed?'再核對結算':'退隊並結算'
 el('leave').disabled=!online.some(Boolean)
}
function reset(){
 r=null;online=[true,true];balances=ids.map(uid=>({uid,xp:0,stones:0,drops:0}))
 send(0,'create');send(1,'join')
 el('pair').innerHTML=names.map((n,i)=>`<article><b>${n}・${i?'隊員':'隊長'}</b><small id="info${i}"></small><progress max="1" id="health${i}"></progress><p id="gain${i}"></p><button id="toggle${i}"></button></article>`).join('')
 ids.forEach((_,i)=>el('toggle'+i).onclick=()=>{
   online[i]=!online[i]
   if(online[i])r=JSON.parse(JSON.stringify(r))
   send(i,online[i]?'resume':'pause')
   el('msg').textContent=names[i]+(online[i]?'已重連，沿用房間內的戰況。':'已離線，角色留在隊內。')
   render()
 })
 el('msg').textContent='切換其中一人離線，觀察另一人繼續戰鬥及兩人收益。'
 render()
}
el('jump').onclick=()=>advance(60000)
el('push').onclick=()=>{send(0,r.cleared?'next':'push');render()}
el('leave').onclick=()=>{
 const repeat=r.closed
 if(!repeat)send(online[0]?0:1,'leave')
 balances=balances.map(s=>settle(s,'demo-room',r,s.uid))
 el('msg').textContent=repeat?'同一筆收益已核對，未重複發放。':'已結算兩人的模擬收益，戰鬥已停止。'
 render()
}
el('reset').onclick=reset
reset()
setInterval(()=>{if(!document.hidden&&!r.closed)advance(1000)},1000)
