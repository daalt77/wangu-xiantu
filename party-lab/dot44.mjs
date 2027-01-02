import {shred44,charged44} from './control44.mjs'
// Also embedded verbatim (without exports) for the offline entry. See dot44.test.mjs.
export const rules44={fire:[4,15,3],poison:[15,30,3],bleed:[6,20,4]}
export function cap44(key,bonus,body){const [base,limit]=rules44[key];return Math.min(limit,base+bonus)+(key==='poison'&&body===25?10:0)}
export function value44(key,base,rank,strong,fire,rune){
 const boost=strong?1.15:1
 if(key==='bleed')return Math.round(base*.10)
 return Math.max(1,Math.round(boost*(key==='poison'?base*.30:base*.25*(1+fire/100)*(1+rune/100))))
}
export function add44(d,key,cap,n,value,body,owner){
 if(key==='poison')d.ttl47??=d.values.map(()=>d.left||3)
 if(body===25&&key==='poison')value*=4
 const flags=d.bypass??=d.values.map(()=>false)
 d.cap=Math.min(key==='poison'&&(body===25||d.cap>30)?40:rules44[key][1],Math.max(d.cap||0,cap))
 d.left=key==='poison'?Math.max(3,...d.ttl47):rules44[key][2]
 const bypass=key==='fire'?body===17:key==='bleed'?({32:.6,41:.5,42:.70,43:.75}[body]||0):0
 while(n-->0){
  let j=d.values.length
  if(j>=d.cap){
   if(key!=='fire')break
   const min=Math.min(...d.values)
   if(value<=min)break
   j=d.values.indexOf(min)
  }
  if(key==="poison")d.ttl47[j]=3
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
  if(key==='poison'){piercing+=raw*(1-effectivePoison47(x.monster,x.poisonLoss47,d.cut47?.[i],x.bonus47||0)/100);continue}
  const skip=d.bypass?.[i]
  const rating=fire?(x.monster?.res47?.火||0):(x.monster?x.monster.def/20:realm)
  const resist=rating+bossRes47(b,bleed,now,x.guards47||0,fire?'火':'',false)-(bleed?100*(shred+Number(skip||0)):0)
  const v=raw*(x.frost?1.3:1)*(1-Math.max(-100,Math.min(75,resist))/100)
  if(fire&&skip)piercing+=v
  else total+=v
 }
 const normal=Math.round(total),lost=Math.min(normal,shield)
 if(fire&&d.owners44)d.pureLoss44=Math.min(Math.round(piercing),Math.max(0,hp-normal+lost))
 return {damage:Math.min(hp,normal-lost+Math.round(piercing)),shield:shield-lost}
}
export function detonate57(d,state){
 // Roll remaining fire into a single hit. Apply current resistance and barrier once.
 return tick44('fire',{...d,values:d.values.map(n=>n*d.left*.5)},state)
}
export function context44(e,b,now,realm,king){
 const broken=shred44(e,b,now)
 return {poisonLoss47:(e.poisonLoss47||0)+(e.venomSkill73>now?10:0)+(e.venom73?e.venomPct73||10:0),max:e.max,hp:e.hp??e.v,shield:b?.shield??e.barrier??0,king,b,now,realm,broken,
  volt:charged44(e,now),exposed:(b||e).break>now||e.break29>now,weak:e.weak,flame:e.flame29>now,frost:e.frost29>now&&e.ice29>now,
  shred:broken}
}

export function agePoison47(d){
 if(!d.ttl47)return --d.left
 for(let j=d.ttl47.length-1;j>=0;j--)if(--d.ttl47[j]<=0){
  d.values.splice(j,1);d.bypass?.splice(j,1);d.ttl47.splice(j,1)
 }
 return d.left=Math.max(0,...d.ttl47)
}

export function effectivePoison47(m,loss=0,cut=0,bonus=0){
 return Math.max(-100,Math.min(75,(m?.poisonRes47||0)+bonus-loss-cut))
}
export function schedulePoison47(d,now,cut,extra=0){
 d.next47??=[];d.cut47??=[]
 while(d.next47.length<d.values.length){const j=d.next47.length;d.next47.push(now+1000);d.cut47.push(cut||0);if(extra&&d.ttl47){d.ttl47[j]=4;d.left=4}}
}
export function pulsePoison47(d,now,x){
 const values=[],cut47=[]
 for(let i=d.values.length-1;i>=0;i--){
  if(d.next47[i]>now)continue
  values.push(d.values[i]);cut47.push(d.cut47[i])
  d.next47[i]+=1000
  if(--d.ttl47[i]===0)for(const k of ['values','ttl47','next47','cut47','bypass'])d[k]?.splice(i,1)
 }
 d.left=Math.max(0,...d.ttl47)
 return values.length?tick44('poison',{values,cut47},x).damage:0
}

export function bossRes47(b,phys,now,guards=0,el='',hit=true){
 if(!b?.traits)return 0
 const has=i=>b.traits.includes(i)
 if([27,32].includes(b.zone48)){
  const armor=phys&&has(15)?10:0
  const cycle=has(25)&&phys===(Math.floor(now/8000)%2===0)?10:0
  return (b.body55===1?5:0)+Math.min(20,armor+cycle+(b.pulses?10:0))
 }
 const early=b.zone48>=1&&b.zone48<=34
 let pts=b.pulses?(early?25:b.cast===10?65:80):0
 if(phys)pts+=((has(10)||has(26))?30:0)+(has(15)?50:0)
 if(has(25)&&phys===(Math.floor(now/8000)%2===0))pts+=early?25:80
 if(has(22))pts+=((b.t??b.r)<=2?5:20)*Math.min(3,guards)
 if(has(16)&&el){
  if(hit){b.same=b.last===el?Math.min(4,(b.same||0)+1):0;b.last=el}
  if(b.last===el)pts+=12*(b.same||0)
 }
 return pts+(b.body55===1?5:0)
}
export function resisted47(power,base,id,hp,max,ward,pen=0){
 const pts=base+(id===38&&ward?8:0)+(id===33&&hp<=max*.35?15:0)
 const tail=id===33?Math.max(0,power-max*.25):0
 const factor=n=>1-Math.max(-100,Math.min(id===4?20:75,n)-Math.max(0,pen))/100
 return Math.round((power-tail)*factor(pts)+tail*factor(pts+30))
}
