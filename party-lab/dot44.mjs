import {shred44,charged44} from './control44.mjs'
// Also embedded verbatim (without exports) for the offline entry. See dot44.test.mjs.
export const rules44={fire:[4,15,3],poison:[15,30,5],bleed:[6,20,4]}
export function cap44(key,bonus,body){const [base,limit]=rules44[key];return Math.min(limit,base+bonus)+(key==='poison'&&body===25?10:0)}
export function value44(key,base,rank,strong,fire,rune){
 const boost=strong?1.15:1
 if(key==='bleed')return Math.round(base*.10)
 return Math.max(1,Math.round(boost*(key==='poison'?base*.10+30+15*rank:base*.25*(1+fire/100)*(1+rune/100))))
}
export function add44(d,key,cap,n,value,body,owner){
 if(body===25&&key==='poison')value*=4
 const flags=d.bypass??=d.values.map(()=>false)
 d.cap=Math.min(key==='poison'&&(body===25||d.cap>30)?40:rules44[key][1],Math.max(d.cap||0,cap))
 d.left=rules44[key][2]
 const bypass=key==='fire'?body===17:key==='bleed'?({32:.6,41:.5,42:.70,43:.75}[body]||0):0
 while(n-->0){
  let j=d.values.length
  if(j>=d.cap){
   if(key!=='fire')break
   const min=Math.min(...d.values)
   if(value<=min)break
   j=d.values.indexOf(min)
  }
  d.values[j]=value;flags[j]=bypass
  if(key==="fire"&&owner!=null)(d.owners44??=[])[j]=owner
 }
}
export function armor44(b,physical,broken,bypass){
 let m=1
 if(physical){
  if(b.traits.includes(10)||b.traits.includes(26))m*=.7
  if(b.traits.includes(15))m*=.5
  m+=(1-m)*(1-(1-Number(broken||0))*(1-Number(bypass||0)))
 }
 return m*(b.pulses?(b.cast===10?.35:.2):1)
}
export function ward44(b,physical,now,guards,element){
 const has=i=>b.traits.includes(i)
 let m=has(25)&&physical===(Math.floor(now/8000)%2===0)?.2:1
 if(has(22))m*=1-.2*Math.min(3,guards)
 if(has(16)&&element){
  b.same=b.last===element?Math.min(4,(b.same||0)+1):0
  b.last=element;m*=1-.12*b.same
 }
 return m
}
// Return actual HP loss and remaining shield. Pool by source privilege, round once.
export function tick44(key,d,x){
 const {max,king,hp,b,now,realm,shred,broken,shield=0}=x
 const bleed=key==='bleed',fire=key==='fire'
 const health=bleed?max*(king?Math.min(.0008,.015/d.values.length):.003):0
 const scale=key==="poison"?1:(1+(x.volt||0)*.05+(bleed&&x.weak?.2:0))*(bleed&&x.exposed?1.25:fire&&x.flame?1.3:1)
 let total=0,piercing=0
 for(let i=0;i<d.values.length;i++){
  const raw=(d.values[i]+health)*scale
  if(key==='poison'){piercing+=raw;continue}
  const skip=d.bypass?.[i]
  const v=raw*(x.frost?1.3:1)/(1+.02*(x.monster?(bleed?x.monster.def:x.monster.mdef)/20:realm)*(1-shred)*(1-Number(skip||0)))
  if(fire&&skip)piercing+=v*(b?armor44(b,false,broken,0):1)
  else total+=v*(b?armor44(b,bleed,broken,skip):1)
 }
 const normal=Math.round(total),lost=Math.min(normal,shield)
 if(fire&&d.owners44)d.pureLoss44=Math.min(Math.round(piercing),Math.max(0,hp-normal+lost))
 return {damage:Math.min(hp,normal-lost+Math.round(piercing)),shield:shield-lost}
}
export function context44(e,b,now,realm,king){
 const broken=shred44(e,b,now)
 return {max:e.max,hp:e.hp??e.v,shield:b?.shield??e.barrier??0,king,b,now,realm,broken,
  volt:charged44(e,now),exposed:(b||e).break>now||e.break29>now,weak:e.weak,flame:e.flame29>now,frost:e.frost29>now&&e.ice29>now,
  shred:broken}
}
