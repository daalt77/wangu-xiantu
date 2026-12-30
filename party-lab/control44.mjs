// All time values are combat milliseconds. One bar is one normal action interval.
export function speed44(e,now){
 return (e.age>0?.85:1)*(e.coldEnd29>now?1-.05*e.cold29:1)
}
export function resistance44(slot,special,index,elite){
 return index===0&&(slot||special)?(slot===6?.5:special?.7:.6):elite?.8:1
}
export function shred44(e,b,now){
 const x=b||e
 return Math.max(x.break>now?.4:0,x.strong44>now?.7:0,e.break29>now?.4:0,e.rage29>now?e.shred29||0:0)
}
export function break44(x,id,now){
 x.break=now+6000
 if(id===6||id===22)x.strong44=now+6000
}
export function hard44(e,now,period,resistance){
 let span=0,label=''
 function take(name,ms){if(ms>span){span=ms;label=name}}
 for(const [key,name] of [['ice55','冰凍'],['ice','冰凍'],['stun56','暈眩'],['stun37','暈眩'],['daze','失神']]){
  if(e[key]>0){take(name,period*Math.min(name==='失神'?2:1,e[key]));e[key]=0}
 }
 // Timed freeze and daze retain their effective expiry for other skills.
 for(const [key,name] of [['ice29','冰凍'],['daze29','失神']]){
  if(e[key]>now&&e[key]!==e['applied'+key])take(name,e[key]-now)
 }
 if(!span)return 0
 const chain=resistance<=.7&&now-e.lastHard44<8000?Math.min(3,(e.chain44||0)+1):0
 e.lastHard44=now;e.chain44=chain
 const end=now+Math.round(span*resistance*[1,.7,.4,.2][chain])
 const added=Math.max(0,end-Math.max(now,e.ctrlUntil177||0))
 if(added){e.ctrlUntil177=end;e.ctrlName177=label;if(label==='失神')e.recent196=end+850}
 for(const [key,name] of [['ice29','冰凍'],['daze29','失神']]){
  const old=e['applied'+key]||0
  if(name===label||e[key]>now&&e[key]!==old)e['applied'+key]=e[key]=Math.max(old,end)
 }
 return added
}
