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
// Old practice fields never paid adventure rewards. Retain only the exit path.
export function connect({R,rt,uid,allowed,load,remember,show,dialog}){
 let busy=false
 function open(){
  const link=load()
  if(!link)return
  show('<h2>舊試戰已停用</h2><p>結束試戰後可進入雲端戰場。個人存檔和掛機收益會保留。</p><button class="gold action" id="closeField32">結束舊試戰</button><p id="fieldNote32"></p>')
  const btn=dialog.querySelector('#closeField32'),note=dialog.querySelector('#fieldNote32')
  btn.onclick=async()=>{
   if(busy||!allowed())return void(note.textContent='請先恢復連線。')
   busy=btn.disabled=true
   try{
    const ref=R.ref(rt,'rooms/'+link.id)
    const r=(await R.get(ref)).val()
    if(!allowed()||load()?.key!==link.key)throw Error()
    if(r&&r.key===link.key&&[r.owner,r.guest].includes(uid)&&!r.closed)
     await R.set(R.ref(rt,'rooms/'+link.id+'/closed'),true)
    if(!allowed()||load()?.key!==link.key)throw Error()
    remember(null)
    if(btn.isConnected)dialog.close()
   }catch{note.textContent='尚未確認結束，請重新連線後再試。'}
   finally{busy=btn.disabled=false}
  }
 }
 return {open,get busy(){return busy}}
}
